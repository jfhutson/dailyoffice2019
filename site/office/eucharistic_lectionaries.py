"""The Holy Eucharist's readings from the 1979 and the 1928 Books of Common Prayer.

The Readings page's Holy Eucharist tab follows the lectionary chosen for
Morning and Evening Prayer (see ``lectionary_1979.chosen``):

* 1979: that book's own three-year table (pp. 889-931), not the Revised Common
  Lectionary that the Episcopal Church has printed in its place since 2007.
* 1928 and 1945: the Epistles and Gospels of the 1928 book (pp. 90-269). The
  1945 revision changed only the lessons of the Offices.
* REC 2005: the Epistles and Gospels of that book, which are the same.

The BCP 2019 calendar decides which feast is kept and when, transfers
included. These lectionaries only supply its readings: a Sunday or a season's
day has them by its place in the year, a holy day by its own date. Weekdays
repeat the Sunday or the feast before them, as all these books direct.

What a book lacks:

* The 1979 book gives commons, not readings of their own, to the lesser
  commemorations. This calendar's renewers, reformers and ecumenists have "Of a
  Saint", its nearest. Memorial Day and Remembrance Day have the readings "For
  the Departed", as the Faithful Departed do, and Canada Day "For the Nation".
* The 1928 book has "A Saint's Day" for every saint without an Epistle and
  Gospel, holy days among them, and its burial readings for the departed. It has
  nothing for Holy Cross Day or Canada Day: the Sunday's are listed.

eucharist_1979.json was compared line by line with four copies of the table:
bcponline.org, Satucket's, bombaxo.com's and the full text of the book. Where
they differ, the book's reading, or the one that its own other years confirm,
was taken: Christmas Day I, Psalm 96:1-4, 11-12 and Isaiah 9:2-4, 6-7; Easter
Monday, Acts 2:14, 22b-32; Tuesday in Holy Week, John 12:37-38, 42-50; 5 Epiphany
A, Habakkuk 3:1-6, 17-19; Proper 15 B, Psalm 34:9-14; Proper 23 B, Psalm 90:1-8,
12; Pentecost, Joel 2:28-32; 7 Easter C, Acts 16:16-34, Revelation 22:12-14,
16-17, 20 and John 17:20-26. The Easter Vigil's are from pp. 288-291.

eucharist_1928.json has the citations of the REC book, which prints where each
passage ends. They agree with every heading of the 1928 book, and their ends
with the passages that it prints.
"""

import datetime
import json
import re
from dataclasses import dataclass
from functools import lru_cache
from pathlib import Path

from churchcal.utils import advent, easter
from office import reading_sources, historic_lectionaries, lectionary_1979

DATA = Path(__file__).parent / "data"
TABLES = {
    "1979-2": "1979",
    "1979-3": "1979",
    "1928": "1928",
    "1945": "1928",
    "rec-2005": "1928",
}
NAMES = {
    "1979-2": "1979 Eucharistic Lectionary",
    "1979-3": "1979 Eucharistic Lectionary",
    "1928": "1928 Prayer Book Epistles and Gospels",
    "1945": "1928 Prayer Book Epistles and Gospels",
    "rec-2005": "Reformed Episcopal Church Epistles and Gospels",
}

# The 1979 commons of this calendar's saints.
COMMONS = {
    "MARTYR": "Martyr",
    "MISSIONARY": "Missionary",
    "PASTOR": "Pastor",
    "TEACHER": "Theologian and Teacher",
    "MONASTIC": "Monastic",
}
CANTICLES = {
    "Canticle 2": "Song of the Three Young Men 29-34",
    "Canticle 3": "Luke 1:46-55",
    "Canticle 8": "Exodus 15:1-6, 11-13, 17-18",
    "Canticle 9": "Isaiah 12:2-6",
    # The same songs in contemporary words
    "Canticle 13": "Song of the Three Young Men 29-34",
    "Canticle 15": "Luke 1:46-55",
}
GOSPELS = {"Matthew", "Mark", "Luke", "John"}
NOT_EPISTLES = GOSPELS | {"Acts", "Revelation"}

# The 1979 table cites its own Psalter. These portions have other verse numbers in the app's (BCP 2019).
PSALTER_2019 = {
    "16:5-11": "16:6-12",
    "16:8-11": "16:9-12",
    "22:1-21": "22:1-22",
    "22:22-30": "22:23-31",
    "27:1-7": "27:1-6",
    "27:1-9": "27:1-8",
    "27:10-18": "27:9-17",
    "27:5-11": "27:4-10",
    "30:1-6,12-13": "30:1-5,12-13",
    "31:1-5": "31:1-6",
    "31:1-5,19-24": "31:1-6,21-27",
    "33:1-8,18-22": "33:1-8,17-21",
    "33:12-15,18-22": "33:12-14,17-21",
    "33:12-22": "33:12-21",
    "33:18-22": "33:17-21",
    "37:1-18": "37:1-17",
    "37:3-10": "37:3-9",
    "40:1-10": "40:1-11",
    "40:1-11": "40:1-13",
    "40:1-14": "40:1-16",
    "40:5-10": "40:6-11",
    "49:1-11": "49:1-12",
    "51:1-11": "51:1-10",
    "51:1-13": "51:1-12",
    "51:1-18": "51:1-17",
    "51:11-16": "51:10-15",
    "62:6-14": "62:5-12",
    "63:1-8": "63:1-9",
    "69:1-18": "69:1-17",
    "69:1-23": "69:1-22",
    "69:7-10,16-18": "69:6-9,15-17",
    "69:7-15,22-23": "69:6-14,21-22",
    "71:1-12": "71:1-11",
    "71:1-17": "71:1-16",
    "71:1-6,15-17": "71:1-6,14-16",
    "71:16-24": "71:15-23",
    "78:1-25": "78:1-26",
    "78:1-29": "78:1-30",
    "78:14-20,23-25": "78:15-21,24-26",
    "84:1-6": "84:1-7",
    "84:1-8": "84:1-9",
    "84:7-12": "84:8-13",
    "96:1-4,11-12": "96:1-4,11-13",
    "104:1,13-15,25-32": "104:1,13-15,24-31",
    "104:25-32": "104:24-31",
    "104:25-37": "104:24-35",
    "116:1-8": "116:1-9",
    "116:10-17": "116:11-16",
    "139:1-17": "139:1-18",
    "145:8-14": "145:8-13",
    "146:4-9": "146:5-11",
    "147:1-13": "147:1-12",
    "147:13-21": "147:12-20",
}
# The app's traditional psalter divides these otherwise again.
PSALTER_TRADITIONAL = {
    **PSALTER_2019,
    "22:22-30": "22:23-32",
    "27:1-7": "27:1-5",
    "27:1-9": "27:1-7",
    "27:10-18": "27:8-16",
    "27:5-11": "27:4-9",
    "71:1-6,15-17": "71:1-5,14-16",
    "81:1-10": "81:1-11",
    "89:1-18": "89:1-19",
    "89:1-29": "89:1-30",
    "89:1-4,15-18": "89:1-4,16-19",
    "89:1-4,26-29": "89:1-4,27-30",
    "89:20-29": "89:21-30",
    "104:25-37": "104:24-36",
    "146:4-9": "146:4-10",
    "148:7-14": "148:7-13",
}


def chosen(settings):
    """The lectionary that the Eucharist's readings follow, or None for the BCP 2019's."""
    value = lectionary_1979.chosen(settings, "mp")
    return value if value in TABLES else None


@lru_cache(maxsize=None)
def data(table):
    return json.loads((DATA / f"eucharist_{table}.json").read_text(encoding="utf-8"))


# Citations ------------------------------------------------------------------


def _split(citation):
    book, body = re.match(r"((?:I{1,3} )?[A-Za-z ]+?) (\(?\d.*)$", citation).groups()
    return book, body


def passage(citation, abbreviated=False):
    """A citation of the tables ("Luke 2:1-14(15-20)") as this app's passage ("Luke 2:1-20").

    Verses in parentheses are optional: left out if ``abbreviated``. Half
    verses are read whole.
    """
    book, body = _split(citation)
    pieces = lectionary_1979._pieces(body, book in lectionary_1979.ONE_CHAPTER_BOOKS)
    kept = [(start, end) for start, end, optional in pieces if not (abbreviated and optional)]
    return lectionary_1979._format(book, lectionary_1979._merge(kept))


def _verses(portion):
    """(psalm, set of verses, or None for the whole psalm)."""
    psalm, _, body = portion.partition(":")
    if not body:
        return psalm, None
    verses = set()
    for piece in body.split(","):
        first, _, last = piece.partition("-")
        verses.update(range(int(first), int(last or first) + 1))
    return psalm, verses


def _shortens(portion, whole):
    (psalm, verses), (whole_psalm, whole_verses) = _verses(portion), _verses(whole)
    return psalm == whole_psalm and verses is not None and (whole_verses is None or verses < whole_verses)


def _psalter_portion(portion, translation):
    numbering = PSALTER_TRADITIONAL if translation == "traditional" else PSALTER_2019
    return numbering.get(portion, portion)


def _psalter_citation(portion):
    """The portion for ``get_psalms``, which reads a lone number as a whole psalm ("90:1-8,12-12")."""
    psalm, _, body = portion.partition(":")
    pieces = [piece if "-" in piece else f"{piece}-{piece}" for piece in body.split(",") if piece]
    return f"{psalm}:{','.join(pieces)}" if pieces else psalm


# Readings -------------------------------------------------------------------


@dataclass
class Reading:
    """One reading, in the shape of a ``MassReading`` (whose scriptures come from the database)."""

    name: str
    long_citation: str
    reading_type: str  # "prophecy", "psalm", "epistle" or "gospel"
    reading_number: int  # its place in the service: alternatives share it
    testament: str
    short_citation: str = ""
    service: str = ""
    long_psalms: str = None  # for get_psalms
    short_psalms: str = None
    printed: str = ""  # a psalm as the 1979 table numbers it
    long_scripture: object = None
    short_scripture: object = None
    long_text: str = None
    common_id: object = None


def _psalms(options, service, number, translation):
    vigil = "Vigil" in service
    readings = []
    for option in options:
        if option in CANTICLES:
            text = CANTICLES[option]
            if not any(reading.long_citation == text for reading in readings):
                name = "A Canticle" if vigil else "The Canticle"
                readings.append(Reading(name, text, "psalm", number, "NA", service=service))
            continue
        portion = _psalter_portion(option, translation)
        citation = f"Psalm {portion.replace(',', ', ')}"
        last = readings[-1] if readings else None
        if last and last.long_psalms and not last.short_citation and _shortens(option, last.printed):
            last.short_citation, last.short_psalms = citation, _psalter_citation(portion)
            continue
        name, text = "A Psalm" if vigil else "The Psalm", _psalter_citation(portion)
        readings.append(
            Reading(name, citation, "psalm", number, "OT", service=service, long_psalms=text, printed=option)
        )
    return readings


def _lesson_name(slot, book, vigil):
    if slot == "gospel":
        return "The Gospel"
    if slot == "epistle":
        epistle = book in lectionary_1979.NEW_TESTAMENT and book not in NOT_EPISTLES
        return "The Epistle" if epistle else "For the Epistle"
    if slot == "lesson":
        return "Vigil Lesson"
    if slot == "second" and vigil:
        return "The Epistle"
    return {"first": "The First Lesson", "second": "The Second Lesson"}[slot]


def _service(name, slots, translation):
    readings = []
    for number, (slot, options) in enumerate(slots, start=1):
        if slot == "psalm":
            readings += _psalms(options, name, number, translation)
            continue
        for option in options:
            full, short = passage(option), passage(option, abbreviated=True)
            readings.append(
                Reading(
                    _lesson_name(slot, _split(option)[0], "Vigil" in name),
                    full,
                    {"gospel": "gospel", "first": "prophecy", "lesson": "prophecy"}.get(slot, "epistle"),
                    number,
                    lectionary_1979.testament(full),
                    short_citation=short if short != full else "",
                    service=name,
                )
            )
    return readings


# The church year -------------------------------------------------------------


def year_letter(date):
    """The 1979 book's year: A begins on the Advent Sunday of a year that three divides."""
    return "ABC"[(date.year if date >= advent(date.year) else date.year - 1) % 3]


def _proper_day(date):
    """The day whose readings a weekday repeats: the last Sunday or feast that serves the days after it."""
    year_easter = easter(date.year)
    ash_wednesday = year_easter - datetime.timedelta(days=46)
    ascension = year_easter + datetime.timedelta(days=39)
    while not (
        date.weekday() == 6 or (date.month, date.day) in ((12, 25), (1, 6)) or date in (ash_wednesday, ascension)
    ):
        date -= datetime.timedelta(days=1)
    return date


def _key_1979(date, weekday=False):
    """``date``'s entry in the three-year table, or None. With ``weekday``, the one that the week after it repeats."""
    month_day = (date.month, date.day)
    fixed = {(12, 25): "Christmas", (1, 1): "Holy Name", (1, 6): "Epiphany"}
    if month_day in fixed:
        return fixed[month_day]
    sunday = date.weekday() == 6
    if date >= advent(date.year):
        if not sunday:
            return None
        after_christmas = date.month == 12 and date.day > 25
        return "1 Christmas" if after_christmas else f"{(date - advent(date.year)).days // 7 + 1} Advent"
    if date.month == 1 and date.day < 6:
        return "2 Christmas" if sunday else None
    days = (date - easter(date.year)).days
    if -7 <= days <= 6 and days not in (-7, 0):
        holy_week = {-3: "Maundy Thursday", -2: "Good Friday", -1: "Holy Saturday"}
        week = "Holy Week" if days < 0 else "Easter Week"
        return holy_week.get(days) or f"{lectionary_1979.DAY_NAMES[date.weekday()]} in {week}"
    if days in (-46, 39):
        return "Ash Wednesday" if days < 0 else "Ascension"
    if not sunday:
        return None
    if days < -49:
        return f"{date.timetuple().tm_yday // 7} Epiphany"
    if days == -49:
        return "Last Epiphany"
    if days < 0:
        return "Palm Sunday" if days == -7 else f"{(days + 49) // 7} Lent"
    if days < 49:
        return "Easter Day" if days == 0 else f"{days // 7 + 1} Easter"
    if days in (49, 56) and not weekday:
        return "Pentecost" if days == 49 else "Trinity"
    # The weekdays after Pentecost and Trinity Sunday have the Proper of their week.
    return f"Proper {lectionary_1979._proper(date)}"


def _key_1928(date):
    """``date``'s entry in the 1928 book, or None. Its Sundays are the office tables' (``historic_lectionaries.key``)."""
    month_day = (date.month, date.day)
    if month_day in ((12, 25), (1, 6)):
        return "Christmas" if date.month == 12 else "Epiphany"
    days = (date - easter(date.year)).days
    dated = {
        -46: "Ash Wednesday",
        -6: "Monday before Easter",
        -5: "Tuesday before Easter",
        -4: "Wednesday before Easter",
        -3: "Maundy Thursday",
        -2: "Good Friday",
        -1: "Easter Even",
        1: "Monday in Easter Week",
        2: "Tuesday in Easter Week",
        39: "Ascension Day",
        42: "Sunday after Ascension",
        49: "Whitsunday",
        50: "Monday in Whitsun Week",
        51: "Tuesday in Whitsun Week",
        56: "Trinity Sunday",
    }
    if days in dated:
        return dated[days]
    if 3 <= days <= 6:
        return "Easter"
    if date.weekday() != 6:
        return None
    week = historic_lectionaries.key("1928", date)[0]
    if week in ("Trinity 25", "Trinity 26"):
        return historic_lectionaries._omitted_epiphany_sunday(date, week)
    return "Before Advent" if week.startswith("Before Advent") else week


def _seasonal_1928(date):
    if (date.month, date.day) == (1, 1):
        return data("1928")["holy_days"]["1-1"] if date.weekday() == 6 else None
    return data("1928")["seasonal"].get(_key_1928(date))


# The day's services -----------------------------------------------------------


def _date(commemoration, date):
    """The day that the commemoration is kept: tomorrow, on its eve."""
    return date + datetime.timedelta(days=1) if commemoration.name.startswith("Eve of ") else date


def _occasion(commemoration, date, tables, table):
    """The entry of an Ember or Rogation Day, or of a national day, or None if it has none; False for other days."""
    rank, name = commemoration.rank.name, commemoration.name
    occasions = tables["occasions"]
    if rank in ("EMBER_DAY", "ROGATION_DAY"):
        ember = rank == "EMBER_DAY"
        if table == "1928":
            return occasions["Ember" if ember else "Rogation"]
        return occasions["Ministry" if ember else "Rogation Days"]
    if "Thanksgiving Day" in name:
        return occasions["Thanksgiving"] if table == "1928" else tables["holy_days"]["Thanksgiving"]
    if name.startswith(("Memorial Day", "Remembrance Day", "Commemoration of the Faithful Departed")):
        return occasions["Burial" if table == "1928" else "Departed"]
    if name.startswith("Canada Day"):
        return occasions.get("Nation")
    return False


def _entry(table, commemoration, date):
    tables = data(table)
    rank = commemoration.rank.name
    if "FERIA" in rank:
        source = _proper_day(date)
        if table == "1979":
            return tables["years"][year_letter(source)].get(_key_1979(source, weekday=True))
        # The Monday and Tuesday in Whitsun Week are plain weekdays in this calendar, but have an Epistle and Gospel.
        return _weekday_set(_seasonal_1928(date) or _seasonal_1928(source))

    occasion = _occasion(commemoration, date, tables, table)
    if occasion is not False:
        return occasion

    kept = _date(commemoration, date)
    if commemoration.name.endswith("All Saints' Sunday"):
        return tables["holy_days"]["11-1"]
    if getattr(commemoration, "saint_type", None):
        if table == "1928":
            return tables["occasions"]["Saint"]
        return tables["commons"][COMMONS.get(commemoration.saint_type, "Saint")]
    month, day = getattr(commemoration, "month", None), getattr(commemoration, "day", None)
    if month and day:
        if entry := tables["holy_days"].get(f"{month}-{day}"):
            return entry
        # Christmas, the Holy Name and the Epiphany are in the course of the year.
        fixed = datetime.date(kept.year, month, day)
        if table == "1979":
            return tables["years"][year_letter(kept)].get(_key_1979(fixed)) if _is_fixed(month, day) else None
        if _is_fixed(month, day):
            return _seasonal_1928(fixed)
        return None if (month, day) == (9, 14) else tables["occasions"]["Saint"]
    if table == "1979":
        return tables["years"][year_letter(kept)].get(_key_1979(kept))
    entry = _seasonal_1928(kept)
    return entry if kept.weekday() == 6 else _weekday_set(entry)


def common(lectionary, commemoration, date, reading):
    """The common that a saint's ``reading`` is from (("a Martyr", "III"), a kind and its set), or None."""
    saint_type = getattr(commemoration, "saint_type", None)
    if not saint_type:
        return None
    if not lectionary:
        kind = reading_sources.COMMONS_2019.get(saint_type) if getattr(reading, "common_id", None) else None
        return (kind, "") if kind else None
    table = TABLES[lectionary]
    if table != "1979" or _occasion(commemoration, date, data(table), table) is not False:
        return None
    return f"a {COMMONS.get(saint_type, 'Saint')}", reading.service


def source(lectionary, commemoration, date, reading, mass_year, name=""):
    """Where a commemoration's ``reading`` comes from (see reading_sources.py), with its ``name``, if it is given."""
    of = common(lectionary, commemoration, date, reading)
    return reading_sources.eucharist(
        NAMES[lectionary] if lectionary else reading_sources.EUCHARIST_2019,
        commemoration.rank.name,
        mass_year,
        reading_sources.common(*of, name) if of else name,
    )


def _weekday_set(entry):
    """A 1928 entry without its set "at the First Communion", which is for the feast itself."""
    return entry and {"": entry[""]}


def _is_fixed(month, day):
    return (month, day) in ((12, 25), (1, 1), (1, 6))


def _evening_only(commemoration, services):
    """Of the feast's services, those that its eve keeps, as with the BCP 2019's."""
    if not commemoration.name.startswith("Eve of "):
        return services
    vigils = {name: slots for name, slots in services.items() if "Vigil" in name}
    if vigils:
        return vigils
    if "Christmas" in commemoration.name and "I" in services and "III" in services:
        return {"I": services["I"]}
    if set(services) == {"", "At the First Communion"}:
        return {"": services["At the First Communion"]}
    return services


def readings(lectionary, commemoration, date, translation="contemporary"):
    """The commemoration's readings on ``date`` in ``lectionary``: a list, by service, or [] if it has none."""
    entry = _entry(TABLES[lectionary], commemoration, date)
    result = []
    for name, slots in _evening_only(commemoration, entry or {}).items():
        result += _service(name, slots, translation)
    return result


def _turn(date):
    """A number that grows by one from day to day, and from year to year on the same day of the month."""
    return date.year + datetime.date(2000, date.month, date.day).timetuple().tm_yday


def _principal(commemoration, services, date):
    """Of the day's services, the one for its principal liturgy in the morning, as with the BCP 2019's.

    The sets of a common (I, II and often III) take turns: a saint has the next one each year, and so has the
    next day's saint of the same common.
    """
    if getattr(commemoration, "saint_type", None) and services:
        return list(services)[_turn(date) % len(services)]
    for name in ("Principal Service", "Liturgy of the Word"):
        if name in services:
            return name
    if "Christmas Day" in commemoration.name and "II" in services:
        return "II"
    return next(iter(services), None)


def at_morning_prayer(lectionary, commemoration, date, translation="contemporary"):
    """The psalm and the lessons for Morning Prayer as the principal liturgy, or (None, []) if it has none.

    Of alternative readings, these are the first.
    """
    day_readings = readings(lectionary, commemoration, date, translation)
    service = _principal(commemoration, dict.fromkeys(reading.service for reading in day_readings), date)
    kept = [reading for reading in day_readings if reading.service == service]
    psalm = next((reading for reading in kept if reading.long_psalms), None)
    lessons = {}
    for reading in kept:
        if reading.reading_type != "psalm":
            lessons.setdefault(reading.reading_number, reading)
    return psalm, list(lessons.values())


def with_scriptures(day_readings):
    """The readings with their texts from the database, loaded in one query."""
    from office.models import Scripture

    lessons = [reading for reading in day_readings if not reading.long_psalms]
    passages = {text for reading in lessons for text in (reading.long_citation, reading.short_citation) if text}
    scriptures = {scripture.passage: scripture for scripture in Scripture.objects.filter(passage__in=passages)}
    for reading in lessons:
        reading.long_scripture = scriptures.get(reading.long_citation)
        reading.short_scripture = scriptures.get(reading.short_citation)
    return day_readings


def all_passages():
    """Every passage in both tables, for importing Scripture text."""
    seen = set()

    def walk(node):
        if isinstance(node, dict):
            for value in node.values():
                yield from walk(value)
            return
        for reading in _service("", node, "contemporary"):
            if not reading.long_psalms:
                yield from (text for text in (reading.long_citation, reading.short_citation) if text)

    for table in sorted(set(TABLES.values())):
        for text in walk(data(table)):
            if text not in seen:
                seen.add(text)
                yield text
