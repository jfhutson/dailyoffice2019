"""The Readings page and its audio follow the lectionary chosen for Morning and Evening Prayer."""

import datetime
from types import SimpleNamespace
from unittest.mock import patch

from django.test import SimpleTestCase, TestCase

from office import historic_lectionaries, lectionary_1979
from office.api.views.index import MPPsalms, Readings, ReadingsSerializer, midday_service, reading_format
from office.models import Scripture
from office.readings_audio import ReadingsAudioOffice

D = datetime.date


def commemoration(name, month=None, day=None):
    return SimpleNamespace(name=name, month=month, day=day, rank=SimpleNamespace(precedence_rank=4, name="HOLY_DAY"))


FERIA = commemoration("Thursday")
ANDREW = commemoration("Andrew the Apostle", 11, 30)


def fake(cls, date, lectionary, primary=FERIA, evening=None, alternatives="on"):
    obj = cls.__new__(cls)
    obj.settings = {
        "alternative_lectionaries": alternatives,
        "morning_evening_prayer_lectionary": lectionary,
        "psalm_translation": "contemporary",
        "psalm_style": "whole_verse",
        "language_style": "contemporary",
        "lectionary": "daily-office-readings",
        "psalter": "60",
    }
    # No commemorations, so no Eucharist (see test_eucharistic_lectionaries.py): only the Office is tested.
    obj.date = SimpleNamespace(
        date=date, primary=primary, primary_evening=evening or primary, morning_and_evening=[], proper=None
    )
    return obj


def readings_page(date, lectionary, psalms="contemporary", translation="esv", holy_day=None, **kwargs):
    obj = fake(Readings, date, lectionary, **kwargs)
    obj.translation, obj.psalms, obj.style, obj.mass_year = translation, psalms, "whole_verse", "A"
    obj.holy_day_readings = holy_day
    obj.standard_readings = SimpleNamespace(holy_day_name="")
    obj.thirty_day_psalter_day = SimpleNamespace(mp_psalms="120,121", ep_psalms="126")
    return obj


def services(*args, **kwargs):
    obj = readings_page(*args, **kwargs)
    with patch("office.api.views.index.get_psalms", side_effect=lambda psalms, **kwargs: f"text of {psalms}"):
        return ReadingsSerializer().get_services(obj)


def citations(service, length="full"):
    return [reading[length]["citation"] for reading in service["readings"]]


def reading(citation):
    formatted = reading_format("The Lesson", citation, "<p>text</p>", "OT", reading_number=1)
    return {"full": formatted, "abbreviated": formatted}


class ReadingsPageTests(TestCase):
    def test_1979_two_readings(self):
        page = services(D(2026, 11, 30), "1979-2")  # Monday, 1 Advent, Year One
        self.assertEqual(list(page), ["Morning Prayer", "Evening Prayer"])
        morning = page["Morning Prayer"]
        self.assertEqual(
            (morning["type"], morning["name"], morning["lectionary"]),
            ("daily_office", "Morning Prayer", "1979 Daily Office Lectionary"),
        )
        appointed = lectionary_1979.appointed(D(2026, 11, 30), "mp")
        self.assertEqual(citations(morning)[1:], [lesson.passage() for lesson in appointed.lessons])
        self.assertEqual([reading["full"]["reading_number"] for reading in morning["readings"]], [0, 1, 2])
        # No choice of psalm cycle: the table's own psalms.
        self.assertIsNone(morning["readings"][0]["full"]["cycle"])

    def test_1979_three_readings(self):
        for service in services(D(2026, 11, 30), "1979-3").values():
            self.assertEqual(
                [reading["full"]["name"] for reading in service["readings"]][1:],
                ["The First Lesson", "The Second Lesson", "The Third Lesson"],
            )

    def test_optional_verses_are_the_shorter_reading(self):
        date = D(2026, 11, 29)
        for _ in range(60):
            lessons = lectionary_1979.appointed(date, "mp").lessons
            if any(lesson.passage() != lesson.passage(True) for lesson in lessons):
                break
            date += datetime.timedelta(days=1)
        morning = services(date, "1979-2")["Morning Prayer"]
        plain = [citation.replace(", ", ",") for citation in citations(morning, "abbreviated")[1:]]
        self.assertEqual(plain, [lesson.passage(True).replace(", ", ",") for lesson in lessons])
        self.assertNotEqual(citations(morning), citations(morning, "abbreviated"))

    def test_psalms_are_numbered_for_the_psalter_chosen_on_the_page(self):
        with patch.object(historic_lectionaries, "appointed") as appointed:
            appointed.return_value = historic_lectionaries.Appointed(psalms="74:12-24,75")
            contemporary = services(D(2026, 11, 30), "1945")["Morning Prayer"]
            traditional = services(D(2026, 11, 30), "1945", psalms="traditional")["Morning Prayer"]
        self.assertEqual(citations(contemporary), ["Psalms 74:11-23, 75"])
        self.assertEqual(citations(traditional), ["Psalms 74:12-24, 75"])

    def test_older_lectionary_and_scripture_text(self):
        Scripture.objects.create(passage="Malachi 3:1-6, 4:4-6", esv="<p>Behold, I send my messenger</p>")
        morning = services(D(2026, 11, 29), "1945")["Morning Prayer"]
        self.assertEqual(citations(morning), ["Psalm 50", "Malachi 3:1-6, 4:4-6", "Luke 1:5-25"])
        self.assertEqual(morning["lectionary"], historic_lectionaries.SUBHEADINGS["1945"])
        texts = [reading["full"]["text"] for reading in morning["readings"]]
        self.assertEqual(texts[:2], ["text of 50", "<p>Behold, I send my messenger</p>"])
        self.assertIn("not yet available", texts[2])

    def test_1928_reads_the_monthly_psalter_where_it_appoints_no_psalms(self):
        page = services(D(2027, 1, 25), "1928")
        self.assertEqual(citations(page["Morning Prayer"])[0], "Psalms 120, 121")
        self.assertEqual(citations(page["Evening Prayer"])[0], "Psalm 126")

    def test_a_lesson_in_two_books(self):
        Scripture.objects.create(passage="I Kings 22:51-53", esv="<p>Ahaziah</p>")
        Scripture.objects.create(passage="II Kings 1", esv="<p>Moab</p>")
        lesson = services(D(2027, 1, 13), "1928")["Evening Prayer"]["readings"][1]["full"]
        self.assertEqual(
            (lesson["citation"], lesson["text"]), ("I Kings 22:51-53; II Kings 1", "<p>Ahaziah</p><p>Moab</p>")
        )

    def test_psalm_95_is_listed(self):
        # The Office says it as the Invitatory instead; this page has no Invitatory.
        self.assertEqual(citations(services(D(2027, 3, 19), "1945")["Morning Prayer"])[0], "Psalms 95, 141:1-4, 146")

    def test_holy_days_and_eves_are_named(self):
        for lectionary in ("1979-2", "rec-2005", "1945", "1928"):
            day = services(D(2027, 11, 30), lectionary, primary=ANDREW, holy_day=SimpleNamespace(commemoration=ANDREW))
            # One service each: there is no second, sequential, set.
            self.assertEqual(
                list(day), ["Morning Prayer (Andrew the Apostle)", "Evening Prayer (Andrew the Apostle)"], lectionary
            )
        eve = commemoration("Eve of Andrew the Apostle", 11, 30)
        self.assertEqual(
            list(services(D(2027, 11, 29), "1945", evening=eve)),
            ["Morning Prayer", "Evening Prayer (Eve of Andrew the Apostle)"],
        )

    def test_2019_is_unchanged_when_alternatives_are_off(self):
        names = [
            f"standard_{office}_prayer_{part}"
            for office in ("morning", "evening")
            for part in ("60_day_psalms", "reading_1", "reading_2")
        ]
        names += ["morning_prayer_30_day_psalms", "evening_prayer_30_day_psalms"]
        patches = [patch(f"office.api.views.index.{name}", return_value=reading(name)) for name in names]
        for patcher in patches:
            patcher.start()
            self.addCleanup(patcher.stop)
        for kwargs in ({"lectionary": "1945", "alternatives": "off"}, {"lectionary": "2019"}):
            page = services(D(2026, 11, 30), **kwargs)
            self.assertEqual(
                citations(page["Morning Prayer"]),
                [
                    "morning_prayer_30_day_psalms",
                    "standard_morning_prayer_60_day_psalms",
                    "standard_morning_prayer_reading_1",
                    "standard_morning_prayer_reading_2",
                ],
            )
            self.assertIsNone(page["Morning Prayer"]["lectionary"])


class LesserSaintTests(TestCase):
    """With the Eucharist's lectionary at Morning Prayer, the page has a saint's readings as the Office does."""

    def setUp(self):
        self.saint = commemoration("Thomas Becket", 12, 29)
        self.saint.saint_type, self.saint.collect_eve = "MARTYR", None
        self.saint.collect_1 = self.saint.collect_2 = None
        self.saint.morning_prayer_collect = SimpleNamespace(text="A collect", traditional_text="A collect")
        self.saint.rank = SimpleNamespace(precedence_rank=8, name="COMMEMORATION_ANGLICAN")
        self.saint.get_mass_readings_for_year = lambda year: [
            self.mass_reading(*reading)
            for reading in (
                (1, "prophecy", "Jeremiah 15:15-21"),
                (2, "psalm", "Psalms 34"),
                (3, "epistle", "Revelation 7:9-17"),
                (3, "epistle", "Acts 20:24-35"),
                (4, "gospel", "Luke 12:4-12"),
            )
        ]
        self.weekday = commemoration("Tuesday")
        self.weekday.rank = SimpleNamespace(precedence_rank=9, name="FERIA")

    @staticmethod
    def mass_reading(number, reading_type, citation):
        scripture = SimpleNamespace(esv=f"<p>{citation}</p>")
        return SimpleNamespace(
            reading_number=number,
            reading_type=reading_type,
            long_citation=citation,
            short_citation="",
            long_scripture=scripture,
            service="-",
            testament="NT",
            book=citation.split()[0],
        )

    def page(self, table="2019", lectionary="mass-readings", saints=True):
        obj = fake(Readings, D(2026, 12, 29), table, primary=self.weekday)
        obj.settings["lectionary"] = lectionary
        obj.date.all = [self.weekday, *([self.saint] if saints else [])]
        obj.date.year = SimpleNamespace(mass_year="B")
        obj.translation, obj.psalms, obj.style, obj.mass_year = "esv", "contemporary", "whole_verse", "B"
        obj.holy_day_readings, obj.standard_readings = None, SimpleNamespace(holy_day_name="")
        obj.thirty_day_psalter_day = SimpleNamespace(mp_psalms="120,121", ep_psalms="126")
        parts = [
            f"{prefix}_{office}_prayer_{part}"
            for office in ("morning", "evening")
            for prefix, part in (
                ("standard", "60_day_psalms"),
                ("standard", "reading_1"),
                ("standard", "reading_2"),
            )
        ] + ["morning_prayer_30_day_psalms", "evening_prayer_30_day_psalms"]
        patches = [patch(f"office.api.views.index.{name}", return_value=reading(name)) for name in parts]
        patches.append(patch("office.api.views.index.get_psalms", side_effect=lambda psalms, **kwargs: psalms))
        for patcher in patches:
            patcher.start()
        try:
            return ReadingsSerializer().get_services(obj)
        finally:
            for patcher in patches:
                patcher.stop()

    def test_the_saints_readings(self):
        for lectionary in ("mass-readings", "mass-readings-holy-days"):
            page = self.page(lectionary=lectionary)
            self.assertEqual(list(page), ["Morning Prayer (Thomas Becket)", "Evening Prayer"])
            morning = page["Morning Prayer (Thomas Becket)"]
            self.assertEqual((morning["type"], morning["lectionary"]), ("daily_office", None))
            # Of alternatives the first, as in the Office.
            self.assertEqual(
                [(r["full"]["reading_number"], r["full"]["name"], r["full"]["citation"]) for r in morning["readings"]],
                [
                    (0, "The Psalm", "Psalms 34"),
                    (1, "The First Lesson", "Jeremiah 15:15-21"),
                    (2, "The Second Lesson", "Revelation 7:9-17"),
                    (3, "The Third Lesson", "Luke 12:4-12"),
                ],
            )

    def test_the_weekdays_when_it_is_kept_or_the_setting_is_off(self):
        for page in (self.page(saints=False), self.page(lectionary="daily-office-readings")):
            self.assertEqual(list(page), ["Morning Prayer", "Evening Prayer"])

    def test_the_1979_books_with_its_lectionary(self):
        page = self.page("1979-2")
        morning = page["Morning Prayer (Thomas Becket)"]
        self.assertEqual(morning["lectionary"], "1979 Eucharistic Lectionary")
        self.assertEqual(page["Evening Prayer"]["lectionary"], lectionary_1979.NAME)
        self.assertEqual(len(morning["readings"]), 4)
        self.assertNotEqual(citations(morning)[2], "Revelation 7:9-17")
        # The Office has the 2019 Eucharist with the older lectionaries.
        self.assertEqual(citations(self.page("1928")["Morning Prayer (Thomas Becket)"])[2], "Revelation 7:9-17")

    def test_the_audio_reads_them(self):
        settings = {**fake(Readings, None, "2019").settings, "lectionary": "mass-readings"}
        for saints, kind, expected in (
            ([self.saint], "morning_prayer", "mass-readings"),
            ([self.saint], "evening_prayer", "daily-office-readings"),
            ([], "morning_prayer", "daily-office-readings"),
        ):

            def init(office, *args):
                office.settings = dict(settings)
                office.date = SimpleNamespace(primary=self.weekday, all=[self.weekday, *saints])

            with patch("office.readings_audio.Office.__init__", init):
                office = ReadingsAudioOffice(SimpleNamespace(GET={}), 2026, 12, 29, kind)
            self.assertEqual(office.settings["lectionary"], expected)
        office = fake(ReadingsAudioOffice, D(2026, 12, 29), "2019", primary=self.weekday)
        office.settings["lectionary"] = "mass-readings"
        office.date.all = [self.weekday, self.saint]
        with patch("office.readings_audio.ReadingModule.get_lines_for_reading", return_value=["lines"]):
            self.assertEqual(len(office.office_modules("mp")), 4)
            self.assertEqual(len(office.office_modules("ep")), 3)


def midday(date, lectionary, choice, psalms="contemporary", **settings):
    obj = readings_page(date, lectionary, psalms)
    obj.settings.update(midday_prayer_lectionary=choice, **settings)
    with (
        patch("office.midday_readings.get_church_year", return_value=CHURCH_YEAR),
        patch("office.api.views.index.get_psalms", return_value="text"),
    ):
        return midday_service(obj)


# The one holy day of these tests, on a Monday: the 1979 lessons it displaces are read on the next Sunday.
CHURCH_YEAR = [SimpleNamespace(date=D(2026, 11, 30), primary=ANDREW, primary_evening=ANDREW)]


class MiddayTests(TestCase):
    def test_only_with_a_midday_lectionary(self):
        date = D(2026, 12, 22)
        self.assertIsNone(midday(date, "2019", "2019"))
        self.assertIsNone(midday(date, "2019", "aelfric-week", alternative_lectionaries="off"))
        # Each supplement is read only beside its own lectionary.
        self.assertIsNone(midday(date, "1979-2", "aelfric-supplement"))
        self.assertIsNone(midday(date, "2019", "1979-supplement"))
        for lectionary, choice in (
            ("2019", "aelfric-week"),
            ("2019", "aelfric-supplement"),
            ("1979-2", "1979-supplement"),
        ):
            self.assertIsNotNone(midday(date, lectionary, choice), choice)

    def test_the_page_has_it_after_the_other_offices(self):
        obj = readings_page(D(2026, 12, 22), "1979-2")
        obj.settings["midday_prayer_lectionary"] = "aelfric-week"
        with patch("office.api.views.index.get_psalms", return_value="text"):
            page = ReadingsSerializer().get_services(obj)
        self.assertEqual(list(page), ["Morning Prayer", "Evening Prayer", "Midday Prayer"])
        self.assertEqual(page["Midday Prayer"]["type"], "daily_office")

    def test_a_supplementary_reading(self):
        Scripture.objects.create(passage="Sirach 41", esv="<p>O death, how bitter</p>")
        service = midday(D(2026, 12, 22), "2019", "aelfric-supplement")
        self.assertEqual(service["lectionary"], "Saint Aelfric Customary, Supplemental Lectionary")
        self.assertEqual(citations(service), ["Psalms 119:105-112, 121, 124, 126", "Sirach 41"])
        lesson = service["readings"][1]["full"]
        self.assertEqual((lesson["name"], lesson["testament"]), ("The Reading", "DC"))
        self.assertIn("how bitter", lesson["text"])

    def test_the_psalms_chosen_for_midday(self):
        psalm = midday(D(2026, 12, 22), "2019", "aelfric-week", midday_prayer_psalms="aelfric")["readings"][0]["full"]
        self.assertEqual(psalm["source"], "Saint Aelfric Customary")
        self.assertNotIn("119:105", psalm["citation"])

    def test_a_printed_passage_has_the_books_wording(self):
        monday = D(2026, 12, 21)
        lesson = midday(monday, "2019", "aelfric-week")["readings"][1]["full"]
        self.assertEqual((lesson["citation"], lesson["version"]), ("2 Corinthians 5:17-18", "BCP 2019"))
        self.assertIn("he is a new creation", lesson["text"])
        traditional = midday(monday, "2019", "aelfric-week", psalms="traditional")["readings"][1]["full"]
        self.assertIn("he is a new creature", traditional["text"])

    def test_the_lessons_made_up(self):
        service = midday(D(2026, 12, 6), "1979-2", "1979-supplement")
        self.assertEqual(service["lectionary"], lectionary_1979.NAME)
        lessons = [reading["full"] for reading in service["readings"][1:]]
        self.assertEqual(
            [lesson["name"] for lesson in lessons], ["The First Lesson", "The Second Lesson", "The Third Lesson"]
        )
        for lesson in lessons:
            self.assertIn("Made up from Monday, November 30", lesson["source"])


class ReadingsAudioTests(SimpleTestCase):
    def test_midday_prayer(self):
        office = fake(ReadingsAudioOffice, D(2026, 12, 21), "2019")
        office.kind = "midday_prayer"
        office.settings["midday_prayer_lectionary"] = "aelfric-week"
        psalms, reading = office.get_modules()
        self.assertEqual(psalms.name, "The Psalms")
        self.assertEqual(reading.get_lines()[2]["content"], "2 CORINTHIANS 5:17-18")
        self.assertEqual(office.name, "Readings for Midday Prayer")

    def test_a_third_lesson_only_with_three_readings(self):
        for lectionary, count in (("1979-3", 4), ("1979-2", 3), ("1945", 3), ("2019", 3)):
            office = fake(ReadingsAudioOffice, D(2026, 11, 30), lectionary)
            self.assertEqual(len(office.office_modules("mp")), count, lectionary)

    def test_psalm_95_is_read_as_on_the_page(self):
        office = fake(ReadingsAudioOffice, D(2027, 3, 19), "1945")
        with patch("office.api.views.index.get_psalms", return_value=[]) as get_psalms:
            MPPsalms(office).get_psalm_lines()
        self.assertEqual(get_psalms.call_args[0][0], "95,141:1-4,146")

    def test_the_lectionary_chosen_is_kept(self):
        chosen = {"alternative_lectionaries": "on", "morning_evening_prayer_lectionary": "1979-2"}

        def init(office, *args):
            office.settings = dict(chosen)

        with patch("office.readings_audio.Office.__init__", init):
            office = ReadingsAudioOffice(SimpleNamespace(GET={}), 2026, 11, 30)
        self.assertEqual(lectionary_1979.chosen(office.settings, "mp"), "1979-2")
