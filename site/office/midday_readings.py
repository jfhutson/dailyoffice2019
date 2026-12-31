"""
The reading at Midday Prayer, by the midday_prayer_lectionary setting.

- "2019": one of the three short passages printed in Midday Prayer in the 2019
  Book of Common Prayer, in turn through the week.
- "aelfric-week": the same three passages divided across the week as the Saint
  Aelfric Customary directs (https://saint-aelfric-customary.org/customary-midday-prayer/):
  John 12:31-32 on Saturday and Sunday, 2 Corinthians 5:17-18 Monday to
  Wednesday, and Malachi 1:11 on Thursday and Friday.
- "aelfric-supplement": the Customary's Supplemental Lectionary, read beside
  the 2019 Daily Office Lectionary (data/midday_aelfric.json): a lesson for
  each date, and for the moveable holy days of Lent, Easter, Ascension and
  Pentecost, which take precedence. Days it leaves blank keep the Customary's
  weekly division.
- "1979-supplement": the supplementary readings beside the 1979 lectionary
  (lectionary_1979.midday). On days without one, the lessons that holy days
  displaced at Morning and Evening Prayer are made up; days with none to make
  up also keep the Customary's weekly division.

Each supplementary lectionary completes one Morning and Evening Prayer
lectionary, and is read only beside it; beside any other, the Prayer Book's
own passages are.
"""

import json
from functools import lru_cache
from pathlib import Path

from churchcal.calculations import get_church_year
from churchcal.utils import advent, easter
from office import lectionary_1979, reading_sources

PRAYER_BOOK = "2019"
AELFRIC_WEEK = "aelfric-week"
AELFRIC_SUPPLEMENT = "aelfric-supplement"
SUPPLEMENT_1979 = lectionary_1979.MIDDAY_SUPPLEMENT
# The Morning and Evening Prayer lectionaries each supplementary one is read beside.
BESIDE = {
    AELFRIC_SUPPLEMENT: (PRAYER_BOOK,),
    SUPPLEMENT_1979: lectionary_1979.OFFICE_CHOICES,
}
AELFRIC_FILE = Path(__file__).resolve().parent / "data" / "midday_aelfric.json"

JOHN, CORINTHIANS, MALACHI = "john", "corinthians", "malachi"

# Days from Easter of the moveable holy days in the Supplemental Lectionary.
MOVEABLE = {
    "ash_wednesday": -46,
    "holy_monday": -6,
    "holy_tuesday": -5,
    "holy_wednesday": -4,
    "maundy_thursday": -3,
    "good_friday": -2,
    "holy_saturday": -1,
    "easter_day": 0,
    "ascension_day": 39,
    "pentecost": 49,
    "pentecost_monday": 50,
    "pentecost_tuesday": 51,
}


def chosen(settings):
    choice = lectionary_1979.chosen(settings, "midday")
    if choice in BESIDE and lectionary_1979.chosen(settings, "mp") not in BESIDE[choice]:
        return PRAYER_BOOK
    return choice


def prayer_book_passage(date):
    """Which of the three passages the 2019 Prayer Book's turn through the week gives."""
    weekday = date.weekday()
    if weekday in (0, 3, 6):
        return JOHN
    if weekday in (1, 4):
        return CORINTHIANS
    return MALACHI


def aelfric_passage(date):
    """Which of the three passages the Saint Aelfric Customary appoints for the day of the week."""
    weekday = date.weekday()
    if weekday in (5, 6):
        return JOHN
    if weekday in (0, 1, 2):
        return CORINTHIANS
    return MALACHI


def short_passage(settings, date):
    """The printed passage for the day: by the Customary's division unless the 2019 Prayer Book's own is chosen."""
    if chosen(settings) == PRAYER_BOOK:
        return prayer_book_passage(date)
    return aelfric_passage(date)


@lru_cache(maxsize=1)
def _aelfric_table():
    return json.loads(AELFRIC_FILE.read_text(encoding="utf-8"))


def aelfric_supplement(date):
    """The Supplemental Lectionary's passages for ``date`` ("I Esdras 1:46-58"), or []."""
    table = _aelfric_table()
    offset = (date - easter(date.year)).days
    for name, days in MOVEABLE.items():
        if days == offset:
            return [table["moveable"][name]["passage"]]
    entry = table["dates"].get(date.strftime("%m-%d"))
    return [entry["passage"]] if entry else []


def supplementary(settings, date):
    """The supplementary passages for the day, by the lectionary chosen, or []."""
    choice = chosen(settings)
    if choice == SUPPLEMENT_1979:
        return lectionary_1979.midday(date)
    if choice == AELFRIC_SUPPLEMENT:
        return aelfric_supplement(date)
    return []


def supplementary_source(settings, date):
    """Where the passages of ``supplementary`` come from."""
    if chosen(settings) == AELFRIC_SUPPLEMENT:
        return f"{reading_sources.CUSTOMARY}, Supplemental Lectionary"
    year = "Year One" if lectionary_1979.year_number(date) == 1 else "Year Two"
    return f"Supplementary readings for the {lectionary_1979.NAME}, {year}"


def short_passage_source(settings):
    """Where the passage of ``short_passage`` comes from."""
    if chosen(settings) == PRAYER_BOOK:
        return reading_sources.MIDDAY
    return f"{reading_sources.MIDDAY}, by the {reading_sources.CUSTOMARY}"


def _feasts(date):
    """The 1979 lectionary's holy days in the church year of ``date`` and the one before (see lectionary_1979.made_up)."""
    year = date.year if date >= advent(date.year) else date.year - 1
    feasts = {}
    for start in (advent(year - 1), advent(year)):
        for day in get_church_year(start.isoformat()):
            kept = lectionary_1979.feast(day.primary), lectionary_1979.feast(day.primary_evening)
            if any(kept):
                feasts[day.date] = kept
    return feasts


def made_up_lessons(settings, date):
    """The displaced 1979 lessons to make up on the day, as [(their note, [Lesson, ...]), ...], or []."""
    if chosen(settings) != SUPPLEMENT_1979 or lectionary_1979.midday(date):
        return []
    once = lectionary_1979.chosen(settings, "mp") == lectionary_1979.THREE_READINGS
    feasts = _feasts(date)
    return [
        (lectionary_1979.made_up_note(day, *feasts[day]), lessons)
        for day, lessons in lectionary_1979.made_up(date, feasts, once)
    ]


def made_up(settings, date):
    """The passages of ``made_up_lessons``, as [(their note, [passage, ...]), ...], or []."""
    abbreviated = settings.get("reading_length") == "abbreviated"
    return [
        (note, [lesson.passage(abbreviated) for lesson in lessons])
        for note, lessons in made_up_lessons(settings, date)
    ]


def made_up_source(made_up):
    """Where the lessons of ``made_up`` come from, for the heading over them all: a line for each of their days."""
    if len(made_up) == 1:
        return f"{lectionary_1979.NAME}. {made_up[0][0]}"
    days = [f"{'; '.join(passages)}: {note}" for note, passages in made_up]
    return "\n".join([lectionary_1979.NAME, *days])


def all_aelfric_passages():
    table = _aelfric_table()
    seen = set()
    for entry in list(table["dates"].values()) + list(table["moveable"].values()):
        if entry["passage"] not in seen:
            seen.add(entry["passage"])
            yield entry["passage"]
