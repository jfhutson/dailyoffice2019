"""When each psalm is prayed, in every cycle of psalms the offices use.

The offices look up a day's psalms; this turns the same tables around, for the
Psalms pages: for each psalm, the days and offices it is appointed for.
"""

import calendar

from churchcal.models import MassReading
from office.alternative_psalm_cycles import alternative_cycles
from office.models import HolyDayOfficeDay, StandardOfficeDay, ThirtyDayPsalterDay
from psalter.utils import normalize_citations

# The offices whose psalms are the same every day.
MIDDAY_PSALMS = "119:105-112,121,124,126"
COMPLINE_PSALMS = "4,31:1-6,91,134"
FAMILY_MORNING_PSALM = "51:10-12"
FAMILY_MIDDAY_PSALM = "113:1-4"
FAMILY_CLOSE_OF_DAY_PSALM = "134"

DAILY_PSALMS = (
    ("Midday Prayer", MIDDAY_PSALMS),
    ("Compline", COMPLINE_PSALMS),
    ("Family Prayer in the Morning", FAMILY_MORNING_PSALM),
    ("Family Prayer at Midday", FAMILY_MIDDAY_PSALM),
    ("Family Prayer at the Close of Day", FAMILY_CLOSE_OF_DAY_PSALM),
)

MORNING = "Morning Prayer"
EVENING = "Evening Prayer"

# The lowest rank whose own psalms the offices use (see ReadingModule.has_mass_reading).
LOWEST_HOLY_DAY_RANK = 4


class Cycle:
    """The occasions of each psalm: the verses, the office, and the days they are said on."""

    def __init__(self, key, name, description):
        self.key = key
        self.name = name
        self.description = description
        self.psalms = {}

    def add(self, citations, office, day):
        verses = {}
        for citation in normalize_citations(citations):
            number, _, part = citation.partition(":")
            verses.setdefault(number, []).append(part)
        for number, parts in verses.items():
            days = self.psalms.setdefault(int(number), {}).setdefault((", ".join(filter(None, parts)), office), [])
            if day not in days:
                days.append(day)

    def as_dict(self):
        return {
            "key": self.key,
            "name": self.name,
            "description": self.description,
            "psalms": {
                str(number): [
                    {"verses": verses, "office": office, "days": days} for (verses, office), days in occasions.items()
                ]
                for number, occasions in sorted(self.psalms.items())
            },
        }


def thirty_day_cycle():
    cycle = Cycle("30", "Thirty Day Cycle", "The whole Psalter every month, by the day of the month.")
    for day, morning, evening in ThirtyDayPsalterDay.objects.order_by("day").values_list(
        "day", "mp_psalms", "ep_psalms"
    ):
        cycle.add(morning, MORNING, f"Day {day}")
        cycle.add(evening, EVENING, f"Day {day}")
    return cycle


def _add_alternating(cycle, psalms, office, day):
    """Psalms joined by "or" are said in even and in odd years (see MPPsalms.sixty_days)."""
    choices = psalms.split("or")
    if len(choices) == 1:
        cycle.add(psalms, office, day)
        return
    cycle.add(choices[0], office, f"{day} (even years)")
    cycle.add(choices[1], office, f"{day} (odd years)")


def sixty_day_cycle():
    cycle = Cycle(
        "60",
        "Sixty Day Cycle",
        "The whole Psalter about every sixty days, by the date. A few holy days have psalms of their own instead.",
    )
    days = [
        (f"{calendar.month_name[month]} {day}", morning, evening)
        for month, day, morning, evening in StandardOfficeDay.objects.order_by("month", "day").values_list(
            "month", "day", "mp_psalms", "ep_psalms"
        )
    ]
    days += HolyDayOfficeDay.objects.order_by("order").values_list("commemoration__name", "mp_psalms", "ep_psalms")
    for day, morning, evening in days:
        _add_alternating(cycle, morning, MORNING, day)
        _add_alternating(cycle, evening, EVENING, day)
    return cycle


def _years(years):
    if years == "ABC":
        return ""
    return f"Year {years}" if len(years) == 1 else f"Years {' and '.join(years)}"


def sunday_and_holy_day_cycle():
    cycle = Cycle(
        "sundays",
        "Sunday & Holy Day Psalms",
        "The psalms of the Sunday and Holy Day lectionary, over three years.",
    )
    readings = MassReading.objects.filter(reading_type="psalm", long_citation__startswith="Psalm").order_by("order")
    fields = ("long_citation", "service", "years")
    days = [
        *readings.filter(commemoration__rank__precedence_rank__lte=LOWEST_HOLY_DAY_RANK).values_list(
            "commemoration__name", *fields
        ),
        *(
            (f"Proper {number}", *rest)
            for number, *rest in readings.filter(proper__isnull=False).values_list("proper__number", *fields)
        ),
    ]
    for day, citation, service, years in days:
        notes = ", ".join(filter(None, (service, _years(years))))
        citation = citation.replace("Psalms", "").replace("Psalm", "")
        cycle.add(citation, "", f"{day} ({notes})" if notes else day)
    return cycle


def daily_cycle():
    cycle = Cycle("daily", "Every Day", "The offices whose psalms are the same every day.")
    for office, psalms in DAILY_PSALMS:
        cycle.add(psalms, office, "Every day")
    return cycle


def psalm_cycles():
    cycles = (
        thirty_day_cycle(),
        sixty_day_cycle(),
        sunday_and_holy_day_cycle(),
        daily_cycle(),
        *alternative_cycles(Cycle),
    )
    return [cycle.as_dict() for cycle in cycles]
