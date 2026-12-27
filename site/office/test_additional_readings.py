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


def office(cls=index.MorningPrayer, date=datetime.date(2026, 12, 22), feast="", **settings):
    instance = object.__new__(cls)
    instance.settings = settings
    instance.date = SimpleNamespace(date=date, primary=SimpleNamespace(name=feast))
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


class SourceTests(SimpleTestCase):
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
        for settings in ({}, {"additional_readings": "off"}, {"additional_readings": "other"}):
            self.assertEqual(self.names(office(**settings)), ["Second Reading", "Other"])

    def test_a_homily_follows_a_gospel_lesson_only_at_whichever_office_has_it(self):
        for cls in (index.MorningPrayer, index.EveningPrayer):
            # The setting once chose the office, and other sources were offered.
            instance = office(cls, additional_readings="fathers-homilies", matins_homilies_office="midday_prayer")
            with self.subTest(office=cls.__name__):
                self.assertEqual(self.names(instance), ["Second Reading", "Homily on the Gospel", "Other"])
                self.assertEqual(self.names(instance, "Romans 8"), ["Second Reading", "Other"])

    def test_each_is_read_at_the_office_chosen_for_it(self):
        sunday = datetime.date(2026, 12, 20)
        classes = {
            "morning_prayer": index.MorningPrayer,
            "midday_prayer": index.MiddayPrayer,
            "evening_prayer": index.EveningPrayer,
            "compline": index.Compline,
        }
        for source, name in (("keble", "Poem from the Christian Year"), ("rule", "The Rule of St. Benedict")):
            for chosen in (None, *classes):
                settings = {"additional_readings": source}
                if chosen:
                    settings[readings.OFFICE_SETTINGS[source]] = chosen
                found = [each for each, cls in classes.items() if name in self.names(office(cls, sunday, **settings))]
                with self.subTest(source=source, chosen=chosen):
                    self.assertEqual(found, [chosen or "morning_prayer"])

    def test_there_is_a_poem_on_sundays_and_holy_days_only(self):
        instance = office(date=datetime.date(2026, 12, 22), additional_readings="keble")
        self.assertEqual(self.names(instance), ["Second Reading", "Other"])

    def test_a_poem_keeps_its_stanzas_and_indents(self):
        poem = readings.christian_year_poem(datetime.date(2026, 12, 25), "The Nativity of our Lord Jesus Christ")
        lines = index.ChristianYear(
            office(date=datetime.date(2026, 12, 25), feast="The Nativity of our Lord Jesus Christ: Christmas Day")
        ).json["lines"]
        self.assertEqual(
            [line["content"] for line in lines[:2]],
            ["Poem from the <em>Christian Year</em>", "Christmas Day"],
        )
        verses = lines[3:-1]
        self.assertEqual(sum(line["extra_space_before"] for line in verses), len(poem["stanzas"]))
        self.assertIn("indent", [line["indented"] for line in verses])
        self.assertEqual(lines[-1]["content"], "John Keble, The Christian Year")
        self.assertEqual(lines[-1]["source_url"], "https://ccel.org/ccel/keble/year/year.ix.html")

    def test_the_poem_is_for_the_feast_kept(self):
        for feast, day in {
            "The First Sunday of Christmas": "First Sunday after Christmas",
            "John, Apostle and Evangelist": "St. John’s Day",
        }.items():
            instance = office(date=datetime.date(2026, 12, 27), feast=feast)
            with self.subTest(feast=feast):
                self.assertEqual(index.ChristianYear(instance).json["lines"][1]["content"], day)

    def test_a_homily_names_its_author_and_links_to_its_page(self):
        instance = office(date=datetime.date(2026, 11, 29))
        lines = index.MatinsHomily(instance, Lesson(instance, "Luke 21:25-33")).json["lines"]
        self.assertEqual(lines[0]["content"], "A Homily of St. Gregory the Great")
        self.assertTrue(lines[2]["content"].startswith("Our Lord and Saviour wisheth to find us ready"))
        self.assertEqual(lines[-1]["content"], "On Luke 21:25-33, from the Breviary")
        self.assertEqual(lines[-1]["source_url"], "https://archive.org/details/romanbreviaryref01cathuoft/page/n299")

    def test_two_portions_of_one_chapter_share_its_title(self):
        lines = index.RuleOfBenedict(office(date=datetime.date(2026, 2, 23))).json["lines"]
        self.assertEqual([line["line_type"] for line in lines].count("subheading"), 1)

    def test_the_rule_ends_with_a_link_to_its_chapter(self):
        lines = index.RuleOfBenedict(office(date=datetime.date(2026, 2, 23))).json["lines"]
        self.assertEqual([line["line_type"] for line in lines].count("citation"), 1)
        self.assertRegex(lines[-1]["source_url"], r"pg50040-images\.html#chapter-\d+$")


class HomilyTests(SimpleTestCase):
    def test_a_homily_starts_in_the_lesson(self):
        self.assertEqual(readings.homily_on_lesson("Luke 21:20-28", 2026)["citation"], "Luke 21:25-33")
        # One wholly within the lesson comes first.
        self.assertEqual(readings.homily_on_lesson("Luke 21:5-28", 2026)["citation"], "Luke 21:9-19")
        for passage in ("Luke 21:26-38", "Romans 8", "Mark 15"):
            with self.subTest(passage=passage):
                self.assertIsNone(readings.homily_on_lesson(passage, 2026))

    def test_every_homily_is_complete_and_clean(self):
        for homily in readings._load("matins_homilies.json"):
            with self.subTest(passage=homily["passage"], father=homily["father"]):
                self.assertTrue(readings.gospel_spans(f"{homily['book']} {homily['passage']}")[1])
                self.assertIn(homily["volume"], (1, 2, 3, 4))
                for paragraph in homily["paragraphs"]:
                    self.assertRegex(paragraph, r"^[A-Z“(].*[.?!”)]$")
                    self.assertNotRegex(paragraph, r"[\[\]<>{}@&~_\ufffd]|  ")


class ChristianYearTests(SimpleTestCase):
    def test_sundays_are_named_as_in_the_1662_prayer_book(self):
        for date, day in {
            (2026, 11, 29): "Advent Sunday",
            (2026, 12, 20): "Fourth Sunday in Advent",
            (2026, 12, 27): "First Sunday after Christmas",
            (2023, 1, 1): "First Sunday after Christmas",
            (2027, 1, 3): "Second Sunday after Christmas",
            (2027, 1, 10): "First Sunday after Epiphany",
            (2027, 1, 24): "Septuagesima Sunday",
            (2027, 2, 10): "Ash Wednesday",
            (2027, 3, 25): "Thursday before Easter",
            (2027, 3, 28): "Easter Day",
            (2027, 4, 25): "Fourth Sunday after Easter",
            (2027, 5, 6): "Ascension Day",
            (2027, 5, 23): "Trinity Sunday",
            (2027, 5, 30): "First Sunday after Trinity",
            (2027, 11, 21): "Sunday next before Advent",
            (2008, 11, 16): "Sixth Sunday after Epiphany",
            (2027, 6, 2): None,
        }.items():
            with self.subTest(date=date):
                self.assertEqual(readings.christian_year_day(datetime.date(*date)), day)

    def test_a_feast_brings_its_poem_to_the_day_it_is_kept(self):
        for date, feast, day in (
            ((2026, 12, 27), "John, Apostle and Evangelist", "St. John’s Day"),
            ((2026, 12, 28), "John, Apostle and Evangelist", "St. John’s Day"),
            ((2026, 11, 1), "All Saints' Day", "All Saints’ Day"),
            ((2026, 6, 24), "The Nativity of John the Baptist", "St. John Baptist’s Day"),
            ((2026, 7, 25), "James the Elder, Apostle", "St. James’s Day"),
            # Feasts The Christian Year has no poem for.
            ((2026, 10, 23), "James of Jerusalem, Bishop and Martyr, Brother of our Lord", None),
            ((2026, 7, 22), "Mary Magdalene", None),
            ((2028, 8, 6), "The Transfiguration of Our Lord Jesus Christ", "Eighth Sunday after Trinity"),
        ):
            with self.subTest(date=date, feast=feast):
                self.assertEqual(readings.christian_year_day(datetime.date(*date), feast), day)

    def test_every_sunday_has_a_poem_and_every_poem_a_day(self):
        found = set(readings.HOLY_DAYS.values())
        day = datetime.date(2000, 1, 1)
        while day.year < 2040:
            # The Epiphany is always kept, on a Sunday too.
            name = readings.christian_year_day(day, "The Epiphany" if (day.month, day.day) == (1, 6) else "")
            if name or day.weekday() == 6:
                self.assertIn(name, {poem["day"] for poem in readings._load("christian_year.json")}, day)
                found.add(name)
            day += datetime.timedelta(days=1)
        self.assertEqual(found, {poem["day"] for poem in readings._load("christian_year.json")})


class SettingTests(TestCase):
    def setUp(self):
        self.setting = Setting.objects.get(name="additional_readings")
        self.options = list(self.setting.settingoption_set.order_by("order"))

    def test_it_is_off_by_default_with_an_option_for_every_choice(self):
        values = [option.value for option in self.options]
        self.assertEqual(values[:4], ["off", *readings.SOURCES])
        self.assertEqual(len(set(values)), 8)
        self.assertEqual(len({option.abbreviation for option in self.options}), 8)
        for value in values[1:]:
            self.assertEqual("-".join(readings.chosen_readings({"additional_readings": value})), value)

    def test_each_source_is_linked(self):
        for option, count in zip(self.options[1:4], (1, 1, 1)):
            with self.subTest(option=option.value):
                self.assertEqual(option.description.count('<a href="https://'), count)
                self.assertEqual(option.description.count("</a>"), count)

    def test_each_office_setting_follows_it_and_starts_with_morning_prayer(self):
        for position, name in enumerate(readings.OFFICE_SETTINGS.values(), 1):
            with self.subTest(name=name):
                setting = Setting.objects.get(name=name)
                self.assertEqual(setting.order, self.setting.order + position)
                self.assertEqual(setting.setting_string_order, self.setting.setting_string_order + position)
                options = setting.settingoption_set.order_by("order")
                self.assertEqual(options[0].value, "morning_prayer")
                self.assertEqual(len({option.abbreviation for option in options}), len(options))
