import datetime
import re
from types import SimpleNamespace
from unittest.mock import patch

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


def office(cls=index.MorningPrayer, date=datetime.date(2026, 12, 22), feast="", evening="", **settings):
    instance = object.__new__(cls)
    instance.settings = settings
    primary, primary_evening = SimpleNamespace(name=feast), SimpleNamespace(name=evening or feast)
    instance.date = SimpleNamespace(
        date=date, primary=primary, primary_evening=primary_evening, all=[primary], all_evening=[primary_evening]
    )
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
            "John 14:(1-7)8-17": [((14, 1), (14, 7)), ((14, 8), (14, 17))],
            "John 16:(5-11)12-15": [((16, 5), (16, 11)), ((16, 12), (16, 15))],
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
        for source, name in (
            ("sermons", "Sermon for the Day"),
            ("keble", "Poem from the Christian Year"),
            ("rule", "The Rule of St. Benedict"),
            ("lives", "Life of the Saint"),
        ):
            feast = "Agnes, Martyr at Rome, 304" if source == "lives" else "The Fourth Sunday in Advent"
            for chosen in (None, *classes):
                settings = {"additional_readings": source}
                if chosen:
                    settings[readings.OFFICE_SETTINGS[source]] = chosen
                found = [
                    each for each, cls in classes.items() if name in self.names(office(cls, sunday, feast, **settings))
                ]
                with self.subTest(source=source, chosen=chosen):
                    self.assertEqual(found, [chosen or "morning_prayer"])

    def test_the_sermon_follows_the_lessons(self):
        for cls, before, after in (
            (index.MorningPrayer, index.MatinsHomily, index.Creed),
            (index.MiddayPrayer, index.MiddayScripture, index.MiddayPrayers),
            (index.EveningPrayer, index.MatinsHomily, index.Creed),
            (index.Compline, index.ComplineScripture, index.ComplinePrayers),
        ):
            name = cls.name.lower().replace(" ", "_")
            instance = office(cls, additional_readings="homilies-sermons-rule", matins_sermons_office=name)
            instance.settings["rule_of_benedict_office"] = name
            with patch.object(index.GreatLitany, "show_great_litany", False):
                modules = [type(module) for module in instance.get_modules()]
            place = modules.index(index.MatinsSermon)
            with self.subTest(office=cls.__name__):
                self.assertEqual((modules[place - 1], modules[place + 1]), (before, after))
                self.assertEqual(modules[-1], index.RuleOfBenedict)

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

    def test_a_sermon_is_for_the_feast_shown_at_the_office(self):
        for cls, line in (
            (index.MorningPrayer, "For the Fourth Sunday in Advent, from the Breviary"),
            (index.MiddayPrayer, "For the Fourth Sunday in Advent, from the Breviary"),
            (index.EveningPrayer, "For the common of Apostles, from the Breviary"),
            (index.Compline, "For the common of Apostles, from the Breviary"),
        ):
            instance = office(
                cls, datetime.date(2026, 12, 20), "The Fourth Sunday in Advent", "Eve of Thomas the Apostle"
            )
            with self.subTest(office=cls.__name__):
                self.assertEqual(index.MatinsSermon(instance).json["lines"][-1]["content"], line)

    def test_a_sermon_names_its_author_and_links_to_its_page(self):
        for feast, title in (
            ("The First Sunday in Advent", "A Sermon of St. Leo the Great"),
            ("The Second Sunday in Advent", "A Reading from St. Jerome"),
        ):
            with self.subTest(feast=feast):
                lines = index.MatinsSermon(office(feast=feast)).json["lines"]
                self.assertEqual(
                    [line["content"] for line in lines[:2]],
                    [title, f"A {title[2:].replace(title[2], title[2].lower(), 1)}."],
                )
                self.assertRegex(
                    lines[-1]["source_url"], r"^https://archive\.org/details/romanbreviaryref01cathuoft/page/n\d+$"
                )

    def test_the_life_is_of_the_saint_shown_at_the_office(self):
        shown = {
            cls: index.SaintsLife(
                office(cls, datetime.date(2026, 11, 29), "Clement, Bishop of Rome, 100", "Eve of Andrew the Apostle")
            ).json["lines"]
            for cls in (index.MorningPrayer, index.EveningPrayer)
        }
        for cls, title in (
            (index.MorningPrayer, "The Life of St. Clement"),
            (index.EveningPrayer, "The Life of St. Andrew"),
        ):
            with self.subTest(office=cls.__name__):
                lines = shown[cls]
                self.assertEqual([line["content"] for line in lines[:2]], [title, f"{title}."])
                self.assertEqual(lines[-1]["content"], "From the Breviary")
                self.assertIn("/details/romanbreviaryref0", lines[-1]["source_url"])

    def test_a_sermon_for_an_octave_has_a_note(self):
        for date, feast, note in (
            (
                (2026, 1, 8),
                "Thursday after the Epiphany: the Manifestation of Christ to the Gentiles",
                "This sermon is for the Octave of the Epiphany, the eight days for which the feast was kept.",
            ),
            (
                (2026, 12, 27),
                "John, Apostle and Evangelist",
                "This reading is for the Octave of St. John, the eight days for which the feast was kept.",
            ),
            ((2026, 1, 6), "The Epiphany: The Manifestation of Christ to the Gentiles", None),
        ):
            lines = index.MatinsSermon(office(date=datetime.date(*date), feast=feast)).json["lines"]
            with self.subTest(feast=feast):
                self.assertEqual(
                    [line["content"] for line in lines if line["line_type"] == "rubric"], [note] if note else []
                )

    def test_there_is_a_space_between_paragraphs(self):
        instance = office(date=datetime.date(2026, 2, 23), feast="The First Sunday in Advent")
        for module in (
            index.MatinsHomily(instance, Lesson(instance, "Luke 21:25-33")),
            index.MatinsSermon(instance),
            index.RuleOfBenedict(instance),
        ):
            spaces = [line["extra_space_before"] for line in module.json["lines"] if line["line_type"] == "reader"]
            with self.subTest(module=module.name):
                self.assertGreater(len(spaces), 1)
                self.assertEqual(spaces, [False] + [True] * (len(spaces) - 1))

    def test_two_portions_of_one_chapter_share_its_title(self):
        lines = index.RuleOfBenedict(office(date=datetime.date(2026, 2, 23))).json["lines"]
        self.assertEqual([line["line_type"] for line in lines].count("subheading"), 1)

    def test_the_rule_ends_with_a_link_to_its_chapter(self):
        lines = index.RuleOfBenedict(office(date=datetime.date(2026, 2, 23))).json["lines"]
        self.assertEqual([line["line_type"] for line in lines].count("citation"), 1)
        self.assertRegex(lines[-1]["source_url"], r"pg50040-images\.html#chapter-\d+$")


class HomilyTests(SimpleTestCase):
    # What a scanned text leaves behind: "IIL" for "III.", "11 70" for "1170", "His.enemies", "body. thy", a stray letter
    # that was the mark of a note, and "Come" where the book has "Some" with a large initial.
    SCANNING_SLIPS = (
        r"\b[IVXLC]*I[Ll1]\b|\b\d\d \d\d\b|[a-z][.;:!?,][A-Za-z]|[,;:][,;:.]| [,;:.!?]|[a-z]{3}(?<!Chron)(?<!viz)\. [a-z]"
        r"|(?<![\w’'.])[b-hj-np-z](?![\w’'.])|\bSt [A-Z]|^Come (?!unto Me)"
    )

    def test_a_homily_starts_in_the_lesson(self):
        self.assertEqual(readings.homily_on_lesson("Luke 21:20-28", 2026)["citation"], "Luke 21:25-33")
        # One wholly within the lesson comes first.
        self.assertEqual(readings.homily_on_lesson("Luke 21:5-28", 2026)["citation"], "Luke 21:9-19")
        for passage in ("Mark 4:26-29", "Mark 8:22-26", "Romans 8"):
            with self.subTest(passage=passage):
                self.assertIsNone(readings.homily_on_lesson(passage, 2026))

    def test_a_lesson_with_optional_verses_first_has_a_homily(self):
        for passage in ("John 1:(29-34)35-42", "John 14:(1-7)8-17"):
            with self.subTest(passage=passage):
                self.assertEqual(readings.homily_on_lesson(passage, 2026)["source"], "the Breviary")

    def test_another_work_is_read_only_where_the_breviary_has_no_homily(self):
        homily = readings.homily_on_lesson("John 7:37-52", 2026)
        self.assertEqual((homily["father"], homily["citation"]), ("St. Augustine", "John 7:37-39"))
        # The Breviary's homily on John 7:32-39 starts in this lesson.
        self.assertEqual(readings.homily_on_lesson("John 7:25-52", 2026)["source"], "the Breviary")

    def test_every_lesson_from_john_without_a_homily_at_matins_has_one_by_augustine(self):
        for passage in (
            "John 1:1-18, John 1:43-51, John 3:16-21, John 3:22-36, John 4:19-26, John 4:27-42, John 5:2-18, "
            "John 5:19-29, John 5:30-47, John 6:16-27, John 6:27-40, John 6:60-71, John 7:37-52, John 8:31-36, "
            "John 8:47-59, John 9:18-41, John 10:1-10, John 10:31-42, John 11:17-29, John 11:30-44, John 12:12-19, "
            "John 12:36b-43, John 12:44-50, John 13:1-20, John 13:21-30, John 13:31-38, John 14:6-14, John 17:9-19, "
            "John 17:20-26, John 18:1-14, John 18:28-38, John 19:38-42"
        ).split(", "):
            with self.subTest(passage=passage):
                self.assertIn("on John", readings.homily_on_lesson(passage, 2026)["source"])

    def test_lessons_without_a_homily_at_matins_have_one_on_their_own_gospel(self):
        for passage, father in (
            ("Matthew 3:1-12", "St. John Chrysostom"),
            ("Matthew 13:1-9", "St. John Chrysostom"),
            ("Matthew 27:57-66", "St. John Chrysostom"),
            ("Luke 1:46-55", "St. Irenaeus"),
            ("Luke 4:14-30", "St. Cyril of Alexandria"),
            ("Luke 23:32-43", "St. Cyril of Alexandria"),
        ):
            with self.subTest(passage=passage):
                homily = readings.homily_on_lesson(passage, 2026)
                self.assertEqual(homily["father"], father)
                self.assertTrue(homily["citation"].startswith(passage.split()[0]))

    def test_a_lesson_without_a_homily_on_its_gospel_has_one_on_the_parallel_passage(self):
        for passage, citation, source in (
            ("Mark 1:9-11", "the parallel passage, Matthew 3:13-15", "Homily 12 on Matthew"),
            ("Mark 2:1-12", "the parallel passage, Matthew 9:1-8", "the Breviary"),
            ("Luke 21:29-33", "the parallel passage, Matthew 24:32-34", "Homily 77 on Matthew"),
            ("Luke 3:23-38", "the parallel passage, Matthew 1:1-16", "the Breviary"),
            ("Luke 12:4-12", "the parallel passage, Matthew 10:24-26", "Homily 34 on Matthew"),
            ("Matthew 22:16-21", "the parallel passage, Luke 20:21-25", "Sermon 135 on Luke"),
        ):
            with self.subTest(passage=passage):
                homily = readings.homily_on_lesson(passage, 2026)
                self.assertEqual((homily["citation"], homily["source"]), (citation, source))
        # Mark has homilies of its own in the Breviary.
        self.assertEqual(readings.homily_on_lesson("Mark 7:31-37", 2026)["citation"], "Mark 7:31-37")

    def test_every_parallel_passage_has_a_homily(self):
        homilies = readings._breviary_homilies() + readings._load("homilies_of_the_fathers.json")
        passages = {f"{homily['book']} {homily['passage']}" for homily in homilies}
        for match in readings._load("gospel_parallels.json"):
            with self.subTest(**match):
                self.assertTrue(readings.gospel_spans(f"{match['book']} {match['passage']}")[1])
                self.assertIn(match["parallel"], passages)

    def test_a_homily_names_the_work_it_is_from_and_links_to_it(self):
        instance = office()
        ccel = "https://www.ccel.org/ccel/schaff/"
        for passage, father, citation, url in (
            (
                "John 7:37-52",
                "St. Augustine",
                "On John 7:37-39, from Tractate 32 on John",
                f"{ccel}npnf107.iii.xxxiii.html",
            ),
            # The number printed over the homily, which is not that of its page.
            (
                "Matthew 28:1-7",
                "St. John Chrysostom",
                "On Matthew 28:1-7, from Homily 89 on Matthew",
                f"{ccel}npnf110.iii.LXXXV.html",
            ),
            (
                "Luke 22:1-6",
                "St. Cyril of Alexandria",
                "On Luke 22:3-6, from Sermon 140 on Luke",
                "https://www.tertullian.org/fathers/cyril_on_luke_13_sermons_135_145.htm",
            ),
        ):
            with self.subTest(passage=passage):
                lines = index.MatinsHomily(instance, Lesson(instance, passage)).json["lines"]
                self.assertEqual(lines[0]["content"], f"A Homily of {father}")
                self.assertEqual((lines[-1]["content"], lines[-1]["source_url"]), (citation, url))

    def test_every_homily_has_a_gospel_passage(self):
        for homily in readings._load("matins_homilies.json") + readings._load("homilies_of_the_fathers.json"):
            with self.subTest(passage=homily["passage"], father=homily["father"]):
                self.assertTrue(readings.gospel_spans(f"{homily['book']} {homily['passage']}")[1])

    def test_every_homily_sermon_and_life_is_complete_and_clean(self):
        names = ("matins_homilies.json", "matins_sermons.json", "saints_lives.json")
        common = readings._load("common_sermons.json")["sermons"]
        breviary = [reading for name in names for reading in readings._load(name)] + common
        for reading in breviary:
            with self.subTest(volume=reading["volume"], page=reading["page"]):
                self.assertIn(reading["volume"], (1, 2, 3, 4))
        for reading in breviary + readings._load("homilies_of_the_fathers.json"):
            with self.subTest(
                source=reading.get("source") or reading["volume"], paragraph=reading["paragraphs"][0][:40]
            ):
                for paragraph in reading["paragraphs"]:
                    self.assertRegex(paragraph, r"^[A-Z“‘(].*[.?!”’)]$")
                    self.assertNotRegex(paragraph, r"[\[\]<>{}@&~_\ufffd]|  ")
                    self.assertNotRegex(paragraph, self.SCANNING_SLIPS)


class SermonTests(SimpleTestCase):
    def occasion(self, date, feast, commemorations=()):
        sermon = readings.sermon_for(datetime.date(*date), feast, commemorations)
        return sermon and sermon["occasion"]

    def test_the_sermon_is_for_the_feast_shown_and_not_for_the_date(self):
        for date, feast, occasion in (
            # A holy day and the Sunday it falls on, whichever is kept.
            ((2026, 12, 27), "John, Apostle and Evangelist", "the Octave of St. John"),
            ((2026, 12, 27), "The First Sunday of Christmas", "a day in the Octave of Christmas"),
            ((2028, 8, 6), "The Transfiguration of Our Lord Jesus Christ", "the Transfiguration"),
            ((2028, 8, 6), "The Ninth Sunday after Pentecost (Proper 13)", "the Second Sunday of August"),
            ((2026, 11, 1), "All Saints' Day", "the seventh day of All Saints"),
            ((2026, 11, 8), "All Saints' Sunday", "the seventh day of All Saints"),
            # Holy days kept on another day.
            ((2024, 4, 8), "The Annunciation of our Lord Jesus Christ to the Virgin Mary", "the Annunciation"),
            # Commemorations chosen in place of the weekday or the Sunday.
            ((2025, 8, 10), "Laurence, Deacon and Martyr at Rome, 258", "St. Laurence’s Day"),
            ((2025, 7, 26), "The Parents of the Virgin Mary", "St. Joachim’s Day"),
            ((2026, 1, 21), "Agnes, Martyr at Rome, 304", "St. Agnes’s Day"),
            # Days without one of their own.
            ((2026, 4, 5), "Easter Day", None),
            ((2026, 9, 14), "Holy Cross Day", None),
            ((2026, 1, 18), "The Second Sunday of Epiphany", None),
        ):
            with self.subTest(date=date, feast=feast):
                self.assertEqual(self.occasion(date, feast), occasion)

    def test_the_eve_of_a_feast_has_the_sermon_of_the_feast(self):
        for year in (2025, 2026):
            feast = "The Circumcision and Holy Name of our Lord Jesus Christ"
            with self.subTest(year=year):
                self.assertEqual(
                    self.occasion((year - 1, 12, 31), f"Eve of {feast}"), self.occasion((year, 1, 1), feast)
                )
        self.assertEqual(
            self.occasion((2026, 8, 1), "Eve of The Tenth Sunday after Pentecost (Proper 13)"),
            "the First Sunday of August",
        )

    def test_a_weekday_has_the_sermon_of_its_season_or_of_a_commemoration_shown_with_it(self):
        weekday = "Thursday after the Fourth Sunday of Epiphany, or Septuagesima"
        self.assertIsNone(self.occasion((2024, 2, 1), weekday, [weekday]))
        self.assertEqual(
            self.occasion(
                (2026, 1, 21), "Wednesday after the Second Sunday of Epiphany", ["Agnes, Martyr at Rome, 304"]
            ),
            "St. Agnes’s Day",
        )
        self.assertEqual(
            self.occasion((2026, 1, 8), "Thursday after the Epiphany: the Manifestation of Christ to the Gentiles"),
            "the third day of the Epiphany",
        )
        self.assertEqual(self.occasion((2026, 5, 15), "Friday after Ascension Day"), "the Friday after Ascension Day")
        # Not on a Sunday, or its eve, which show the commemoration below their own name.
        for feast in ("The Second Sunday of Epiphany", "Eve of The Second Sunday of Epiphany"):
            self.assertIsNone(self.occasion((2029, 1, 21), feast, ["Agnes, Martyr at Rome, 304"]))

    def test_a_sunday_with_two_names_has_the_sermons_of_both(self):
        feast = "The Fourth Sunday of Epiphany, or Septuagesima"
        self.assertEqual(
            {self.occasion((year, 1, 28), feast) for year in (2024, 2025)},
            {"the Fourth Sunday after Epiphany", "Septuagesima"},
        )

    def test_sundays_from_august_are_counted_by_the_month(self):
        for date, name in {
            (2026, 7, 26): None,
            (2028, 7, 30): "First Sunday of August",
            (2026, 8, 2): "First Sunday of August",
            (2026, 8, 30): "First Sunday of September",
            (2027, 8, 29): "First Sunday of September",
            (2026, 9, 27): "Fifth Sunday of September",
            (2026, 10, 25): "Fourth Sunday of October",
            (2026, 11, 1): "First Sunday of November",
            (2026, 11, 8): "Third Sunday of November",
            (2026, 11, 22): "Fifth Sunday of November",
            (2028, 10, 29): "First Sunday of November",
            (2028, 11, 5): "Second Sunday of November",
            (2028, 11, 26): "Fifth Sunday of November",
            (2026, 11, 29): None,
            (2026, 8, 3): None,
        }.items():
            with self.subTest(date=date):
                self.assertEqual(readings.breviary_sunday(datetime.date(*date)), name)

    def test_the_weekdays_after_the_innocents_have_the_sermon_for_the_octave(self):
        weekday = "Thursday after Christmas Day"
        becket = [weekday, "Thomas Becket, Archbishop of Canterbury and Martyr, 1170"]
        for day in (29, 30, 31):
            with self.subTest(day=day):
                self.assertEqual(self.occasion((2026, 12, day), weekday, becket), "a day in the Octave of Christmas")
        # A saint kept instead of the weekday does not take it, nor does an ordinary day in another month.
        self.assertEqual(self.occasion((2026, 12, 29), becket[1]), "the common of Martyrs")
        self.assertIsNone(self.occasion((2026, 10, 29), "Thursday after the Twenty-Second Sunday after Pentecost"))


class CommonSermonTests(SimpleTestCase):
    def sermon(self, date, feast, commemorations=()):
        return readings.sermon_for(datetime.date(*date), feast, commemorations)

    def test_a_saint_without_a_sermon_has_one_for_any_of_the_class(self):
        for date, feast, occasion in (
            ((2026, 1, 30), "Charles, King and Martyr, 1649", "the common of Martyrs"),
            ((2026, 4, 23), "George, Martyr, c. 304", "the common of Martyrs in Eastertide"),
            ((2026, 9, 2), "The Martyrs of Papua New Guinea, 1901 and 1942", "the common of many Martyrs"),
            ((2026, 3, 17), "Patrick, Bishop and Apostle to the Irish, 461", "the common of Bishops"),
            (
                (2026, 11, 3),
                "Richard Hooker, Priest and Teacher of the Faith, 1600",
                "the common of Doctors of the Church",
            ),
            ((2026, 2, 27), "George Herbert, Priest and Poet, 1633", "the common of Confessors"),
            ((2026, 11, 19), "Hilda, Abbess of Whitby, 680", "the common of Virgins"),
            ((2026, 8, 27), "Monica, Mother of Augustine of Hippo, 387", "the common of Holy Women"),
            # One of their own comes first.
            ((2026, 8, 10), "Laurence, Deacon and Martyr at Rome, 258", "the second day of St. Laurence"),
        ):
            weekday = "Monday after the First Sunday of Something"
            for shown, below in ((feast, []), (weekday, [weekday, feast]), (f"Eve of {feast}", [])):
                with self.subTest(feast=shown, below=below):
                    self.assertEqual(self.sermon(date, shown, below)["occasion"], occasion)
            self.assertIsNone(self.sermon(date, "Easter Day", [feast]))

    def test_the_name_is_put_in_and_a_note_says_it_is_for_any(self):
        notes = set()
        for year in (2026, 2027):
            date = datetime.date(year, 2, 27)
            lines = index.MatinsSermon(office(date=date, feast="George Herbert, Priest and Poet, 1633")).json["lines"]
            text = " ".join(line["content"] for line in lines)
            self.assertNotIn("N.", text)
            notes.add((lines[1]["content"], "The blessed George, whose Feast" in text))
        end = " is the same for any holy man who was neither a bishop nor a martyr."
        self.assertEqual(notes, {(f"This sermon{end}", True), (f"This reading{end}", False)})

    def test_each_saint_is_in_one_class_and_has_a_name_where_one_is_wanted(self):
        common = readings._load("common_sermons.json")
        starts = [start for saints in common["saints"].values() for start in saints]
        self.assertEqual(len(set(starts)), len(starts))
        for sermon in common["sermons"]:
            if any(re.search(r"\bN\.", paragraph) for paragraph in sermon["paragraphs"]):
                for kind in sermon["classes"]:
                    with self.subTest(kind=kind):
                        self.assertTrue(all(common["saints"][kind].values()))


class SaintsLifeTests(SimpleTestCase):
    def title(self, date, feast, commemorations=()):
        life = readings.saints_life_for(datetime.date(*date), feast, commemorations)
        return life and life["title"]

    def test_the_life_is_of_the_saint_kept_or_shown_below_the_weekday(self):
        weekday = "Thursday after the Fourth Sunday of Epiphany, or Septuagesima"
        becket = "Thomas Becket, Archbishop of Canterbury and Martyr, 1170"
        for date, feast, below, title in (
            ((2024, 2, 1), weekday, "Brigid, Abbess of Kildare, 523", "The Life of St. Brigid"),
            ((2026, 12, 29), becket, None, "The Life of St. Thomas Becket"),
            ((2026, 12, 21), "Thomas the Apostle", None, "The Life of St. Thomas"),
            ((2026, 9, 16), "Ember Day", "Ninian, Bishop in Galloway, c. 430", "The Life of St. Ninian"),
            ((2026, 5, 1), "Philip and James, Apostles", None, "The Lives of St. Philip and St. James"),
            # Not on a Sunday or holy day, which show the commemoration below their own name.
            ((2026, 11, 22), "Christ the King", "Cecilia, Martyr at Rome, c. 230", None),
            ((2026, 12, 25), "Christmas Day", None, None),
        ):
            with self.subTest(feast=feast, below=below):
                self.assertEqual(self.title(date, feast, [below] if below else []), title)

    def test_each_saint_has_one_life(self):
        days = [day for life in readings._load("saints_lives.json") for day in life["days"]]
        self.assertEqual(len(set(days)), len(days))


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
        self.assertEqual([value for value in values if "-" not in value], ["off", *readings.SOURCES, "hymns"])
        # Share links made before the lives were added keep their meaning.
        self.assertFalse([value for value in values[:16] if "lives" in value])
        self.assertEqual(len(set(values)), 64)
        self.assertEqual(len({option.abbreviation for option in self.options}), 64)
        for value in values[1:]:
            chosen = readings.chosen_readings({"additional_readings": value})
            self.assertIn(value, ("-".join(chosen), "-".join(chosen + ["hymns"])))

    def test_hymns_are_a_choice_with_and_without_the_readings(self):
        self.assertEqual(self.setting.title, "Additional Readings and Hymns")
        hymns = [option for option in self.options if "hymns" in option.value.split("-")]
        self.assertEqual(hymns[0].value, "hymns")
        self.assertEqual(len(hymns), 32)
        # Share links already made keep their letters.
        self.assertEqual("".join(option.abbreviation for option in hymns[:16]), "abcdefghijklmnop")
        self.assertFalse([option.value for option in hymns[:16] if "lives" in option.value])
        self.assertEqual("".join(option.abbreviation for option in self.options[:16]), "ABCDEFGHIJKLMNOP")

    def test_which_hymns_follows_the_offices(self):
        hymns = Setting.objects.get(name="office_hymns")
        last = Setting.objects.get(name="saints_lives_office")
        self.assertEqual(hymns.order, last.order + 1)
        self.assertGreater(hymns.setting_string_order, last.setting_string_order)
        values = list(hymns.settingoption_set.order_by("order").values_list("value", "abbreviation"))
        self.assertEqual(values, [("sarum", "A"), ("ken", "B")])
        for setting in Setting.objects.filter(site=hymns.site, setting_type=hymns.setting_type).exclude(pk=hymns.pk):
            self.assertNotEqual(setting.order, hymns.order, setting.name)
        # Its place in share links is its own.
        self.assertEqual(
            Setting.objects.filter(site=hymns.site, setting_string_order=hymns.setting_string_order).count(), 1
        )

    def test_each_source_is_linked(self):
        for option in self.options:
            if option.value in readings.SOURCES:
                with self.subTest(option=option.value):
                    self.assertEqual(option.description.count('<a href="https://'), 1)
                    self.assertEqual(option.description.count("</a>"), 1)

    def test_each_office_setting_follows_it_and_starts_with_morning_prayer(self):
        for position, name in enumerate(readings.OFFICE_SETTINGS.values(), 1):
            with self.subTest(name=name):
                setting = Setting.objects.get(name=name)
                self.assertEqual(setting.order, self.setting.order + position)
                self.assertEqual(setting.setting_string_order, self.setting.setting_string_order + position)
                options = setting.settingoption_set.order_by("order")
                self.assertEqual(options[0].value, "morning_prayer")
                self.assertEqual(len({option.abbreviation for option in options}), len(options))
