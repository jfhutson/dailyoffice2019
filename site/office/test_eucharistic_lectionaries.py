"""The Eucharist's readings by the 1979 and the 1928 Prayer Books, under the BCP 2019 calendar."""

import datetime
from types import SimpleNamespace
from unittest.mock import patch

from django.test import SimpleTestCase, TestCase

from office import eucharistic_lectionaries as eucharist
from office import lectionary_1979
from office.api.views.index import MPPsalms, ReadingModule, mass_readings
from office.models import Scripture
from office.readings_audio import EucharistReading, eucharist_services

D = datetime.date


def day(name, rank="SUNDAY", month=None, day=None, saint_type=None):
    return SimpleNamespace(name=name, month=month, day=day, saint_type=saint_type, rank=SimpleNamespace(name=rank))


SUNDAY = day("Sunday")
FERIA = day("Weekday", "FERIA")
JOHN = day("John, Apostle and Evangelist", "HOLY_DAY", 12, 27)


def cited(lectionary, commemoration, date, length="long", **kwargs):
    readings = eucharist.readings(lectionary, commemoration, date, **kwargs)
    return [getattr(r, f"{length}_citation") or r.long_citation for r in readings]


class ChoiceTests(SimpleTestCase):
    def test_it_is_the_lectionary_of_morning_and_evening_prayer(self):
        for value in ("1979-2", "1979-3", "1928", "1945", "rec-2005"):
            settings = {"alternative_lectionaries": "on", "morning_evening_prayer_lectionary": value}
            self.assertEqual(eucharist.chosen(settings), value)
            self.assertIn(value, eucharist.NAMES)
            self.assertIsNone(eucharist.chosen({**settings, "alternative_lectionaries": "off"}))
        self.assertIsNone(eucharist.chosen({"alternative_lectionaries": "on"}))
        self.assertIsNone(eucharist.chosen({}))


class Table1979Tests(SimpleTestCase):
    def test_three_years(self):
        for date, letter, gospel in (
            (D(2025, 11, 30), "A", "Matthew 24:37-44"),
            (D(2026, 11, 29), "B", "Mark 13:24-37"),
            (D(2027, 11, 28), "C", "Luke 21:25-31"),
        ):
            self.assertEqual(eucharist.year_letter(date), letter)
            self.assertEqual(eucharist.year_letter(date - datetime.timedelta(days=1)), "CAB"["ABC".index(letter)])
            self.assertEqual(cited("1979-2", SUNDAY, date)[-1], gospel)

    def test_places_in_the_service(self):
        readings = eucharist.readings("1979-3", SUNDAY, D(2027, 4, 11))  # 3 Easter, Year B
        self.assertEqual(
            [(r.reading_number, r.name, r.long_citation, r.reading_type) for r in readings],
            [
                (1, "The First Lesson", "Acts 4:5-12", "prophecy"),
                (1, "The First Lesson", "Micah 4:1-5", "prophecy"),
                (2, "The Psalm", "Psalm 98", "psalm"),
                (3, "The Second Lesson", "I John 1:1-2:2", "epistle"),
                (3, "The Second Lesson", "Acts 4:5-12", "epistle"),
                (4, "The Gospel", "Luke 24:36-48", "gospel"),
            ],
        )
        self.assertEqual(readings[2].short_citation, "Psalm 98:1-5")

    def test_it_is_not_the_revised_common_lectionary(self):
        # Proper 8 A: the RCL has Genesis 22 or Jeremiah 28.
        self.assertIn("Isaiah 2:10-17", cited("1979-2", SUNDAY, D(2026, 6, 28)))

    def test_optional_verses_are_the_shorter_reading(self):
        lent = D(2026, 3, 15)  # 4 Lent, Year A
        self.assertEqual(cited("1979-2", SUNDAY, lent)[-1], "John 9:1-38")
        self.assertEqual(cited("1979-2", SUNDAY, lent, "short")[-1], "John 9:1-13, 28-38")

    def test_weekdays_repeat_the_day_before_them(self):
        for weekday, source in (
            (D(2027, 1, 8), D(2027, 1, 6)),  # after the Epiphany
            (D(2027, 2, 12), D(2027, 2, 10)),  # after Ash Wednesday
            (D(2027, 5, 7), D(2027, 5, 6)),  # after the Ascension
            (D(2027, 5, 12), D(2027, 5, 9)),
        ):
            self.assertEqual(cited("1979-2", FERIA, weekday), cited("1979-2", SUNDAY, source))

    def test_the_weeks_of_pentecost_and_trinity_have_their_propers(self):
        table = eucharist.data("1979")["years"]["B"]
        for date, key in ((D(2027, 5, 18), "Proper 2"), (D(2027, 5, 25), "Proper 3"), (D(2027, 6, 1), "Proper 4")):
            gospel = eucharist.passage(table[key][""][-1][1][0])
            self.assertEqual(cited("1979-2", FERIA, date)[-1], gospel)
        self.assertEqual(cited("1979-2", SUNDAY, D(2027, 5, 23))[-1], "John 3:1-16")

    def test_feasts_keep_their_readings_when_the_calendar_moves_them(self):
        own = ["Exodus 33:18-23", "Psalm 92", "I John 1:1-9", "John 21:9-24"]
        for date in (D(2025, 12, 27), D(2026, 12, 28), D(2027, 12, 29)):
            self.assertEqual(cited("1979-2", JOHN, date), own)

    def test_commons(self):
        martyr = day("Justin", "COMMEMORATION_ECUMENICAL", 6, 1, saint_type="MARTYR")
        reformer = day("John Calvin", "COMMEMORATION_ECUMENICAL", 5, 27, saint_type="REFORMER")
        services = {r.service for r in eucharist.readings("1979-2", martyr, D(2027, 6, 1))}
        self.assertEqual(services, {"I", "II", "III"})
        self.assertIn("II Esdras 2:42-48", cited("1979-2", martyr, D(2027, 6, 1)))
        self.assertIn("Micah 6:6-8", cited("1979-2", reformer, D(2027, 5, 27)))

    def test_easter_and_its_eve(self):
        easter = D(2027, 3, 28)
        eve = eucharist.readings("1979-2", day("Eve of Easter Day", "PRINCIPAL_FEAST"), D(2027, 3, 27))
        self.assertEqual({r.service for r in eve}, {"Easter Vigil"})
        self.assertEqual((eve[0].name, eve[0].long_citation), ("Vigil Lesson", "Genesis 1:1-2:2"))
        canticle = next(r for r in eve if r.long_citation.startswith("Exodus 15"))
        self.assertEqual((canticle.name, canticle.testament), ("A Canticle", "NA"))
        self.assertEqual([r.long_citation for r in eve[-3:]], ["Romans 6:3-11", "Psalm 114", "Matthew 28:1-10"])
        services = [r.service for r in eucharist.readings("1979-2", SUNDAY, easter)]
        self.assertEqual(
            list(dict.fromkeys(services)), ["Easter Vigil", "Early Service", "Principal Service", "Evening Service"]
        )

    def test_the_eve_of_a_new_year(self):
        eve = day("Eve of The First Sunday in Advent")
        self.assertEqual(cited("1979-2", eve, D(2026, 11, 28))[-1], "Mark 13:24-37")

    def test_canticles(self):
        advent = eucharist.readings("1979-2", SUNDAY, D(2026, 12, 13))  # 3 Advent, Year B
        self.assertEqual(
            [r.long_citation for r in advent if r.reading_number == 2], ["Psalm 126", "Luke 1:46-55"]
        )  # Canticles 3 and 15 are one song.

    def test_psalms_have_the_numbers_of_the_psalter_chosen(self):
        lent = D(2027, 3, 14)  # 5 Lent, Year B: Psalm 51 or 51:11-16
        self.assertEqual(cited("1979-2", SUNDAY, lent, "short")[1], "Psalm 51:10-15")
        epiphany = D(2027, 2, 7)  # Last Epiphany, Year B: Psalm 27 or 27:5-11
        for translation, portion in (("contemporary", "27:4-10"), ("traditional", "27:4-9")):
            shorter = cited("1979-2", SUNDAY, epiphany, "short", translation=translation)[1]
            self.assertEqual(shorter, f"Psalm {portion}")

    def test_a_lone_verse_is_not_a_psalm(self):
        psalm = eucharist.readings("1979-2", SUNDAY, D(2027, 10, 10))[1]  # Proper 23 B
        self.assertEqual((psalm.long_citation, psalm.short_citation), ("Psalm 90", "Psalm 90:1-8, 12"))
        self.assertEqual((psalm.long_psalms, psalm.short_psalms), ("90", "90:1-8,12-12"))

    def test_every_psalm_portion_that_changes_is_in_the_table(self):
        portions = set()

        def walk(node):
            if isinstance(node, dict):
                for value in node.values():
                    walk(value)
            else:
                portions.update(option for slot, options in node if slot == "psalm" for option in options)

        walk(eucharist.data("1979"))
        self.assertEqual(set(eucharist.PSALTER_TRADITIONAL) - portions, set())


class MorningPrayerTests(SimpleTestCase):
    """The 1979 Eucharist at Morning Prayer as the principal liturgy."""

    def appointed(self, commemoration, date):
        psalm, lessons = eucharist.at_morning_prayer("1979-2", commemoration, date)
        return [psalm.long_citation, *(lesson.long_citation for lesson in lessons)]

    def test_the_first_of_alternatives(self):
        self.assertEqual(
            self.appointed(day("Justin", "COMMEMORATION_ECUMENICAL", 6, 1, saint_type="MARTYR"), D(2027, 6, 1)),
            ["Psalm 124", "Jeremiah 15:15-21", "I Peter 4:12-19", "Mark 8:34-38"],
        )
        self.assertEqual(
            self.appointed(day("Andrew the Apostle", "HOLY_DAY", 11, 30), D(2026, 11, 30)),
            ["Psalm 19", "Deuteronomy 30:11-14", "Romans 10:8-18", "Matthew 4:18-22"],
        )

    def test_the_sets_of_a_common_take_turns(self):
        def used(saint_type, *dates):
            table = eucharist.data("1979")["commons"][eucharist.COMMONS.get(saint_type, "Saint")]
            gospels = {eucharist.passage(slots[-1][1][0]): name for name, slots in table.items()}
            saint = day("A saint", "COMMEMORATION_ANGLICAN", saint_type=saint_type)
            return [gospels[self.appointed(saint, date)[-1]] for date in dates]

        # Three days with martyrs, one after another; then one saint through the years, a leap year among them.
        self.assertEqual(used("MARTYR", *(D(2027, 6, n) for n in (1, 2, 3))), ["III", "I", "II"])
        self.assertEqual(used("MARTYR", *(D(y, 6, 1) for y in range(2027, 2031))), ["III", "I", "II", "III"])
        self.assertEqual(used("PASTOR", *(D(y, 3, 2) for y in range(2027, 2030))), ["II", "I", "II"])
        self.assertEqual(set(used("REFORMER", *(D(y, 5, 27) for y in range(2027, 2030)))), {"I", "II", "III"})
        self.assertEqual(len(used("MARTYR", D(2028, 2, 29))), 1)

    def test_the_principal_service(self):
        christmas = day("The Nativity of Our Lord Jesus Christ: Christmas Day", "PRINCIPAL_FEAST", 12, 25)
        table = eucharist.data("1979")["years"]
        for commemoration, date, year, key, service in (
            (christmas, D(2026, 12, 25), "B", "Christmas", "II"),
            (day("Palm Sunday"), D(2027, 3, 21), "B", "Palm Sunday", "Liturgy of the Word"),
            (day("Easter Day", "PRINCIPAL_FEAST"), D(2027, 3, 28), "B", "Easter Day", "Principal Service"),
            (day("The Day of Pentecost", "PRINCIPAL_FEAST"), D(2027, 5, 16), "B", "Pentecost", "Principal Service"),
        ):
            gospel = eucharist.passage(table[year][key][service][-1][1][0])
            self.assertEqual(self.appointed(commemoration, date)[-1], gospel)

    def test_every_day_has_a_psalm_and_lessons(self):
        for offset in range(3 * 366):
            date = D(2026, 11, 29) + datetime.timedelta(days=offset)
            psalm, lessons = eucharist.at_morning_prayer("1979-2", SUNDAY if date.weekday() == 6 else FERIA, date)
            self.assertIsNotNone(psalm, date)
            self.assertIn(len(lessons), (2, 3), date)

    def office(self, primary, *saints, **settings):
        date = SimpleNamespace(
            date=D(2027, 6, 1),
            primary=primary,
            all=[primary, *saints],
            mass_readings=["2019"],
            year=SimpleNamespace(mass_year="B"),
        )
        settings = {**SETTINGS, "reading_length": "full", "reading_cycle": "1", "bible_translation": "esv", **settings}
        settings |= {"lectionary": "mass-readings", "psalter": "60"}
        return SimpleNamespace(settings=settings, date=date)

    def test_the_office_follows_the_lectionary_chosen(self):
        weekday = SimpleNamespace(name="Tuesday", rank=SimpleNamespace(name="FERIA", precedence_rank=7))
        justin = day("Justin", "COMMEMORATION_ECUMENICAL", 6, 1, saint_type="MARTYR")
        justin.get_mass_readings_for_year = lambda year: ["2019"]
        office = self.office(weekday, justin)
        module = MPPsalms(office)
        with (
            patch("office.api.views.index.get_psalms", side_effect=lambda psalms, **kwargs: [psalms]),
            patch.object(module, "heading", return_value=""),
            patch.object(ReadingModule, "passage_lines", side_effect=lambda passage, scripture, source: passage),
            patch.object(eucharist, "with_scriptures", side_effect=lambda lessons: lessons),
        ):
            self.assertEqual(module.get_psalm_lines()[-1], "124")
            self.assertEqual(
                [module.get_lines_for_reading("mp", number) for number in (1, 2, 3)],
                ["Jeremiah 15:15-21", "I Peter 4:12-19", "Mark 8:34-38"],
            )
        for table in ("2019", "1928"):
            module = ReadingModule(self.office(weekday, justin, morning_evening_prayer_lectionary=table))
            self.assertEqual(module.eucharist_1979, (None, []))

    def test_a_feast_without_1979_readings_keeps_the_2019_ones(self):
        feast = SimpleNamespace(
            name="A feast", rank=SimpleNamespace(name="HOLY_DAY", precedence_rank=3), month=2, day=30
        )
        with patch.object(eucharist, "readings", return_value=[]):
            self.assertEqual(ReadingModule(self.office(feast)).eucharist_1979, (None, []))


class Table1928Tests(SimpleTestCase):
    def test_sundays(self):
        for date, expected in (
            (D(2026, 11, 29), ["Romans 13:8-14", "Matthew 21:1-13"]),
            (D(2027, 1, 24), ["I Corinthians 9:24-27", "Matthew 20:1-16"]),  # Septuagesima
            (D(2027, 5, 30), ["I John 4:7-21", "Luke 16:19-31"]),  # 1 Trinity
            (D(2027, 11, 21), ["Jeremiah 23:5-8", "John 6:5-14"]),  # before Advent
        ):
            for lectionary in ("1928", "1945", "rec-2005"):
                self.assertEqual(cited(lectionary, SUNDAY, date), expected)

    def test_late_sundays_after_trinity_have_the_epiphanys(self):
        fifth, sixth = "Matthew 13:24-30", "Matthew 24:23-31"
        # 2027 has twenty-six Sundays after Trinity, 2035 twenty-seven (Easter on March 25).
        self.assertEqual(cited("1928", SUNDAY, D(2027, 11, 14))[-1], sixth)
        self.assertEqual(cited("1928", SUNDAY, D(2035, 11, 11))[-1], fifth)
        self.assertEqual(cited("1928", SUNDAY, D(2035, 11, 18))[-1], sixth)

    def test_epistle_and_gospel_only(self):
        readings = eucharist.readings("1928", day("Andrew the Apostle", "HOLY_DAY", 11, 30), D(2026, 11, 30))
        self.assertEqual(
            [(r.name, r.long_citation) for r in readings],
            [("The Epistle", "Romans 10:9-21"), ("The Gospel", "Matthew 4:18-22")],
        )
        ash_wednesday = eucharist.readings("1928", day("Ash Wednesday"), D(2027, 2, 10))
        self.assertEqual(ash_wednesday[0].name, "For the Epistle")  # Joel

    def test_weekdays(self):
        self.assertEqual(cited("1928", FERIA, D(2027, 2, 12)), ["Joel 2:12-17", "Matthew 6:16-21"])
        self.assertEqual(cited("1928", FERIA, D(2027, 5, 17)), ["Acts 10:34-48", "John 3:16-21"])  # Whitsun Monday
        self.assertEqual(cited("1928", FERIA, D(2027, 5, 20)), ["Acts 2:1-11", "John 14:15-31"])
        self.assertEqual(cited("1928", FERIA, D(2028, 1, 4)), cited("1928", SUNDAY, D(2028, 1, 2)))
        # After a Sunday on the Circumcision, its own.
        self.assertEqual(cited("1928", FERIA, D(2034, 1, 3)), ["Philippians 2:9-13", "Luke 2:15-21"])
        # The set for a first Communion belongs to the feast.
        self.assertEqual(
            cited("1928", day("Thursday of Easter Week"), D(2027, 4, 1)), ["Colossians 3:1-4", "John 20:1-10"]
        )
        self.assertEqual(len(cited("1928", SUNDAY, D(2027, 3, 28))), 4)

    def test_feasts(self):
        self.assertEqual(cited("1928", JOHN, D(2026, 12, 28)), ["I John 1:1-10", "John 21:19-25"])
        saint = ["Hebrews 12:1-2", "Matthew 25:31-40"]
        self.assertEqual(cited("1928", day("Mary Magdalene", "HOLY_DAY", 7, 22), D(2027, 7, 22)), saint)
        self.assertEqual(cited("1928", day("Holy Cross Day", "HOLY_DAY", 9, 14), D(2027, 9, 14)), [])

    def test_christmas_eve(self):
        eve = day("Eve of The Nativity of our Lord Jesus Christ: Christmas Day", "PRINCIPAL_FEAST", 12, 25)
        self.assertEqual(cited("1928", eve, D(2026, 12, 24)), ["Titus 2:11-15", "Luke 2:1-14"])
        self.assertEqual(cited("1979-2", eve, D(2026, 12, 24))[-1], "Luke 2:1-20")


class TableTests(SimpleTestCase):
    def test_every_citation_can_be_read(self):
        passages = list(eucharist.all_passages())
        self.assertEqual(len(passages), len(set(passages)))
        for text in passages:
            book = eucharist._split(text)[0]
            known = book in lectionary_1979.BOOKS.values() or text in eucharist.CANTICLES.values()
            self.assertTrue(known, text)

    def test_every_sunday_and_its_week_have_readings(self):
        for year in (2024, 2026, 2034, 2038):  # Easter from March 31 to April 25
            for offset in range(371):
                date = D(year, 11, 27) + datetime.timedelta(days=offset)
                for lectionary in ("1979-2", "1928"):
                    self.assertTrue(cited(lectionary, FERIA, date), (lectionary, date))
                    if date.weekday() == 6:
                        self.assertTrue(cited(lectionary, SUNDAY, date), (lectionary, date))


SETTINGS = {
    "alternative_lectionaries": "on",
    "morning_evening_prayer_lectionary": "1979-2",
    "psalm_translation": "contemporary",
    "psalm_style": "whole_verse",
    "language_style": "contemporary",
}
DAY = SimpleNamespace(date=D(2027, 10, 10), morning_and_evening=[SUNDAY], proper=None)


class ReadingsPageTests(TestCase):
    def page(self, **settings):
        with (
            patch("office.api.views.index.get_collects_for_readings", return_value=["A collect."]),
            patch("office.api.views.index.get_psalms", side_effect=lambda psalms, **kwargs: f"text of {psalms}"),
        ):
            return mass_readings(SUNDAY, "B", DAY, settings={**SETTINGS, **settings})

    def test_the_page_names_the_lectionary_and_says_what_is_missing(self):
        Scripture.objects.create(passage="Mark 10:17-31", esv="<p>The rich young man</p>")
        service = self.page()["-"]
        self.assertEqual((service["type"], service["lectionary"]), ("mass", "1979 Eucharistic Lectionary"))
        full = [reading["full"] for reading in service["readings"]]
        self.assertEqual(
            [(reading["name"], reading["citation"]) for reading in full],
            [
                ("The First Lesson", "Amos 5:6-7, 10-15"),
                ("The Psalm", "Psalm 90"),
                ("The Second Lesson", "Hebrews 3:1-6"),
                ("The Gospel", "Mark 10:17-31"),
            ],
        )
        self.assertEqual(full[1]["text"], "text of 90")
        self.assertEqual(service["readings"][1]["abbreviated"]["text"], "text of 90:1-8,12-12")
        self.assertEqual(full[3]["text"], "<p>The rich young man</p>")
        self.assertIn("not yet available", full[0]["text"])

    def test_2019_is_unchanged_when_alternatives_are_off(self):
        with patch.object(SUNDAY, "get_all_mass_readings_for_year", return_value=[], create=True) as stored:
            self.assertEqual(self.page(alternative_lectionaries="off"), {})
            self.assertEqual(eucharist_services(DAY, "B"), [])
        self.assertEqual(stored.call_count, 2)

    def test_the_audio_reads_what_the_page_shows(self):
        services = eucharist_services(DAY, "B", SETTINGS)
        self.assertEqual([service["name"] for service in services], ["Sunday"])
        readings = services[0]["readings"]
        self.assertEqual(readings[-1].long_citation, "Mark 10:17-31")
        module = EucharistReading(SimpleNamespace(settings=SETTINGS), readings[1])
        with (
            patch("office.readings_audio.get_psalms", return_value=[]) as psalms,
            patch.object(EucharistReading, "language", "english", create=True),
        ):
            self.assertEqual(module.get_lines()[0]["content"], "The Psalm")
        self.assertEqual(psalms.call_args.args, ("90",))
