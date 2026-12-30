"""Optional readings from outside Scripture: homilies, sermons, lives of the saints, John Keble and St. Benedict.

data/matins_homilies.json: the homilies on the Gospel read at Matins in the Roman Breviary, in the Marquess of Bute's
translation (1908, public domain), from Divinum Officium's transcription. Only homilies found in the 1908 book are
here, with the volume and page of its scan. References in brackets have been removed.

data/homilies_of_the_fathers.json: excerpts for Gospel lessons that have no homily in the Breviary, all from translations in
the public domain, with the name of the work and the page of its copy online. On Matthew, St. John Chrysostom's homilies;
on John, St. Augustine's tractates; and on the canticles and preface of Luke, St. Irenaeus (Nicene and Post-Nicene Fathers,
and Ante-Nicene Fathers, from ccel.org). On the rest of Luke, St. Cyril of Alexandria's commentary, in the translation of
Robert Payne Smith (1859), from tertullian.org. Homilies have the numbers printed over them, which from 54 are not those of
the pages at ccel.org. Each excerpt is a continuous passage of the translation, with nothing left out between its first
sentence and its last. Brackets have been removed, and slips of the scans corrected.

data/gospel_parallels.json: for passages without a homily, mostly of Mark, the passage of another Gospel, or another of the
same one, that tells the same thing and has one, named as in the two files above.

data/matins_sermons.json: the sermons and other writings of the Fathers read in the second nocturn of Matins, from the
same book, with how the names of their days start in our calendar, and the feast whose octave they are for, if any.

data/common_sermons.json: the sermons the book has for any martyr, bishop, virgin and so on, and the class of each saint
in our calendar without a sermon of their own, by the title they have there or, without one that fits, by what they were.
"N." in a sermon stands for the name after the saint's.

data/saints_lives.json: the lives of the saints in our calendar read there on their days, from the same book. Those of
the saints of Britain and Ireland, and of the Martyrs of Japan, are from its scan. They are as the book has them,
legends included, but a few names are spelled as in our calendar (Hugh for Hew, Birinus for Brian).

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
# How the names of days start that leave the commemorations below them their readings.
ORDINARY_DAY = re.compile(
    r"[A-Z][a-z]+day after |(Ember|Rogation|Memorial|Canada|Independence|Thanksgiving|Remembrance) Day"
)
SOURCES = ("homilies", "sermons", "keble", "rule", "lives")
# The setting with the office each source is read at. The homilies follow a Gospel lesson at any office.
OFFICE_SETTINGS = {
    "sermons": "matins_sermons_office",
    "keble": "christian_year_office",
    "rule": "rule_of_benedict_office",
    "lives": "saints_lives_office",
}


@lru_cache(maxsize=None)
def _load(name):
    return json.loads((DATA / name).read_text(encoding="utf-8"))


def gospel_spans(passage):
    """The book and the ((chapter, verse), (chapter, verse)) spans of a Gospel citation, or (None, []).

    Reads the forms the lectionaries use: "John 20", "Luke 14:25-15:10", "Luke 2:1-14(15-20)", "John 14:(1-7)8-17",
    "Mark 1:1-3, 9-11".
    """
    match = GOSPEL.fullmatch(passage.strip().replace("–", "-"))
    if not match:
        return None, []
    spans = []
    chapter = None
    for part in re.split(r"[,;()]+", match[2].replace(" ", "")):
        if not part:
            continue
        if part.endswith(":"):
            # The chapter of verses in parentheses: "John 14:(1-7)8-17".
            chapter = int(part[:-1])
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
    """The sources chosen in the additional_readings setting: "off", or their names joined by hyphens.

    It can also have "hymns", which the app adds itself.
    """
    chosen = (settings.get("additional_readings") or "off").split("-")
    return [source for source in SOURCES if source in chosen]


def readings_at(settings, office):
    """The sources chosen that are read at an office, such as "morning_prayer"."""
    return [
        source
        for source in chosen_readings(settings)
        if source not in OFFICE_SETTINGS or (settings.get(OFFICE_SETTINGS[source]) or "morning_prayer") == office
    ]


def rule_source_url(title):
    """Where a chapter of the Rule can be read, from its title: "Prologue" or "Chapter 7: On Humility"."""
    anchor = title.split(":")[0].lower().replace(" ", "-")
    return f"https://www.gutenberg.org/cache/epub/50040/pg50040-images.html#{anchor}"


def breviary_url(reading):
    """The page of the scanned Breviary that a reading is on."""
    return f"https://archive.org/details/romanbreviaryref0{reading['volume']}cathuoft/page/n{reading['page']}"


def homily_on_lesson(passage, year):
    """The homily to read with this lesson, or None when it is not from a Gospel or has none.

    It is the one read with it at Matins or, where the Breviary has none, one from another work of the Fathers. Where
    neither has one, it is a homily on the parallel passage of another Gospel.
    """
    for homilies in (_breviary_homilies(), _load("homilies_of_the_fathers.json")):
        homily = _homily_starting_in(passage, year, homilies)
        if homily:
            return homily
    match = _homily_starting_in(passage, year, _load("gospel_parallels.json"))
    if not match:
        return None
    parallels = [
        homily
        for homily in _breviary_homilies() + _load("homilies_of_the_fathers.json")
        if f"{homily['book']} {homily['passage']}" == match["parallel"]
    ]
    return {**parallels[year % len(parallels)], "citation": f"the parallel passage, {match['parallel']}"}


@lru_cache(maxsize=None)
def _breviary_homilies():
    return [
        {**homily, "source": "the Breviary", "url": breviary_url(homily)} for homily in _load("matins_homilies.json")
    ]


def _homily_starting_in(passage, year, homilies):
    """The one of these homilies on a passage that starts in this lesson, or None.

    A homily on a passage wholly within the lesson is preferred to one on a passage that only starts in it. Where there
    are several, they take turns by year.
    """
    book, spans = gospel_spans(passage)
    within, starting = [], []
    for homily in homilies if book else []:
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
    return {**homily, "citation": f"{book} {homily['passage']}"}


def breviary_sunday(date):
    """The name of a Sunday from August to Advent in the Breviary, which counts them by the month, or None.

    The first Sunday of a month is the one nearest its first day. Those of November are counted back from Advent, and
    the second is left out when there are only four.
    """
    nearest = date + datetime.timedelta(days=3)
    if date.weekday() != 6 or not 8 <= nearest.month <= 11:
        return None
    week = (nearest.day - 1) // 7
    if nearest.month == 11 and week:
        week = 5 - (advent(date.year) - date).days // 7
    return f"{ORDINALS[week]} Sunday of {nearest:%B}"


def sermon_for(date, feast, commemorations=()):
    """The sermon read at Matins on the day shown at an office, or None when it has none.

    A saint without one of their own has one for any saint of the same class.
    """
    return _reading_for("matins_sermons.json", date, feast, commemorations) or _common_sermon(
        date, feast, commemorations
    )


def saints_life_for(date, feast, commemorations=()):
    """The life of the saint shown at an office, or None when there is none."""
    return _reading_for("saints_lives.json", date, feast, commemorations)


def _common_sermon(date, feast, commemorations):
    """The sermon for any martyr, bishop and so on, where the day shown is of one, with their name put in; or None."""
    date, names = _day_shown(date, feast, commemorations)
    common = _load("common_sermons.json")
    for shown in names:
        for kind, saints in common["saints"].items():
            for position, (start, name) in enumerate(saints.items()):
                if not shown.startswith(start):
                    continue
                eastertide = 0 <= (date - easter(date.year)).days < 56
                choices = [
                    sermon
                    for sermon in common["sermons"]
                    if kind in sermon["classes"] and sermon.get("eastertide", eastertide) == eastertide
                ]
                # By turns, so that saints of one class do not all have the same one in a year.
                sermon = choices[(date.year + position) % len(choices)]
                paragraphs = [re.sub(r"\bN\.", name or "", text) for text in sermon["paragraphs"]]
                return {**sermon, "paragraphs": paragraphs, "source_url": breviary_url(sermon)}
    return None


def _reading_for(name, date, feast, commemorations):
    """The reading in a file for the day shown at an office, or None. Where there are several, they take turns by year."""
    date, names = _day_shown(date, feast, commemorations)
    choices = [
        reading for reading in _load(name) if any(shown.startswith(day) for shown in names for day in reading["days"])
    ]
    if not choices:
        return None
    reading = choices[date.year % len(choices)]
    return {**reading, "source_url": breviary_url(reading)}


def _day_shown(date, feast, commemorations):
    """The date an office is for, and the names whose readings it may have.

    `feast` is the name shown: a feast kept on another day, or chosen over a Sunday, brings its own reading with it, and
    "Eve of" one that of the next day. A Sunday or holy day never takes the reading of another. On an ordinary day,
    `commemorations` are the names shown below its own.
    """
    if feast.startswith("Eve of "):
        date += datetime.timedelta(days=1)
        feast = feast.removeprefix("Eve of ")
    if ORDINARY_DAY.match(feast):
        names = [*commemorations, feast, f"{date:%B} {date.day}"]
    elif "Sunday after Pentecost" in feast and breviary_sunday(date):
        names = [breviary_sunday(date)]
    else:
        # "The Fourth Sunday of Epiphany, or Septuagesima"
        names = feast.split(", or ")
    return date, [shown.removeprefix("The ") for shown in names]


ORDINALS = (
    "First Second Third Fourth Fifth Sixth Seventh Eighth Ninth Tenth Eleventh Twelfth Thirteenth Fourteenth "
    "Fifteenth Sixteenth Seventeenth Eighteenth Nineteenth Twentieth Twenty-first Twenty-second Twenty-third "
    "Twenty-fourth Twenty-fifth"
).split()
# Days counted from Easter: the great days, and the Sundays that stand among the numbered ones.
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
# How the names of the feasts in our calendar start, without "The", with those of The Christian Year.
HOLY_DAYS = {
    "Circumcision": "The Circumcision of Christ",
    "Epiphany": "The Epiphany",
    "Conversion of Paul": "The Conversion of St. Paul",
    "Presentation": "The Purification",
    "Matthias the Apostle": "St. Matthias’s Day",
    "Annunciation": "The Annunciation of the Blessed Virgin Mary",
    "Mark the Evangelist": "St. Mark’s Day",
    "Philip and James": "St. Philip and St. James’s Day",
    "Barnabas the Apostle": "St. Barnabas’s Day",
    "Nativity of John the Baptist": "St. John Baptist’s Day",
    "Peter and Paul": "St. Peter’s Day",
    "James the Elder": "St. James’s Day",
    "Bartholomew the Apostle": "St. Bartholomew’s Day",
    "Matthew, Apostle": "St. Matthew’s Day",
    "Holy Michael": "St. Michael and All Angels",
    "Luke the Evangelist": "St. Luke’s Day",
    "Simon and Jude": "St. Simon and St. Jude’s Day",
    "All Saints": "All Saints’ Day",
    "Andrew the Apostle": "St. Andrew’s Day",
    "Thomas the Apostle": "St. Thomas’s Day",
    "Nativity of our Lord": "Christmas Day",
    "Stephen, Deacon": "St. Stephen’s Day",
    "John, Apostle": "St. John’s Day",
    "Holy Innocents": "The Holy Innocents’ Day",
}


def christian_year_day(date, feast=""):
    """The Sunday or holy day of the 1662 Prayer Book on a date, as The Christian Year names it, or None.

    `feast` is the name of the observance kept on the date in our calendar. It decides between a Sunday and a holy
    day, and moves a holy day's poem with the day when it is transferred. A feast without a poem leaves a Sunday its own.

    Sundays are counted after Trinity, a week behind those after Pentecost. A 26th takes the Sixth Sunday after
    Epiphany, as the 1662 rubric has it.
    """
    feast = feast.lower().removeprefix("the ")
    for start, day in HOLY_DAYS.items():
        if feast.startswith(start.lower()):
            return day
    from_easter = (date - easter(date.year)).days
    to_advent = (advent(date.year) - date).days
    if from_easter in GREAT_DAYS:
        return GREAT_DAYS[from_easter]
    if date.weekday() != 6:
        return None
    if to_advent <= 0 and date.month * 100 + date.day < 1225:
        return "Advent Sunday" if to_advent == 0 else f"{ORDINALS[-to_advent // 7]} Sunday in Advent"
    if from_easter in SUNDAYS:
        return SUNDAYS[from_easter]
    if date.month == 12 or (date.month, date.day) == (1, 1):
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


def christian_year_poem(date, feast=""):
    """John Keble's poem for a date and the observance kept on it, or None when it is not a Sunday or holy day."""
    day = christian_year_day(date, feast)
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
