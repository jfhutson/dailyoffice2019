import datetime
import importlib
from types import SimpleNamespace
from unittest.mock import patch

from django.apps import apps
from django.test import SimpleTestCase, TestCase

from office import midday_readings
from office.api.views.index import GenericDailyOfficeSerializer, MiddayScripture
from office.models import Scripture, Setting, SettingOption
from office.test_lectionary_1979 import fake_office

migration = importlib.import_module("office.migrations.0042_midday_lectionary_aelfric")
D = datetime.date
ON = {"alternative_lectionaries": "on"}


class ShortPassageTests(SimpleTestCase):
    def week(self, **settings):
        # Sunday 3 January 2027 to Saturday 9 January.
        return [midday_readings.short_passage(settings, D(2027, 1, 3) + datetime.timedelta(days=n)) for n in range(7)]

    def test_the_prayer_books_turn(self):
        self.assertEqual(
            self.week(),
            ["john", "john", "corinthians", "malachi", "john", "corinthians", "malachi"],
        )

    def test_the_customarys_division(self):
        expected = ["john", "corinthians", "corinthians", "corinthians", "malachi", "malachi", "john"]
        for choice in ("aelfric-week", "aelfric-supplement", "1979-supplement"):
            beside = "1979-2" if choice == "1979-supplement" else "2019"
            week = self.week(**ON, midday_prayer_lectionary=choice, morning_evening_prayer_lectionary=beside)
            self.assertEqual(week, expected, choice)

    def test_a_supplement_is_read_only_beside_its_own_lectionary(self):
        read_beside = {
            "aelfric-supplement": ["2019"],
            "1979-supplement": ["1979-2", "1979-3"],
            "aelfric-week": ["2019", "1979-2", "1979-3", "rec-2005", "1945", "1928"],
        }
        for choice, lectionaries in read_beside.items():
            for office in ("2019", "1979-2", "1979-3", "rec-2005", "1945", "1928"):
                settings = dict(ON, midday_prayer_lectionary=choice, morning_evening_prayer_lectionary=office)
                expected = choice if office in lectionaries else "2019"
                self.assertEqual(midday_readings.chosen(settings), expected, (choice, office))

    def test_the_prayer_books_turn_without_alternative_lectionaries(self):
        self.assertEqual(self.week(midday_prayer_lectionary="aelfric-week")[1], "john")


class AelfricSupplementTests(SimpleTestCase):
    def test_by_date(self):
        self.assertEqual(midday_readings.aelfric_supplement(D(2027, 1, 2)), ["Wisdom 12"])
        self.assertEqual(midday_readings.aelfric_supplement(D(2027, 2, 3)), ["I Esdras 1:46-58"])
        self.assertEqual(midday_readings.aelfric_supplement(D(2027, 6, 24)), ["Prayer of Azariah 1-27"])
        self.assertEqual(midday_readings.aelfric_supplement(D(2026, 12, 29)), ["Letter of Jeremiah 1-40"])

    def test_blank_days(self):
        self.assertEqual(midday_readings.aelfric_supplement(D(2027, 1, 27)), [])
        self.assertEqual(midday_readings.aelfric_supplement(D(2028, 2, 29)), [])

    def test_moveable_holy_days_first(self):
        # Easter 2027 is 28 March.
        self.assertEqual(midday_readings.aelfric_supplement(D(2027, 2, 10)), ["Hebrews 12:3-17"])
        self.assertEqual(midday_readings.aelfric_supplement(D(2027, 3, 26)), ["Genesis 22:1-18"])
        self.assertEqual(midday_readings.aelfric_supplement(D(2027, 3, 28)), ["Exodus 12:1-28"])
        self.assertEqual(midday_readings.aelfric_supplement(D(2027, 5, 6)), ["Daniel 7:9-14"])
        self.assertEqual(midday_readings.aelfric_supplement(D(2027, 5, 18)), ["Joel 2:21-32"])

    def test_every_passage_is_written_out(self):
        for passage in midday_readings.all_aelfric_passages():
            self.assertRegex(passage, r"^(I{1,2} )?[A-Z][A-Za-z ]+ \d+(:\d+)?(-\d+(:\d+)?)?$", passage)


@patch.object(GenericDailyOfficeSerializer, "reading_voice", return_value=None)
@patch.object(GenericDailyOfficeSerializer, "handle_html", side_effect=lambda text, **kwargs: text)
class MiddayScriptureTests(TestCase):
    def midday(self, date, **settings):
        office = fake_office(date, language_style="contemporary", **settings)
        with patch("office.midday_readings.get_church_year", return_value=()):  # without holy days
            return [line["content"] for line in MiddayScripture(office).get_lines()]

    def test_customary_by_the_week(self, *mocks):
        contents = self.midday(D(2026, 12, 19), midday_prayer_lectionary="aelfric-week")  # Saturday
        self.assertEqual(contents[2], "JOHN 12:31-32")
        contents = self.midday(D(2026, 12, 21), midday_prayer_lectionary="aelfric-week")  # Monday
        self.assertEqual(contents[2], "2 CORINTHIANS 5:17-18")

    def test_customary_supplement(self, *mocks):
        customary = dict(midday_prayer_lectionary="aelfric-supplement", morning_evening_prayer_lectionary="2019")
        Scripture.objects.create(passage="Sirach 41", esv="<p>O death, how bitter</p>")
        contents = self.midday(D(2026, 12, 22), **customary)
        self.assertEqual(contents[:2], ["The Reading", "Sirach 41"])
        self.assertTrue(any("how bitter" in str(content) for content in contents))
        contents = self.midday(D(2026, 12, 31), **customary)  # Thursday, blank
        self.assertEqual(contents[2], "MALACHI 1:11")

    def test_1979_supplement_without_a_reading_keeps_the_customarys_division(self, *mocks):
        contents = self.midday(D(2026, 12, 21))  # Monday of 4 Advent, which some years skip
        self.assertEqual(contents[2], "2 CORINTHIANS 5:17-18")


class MigrationTests(TestCase):
    def test_adds_the_options_once(self):
        Setting.objects.filter(name="midday_prayer_lectionary").delete()
        setting = Setting.objects.create(name="midday_prayer_lectionary", title="Midday", site=1, setting_type=1)
        SettingOption.objects.create(setting=setting, order=0, name="2019", value="2019", abbreviation="A")
        SettingOption.objects.create(setting=setting, order=1, name="1979", value="1979-supplement", abbreviation="B")
        editor = SimpleNamespace(connection=SimpleNamespace(alias="default"))
        for _ in range(2):
            migration.forward(apps, editor)
        options = setting.settingoption_set.order_by("order")
        self.assertEqual(
            [(o.value, o.abbreviation) for o in options],
            [("2019", "A"), ("aelfric-week", "C"), ("aelfric-supplement", "D"), ("1979-supplement", "B")],
        )
        self.assertIn('href="/midday-supplement-1979"', options.last().description)
        self.assertIn("saint-aelfric-customary.org", options[1].description)
