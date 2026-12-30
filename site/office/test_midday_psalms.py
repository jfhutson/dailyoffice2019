import datetime
import importlib
from types import SimpleNamespace

from django.apps import apps
from django.test import SimpleTestCase, TestCase

from office import midday_psalms
from office.models import Setting

migration = importlib.import_module("office.migrations.0041_midday_prayer_psalms")
D = datetime.date


def aelfric(day, primary_rank=None, *ranks):
    return midday_psalms.aelfric(day, primary_rank, set(ranks) | ({primary_rank} if primary_rank else set()))


def calendar_date(day, *ranks):
    commemorations = [SimpleNamespace(rank=SimpleNamespace(name=rank)) for rank in ranks]
    return SimpleNamespace(date=day, primary=commemorations[0] if commemorations else None, all=commemorations)


class AelfricCycleTests(SimpleTestCase):
    def test_advent_by_the_week_of_the_season(self):
        self.assertEqual(aelfric(D(2026, 11, 29)), "124,126")  # First Sunday of Advent
        self.assertEqual(aelfric(D(2026, 11, 30), "ADVENT_FERIA"), "19")  # Week I Monday
        self.assertEqual(aelfric(D(2026, 12, 7)), "119:81-96")  # Week II Monday
        self.assertEqual(aelfric(D(2026, 12, 14)), "19")  # Week III is Week I again
        self.assertEqual(aelfric(D(2026, 12, 18), "EMBER_DAY"), "119:49-64")

    def test_holy_days_take_the_psalms_of_ascent(self):
        self.assertEqual(aelfric(D(2026, 12, 21), "ADVENT_FERIA"), "119:81-96")
        self.assertEqual(aelfric(D(2026, 12, 21), "HOLY_DAY"), "128")  # Thomas, in Week II
        self.assertEqual(aelfric(D(2027, 8, 6), "HOLY_DAY"), "125")  # Transfiguration
        self.assertEqual(aelfric(D(2027, 1, 6), "PRINCIPAL_FEAST"), "123")  # Epiphany, before its First Sunday

    def test_christmas(self):
        self.assertEqual(aelfric(D(2026, 12, 25)), "125")  # Friday, before the First Sunday
        self.assertEqual(aelfric(D(2026, 12, 27)), "120")  # First Sunday of Christmas
        self.assertEqual(aelfric(D(2027, 1, 2)), "126")
        self.assertEqual(aelfric(D(2027, 1, 3)), "127")  # Second Sunday of Christmas

    def test_lent_and_holy_week(self):
        self.assertEqual(aelfric(D(2027, 2, 10)), "119:17-32")  # Ash Wednesday, Week I
        self.assertEqual(aelfric(D(2027, 2, 15)), "19")  # after the First Sunday in Lent
        self.assertEqual(aelfric(D(2027, 2, 22)), "119:81-96")
        self.assertEqual(aelfric(D(2027, 3, 22)), "119:81-96")  # Holy Week is the sixth week
        self.assertEqual(aelfric(D(2027, 3, 25)), "119:129-144")

    def test_easter_and_whitsun(self):
        self.assertEqual(aelfric(D(2027, 3, 28), "PRINCIPAL_FEAST"), "120")  # Easter Day
        self.assertEqual(aelfric(D(2027, 4, 4)), "127")  # Second Sunday of Easter
        self.assertEqual(aelfric(D(2027, 5, 3), "ROGATION_DAY"), "119:81-96")
        self.assertEqual(aelfric(D(2027, 5, 16), "PRINCIPAL_FEAST"), "120")  # Pentecost
        self.assertEqual(aelfric(D(2027, 5, 18)), "122")  # Whitsun week
        self.assertEqual(aelfric(D(2027, 5, 19), "EMBER_DAY"), "119:17-32")

    def test_ordinary_days_by_the_day_of_the_week(self):
        week = [aelfric(D(2027, 1, 10) + datetime.timedelta(days=n)) for n in range(7)]
        self.assertEqual(week, ["67", "119:105-112", "121", "124", "126", "130", "19"])
        self.assertEqual(aelfric(D(2027, 5, 23), "PRINCIPAL_FEAST"), "120")  # Trinity Sunday
        self.assertEqual(aelfric(D(2027, 5, 24)), "119:105-112")
        self.assertEqual(aelfric(D(2027, 2, 9)), "121")  # Shrove Tuesday

    def test_advent_sunday(self):
        self.assertEqual(midday_psalms.advent_sunday(2022), D(2022, 11, 27))  # Christmas on a Sunday
        self.assertEqual(midday_psalms.advent_sunday(2023), D(2023, 12, 3))  # on a Monday
        self.assertEqual(midday_psalms.advent_sunday(2026), D(2026, 11, 29))


class SettingTests(SimpleTestCase):
    def test_prayer_book_psalms_unless_chosen(self):
        day = calendar_date(D(2026, 12, 14), "ADVENT_FERIA")
        aelfric_on = {"alternative_lectionaries": "on", "midday_prayer_psalms": "aelfric"}
        self.assertEqual(midday_psalms.psalms({}, day), "119:105-112,121,124,126")
        self.assertEqual(
            midday_psalms.psalms({**aelfric_on, "alternative_lectionaries": "off"}, day), "119:105-112,121,124,126"
        )
        self.assertEqual(
            midday_psalms.psalms({**aelfric_on, "midday_prayer_psalms": "2019"}, day), "119:105-112,121,124,126"
        )
        self.assertEqual(midday_psalms.psalms(aelfric_on, day), "19")

    def test_any_ember_day_among_the_commemorations(self):
        aelfric_on = {"alternative_lectionaries": "on", "midday_prayer_psalms": "aelfric"}
        day = calendar_date(D(2027, 9, 22), "LESSER_FEAST", "EMBER_DAY")  # Wednesday
        self.assertTrue(midday_psalms.psalms(aelfric_on, day).startswith("119:"))


class MigrationTests(TestCase):
    def test_adds_the_setting_below_the_midday_lectionary_once(self):
        Setting.objects.filter(name=migration.NAME).delete()
        names = ["morning_prayer_lectionary", "midday_prayer_lectionary", "evening_prayer_lectionary"]
        Setting.objects.filter(name__in=names).delete()
        for order, name in enumerate(names, start=20):
            Setting.objects.create(name=name, title=name, site=1, setting_type=1, order=order)
        editor = SimpleNamespace(connection=SimpleNamespace(alias="default"))
        for _ in range(2):
            migration.forward(apps, editor)
        settings = Setting.objects.filter(name__in=names + [migration.NAME]).order_by("order")
        self.assertEqual(
            [setting.name for setting in settings],
            ["morning_prayer_lectionary", "midday_prayer_lectionary", migration.NAME, "evening_prayer_lectionary"],
        )
        setting = Setting.objects.get(name=migration.NAME)
        self.assertEqual([option.value for option in setting.settingoption_set.order_by("order")], ["2019", "aelfric"])
        self.assertIn(
            "saint-aelfric-customary.org/customary-midday-prayer/", setting.settingoption_set.last().description
        )
