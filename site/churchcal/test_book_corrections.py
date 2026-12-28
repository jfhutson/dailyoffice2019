from datetime import date
from importlib import import_module
from types import SimpleNamespace

from django.apps import apps
from django.db import connection
from django.test import SimpleTestCase, TestCase

from churchcal.calculations import ChurchYear
from churchcal.models import (
    Calendar,
    Commemoration,
    CommemorationRank,
    Common,
    Denomination,
    MassReading,
    Proper,
    SanctoraleBasedCommemoration,
    SanctoraleCommemoration,
    Season,
    TemporaleCommemoration,
)
from office.api.views.ep import EPOpeningSentence
from office.api.views.index import MPInvitatory, MPOpeningSentence

migration = import_module("churchcal.migrations.0017_correct_commemorations")

RANKS = {
    "PRINCIPAL_FEAST": (1, True),
    "SUNDAY": (2, True),
    "HOLY_DAY": (3, True),
    "ALTERNATE_SUNDAY": (4, False),
    "FERIA": (7, False),
    "COMMEMORATION_ANGLICAN": (8, False),
    "COMMEMORATION_ECUMENICAL": (8, False),
}


class BookCalendarTests(TestCase):
    """A calendar with only the days that the corrections touch."""

    @classmethod
    def setUpTestData(cls):
        cls.calendar = Calendar.objects.create(
            name="BCP 2019",
            year="2019",
            abbreviation="ACNA_BCP2019",
            denomination=Denomination.objects.create(name="ACNA", abbreviation="ACNA"),
        )
        cls.ranks = {
            name: CommemorationRank.objects.create(
                name=name,
                formatted_name=name.title(),
                precedence_rank=precedence,
                required=required,
                calendar=cls.calendar,
            )
            for name, (precedence, required) in RANKS.items()
        }
        for name in ("ECUMENIST", "MISSIONARY", "TEACHER", "RENEWER"):
            Common.objects.create(
                abbreviation=name,
                name=name,
                calendar=cls.calendar,
                collect_format_string="{}",
                collect_tle_format_string="{}",
            )
        advent = cls.add(SanctoraleBasedCommemoration, "The First Sunday in Advent", "SUNDAY", **cls.sunday(11, 26))
        easter = cls.add(TemporaleCommemoration, "Easter Day", "PRINCIPAL_FEAST", days_after_easter=0)
        pentecost = "The Day of Pentecost: Whitsunday"
        pentecost = cls.add(TemporaleCommemoration, pentecost, "PRINCIPAL_FEAST", days_after_easter=49)
        cls.add(TemporaleCommemoration, "Trinity Sunday", "PRINCIPAL_FEAST", days_after_easter=56)
        cls.add(SanctoraleCommemoration, "All Saints' Day", "PRINCIPAL_FEAST", month=11, day=1)
        # Every Sunday needs a name.
        for days in range(-147, 281, 7):
            if days not in (0, 49, 56):
                cls.add(TemporaleCommemoration, "A Sunday", "ALTERNATE_SUNDAY", days_after_easter=days)
        cls.all_saints_sunday = cls.add(
            SanctoraleBasedCommemoration, "All Saints' Sunday", "ALTERNATE_SUNDAY", **cls.sunday(10, 31)
        )
        MassReading.objects.create(
            commemoration=cls.all_saints_sunday,
            calendar=cls.calendar,
            long_citation="Matthew 5:1-12",
            years="ABC",
            reading_type="gospel",
            reading_number=4,
            order=1,
        )
        for month, day, name, rank in (
            (4, 12, "Adoniram Judson, Missionary to Burma, 1850", "COMMEMORATION_ANGLICAN"),
            (6, 5, "Boniface, Archbishop of Mainz, 754", "COMMEMORATION_ECUMENICAL"),
            (8, 9, "Herman, Monk, 1837", "COMMEMORATION_ECUMENICAL"),
            (10, 12, "Elizabeth Fry, Renewer of Society, 1845", "COMMEMORATION_ANGLICAN"),
        ):
            cls.add(SanctoraleCommemoration, name, rank, month=month, day=day)
        for order, (name, start) in enumerate(
            (("Advent", advent), ("Eastertide", easter), ("Season After Pentecost", pentecost)), 1
        ):
            Season.objects.create(
                name=name,
                order=order,
                start_commemoration=start,
                color="White",
                rank=cls.ranks["FERIA"],
                calendar=cls.calendar,
            )
        for number, start, end in ((2, (5, 8), (5, 21)), (3, (5, 22), (5, 28)), (4, (5, 29), (6, 20))):
            Proper.objects.create(
                number=number, start_date=date(2019, *start), end_date=date(2019, *end), calendar=cls.calendar
            )
        cls.correct()

    @staticmethod
    def correct():
        migration.forward(apps, SimpleNamespace(connection=connection))

    @classmethod
    def add(cls, model, name, rank, **values):
        return model.objects.create(name=name, rank=cls.ranks[rank], calendar=cls.calendar, color="White", **values)

    @staticmethod
    def sunday(month, day):
        return {"weekday": "Sunday", "number_after": 1, "month_after": month, "day_after": day}

    def day(self, *when):
        when = date(*when)
        return ChurchYear(when.year - (when.month < 12 and when < date(when.year, 11, 27))).dates[when.isoformat()]

    def names(self, *when):
        return [commemoration.name for commemoration in self.day(*when).all]

    def test_the_easter_season_ends_with_the_day_of_pentecost(self):
        year = ChurchYear(2025)
        seasons = {
            day: (year.dates[f"2026-05-{day}"].season.name, year.dates[f"2026-05-{day}"].evening_season.name)
            for day in (23, 24, 25)
        }
        self.assertEqual(seasons[23], ("Eastertide", "Eastertide"))
        self.assertEqual(seasons[24], ("Eastertide", "Eastertide"))
        self.assertEqual(seasons[25], ("Season After Pentecost", "Season After Pentecost"))

    def test_the_days_after_pentecost_have_the_numbered_proper(self):
        monday = self.day(2026, 5, 25)
        self.assertEqual(monday.proper.number, 3)

    def test_commemorations_are_those_of_the_book(self):
        for when, name in (
            ((2026, 1, 29), "Lesslie Newbigin"),
            ((2026, 2, 21), "William “Billy” Graham"),
            ((2026, 7, 14), "Bonaventure"),
            ((2026, 8, 9), "Mary Sumner"),
            ((2026, 10, 3), "George Bell"),
            ((2026, 10, 12), "Cecil Frances Alexander"),
            ((2026, 11, 15), "Herman"),
        ):
            with self.subTest(name=name):
                self.assertTrue(any(listed.startswith(name) for listed in self.names(*when)))
        for name in ("Judson", "Elizabeth Fry"):
            self.assertFalse(Commemoration.objects.filter(name__contains=name).exists())
        self.assertEqual(SanctoraleCommemoration.objects.filter(name__startswith="Herman").count(), 1)
        boniface = SanctoraleCommemoration.objects.get(name__startswith="Boniface")
        self.assertEqual(boniface.rank.name, "COMMEMORATION_ANGLICAN")

    def test_all_saints_sunday_in_canada(self):
        """On the Sunday before, only if the Sunday before November 11 is the first of November."""
        canada = SanctoraleBasedCommemoration.objects.get(name=migration.CANADA)
        found = {}
        for year in range(2023, 2031):
            if canada.can_occur_in_year(year - 1):
                found[year] = canada.initial_date(year - 1).isoformat()
        self.assertEqual(found, {2023: "2023-10-29", 2027: "2027-10-31", 2028: "2028-10-29"})
        self.assertIn(migration.CANADA, self.names(2027, 10, 31))
        self.assertEqual(MassReading.objects.filter(commemoration=canada).count(), 1)
        self.assertEqual(MassReading.objects.filter(commemoration=self.all_saints_sunday).count(), 1)

    def test_running_it_again_changes_nothing(self):
        before = sorted(Commemoration.objects.values_list("name", flat=True))
        self.correct()
        self.assertEqual(sorted(Commemoration.objects.values_list("name", flat=True)), before)


class ProperTextTests(SimpleTestCase):
    """The texts of these feasts, under the names that they have in the database."""

    def office(self, name):
        feast = SimpleNamespace(name=name, rank=SimpleNamespace(name="PRINCIPAL_FEAST"))
        season = SimpleNamespace(name="Season After Pentecost")
        day = SimpleNamespace(
            primary=feast,
            primary_evening=feast,
            all=[feast],
            season=season,
            evening_season=season,
            date=date(2026, 5, 24),
            fast_day=0,
        )
        return SimpleNamespace(date=day, settings={"language_style": "contemporary"})

    def test_pentecost(self):
        office = self.office("The Day of Pentecost: Whitsunday")
        self.assertEqual(MPOpeningSentence(office).get_sentence()["citation"], "ACTS 1:8")
        self.assertIn("The Spirit of the Lord", MPInvitatory(office).antiphon["first_line"])
        self.assertEqual(EPOpeningSentence(office).get_sentence()["citation"], "REVELATION 22:17")

    def test_the_eve_of_pentecost(self):
        office = self.office("Eve of The Day of Pentecost: Whitsunday")
        self.assertEqual(EPOpeningSentence(office).get_sentence()["citation"], "REVELATION 22:17")

    def test_all_saints(self):
        antiphon = MPInvitatory(self.office("All Saints' Day")).antiphon
        self.assertIn("glorious in his saints", antiphon["first_line"])
        self.assertIn("glorious in his saints", antiphon["first_line_traditional"])
