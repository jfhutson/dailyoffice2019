"""
The psalms at Midday Prayer.

The ``midday_prayer_psalms`` setting (shown under Alternative Lectionaries,
beside the Midday Prayer Lectionary) chooses between the four psalms printed in
Midday Prayer in the 2019 Book of Common Prayer, said every day, and the
two-week cycle of the Saint Aelfric Customary
(https://saint-aelfric-customary.org/customary-midday-prayer/):

- Penitential seasons and occasions (Advent, Lent and Holy Week; Ember and
  Rogation Days): Psalm 19 and Psalm 119 by sections over two weeks, with
  Psalms 124 and 126 on Sundays.
- Festal seasons and occasions (Christmas, Easter and Whitsun week; Principal
  Feasts and Holy Days): the Psalms of Ascent, 120 to 133, over two weeks.
- Other days (the season after Epiphany and after Trinity Sunday): one of the
  psalms of the Prayer Book's Midday Prayer, or Psalm 67, 130 or 19, by the day
  of the week.

Week I or Week II follows the number of the week in the season: the week of
the First Sunday of Advent is Week I, of the Second Sunday Week II, and so on.
Days before a season's first Sunday (Christmas Day, Ash Wednesday) belong to
its first week. Holy Week is the sixth week of Lent, and Whitsun week the first
week after Pentecost.

"""

from datetime import date, timedelta

from churchcal.utils import easter

SETTING = "midday_prayer_psalms"
PRAYER_BOOK = "2019"
AELFRIC = "aelfric"

PRAYER_BOOK_PSALMS = "119:105-112,121,124,126"

# Index 0 is Sunday.
PENITENTIAL = (
    ("124,126", "19", "119:1-16", "119:17-32", "119:33-48", "119:49-64", "119:65-80"),
    ("124,126", "119:81-96", "119:97-112", "119:113-128", "119:129-144", "119:145-160", "119:161-176"),
)
FESTAL = (
    ("120", "121", "122", "123", "124", "125", "126"),
    ("127", "128", "129", "130", "131", "132", "133"),
)
ORDINARY = ("67", "119:105-112", "121", "124", "126", "130", "19")

FESTAL_RANKS = {"PRINCIPAL_FEAST", "HOLY_DAY"}
PENITENTIAL_RANKS = {"EMBER_DAY", "ROGATION_DAY"}


def chosen(settings):
    """The cycle chosen: the 2019 Prayer Book's unless Alternative Lectionaries is on."""
    if settings.get("alternative_lectionaries") != "on":
        return PRAYER_BOOK
    return settings.get(SETTING) or PRAYER_BOOK


def first_sunday_after(day):
    return day + timedelta(days=6 - day.weekday() or 7)


def first_sunday_on_or_after(day):
    return day + timedelta(days=(6 - day.weekday()) % 7)


def advent_sunday(year):
    christmas = date(year, 12, 25)
    return christmas - timedelta(days=(christmas.weekday() + 1) % 7 or 7) - timedelta(weeks=3)


def season(day):
    """The kind of season ("penitential", "festal" or "ordinary") and the date of its first Sunday."""
    year = day.year
    easter_day = easter(year)
    ash_wednesday = easter_day - timedelta(days=46)
    pentecost = easter_day + timedelta(days=49)
    trinity = pentecost + timedelta(days=7)
    advent = advent_sunday(year)
    if day >= date(year, 12, 25):
        return "festal", first_sunday_after(date(year, 12, 25))
    if day >= advent:
        return "penitential", advent
    if day >= trinity:
        return "ordinary", trinity
    if day >= pentecost:
        return "festal", pentecost
    if day >= easter_day:
        return "festal", easter_day
    if day >= ash_wednesday:
        return "penitential", first_sunday_on_or_after(ash_wednesday)
    if day >= date(year, 1, 6):
        return "ordinary", first_sunday_after(date(year, 1, 6))
    return "festal", first_sunday_after(date(year - 1, 12, 25))


def week(day, first_sunday):
    """1 for Week I, 2 for Week II."""
    weeks = max(0, (day - first_sunday).days // 7)
    return weeks % 2 + 1


def kind(day, primary_rank=None, ranks=()):
    """The set for the day: a Principal Feast or Holy Day is festal, an Ember or Rogation Day penitential."""
    kind_of_season, first_sunday = season(day)
    if primary_rank in FESTAL_RANKS:
        return "festal", first_sunday
    if PENITENTIAL_RANKS.intersection(ranks):
        return "penitential", first_sunday
    return kind_of_season, first_sunday


def aelfric(day, primary_rank=None, ranks=()):
    """The Saint Aelfric Customary's psalms for the day, as "119:1-16" or "124,126"."""
    kind_of_day, first_sunday = kind(day, primary_rank, ranks)
    weekday = (day.weekday() + 1) % 7
    if kind_of_day == "ordinary":
        return ORDINARY[weekday]
    cycle = PENITENTIAL if kind_of_day == "penitential" else FESTAL
    return cycle[week(day, first_sunday) - 1][weekday]


def psalms(settings, calendar_date):
    """The psalms of Midday Prayer for a churchcal CalendarDate."""
    if chosen(settings) != AELFRIC:
        return PRAYER_BOOK_PSALMS
    primary = getattr(calendar_date, "primary", None)
    primary_rank = primary.rank.name if primary is not None and getattr(primary, "rank", None) else None
    ranks = {c.rank.name for c in getattr(calendar_date, "all", []) if getattr(c, "rank", None)}
    return aelfric(calendar_date.date, primary_rank, ranks)
