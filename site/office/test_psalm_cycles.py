from datetime import date

from django.test import TestCase
from rest_framework.test import APIRequestFactory

from churchcal.models import Calendar, Commemoration, CommemorationRank, MassReading, Proper
from office.api.views.resources import PsalmsViewSet
from office.models import HolyDayOfficeDay, StandardOfficeDay, ThirtyDayPsalterDay


class PsalmCyclesTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        ThirtyDayPsalterDay.objects.create(day=1, mp_psalms="1,2", ep_psalms="6")
        ThirtyDayPsalterDay.objects.create(day=24, mp_psalms="116", ep_psalms="119:1-32")
        StandardOfficeDay.objects.create(month=3, day=3, mp_psalms="1,2", ep_psalms="3")
        StandardOfficeDay.objects.create(month=1, day=1, mp_psalms="1,2", ep_psalms="3")
        StandardOfficeDay.objects.create(month=12, day=25, mp_psalms="19or45", ep_psalms="85")

        cls.calendar = Calendar.objects.create(name="Test", year="2019", abbreviation="TEST")
        sunday = CommemorationRank.objects.create(name="SUNDAY", precedence_rank=2, calendar=cls.calendar)
        ember = CommemorationRank.objects.create(name="EMBER_DAY", precedence_rank=5, calendar=cls.calendar)
        advent = Commemoration.objects.create(
            name="The First Sunday in Advent", rank=sunday, color="purple", calendar=cls.calendar
        )
        easter = Commemoration.objects.create(name="Easter Day", rank=sunday, color="white", calendar=cls.calendar)
        ember_day = Commemoration.objects.create(name="Ember Day", rank=ember, color="purple", calendar=cls.calendar)
        proper = Proper.objects.create(
            number=12, start_date=date(2019, 7, 24), end_date=date(2019, 7, 30), calendar=cls.calendar
        )
        HolyDayOfficeDay.objects.create(commemoration=easter, mp_psalms="118", ep_psalms="111,113")

        cls.reading("Psalms 122", "A", 1, commemoration=advent)
        cls.reading("Psalms 118:14-17,22-24", "ABC", 2, commemoration=easter, service="Principal Service")
        cls.reading("ISAIAH 12:2-6", "ABC", 3, commemoration=easter, service="Easter Vigil")
        cls.reading("Psalms 99", "ABC", 4, commemoration=ember_day)
        cls.reading("Psalms 138", "AC", 5, proper=proper)

    @classmethod
    def reading(cls, citation, years, order, service="", **day):
        MassReading.objects.create(
            long_citation=citation,
            short_citation="",
            service=service,
            years=years,
            reading_type="psalm",
            book="Psalms",
            testament="OT",
            reading_number=2,
            order=order,
            calendar=cls.calendar,
            **day,
        )

    def setUp(self):
        response = PsalmsViewSet.as_view({"get": "cycles"})(APIRequestFactory().get("/api/v1/psalms/cycles/"))
        self.assertEqual(response.status_code, 200)
        self.cycles = {cycle["key"]: cycle for cycle in response.data}

    def occasions(self, cycle, psalm):
        return [
            (occasion["verses"], occasion["office"], occasion["days"])
            for occasion in self.cycles[cycle]["psalms"].get(str(psalm), [])
        ]

    def test_the_cycles_in_order(self):
        self.assertEqual(list(self.cycles)[:4], ["30", "60", "sundays", "daily"])
        self.assertEqual(self.cycles["30"]["name"], "Thirty Day Cycle")

    def test_thirty_day_cycle(self):
        self.assertEqual(self.occasions("30", 1), [("", "Morning Prayer", ["Day 1"])])
        self.assertEqual(self.occasions("30", 119), [("1-32", "Evening Prayer", ["Day 24"])])
        self.assertEqual(self.occasions("30", 150), [])

    def test_sixty_day_cycle_gathers_the_dates_in_order(self):
        self.assertEqual(self.occasions("60", 1), [("", "Morning Prayer", ["January 1", "March 3"])])

    def test_sixty_day_cycle_has_the_holy_days(self):
        self.assertEqual(self.occasions("60", 118), [("", "Morning Prayer", ["Easter Day"])])
        self.assertEqual(self.occasions("60", 113), [("", "Evening Prayer", ["Easter Day"])])

    def test_psalms_that_alternate_by_year(self):
        # As MPPsalms.sixty_days: the first in even years.
        self.assertEqual(self.occasions("60", 19), [("", "Morning Prayer", ["December 25 (even years)"])])
        self.assertEqual(self.occasions("60", 45), [("", "Morning Prayer", ["December 25 (odd years)"])])

    def test_sundays_and_holy_days(self):
        self.assertEqual(self.occasions("sundays", 122), [("", "", ["The First Sunday in Advent (Year A)"])])
        self.assertEqual(self.occasions("sundays", 118), [("14-17, 22-24", "", ["Easter Day (Principal Service)"])])
        self.assertEqual(self.occasions("sundays", 138), [("", "", ["Proper 12 (Years A and C)"])])
        # Canticles in the psalm's place, and days whose own psalms the offices don't use.
        self.assertEqual(self.occasions("sundays", 12), [])
        self.assertEqual(self.occasions("sundays", 99), [])

    def test_psalms_said_every_day(self):
        self.assertEqual(self.occasions("daily", 119), [("105-112", "Midday Prayer", ["Every day"])])
        self.assertEqual(
            self.occasions("daily", 134),
            [("", "Compline", ["Every day"]), ("", "Family Prayer at the Close of Day", ["Every day"])],
        )
