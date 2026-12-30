"""The Daily Office Lectionary of the 1979 Book of Common Prayer (pp. 934-1001).

An optional alternative to the BCP 2019 lectionary. With the
``alternative_lectionaries`` setting on, ``morning_evening_prayer_lectionary``
chooses it for Morning and Evening Prayer, with its psalms and two of the
day's readings or all three; ``midday_prayer_lectionary`` chooses the
supplementary Midday readings below.

The table follows the church year (weeks of the seasons and the Propers after
Pentecost) rather than the calendar date, in two years: Year One begins on the
First Sunday of Advent before an odd-numbered year. It gives three readings a
day. Following its rubric (p. 934), when both Offices are said the Gospel is
read in the evening in Year One and in the morning in Year Two, and the Old
Testament reading of the other year is the first reading at Evening Prayer.

The table in office/data/lectionary_1979.json is the 1979 Prayer Book's own,
which is in the public domain. Its JSON transcription is Reuben L. Lillie's
(github.com/reubenlillie/daily-office, MIT License, (c) 2018 Reuben L. Lillie)
as corrected in github.com/Vittv/bcp (MIT License, (c) 2026 Vittv). It was
checked again against the printed table as transcribed at bcponline.org and
Forward Movement's table, and these were corrected where both agree against it:
Year One, 4 Advent Thursday (Luke 1:39-48a(48b-56)), 7 Epiphany Wednesday
(Ruth 2:1-13), 8 Epiphany Saturday (Deut 5:22-33), Proper 20 Tuesday (Matt
5:27-37), Proper 25 Saturday (Matt 13:31-35); Year Two, 4 Epiphany Monday (Gen
19:1-17(18-23)24-29, Heb 11:1-12), 7 Epiphany Sunday (2 Cor 5:11-21), Proper 14
Saturday (John 5:1-18); Psalm 68:1-20(21-23)24-36 and 119:145-176 in both years.
Thanksgiving Day comes from Lillie's table.

Every reading and psalm was then compared with the Episcopal Church's own text
of the book (episcopalchurch.org) and page images of it, which corrected Year
One, January 2 (John 6:35-42, 48-51), 7 Epiphany Saturday (Matt 6:1-6), 8
Epiphany Wednesday (Deut 4:25-31), Proper 9 Wednesday (Luke 24:12-35), Proper 24
Saturday (Philemon 1-25); Year Two, January 9 (Col 1:24-2:7); and added
Independence Day (p. 998) and the Eves of Apostles and Evangelists (p. 1001). Where that text itself is misprinted, the page images
were followed: Year One, 1 Advent Sunday (Matt 25:1-13), Proper 20 Sunday (Acts
9:10-31).

The book numbers verses as the RSV does (p. 14). Only its readings from Sirach 34
to 36 have other numbers in the ESV, the NRSV and the NAB, and are given here by
those: Year Two, Proper 25 Friday (Sir 34:1-8, 21-27; printed 34:1-8, 18-22) and
Saturday (Sir 35:1-22; printed 35:1-17), Proper 26 Sunday (Sir 36:1-22; printed
36:1-17).
"""

import datetime
import json
import re
from dataclasses import dataclass, field
from functools import lru_cache
from pathlib import Path

from churchcal.utils import advent, easter
from office import reading_sources

DATA_FILE = Path(__file__).parent / "data" / "lectionary_1979.json"
# The supplementary Midday readings: what the table above leaves unread.
MIDDAY_FILE = Path(__file__).parent / "data" / "midday_1979.json"

# The lectionary settings (see office/migrations/0040_lectionary_1979.py, 0044_one_office_lectionary.py).
OFFICE_SETTINGS = {
    "mp": "morning_evening_prayer_lectionary",
    "midday": "midday_prayer_lectionary",
    "ep": "morning_evening_prayer_lectionary",
}
TWO_READINGS = "1979-2"
THREE_READINGS = "1979-3"
OFFICE_CHOICES = (TWO_READINGS, THREE_READINGS)
MIDDAY_SUPPLEMENT = "1979-supplement"


def chosen(settings, office):
    """The lectionary chosen for "mp", "ep" or "midday": "2019" unless Alternative Lectionaries is on."""
    if settings.get("alternative_lectionaries") != "on":
        return "2019"
    return settings.get(OFFICE_SETTINGS[office]) or "2019"


def uses(settings, office):
    """True if Morning ("mp") or Evening ("ep") Prayer follows this lectionary, in its psalms and its readings."""
    return chosen(settings, office) in OFFICE_CHOICES


NAME = "1979 Daily Office Lectionary"
DAY_NAMES = ("Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday")
CHRISTMAS = "Christmas Day and Following"
EPIPHANY = "The Epiphany and Following"
CHRISTMAS_EVE = ("Week of 4 Advent", "Dec 24")

BOOKS = {
    "Gen": "Genesis",
    "Exod": "Exodus",
    "Lev": "Leviticus",
    "Num": "Numbers",
    "Deut": "Deuteronomy",
    "Josh": "Joshua",
    "Judg": "Judges",
    "Ruth": "Ruth",
    "1 Sam": "I Samuel",
    "2 Sam": "II Samuel",
    "1 Kgs": "I Kings",
    "1 Kings": "I Kings",
    "2 Kgs": "II Kings",
    "1 Chr": "I Chronicles",
    "2 Chr": "II Chronicles",
    "Ezra": "Ezra",
    "Neh": "Nehemiah",
    "Esth": "Esther",
    "Job": "Job",
    "Prov": "Proverbs",
    "Eccles": "Ecclesiastes",
    "Song": "Song of Songs",
    "Isa": "Isaiah",
    "Jer": "Jeremiah",
    "Lam": "Lamentations",
    "Ezek": "Ezekiel",
    "Dan": "Daniel",
    "Hos": "Hosea",
    "Joel": "Joel",
    "Amos": "Amos",
    "Obad": "Obadiah",
    "Jonah": "Jonah",
    "Mic": "Micah",
    "Nah": "Nahum",
    "Hab": "Habakkuk",
    "Zeph": "Zephaniah",
    "Hag": "Haggai",
    "Zech": "Zechariah",
    "Mal": "Malachi",
    "Jdt": "Judith",
    "Wis": "Wisdom",
    "Sir": "Sirach",
    "Bar": "Baruch",
    "Baruch": "Baruch",
    "1 Macc": "I Maccabees",
    "2 Macc": "II Maccabees",
    "2 Esd": "II Esdras",
    "Matt": "Matthew",
    "Mark": "Mark",
    "Luke": "Luke",
    "John": "John",
    "Acts": "Acts",
    "Rom": "Romans",
    "1 Cor": "I Corinthians",
    "2 Cor": "II Corinthians",
    "Gal": "Galatians",
    "Eph": "Ephesians",
    "Phil": "Philippians",
    "Col": "Colossians",
    "1 Thess": "I Thessalonians",
    "2 Thess": "II Thessalonians",
    "1 Tim": "I Timothy",
    "2 Tim": "II Timothy",
    "Titus": "Titus",
    "Phlm": "Philemon",
    "Heb": "Hebrews",
    "Jas": "James",
    "James": "James",
    "1 Pet": "I Peter",
    "2 Pet": "II Peter",
    "1 John": "I John",
    "2 John": "II John",
    "3 John": "III John",
    "Jude": "Jude",
    "Rev": "Revelation",
}
ONE_CHAPTER_BOOKS = {"Obadiah", "Philemon", "II John", "III John", "Jude"}
APOCRYPHA = {
    "Tobit",
    "Judith",
    "Additions to Esther",
    "Wisdom",
    "Sirach",
    "Baruch",
    "Letter of Jeremiah",
    "Prayer of Azariah",
    "Susanna",
    "Bel and the Dragon",
    "I Maccabees",
    "II Maccabees",
    "I Esdras",
    "II Esdras",
    "Prayer of Manasseh",
}
NEW_TESTAMENT = {
    "Matthew",
    "Mark",
    "Luke",
    "John",
    "Acts",
    "Romans",
    "I Corinthians",
    "II Corinthians",
    "Galatians",
    "Ephesians",
    "Philippians",
    "Colossians",
    "I Thessalonians",
    "II Thessalonians",
    "I Timothy",
    "II Timothy",
    "Titus",
    "Philemon",
    "Hebrews",
    "James",
    "I Peter",
    "II Peter",
    "I John",
    "II John",
    "III John",
    "Jude",
    "Revelation",
}


@lru_cache(maxsize=1)
def data():
    return json.loads(DATA_FILE.read_text(encoding="utf-8"))


# Citations ---------------------------------------------------------------


def _pieces(body, one_chapter):
    """Split the part of a citation after the book into ranges.

    Each range is ((chapter, verse), (chapter, verse), optional). Verses in
    parentheses are optional (BCP 1979, p. 934). A verse of None means the
    whole chapter.
    """
    body = re.sub(r"(\d)[ab]\b", r"\1", body.replace("\u2013", "-").replace("\u2014", "-").replace("--", "-"))
    tokens = re.findall(r"\d+|[:\-,;()]", body)
    pieces, pos, depth, chapter = [], 0, 0, 1 if one_chapter else None

    def peek(offset=0):
        return tokens[pos + offset] if pos + offset < len(tokens) else None

    while pos < len(tokens):
        token = tokens[pos]
        if token == "(":
            depth += 1
        elif token == ")":
            depth -= 1
        if not token.isdigit():
            pos += 1
            continue
        number = int(token)
        pos += 1
        if peek() == ":":
            if peek(1) == "(":
                chapter = number
                pos += 1
                continue
            chapter, verse = number, int(peek(1))
            pos += 2
        elif chapter is None:
            chapter, verse = number, None
        else:
            verse = number
        start = (chapter, verse)
        end = start
        if peek() == "-" and peek(1) and peek(1).isdigit():
            second = int(peek(1))
            pos += 2
            if peek() == ":":
                end = (second, int(peek(1)))
                chapter = second
                pos += 2
            elif verse is None:
                end = (second, None)
                chapter = second
            else:
                end = (chapter, second)
        pieces.append((start, end, depth > 0))
    if depth != 0 or not pieces:
        raise ValueError(f"Cannot read citation {body!r}")
    return pieces


def _merge(pieces):
    merged = []
    for start, end in pieces:
        if merged:
            last_start, last_end = merged[-1]
            if (
                last_end[1] is not None
                and start[1] is not None
                and start[0] == last_end[0]
                and start[1] <= last_end[1] + 1
            ):
                merged[-1] = (last_start, max(last_end, end))
                continue
        merged.append((start, end))
    return merged


def _format(book, ranges):
    one_chapter = book in ONE_CHAPTER_BOOKS
    parts, chapter = [], None
    for start, end in ranges:
        if start[1] is None:
            text = str(start[0]) if end == start else f"{start[0]}-{end[0]}"
        elif one_chapter:
            text = str(start[1]) if end == start else f"{start[1]}-{end[1]}"
        else:
            text = f"{start[1]}" if start[0] == chapter and parts else f"{start[0]}:{start[1]}"
            if end != start:
                text += f"-{end[1]}" if end[0] == start[0] else f"-{end[0]}:{end[1]}"
        chapter = end[0]
        parts.append(text)
    return f"{book} {', '.join(parts)}"


def split_book(citation):
    match = re.match(r"\s*(\d\s)?([A-Za-z]+)\s*(.*)$", citation.strip())
    if not match:
        raise ValueError(f"Cannot read citation {citation!r}")
    abbreviation = (match[1] or "") + match[2]
    if abbreviation not in BOOKS:
        raise ValueError(f"Unknown book in {citation!r}")
    return BOOKS[abbreviation], match[3]


def passage(citation, abbreviated=False):
    """The 1979 citation as a passage in this app's style ("I Kings 3:1-15").

    Optional verses are read unless ``abbreviated``. Half verses (12a, 15b)
    are read whole.
    """
    book, body = split_book(citation)
    pieces = _pieces(body, book in ONE_CHAPTER_BOOKS)
    kept = [(start, end) for start, end, optional in pieces if not (abbreviated and optional)]
    return _format(book, _merge(kept or [(start, end) for start, end, _ in pieces]))


def testament(passage_text):
    book = re.match(r"((?:I{1,3} )?[A-Za-z ]+?)\s+\d", passage_text)[1]
    if book in APOCRYPHA:
        return "DC"
    return "NT" if book in NEW_TESTAMENT else "OT"


# The table cites the 1979 Psalter. The app's (BCP 2019) divides the verses of these psalms otherwise: the same words
# in its numbers.
PSALTER_2019 = {
    "18:21-50": "18:21-52",
    "21:1-14": "21:1-13",
    "37:1-18": "37:1-17",
    "37:19-42": "37:18-41",
    "40:1-19": "40:1-21",
    "51:1-20": "51:1-19",
    "63:1-11": "63:1-12",
    "69:1-23": "69:1-22",
    "69:1-38": "69:1-37",
    "78:1-39": "78:1-40",
    "78:40-72": "78:41-73",
    "89:19-52": "89:19-51",
    "105:23-45": "105:23-44",
    "106:19-48": "106:19-46",
    "139:1-23": "139:1-24",
}

# The app's traditional psalter begins Psalm 89 otherwise, as the 1662 and 1928 Prayer Books do.
PSALTER_TRADITIONAL = {
    **PSALTER_2019,
    "89:1-18": "89:1-19",
    "89:1-29": "89:1-30",
    "89:19-52": "89:20-51",
}


def psalms(citations, translation="contemporary"):
    """The day's psalms in the style and the verse numbers of the app's psalter tables ("21:1-13,110").

    Bracketed psalms are optional and left out unless nothing else is
    appointed; optional verses in parentheses are kept.
    """
    numbering = PSALTER_TRADITIONAL if translation == "traditional" else PSALTER_2019
    required = [c for c in citations if not c.strip().startswith("[")] or citations
    result = []
    for citation in required:
        citation = citation.strip().strip("[]").replace("\u2013", "-")
        if ":" not in citation:
            result.append(citation)
            continue
        number, verses = citation.split(":", 1)
        numbers = [int(n) for n in re.findall(r"\d+", verses)]
        portion = f"{number}:{min(numbers)}-{max(numbers)}"
        result.append(numbering.get(portion, portion))
    return ",".join(result)


# The church year ---------------------------------------------------------


@lru_cache(maxsize=4096)
def year_number(date):
    """1 or 2: Year One begins at Advent before an odd-numbered year."""
    church_year = date.year + 1 if date >= advent(date.year) else date.year
    return 1 if church_year % 2 else 2


def _proper(sunday):
    """Proper N is the week of the Sunday closest to May 11 + 7(N-1)."""
    anchor = datetime.date(sunday.year, 5, 11)
    return max(1, min(29, round((sunday - anchor).days / 7) + 1))


@lru_cache(maxsize=4096)
def temporal_keys(date):
    """(morning key, evening key): each (week, day) in the year tables.

    The evening key differs on the eves the table gives their own evening
    readings (Eve of 1 Epiphany, Eve of Trinity Sunday, and Christmas Eve on
    the Fourth Sunday of Advent); otherwise None.
    """
    day = DAY_NAMES[date.weekday()]
    first_advent = advent(date.year)
    if date >= first_advent and (date.month, date.day) < (12, 24):
        week = (date - first_advent).days // 7 + 1
        return (f"Week of {week} Advent", day), None
    if (date.month, date.day) == (12, 24):
        if day == "Sunday":
            return ("Week of 4 Advent", day), CHRISTMAS_EVE
        return CHRISTMAS_EVE, None
    if date.month == 12 and date.day >= 25 or (date.month, date.day) <= (1, 5):
        dated = (CHRISTMAS, date.strftime("%b ") + str(date.day))
        if date.weekday() == 6 and (date.month, date.day) not in ((12, 25), (1, 1)):
            title = "The First Sunday after Christmas" if date.month == 12 else "The Second Sunday after Christmas"
            evening = dated if (date.month, date.day) in ((12, 31), (1, 5)) else None
            return (CHRISTMAS, "Sunday", title), evening
        return dated, None

    year_easter = easter(date.year)
    ash_wednesday = year_easter - datetime.timedelta(days=46)
    pentecost = year_easter + datetime.timedelta(days=49)
    trinity = pentecost + datetime.timedelta(days=7)
    sunday = date - datetime.timedelta(days=(date.weekday() + 1) % 7)
    first_epiphany = datetime.date(date.year, 1, 7) + datetime.timedelta(
        days=(6 - datetime.date(date.year, 1, 7).weekday()) % 7
    )

    if date < first_epiphany:
        dated = (EPIPHANY, date.strftime("%b ") + str(date.day))
        if date == first_epiphany - datetime.timedelta(days=1) and date.day != 6:
            return dated, (EPIPHANY, "Saturday")
        return dated, None
    if date < ash_wednesday:
        if sunday == ash_wednesday - datetime.timedelta(days=3):
            return ("Week of Last Epiphany", day), None
        return (f"Week of {(sunday - first_epiphany).days // 7 + 1} Epiphany", day), None
    if date < ash_wednesday + datetime.timedelta(days=4):
        return ("Ash Wednesday and Following", day), None
    if date < year_easter - datetime.timedelta(days=7):
        return (f"Week of {((sunday - ash_wednesday).days + 3) // 7} Lent", day), None
    if date < year_easter:
        return ("Holy Week", day), None
    if date < year_easter + datetime.timedelta(days=7):
        return ("Easter Week", day), None
    if date < pentecost:
        return (f"Week of {(sunday - year_easter).days // 7 + 1} Easter", day), None
    if date == pentecost:
        return ("Pentecost", "Sunday"), None
    if date == trinity:
        return (None, "Sunday"), None
    proper = (f"Proper {_proper(sunday)}", day)
    if date == trinity - datetime.timedelta(days=1):
        return proper, (None, "Saturday")
    return proper, None


def _table(number):
    return data()["year_one" if number == 1 else "year_two"]


def find(number, key):
    week, day = key[0], key[1]
    title = key[2] if len(key) > 2 else None
    for entry in _table(number):
        if entry.get("week") == week and entry.get("day") == day and (not title or entry.get("title") == title):
            return entry
    raise KeyError(f"No 1979 lectionary entry for {key} in Year {number}")


def holy_day(month=None, day=None, title=None):
    """The holy-day entry for a feast's date (not its eve), or by title."""
    for entry in data()["holy_days"]:
        if title and entry["title"] == title:
            return entry
        if month and entry.get("day") == datetime.date(2000, month, day).strftime("%b ") + str(day):
            if not entry["title"].startswith("Eve of"):
                return entry
    return None


def feast(commemoration):
    """The feast that ``appointed`` takes for a commemoration of the app's calendar, or None."""
    if commemoration is None:
        return None
    if "Thanksgiving Day" in commemoration.name:
        return "thanksgiving"
    month, day = getattr(commemoration, "month", None), getattr(commemoration, "day", None)
    if month and day and holy_day(month, day):
        return (month, day)
    return None


def eve_of(month, day):
    """The evening-only entry for the eve of the feast on month/day, if any: its own, or that of every apostle."""
    eve = datetime.date(2000, month, day) - datetime.timedelta(days=1)
    key = eve.strftime("%b ") + str(eve.day)
    for entry in data()["holy_days"]:
        if entry.get("day") == key and entry["title"].startswith("Eve of"):
            return entry
    feast_entry = holy_day(month, day)
    if not feast_entry or not re.search("Apostle|Evangelist", feast_entry["title"]):
        return None
    entry = holy_day(title="Eves of Apostles and Evangelists")
    lessons = entry["lessons"]["evening"]
    if (month, day) == (12, 21):
        # "Except on the Eve of St. Thomas", whose feast has nearly the same lesson from Isaiah 43.
        lessons = dict(lessons, first=lessons["altFirst"])
    return dict(entry, title=f"Eve of {feast_entry['title']}", lessons={"evening": lessons})


# An office's appointed psalms and lessons ---------------------------------


@dataclass
class Lesson:
    citation: str
    source: str = field(default="", compare=False)  # see reading_sources.py

    def passage(self, abbreviated=False):
        return passage(self.citation, abbreviated)


@dataclass
class Appointed:
    title: str = ""
    psalms: list = field(default_factory=list)
    lessons: list = field(default_factory=list)
    occasion: str = ""  # "feast" or "eve" when read for the calendar's feast, or the eve of this evening's
    source: str = ""  # of the psalms; each lesson has its own


def _split(lessons):
    """(morning, evening) lesson dicts, or (None, None) for a three-reading day."""
    if "morning" in lessons or "evening" in lessons:
        return lessons.get("morning"), lessons.get("evening")
    return None, None


def _three_readings(number, entry, other, office, once=False):
    lessons = entry["lessons"]
    gospel = lessons.get("gospel") or lessons.get("third")
    if office == "ep":
        # Good Friday marks one Gospel for the morning and another for the evening.
        gospel = lessons.get("eveningGospel") or gospel
    if once:
        # The Office said once a day may have all three readings (p. 934).
        return [c for c in (lessons.get("first"), lessons.get("second"), gospel) if c]
    if lessons.get("third"):
        # Holy Saturday marks its second reading for the morning and its third for the evening, in both years.
        number = 1
    if office == "mp":
        second = lessons.get("second") if number == 1 or not gospel else gospel
        return [c for c in (lessons.get("first"), second) if c]
    other_first = None
    if other:
        morning, _ = _split(other["lessons"])
        other_first = (morning or other["lessons"]).get("first")
    last = gospel if number == 1 or not lessons.get("second") else lessons.get("second")
    return [c for c in (other_first, last) if c]


def _source(number, entry, occasion=""):
    """Where the lessons of an entry come from: "1979 Daily Office Lectionary, Year One: December 29"."""
    table = "Holy Days" if occasion else "Year One" if number == 1 else "Year Two"
    day = entry.get("title") or reading_sources.row_name(entry.get("week"), entry["day"])
    return reading_sources.with_day(f"{NAME}, {table}", day)


def _from_entry(number, entry, other, office, once=False, occasion=""):
    when = "morning" if office == "mp" else "evening"
    morning, evening = _split(entry["lessons"])
    explicit = morning if office == "mp" else evening
    borrows = False
    if not morning and not evening and "morning" not in entry["psalms"]:
        # An evening-only eve (Eve of 1 Epiphany) gives just its two lessons.
        explicit = entry["lessons"]
    if explicit and office == "mp" and explicit.get("second") and explicit.get("gospel"):
        # An eve's morning keeps the day's three readings.
        citations = _three_readings(number, dict(entry, lessons=explicit), other, office, once)
    elif explicit:
        citations = [explicit[k] for k in ("first", "second", "gospel") if explicit.get(k)]
    elif morning or evening:
        # Only the other Office has its own readings here (an eve's morning
        # carries the day's three readings in "morning").
        source = dict(entry, lessons=morning or evening)
        citations = _three_readings(number, source, other, office, once)
        borrows = True
    else:
        citations = _three_readings(number, entry, other, office, once)
        borrows = True
    source = _source(number, entry, occasion)
    lessons = [Lesson(citation, source) for citation in citations]
    if borrows and other and office == "ep" and not once:
        # The first lesson at Evening Prayer is the other year's (see _three_readings).
        other_source = _source(2 if number == 1 else 1, other)
        lessons[0].source = f"{other_source} (at Evening Prayer the first lesson is the other year’s)"
    return Appointed(entry.get("title") or "", entry["psalms"].get(when, []), lessons, occasion, source)


def appointed(date, office, feast=None, evening_feast=None, once=False):
    """The psalms and lessons for Morning ("mp") or Evening ("ep") Prayer.

    ``feast`` is (month, day) of the holy day kept today, or "thanksgiving";
    ``evening_feast`` is the feast whose eve is kept this evening. Both come
    from the app's calendar, which decides precedence and transfers.
    With ``once`` (the Office said once a day), each Office has all three of
    the day's readings, except where the table appoints each Office its own.
    """
    number = year_number(date)
    other_number = 2 if number == 1 else 1

    if office == "ep" and evening_feast and evening_feast != feast and evening_feast != "thanksgiving":
        eve = eve_of(*evening_feast)
        if eve:
            return _from_entry(number, eve, None, office, once, occasion="eve")

    if feast:
        entry = holy_day(title="Thanksgiving Day") if feast == "thanksgiving" else holy_day(*feast)
        if entry:
            return _from_entry(number, entry, None, office, once, occasion="feast")

    morning_key, evening_key = temporal_keys(date)
    if office == "ep" and evening_key:
        entry = find(number, evening_key)
        if entry["lessons"].get("evening") or "morning" not in entry["lessons"]:
            return _from_entry(number, entry, None, office, once)
    try:
        entry = find(number, morning_key)
    except KeyError:
        # Dec 26-28 have no seasonal readings: the saints' days are kept.
        entry = holy_day(date.month, date.day)
        if not entry:
            raise
        return _from_entry(number, entry, None, office, once)
    if DAY_NAMES[date.weekday()] == "Saturday" and "saturday" in entry["psalms"]:
        # "If today is Saturday, use Psalm 136 at Evening Prayer" (pp. 940-941).
        entry = dict(entry, psalms=dict(entry["psalms"], evening=entry["psalms"]["saturday"]))
    try:
        other = find(other_number, morning_key)
    except KeyError:
        other = None
    return _from_entry(number, entry, other, office, once)


def all_citations():
    """Every lesson citation in the table, for importing Scripture text."""
    tables = data()
    for entry in tables["year_one"] + tables["year_two"] + tables["holy_days"]:
        lessons = entry["lessons"]
        for part in (lessons.get("morning"), lessons.get("evening"), lessons):
            if not part:
                continue
            for key, value in part.items():
                if isinstance(value, str):
                    yield value


def all_passages():
    seen = set()
    for citation in all_citations():
        for abbreviated in (False, True):
            text = passage(citation, abbreviated)
            if text not in seen:
                seen.add(text)
                yield text


# The supplementary Midday readings -----------------------------------------
#
# "Midday supplement to the 1979 Daily Office Lectionary", chosen with the
# midday_prayer_lectionary setting. Read at Midday Prayer beside the 1979
# lectionary at Morning and Evening Prayer, these complete the Bible and
# the Apocrypha of Article VI over any two years in a row: every verse that the
# app never reads from the table, or reads only on days that some years skip.
# (The Psalms are left to the psalter. A holy day's own lessons are not counted
# on; the lessons it displaces are made up on days without a supplementary
# reading, see made_up.)
#
# They are appointed Monday to Saturday, and on December 24 and 25 and January 1
# and 6, keyed like the table, so they move with Easter as it does. Where the
# table skips part of a book, Midday reads it as soon after the table leaves off
# as the length of the days allows; the books the table never reads fill the
# quieter weeks. Readings begin and end where the ESV begins a chapter, section or
# paragraph, even if that repeats a few verses of the table's own lessons (in
# three places the paragraph begins within the last verse). Epiphany 4-8 share
# their readings with Propers 1-5: every year keeps the week of Epiphany n, of
# Proper n - 3, or both. Other days have none; unless there are lessons to make
# up, the usual Midday reading is read.


@lru_cache(maxsize=1)
def _midday_table():
    data = json.loads(MIDDAY_FILE.read_text(encoding="utf-8"))
    return {
        (number, entry["week"], entry["day"]): tuple(entry["passages"])
        for number, key in ((1, "year_one"), (2, "year_two"))
        for entry in data[key]
    }


def midday(date):
    """The supplementary Midday passages for ``date`` ("I Chronicles 1:1-27"), or []."""
    key, evening_key = temporal_keys(date)
    if evening_key == CHRISTMAS_EVE:
        key = evening_key
    return list(_midday_table().get((year_number(date), key[0], key[1]), ()))


# Days from Easter of the Sundays that are principal feasts: Easter Day, Pentecost and Trinity Sunday.
PRINCIPAL_SUNDAYS = (0, 49, 56)
MADE_UP_AT_ONCE = 3


@lru_cache(maxsize=4096)
def displaced(date, feast, evening_feast, once=False):
    """The day's own lessons that neither Office reads, because of a holy day or its eve.

    Of the day's three readings, the Old Testament lesson counts by its own
    year. The other year's, read at Evening Prayer, has its turn in that year.
    """
    if not feast and not evening_feast:
        return ()
    if (date.month, date.day) in ((12, 26), (12, 27), (12, 28)):
        return ()  # which have no lessons but the saints' days'

    def citations(once, **feasts):
        return [
            lesson.citation
            for office in ("mp", "ep")
            for lesson in appointed(date, office, once=once, **feasts).lessons
        ]

    own, usual = citations(once=True), citations(once)
    read = citations(once, feast=feast, evening_feast=evening_feast)
    lost = (citation for citation in dict.fromkeys(own) if citation in usual and citation not in read)
    return tuple(Lesson(citation) for citation in lost)


def made_up_note(date, feast, evening_feast):
    """The rubric over the made-up lessons of ``date``: their day, and the holy day or eve that displaced them."""

    def named(entry):
        return re.sub("^Eve ", "the Eve ", entry["title"].replace("The ", "the "))

    kept = None
    if feast:
        kept = holy_day(title="Thanksgiving Day") if feast == "thanksgiving" else holy_day(*feast)
    eve = None
    if evening_feast and evening_feast not in (feast, "thanksgiving"):
        eve = eve_of(*evening_feast)
    note = f"Made up from {date:%A, %B} {date.day}, when the lessons read "
    if kept and eve:
        return f"{note}were those of {named(kept)} and, at Evening Prayer, of {named(eve)}."
    if eve:
        return f"{note}at Evening Prayer were those of {named(eve)}."
    return f"{note}were those of {named(kept)}."


def made_up(date, feasts, once=False):
    """The displaced lessons to read at Midday Prayer on ``date``, as [(their day, [Lesson, ...]), ...].

    They are read in order, up to three at once (as many as a day has), on the
    first days after their own that have no supplementary reading, and are
    neither holy days nor principal feasts: most often the next Sunday.
    ``feasts`` maps a date to the (feast, evening_feast) of ``appointed``; it
    must hold the church year of ``date`` and the one before, whose last
    lessons may still be waiting at Advent.
    """

    def is_free(day):
        return (
            not midday(day)
            and not feasts.get(day, (None,))[0]
            and (day - easter(day.year)).days not in PRINCIPAL_SUNDAYS
        )

    if not is_free(date):
        return []
    this_advent = advent(date.year) if date >= advent(date.year) else advent(date.year - 1)
    day, waiting = advent(this_advent.year - 1), []
    while day < date:
        if waiting and is_free(day):
            waiting = waiting[MADE_UP_AT_ONCE:]
        waiting += [(day, lesson) for lesson in displaced(day, *feasts.get(day, (None, None)), once=once)]
        day += datetime.timedelta(days=1)
    days = {}
    for day, lesson in waiting[:MADE_UP_AT_ONCE]:
        days.setdefault(day, []).append(lesson)
    return list(days.items())


def all_midday_passages():
    seen = set()
    for passages in _midday_table().values():
        for text in passages:
            if text not in seen:
                seen.add(text)
                yield text
