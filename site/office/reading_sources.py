"""The names of the lectionaries that psalms and lessons come from, with their years and days.

Each lesson is given its ``source`` where it is built: by the 1979 and the older
lectionaries as they appoint it, and by the Offices and the Readings page for the
others. The app shows it by the lesson ("1979 Daily Office Lectionary, Year One: December 29").
"""

from django.utils.html import strip_tags

OFFICE_2019 = "BCP 2019 Daily Office Lectionary"
EUCHARIST_2019 = "BCP 2019 Sunday, Holy Day, and Commemoration Lectionary"
MIDDAY = "BCP 2019, Midday Prayer"
COMPLINE = "BCP 2019, Compline"
CUSTOMARY = "Saint Aelfric Customary"
# The 2019 commons, by a commemoration's saint_type.
COMMONS_2019 = {
    "MARTYR": "a Martyr",
    "MISSIONARY": "a Missionary or Evangelist",
    "PASTOR": "a Pastor",
    "TEACHER": "a Teacher of the Faith",
    "MONASTIC": "a Monastic or Religious",
    "RENEWER": "a Renewer of Society",
    "REFORMER": "a Reformer of the Church",
    "ECUMENIST": "an Ecumenist",
    "SAINT_1": "Any Commemoration",
    "SAINT_2": "Any Commemoration",
}
MONTHS = "January February March April May June July August September October November December".split()
_MONTH_NAMES = {month[:3]: month for month in MONTHS}


def with_day(source, day):
    day = strip_tags(day or "")
    return f"{source}: {day}" if day else source


def row_name(week, day):
    """A table's own name for a day: "Thursday, Week of 3 Advent", or "December 29" for its "Dec 29"."""
    month, _, number = day.partition(" ")
    if number and month in _MONTH_NAMES:
        return f"{_MONTH_NAMES[month]} {number}"
    return f"{day}, {week}" if week else ""


def psalter(cycle, date):
    if str(cycle) == "60":
        return "BCP 2019 Psalter, 60-day cycle"
    return f"BCP 2019 Psalter, 30-day cycle: day {date.day}"


def office_2019(readings, calendar_date):
    """The source of the lessons of an ``OfficeDay``: those of the holy day kept, or of a date."""
    if getattr(readings, "commemoration_id", None):
        return with_day(OFFICE_2019, calendar_date.primary.name)
    month, day = getattr(readings, "month", None), getattr(readings, "day", None)
    return with_day(OFFICE_2019, f"{MONTHS[int(month) - 1]} {day}" if month and day else "")


def common(kind, number="", saint=""):
    """The common that a saint's lessons are from: "Common of a Martyr III (Thomas Becket)"."""
    text = " ".join(part for part in ("Common of", kind, number) if part)
    return f"{text} ({saint})" if saint else text


def eucharist(name, rank, mass_year, commemoration=""):
    """``name`` with its year, where its lessons are of the three-year cycle: on Sundays, and weekdays after them."""
    three_years = "BCP" in name or "1979" in name
    year = f", Year {mass_year}" if three_years and ("SUNDAY" in rank or "FERIA" in rank) else ""
    return with_day(f"{name}{year}", commemoration)
