"""The previous and next commemorations are those of the same calendar."""

from django.test import TestCase

from churchcal.api.serializer import CommemorationSerializer
from churchcal.models import Calendar, CommemorationRank, SanctoraleCommemoration


class CommemorationLinksTests(TestCase):
    def test_links_stay_in_the_same_calendar(self):
        days = {}
        for abbreviation in ("ACNA_BCP2019", "TEC_BCP1979_LFF2006"):
            calendar = Calendar.objects.create(name=abbreviation, year="2019", abbreviation=abbreviation)
            rank = CommemorationRank.objects.create(
                name="HOLY_DAY", formatted_name="Holy Day", precedence_rank=3, required=True, calendar=calendar
            )
            days[abbreviation] = [
                SanctoraleCommemoration.objects.create(
                    name=f"Feast {day}",
                    rank=rank,
                    calendar=calendar,
                    color="white",
                    month=9,
                    day=day,
                    ai_one_sentence="A feast.",
                )
                for day in (13, 14, 15)
            ]
        for before, feast, after in days.values():
            serializer = CommemorationSerializer()
            self.assertEqual(serializer.get_previous_commemoration(feast)["uuid"], before.uuid)
            self.assertEqual(serializer.get_next_commemoration(feast)["uuid"], after.uuid)
