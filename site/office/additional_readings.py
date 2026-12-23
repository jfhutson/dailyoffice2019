"""Optional readings from outside Scripture: the Church Fathers, John Keble and the Rule of St. Benedict.

data/patristic_readings.json: comments on the Gospels from the Catena Aurea, compiled by St. Thomas Aquinas and
translated at Oxford (1841-45, public domain). Each is one Father's words on the verses named, chosen so that nearly
every Gospel lesson of the daily office lectionary has one. Only scanning errors, references in brackets, and opening
or closing words that point outside the comment have been changed.

data/matins_homilies.json: the homilies on the Gospel read at Matins in the Roman Breviary, in the Marquess of Bute's
translation (1908, public domain), from Divinum Officium's transcription. Only homilies found in the 1908 book are
here, with the volume and page of its scan. References in brackets have been removed, and homilies that disparage the
Jews left out.

data/christian_year.json: John Keble, The Christian Year (1827, public domain; Project Gutenberg eBook 4272), the poems
for days that are still kept, with the chapter of the copy at ccel.org.

data/rule_of_benedict.json: Leonard J. Doyle's translation (1948; Project Gutenberg eBook 50040) in its 122 daily
portions, which are read through three times a year, from January 1, May 2 and September 1.
"""

import datetime
import json
import re
from calendar import isleap
from functools import lru_cache
from pathlib import Path

from churchcal.utils import advent, easter

DATA = Path(__file__).resolve().parent / "data"
GOSPEL = re.compile(r"(Matthew|Mark|Luke|John) (\d.*)")
SPAN = re.compile(r"(?:(\d+):)?(\d+)[a-z]?(?:-(?:(\d+):)?(\d+)[a-z]?)?")
END_OF_CHAPTER = 999
# The portion for February 24 in leap years; in other years it is read with the one before it.
LEAP_YEAR_PORTION = 54
SOURCES = ("fathers", "homilies", "keble", "rule")
# The setting with the office each source is read at. The comments of the Fathers follow a Gospel lesson at any office.
OFFICE_SETTINGS = {
    "homilies": "matins_homilies_office",
    "keble": "christian_year_office",
    "rule": "rule_of_benedict_office",
}
ROMAN = (
    "i ii iii iv v vi vii viii ix x xi xii xiii xiv xv xvi xvii xviii xix xx xxi xxii xxiii xxiv xxv xxvi xxvii xxviii"
)


@lru_cache(maxsize=None)
def _load(name):
    return json.loads((DATA / name).read_text(encoding="utf-8"))


def gospel_spans(passage):
    """The book and the ((chapter, verse), (chapter, verse)) spans of a Gospel citation, or (None, []).

    Reads the forms the lectionaries use: "John 20", "Luke 14:25-15:10", "Luke 2:1-14(15-20)", "Mark 1:1-3, 9-11".
    """
    match = GOSPEL.fullmatch(passage.strip().replace("–", "-"))
    if not match:
        return None, []
    spans = []
    chapter = None
    for part in re.split(r"[,;()]+", match[2].replace(" ", "")):
        if not part:
            continue
        span = SPAN.fullmatch(part)
        if not span:
            return None, []
        first_chapter, first, last_chapter, last = (int(number) if number else None for number in span.groups())
        if first_chapter is None and chapter is None:
            # Whole chapters: "John 20", "Matthew 5-7".
            spans.append(((first, 1), (last or first, END_OF_CHAPTER)))
            continue
        start = first_chapter or chapter
        chapter = last_chapter or start
        spans.append(((start, first), (chapter, last or first)))
    return match[1], spans


def chosen_readings(settings):
    """The sources chosen in the additional_readings setting: "off", or their names joined by hyphens."""
    chosen = (settings.get("additional_readings") or "off").split("-")
    return [source for source in SOURCES if source in chosen]


def readings_at(settings, office):
    """The sources chosen that are read at an office, such as "morning_prayer"."""
    return [
        source
        for source in chosen_readings(settings)
        if source not in OFFICE_SETTINGS
        or (settings.get(OFFICE_SETTINGS[source]) or "morning_prayer") in (office, "both")
    ]


def gospel_source_url(book, chapter):
    """Where the Catena Aurea's comments on a chapter of a Gospel can be read."""
    if book in ("Matthew", "Mark"):
        part = {"Matthew": "catena1/catena1.ii", "Mark": "catena2/catena2.iii"}[book]
        return f"https://ccel.org/ccel/aquinas/{part}.{ROMAN.split()[chapter - 1]}.html"
    return f"https://isidore.co/aquinas/english/CA{book}.htm#{chapter}"


def rule_source_url(title):
    """Where a chapter of the Rule can be read, from its title: "Prologue" or "Chapter 7: On Humility"."""
    anchor = title.split(":")[0].lower().replace(" ", "-")
    return f"https://www.gutenberg.org/cache/epub/50040/pg50040-images.html#{anchor}"


def comment_on_lesson(passage, year):
    """A Father's comment on this lesson, or None when it is not from a Gospel or has no comment.

    A comment on verses wholly within the lesson is preferred to one that only overlaps it. Where there are several,
    they take turns by year.
    """
    book, spans = gospel_spans(passage)
    within, overlapping = [], []
    for comment in _load("patristic_readings.json") if book else []:
        if comment["book"] != book:
            continue
        first, last = ((comment["chapter"], verse) for verse in comment["verses"])
        if any(start <= first and last <= end for start, end in spans):
            within.append(comment)
        elif any(first <= end and start <= last for start, end in spans):
            overlapping.append(comment)
    choices = within or overlapping
    if not choices:
        return None
    comment = choices[year % len(choices)]
    first, last = comment["verses"]
    verses = str(first) if first == last else f"{first}-{last}"
    return {
        **comment,
        "citation": f"{book} {comment['chapter']}:{verses}",
        "source_url": gospel_source_url(book, comment["chapter"]),
    }


def homily_on_lesson(passage, year):
    """The homily read at Matins with this lesson, or None when it is not from a Gospel or has none.

    A homily on a passage wholly within the lesson is preferred to one on a passage that only starts in it. Where there
    are several, they take turns by year.
    """
    book, spans = gospel_spans(passage)
    within, starting = [], []
    for homily in _load("matins_homilies.json") if book else []:
        if homily["book"] != book:
            continue
        parts = gospel_spans(f"{book} {homily['passage']}")[1]
        first, last = parts[0][0], parts[-1][1]
        if any(start <= first and last <= end for start, end in spans):
            within.append(homily)
        elif any(start <= first <= end for start, end in spans):
            starting.append(homily)
    choices = within or starting
    if not choices:
        return None
    homily = choices[year % len(choices)]
    return {
        **homily,
        "citation": f"{book} {homily['passage']}",
        "source_url": (
            f"https://archive.org/details/romanbreviaryref0{homily['volume']}cathuoft/page/n{homily['page']}"
        ),
    }


ORDINALS = (
    "First Second Third Fourth Fifth Sixth Seventh Eighth Ninth Tenth Eleventh Twelfth Thirteenth Fourteenth "
    "Fifteenth Sixteenth Seventeenth Eighteenth Nineteenth Twentieth Twenty-first Twenty-second Twenty-third "
    "Twenty-fourth Twenty-fifth"
).split()
# Days counted from Easter which take the place of a holy day, and Sundays which give place to one.
GREAT_DAYS = {
    -46: "Ash Wednesday",
    -42: "First Sunday in Lent",
    -35: "Second Sunday in Lent",
    -28: "Third Sunday in Lent",
    -21: "Fourth Sunday in Lent",
    -14: "Fifth Sunday in Lent",
    -7: "Palm Sunday",
    -6: "Monday before Easter",
    -5: "Tuesday before Easter",
    -4: "Wednesday before Easter",
    -3: "Thursday before Easter",
    -2: "Good Friday",
    -1: "Easter Eve",
    0: "Easter Day",
    1: "Monday in Easter Week",
    2: "Tuesday in Easter Week",
    39: "Ascension Day",
    49: "Whitsunday",
    50: "Monday in Whitsun-week",
    51: "Tuesday in Whitsun-week",
    56: "Trinity Sunday",
}
SUNDAYS = {
    -63: "Septuagesima Sunday",
    -56: "Sexagesima Sunday",
    -49: "Quinquagesima Sunday",
    7: "First Sunday after Easter",
    14: "Second Sunday after Easter",
    21: "Third Sunday after Easter",
    28: "Fourth Sunday after Easter",
    35: "Fifth Sunday after Easter",
    42: "Sunday after Ascension",
}
HOLY_DAYS = {
    (1, 1): "The Circumcision of Christ",
    (1, 6): "The Epiphany",
    (1, 25): "The Conversion of St. Paul",
    (2, 2): "The Purification",
    (2, 24): "St. Matthias’s Day",
    (3, 25): "The Annunciation of the Blessed Virgin Mary",
    (4, 25): "St. Mark’s Day",
    (5, 1): "St. Philip and St. James’s Day",
    (6, 11): "St. Barnabas’s Day",
    (6, 24): "St. John Baptist’s Day",
    (6, 29): "St. Peter’s Day",
    (7, 25): "St. James’s Day",
    (8, 24): "St. Bartholomew’s Day",
    (9, 21): "St. Matthew’s Day",
    (9, 29): "St. Michael and All Angels",
    (10, 18): "St. Luke’s Day",
    (10, 28): "St. Simon and St. Jude’s Day",
    (11, 1): "All Saints’ Day",
    (11, 30): "St. Andrew’s Day",
    (12, 21): "St. Thomas’s Day",
    (12, 25): "Christmas Day",
    (12, 26): "St. Stephen’s Day",
    (12, 27): "St. John’s Day",
    (12, 28): "The Holy Innocents’ Day",
}


def christian_year_day(date):
    """The Sunday or holy day of the 1662 Prayer Book on a date, as The Christian Year names it, or None.

    Sundays are counted after Trinity, a week behind those after Pentecost. A 26th takes the Sixth Sunday after
    Epiphany, as the 1662 rubric has it.
    """
    from_easter = (date - easter(date.year)).days
    to_advent = (advent(date.year) - date).days
    sunday = date.weekday() == 6
    if from_easter in GREAT_DAYS:
        return GREAT_DAYS[from_easter]
    if sunday and to_advent <= 0 and date.month * 100 + date.day < 1225:
        return "Advent Sunday" if to_advent == 0 else f"{ORDINALS[-to_advent // 7]} Sunday in Advent"
    if (date.month, date.day) in HOLY_DAYS:
        return HOLY_DAYS[(date.month, date.day)]
    if not sunday:
        return None
    if from_easter in SUNDAYS:
        return SUNDAYS[from_easter]
    if date.month == 12:
        return "First Sunday after Christmas"
    if from_easter < 0:
        after_epiphany = (date - datetime.date(date.year, 1, 6)).days
        if after_epiphany < 0:
            return "Second Sunday after Christmas"
        return f"{ORDINALS[(after_epiphany - 1) // 7]} Sunday after Epiphany"
    if to_advent == 7:
        return "Sunday next before Advent"
    after_trinity = (from_easter - 56) // 7
    return (
        "Sixth Sunday after Epiphany" if after_trinity > 25 else f"{ORDINALS[after_trinity - 1]} Sunday after Trinity"
    )


def christian_year_poem(date):
    """John Keble's poem for a date, or None when it is not a Sunday or holy day."""
    day = christian_year_day(date)
    poem = next((poem for poem in _load("christian_year.json") if poem["day"] == day), None)
    return poem and {**poem, "source_url": f"https://ccel.org/ccel/keble/year/year.{poem['page']}.html"}


def rule_of_benedict_for(date):
    """The portions of the Rule appointed for a date: one, or two on February 23 outside leap years."""
    portions = _load("rule_of_benedict.json")
    for month, day in ((9, 1), (5, 2)):
        start = datetime.date(date.year, month, day)
        if date >= start:
            return [portions[(date - start).days]]
    index = (date - datetime.date(date.year, 1, 1)).days
    if not isleap(date.year):
        if index == LEAP_YEAR_PORTION - 1:
            return portions[index : index + 2]
        if index >= LEAP_YEAR_PORTION:
            index += 1
    return [portions[index]]
