"""TEST SITE ONLY: the psalms of the lectionaries and customary that are not upstream yet, for psalm_cycles.py.

Their tables come from other branches (lectionary_1979.py, historic_lectionaries.py, midday_psalms.py and
aelfric_customary.py). When those are merged upstream, these cycles belong in psalm_cycles.py.
"""

import calendar
import re

from office import aelfric_customary, historic_lectionaries, lectionary_1979, midday_psalms

MORNING = "Morning Prayer"
EVENING = "Evening Prayer"
MONTHS = {month: calendar.month_name[number] for number, month in enumerate(calendar.month_abbr) if month}
WEEKDAYS = ("Sunday", *lectionary_1979.DAY_NAMES[:6])


def _full_date(day):
    """ "Dec 29" as "December 29"; a day of the week as it is."""
    month, _, number = day.partition(" ")
    return f"{MONTHS[month]} {number}" if number else day


def _day_1979(entry):
    if entry.get("title"):
        return entry["title"]
    if " " in entry["day"]:
        return _full_date(entry["day"])
    return f"{entry['week']}, {entry['day']}"


def lectionary_1979_cycle(new_cycle):
    cycle = new_cycle(
        "1979",
        "1979 Daily Office Lectionary",
        "The psalms of the Daily Office Lectionary of the 1979 Book of Common Prayer, by the church year. "
        "They are the same in both its years.",
    )
    tables = lectionary_1979.data()
    for entry in tables["year_one"] + tables["holy_days"]:
        day = _day_1979(entry)
        for when, office, on in (
            ("morning", MORNING, day),
            ("evening", EVENING, day),
            ("saturday", EVENING, f"{day}, on a Saturday"),
        ):
            citations = entry["psalms"].get(when)
            if citations:
                cycle.add(lectionary_1979.psalms(citations), office, on)
    return cycle


def _week(week):
    before_advent = re.match(r"Before Advent (\d)", week)
    if before_advent:
        number = before_advent[1]
        return "Week before Advent" if number == "1" else f"{number} weeks before Advent"
    return "Autumn Ember Days" if week == "Autumn Ember" else f"Week of {week}"


def _day_historic(entry):
    title = entry["title"].replace("\u2020", "").strip()
    if entry["day"] == "Sunday" or " " in entry["day"]:
        return title
    return f"{_week(entry['week'])}, {title}"


def historic_cycle(new_cycle, table, description):
    """The psalms of the 1945 or REC table: the first set, as the offices read it."""
    cycle = new_cycle(table, historic_lectionaries.SUBHEADINGS[table], description)
    tables = historic_lectionaries.data(table)
    days = [(_day_historic(entry), entry) for entry in tables["seasonal"]]
    for entry in tables["holy_days"]:
        days += [(f"Eve of {entry['title']}", {"ep": entry.get("eve")}), (entry["title"], entry)]
    for day, entry in days:
        for key, office in (("mp", MORNING), ("ep", EVENING)):
            sets = entry.get(key)
            if sets and sets[0].get("psalms"):
                cycle.add(historic_lectionaries.psalms(sets[0]["psalms"], "contemporary"), office, day)
    return cycle


def lectionary_1928_cycle(new_cycle):
    cycle = new_cycle(
        "1928",
        historic_lectionaries.SUBHEADINGS["1928"],
        "The psalms for Sundays and the Proper Psalms of the 1928 Book of Common Prayer. "
        "On other days it reads the Thirty Day Cycle.",
    )
    tables = historic_lectionaries.data("1928")
    titles = {entry["week"]: entry["title"] for entry in tables["seasonal"] if entry["day"] == "Sunday"}
    proper_sundays = {entry["week"] for entry in tables["proper_psalms"] if entry.get("weekday") == "Sunday"}
    days = [(titles[week], psalms) for week, psalms in tables["sunday_psalms"].items() if week not in proper_sundays]
    for entry in tables["proper_psalms"]:
        if entry.get("special") == "thanksgiving":
            days.append(("Thanksgiving Day", entry))
        else:
            days.append((_full_date(entry["title"]) if entry.get("month") else entry["title"], entry))
    for day, psalms in days:
        for key, office in (("mp", MORNING), ("ep", EVENING)):
            cycle.add(historic_lectionaries.psalms(psalms[key], "contemporary"), office, day)
    return cycle


def aelfric_cycle(new_cycle):
    cycle = new_cycle(
        "aelfric",
        "Saint Aelfric Customary",
        "The Customary\u2019s psalms at Midday Prayer, over two weeks in some seasons, and at Compline, over one.",
    )
    seasons = (
        ("Advent, Lent and penitential days", midday_psalms.PENITENTIAL),
        ("Christmas, Easter and feasts", midday_psalms.FESTAL),
    )
    for season, weeks in seasons:
        for week, days in zip(("Week I", "Week II"), weeks, strict=True):
            for weekday, psalms in zip(WEEKDAYS, days, strict=True):
                cycle.add(psalms, "Midday Prayer", f"{season}, {week}, {weekday}")
    for weekday, psalms in zip(WEEKDAYS, midday_psalms.ORDINARY, strict=True):
        cycle.add(psalms, "Midday Prayer", f"Other seasons, {weekday}")
    for number, weekday in enumerate(WEEKDAYS):
        cycle.add(aelfric_customary.COMPLINE_PSALMS[(number - 1) % 7], "Compline", weekday)
    return cycle


def alternative_cycles(new_cycle):
    """The cycles, each made with ``new_cycle`` (psalm_cycles.Cycle)."""
    return (
        lectionary_1979_cycle(new_cycle),
        historic_cycle(
            new_cycle,
            "rec-2005",
            "The psalms of the Book of Common Prayer of the Reformed Episcopal Church (2005), by the church year.",
        ),
        historic_cycle(
            new_cycle,
            "1945",
            "The psalms of the lectionary printed in the 1928 Book of Common Prayer from 1945, by the church year.",
        ),
        lectionary_1928_cycle(new_cycle),
        aelfric_cycle(new_cycle),
    )
