from importlib import import_module
from types import SimpleNamespace
from unittest.mock import patch

from django.apps import apps
from django.db import connection
from django.test import SimpleTestCase, TestCase

from office.api.views.index import ReadingModule, shortens_readings
from office.models import Setting, SettingOption


def mass_reading(number, long_citation, short_citation=""):
    return SimpleNamespace(
        reading_number=number,
        long_citation=long_citation,
        short_citation=short_citation,
        short_text="text" if short_citation else "",
        testament="NT",
    )


class ReadingLengthTests(SimpleTestCase):
    def test_each_choice_shortens_only_its_offices(self):
        cases = {
            "full": (False, False),
            "abbreviated": (True, True),
            "morning_prayer": (True, False),
            "evening_prayer": (False, True),
        }
        for choice, expected in cases.items():
            with self.subTest(choice=choice):
                settings = {"reading_length": choice}
                self.assertEqual(tuple(shortens_readings(settings, office) for office in ("mp", "ep")), expected)

    def lesson(self, choice, number, office="mp"):
        readings = [
            mass_reading(1, "Isaiah 60:1-9"),
            mass_reading(2, "Psalm 72", "Psalm 72:1-11"),
            mass_reading(3, "Ephesians 3:1-13"),
            mass_reading(4, "Luke 2:1-20", "Luke 2:1-14"),
        ]
        date = SimpleNamespace(
            primary=SimpleNamespace(rank=SimpleNamespace(precedence_rank=1)), mass_readings=readings
        )
        settings = {"reading_length": choice, "reading_cycle": "1", "lectionary": "mass-readings"}
        module = ReadingModule(SimpleNamespace(date=date, settings={**settings, "reading_audio": "off"}))
        with (
            patch("office.api.views.index.Scripture.objects") as scriptures,
            patch.object(ReadingModule, "bible_translation", "esv"),
            patch.object(ReadingModule, "language", "english"),
            patch.object(ReadingModule, "remove_headings_if_needed", side_effect=lambda text: text),
            patch("office.api.views.index.GenericDailyOfficeSerializer") as serializer,
        ):
            serializer.handle_html.return_value = "text"
            scriptures.get.side_effect = lambda passage: SimpleNamespace(esv=passage)
            return module.get_lines_for_reading(office, number)[0]["content"]

    def test_the_eucharistic_lessons_are_shorter_when_abbreviated(self):
        self.assertEqual(self.lesson("full", 3), "Luke 2:1-20")
        self.assertEqual(self.lesson("abbreviated", 3), "Luke 2:1-14")
        self.assertEqual(self.lesson("morning_prayer", 3), "Luke 2:1-14")
        self.assertEqual(self.lesson("morning_prayer", 3, office="ep"), "Luke 2:1-20")

    def test_the_second_lesson_is_never_the_psalm(self):
        for choice in ("full", "abbreviated"):
            self.assertEqual(self.lesson(choice, 2), "Ephesians 3:1-13")


class ReadingLengthMigrationTests(TestCase):
    def test_adds_a_choice_for_each_office_once(self):
        SettingOption.objects.filter(setting__name="reading_length").delete()
        Setting.objects.filter(name="reading_length").delete()
        setting = Setting.objects.create(
            name="reading_length", title="Reading Length", site=1, setting_type=1, order=1, setting_string_order=5
        )
        for order, value in enumerate(["full", "abbreviated"]):
            SettingOption.objects.create(
                setting=setting, order=order, name=value, value=value, abbreviation="AB"[order]
            )
        migration = import_module("office.migrations.0041_reading_length_by_office")
        for _ in range(2):
            migration.forward(apps, SimpleNamespace(connection=connection))
        self.assertEqual(
            list(setting.settingoption_set.order_by("order").values_list("value", "abbreviation")),
            [("full", "A"), ("abbreviated", "B"), ("morning_prayer", "C"), ("evening_prayer", "D")],
        )
