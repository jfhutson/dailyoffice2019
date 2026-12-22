import datetime
import importlib
from types import SimpleNamespace
from unittest.mock import patch

from django.apps import apps
from django.test import SimpleTestCase, TestCase

from office import historic_lectionaries as lectionaries
from office.api.views.index import (
    SETTING_UI_METADATA,
    EPPsalms,
    GenericDailyOfficeSerializer,
    MPInvitatory,
    MPPsalms,
    MPThirdReading,
    Office,
    ReadingModule,
)
from office.context_processors import settings_dict
from office.models import Scripture, Setting, SettingOption

migration = importlib.import_module("office.migrations.0043_historic_lectionaries")
consolidation = importlib.import_module("office.migrations.0044_one_office_lectionary")
D = datetime.date
TABLES = ("rec-2005", "1945", "1928")


def lessons(table, date, office, **kwargs):
    return [lesson.passage() for lesson in lectionaries.appointed(table, date, office, **kwargs).lessons]


class ChurchYearTests(SimpleTestCase):
    def test_every_day_has_an_entry(self):
        for table in TABLES:
            day = D(2024, 1, 1)
            while day < D(2045, 1, 1):
                appointed = lectionaries.appointed(table, day, "mp")
                self.assertEqual(len(appointed.lessons), 2, (table, day))
                if table != "1928":
                    self.assertTrue(appointed.psalms, (table, day))
                day += datetime.timedelta(days=1)

    def test_seasons(self):
        cases = {
            D(2026, 11, 29): ("Advent 1", "Sunday"),
            D(2026, 12, 25): ("Christmas", "Dec 25"),
            D(2026, 12, 27): ("Christmas 1", "Sunday"),
            D(2027, 1, 3): ("Christmas 2", "Sunday"),
            D(2027, 1, 10): ("Epiphany 1", "Sunday"),
            D(2027, 1, 24): ("Septuagesima", "Sunday"),
            D(2027, 2, 10): ("Quinquagesima", "Wednesday"),
            D(2027, 3, 21): ("Lent 6", "Sunday"),
            D(2027, 3, 29): ("Easter", "Monday"),
            D(2027, 5, 6): ("Easter 5", "Thursday"),
            D(2027, 5, 9): ("Ascension", "Sunday"),
            D(2027, 5, 16): ("Whitsunday", "Sunday"),
            D(2027, 5, 23): ("Trinity", "Sunday"),
            D(2027, 5, 30): ("Trinity 1", "Sunday"),
        }
        for date, expected in cases.items():
            self.assertEqual(lectionaries.key("1945", date), expected, date)

    def test_days_after_the_epiphany(self):
        # Dated in the 1945 and REC tables until the first Sunday after the Epiphany; by weekday in 1928's.
        self.assertEqual(lectionaries.key("1945", D(2027, 1, 8)), ("Christmas", "Jan 8"))
        self.assertEqual(lectionaries.key("rec-2005", D(2027, 1, 8)), ("Christmas", "Jan 8"))
        self.assertEqual(lectionaries.key("1928", D(2027, 1, 8)), ("Epiphany", "Friday"))
        self.assertEqual(lectionaries.key("1945", D(2026, 1, 12)), ("Epiphany 1", "Monday"))

    def test_christmas_eve(self):
        self.assertEqual(lessons("1945", D(2026, 12, 24), "mp"), ["Baruch 4:36-5:9", "Luke 1:67-80"])
        self.assertEqual(lectionaries.key("1928", D(2026, 12, 24)), ("Advent 4", "Thursday"))

    def test_sundays_before_advent(self):
        # 1945 and REC: the last three Sundays are always those before Advent.
        self.assertEqual(lectionaries.key("1945", D(2038, 11, 7)), ("Before Advent 3", "Sunday"))
        self.assertEqual(lectionaries.key("1945", D(2038, 10, 31)), ("Trinity 19", "Sunday"))
        # 1928: only the Sunday next before Advent; the 25th and 26th Sundays after Trinity
        # read the lessons of the Sundays omitted after the Epiphany.
        self.assertEqual(lectionaries.key("1928", D(2038, 11, 14)), ("Trinity 21", "Sunday"))
        self.assertEqual(lectionaries.key("1928", D(2008, 11, 23)), ("Before Advent 1", "Sunday"))
        epiphany_5 = lectionaries._seasonal("1928")[("Epiphany 5", "Sunday")]["mp"][0]["lessons"]
        self.assertEqual(lessons("1928", D(2008, 11, 9), "mp"), epiphany_5)
        self.assertEqual(lectionaries.key("1928", D(2008, 11, 9)), ("Trinity 25", "Sunday"))
        self.assertEqual(lessons("1928", D(2027, 11, 14), "mp"), ["Daniel 3:8-30", "Mark 10:46-52"])  # Epiphany 6
        # whose weekdays have their own lessons
        self.assertEqual(lessons("1928", D(2027, 11, 15), "ep"), ["Sirach 28:1-11", "Hebrews 10:38-11:16"])

    def test_autumn_ember_days(self):
        self.assertEqual(lectionaries.key("1945", D(2027, 9, 15)), ("Autumn Ember", "Wednesday"))
        self.assertEqual(lectionaries.key("rec-2005", D(2027, 9, 18)), ("Autumn Ember", "Saturday"))
        # optional in 1928
        self.assertEqual(lectionaries.key("1928", D(2027, 9, 15)), ("Trinity 16", "Wednesday"))


class AppointedTests(SimpleTestCase):
    def test_psalms_and_lessons(self):
        first_advent = lectionaries.appointed("1945", D(2026, 11, 29), "mp")
        self.assertEqual(first_advent.psalms, "50")
        self.assertEqual(
            [lesson.passage() for lesson in first_advent.lessons], ["Malachi 3:1-6, 4:4-6", "Luke 1:5-25"]
        )
        # a single verse reads to the end of the chapter; other single verses do not
        self.assertEqual(lessons("1945", D(2026, 11, 30), "ep"), ["Isaiah 1:10-20", "Revelation 3:14-22"])
        self.assertEqual(lessons("1945", D(2027, 10, 31), "mp")[0], "Jeremiah 29:1, 4-14")

    def test_holy_days_and_eves(self):
        andrew = (11, 30)
        for table in TABLES:
            self.assertIn("Andrew", lectionaries.appointed(table, D(2027, 11, 30), "mp", feast=andrew).title)
            eve = lectionaries.appointed(table, D(2027, 11, 29), "ep", evening_feast=andrew)
            self.assertTrue(eve.title.startswith("Eve of"), table)
        self.assertEqual(lessons("1928", D(2027, 11, 30), "mp", feast=andrew), ["Numbers 10:29-36", "John 1:29-42"])
        self.assertEqual(
            lessons("rec-2005", D(2027, 11, 29), "ep", evening_feast=andrew), ["Zechariah 8:20-23", "John 12:20-36"]
        )

    def test_thanksgiving_and_independence_day(self):
        for table in TABLES:
            self.assertEqual(
                lectionaries.appointed(table, D(2026, 11, 26), "mp", feast="thanksgiving").title, "Thanksgiving Day"
            )
            self.assertEqual(lessons(table, D(2026, 7, 4), "mp", feast=(7, 4))[1], "John 8:31-36")

    def test_1928_psalms(self):
        # Proper Psalms, the Psalms for the Sundays, and none (the monthly Psalter) on other days
        self.assertEqual(lectionaries.appointed("1928", D(2027, 2, 10), "ep").psalms, "102,130,143")
        self.assertEqual(lectionaries.appointed("1928", D(2027, 1, 24), "mp").psalms, "8,148")
        self.assertIsNone(lectionaries.appointed("1928", D(2027, 1, 25), "mp").psalms)
        self.assertEqual(lectionaries.appointed("1928", D(2027, 8, 6), "mp", feast=(8, 6)).psalms, "27,61,93")

    def test_a_lesson_running_into_the_next_book(self):
        lesson = lectionaries.appointed("1928", D(2027, 1, 13), "ep").lessons[0]
        self.assertEqual(lesson.passages, ("I Kings 22:51-53", "II Kings 1"))

    def test_apocryphal_additions_and_numbering(self):
        passages = set(lectionaries.all_passages())
        self.assertIn("Additions to Esther 13:8-18", passages)
        self.assertIn("Prayer of Azariah 29-37", passages)


def fake_office(date, **settings):
    office = Office.__new__(Office)
    office.settings = dict(
        alternative_lectionaries="on",
        morning_evening_prayer_lectionary="1945",
        midday_prayer_lectionary="2019",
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
    office.date = SimpleNamespace(date=date, primary=commemoration, primary_evening=commemoration)
    return office


@patch.object(GenericDailyOfficeSerializer, "reading_voice", return_value=None)
@patch.object(GenericDailyOfficeSerializer, "handle_html", side_effect=lambda text, **kwargs: text)
class OfficeTests(TestCase):
    def test_reading_text_comes_from_scripture(self, *mocks):
        Scripture.objects.create(passage="Malachi 3:1-6, 4:4-6", esv="<p>Behold, I send my messenger</p>")
        lines = ReadingModule(fake_office(D(2026, 11, 29))).get_lines_for_reading("mp", 1)
        contents = [line["content"] for line in lines]
        self.assertEqual(contents[0], "Malachi 3:1-6, 4:4-6")
        self.assertTrue(any("my messenger" in str(content) for content in contents))

    def test_missing_text_shows_the_citation(self, *mocks):
        lines = ReadingModule(fake_office(D(2026, 11, 29))).get_lines_for_reading("ep", 2)
        self.assertEqual(lines[0]["content"], "Matthew 25:1-13")
        self.assertEqual(lines[-1]["line_type"], "rubric")

    def test_two_lessons_only(self, *mocks):
        office = fake_office(D(2026, 11, 29))
        self.assertIsNone(ReadingModule(office).get_lines_for_reading("mp", 3))
        self.assertIsNone(MPThirdReading(office).get_lines())

    def test_a_lesson_in_two_books(self, *mocks):
        office = fake_office(D(2027, 1, 13), morning_evening_prayer_lectionary="1928")
        lines = ReadingModule(office).get_lines_for_reading("ep", 1)
        citations = [line["content"] for line in lines if line["line_type"] == "subheading"]
        self.assertEqual(citations, ["I Kings 22:51-53", "II Kings 1"])

    def test_psalms(self, *mocks):
        office = fake_office(D(2026, 11, 29))
        with patch("office.api.views.index.get_psalms", return_value=[]) as get_psalms:
            lines = MPPsalms(office).get_psalm_lines()
            self.assertEqual(get_psalms.call_args[0][0], "50")
            self.assertEqual(lines[1]["content"], lectionaries.SUBHEADINGS["1945"])
            EPPsalms(office).get_psalm_lines()
            self.assertEqual(get_psalms.call_args[0][0], "48,126")

    def test_psalm_95_as_invitatory(self, *mocks):
        office = fake_office(D(2027, 3, 19))  # Friday, Lent 5: "95 & 141:1-4, 146"
        with patch("office.api.views.index.get_psalms", return_value=[]) as get_psalms:
            MPPsalms(office).get_psalm_lines()
            self.assertEqual(get_psalms.call_args[0][0], "141:1-4,146")
        office.office_readings = SimpleNamespace(mp_psalms="1,2")
        office.thirty_day_psalter_day = SimpleNamespace(mp_psalms="1,2")
        office.date.season = SimpleNamespace(name="Lent")
        self.assertEqual(MPInvitatory(office).get_canticle_filename(), "venite_lent")

    def test_1928_reads_the_monthly_psalter_on_other_days(self, *mocks):
        office = fake_office(D(2027, 1, 25), morning_evening_prayer_lectionary="1928")
        with patch.object(MPPsalms, "thirty_days", return_value=["30"]):
            self.assertEqual(MPPsalms(office).get_psalm_lines(), ["30"])

    def test_the_psalms_follow_the_lectionary(self, *mocks):
        office = fake_office(D(2026, 11, 29), psalter="30")
        with patch("office.api.views.index.get_psalms", return_value=[]):
            self.assertEqual(MPPsalms(office).get_psalm_lines()[1]["content"], lectionaries.SUBHEADINGS["1945"])

    def test_choices_wait_for_alternative_lectionaries(self, *mocks):
        office = fake_office(D(2026, 11, 29), alternative_lectionaries="off")
        self.assertIsNone(lectionaries.chosen(office.settings, "mp"))
        self.assertFalse(lectionaries.uses(office.settings, "mp"))


class SettingTests(TestCase):
    def test_metadata_and_context(self):
        name = consolidation.NAME
        self.assertEqual(SETTING_UI_METADATA[name]["ui_category"], "Readings")
        settings = {setting["name"]: setting for setting in settings_dict}
        self.assertEqual(
            (settings[name]["title"], settings[name]["help_text"]), (consolidation.TITLE, consolidation.DESCRIPTION)
        )
        values = [option["value"] for option in settings[name]["options"]]
        self.assertEqual(values[-3:], [value for _, value, _ in migration.OFFICE_OPTIONS])
        for removed in consolidation.REMOVED:
            self.assertNotIn(removed, settings)
            self.assertNotIn(removed, SETTING_UI_METADATA)

    def test_migration_adds_the_choices_and_setting_once(self):
        editor = SimpleNamespace(connection=SimpleNamespace(alias="default"))
        Setting.objects.filter(
            name__in=(migration.NAME,) + migration.OFFICE_SETTINGS + (migration.AFTER, "after")
        ).delete()
        office_settings = []
        for order, name in enumerate(migration.OFFICE_SETTINGS):
            setting = Setting.objects.create(name=name, title=name, site=1, setting_type=1, order=order * 3 + 1)
            for index, value in enumerate(("2019", "1979-2", "1979-3")):
                SettingOption.objects.create(
                    setting=setting, order=index, name=value, value=value, abbreviation="ABC"[index]
                )
            office_settings.append(setting)
        Setting.objects.create(name=migration.AFTER, title="1979 psalms", site=1, setting_type=1, order=5)
        Setting.objects.create(name="after", title="After", site=1, setting_type=1, order=6)
        for _ in range(2):
            migration.forward(apps, editor)
        for setting in office_settings:
            self.assertEqual(
                list(setting.settingoption_set.order_by("order").values_list("value", "abbreviation")),
                [("2019", "A"), ("1979-2", "B"), ("1979-3", "C"), ("rec-2005", "D"), ("1945", "E"), ("1928", "F")],
            )
        new = Setting.objects.get(name=migration.NAME)
        self.assertEqual(new.order, 6)
        self.assertEqual(Setting.objects.get(name="after").order, 7)
        self.assertEqual(
            list(new.settingoption_set.order_by("order").values_list("value", flat=True)), ["table", "cycle"]
        )

    def test_migration_leaves_one_lectionary_and_no_gap_for_share_links(self):
        editor = SimpleNamespace(connection=SimpleNamespace(alias="default"))
        Setting.objects.all().delete()
        names = [
            consolidation.ALTERNATIVES,
            consolidation.OLD_NAME,
            "midday_prayer_lectionary",
            "evening_prayer_lectionary",
            "lectionary_1979_psalms",
            "midday_prayer_psalms",
            "historic_lectionary_psalms",
            "daily_examen",
        ]
        for place, name in enumerate(names):
            setting = Setting.objects.create(
                name=name, title=name, site=1, setting_type=1, order=place, setting_string_order=place
            )
            SettingOption.objects.create(setting=setting, order=0, name="2019", value="2019", abbreviation="A")
        for _ in range(2):
            consolidation.forward(apps, editor)
        self.assertEqual(
            list(Setting.objects.order_by("setting_string_order").values_list("name", "setting_string_order")),
            [
                (consolidation.ALTERNATIVES, 0),
                (consolidation.NAME, 1),
                ("midday_prayer_lectionary", 2),
                ("midday_prayer_psalms", 3),
                ("daily_examen", 4),
            ],
        )
        office = Setting.objects.get(name=consolidation.NAME)
        self.assertEqual(office.title, consolidation.TITLE)
        self.assertEqual(office.settingoption_set.count(), 1)
        # Undone, it has its earlier name, which the migrations before this one look for.
        consolidation.backward(apps, editor)
        self.assertEqual(Setting.objects.get(pk=office.pk).name, consolidation.OLD_NAME)
