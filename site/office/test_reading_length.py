import datetime
from types import SimpleNamespace
from unittest.mock import patch

from django.test import SimpleTestCase

from office.api.views.index import ReadingModule


def mass_reading(number, long_citation, short_citation=""):
    return SimpleNamespace(
        reading_number=number,
        long_citation=long_citation,
        short_citation=short_citation,
        short_text="text" if short_citation else "",
        testament="NT",
    )


class ReadingLengthTests(SimpleTestCase):
    def lesson(self, choice, number):
        readings = [
            mass_reading(1, "Isaiah 60:1-9"),
            mass_reading(2, "Psalm 72", "Psalm 72:1-11"),
            mass_reading(3, "Ephesians 3:1-13"),
            mass_reading(4, "Luke 2:1-20", "Luke 2:1-14"),
        ]
        date = SimpleNamespace(
            date=datetime.date(2026, 12, 25),
            primary=SimpleNamespace(
                name="Christmas Day", rank=SimpleNamespace(name="PRINCIPAL_FEAST", precedence_rank=1)
            ),
            mass_readings=readings,
            year=SimpleNamespace(mass_year="B"),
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
            return module.get_lines_for_reading("mp", number)[0]["content"]

    def test_the_eucharistic_lessons_are_shorter_when_abbreviated(self):
        self.assertEqual(self.lesson("full", 3), "Luke 2:1-20")
        self.assertEqual(self.lesson("abbreviated", 3), "Luke 2:1-14")

    def test_the_second_lesson_is_never_the_psalm(self):
        for choice in ("full", "abbreviated"):
            self.assertEqual(self.lesson(choice, 2), "Ephesians 3:1-13")
