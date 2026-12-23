"""Optional readings from outside Scripture: the Church Fathers and the Rule of St. Benedict.

data/patristic_readings.json: comments on the Gospels from the Catena Aurea, compiled by St. Thomas Aquinas and
translated at Oxford (1841-45, public domain). Each is one Father's words on the verses named, chosen so that nearly
every Gospel lesson of the daily office lectionary has one. Only scanning errors, references in brackets, and opening
or closing words that point outside the comment have been changed.

data/rule_of_benedict.json: Leonard J. Doyle's translation (1948; Project Gutenberg eBook 50040) in its 122 daily
portions, which are read through three times a year, from January 1, May 2 and September 1.
"""

import datetime
import json
import re
from calendar import isleap
from functools import lru_cache
from pathlib import Path

DATA = Path(__file__).resolve().parent / "data"
GOSPEL = re.compile(r"(Matthew|Mark|Luke|John) (\d.*)")
SPAN = re.compile(r"(?:(\d+):)?(\d+)[a-z]?(?:-(?:(\d+):)?(\d+)[a-z]?)?")
END_OF_CHAPTER = 999
# The portion for February 24 in leap years; in other years it is read with the one before it.
LEAP_YEAR_PORTION = 54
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
