"""The rubric for other intercessions and thanksgivings at Midday Prayer and Compline (BCP 2019, pp. 38 and 64)."""

import datetime
from types import SimpleNamespace

from django.test import SimpleTestCase

from office.api.views.index import ComplinePrayers, MiddayAdditonalCollects

RUBRIC = "Silence may be kept, and other intercessions and thanksgivings may be offered."
EXTRA = SimpleNamespace(
    title="For the Sick",
    text_no_tags="Extra collect",
    traditional_text_no_tags="Extra collect",
    text="<p>Extra collect</p>",
    traditional_text="<p>Extra collect</p>",
)


def office(extra_collects=(), language="english"):
    return SimpleNamespace(
        settings={
            "language_style": "contemporary",
            "language_style_for_our_father": "traditional",
            "extra_collects": extra_collects,
            "display_language": language,
        },
        date=SimpleNamespace(date=datetime.date(2026, 12, 23)),
    )


class OtherIntercessionsRubricTests(SimpleTestCase):
    def test_midday_prayer_ends_the_collects_with_it(self):
        self.assertEqual([line["content"] for line in MiddayAdditonalCollects(office()).get_lines()], [RUBRIC])

    def test_it_follows_the_extra_collects(self):
        for module in (MiddayAdditonalCollects, ComplinePrayers):
            with self.subTest(module=module.__name__):
                lines = module(office(extra_collects=(EXTRA,))).get_lines()
                self.assertEqual(
                    [line["content"] for line in lines[-3:]],
                    ["Extra collect", "Amen.", RUBRIC],
                )
                self.assertEqual(lines[-1]["line_type"], "rubric")

    def test_it_is_translated(self):
        for language in ("spanish", "chinese-traditional"):
            with self.subTest(language=language):
                line = MiddayAdditonalCollects(office(language=language)).get_formatted_lines()[-1]
                self.assertNotEqual(line["content"], RUBRIC)
