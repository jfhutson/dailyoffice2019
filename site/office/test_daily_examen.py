from types import SimpleNamespace
from unittest.mock import patch

from django.test import SimpleTestCase

from office.api.views.index import (
    Compline,
    ComplineConfession,
    Confession,
    DailyExamen,
    EveningPrayer,
    uses_daily_examen,
)


def office(cls, choice):
    instance = object.__new__(cls)
    instance.settings = {"daily_examen": choice, "language_style": "contemporary"}
    return instance


def first_module(instance, index):
    litany = SimpleNamespace(show_great_litany=False)
    with patch("office.api.views.index.EPGreatLitany", return_value=litany):
        return instance.get_modules()[index]


class DailyExamenSettingTests(SimpleTestCase):
    def test_each_choice_replaces_the_confession_only_where_chosen(self):
        cases = {
            "off": (False, False),
            "evening_prayer": (True, False),
            "compline": (False, True),
            "both": (True, True),
        }
        for choice, (evening, compline) in cases.items():
            with self.subTest(choice=choice):
                self.assertEqual(uses_daily_examen({"daily_examen": choice}, "evening_prayer"), evening)
                self.assertEqual(uses_daily_examen({"daily_examen": choice}, "compline"), compline)

    def test_a_server_without_the_setting_keeps_the_confession(self):
        self.assertFalse(uses_daily_examen({}, "evening_prayer"))
        self.assertFalse(uses_daily_examen({}, "compline"))

    def test_evening_prayer_uses_the_examen_in_place_of_the_confession(self):
        self.assertIsInstance(first_module(office(EveningPrayer, "evening_prayer"), 1), DailyExamen)
        self.assertIsInstance(first_module(office(EveningPrayer, "both"), 1), DailyExamen)
        self.assertIsInstance(first_module(office(EveningPrayer, "compline"), 1), Confession)

    def test_compline_uses_the_examen_in_place_of_the_confession(self):
        self.assertIsInstance(office(Compline, "compline").get_modules()[1], DailyExamen)
        self.assertIsInstance(office(Compline, "both").get_modules()[1], DailyExamen)
        self.assertIsInstance(office(Compline, "evening_prayer").get_modules()[1], ComplineConfession)


class DailyExamenTextTests(SimpleTestCase):
    def lines(self):
        module = DailyExamen(SimpleNamespace(settings={}))
        with patch.object(DailyExamen, "language", "english"):
            return module.get_formatted_lines()

    def test_the_examen_opens_with_the_pause_and_has_its_three_parts(self):
        lines = self.lines()
        self.assertEqual((lines[0]["content"], lines[0]["line_type"]), ("Daily Examen", "heading"))
        self.assertTrue(lines[1]["content"].startswith("Begin with a pause and five slow, deep breaths."))
        self.assertEqual(
            [line["content"] for line in lines if line["line_type"] == "subheading"],
            [
                "Thanksgiving for Gifts and Consolations",
                "Inquiry into Sins and Desolations",
                "Looking Ahead To Tomorrow",
            ],
        )
        self.assertEqual(lines[-1]["content"], "Pray for the Holy Spirit to transform your will.")

    def test_audio_leaves_silence_for_reflection(self):
        spoken = [line for line in self.lines() if line["line_type"] == "leader"]
        self.assertTrue(all(line.get("silence_after") for line in spoken))
