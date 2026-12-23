"""The National Holiday Collects setting: which national days an office and the Readings page show."""

import datetime
from types import SimpleNamespace
from unittest.mock import patch

from django.test import TestCase

from churchcal.calculations import CalendarDate
from churchcal.models import Calendar, CommemorationRank, SanctoraleCommemoration
from office.api.views.index import MorningPrayer, MPCollectOfTheDay, Office, Readings
from office.models import StandardOfficeDay, ThirtyDayPsalterDay

CANADA = "Canada Day (Canada)"
US = "Independence Day (United States)"
SAINT = "A Saint"
SUNDAY = "A Sunday"


class NationalHolidaysTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.calendar = Calendar.objects.create(name="Test", year="2019", abbreviation="ACNA_BCP2019")
        ranks = (
            ("SUNDAY", 2, True),
            ("NATIONAL_DAY_UNITED_STATES", 5, False),
            ("NATIONAL_DAY_CANADA", 5, False),
            ("FERIA", 7, False),
            ("COMMEMORATION_ANGLICAN", 8, False),
        )
        cls.ranks = {
            name: CommemorationRank.objects.create(
                name=name, formatted_name=name, precedence_rank=precedence, required=required, calendar=cls.calendar
            )
            for name, precedence, required in ranks
        }
        cls.feasts = [
            SanctoraleCommemoration.objects.create(
                name=name, rank=cls.ranks[rank], calendar=cls.calendar, color="white", month=7, day=1
            )
            for name, rank in (
                (CANADA, "NATIONAL_DAY_CANADA"),
                (US, "NATIONAL_DAY_UNITED_STATES"),
                (SAINT, "COMMEMORATION_ANGLICAN"),
            )
        ]
        cls.sunday = SanctoraleCommemoration.objects.create(
            name=SUNDAY, rank=cls.ranks["SUNDAY"], calendar=cls.calendar, color="green", month=7, day=1
        )
        readings = {
            f"{office}_{field}": "1"
            for office in ("mp", "ep")
            for field in ("psalms", "reading_1", "reading_2", "reading_1_testament", "reading_2_testament")
        }
        StandardOfficeDay.objects.create(month=7, day=1, **readings)
        ThirtyDayPsalterDay.objects.create(day=1, mp_psalms="1", ep_psalms="2")

    def day(self, *feasts, date=datetime.date(2026, 7, 1), own_evening=False):
        day = CalendarDate(date, self.calendar, SimpleNamespace(mass_year="A"))
        day.season = SimpleNamespace(
            name="Season After Pentecost", rank=self.ranks["FERIA"], color="green", alternate_color=None
        )
        for feast in feasts:
            day.add_commemoration(feast)
        day.apply_rules()
        if own_evening:
            day.evening_required = day.required.copy()
            day.evening_optional = day.optional.copy()
        return day

    def build(self, view, setting, day):
        settings = {} if setting is None else {"national_holidays": setting}
        with (
            patch("office.api.views.index.get_calendar_date", return_value=day),
            patch("office.api.views.index.get_church_year", return_value=SimpleNamespace(mass_year="A")),
            patch("office.api.views.index.Settings", return_value=settings),
        ):
            return view(SimpleNamespace(GET={}), 2026, 7, 1)

    def test_each_option_shows_only_its_national_days(self):
        shown = {
            None: [CANADA, US],
            "all": [CANADA, US],
            "us": [US],
            "canada": [CANADA],
            "national_none": [],
        }
        for view in (Office, Readings):
            for setting, national in shown.items():
                for own_evening in (False, True):
                    with self.subTest(view=view.__name__, setting=setting, own_evening=own_evening):
                        date = self.build(view, setting, self.day(*self.feasts, own_evening=own_evening)).date
                        expected = national + ["FERIA", SAINT]
                        self.assertEqual([self.label(feast) for feast in date.all], expected)
                        self.assertEqual([self.label(feast) for feast in date.all_evening], expected)
                        self.assertIs(date.primary, date.all[0])
                        self.assertIs(date.primary_evening, date.all_evening[0])

    @staticmethod
    def label(feast):
        return "FERIA" if feast.rank.name == "FERIA" else feast.name

    def test_a_sunday_stays_the_primary_feast(self):
        for setting in ("all", "national_none"):
            with self.subTest(setting=setting):
                day = self.day(self.sunday, *self.feasts[:2], date=datetime.date(2029, 7, 1))
                date = self.build(Office, setting, day).date
                self.assertEqual(date.primary.name, SUNDAY)
                self.assertEqual(len(date.all), 3 if setting == "all" else 1)

    def test_a_hidden_day_has_no_collect(self):
        for setting, expected in (("all", True), ("national_none", False)):
            with self.subTest(setting=setting):
                day = self.day(*self.feasts)
                office = self.build(MorningPrayer, setting, day)
                office.settings["language_style"] = "contemporary"
                for feast in day.all:
                    feast.morning_prayer_collect = SimpleNamespace(text_no_tags=f"Collect of {self.label(feast)}")
                contents = [line["content"] for line in MPCollectOfTheDay(office).get_lines()]
                self.assertEqual(f"Collect of {CANADA}" in "".join(contents), expected)
                self.assertIn("Collect of FERIA", "".join(contents))
