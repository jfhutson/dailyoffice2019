from datetime import date
from types import SimpleNamespace
from unittest.mock import patch

from django.test import SimpleTestCase

from office import gloria_patri
from office.api.line import Line
from office.api.views.index import ComplinePsalms, EPPsalms, MiddayPsalms, MPPsalms

GLORIA = [Line("G", "congregation")]


def psalm(number):
    return [Line(f"Psalm {number}", "heading"), Line("Latin", "subheading"), Line("verse", "congregation")]


def contents(lines):
    return [line["content"] for line in lines]


class GloriaPatriTests(SimpleTestCase):
    def test_after_each_psalm_and_section_of_psalm_119(self):
        lines = [
            Line("The Psalms", "heading"),
            Line("Psalm 119:1-16", "heading"),
            Line("Beati immaculati", "subheading"),
            Line("Aleph", "subheading"),
            Line("verse", "congregation"),
            Line("Beth", "subheading"),
            Line("verse", "congregation"),
            *psalm(121),
        ]
        self.assertEqual(
            contents(gloria_patri.with_gloria({"gloria_patri": "each"}, lines, GLORIA)),
            ["The Psalms", "Psalm 119:1-16", "Beati immaculati", "Aleph", "verse", "G", "Beth", "verse", "G"]
            + ["Psalm 121", "Latin", "verse", "G"],
        )

    def test_once_by_default(self):
        lines = psalm(1) + psalm(2)
        for settings in ({}, {"gloria_patri": "last"}):
            self.assertEqual(contents(gloria_patri.with_gloria(settings, lines, GLORIA)).count("G"), 1)

    def test_every_office_follows_the_setting(self):
        for module_class in (MPPsalms, EPPsalms, MiddayPsalms, ComplinePsalms):
            for choice, count in (("last", 1), ("each", 2)):
                with self.subTest(module=module_class.__name__, choice=choice):
                    settings = {
                        "gloria_patri": choice,
                        "language_style": "contemporary",
                        "psalm_style": "whole_verse",
                    }
                    module = module_class(
                        SimpleNamespace(settings=settings, date=SimpleNamespace(date=date(2027, 9, 6)))
                    )
                    psalms = psalm(1) + psalm(2)
                    with (
                        patch("office.api.views.index.get_psalms", return_value=psalms),
                        patch.object(MPPsalms, "get_psalm_lines", return_value=psalms),
                        patch.object(module_class, "language", "english"),
                        patch.object(module_class, "_ftl", return_value=GLORIA),
                    ):
                        self.assertEqual(contents(module.get_lines()).count("G"), count)
