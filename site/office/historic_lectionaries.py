"""Three older Daily Office lectionaries of the American prayer books.

Optional alternatives to the BCP 2019 lectionary, chosen like the 1979
lectionary (see lectionary_1979.py): with the ``alternative_lectionaries``
setting on, ``morning_evening_prayer_lectionary`` chooses one for Morning and
Evening Prayer, and its psalms come with it.

- ``rec-2005``: "Psalms and Lessons for the Christian Year" of the Book of
  Common Prayer of the Reformed Episcopal Church (2005), pp. xvi-liii. Its
  Sundays are those of the 1945 table and its weekdays those of An Australian
  Prayer Book (1978). Psalms for every Office.
- ``1945``: "Psalms and Lessons for the Christian Year", authorized in 1943
  for the 1928 Book of Common Prayer and printed in it from 1945. Psalms for
  every Office. From 1928commonprayer.org's transcription, corrected from
  facsimiles of the printed table (justus.anglican.org).
- ``1928``: the 1928 Book of Common Prayer's own "Table of Lessons for the
  Christian Year" and "Table of Lessons for the Fixed Holy Days", in use until
  1944, from the justus.anglican.org transcription, corrected from page images
  of the original printing. It has lessons only: the Psalter is read through
  each month (the 30-day Psalter), with Proper Psalms on the days they are
  appointed and the "Table of Psalms for the Sundays of the Church Year".

All three follow the church year of the older prayer books (Sundays after
the Epiphany, Septuagesima, Sundays after Trinity) rather than the calendar
date. Where a table prints more than one set for a day (as on the Sundays of
the 1945 and REC tables), the first is read. Some holy days have another lesson
"After Septuagesima" and the like (``when`` in the tables; see CONDITIONS).
Corrections of the tables are listed in office/data/historic_lectionaries.md.
All three tables are in the public domain.
"""

import datetime
import json
from dataclasses import dataclass, field
from functools import lru_cache
from pathlib import Path

from churchcal.utils import advent, easter
from office import lectionary_1979, reading_sources

DATA = Path(__file__).parent / "data"
TABLES = {
    "rec-2005": "lectionary_rec2005.json",
    "1945": "lectionary_1945.json",
    "1928": "lectionary_1928.json",
}
SUBHEADINGS = {
    "rec-2005": "Reformed Episcopal Church Lectionary",
    "1945": "1928 Prayer Book Lectionary (1945)",
    "1928": "1928 Prayer Book Table of Lessons",
}

DAY_NAMES = lectionary_1979.DAY_NAMES
MONTHS = ("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec")

# A holy day has another lesson where its usual one is read in course that week. The days meant by the
# tables' notes, counted from Easter Day (Septuagesima is day -63, Trinity Sunday 56, Trinity III 77).
CONDITIONS = {
    "after Septuagesima": range(-62, 0),
    "after Easter": range(1, 250),
    "in the week after Trinity": range(57, 63),
    "in the week of Trinity I": range(63, 70),
    "before Trinity III": range(1, 77),
    "after Trinity III": range(78, 250),
}

# The tables number the psalms as the 1928 Prayer Book does, and so does the app's traditional psalter. These
# portions have other numbers in its contemporary psalter, the 2019 Prayer Book's.
PSALTER_2019 = {
    "74:1-11": "74:1-10",
    "74:12-24": "74:11-23",
    "89:1-18": "89:1-17",
    "89:1-19": "89:1-18",
    "89:1-30": "89:1-29",
    "89:19-37": "89:18-37",
    "89:19-38": "89:18-38",
}


def chosen(settings, office):
    """The table chosen for "mp" or "ep" ("rec-2005", "1945", "1928"), or None."""
    value = lectionary_1979.chosen(settings, office)
    return value if value in TABLES else None


def uses(settings, office):
    """True if that Office follows one of these tables, in its psalms and its lessons."""
    return chosen(settings, office) is not None


@lru_cache(maxsize=None)
def data(table):
    return json.loads((DATA / TABLES[table]).read_text(encoding="utf-8"))


@lru_cache(maxsize=None)
def _seasonal(table):
    return {(entry["week"], entry["day"]): entry for entry in data(table)["seasonal"]}


def _dated(date):
    return f"{MONTHS[date.month - 1]} {date.day}"


def _sunday_of(date):
    return date - datetime.timedelta(days=(date.weekday() + 1) % 7)


def first_sunday_after_epiphany(year):
    january_7 = datetime.date(year, 1, 7)
    return january_7 + datetime.timedelta(days=(6 - january_7.weekday()) % 7)


def autumn_ember_days(year):
    """The Wednesday, Friday and Saturday after Holy Cross Day (September 14)."""
    cross = datetime.date(year, 9, 14)
    wednesday = cross + datetime.timedelta(days=(2 - cross.weekday()) % 7 or 7)
    return {
        wednesday: "Wednesday",
        wednesday + datetime.timedelta(2): "Friday",
        wednesday + datetime.timedelta(3): "Saturday",
    }


def sundays_after_trinity(year):
    """How many Sundays fall after Trinity Sunday and before Advent in ``year``."""
    trinity = easter(year) + datetime.timedelta(days=56)
    return (advent(year) - trinity).days // 7 - 1


def key(table, date):
    """(week, day) of ``date`` in ``table``'s church year, as its entries are keyed."""
    day = DAY_NAMES[date.weekday()]
    seasonal = _seasonal(table)
    first_advent = advent(date.year)
    if date >= first_advent and (date.month, date.day) < (12, 25):
        week = f"Advent {(date - first_advent).days // 7 + 1}"
        if (date.month, date.day) == (12, 24) and day != "Sunday" and (week, "Dec 24") in seasonal:
            return week, "Dec 24"
        return week, day
    if (date.month, date.day) >= (12, 25) or (date.month, date.day) <= (1, 6):
        if day == "Sunday" and (date.month, date.day) not in ((12, 25), (1, 1), (1, 6)):
            return ("Christmas 1" if date.month == 12 else "Christmas 2"), "Sunday"
        return "Christmas", _dated(date)

    year_easter = easter(date.year)
    sunday = _sunday_of(date)
    epiphany_1 = first_sunday_after_epiphany(date.year)
    septuagesima = year_easter - datetime.timedelta(days=63)
    if date < epiphany_1:
        # The days after the Epiphany: dated in the 1945 and REC tables, by weekday in 1928's.
        if ("Christmas", _dated(date)) in seasonal:
            return "Christmas", _dated(date)
        return "Epiphany", day
    if date < septuagesima:
        return f"Epiphany {min(6, (sunday - epiphany_1).days // 7 + 1)}", day
    before_easter = {63: "Septuagesima", 56: "Sexagesima", 49: "Quinquagesima"}
    weeks_before = (year_easter - sunday).days
    if weeks_before in before_easter:
        return before_easter[weeks_before], day
    if date < year_easter:
        return f"Lent {6 - (weeks_before // 7 - 1)}", day
    weeks_after = (sunday - year_easter).days // 7
    if weeks_after == 0:
        return "Easter", day
    if weeks_after <= 5:
        return f"Easter {weeks_after}", day
    if weeks_after <= 8:
        return ("Ascension", "Whitsunday", "Trinity")[weeks_after - 6], day

    if table in ("rec-2005", "1945") and date in autumn_ember_days(date.year) and ("Autumn Ember", day) in seasonal:
        return "Autumn Ember", day
    number = weeks_after - 8
    total = sundays_after_trinity(date.year)
    if table == "1928":
        if number == total:
            return "Before Advent 1", day
        return f"Trinity {min(number, 26)}", day
    if number > total - 3:
        return f"Before Advent {total - number + 1}", day
    return f"Trinity {min(number, 24)}", day


def _omitted_epiphany_sunday(date, week):
    """The Sunday after the Epiphany whose lessons a 25th or 26th Sunday after Trinity (1928) reads."""
    extra = sundays_after_trinity(date.year) - 1 - 24  # Sundays numbered past 24, before the Sunday next before Advent
    position = int(week.split()[1]) - 24  # 1 or 2
    return f"Epiphany {6 - extra + position}"


@dataclass
class Lesson:
    passages: tuple
    source: str = field(default="", compare=False)  # see reading_sources.py

    def passage(self, abbreviated=False):
        """The first (usually only) passage: a lesson that runs into the next book has two."""
        return self.passages[0]


@dataclass
class Appointed:
    title: str = ""
    psalms: str = None  # "21:1-14,110" in the style of the psalter tables, or None (read the Psalter Cycle)
    lessons: list = field(default_factory=list)
    psalms_from: str = ""  # the table, or what of it, the psalms come from
    occasion: str = ""  # "feast" or "eve" when read for the calendar's feast, or the eve of this evening's
    source: str = ""  # of the psalms; each lesson has its own


def _lessons(texts, source=""):
    return [Lesson(tuple(lesson) if isinstance(lesson, list) else (lesson,), source) for lesson in texts]


def _applies(condition, date):
    """True if the lessons that a table appoints ``when`` this is so are read on ``date``."""
    if condition == "on January 13":
        return (date.month, date.day) == (1, 13)
    return (date - easter(date.year)).days in CONDITIONS[condition]


def psalms(portions, translation):
    """A table's psalms ("74:1-11,75") by the verse numbers of the app's psalter in ``translation``."""
    if translation == "traditional":
        return portions
    return ",".join(PSALTER_2019.get(portion, portion) for portion in portions.split(","))


# The tables print these among the days of Christmas, by date, but the app's calendar may keep them on a later day.
CHRISTMAS_HOLY_DAYS = {(12, 26), (12, 27), (12, 28)}


def holy_day(table, month=None, day=None, special=None):
    """The entry for a feast by its own date (not the day it is kept on), or for "thanksgiving"."""
    if (month, day) in CHRISTMAS_HOLY_DAYS:
        return _seasonal(table)[("Christmas", f"Dec {day}")]
    for entry in data(table)["holy_days"]:
        if special and entry.get("special") == special:
            return entry
        if month and (entry.get("month"), entry.get("day")) == (month, day):
            return entry
    return None


def _proper_psalms_1928(date, week, day, feast):
    for entry in data("1928")["proper_psalms"]:
        if entry.get("special") and entry["special"] == feast:
            return entry
        if entry.get("month"):
            # A holy day's psalms are for the day the calendar keeps it; Christmas and the like never move.
            own = (entry["month"], entry["day"])
            if own == (feast if holy_day("1928", *own) else (date.month, date.day)):
                return entry
        if entry.get("week") and (entry["week"], entry["weekday"]) == (week, day):
            return entry
    return None


def appointed(table, date, office, feast=None, evening_feast=None):
    """The psalms and lessons of ``table`` for Morning ("mp") or Evening ("ep") Prayer on ``date``.

    ``feast`` is (month, day) of the holy day kept today, or "thanksgiving";
    ``evening_feast`` the feast whose eve is kept this evening. Both come from
    the app's calendar, which decides precedence and transfers.
    """
    week, day = key(table, date)
    entry = _seasonal(table).get((week, day))
    title = entry.get("title", "") if entry else ""
    sets = entry.get(office) if entry else None
    source = "seasonal"

    if office == "ep" and evening_feast and evening_feast != feast:
        eve = holy_day(table, *evening_feast) if evening_feast != "thanksgiving" else None
        if eve and eve.get("eve"):
            title, sets, source = "Eve of " + eve["title"], eve["eve"], "eve"
    if source == "seasonal" and feast:
        holy = holy_day(table, special=feast) if feast == "thanksgiving" else holy_day(table, *feast)
        if holy and holy.get(office):
            title, sets, source = holy["title"], holy[office], "holy day"

    if entry and source == "seasonal" and entry.get("use") == "omitted epiphany":
        other = _seasonal(table)[(_omitted_epiphany_sunday(date, week), "Sunday")]
        sets = other[office]

    first = (sets or [{}])[0]
    texts = first.get("lessons", [])
    for condition, others in first.get("when", {}).items():
        if _applies(condition, date):
            texts = others
    # An ordinary weekday's title is only "Tuesday".
    name = title if title and title != day else reading_sources.row_name(week, day)
    result = Appointed(
        title=title,
        lessons=_lessons(texts, reading_sources.with_day(SUBHEADINGS[table], name)),
        psalms=first.get("psalms"),
        psalms_from=SUBHEADINGS[table],
        occasion={"eve": "eve", "holy day": "feast"}.get(source, ""),
    )
    if table == "1928":
        proper = None if source == "eve" else _proper_psalms_1928(date, week, day, feast)
        sunday = data("1928")["sunday_psalms"].get(week) if day == "Sunday" else None
        chosen_psalms = proper or sunday
        result.psalms = chosen_psalms[office] if chosen_psalms else None
        result.psalms_from = "Proper Psalms" if proper else "Psalms for the Sundays" if sunday else ""
    # Without psalms, the monthly Psalter is read.
    psalms_from = ", ".join(dict.fromkeys(part for part in (SUBHEADINGS[table], result.psalms_from) if part))
    result.source = (
        reading_sources.with_day(psalms_from, name) if result.psalms else reading_sources.psalter("30", date)
    )
    return result


def all_passages():
    """Every lesson passage in the three tables, for importing Scripture text."""
    seen = set()
    for table in TABLES:
        tables = data(table)
        for entry in tables["seasonal"] + tables["holy_days"]:
            for office in ("eve", "mp", "ep"):
                for item in entry.get(office, []):
                    for texts in (item["lessons"], *item.get("when", {}).values()):
                        for lesson in _lessons(texts):
                            for text in lesson.passages:
                                if text not in seen:
                                    seen.add(text)
                                    yield text
