from django.test import SimpleTestCase

from office import lectionary_1979
from office.alternative_psalm_cycles import alternative_cycles
from office.psalm_cycles import Cycle


class AlternativePsalmCyclesTests(SimpleTestCase):
    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.cycles = {cycle.key: cycle for cycle in alternative_cycles(Cycle)}

    def days(self, cycle, psalm, office, verses=""):
        return self.cycles[cycle].psalms[psalm].get((verses, office), [])

    def test_the_cycles_in_order(self):
        self.assertEqual(list(self.cycles), ["1979", "rec-2005", "1945", "1928", "aelfric"])

    def test_both_1979_years_have_the_same_psalms(self):
        # So that one list serves for both.
        tables = lectionary_1979.data()
        for one, two in zip(tables["year_one"], tables["year_two"], strict=True):
            self.assertEqual((one.get("week"), one["day"]), (two.get("week"), two["day"]))
            self.assertEqual(one["psalms"], two["psalms"])

    def test_1979(self):
        self.assertIn("Week of 1 Advent, Monday", self.days("1979", 1, "Morning Prayer"))
        self.assertIn("The First Sunday of Advent", self.days("1979", 146, "Morning Prayer"))
        self.assertIn("Saint Mark the Evangelist", self.days("1979", 145, "Morning Prayer"))
        self.assertIn("Eve of All Saints", {day for days in self.cycles["1979"].psalms[34].values() for day in days})
        self.assertIn("December 29, on a Saturday", self.days("1979", 27, "Evening Prayer"))

    def test_the_verses_are_those_of_the_contemporary_psalter(self):
        self.assertIn("December 25", self.days("1928", 89, "Evening Prayer", "1-29"))
        self.assertIn("Week of Epiphany 5, Thursday", self.days("1945", 89, "Morning Prayer", "1-18"))
        self.assertIn("Week of Lent 5, Tuesday", self.days("rec-2005", 74, "Morning Prayer", "1-10, 11-23"))

    def test_1945_reads_the_first_set(self):
        self.assertIn("First Sunday in Advent", self.days("1945", 50, "Morning Prayer"))
        self.assertNotIn("First Sunday in Advent", self.days("1945", 46, "Morning Prayer"))
        self.assertIn("St. Andrew", self.days("1945", 34, "Morning Prayer"))

    def test_1928_proper_psalms_come_before_the_sundays(self):
        self.assertIn("First Sunday in Advent", self.days("1928", 8, "Morning Prayer"))
        self.assertIn("Easter Day", self.days("1928", 118, "Evening Prayer"))
        self.assertNotIn("Easter", self.days("1928", 118, "Evening Prayer"))
        self.assertIn("December 25", self.days("1928", 19, "Morning Prayer"))
        self.assertIn("Thanksgiving Day", self.days("1928", 65, "Morning Prayer"))

    def test_aelfric(self):
        self.assertEqual(self.days("aelfric", 120, "Midday Prayer"), ["Christmas, Easter and feasts, Week I, Sunday"])
        self.assertIn("Other seasons, Sunday", self.days("aelfric", 67, "Midday Prayer"))
        self.assertEqual(self.days("aelfric", 91, "Compline"), ["Sunday", "Monday", "Tuesday", "Friday"])

    def test_no_day_is_left_unnamed(self):
        for cycle in self.cycles.values():
            for occasions in cycle.psalms.values():
                for days in occasions.values():
                    for day in days:
                        self.assertNotRegex(day, r"None|undefined|\u2020|^\s*$", cycle.key)
