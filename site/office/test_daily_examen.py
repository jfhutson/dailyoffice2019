from types import SimpleNamespace
from unittest.mock import patch

from django.test import SimpleTestCase, TestCase

from office.api.views.index import (
    Compline,
    ComplineConfession,
    ComplineInvitatory,
    Confession,
    DailyExamen,
    EveningPrayer,
    Preces,
    uses_daily_examen,
)
from office.models import Setting


def opening(cls, choice, **settings):
    """The modules between the opening sentence and what follows the confession."""
    instance = object.__new__(cls)
    instance.settings = {"daily_examen": choice, "language_style": "contemporary", **settings}
    litany = SimpleNamespace(show_great_litany=False)
    with patch("office.api.views.index.EPGreatLitany", return_value=litany):
        modules = [type(module) for module in instance.get_modules()]
    return modules[1 : modules.index(Preces if cls is EveningPrayer else ComplineInvitatory)]


class DailyExamenSettingTests(SimpleTestCase):
    def test_each_choice_adds_the_examen_only_where_chosen(self):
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

    def test_the_confession_follows_the_examen_by_default(self):
        self.assertEqual(opening(EveningPrayer, "evening_prayer"), [DailyExamen, Confession])
        self.assertEqual(opening(Compline, "compline"), [DailyExamen, ComplineConfession])

    def test_the_confession_is_left_out_only_at_the_office_chosen(self):
        evening = {"evening_prayer_examen_confession": "off", "compline_examen_confession": "on"}
        self.assertEqual(opening(EveningPrayer, "both", **evening), [DailyExamen])
        self.assertEqual(opening(Compline, "both", **evening), [DailyExamen, ComplineConfession])
        compline = {"evening_prayer_examen_confession": "on", "compline_examen_confession": "off"}
        self.assertEqual(opening(EveningPrayer, "both", **compline), [DailyExamen, Confession])
        self.assertEqual(opening(Compline, "both", **compline), [DailyExamen])

    def test_without_the_examen_the_confession_always_stays(self):
        left_out = {"evening_prayer_examen_confession": "off", "compline_examen_confession": "off"}
        self.assertEqual(opening(EveningPrayer, "compline", **left_out), [Confession])
        self.assertEqual(opening(Compline, "evening_prayer", **left_out), [ComplineConfession])
        self.assertEqual(opening(EveningPrayer, "off", **left_out), [Confession])


class DailyExamenMigrationTests(TestCase):
    def test_the_confession_is_included_by_default(self):
        names = ["daily_examen", "evening_prayer_examen_confession", "compline_examen_confession"]
        settings = [Setting.objects.get(name=name) for name in names]
        defaults = [setting.settingoption_set.order_by("order").first().value for setting in settings]
        self.assertEqual(defaults, ["off", "on", "on"])
        orders = [setting.setting_string_order for setting in settings]
        self.assertEqual(orders, [orders[0], orders[0] + 1, orders[0] + 2])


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
