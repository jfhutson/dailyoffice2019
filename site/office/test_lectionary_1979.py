import datetime
import importlib
import re
from functools import lru_cache
from types import SimpleNamespace
from unittest.mock import patch

from django.apps import apps
from django.test import SimpleTestCase, TestCase

from bible.esv_xml_adapter import ESV_CANON
from churchcal.utils import advent, easter
from office import lectionary_1979 as lectionary
from office import midday_readings
from office.api.views.index import (
    SETTING_UI_METADATA,
    EPPsalms,
    GenericDailyOfficeSerializer,
    MPInvitatory,
    MPPsalms,
    MiddayScripture,
    MPThirdReading,
    Office,
    ReadingModule,
)
from office.models import Scripture, Setting, SettingOption

migration = importlib.import_module("office.migrations.0040_lectionary_1979")
D = datetime.date


def lessons(date, office, **kwargs):
    return [lesson.passage() for lesson in lectionary.appointed(date, office, **kwargs).lessons]


class CitationTests(SimpleTestCase):
    def test_books_ranges_and_chapters(self):
        self.assertEqual(lectionary.passage("1 Kgs 3:1–15"), "I Kings 3:1-15")
        self.assertEqual(lectionary.passage("Isa 62:6–7, 10–12"), "Isaiah 62:6-7, 10-12")
        self.assertEqual(lectionary.passage("Gal 3:23–29; 4:4–7"), "Galatians 3:23-29, 4:4-7")
        self.assertEqual(lectionary.passage("Isa 8:16–9:1"), "Isaiah 8:16-9:1")
        self.assertEqual(lectionary.passage("Amos 1:1–5, 13–2:8"), "Amos 1:1-5, 13-2:8")
        self.assertEqual(lectionary.passage("Phlm 1–24"), "Philemon 1-24")
        self.assertEqual(lectionary.passage("2 John 1–13"), "II John 1-13")
        self.assertEqual(lectionary.passage("Sir 3:3–9, 14–17"), "Sirach 3:3-9, 14-17")

    def test_half_verses_are_read_whole(self):
        self.assertEqual(lectionary.passage("Gen 17:1–12a, 15–16"), "Genesis 17:1-12, 15-16")
        self.assertEqual(lectionary.passage("Luke 1:39–48a(48b–56)"), "Luke 1:39-56")

    def test_optional_verses_are_left_out_only_when_abbreviated(self):
        cases = {
            "Isa 42:(1–9)10–17": ("Isaiah 42:1-17", "Isaiah 42:10-17"),
            "Lam 1:1–5(6–9)10–12": ("Lamentations 1:1-12", "Lamentations 1:1-5, 10-12"),
            "Col (3:18–4:1)2–18": ("Colossians 3:18-4:18", "Colossians 4:2-18"),
            "Luke (1:1–4); 3:1–14": ("Luke 1:1-4, 3:1-14", "Luke 3:1-14"),
            "Hab 1:1–4(5–11)12–2:1": ("Habakkuk 1:1-2:1", "Habakkuk 1:1-4, 12-2:1"),
            "Sir 43:1–12(27–33)": ("Sirach 43:1-12, 27-33", "Sirach 43:1-12"),
        }
        for citation, (full, short) in cases.items():
            self.assertEqual(lectionary.passage(citation), full, citation)
            self.assertEqual(lectionary.passage(citation, abbreviated=True), short, citation)

    def test_testaments(self):
        self.assertEqual(lectionary.testament("Isaiah 1:1-9"), "OT")
        self.assertEqual(lectionary.testament("II Peter 3:1-10"), "NT")
        self.assertEqual(lectionary.testament("I Maccabees 2:1-28"), "DC")
        self.assertEqual(lectionary.testament("Song of Songs 2:1-7"), "OT")

    def test_psalms(self):
        self.assertEqual(lectionary.psalms(["20", "21:1–7(8–14)"]), "20,21:1-13")
        self.assertEqual(lectionary.psalms(["68:1–20(21–23)24–36"]), "68:1-36")
        self.assertEqual(lectionary.psalms(["[70]", "71"]), "71")
        self.assertEqual(lectionary.psalms(["[100]"]), "100")

    def test_psalms_by_the_verse_numbers_of_the_apps_psalter(self):
        self.assertEqual(lectionary.psalms(["18:1–20"]), "18:1-20")
        self.assertEqual(lectionary.psalms(["18:21–50"]), "18:21-52")
        self.assertEqual(lectionary.psalms(["37:19–42"]), "37:18-41")
        self.assertEqual(lectionary.psalms(["69:1–23(24–30)31–38"]), "69:1-37")
        self.assertEqual(lectionary.psalms(["40:1–14(15–19)", "54"]), "40:1-21,54")
        for translation, morning, evening in (
            ("contemporary", "89:1-18", "89:19-51"),
            ("traditional", "89:1-19", "89:20-51"),
        ):
            self.assertEqual(lectionary.psalms(["89:1–18"], translation), morning)
            self.assertEqual(lectionary.psalms(["89:19–52"], translation), evening)
        portions = {
            portion
            for table in ("year_one", "year_two", "holy_days")
            for entry in lectionary.data()[table]
            for citations in entry["psalms"].values()
            for portion in lectionary.psalms(citations).split(",")
        }
        self.assertEqual(portions & set(lectionary.PSALTER_2019), set())
        self.assertLessEqual(set(lectionary.PSALTER_2019.values()), portions)

    def test_every_citation_reads(self):
        passages = list(lectionary.all_passages())
        self.assertGreater(len(passages), 1500)
        for passage in passages:
            self.assertIn(lectionary.testament(passage), ("OT", "NT", "DC"))

    def test_every_passage_is_within_the_chapters_of_the_esv(self):
        for passage in (*lectionary.all_passages(), *lectionary.all_midday_passages()):
            book, body = re.match(r"(.+?) (\d.*)$", passage).groups()
            if book == "Additions to Esther":  # placed within Esther in the ESV
                continue
            one_chapter = len(ESV_CANON.get_book(book)[3]) == 1
            for start, end, _ in lectionary._pieces(body, one_chapter):
                self.assertTrue(ESV_CANON.is_valid_reference(book, *start, *end), passage)


class ChurchYearTests(SimpleTestCase):
    def test_year_one_begins_at_advent_before_odd_years(self):
        self.assertEqual(lectionary.year_number(D(2026, 11, 28)), 2)
        self.assertEqual(lectionary.year_number(D(2026, 11, 29)), 1)
        self.assertEqual(lectionary.year_number(D(2027, 6, 1)), 1)
        self.assertEqual(lectionary.year_number(D(2027, 11, 28)), 2)

    def test_weeks(self):
        cases = {
            D(2026, 12, 17): ("Week of 3 Advent", "Thursday"),
            D(2026, 12, 24): ("Week of 4 Advent", "Dec 24"),
            D(2028, 12, 24): ("Week of 4 Advent", "Sunday"),
            D(2026, 12, 29): ("Christmas Day and Following", "Dec 29"),
            D(2027, 1, 3): ("Christmas Day and Following", "Sunday", "The Second Sunday after Christmas"),
            D(2027, 1, 8): ("The Epiphany and Following", "Jan 8"),
            D(2027, 1, 10): ("Week of 1 Epiphany", "Sunday"),
            D(2027, 2, 7): ("Week of Last Epiphany", "Sunday"),
            D(2027, 2, 10): ("Ash Wednesday and Following", "Wednesday"),
            D(2027, 2, 14): ("Week of 1 Lent", "Sunday"),
            D(2027, 3, 20): ("Week of 5 Lent", "Saturday"),
            D(2027, 3, 21): ("Holy Week", "Sunday"),
            D(2027, 3, 29): ("Easter Week", "Monday"),
            D(2027, 5, 9): ("Week of 7 Easter", "Sunday"),
            D(2027, 5, 16): ("Pentecost", "Sunday"),
            D(2027, 5, 17): ("Proper 2", "Monday"),
            D(2027, 5, 23): (None, "Sunday"),
            D(2027, 5, 24): ("Proper 3", "Monday"),
            D(2027, 11, 21): ("Proper 29", "Sunday"),
            D(2027, 11, 27): ("Proper 29", "Saturday"),
        }
        for date, key in cases.items():
            self.assertEqual(lectionary.temporal_keys(date)[0], key, date)

    def test_evening_only_eves(self):
        self.assertEqual(lectionary.temporal_keys(D(2027, 1, 9))[1], ("The Epiphany and Following", "Saturday"))
        self.assertEqual(lectionary.temporal_keys(D(2027, 5, 22)), (("Proper 2", "Saturday"), (None, "Saturday")))
        self.assertEqual(lectionary.temporal_keys(D(2028, 12, 24))[1], ("Week of 4 Advent", "Dec 24"))

    def test_every_day_has_psalms_and_two_lessons_at_each_office(self):
        date = D(2025, 1, 1)
        while date < D(2033, 1, 1):
            for office in ("mp", "ep"):
                appointed = lectionary.appointed(date, office)
                self.assertTrue(appointed.psalms, (date, office))
                self.assertEqual(len(appointed.lessons), 2, (date, office))
            date += datetime.timedelta(days=1)


class AppointedTests(SimpleTestCase):
    def test_year_one_gospel_in_the_evening_with_year_two_old_testament(self):
        date = D(2026, 12, 17)  # Thursday, 3 Advent, Year One
        self.assertEqual(lessons(date, "mp"), ["Isaiah 9:18-10:4", "II Peter 2:10-16"])
        self.assertEqual(lessons(date, "ep"), ["Zechariah 4:1-14", "Matthew 3:1-12"])

    def test_year_two_gospel_in_the_morning_with_year_one_old_testament(self):
        date = D(2025, 12, 18)  # Thursday, 3 Advent, Year Two
        self.assertEqual(lessons(date, "mp"), ["Zechariah 4:1-14", "Matthew 25:1-13"])
        self.assertEqual(lessons(date, "ep"), ["Isaiah 9:18-10:4", "Revelation 4:9-5:5"])

    def test_days_with_their_own_evening_readings(self):
        self.assertEqual(lessons(D(2026, 12, 24), "ep"), ["Isaiah 59:15-21", "Philippians 2:5-11"])
        self.assertEqual(lessons(D(2027, 3, 28), "mp"), ["Exodus 12:1-14", "John 1:1-18"])
        self.assertEqual(lessons(D(2027, 3, 27), "ep"), ["Lamentations 3:37-58", "Romans 8:1-11"])
        self.assertEqual(lessons(D(2027, 5, 22), "ep"), ["Sirach 42:15-25", "Ephesians 3:14-21"])

    def test_christmas_eve_on_a_sunday(self):
        date = D(2028, 12, 24)
        self.assertEqual(lectionary.appointed(date, "mp").title, "The Fourth Sunday of Advent")
        self.assertEqual(lessons(date, "mp"), ["Isaiah 42:1-12", "Ephesians 6:10-20"])
        self.assertEqual(lectionary.appointed(date, "ep").psalms, ["89:1–29"])
        self.assertEqual(lessons(date, "ep"), ["Isaiah 59:15-21", "Philippians 2:5-11"])

    def test_readings_marked_for_the_morning_or_the_evening(self):
        # Good Friday and Holy Saturday, in Year One and Year Two.
        self.assertEqual(lessons(D(2027, 3, 26), "mp")[1], "I Peter 1:10-20")
        self.assertEqual(lessons(D(2027, 3, 26), "ep")[1], "John 19:38-42")
        self.assertEqual(lessons(D(2026, 4, 3), "mp")[1], "John 13:36-38")
        self.assertEqual(lessons(D(2026, 4, 3), "ep")[1], "I Peter 1:10-20")
        for holy_saturday in (D(2027, 3, 27), D(2026, 4, 4)):
            self.assertEqual(lessons(holy_saturday, "mp")[1], "Hebrews 4:1-16")
            self.assertEqual(lessons(holy_saturday, "ep")[1], "Romans 8:1-11")

    def test_saturdays_with_evening_psalms_of_their_own(self):
        cases = {
            D(2029, 12, 29): ["23", "27"],
            D(2026, 1, 3): ["136"],
            D(2031, 1, 4): ["136"],
            D(2026, 12, 29): ["18:21–50"],  # Tuesday
        }
        for date, psalms in cases.items():
            self.assertEqual(lectionary.appointed(date, "ep").psalms, psalms, date)
        self.assertEqual(lectionary.appointed(D(2029, 12, 29), "mp").psalms, ["18:1–20"])

    def test_readings_that_copies_of_the_table_misprint(self):
        cases = {
            (D(2027, 1, 2), "ep", 1): "John 6:35-42, 48-51",
            (D(2027, 7, 7), "ep", 1): "Luke 24:12-35",  # Wednesday, Proper 9
            (D(2027, 10, 23), "mp", 1): "Philemon 1-25",  # Saturday, Proper 24
            (D(2026, 1, 9), "ep", 1): "Colossians 1:24-2:7",
        }
        for (date, office, index), passage in cases.items():
            self.assertEqual(lessons(date, office)[index], passage, date)

    def test_sirach_34_to_36_by_the_numbers_of_modern_versions(self):
        """Printed by the RSV's numbers: 34:1-8, 18-22; 35:1-17; 36:1-17."""
        self.assertEqual(lessons(D(2028, 11, 3), "mp")[0], "Sirach 34:1-8, 21-27")
        self.assertEqual(lessons(D(2028, 11, 4), "mp")[0], "Sirach 35:1-22")
        self.assertEqual(lessons(D(2028, 11, 5), "mp")[0], "Sirach 36:1-22")

    def test_independence_day(self):
        date = D(2028, 7, 4)
        self.assertEqual(lessons(date, "mp", feast=(7, 4)), ["Sirach 10:1-8, 12-18", "James 5:7-10"])
        self.assertEqual(lessons(date, "ep", feast=(7, 4)), ["Micah 4:1-5", "Revelation 21:1-7"])
        self.assertNotEqual(lectionary.appointed(date, "mp").title, "Independence Day")

    def test_holy_days_and_eves_follow_the_calendar(self):
        andrew = (11, 30)
        self.assertEqual(lessons(D(2027, 12, 1), "mp", feast=andrew), ["Isaiah 49:1-6", "I Corinthians 4:1-16"])
        self.assertEqual(lessons(D(2027, 12, 1), "ep", feast=andrew), ["Isaiah 55:1-5", "John 1:35-42"])
        eve = lectionary.appointed(D(2027, 3, 24), "ep", evening_feast=(3, 25))
        self.assertEqual(eve.title, "Eve of the Annunciation")
        thanksgiving = lectionary.appointed(D(2026, 11, 26), "mp", feast="thanksgiving")
        self.assertEqual(thanksgiving.psalms, ["147"])

    def test_eves_of_apostles_and_evangelists(self):
        isaiah, revelation = "Isaiah 43:10-15", "Revelation 21:1-4, 9-14"
        for date, feast, title, first in (
            (D(2027, 2, 23), (2, 24), "Eve of Saint Matthias the Apostle", isaiah),
            (D(2027, 4, 25), (4, 25), "Eve of Saint Mark the Evangelist", isaiah),  # kept on the Monday
            (D(2027, 6, 28), (6, 29), "Eve of Saint Peter and Saint Paul, Apostles", isaiah),
            (D(2027, 12, 20), (12, 21), "Eve of Saint Thomas the Apostle", "Isaiah 52:7-10"),
        ):
            eve = lectionary.appointed(date, "ep", evening_feast=feast)
            self.assertEqual((eve.title, eve.psalms), (title, ["48", "122"]))
            for once in (False, True):
                self.assertEqual(lessons(date, "ep", evening_feast=feast, once=once), [first, revelation])
        # Neither is a Morning Prayer's, nor the eve of another saint or of a feast kept today.
        date = D(2027, 2, 23)
        self.assertEqual(lessons(date, "mp", evening_feast=(2, 24)), lessons(date, "mp"))
        self.assertEqual(lessons(date, "ep", evening_feast=(10, 23)), lessons(date, "ep"))
        self.assertEqual(lessons(date, "ep", feast=(2, 24), evening_feast=(2, 24))[0], "I Samuel 12:1-5")

    def test_saints_days_of_christmas_week_without_calendar(self):
        self.assertEqual(lectionary.appointed(D(2026, 12, 26), "mp").title, "Saint Stephen, Deacon and Martyr")


def fake_office(date, **settings):
    office = Office.__new__(Office)
    office.settings = dict(
        alternative_lectionaries="on",
        morning_evening_prayer_lectionary="1979-2",
        midday_prayer_lectionary="1979-supplement",
        lectionary="daily-office-readings",
        reading_cycle="1",
        reading_length="full",
        reading_headings="on",
        reading_audio="off",
        bible_translation="esv",
        display_language="english",
        psalter="60",
        psalm_translation="contemporary",
        psalm_style="whole_verse",
        morning_prayer_invitatory="invitatory_traditional",
    )
    office.settings.update(settings)
    commemoration = SimpleNamespace(name="Thursday", rank=SimpleNamespace(precedence_rank=10, name="FERIA"))
    office.date = SimpleNamespace(date=date, primary=commemoration, primary_evening=commemoration, all=[commemoration])
    return office


@patch.object(GenericDailyOfficeSerializer, "reading_voice", return_value=None)
@patch.object(GenericDailyOfficeSerializer, "handle_html", side_effect=lambda text, **kwargs: text)
class OfficeTests(TestCase):
    def test_reading_text_comes_from_scripture(self, *mocks):
        Scripture.objects.create(passage="Isaiah 9:18-10:4", esv="<p>Wickedness burns like a fire</p>")
        lines = ReadingModule(fake_office(D(2026, 12, 17))).get_lines_for_reading("mp", 1)
        contents = [line["content"] for line in lines]
        self.assertEqual(contents[0], "Isaiah 9:18-10:4")
        self.assertTrue(any("Wickedness burns" in str(content) for content in contents))
        self.assertIn("The Word of the Lord.", contents)

    def test_missing_text_shows_the_citation(self, *mocks):
        lines = ReadingModule(fake_office(D(2026, 12, 17))).get_lines_for_reading("ep", 2)
        self.assertEqual(lines[0]["content"], "Matthew 3:1-12")
        self.assertEqual(lines[-1]["line_type"], "rubric")

    def test_abbreviated_leaves_out_optional_verses(self, *mocks):
        office = fake_office(D(2027, 1, 15), reading_length="abbreviated")  # Friday, 1 Epiphany, Year One
        lines = ReadingModule(office).get_lines_for_reading("mp", 1)
        self.assertEqual(lines[0]["content"], "Isaiah 42:10-17")

    def assert_2019_reading(self, office, which="mp"):
        office.office_readings = SimpleNamespace()
        module = ReadingModule(office)
        with patch.object(ReadingModule, "get_reading", return_value=["2019"]) as get_reading:
            with patch("office.api.views.index.alternate_first_lesson", return_value=None):
                self.assertEqual(module.get_lines_for_reading(which, 1), ["2019"])
        get_reading.assert_called_once()

    def test_other_lectionary_is_untouched(self, *mocks):
        self.assert_2019_reading(fake_office(D(2026, 12, 17), morning_evening_prayer_lectionary="2019"))

    def test_one_lectionary_for_both_offices(self, *mocks):
        office = fake_office(D(2026, 12, 17))
        self.assertEqual(ReadingModule(office).get_lines_for_reading("mp", 1)[0]["content"], "Isaiah 9:18-10:4")
        self.assertEqual(ReadingModule(office).get_lines_for_reading("ep", 2)[0]["content"], "Matthew 3:1-12")
        self.assert_2019_reading(fake_office(D(2026, 12, 17), morning_evening_prayer_lectionary="2019"), "ep")

    def test_choices_wait_for_alternative_lectionaries(self, *mocks):
        office = fake_office(D(2026, 12, 17), alternative_lectionaries="off")
        self.assertEqual(lectionary.chosen(office.settings, "mp"), "2019")
        self.assertEqual(lectionary.chosen(office.settings, "midday"), "2019")
        self.assert_2019_reading(office)

    def test_third_lesson_only_with_three_readings(self, *mocks):
        self.assertIsNone(MPThirdReading(fake_office(D(2026, 12, 17))).get_lines())
        lines = MPThirdReading(fake_office(D(2026, 12, 17), morning_evening_prayer_lectionary="1979-3")).get_lines()
        self.assertEqual([line["content"] for line in lines[:2]], ["The Third Lesson", "Matthew 3:1-12"])
        # The Reading Cycle is the 2019 lectionary's alone.
        self.assertIsNone(MPThirdReading(fake_office(D(2026, 12, 17), reading_cycle="2")).get_lines())

    def test_psalms_and_psalm_95_as_invitatory(self, *mocks):
        office = fake_office(D(2027, 2, 12))  # Friday after Ash Wednesday: 95* and 31
        with patch("office.api.views.index.get_psalms", return_value=[]) as get_psalms:
            lines = MPPsalms(office).get_psalm_lines()
            self.assertEqual(get_psalms.call_args[0][0], "31")
            self.assertEqual(lines[1]["content"], "1979 Daily Office Lectionary")
            EPPsalms(office).get_psalm_lines()
            self.assertEqual(get_psalms.call_args[0][0], "35")
        office.office_readings = SimpleNamespace(mp_psalms="1,2")
        office.thirty_day_psalter_day = SimpleNamespace(mp_psalms="1,2")
        office.date.season = SimpleNamespace(name="Lent")
        self.assertEqual(MPInvitatory(office).get_canticle_filename(), "venite_lent")

    def test_the_psalms_follow_the_lectionary(self, *mocks):
        for psalter in ("60", "30"):
            office = fake_office(D(2027, 2, 12), psalter=psalter)
            with patch("office.api.views.index.get_psalms", return_value=[]):
                self.assertEqual(EPPsalms(office).get_psalm_lines()[1]["content"], "1979 Daily Office Lectionary")
        office = fake_office(D(2027, 2, 12), morning_evening_prayer_lectionary="2019", psalter="30")
        with patch.object(MPPsalms, "thirty_days", return_value=["30"]):
            self.assertEqual(EPPsalms(office).get_psalm_lines(), ["30"])


class SettingTests(TestCase):
    def test_metadata(self):
        for name in ("alternative_lectionaries",) + tuple(lectionary.OFFICE_SETTINGS.values()):
            self.assertEqual(SETTING_UI_METADATA[name]["ui_category"], "Readings")

    def test_migration_adds_the_settings_once(self):
        names = [name for name, _, _, _ in migration.SETTINGS]
        # with the setting a later migration makes of these
        Setting.objects.filter(name__in=names + ["morning_evening_prayer_lectionary"]).delete()
        apocrypha = Setting.objects.create(
            name="apocrypha_readings", title="Apocrypha", site=1, setting_type=1, order=9
        )
        Setting.objects.filter(pk=apocrypha.pk).update(setting_string_order=30)
        Setting.objects.create(name="family", title="Family", site=2, setting_type=1, order=12)
        editor = SimpleNamespace(connection=SimpleNamespace(alias="default"))
        for _ in range(2):
            migration.forward(apps, editor)
        settings = Setting.objects.filter(name__in=names).order_by("order")
        self.assertEqual([setting.name for setting in settings], names)
        self.assertEqual(
            [(setting.order, setting.setting_string_order) for setting in settings],
            [(order, order + 21) for order in range(10, 15)],
        )
        self.assertEqual(
            list(settings[1].settingoption_set.order_by("order").values_list("value", "abbreviation")),
            [("2019", "A"), ("1979-2", "B"), ("1979-3", "C")],
        )
        self.assertEqual(
            list(settings[2].settingoption_set.order_by("order").values_list("value", flat=True)),
            ["2019", "1979-supplement"],
        )
        self.assertEqual(settings[0].settingoption_set.order_by("order").first().value, "off")

    def test_migration_undoes_its_earlier_version(self):
        Setting.objects.filter(name="morning_evening_prayer_lectionary").delete()
        psalter = Setting.objects.create(
            name="psalter",
            title="Psalter",
            site=1,
            setting_type=1,
            order=4,
            description=migration.EARLIER_PSALTER_DESCRIPTION[1],
        )
        SettingOption.objects.create(
            setting=psalter,
            order=0,
            name="60 Day",
            value="60",
            abbreviation="A",
            description="Pray through the psalms once every 60 days" + migration.BCP_2019,
        )
        SettingOption.objects.create(
            uuid=migration.owned_id("psalter-option:" + str(psalter.pk)),
            setting=psalter,
            order=2,
            name="1979 Lectionary",
            value="1979",
            abbreviation="C",
        )
        Setting.objects.create(
            uuid=migration.owned_id("setting"), name="daily_office_lectionary", title="Daily", site=1, setting_type=1
        )
        migration.forward(apps, SimpleNamespace(connection=SimpleNamespace(alias="default")))
        psalter.refresh_from_db()
        self.assertEqual(psalter.description, migration.EARLIER_PSALTER_DESCRIPTION[0])
        self.assertEqual(
            list(psalter.settingoption_set.values_list("value", "description")),
            [("60", "Pray through the psalms once every 60 days")],
        )
        self.assertFalse(Setting.objects.filter(name="daily_office_lectionary").exists())


class OnceADayTests(SimpleTestCase):
    def test_two_year_cycle_reads_all_three_at_each_office(self):
        date = D(2026, 12, 17)
        full = ["Isaiah 9:18-10:4", "II Peter 2:10-16", "Matthew 3:1-12"]
        self.assertEqual(lessons(date, "mp", once=True), full)
        self.assertEqual(lessons(date, "ep", once=True), full)

    def test_days_with_each_office_appointed_keep_them(self):
        self.assertEqual(len(lectionary.appointed(D(2027, 3, 28), "mp", once=True).lessons), 2)
        self.assertEqual(len(lectionary.appointed(D(2026, 12, 24), "ep", once=True).lessons), 2)
        self.assertEqual(len(lectionary.appointed(D(2026, 12, 24), "mp", once=True).lessons), 3)
        holy_saturday = lessons(D(2027, 3, 27), "ep", once=True)
        self.assertEqual(holy_saturday, ["Job 19:21-27", "Hebrews 4:1-16", "Romans 8:1-11"])
        good_friday = D(2027, 3, 26)
        self.assertEqual(lessons(good_friday, "mp", once=True)[1:], ["I Peter 1:10-20", "John 13:36-38"])
        self.assertEqual(lessons(good_friday, "ep", once=True)[1:], ["I Peter 1:10-20", "John 19:38-42"])


def kept_feasts(first_year, last_year):
    """The table's holy days near the 2019 calendar's days for them, as lectionary_1979.made_up takes them.

    A holy day on a Sunday, or from Palm Sunday to the Sunday after Easter, waits for the next free day, and a day
    keeps its own feast in the evening, not the next day's eve.
    """
    kept = {}
    for year in range(first_year, last_year + 1):
        sunday_before_easter = easter(year) - datetime.timedelta(days=7)
        days = [entry["day"] for entry in lectionary.data()["holy_days"] if entry.get("day")]
        feasts = sorted(datetime.datetime.strptime(f"{day} {year}", "%b %d %Y").date() for day in days)
        for feast in feasts:
            if lectionary.holy_day(feast.month, feast.day) is None:
                continue  # an eve
            day = feast
            while day.weekday() == 6 or 0 <= (day - sunday_before_easter).days <= 14 or day in kept:
                day += datetime.timedelta(days=1)
            kept[day] = (feast.month, feast.day)
    days = set(kept) | {day - datetime.timedelta(days=1) for day in kept}
    return {day: (kept.get(day), kept.get(day) or kept.get(day + datetime.timedelta(days=1))) for day in days}


class DisplacedLessonsTests(SimpleTestCase):
    SAINT_ANDREW = {D(2026, 11, 30): ((11, 30), None)}

    def made_up(self, date, feasts, **kwargs):
        return [
            (day, [lesson.passage() for lesson in lessons])
            for day, lessons in lectionary.made_up(date, feasts, **kwargs)
        ]

    def test_the_days_own_three_lessons_are_displaced(self):
        for once in (False, True):
            lessons = lectionary.displaced(D(2026, 11, 30), (11, 30), None, once)
            self.assertEqual(
                [lesson.passage() for lesson in lessons], ["Isaiah 1:10-20", "I Thessalonians 1:1-10", "Luke 20:1-8"]
            )

    def test_an_eve_displaces_only_what_the_morning_did_not_read(self):
        lessons = lectionary.displaced(D(2027, 2, 1), None, (2, 2))
        self.assertEqual([lesson.passage() for lesson in lessons], ["Mark 7:24-37"])
        self.assertEqual(lectionary.displaced(D(2027, 2, 1), None, (2, 2), once=True), ())

    def test_nothing_is_displaced_without_a_holy_day_or_on_the_days_after_christmas(self):
        self.assertEqual(lectionary.displaced(D(2027, 2, 1), None, None), ())
        self.assertEqual(lectionary.displaced(D(2026, 12, 28), (12, 27), None), ())

    def test_made_up_on_the_next_day_without_a_reading(self):
        expected = [(D(2026, 11, 30), ["Isaiah 1:10-20", "I Thessalonians 1:1-10", "Luke 20:1-8"])]
        self.assertEqual(self.made_up(D(2026, 12, 6), self.SAINT_ANDREW), expected)
        for date in (D(2026, 11, 29), D(2026, 12, 1), D(2026, 12, 5), D(2026, 12, 13)):
            self.assertEqual(self.made_up(date, self.SAINT_ANDREW), [], date)

    def test_at_most_three_a_day_in_order(self):
        feasts = {D(2027, 6, 23): (None, (6, 24)), D(2027, 6, 24): ((6, 24), None)}
        self.assertEqual(
            self.made_up(D(2027, 6, 27), feasts),
            [(D(2027, 6, 23), ["Luke 22:14-23"]), (D(2027, 6, 24), ["I Samuel 8:1-22", "Acts 6:15-7:16"])],
        )
        self.assertEqual(self.made_up(D(2027, 7, 4), feasts), [(D(2027, 6, 24), ["Luke 22:24-30"])])

    def test_the_note_names_what_displaced_them(self):
        for (date, feast, evening_feast), expected in {
            (D(2026, 12, 29), (12, 28), (12, 28)): "Tuesday, December 29, when the lessons read were those of "
            "the Holy Innocents.",
            (D(2027, 11, 25), "thanksgiving", None): "Thursday, November 25, when the lessons read were those of "
            "Thanksgiving Day.",
            (D(2027, 2, 1), None, (2, 2)): "Monday, February 1, when the lessons read at Evening Prayer were those of "
            "the Eve of the Presentation.",
            (D(2027, 2, 23), None, (2, 24)): "Tuesday, February 23, when the lessons read at Evening Prayer were "
            "those of the Eve of Saint Matthias the Apostle.",
            (D(2027, 9, 13), (9, 21), (9, 14)): "Monday, September 13, when the lessons read were those of "
            "Saint Matthew, Apostle and Evangelist and, at Evening Prayer, of the Eve of Holy Cross.",
        }.items():
            self.assertEqual(lectionary.made_up_note(date, feast, evening_feast), f"Made up from {expected}")

    def test_every_displaced_lesson_has_a_note(self):
        noted = set()
        for date, feasts in kept_feasts(2025, 2029).items():
            if lectionary.displaced(date, *feasts):
                note = lectionary.made_up_note(date, *feasts)
                self.assertRegex(note, r"^Made up from \w+, \w+ \d+, when the lessons read .*those of \S.*\.$")
                self.assertNotRegex(note, "of (The|Eve) ")
                noted.add(note.split("those of ")[1])
        self.assertGreater(len(noted), 40)

    def test_not_on_holy_days_or_principal_feasts(self):
        feasts = {D(2026, 11, 30): ((11, 30), None), D(2026, 12, 6): ((11, 30), None)}
        self.assertEqual(self.made_up(D(2026, 12, 6), feasts), [])
        self.assertTrue(self.made_up(D(2026, 12, 13), feasts))
        holy_week = {D(2027, 3, 24): ((3, 25), None)}
        self.assertEqual(self.made_up(D(2027, 3, 28), holy_week), [])  # Easter Day
        self.assertTrue(self.made_up(D(2027, 4, 4), holy_week))

    def test_the_last_ones_of_a_church_year_wait_past_advent(self):
        thanksgiving = {D(2027, 11, 25): ("thanksgiving", None)}
        self.assertEqual([day for day, _ in self.made_up(D(2027, 11, 28), thanksgiving)], [D(2027, 11, 25)])

    def test_every_displaced_lesson_is_made_up_once(self):
        feasts = kept_feasts(2025, 2029)
        for once in (False, True):
            owed, read, date = [], [], advent(2026)
            while date < advent(2028):
                lessons = [
                    (day, lesson.citation) for day, found in lectionary.made_up(date, feasts, once) for lesson in found
                ]
                self.assertFalse(lessons and lectionary.midday(date), date)
                self.assertTrue(all((date - day).days <= 40 for day, _ in lessons), date)
                read += lessons
                owed += [
                    (date, lesson.citation)
                    for lesson in lectionary.displaced(date, *feasts.get(date, (None, None)), once=once)
                ]
                date += datetime.timedelta(days=1)
            self.assertGreater(len(owed), 150)
            self.assertEqual(len(read), len(set(read)))
            read = [item for item in read if item[0] >= advent(2026)]
            self.assertEqual(read, owed[: len(read)])
            self.assertLessEqual(len(owed) - len(read), 6)


class MiddaySupplementTests(SimpleTestCase):
    def test_weekdays_of_the_weeks_every_year_reaches(self):
        self.assertEqual(lectionary.midday(D(2026, 12, 17)), ["Isaiah 29:13-30:17"])  # 3 Advent, Year One
        self.assertEqual(lectionary.midday(D(2027, 6, 14)), ["Ezekiel 14-15"])  # Proper 6

    def test_feasts_keep_their_gospels(self):
        self.assertEqual(lectionary.midday(D(2026, 12, 25)), ["Luke 2:1-21"])
        self.assertEqual(lectionary.midday(D(2027, 3, 26)), ["John 19"])  # Good Friday

    def test_days_without_one(self):
        self.assertEqual(lectionary.midday(D(2026, 12, 20)), [])  # Sunday
        self.assertEqual(lectionary.midday(D(2027, 3, 28)), [])  # Easter Day
        self.assertEqual(lectionary.midday(D(2026, 12, 29)), [])  # may be a Sunday in another year

    def test_epiphany_4_to_8_share_readings_with_propers_1_to_5(self):
        table = lectionary._midday_table()
        for number in (1, 2):
            for week in range(4, 9):
                for day in lectionary.DAY_NAMES[:6]:
                    self.assertEqual(
                        table[(number, f"Week of {week} Epiphany", day)], table[(number, f"Proper {week - 3}", day)]
                    )

    def test_completes_the_bible_in_any_two_years(self):
        """Every verse but the Psalms, the Apocrypha's too, with two lessons an Office or three."""
        chapters = {name: counts for name, _, _, counts, *_ in ESV_CANON.books.values()}
        del chapters["Psalms"]
        del chapters["Additions to Esther"]  # which the canon numbers otherwise
        everything = {
            (b, c, v) for b, counts in chapters.items() for c, n in enumerate(counts, 1) for v in range(1, n + 1)
        }
        # Numbers for which the ESV has no verse.
        everything -= {
            ("Sirach", 19, 18),
            ("Sirach", 19, 19),
            ("Sirach", 43, 34),
            ("Sirach", 43, 35),
            ("Tobit", 7, 18),
        }

        @lru_cache(maxsize=None)
        def verses(passage):
            book, body = re.match(r"((?:I{1,3} )?[A-Za-z ]+?) (\d.*)$", passage).groups()
            found = set()
            if book in chapters:
                for start, end, _ in lectionary._pieces(body, len(chapters[book]) == 1):
                    for c in range(start[0], end[0] + 1):
                        first = (start[1] or 1) if c == start[0] else 1
                        last = (end[1] if c == end[0] else None) or chapters[book][c - 1]
                        found.update((book, c, v) for v in range(first, last + 1))
            return found

        def unread(year, once, feasts):
            missing, date = set(everything), advent(year)
            while date < advent(year + 1):
                passages = lectionary.midday(date)
                feast, evening_feast = feasts.get(date, (None, None))
                for office in ("mp", "ep"):
                    appointed = lectionary.appointed(date, office, feast, evening_feast, once)
                    passages += [lesson.passage() for lesson in appointed.lessons]
                if feast or evening_feast:  # made up later
                    passages += [lesson.passage() for lesson in lectionary.displaced(date, feast, evening_feast, once)]
                for passage in passages:
                    missing -= verses(passage)
                date += datetime.timedelta(days=1)
            return missing

        # Easter early and late: 2008 (March 23), 2038 (April 25), and the years beside them.
        # The Fourth Sunday of Advent takes the morning of December 24 in 2006 and 2017.
        for once in (False, True):
            for year in (2006, 2007, 2017, 2026, 2036, 2037):
                for feasts in ({}, kept_feasts(year, year + 2)):
                    missing = unread(year, once, feasts) & unread(year + 1, once, feasts)
                    self.assertEqual(sorted(missing)[:5], [], (year, once, bool(feasts)))

    def test_keyed_to_days_of_the_table(self):
        table = {
            (number, entry.get("week"), entry["day"])
            for number, key in ((1, "year_one"), (2, "year_two"))
            for entry in lectionary.data()[key]
        }
        keys = set(lectionary._midday_table())
        self.assertEqual(len(keys), 656)
        self.assertEqual(keys - table, set())

    def test_every_passage_reads(self):
        import scriptures

        passages = list(lectionary.all_midday_passages())
        self.assertGreater(len(passages), 700)
        for passage in passages:
            self.assertTrue(scriptures.extract(passage), passage)
            self.assertIn(lectionary.testament(passage), ("OT", "NT", "DC"), passage)
        for book in ("I Chronicles", "Tobit", "Additions to Esther", "Susanna", "Prayer of Manasseh", "I Esdras"):
            self.assertTrue(any(passage.startswith(book + " ") for passage in passages), book)


class MisreadReferenceTests(SimpleTestCase):
    def test_ranges_past_a_chapter_python_scriptures_numbers_shorter(self):
        import scriptures

        from office.utils import misread_reference

        for passage in ("Sirach 24:13-34", "II Esdras 7:127-140", "Additions to Esther 13-14", "III John 1-15"):
            self.assertTrue(misread_reference(passage, scriptures.extract(passage)[0]), passage)
        for passage in ("Sirach 1", "Isaiah 3:16-4:1", "Susanna 1-32", "Obadiah 1-14", "Song of Songs 1-3"):
            self.assertFalse(misread_reference(passage, scriptures.extract(passage)[0]), passage)

    def test_announced_as_written(self):
        from office.utils import passage_to_citation

        self.assertEqual(
            passage_to_citation("II Esdras 7:127-140"),
            "A reading from the Second Book of Esdras, beginning with the seventh chapter, "
            "the one hundred and twenty-seventh verse",
        )
        self.assertEqual(
            passage_to_citation("Isaiah 3:16-4:1"),
            "A reading from the Prophet Isaiah, beginning with the third chapter, the sixteenth verse",
        )

    def test_import_fetches_them_as_written(self):
        from office.management.commands.import_scripture import Command

        self.assertEqual(Command().parse_passage("Judith 8:18-36"), "Judith 8:18-36")
        self.assertEqual(Command().parse_passage("Isaiah 3:16-4:1"), "Isaiah 3:16-4:1")


@patch.object(GenericDailyOfficeSerializer, "reading_voice", return_value=None)
@patch.object(GenericDailyOfficeSerializer, "handle_html", side_effect=lambda text, **kwargs: text)
class MiddayOfficeTests(TestCase):
    church_year = ()

    def midday(self, date, **settings):
        office = fake_office(date, language_style="contemporary", **settings)
        with patch("office.midday_readings.get_church_year", return_value=self.church_year) as self.calendar:
            self.lines = MiddayScripture(office).get_lines()
        return [line["content"] for line in self.lines]

    def test_supplementary_readings_with_the_1979_lectionary(self, *mocks):
        Scripture.objects.create(passage="Zechariah 12:10-14", esv="<p>they shall mourn for him</p>")
        contents = self.midday(D(2027, 3, 27))  # Holy Saturday
        self.assertEqual(contents[0], "The Reading")
        self.assertEqual(contents[1], "Zechariah 12:10-14")
        self.assertTrue(any("they shall mourn" in str(content) for content in contents))
        self.assertIn("The Word of the Lord.", contents)
        self.assertIn("Deuteronomy 20", contents)  # the second passage, its text not yet imported
        self.assertIn("The text of this reading is not yet available here.", contents)
        self.assertEqual(contents[-1], "A meditation, silent or spoken, may follow.")

    def test_makes_up_the_lessons_a_holy_day_displaced(self, *mocks):
        Scripture.objects.create(passage="Isaiah 1:10-20", esv="<p>Hear the word of the LORD</p>")
        saint_andrew = SimpleNamespace(name="Andrew the Apostle", month=11, day=30)
        self.church_year = [SimpleNamespace(date=D(2026, 11, 30), primary=saint_andrew, primary_evening=saint_andrew)]
        contents = self.midday(D(2026, 12, 6))
        note = "Made up from Monday, November 30, when the lessons read were those of Saint Andrew the Apostle."
        self.assertEqual(
            contents[:2],
            ["The Reading", "Isaiah 1:10-20"],
        )
        self.assertEqual(self.lines[0]["source"], f"1979 Daily Office Lectionary. {note}")
        self.assertTrue(any("Hear the word of the LORD" in str(content) for content in contents))
        self.assertIn("I Thessalonians 1:1-10", contents)
        self.assertIn("Luke 20:1-8", contents)
        self.assertFalse(any("Made up from" in str(content) for content in contents))
        self.assertEqual(contents[-1], "A meditation, silent or spoken, may follow.")

        self.assertEqual(self.midday(D(2026, 12, 13))[2], "JOHN 12:31-32")  # nothing left to make up
        for settings in ({"midday_prayer_lectionary": "aelfric-week"}, {"alternative_lectionaries": "off"}):
            self.assertEqual(self.midday(D(2026, 12, 6), **settings)[2], "JOHN 12:31-32")
            self.calendar.assert_not_called()

    def test_the_source_tells_the_lessons_of_several_days_apart(self, *mocks):
        made_up = [("Made up from Monday.", ["Mark 7:24-37"]), ("Made up from Tuesday.", ["Isaiah 1", "Mark 8:1-10"])]
        self.assertEqual(
            midday_readings.made_up_source(made_up).split("\n"),
            [
                "1979 Daily Office Lectionary",
                "Mark 7:24-37: Made up from Monday.",
                "Isaiah 1; Mark 8:1-10: Made up from Tuesday.",
            ],
        )

    def test_usual_reading_without_a_supplementary_one(self, *mocks):
        contents = self.midday(D(2026, 12, 20))  # Sunday
        self.assertEqual(contents[2], "JOHN 12:31-32")

    def test_usual_reading_without_the_supplement(self, *mocks):
        contents = self.midday(D(2026, 12, 31), midday_prayer_lectionary="2019")  # Thursday
        self.assertEqual(contents[2], "JOHN 12:31-32")

    def test_supplement_waits_for_alternative_lectionaries(self, *mocks):
        contents = self.midday(D(2026, 12, 31), alternative_lectionaries="off")
        self.assertEqual(contents[2], "JOHN 12:31-32")
