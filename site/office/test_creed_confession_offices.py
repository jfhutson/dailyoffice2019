"""The settings for the offices at which the Confession and the Creed are said."""

from types import SimpleNamespace

from django.test import SimpleTestCase, TestCase

from office.api.views.index import Confession, Creed, EveningPrayer, MorningPrayer, Settings
from office.models import Setting

PARTS = ((Confession, "confession_offices", "Confession of Sin"), (Creed, "creed_offices", "The Apostles' Creed"))


class CreedAndConfessionOfficesTests(SimpleTestCase):
    def lines(self, module, office_class, **settings):
        office = object.__new__(office_class)
        office.settings = {
            "language_style": "contemporary",
            "confession": "short",
            "absolution": "lay",
            **settings,
        }
        office.date = SimpleNamespace(fast_day=0)
        return module(office).get_lines()

    def test_each_part_is_said_only_at_the_offices_chosen(self):
        said = {None: (True, True), "both": (True, True), "morning": (True, False), "evening": (False, True)}
        for module, setting, heading in PARTS:
            for value, expected in said.items():
                for office_class, is_said in zip((MorningPrayer, EveningPrayer), expected):
                    with self.subTest(setting=setting, value=value, office=office_class.name):
                        lines = self.lines(module, office_class, **({setting: value} if value else {}))
                        if is_said:
                            self.assertEqual(lines[0]["content"], heading)
                        else:
                            self.assertIsNone(lines)

    def test_one_setting_leaves_the_other_part_alone(self):
        self.assertTrue(self.lines(Creed, EveningPrayer, confession_offices="morning"))
        self.assertTrue(self.lines(Confession, EveningPrayer, creed_offices="morning"))


class CreedAndConfessionSettingsTests(TestCase):
    def test_both_offices_are_the_default_and_the_choices_are_accepted(self):
        for _, name, _ in PARTS:
            with self.subTest(setting=name):
                self.assertEqual(Settings(SimpleNamespace(query_params={}))[name], "both")
                self.assertEqual(Settings(SimpleNamespace(query_params={name: "evening"}))[name], "evening")

    def test_share_links_can_carry_them(self):
        orders = list(Setting.objects.values_list("setting_string_order", flat=True))
        for _, name, _ in PARTS:
            setting = Setting.objects.get(name=name)
            self.assertEqual(orders.count(setting.setting_string_order), 1)
            abbreviations = [option.abbreviation for option in setting.settingoption_set.all()]
            self.assertEqual(len(set(abbreviations)), 3)
