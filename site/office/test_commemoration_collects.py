"""The setting that leaves out the collects of lesser commemorations."""

from types import SimpleNamespace
from unittest.mock import patch

from django.test import SimpleTestCase, TestCase

from office.api.views.index import EPCollectOfTheDay, MPCollectOfTheDay, Settings
from office.models import Setting


def commemoration(rank, collect=True):
    text = SimpleNamespace(text_no_tags=f"Collect of {rank}") if collect else None
    return SimpleNamespace(
        name=rank,
        name_no_tags=rank,
        rank=SimpleNamespace(name=rank),
        morning_prayer_collect=text,
        evening_prayer_collect=text,
    )


MAJOR = ["SUNDAY", "PRINCIPAL_FEAST", "HOLY_DAY", "EMBER_DAY", "NATIONAL_DAY_CANADA", "FERIA"]
LESSER = ["COMMEMORATION_ANGLICAN", "COMMEMORATION_ECUMENICAL"]


class CommemorationCollectsTests(SimpleTestCase):
    def said(self, module, **settings):
        feasts = [commemoration(rank) for rank in MAJOR + LESSER] + [commemoration("NO_COLLECT", collect=False)]
        office = SimpleNamespace(
            settings={"language_style": "contemporary", **settings},
            date=SimpleNamespace(all=feasts, all_evening=feasts),
        )
        with patch("office.api.views.index.adapt_christmas_collect", side_effect=lambda text, _: text):
            return [line["content"] for line in module(office).get_lines() if line["line_type"] == "subheading"]

    def test_only_the_lesser_commemorations_are_left_out(self):
        for module in (MPCollectOfTheDay, EPCollectOfTheDay):
            with self.subTest(module=module.__name__):
                self.assertEqual(self.said(module), MAJOR + LESSER)
                self.assertEqual(self.said(module, commemoration_collects="all"), MAJOR + LESSER)
                self.assertEqual(self.said(module, commemoration_collects="major"), MAJOR)


class CommemorationCollectsSettingTests(TestCase):
    def test_all_is_the_default_and_share_links_can_carry_the_choice(self):
        name = "commemoration_collects"
        self.assertEqual(Settings(SimpleNamespace(query_params={}))[name], "all")
        self.assertEqual(Settings(SimpleNamespace(query_params={name: "major"}))[name], "major")
        setting = Setting.objects.get(name=name)
        self.assertEqual(Setting.objects.filter(setting_string_order=setting.setting_string_order).count(), 1)
        self.assertEqual({option.abbreviation for option in setting.settingoption_set.all()}, {"A", "M"})
