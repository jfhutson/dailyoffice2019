import datetime
from types import SimpleNamespace
from unittest.mock import patch

from django.test import SimpleTestCase

from office import eucharistic_lectionaries, historic_lectionaries, lectionary_1979, reading_sources
from office.api.views import index

D = datetime.date
NAME = "1979 Daily Office Lectionary"
OTHER_YEAR = "(at Evening Prayer the first lesson is the other year’s)"


class ReadingSourcesTests(SimpleTestCase):
    def test_each_1979_lesson_names_its_own_year(self):
        evening = lectionary_1979.appointed(D(2026, 12, 29), "ep")
        self.assertEqual(evening.source, f"{NAME}, Year One: December 29")
        self.assertEqual(
            [(lesson.passage(), lesson.source) for lesson in evening.lessons],
            [
                ("II Samuel 23:13-17", f"{NAME}, Year Two: December 29 {OTHER_YEAR}"),
                ("John 7:37-52", f"{NAME}, Year One: December 29"),
            ],
        )
        # With all three readings at one Office, none is borrowed.
        once = lectionary_1979.appointed(D(2026, 12, 29), "ep", once=True)
        self.assertEqual({lesson.source for lesson in once.lessons}, {evening.source})

    def test_a_holy_day_is_named_instead_of_the_year(self):
        source = lectionary_1979.appointed(D(2026, 11, 30), "mp", feast=(11, 30)).source
        self.assertRegex(source, r"^1979 Daily Office Lectionary, Holy Days: .*Andrew")

    def test_an_older_table_names_an_ordinary_weekday(self):
        for table, name in historic_lectionaries.SUBHEADINGS.items():
            appointed = historic_lectionaries.appointed(table, D(2026, 6, 16), "mp")
            self.assertEqual(appointed.lessons[0].source, f"{name}: Tuesday, Trinity 2")
            psalter = "BCP 2019 Psalter, 30-day cycle: day 16"
            self.assertEqual(appointed.source, psalter if table == "1928" else appointed.lessons[0].source)

    def test_every_lesson_of_two_years_has_a_source_with_its_day(self):
        for n in range(731):
            date = D(2026, 11, 29) + datetime.timedelta(days=n)
            for office in ("mp", "ep"):
                days = [lectionary_1979.appointed(date, office)]
                days += [
                    historic_lectionaries.appointed(table, date, office) for table in historic_lectionaries.TABLES
                ]
                for appointed in days:
                    for source in [appointed.source, *(lesson.source for lesson in appointed.lessons)]:
                        self.assertRegex(source, r": \S", (date, office))

    def test_the_2019_lessons_name_the_holy_day_or_the_date(self):
        day = SimpleNamespace(primary=SimpleNamespace(name="Saint <em>Andrew</em>"))
        name = reading_sources.OFFICE_2019
        self.assertEqual(
            reading_sources.office_2019(SimpleNamespace(commemoration_id=1), day), f"{name}: Saint Andrew"
        )
        self.assertEqual(reading_sources.office_2019(SimpleNamespace(month=12, day=29), day), f"{name}: December 29")

    def test_the_eucharist_has_a_year_only_where_there_are_three(self):
        own = reading_sources.EUCHARIST_2019
        self.assertEqual(reading_sources.eucharist(own, "SUNDAY", "B"), f"{own}, Year B")
        self.assertEqual(reading_sources.eucharist(own, "HOLY_DAY", "B", "Andrew"), f"{own}: Andrew")
        self.assertEqual(reading_sources.eucharist("1928 Prayer Book", "SUNDAY", "B"), "1928 Prayer Book")

    def test_a_saint_names_the_common_and_its_set(self):
        rank = SimpleNamespace(name="COMMEMORATION_ECUMENICAL", precedence_rank=8)
        saint = SimpleNamespace(name="Thomas Becket", rank=rank, saint_type="MARTYR", month=12, day=29)
        for year, number in ((2026, "III"), (2027, "I")):
            date = D(year, 12, 29)
            psalm, lessons = eucharistic_lectionaries.at_morning_prayer("1979-2", saint, date)
            for reading in (psalm, *lessons):
                self.assertEqual(
                    eucharistic_lectionaries.source("1979-2", saint, date, reading, "B", name=saint.name),
                    f"1979 Eucharistic Lectionary: Common of a Martyr {number} (Thomas Becket)",
                )
        own = reading_sources.EUCHARIST_2019
        for common_id, expected in ((1, f"{own}: Common of a Martyr"), (None, own)):
            reading = SimpleNamespace(common_id=common_id)
            self.assertEqual(eucharistic_lectionaries.source(None, saint, date, reading, "B"), expected)

    def test_the_heading_takes_the_source_its_lesson_was_built_with(self):
        lesson = index.ReadingModule(SimpleNamespace(settings={"reading_audio": "off"}))
        with patch.object(index.ReadingModule, "language", "english"):
            heading, citation, *_ = index.titled(
                "The Second Lesson", lesson.passage_lines("John 7:37-52", None, "From")
            )
        self.assertEqual((heading["content"], heading["source"]), ("The Second Lesson", "From"))
        self.assertEqual(citation["content"], "John 7:37-52")
        self.assertNotIn("source", citation)
