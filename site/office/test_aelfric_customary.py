from datetime import date
from importlib import import_module
from types import SimpleNamespace
from unittest.mock import patch

from django.apps import apps
from django.db import connection
from django.test import SimpleTestCase, TestCase

from office import aelfric_customary
from office.api.views.index import ComplinePrayers, ComplinePsalms, ComplineScripture
from office.models import Setting, SettingOption


def calendar_date(day, season="Season After Pentecost", primary="Sunday"):
    return SimpleNamespace(
        date=day,
        evening_season=SimpleNamespace(name=season),
        primary=SimpleNamespace(name=primary),
    )


def office(settings, day, **kwargs):
    settings = {"language_style": "contemporary", "psalm_style": "whole_verse", **settings}
    return SimpleNamespace(settings=settings, date=calendar_date(day, **kwargs))


# The week of Sunday, January 10, 2027.
WEEK = {
    name: date(2027, 1, 10 + offset) for offset, name in enumerate(["sun", "mon", "tue", "wed", "thu", "fri", "sat"])
}


class CustomaryChoiceTests(SimpleTestCase):
    def test_each_part_is_chosen_alone(self):
        self.assertFalse(aelfric_customary.follows({}, "compline_psalms"))
        self.assertFalse(aelfric_customary.follows({"compline_psalms": "all"}, "compline_psalms"))
        self.assertFalse(aelfric_customary.follows({"compline_reading": "aelfric"}, "compline_psalms"))
        self.assertTrue(aelfric_customary.follows({"compline_psalms": "aelfric"}, "compline_psalms"))


class ComplineCustomaryPsalmTests(SimpleTestCase):
    def test_the_weekly_rotation(self):
        expected = {
            "sun": "4,31:1-6,91,134",
            "mon": "91,134",
            "tue": "31:1-6,91",
            "wed": "31:1-6,134",
            "thu": "4,31:1-6",
            "fri": "4,91",
            "sat": "4,134",
        }
        for name, psalms in expected.items():
            with self.subTest(day=name):
                self.assertEqual(aelfric_customary.compline_psalms(WEEK[name]), psalms)

    def test_every_weekday_pair_is_used_once(self):
        pairs = {aelfric_customary.compline_psalms(WEEK[name]) for name in ["mon", "tue", "wed", "thu", "fri", "sat"]}
        self.assertEqual(len(pairs), 6)

    def module_lines(self, settings, day):
        module = object.__new__(ComplinePsalms)
        module.office = office(settings, day)
        asked = []

        def fake_psalms(citations):
            asked.append(citations)
            return [f"psalm {citations}"]

        with (
            patch.object(ComplinePsalms, "get_psalms", side_effect=fake_psalms),
            patch.object(ComplinePsalms, "gloria_patri", return_value=["gloria"]),
        ):
            lines = module.get_lines()
        return asked, lines[1:]

    def test_the_customary_reads_the_psalms_of_the_day(self):
        asked, lines = self.module_lines({"compline_psalms": "aelfric"}, WEEK["fri"])
        self.assertEqual(asked, ["4,91"])
        self.assertEqual(lines, ["psalm 4,91", "gloria"])

    def test_the_prayer_book_says_all_four_with_one_gloria(self):
        asked, lines = self.module_lines({"compline_prayers": "aelfric"}, WEEK["fri"])
        self.assertEqual(asked, ["4,31:1-6,91,134"])
        self.assertEqual(lines, ["psalm 4,31:1-6,91,134", "gloria"])


class ComplineCustomaryReadingTests(SimpleTestCase):
    def citation(self, day, **kwargs):
        reading = aelfric_customary.compline_reading(calendar_date(day, **kwargs))
        printed = ComplineScripture.PRAYER_BOOK_READINGS.get(reading)
        return printed["citation"] if printed else reading.upper()

    def test_a_reading_for_each_weekday(self):
        expected = {
            "mon": "1 THESSALONIANS 5:9-10",
            "tue": "1 PETER 5:8-9",
            "wed": "EPHESIANS 4:26-27",
            "thu": "1 THESSALONIANS 5:23",
            "fri": "JEREMIAH 14:9",
            "sat": "MATTHEW 6:31-34",
        }
        for name, citation in expected.items():
            with self.subTest(day=name):
                self.assertEqual(self.citation(WEEK[name], season="Epiphanytide"), citation)

    def test_the_sunday_reading_follows_the_season(self):
        # Easter 2027 is March 28, so Septuagesima is January 24.
        cases = [
            (date(2026, 11, 29), "Advent", "Sunday", "2 CORINTHIANS 4:6"),
            (date(2026, 12, 27), "Christmastide", "Sunday", "2 CORINTHIANS 4:6"),
            (date(2027, 1, 17), "Epiphanytide", "Sunday", "2 CORINTHIANS 4:6"),
            (date(2027, 1, 24), "Epiphanytide", "Sunday", "MATTHEW 11:28-30"),
            (date(2027, 2, 7), "Epiphanytide", "Sunday", "MATTHEW 11:28-30"),
            (date(2027, 3, 7), "Lent", "Sunday", "MATTHEW 11:28-30"),
            (date(2027, 3, 21), "Holy Week", "Palm Sunday", "MATTHEW 11:28-30"),
            (date(2027, 3, 28), "Eastertide", "Easter Day", "HEBREWS 13:20-21"),
            (date(2027, 5, 16), "Eastertide", "The Day of Pentecost", "HEBREWS 13:20-21"),
            (date(2027, 5, 23), "Season After Pentecost", "Trinity Sunday", "HEBREWS 13:20-21"),
            (date(2027, 5, 30), "Season After Pentecost", "Sunday", "ISAIAH 26:3-4"),
            (date(2027, 8, 22), "Season After Pentecost", "Sunday", "ISAIAH 26:3-4"),
            (date(2027, 8, 29), "Season After Pentecost", "Sunday", "ISAIAH 30:15"),
            (date(2027, 11, 21), "Season After Pentecost", "Christ the King", "ISAIAH 30:15"),
        ]
        for day, season, primary, citation in cases:
            with self.subTest(day=day):
                self.assertEqual(self.citation(day, season=season, primary=primary), citation)

    def test_the_1979_calendar_season_names(self):
        self.assertEqual(self.citation(date(2026, 11, 29), season="Advent Season"), "2 CORINTHIANS 4:6")
        self.assertEqual(self.citation(date(2027, 3, 7), season="Lenten Season"), "MATTHEW 11:28-30")
        self.assertEqual(self.citation(date(2027, 4, 4), season="Easter Season"), "HEBREWS 13:20-21")
        self.assertEqual(self.citation(date(2027, 9, 5), season="The Season After Pentecost"), "ISAIAH 30:15")

    def module(self, settings, day, stored=None):
        module = object.__new__(ComplineScripture)
        module.office = office(settings, day)
        query = SimpleNamespace(first=lambda: stored)
        with (
            patch("office.api.views.index.Scripture.objects.filter", return_value=query),
            patch.object(ComplineScripture, "bible_translation", "esv"),
        ):
            return module.get_scripture(), module.get_lines()

    def test_the_module_uses_the_customary_only_when_chosen(self):
        stored = SimpleNamespace(
            passage="1 Thessalonians 5:9-10",
            esv='<h3>Heading</h3><p><span class="text"><sup class="versenum">9\xa0</sup>For God has not destined us '
            'for wrath, but to obtain salvation through our Lord Jesus Christ,</span> <span class="text">'
            '<sup class="versenum">10\xa0</sup>who died for us so that whether we are awake or asleep we might live '
            "with him.</span></p>",
        )
        scripture, lines = self.module({"compline_reading": "aelfric"}, WEEK["mon"], stored)
        self.assertEqual(scripture["citation"], "1 THESSALONIANS 5:9-10")
        self.assertEqual(
            lines[1]["content"] if isinstance(lines[1], dict) else lines[1].content,
            "For God has not destined us for wrath, but to obtain salvation through our Lord Jesus Christ, who died "
            "for us so that whether we are awake or asleep we might live with him.",
        )
        for choice in ({"compline_reading": "prayer_book"}, {}):
            with self.subTest(choice=choice):
                self.assertEqual(self.module(choice, WEEK["mon"])[0]["citation"], "JEREMIAH 14:9")

    def test_the_printed_readings_keep_the_prayer_book_text(self):
        scripture, _ = self.module({"compline_reading": "aelfric"}, WEEK["tue"])
        self.assertTrue(scripture["sentence"].endswith("Resist him, firm in your faith."))

    def test_a_reading_not_yet_imported_says_so(self):
        _, lines = self.module({"compline_reading": "aelfric"}, WEEK["wed"])
        contents = [line["content"] if isinstance(line, dict) else line.content for line in lines]
        self.assertIn("EPHESIANS 4:26-27", contents)
        self.assertIn("The text of this reading is not yet available here.", contents)


class ComplineCustomaryTextTests(SimpleTestCase):
    def test_poetry_lines_are_joined_with_spaces(self):
        html = (
            '<p class="line"><span class="text">Thou wilt keep him in perfect peace, whose mind is stayed on thee'
            ':</span><br/><span class="text">because he trusteth in thee.</span></p>'
            '<p class="line"><span class="text"><sup class="versenum">4\xa0</sup>Trust ye in the '
            '<span class="small-caps">Lord</span> for ever:</span></p>'
        )
        self.assertEqual(
            aelfric_customary.plain_text(html),
            "Thou wilt keep him in perfect peace, whose mind is stayed on thee: because he trusteth in thee. "
            "Trust ye in the Lord for ever.",
        )

    def test_a_missing_translation_is_empty(self):
        self.assertEqual(aelfric_customary.plain_text("-"), "")
        self.assertEqual(aelfric_customary.plain_text(None), "")

    def test_isaiah_30_15_ends_at_strength(self):
        cases = {
            "For thus said the Lord God, the Holy One of Israel, \u201cIn returning and rest you shall be saved; in "
            "quietness and in trust shall be your strength.\u201d But you were unwilling,": "For thus said the Lord "
            "God, the Holy One of Israel, \u201cIn returning and rest you shall be saved; in quietness and in trust "
            "shall be your strength.\u201d",
            "In returning and rest shall ye be saved; in quietness and in confidence shall be your strength: and ye "
            "would not.": "In returning and rest shall ye be saved; in quietness and in confidence shall be your "
            "strength.",
            "\u201cIn repentance and rest is your salvation, in quietness and trust is your strength, but you would "
            "have none of it.": "\u201cIn repentance and rest is your salvation, in quietness and trust is your "
            "strength.\u201d",
            "\u00abEn el arrepentimiento y la calma est\u00e1 su salvaci\u00f3n, en la serenidad y la confianza est\u00e1 "
            "su fuerza, \u00a1pero ustedes no lo quieren!": "\u00abEn el arrepentimiento y la calma est\u00e1 su "
            "salvaci\u00f3n, en la serenidad y la confianza est\u00e1 su fuerza.\u00bb",
            "\u4f60\u5011\u5f97\u529b\u5728\u4e4e\u5e73\u975c\u5b89\u7a69\u3002\u4f60\u5011\u7adf\u81ea\u4e0d\u80af\u3002": "\u4f60\u5011\u5f97\u529b\u5728\u4e4e\u5e73\u975c\u5b89\u7a69\u3002",
        }
        for text, expected in cases.items():
            with self.subTest(text=text[:20]):
                self.assertEqual(aelfric_customary.trimmed(aelfric_customary.ISAIAH_30, text), expected)

    def test_other_passages_are_read_whole(self):
        text = (
            "Be angry and do not sin; do not let the sun go down on your anger, and give no opportunity to the devil."
        )
        self.assertEqual(aelfric_customary.trimmed(aelfric_customary.EPHESIANS, text), text)


class ComplineCustomaryCollectTests(SimpleTestCase):
    def titles(self, settings, day):
        module = object.__new__(ComplinePrayers)
        module.office = office(settings, day)
        return [collect[1].split(",")[0] for collect in module.get_collects()]

    def test_the_collect_of_the_day_and_one_prayer(self):
        expected = {
            "sun": ["Visit this place", "Keep watch"],
            "mon": ["Lighten our darkness", "Keep watch"],
            "tue": ["Lighten our darkness", "O God"],
            "wed": ["Be present", "O God"],
            "thu": ["Be present", "O God"],
            "fri": ["Look down", "Keep watch"],
            "sat": ["We give you thanks", "Keep watch"],
        }
        for name, titles in expected.items():
            with self.subTest(day=name):
                self.assertEqual(self.titles({"compline_prayers": "aelfric"}, WEEK[name]), titles)

    def test_the_prayer_book_keeps_three_collects(self):
        self.assertEqual(self.titles({}, WEEK["sun"]), ["Visit this place", "Lighten our darkness", "Keep watch"])


def day(when, season, name="A Weekday", rank="FERIA", others=(), evening_name=None, evening_rank=None):
    """A churchcal day, rich enough for the Customary's rules."""
    primary = SimpleNamespace(name=name, rank=SimpleNamespace(name=rank, precedence_rank=7))
    evening = SimpleNamespace(
        name=evening_name or name, rank=SimpleNamespace(name=evening_rank or rank, precedence_rank=7)
    )
    extra = [
        SimpleNamespace(name=other_name, rank=SimpleNamespace(name=other_rank)) for other_name, other_rank in others
    ]
    return SimpleNamespace(
        date=when,
        season=SimpleNamespace(name=season),
        evening_season=SimpleNamespace(name=season),
        primary=primary,
        primary_evening=evening,
        all=[primary] + extra,
    )


class CustomaryCalendarTests(SimpleTestCase):
    def test_proper_numbers(self):
        self.assertEqual(aelfric_customary.proper(date(2027, 5, 9)), 1)  # Sunday, May 9
        self.assertEqual(aelfric_customary.proper(date(2027, 8, 22)), 16)
        self.assertEqual(aelfric_customary.proper(date(2027, 8, 27)), 16)  # the Friday after
        self.assertEqual(aelfric_customary.proper(date(2027, 8, 29)), 17)
        self.assertEqual(aelfric_customary.proper(date(2027, 11, 21)), 29)

    def test_weeks_of_lent(self):
        # Easter 2027 is March 28: Ash Wednesday February 10, Lent 1 February 14, Lent 4 March 7.
        self.assertEqual(aelfric_customary.lent_week(date(2027, 2, 10)), 1)
        self.assertEqual(aelfric_customary.lent_week(date(2027, 2, 28)), 3)
        self.assertEqual(aelfric_customary.lent_week(date(2027, 3, 7)), 4)
        self.assertEqual(aelfric_customary.lent_week(date(2027, 3, 14)), 5)

    def test_the_two_week_cycle_begins_on_advent_sunday(self):
        self.assertEqual(aelfric_customary.advent_sunday(2026), date(2026, 11, 29))
        self.assertEqual(aelfric_customary.advent_sunday(2027), date(2027, 11, 28))
        self.assertEqual(aelfric_customary.advent_sunday(2022), date(2022, 11, 27))  # Christmas on a Sunday
        self.assertEqual(aelfric_customary.advent_sunday(2032), date(2032, 11, 28))  # Christmas on a Saturday
        self.assertEqual(aelfric_customary.week_of_cycle(date(2026, 11, 29)), 0)
        self.assertEqual(aelfric_customary.week_of_cycle(date(2026, 12, 5)), 0)
        self.assertEqual(aelfric_customary.week_of_cycle(date(2026, 12, 6)), 1)
        self.assertEqual(aelfric_customary.week_of_cycle(date(2026, 11, 28)), 1)  # the last week of the year before


class OpeningSentenceTests(SimpleTestCase):
    def test_morning(self):
        cases = [
            (day(date(2027, 9, 6), "Season After Pentecost"), "PHILIPPIANS 1:2"),  # Monday
            (day(date(2027, 9, 7), "Season After Pentecost"), "PSALM 19:14"),
            (day(date(2027, 9, 8), "Season After Pentecost"), "PSALM 122:1"),
            (day(date(2027, 12, 1), "Advent"), "PSALM 122:1"),  # weekdays keep the weekday sentence
            (day(date(2027, 11, 28), "Advent", "Sunday", "SUNDAY"), "ISAIAH 40:3"),
            (day(date(2027, 12, 26), "Christmastide", "Stephen", "HOLY_DAY"), "LUKE 2:10-11"),
            (day(date(2027, 2, 21), "Lent", "Sunday", "SUNDAY"), "MATTHEW 3:2"),
            (day(date(2027, 3, 7), "Lent", "Sunday", "SUNDAY"), "PSALM 51:9"),
            (day(date(2027, 3, 24), "Holy Week"), "LAMENTATIONS 1:12"),
            (day(date(2027, 2, 17), "Lent", others=[("Ember Day", "EMBER_DAY")]), "MARK 8:34"),
            (day(date(2027, 4, 11), "Eastertide", "Sunday", "SUNDAY"), "COLOSSIANS 3:1"),
            (day(date(2027, 5, 6), "Eastertide", "Ascension Day", "PRINCIPAL_FEAST"), "HEBREWS 4:14, 16"),
            (day(date(2027, 5, 7), "Eastertide", "Friday after Ascension Day", "EASTER_FERIA"), "PSALM 122:1"),
            (day(date(2027, 5, 19), "Season After Pentecost", "Wednesday after the Day of Pentecost"), "ACTS 1:8"),
            (day(date(2027, 5, 23), "Season After Pentecost", "Trinity Sunday", "PRINCIPAL_FEAST"), "REVELATION 4:8"),
            (day(date(2027, 6, 6), "Season After Pentecost", "Sunday", "SUNDAY"), "ISAIAH 57:15"),  # Proper 5
            (day(date(2027, 7, 18), "Season After Pentecost", "Sunday", "SUNDAY"), "PSALM 43:3"),  # Proper 11
            (day(date(2027, 9, 5), "Season After Pentecost", "Sunday", "SUNDAY"), "JOHN 4:23"),  # Proper 18
            (day(date(2027, 11, 7), "Season After Pentecost", "Sunday", "SUNDAY"), "HABAKKUK 2:20"),  # Proper 27
            (day(date(2027, 11, 25), "Season After Pentecost", "Thanksgiving Day"), "PROVERBS 3:9-10"),
        ]
        for calendar_day, citation in cases:
            with self.subTest(day=calendar_day.date, name=calendar_day.primary.name):
                self.assertEqual(aelfric_customary.mp_sentence(calendar_day), citation)

    def test_evening(self):
        cases = [
            (day(date(2027, 9, 6), "Season After Pentecost"), "JOHN 8:12"),
            (day(date(2027, 9, 9), "Season After Pentecost"), "PSALM 141:2"),
            (day(date(2027, 9, 10), "Season After Pentecost"), "PSALM 26:8"),
            (day(date(2027, 11, 28), "Advent", "Sunday", "SUNDAY"), "MARK 13:35-36"),
            (day(date(2027, 3, 7), "Lent", "Sunday", "SUNDAY"), "PSALM 51:3"),
            (day(date(2027, 3, 24), "Holy Week"), "ISAIAH 53:6"),
            (day(date(2027, 8, 22), "Season After Pentecost", "Sunday", "SUNDAY"), "PSALM 96:9"),  # Proper 16
            (day(date(2027, 8, 29), "Season After Pentecost", "Sunday", "SUNDAY"), "PSALM 16:8-9"),  # Proper 17
        ]
        for calendar_day, citation in cases:
            with self.subTest(day=calendar_day.date):
                self.assertEqual(aelfric_customary.ep_sentence(calendar_day), citation)

    def test_every_sentence_the_customary_names_is_in_the_office(self):
        from office.api.views.ep import EPOpeningSentence
        from office.api.views.index import MPOpeningSentence

        source = open(aelfric_customary.__file__, encoding="utf-8").read()
        morning = source[source.index("def mp_sentence") : source.index("def ep_sentence")]
        evening = source[source.index("def ep_sentence") : source.index("# The Prayer for Mission (0")]
        for text, table, weekdays in (
            (morning, MPOpeningSentence.SENTENCES, aelfric_customary.MP_WEEKDAY_SENTENCES),
            (evening, EPOpeningSentence.SENTENCES, aelfric_customary.EP_WEEKDAY_SENTENCES),
        ):
            import re

            citations = set(re.findall(r'"([1-3]? ?[A-Z]+ [0-9][0-9:, -]*)"', text)) | set(weekdays.values())
            self.assertTrue(citations)
            self.assertEqual(citations - set(table), set())

    def test_the_prayer_book_sentences_are_unchanged(self):
        from office.api.views.index import MPOpeningSentence

        module = object.__new__(MPOpeningSentence)
        module.office = SimpleNamespace(settings={}, date=day(date(2027, 9, 5), "Season After Pentecost"))
        self.assertEqual(module.get_sentence()["citation"], "PHILIPPIANS 1:2")  # Sunday
        module.office.date = day(date(2027, 2, 17), "Lent")
        self.assertEqual(module.get_sentence()["citation"], "MATTHEW 3:2")  # Wednesday in Lent


class PrayerTests(SimpleTestCase):
    def test_the_occasional_prayers_use_each_prayer_once(self):
        numbers = []
        for table in (aelfric_customary.MP_OCCASIONAL, aelfric_customary.EP_OCCASIONAL):
            for week_one, week_two in table.values():
                numbers += week_one + week_two
        self.assertEqual(len(numbers), len(set(numbers)))
        self.assertEqual(set(numbers), set(range(1, 126)) - {84, 106})

    def test_no_occasional_prayers_on_litany_mornings(self):
        self.assertEqual(aelfric_customary.occasional_prayers("morning_prayer", date(2027, 9, 8)), [])  # Wednesday
        self.assertEqual(
            aelfric_customary.occasional_prayers("evening_prayer", date(2027, 9, 8)), [52, 53, 54, 55, 56]
        )

    def test_the_prayer_for_mission_by_weekday(self):
        from office.api.views.index import EPAdditionalCollects, MPAdditionalCollects

        collects = [
            {"title": "A Prayer for Mission", "order": order, "contemporary": str(order)} for order in (9, 8, 10)
        ]
        expected = {
            MPAdditionalCollects: {
                "mon": "8",
                "tue": "8",
                "wed": "9",
                "thu": "9",
                "fri": "10",
                "sat": "10",
                "sun": "10",
            },
            EPAdditionalCollects: {
                "sun": "8",
                "mon": "8",
                "tue": "9",
                "wed": "9",
                "thu": "9",
                "fri": "10",
                "sat": "10",
            },
        }
        for cls, by_day in expected.items():
            for name, chosen in by_day.items():
                with self.subTest(office=cls.__name__, day=name):
                    module = object.__new__(cls)
                    module.office = SimpleNamespace(
                        settings={"prayer_for_mission": "aelfric"}, date=day(WEEK[name], "Epiphanytide")
                    )
                    module.__dict__["all_possible_collects"] = ({}, collects)
                    self.assertEqual(module.pick_mission_collect()["contemporary"], chosen)

    def test_one_midday_collect_by_weekday(self):
        from office.api.views.index import MiddayPrayers

        module = object.__new__(MiddayPrayers)
        for name, index in {"sun": 0, "fri": 0, "mon": 1, "wed": 1, "tue": 2, "thu": 2, "sat": 3}.items():
            with self.subTest(day=name):
                module.office = SimpleNamespace(
                    settings={"midday_collect": "aelfric"}, date=day(WEEK[name], "Epiphanytide")
                )
                self.assertEqual(module.get_collects(), (MiddayPrayers.collects[index],))


class LitanyAndInvitatoryTests(SimpleTestCase):
    def test_the_supplication(self):
        self.assertTrue(aelfric_customary.litany_with_supplication(day(date(2027, 9, 10), "Season After Pentecost")))
        self.assertFalse(aelfric_customary.litany_with_supplication(day(date(2027, 9, 8), "Season After Pentecost")))
        self.assertFalse(aelfric_customary.litany_with_supplication(day(date(2027, 9, 5), "Season After Pentecost")))
        self.assertTrue(aelfric_customary.litany_with_supplication(day(date(2027, 2, 21), "Lent")))
        self.assertFalse(aelfric_customary.litany_with_supplication(day(date(2027, 2, 24), "Lent")))  # Wednesday

    def test_the_whole_venite(self):
        self.assertTrue(aelfric_customary.full_venite(day(date(2027, 12, 1), "Advent")))
        self.assertTrue(aelfric_customary.full_venite(day(date(2027, 9, 10), "Season After Pentecost")))  # Friday
        self.assertFalse(aelfric_customary.full_venite(day(date(2027, 9, 9), "Season After Pentecost")))
        self.assertFalse(aelfric_customary.full_venite(day(date(2027, 4, 2), "Eastertide")))  # Friday in Easter
        self.assertFalse(
            aelfric_customary.full_venite(
                day(date(2027, 8, 6), "Season After Pentecost", "Transfiguration", "HOLY_DAY")
            )
        )
        self.assertTrue(
            aelfric_customary.full_venite(
                day(date(2027, 9, 15), "Season After Pentecost", others=[("Ember Day", "EMBER_DAY")])
            )
        )

    def test_its_own_antiphons_on_sundays_and_holy_days(self):
        cases = [
            (day(date(2027, 9, 8), "Season After Pentecost"), None),
            (day(date(2027, 12, 1), "Advent"), None),
            (day(date(2027, 6, 6), "Season After Pentecost", "Sunday", "SUNDAY"), "earth"),
            (day(date(2027, 7, 18), "Season After Pentecost", "Sunday", "SUNDAY"), "worship"),
            (day(date(2027, 11, 7), "Season After Pentecost", "Sunday", "SUNDAY"), "mercy"),
            (day(date(2027, 11, 28), "Advent", "Sunday", "SUNDAY"), "advent"),
            (
                day(date(2027, 6, 24), "Season After Pentecost", "The Nativity of John the Baptist", "HOLY_DAY"),
                "advent",
            ),
            (day(date(2027, 9, 29), "Season After Pentecost", "Michael and All Angels", "HOLY_DAY"), "trinity"),
            (day(date(2027, 12, 26), "Christmastide", "Stephen, Deacon and Martyr", "HOLY_DAY"), "saints"),
            (day(date(2027, 3, 25), "Lent", "The Annunciation", "HOLY_DAY"), "incarnation"),
            (day(date(2027, 3, 28), "Eastertide", "Easter Day", "PRINCIPAL_FEAST"), "easter_day"),
            (day(date(2027, 5, 9), "Eastertide", "The Sunday after the Ascension", "SUNDAY"), "ascension_day"),
            (day(date(2027, 9, 14), "Season After Pentecost", "Holy Cross Day", "HOLY_DAY"), "worship"),
        ]
        for calendar_day, key in cases:
            with self.subTest(name=calendar_day.primary.name, day=calendar_day.date):
                self.assertEqual(aelfric_customary.antiphon(calendar_day), key)

    def test_the_usual_antiphon_on_other_days(self):
        from office.api.views.index import MPInvitatory

        cases = [
            (day(date(2027, 9, 9), "Season After Pentecost"), "earth"),  # Thursday
            (day(date(2027, 9, 10), "Season After Pentecost"), "worship"),
            (day(date(2027, 9, 8), "Season After Pentecost"), "mercy"),
            (day(date(2027, 12, 1), "Advent"), "advent"),
            (day(date(2027, 2, 24), "Lent"), "lent"),
        ]
        for calendar_day, key in cases:
            with self.subTest(day=calendar_day.date):
                settings = {"morning_prayer_invitatory": aelfric_customary.AELFRIC}
                invitatory = module(MPInvitatory, "MorningPrayer", settings, calendar_day)
                invitatory.office.office_readings = SimpleNamespace(mp_psalms="1")
                invitatory.office.thirty_day_psalter_day = SimpleNamespace(mp_psalms="1")
                antiphon = MPInvitatory.ANTIPHONS[key]["first_line"]
                self.assertEqual([line["content"] for line in invitatory.get_lines()].count(antiphon), 2)

    def test_every_antiphon_the_customary_names_is_in_the_office(self):
        from office.api.views.index import MPInvitatory

        source = open(aelfric_customary.__file__, encoding="utf-8").read()
        body = source[source.index("def antiphon") : source.index("# Compline.")]
        import re

        keys = set(re.findall(r'return "([a-z_]+)"', body))
        self.assertEqual(keys - set(MPInvitatory.ANTIPHONS), set())

    def test_the_short_venite_ends_at_verse_7(self):
        from office.api.views import Line
        from office.api.views.index import MPInvitatory

        canticle = [
            Line("Venite", "heading"),
            Line("O Come", "subheading"),
            Line("Officiant and People", "rubric"),
            Line("", "spacer"),
            Line("O come, let us sing unto the Lord", "congregation"),
            Line("The following verses may be omitted.", "rubric      "),
            Line("Today, if you will hear his voice", "congregation"),
            Line("Psalm 95:1-7, 8-11", "citation"),
        ]
        short = MPInvitatory.short_venite(canticle)
        self.assertEqual(
            [line["content"] for line in short][-2:], ["O come, let us sing unto the Lord", "Psalm 95:1-7"]
        )


class CanticleTableTests(SimpleTestCase):
    def table(self):
        from office.canticles import AelfricCanticleTable

        return AelfricCanticleTable()

    def test_the_te_deum_on_maundy_thursday(self):
        from office.canticles import MP1, MP2

        maundy = day(date(2027, 3, 25), "Holy Week", "Maundy Thursday", "PRIVILEGED_OBSERVANCE")
        self.assertIs(self.table().get_mp_canticle_1(maundy), MP1)
        self.assertIs(self.table().get_mp_canticle_1(day(date(2027, 3, 24), "Holy Week")), MP2)

    def test_the_second_evening_canticle(self):
        from office.canticles import EP2, S3, S4, S9

        readings = SimpleNamespace(ep_psalms="1")
        cases = [
            (day(date(2027, 12, 1), "Advent"), S4),
            (day(date(2027, 2, 17), "Lent"), S3),
            (day(date(2027, 3, 24), "Holy Week"), S3),  # Wednesday of Holy Week
            (day(date(2027, 3, 25), "Holy Week", "Maundy Thursday", "PRIVILEGED_OBSERVANCE"), EP2),
            (day(date(2027, 12, 29), "Christmastide"), EP2),
            (day(date(2027, 4, 6), "Eastertide"), EP2),
            (day(date(2027, 5, 19), "Season After Pentecost", "Wednesday after the Day of Pentecost"), EP2),
            (day(date(2027, 9, 8), "Season After Pentecost"), S9),
            (day(date(2027, 9, 11), "Season After Pentecost"), EP2),  # Saturday
        ]
        for calendar_day, canticle in cases:
            with self.subTest(day=calendar_day.date):
                self.assertIs(self.table().get_ep_canticle_2(calendar_day, readings), canticle)

    def test_the_nunc_dimittis_on_the_eve_of_a_holy_day(self):
        from office.canticles import EP2

        eve = day(date(2027, 9, 28), "Season After Pentecost", evening_name="Eve of Michael", evening_rank="HOLY_DAY")
        eve.primary_evening.rank.precedence_rank = 3
        self.assertIs(self.table().get_ep_canticle_2(eve, SimpleNamespace(ep_psalms="1")), EP2)

    def test_the_canticles_page_lists_it(self):
        from office.canticle_library import canticle_library

        canticle_library.cache_clear()
        library = canticle_library()
        self.assertIn("aelfric", [rotation["key"] for rotation in library["rotations"]])
        self.assertIn("aelfric", [rotation["key"] for rotation in library["invitatory_rotations"]])


# The holy days of the two calendars (ACNA 2019, TEC 1979), with whether the Customary says the Athanasian Creed
# and the Canticle of the Martyred on them.
HOLY_DAYS = [
    # (name, rank, Athanasian Creed, Canticle of the Martyred)
    ("The Nativity of our Lord Jesus Christ: Christmas Day", "PRINCIPAL_FEAST", True, False),
    ("The Nativity of Our Lord Jesus Christ: Christmas Day", "PRINCIPAL_FEAST", True, False),
    ("The Epiphany: The Manifestation of Christ to the Gentiles", "PRINCIPAL_FEAST", True, False),
    ("The Epiphany, or the Manifestation of Christ to the Gentiles", "PRINCIPAL_FEAST", True, False),
    ("Easter Day", "PRINCIPAL_FEAST", True, False),
    ("The Sunday of the Resurrection, or Easter Day", "PRINCIPAL_FEAST", True, False),
    ("Monday in Easter Week", "PRINCIPAL_FEAST", False, False),
    ("Ascension Day", "PRINCIPAL_FEAST", True, False),
    ("The Day of Pentecost: Whitsunday", "PRINCIPAL_FEAST", True, False),
    ("Trinity Sunday", "PRINCIPAL_FEAST", True, False),
    ("The First Sunday after Pentecost: Trinity Sunday", "PRINCIPAL_FEAST", True, False),
    ("All Saints' Day", "PRINCIPAL_FEAST", False, False),
    ("Stephen, Deacon and Martyr", "HOLY_DAY", False, True),
    ("Saint Stephen, Deacon and Martyr", "OTHER_MAJOR_FEAST", False, True),
    ("John, Apostle and Evangelist", "HOLY_DAY", False, False),
    ("Saint John, Apostle and Evangelist", "OTHER_MAJOR_FEAST", False, False),
    ("The Holy Innocents", "HOLY_DAY", False, True),
    ("The Holy Innocents", "OTHER_MAJOR_FEAST", False, True),
    ("Confession of Peter the Apostle", "HOLY_DAY", False, False),
    ("The Confession of Saint Peter the Apostle", "OTHER_MAJOR_FEAST", False, False),
    ("Conversion of Paul the Apostle", "HOLY_DAY", False, False),
    ("The Conversion of Saint Paul the Apostle", "OTHER_MAJOR_FEAST", False, False),
    ("Matthias the Apostle", "HOLY_DAY", True, True),
    ("Saint Matthias the Apostle", "OTHER_MAJOR_FEAST", True, True),
    ("Joseph, Husband of the Virgin Mary and Guardian of Jesus", "HOLY_DAY", False, False),
    ("Mark the Evangelist", "HOLY_DAY", False, True),
    ("Saint Mark the Evangelist", "OTHER_MAJOR_FEAST", False, True),
    ("Philip and James, Apostles", "HOLY_DAY", False, True),
    ("Saint Philip and Saint James, Apostles", "OTHER_MAJOR_FEAST", False, True),
    ("Barnabas the Apostle", "HOLY_DAY", False, True),
    ("Saint Barnabas the Apostle", "OTHER_MAJOR_FEAST", False, True),
    ("The Nativity of John the Baptist", "HOLY_DAY", True, False),
    ("The Nativity of Saint John the Baptist", "FEAST_OF_OUR_LORD", True, False),
    ("Peter and Paul, Apostles", "HOLY_DAY", False, True),
    ("Saint Peter and Saint Paul, Apostles", "OTHER_MAJOR_FEAST", False, True),
    ("Mary Magdalene", "HOLY_DAY", False, False),
    ("James the Elder, Apostle", "HOLY_DAY", True, True),
    ("Saint James the Apostle", "OTHER_MAJOR_FEAST", True, True),
    ("The Transfiguration of Our Lord Jesus Christ", "HOLY_DAY", False, False),
    ("The Virgin Mary, Mother of our Lord Jesus Christ", "HOLY_DAY", False, False),
    ("Bartholomew the Apostle", "HOLY_DAY", True, True),
    ("Saint Bartholomew the Apostle", "OTHER_MAJOR_FEAST", True, True),
    ("Holy Cross Day", "HOLY_DAY", False, False),
    ("Matthew, Apostle and Evangelist", "HOLY_DAY", True, True),
    ("Saint Matthew, Apostle and Evangelist", "OTHER_MAJOR_FEAST", True, True),
    ("Holy Michael and All Angels", "HOLY_DAY", False, False),
    ("Luke the Evangelist and Companion of Paul", "HOLY_DAY", False, False),
    ("Saint Luke the Evangelist", "OTHER_MAJOR_FEAST", False, False),
    ("James of Jerusalem, Bishop and Martyr, Brother of our Lord", "HOLY_DAY", False, True),
    ("Saint James of Jerusalem, Brother of Our Lord Jesus Christ,", "OTHER_MAJOR_FEAST", False, True),
    ("Simon and Jude, Apostles", "HOLY_DAY", True, True),
    ("Saint Simon and Saint Jude, Apostles", "OTHER_MAJOR_FEAST", True, True),
    ("Andrew the Apostle", "HOLY_DAY", True, True),
    ("Saint Andrew the Apostle", "OTHER_MAJOR_FEAST", True, True),
    ("Thomas the Apostle", "HOLY_DAY", False, True),
    ("Saint Thomas the Apostle", "OTHER_MAJOR_FEAST", False, True),
]


class AthanasianCreedAndMartyrsTests(SimpleTestCase):
    def test_the_holy_days(self):
        for name, rank, athanasian, martyr in HOLY_DAYS:
            with self.subTest(name=name):
                calendar_day = day(date(2027, 6, 1), "Season After Pentecost", name, rank)
                self.assertEqual(aelfric_customary.athanasian_creed(calendar_day), athanasian)
                self.assertEqual(aelfric_customary.martyrs_feast(calendar_day), martyr)

    def test_only_on_the_feast_itself(self):
        # A lesser commemoration, or a feast kept in the evening only, is not the holy day.
        lesser = day(date(2027, 11, 30), "Advent", "Andrew the Apostle", "OPTIONAL_COMMEMORATION")
        self.assertFalse(aelfric_customary.athanasian_creed(lesser))
        self.assertFalse(aelfric_customary.martyrs_feast(lesser))
        eve = day(date(2027, 11, 29), "Advent", evening_name="Andrew the Apostle", evening_rank="HOLY_DAY")
        self.assertFalse(aelfric_customary.martyrs_feast(eve))

    def test_the_texts(self):
        from office.api.line import file_to_lines

        def verses(filename):
            return [line for line in file_to_lines(filename) if line["line_type"] == "congregation"]

        creed = verses("athanasian_creed")
        self.assertEqual(len(creed), 84)  # 42 verses, in halves
        self.assertEqual(creed[0]["content"], "Whosoever will be saved, *")
        self.assertEqual(creed[-1]["content"], "which except a man believe faithfully, he cannot be saved.")
        for line in creed[::2]:
            self.assertTrue(line["content"].endswith(" *"), line["content"])
        canticle = verses("canticle_martyred")
        self.assertEqual(len([line for line in canticle if line["content"].endswith(" *")]), 33)  # with the Gloria
        self.assertEqual(canticle[0]["content"], "Righteous are you, O LORD, *")
        self.assertEqual(canticle[-1]["content"], "world without end. Amen.")
        self.assertEqual(file_to_lines("canticle_martyred")[-1]["line_type"], "citation")


def module(cls, office_class, settings, calendar_day):
    from office.api.views import index

    instance = object.__new__(cls)
    instance.office = object.__new__(getattr(index, office_class))
    instance.office.settings = {
        "language_style": "contemporary",
        "language": "english",
        "morning_prayer_invitatory": "invitatory_traditional",
        "psalter": "60",
        **settings,
    }
    instance.office.date = calendar_day
    return instance


class AthanasianCreedModuleTests(SimpleTestCase):
    CHRISTMAS = day(
        date(2027, 12, 25), "Christmastide", "The Nativity of our Lord Jesus Christ: Christmas Day", "PRINCIPAL_FEAST"
    )

    def heading(self, office_class, choice, calendar_day=CHRISTMAS):
        from office.api.views.index import Creed

        return module(Creed, office_class, {"morning_prayer_creed": choice}, calendar_day).get_lines()[0]["content"]

    def test_in_place_of_the_apostles_creed_at_morning_prayer(self):
        self.assertEqual(self.heading("MorningPrayer", "aelfric"), "The Athanasian Creed")

    def test_not_at_evening_prayer_or_without_the_customary(self):
        self.assertEqual(self.heading("EveningPrayer", "aelfric"), "The Apostles' Creed")
        self.assertEqual(self.heading("MorningPrayer", "apostles"), "The Apostles' Creed")

    def test_not_on_other_days(self):
        weekday = day(date(2027, 12, 29), "Christmastide")
        self.assertEqual(self.heading("MorningPrayer", "aelfric", weekday), "The Apostles' Creed")


class CanticleOfTheMartyredTests(SimpleTestCase):
    ANDREW = day(date(2027, 11, 30), "Advent", "Andrew the Apostle", "HOLY_DAY")

    def invitatory(self, choice, calendar_day=ANDREW):
        from office.api.views.index import MPInvitatory

        return module(MPInvitatory, "MorningPrayer", {"morning_prayer_invitatory": choice}, calendar_day)

    def test_on_a_martyrs_feast_without_an_antiphon(self):
        lines = self.invitatory(aelfric_customary.AELFRIC).get_lines()
        contents = [line["content"] for line in lines]
        self.assertEqual(contents[0], "Canticle of the Martyred")
        self.assertNotIn("The Lord is glorious in his saints:", contents)
        # Its Gloria Patri, then the citation.
        self.assertTrue(contents[-4].startswith("Glory be to the Father"))
        self.assertEqual(lines[-1]["line_type"], "citation")

    def test_only_under_the_customary(self):
        self.assertFalse(self.invitatory("invitatory_traditional").martyrs_canticle())

    def test_not_in_easter_week(self):
        mark = day(date(2027, 4, 1), "Eastertide", "Thursday in Easter Week", "PRINCIPAL_FEAST")
        self.assertFalse(self.invitatory(aelfric_customary.AELFRIC, mark).martyrs_canticle())

    def test_not_on_other_saints_days(self):
        john = day(date(2027, 12, 27), "Christmastide", "John, Apostle and Evangelist", "HOLY_DAY")
        self.assertFalse(self.invitatory(aelfric_customary.AELFRIC, john).martyrs_canticle())

    def test_the_canticles_page_lists_it(self):
        from office.canticle_library import canticle_library

        library = canticle_library()
        entry = next(entry for entry in library["canticles"] if entry["slug"] == "canticle-of-the-martyred")
        self.assertEqual(entry["category"], "invitatory")
        self.assertTrue(entry["citation"].startswith("Ps. 119:137"))
        self.assertEqual(entry["texts"]["traditional"][-1]["content"], "world without end. Amen.")


class CustomarySettingsMigrationTests(TestCase):
    migration = import_module("office.migrations.0041_saint_aelfric_settings")

    def test_each_part_is_a_setting_that_links_to_the_customary(self):
        for name, title, _, default, page, _ in self.migration.SETTINGS:
            with self.subTest(setting=name):
                setting = Setting.objects.get(name=name)
                self.assertEqual(setting.title, title)
                first, second = SettingOption.objects.filter(setting=setting).order_by("order")
                self.assertEqual((first.value, first.abbreviation), (default[1], "A"))
                self.assertEqual((second.value, second.abbreviation), ("aelfric", "B"))
                self.assertIn(f'href="https://saint-aelfric-customary.org/{page}/"', second.description)

    def test_they_replace_the_one_switch(self):
        Setting.objects.filter(name__in=[row[0] for row in self.migration.SETTINGS]).delete()
        Setting.objects.create(name="saint_aelfric_customary", title="Old", site=1, setting_type=2, order=1)
        editor = SimpleNamespace(connection=connection)
        self.migration.forward(apps, editor)
        self.migration.forward(apps, editor)
        self.assertFalse(Setting.objects.filter(name="saint_aelfric_customary").exists())
        self.assertEqual(Setting.objects.filter(name="compline_psalms").count(), 1)
