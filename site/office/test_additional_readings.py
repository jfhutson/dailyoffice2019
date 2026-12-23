import datetime
from types import SimpleNamespace

from django.test import SimpleTestCase, TestCase

from office import additional_readings as readings
from office.api.line import Line
from office.api.views import Module
from office.api.views import index
from office.models import Setting


class Lesson(index.MPSecondReading):
    def __init__(self, office, passage):
        super().__init__(office)
        self.passage = passage

    def get_lines(self):
        return [Line("The Second Lesson", "heading"), Line(self.passage, "subheading"), Line("Text", "html")]


class Other(Module):
    name = "Other"

    def get_lines(self):
        return [Line("Other", "heading")]


def office(cls=index.MorningPrayer, date=datetime.date(2026, 12, 22), **settings):
    instance = object.__new__(cls)
    instance.settings = settings
    instance.date = SimpleNamespace(date=date)
    return instance


class GospelSpanTests(SimpleTestCase):
    def test_reads_the_forms_the_lectionaries_use(self):
        cases = {
            "John 20": [((20, 1), (20, 999))],
            "Matthew 5-7": [((5, 1), (7, 999))],
            "Luke 6:12-16": [((6, 12), (6, 16))],
            "Luke 14:25-15:10": [((14, 25), (15, 10))],
            "John 1:18": [((1, 18), (1, 18))],
            "Luke 2:1-14(15-20)": [((2, 1), (2, 14)), ((2, 15), (2, 20))],
            "Mark 1:1-3, 9-11": [((1, 1), (1, 3)), ((1, 9), (1, 11))],
        }
        for passage, spans in cases.items():
            with self.subTest(passage=passage):
                self.assertEqual(readings.gospel_spans(passage), (passage.split()[0], spans))

    def test_other_books_are_not_gospels(self):
        for passage in ("1 John 4:7-21", "I John 4", "Acts 2", "John", ""):
            with self.subTest(passage=passage):
                self.assertEqual(readings.gospel_spans(passage), (None, []))


class CommentTests(SimpleTestCase):
    def test_the_comment_is_on_the_lesson(self):
        comment = readings.comment_on_lesson("Luke 6:12-16", 2026)
        self.assertEqual(
            (comment["father"], comment["citation"]),
            ("St. John Chrysostom", "Luke 6:12-16"),
        )

    def test_comments_on_a_long_lesson_take_turns_by_year(self):
        found = {readings.comment_on_lesson("John 6", year)["text"] for year in range(2026, 2036)}
        self.assertGreater(len(found), 1)

    def test_a_lesson_from_another_book_has_none(self):
        self.assertIsNone(readings.comment_on_lesson("Romans 8", 2026))

    def test_every_comment_is_complete_and_clean(self):
        for comment in readings._load("patristic_readings.json"):
            with self.subTest(text=comment["text"][:40]):
                self.assertLessEqual(*comment["verses"])
                self.assertRegex(comment["text"], r"^[A-Z“].*[.?!”]$")
                self.assertNotRegex(comment["text"], r"[\[\]<>\ufffd]|  ")
                self.assertEqual(comment["text"].count("“"), comment["text"].count("”"))


class SourceTests(SimpleTestCase):
    def test_each_gospel_links_to_the_chapter(self):
        for book, chapter, end in (
            ("Matthew", 28, "catena1/catena1.ii.xxviii.html"),
            ("Mark", 9, "catena2/catena2.iii.ix.html"),
            ("Luke", 24, "CALuke.htm#24"),
            ("John", 1, "CAJohn.htm#1"),
        ):
            with self.subTest(book=book):
                self.assertTrue(readings.gospel_source_url(book, chapter).endswith(end))

    def test_the_rule_links_to_the_prologue_or_the_chapter(self):
        self.assertTrue(readings.rule_source_url("Prologue").endswith("#prologue"))
        self.assertTrue(readings.rule_source_url("Chapter 7: On Humility").endswith("#chapter-7"))


class RuleTests(SimpleTestCase):
    def portions(self, *date):
        return readings.rule_of_benedict_for(datetime.date(*date))

    def test_each_reading_of_the_rule_starts_and_ends_on_its_traditional_days(self):
        portions = readings._load("rule_of_benedict.json")
        self.assertEqual(len(portions), 122)
        for year in (2026, 2028):
            for month, day in ((1, 1), (5, 2), (9, 1)):
                self.assertEqual(self.portions(year, month, day), [portions[0]])
            for month, day in ((5, 1), (8, 31), (12, 31)):
                self.assertEqual(self.portions(year, month, day), [portions[-1]])

    def test_the_whole_rule_is_read_in_order_in_common_and_leap_years(self):
        portions = readings._load("rule_of_benedict.json")
        for year in (2026, 2028):
            day = datetime.date(year, 1, 1)
            read = []
            while day < datetime.date(year, 5, 2):
                read += readings.rule_of_benedict_for(day)
                day += datetime.timedelta(days=1)
            self.assertEqual(read, portions)

    def test_february_23_has_two_portions_except_in_leap_years(self):
        self.assertEqual(len(self.portions(2026, 2, 23)), 2)
        self.assertEqual(len(self.portions(2028, 2, 23)), 1)


class OfficeTests(SimpleTestCase):
    def names(self, instance, passage="Luke 6:12-16"):
        modules = index.with_additional_readings(instance, [Lesson(instance, passage), Other(instance)])
        return [module.get_name() for module in modules if module.json["lines"]]

    def test_nothing_is_added_unless_chosen(self):
        for settings in ({}, {"patristic_readings": "off", "rule_of_benedict": "off"}):
            self.assertEqual(self.names(office(**settings)), ["Second Reading", "Other"])

    def test_the_fathers_follow_a_gospel_lesson_only(self):
        instance = office(patristic_readings="on")
        self.assertEqual(self.names(instance), ["Second Reading", "Reading from the Fathers", "Other"])
        self.assertEqual(self.names(instance, "Romans 8"), ["Second Reading", "Other"])

    def test_the_rule_ends_only_the_chosen_office(self):
        offices = {
            "morning_prayer": index.MorningPrayer,
            "midday_prayer": index.MiddayPrayer,
            "evening_prayer": index.EveningPrayer,
            "compline": index.Compline,
        }
        for choice in offices:
            for name, cls in offices.items():
                with self.subTest(choice=choice, office=name):
                    expected = ["Second Reading", "Other"] + ["The Rule of St. Benedict"] * (choice == name)
                    self.assertEqual(self.names(office(cls, rule_of_benedict=choice)), expected)

    def test_two_portions_of_one_chapter_share_its_title(self):
        lines = index.RuleOfBenedict(office(date=datetime.date(2026, 2, 23))).json["lines"]
        self.assertEqual([line["line_type"] for line in lines].count("subheading"), 1)

    def test_a_comment_names_its_author_in_print_and_in_audio(self):
        instance = office()
        lines = index.PatristicReading(instance, Lesson(instance, "Luke 6:12-16")).json["lines"]
        self.assertEqual([line["line_type"] for line in lines], ["subheading", "speaker", "reader", "citation"])
        self.assertEqual(lines[0]["content"], "A Reading from St. John Chrysostom")
        self.assertEqual(lines[-1]["content"], "On Luke 6:12-16, from the Catena Aurea")
        self.assertEqual(lines[-1]["source_url"], "https://isidore.co/aquinas/english/CALuke.htm#6")

    def test_the_rule_ends_with_a_link_to_its_chapter(self):
        lines = index.RuleOfBenedict(office(date=datetime.date(2026, 2, 23))).json["lines"]
        self.assertEqual([line["line_type"] for line in lines].count("citation"), 1)
        self.assertRegex(lines[-1]["source_url"], r"pg50040-images\.html#chapter-\d+$")


class SettingTests(TestCase):
    def test_both_settings_are_off_by_default(self):
        for name, count in (("patristic_readings", 2), ("rule_of_benedict", 5)):
            values = list(
                Setting.objects.get(name=name).settingoption_set.order_by("order").values_list("value", flat=True)
            )
            self.assertEqual((values[0], len(values)), ("off", count))

    def test_each_setting_links_its_sources(self):
        for name, count in (("patristic_readings", 4), ("rule_of_benedict", 1)):
            description = Setting.objects.get(name=name).description
            self.assertEqual(description.count('<a href="https://'), count)
            self.assertEqual(description.count("</a>"), count)
