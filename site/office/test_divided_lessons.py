"""Reading Cycle "Two Year, Divided": the first lesson at Morning Prayer and the second at Evening Prayer."""

import datetime
import importlib
from types import SimpleNamespace
from unittest.mock import patch

from django.apps import apps
from django.db import connection
from django.test import SimpleTestCase, TestCase

from office.alternate_readings import is_two_year_cycle
from office.api.views.index import EveningPrayer, MorningPrayer, ReadingModule
from office.models import Setting, SettingOption

ODD_DAY = datetime.date(2026, 1, 1)
EVEN_DAY = datetime.date(2026, 1, 2)
MORNING = ["MPFirstReading", "MPFirstCanticle", "MPSecondReading", "MPSecondCanticle"]
EVENING = ["EPFirstReading", "EPFirstCanticle", "EPSecondReading", "EPSecondCanticle"]


class DividedLessonsTests(SimpleTestCase):
    def lessons(self, office_class, date=ODD_DAY, cycle="split", lectionary="daily-office-readings", rank=7):
        office = object.__new__(office_class)
        office.settings = {
            "reading_cycle": cycle,
            "lectionary": lectionary,
            "mp_great_litany": "mp_litany_off",
            "ep_great_litany": "ep_litany_off",
        }
        office.date = SimpleNamespace(date=date, primary=SimpleNamespace(rank=SimpleNamespace(precedence_rank=rank)))
        names = [type(module).__name__ for module in office.get_modules()]
        start = next(i for i, name in enumerate(names) if name.endswith("Psalms")) + 1
        return names[start : next(i for i, name in enumerate(names) if name.endswith("ThirdReading"))]

    def test_other_cycles_keep_both_lessons_and_canticles(self):
        for cycle in ("1", "2"):
            with self.subTest(cycle=cycle):
                self.assertEqual(self.lessons(MorningPrayer, cycle=cycle), MORNING)
                self.assertEqual(self.lessons(EveningPrayer, cycle=cycle), EVENING)

    def test_each_office_has_one_lesson_then_its_canticles_on_alternate_days(self):
        self.assertEqual(self.lessons(MorningPrayer, ODD_DAY), ["MPFirstReading", "MPFirstCanticle"])
        self.assertEqual(self.lessons(MorningPrayer, EVEN_DAY), ["MPFirstReading", "MPSecondCanticle"])
        self.assertEqual(self.lessons(EveningPrayer, ODD_DAY), ["EPSecondReading", "EPFirstCanticle"])
        self.assertEqual(self.lessons(EveningPrayer, EVEN_DAY), ["EPSecondReading", "EPSecondCanticle"])

    def test_eucharistic_lessons_are_not_divided(self):
        self.assertEqual(self.lessons(MorningPrayer, lectionary="mass-readings", rank=2), MORNING)
        self.assertEqual(self.lessons(EveningPrayer, lectionary="mass-readings", rank=2), EVENING)
        # On other days the daily lessons are read, even for a reader who chose the Eucharistic ones.
        self.assertEqual(
            self.lessons(MorningPrayer, lectionary="mass-readings"), ["MPFirstReading", "MPFirstCanticle"]
        )

    def test_both_lessons_are_those_of_the_same_year_of_the_two_year_cycle(self):
        for year, source in ((2025, "mp"), (2026, "ep")):
            module = object.__new__(ReadingModule)
            module.office = SimpleNamespace(
                settings={
                    "reading_cycle": "split",
                    "reading_length": "full",
                    "lectionary": "daily-office-readings",
                    "apocrypha_readings": "appointed",
                },
                office_readings=None,
                date=SimpleNamespace(date=datetime.date(year, 6, 1)),
            )
            with (
                patch.object(ReadingModule, "bible_translation", "esv"),
                patch.object(module, "get_reading", side_effect=lambda field, *args, **kwargs: field),
            ):
                self.assertEqual(module.get_lines_for_reading("mp", 1), f"{source}_reading_1")
                self.assertEqual(module.get_lines_for_reading("ep", 2), f"{source}_reading_2")

    def test_two_year_cycles(self):
        cycles = {"1": False, "2": True, "split": True}
        self.assertEqual({cycle: is_two_year_cycle({"reading_cycle": cycle}) for cycle in cycles}, cycles)
        self.assertFalse(is_two_year_cycle({}))


class DividedReadingCycleMigrationTests(TestCase):
    def test_adds_the_option_after_the_others_with_a_letter_of_its_own(self):
        migration = importlib.import_module("office.migrations.0040_add_divided_reading_cycle")
        editor = SimpleNamespace(connection=connection)
        Setting.objects.filter(name="reading_cycle").delete()
        migration.forward(apps, editor)
        self.assertFalse(SettingOption.objects.filter(value="split").exists())
        setting = Setting.objects.create(name="reading_cycle", title="Reading Cycle")
        for order, (value, letter) in enumerate((("1", "A"), ("2", "B"))):
            SettingOption.objects.create(setting=setting, value=value, name=value, order=order, abbreviation=letter)
        migration.forward(apps, editor)
        option = SettingOption.objects.get(value="split")
        self.assertEqual((option.order, option.abbreviation), (2, "C"))
        migration.backward(apps, editor)
        self.assertEqual(setting.settingoption_set.count(), 2)
