"""
The Saint Aelfric Customary (https://saint-aelfric-customary.org/), as options.

Where the app already has a setting for a part of the office, the Customary is
one of its choices: the Canticle Rotation (AelfricCanticleTable in
office/canticles.py), the Morning Prayer Invitatory and the Great Litany Ending.
Everything else it directs is under one switch, the ``saint_aelfric_customary``
setting, for all the offices:

Under the Morning Prayer Invitatory's choice, the Canticle of the Martyred (the Customary's rendering of the hymn
in the 1662 Prayer Book's form for January 30) is the invitatory, without an antiphon, on the holy days of martyrs (MARTYRS_FEASTS).

Morning Prayer
- The Athanasian Creed in place of the Apostles' Creed on the feasts of ATHANASIAN_FEASTS.

Morning and Evening Prayer
- Opening sentences: the season's sentence on Sundays and holy days, three
  sentences by the day of the week otherwise, with their own on Ember and
  Rogation Days, in Holy Week and in Whitsun week.
- The Gloria Patri after each psalm, and after each section of Psalm 119.
- The Prayer for Mission by the day of the week.
- The Occasional Prayers in a two-week cycle after the collects.

Midday Prayer
- One collect, by the day of the week.

Compline (https://saint-aelfric-customary.org/customary-compline/)
- Psalms: a weekly rotation of Psalms 4, 31:1-6, 91 and 134, all four on
  Sunday and two on each weekday, with the Gloria Patri after each psalm.
- Reading: one for each weekday, and on Sunday one for the season: 2
  Corinthians 4:6 from Advent to Epiphanytide, Matthew 11:28-30 from Pre-Lent
  through Lent (and Holy Week), Hebrews 13:20-21 from Easter to Trinity Sunday,
  Isaiah 26:3-4 through Proper 16 and Isaiah 30:15 from Proper 17 to Proper 29.
  Four of the readings are printed in Compline and keep the Prayer Book's text
  (ComplineScripture.PRAYER_BOOK_READINGS). The others are read from the
  Scripture table in the reader's Bible translation; the import_scripture
  command fetches them.
- Collects: one of the five collects of Compline, by the day (the last on
  Saturday), and one of the two prayers that follow them.
"""

import re
from datetime import date as Date, timedelta

from bs4 import BeautifulSoup

from churchcal.utils import easter

SETTING = "saint_aelfric_customary"
ON = "on"
OCCASIONAL_SETTING = "aelfric_occasional_prayers"
OCCASIONAL_ON = "on"
# The choice under the Canticle Rotation, Morning Prayer Invitatory and Great Litany Ending settings.
AELFRIC = "aelfric"

# Ranks of the holy days (both calendars) that take the season's sentence and antiphon like a Sunday.
FEAST_RANKS = {"PRINCIPAL_FEAST", "HOLY_DAY", "PRECENDENCE_OVER_SUNDAY", "OTHER_MAJOR_FEAST", "FEAST_OF_OUR_LORD"}
OBSERVANCE_RANKS = {"PRIVILEGED_OBSERVANCE", "MAJOR_FAST"}

# Season names in the two calendars (ACNA 2019, TEC 1979).
ADVENT_SEASONS = {"Advent", "Advent Season"}
CHRISTMAS_SEASONS = {"Christmastide", "Christmas Season"}
EPIPHANY = {"Epiphanytide", "Epiphany Season"}
ADVENT_TO_EPIPHANY = ADVENT_SEASONS | CHRISTMAS_SEASONS | EPIPHANY
LENT = {"Lent", "Lenten Season", "Holy Week"}
EASTER = {"Eastertide", "Easter Season"}
EASTER_FEASTS = {"The Day of Pentecost", "Trinity Sunday"}


def uses_customary(settings):
    return settings.get(SETTING, "off") == ON


def uses_occasional_prayers(settings):
    """Use the two-week Occasional Prayer cycle only when both its option and the Customary are enabled."""
    if not uses_customary(settings):
        return False
    return any(
        settings.get(name, "off") == OCCASIONAL_ON
        for name in (
            OCCASIONAL_SETTING,
            "saint_aelfric_occasional_prayers",
            "occasional_prayer_cycle",
            "occasional_prayers",
        )
    )


def season_name(calendar_date, evening=False):
    season = calendar_date.evening_season if evening else calendar_date.season
    return season.name if season else ""


def primary(calendar_date, evening=False):
    return calendar_date.primary_evening if evening else calendar_date.primary


def ranks(calendar_date):
    return {c.rank.name for c in calendar_date.all if c.rank}


def is_feast(calendar_date, evening=False):
    rank = primary(calendar_date, evening).rank
    return bool(rank) and rank.name in FEAST_RANKS


def is_sunday_or_holy_day(calendar_date, evening=False):
    rank = primary(calendar_date, evening).rank
    return calendar_date.date.weekday() == 6 or (bool(rank) and rank.name in FEAST_RANKS | OBSERVANCE_RANKS)


def is_ember_or_rogation(calendar_date):
    return bool(ranks(calendar_date) & {"EMBER_DAY", "ROGATION_DAY"})


def in_whitsun_week(calendar_date):
    """The Day of Pentecost to the Saturday after."""
    return any("Day of Pentecost" in c.name for c in calendar_date.all)


def is_ascension(calendar_date, evening=False):
    """Ascension Day and the Sunday after."""
    name = primary(calendar_date, evening).name
    return name.startswith("Ascension Day") or name.startswith("The Sunday after the Ascension")


def proper(date):
    """The number of the Proper of the week: Proper 1 is the week of the Sunday from May 8 to 14, Proper 29 of
    November 20 to 26, in both calendars."""
    sunday = date - timedelta(days=(date.weekday() + 1) % 7)
    return min(max((sunday - Date(sunday.year, 5, 8)).days // 7 + 1, 1), 29)


def lent_week(date):
    """1 to 5: the week of Lent, by the Sunday it follows (Ash Wednesday to Saturday counts as the first)."""
    weeks_before_easter = -(-(easter(date.year) - date).days // 7)  # rounded up: Lent 1 is six weeks before
    return max(1, 7 - weeks_before_easter)


# Opening sentences, by the citation each office's SENTENCES are keyed by.
MP_WEEKDAY_SENTENCES = {0: "PHILIPPIANS 1:2", 5: "PHILIPPIANS 1:2", 1: "PSALM 19:14", 3: "PSALM 19:14"}
EP_WEEKDAY_SENTENCES = {0: "JOHN 8:12", 5: "JOHN 8:12", 1: "PSALM 141:2", 3: "PSALM 141:2"}


def mp_sentence(calendar_date):
    """The opening sentence at Morning Prayer, by its citation."""
    name = calendar_date.primary.name
    season = season_name(calendar_date)
    if "Thanksgiving Day" in name:
        return "PROVERBS 3:9-10"
    if season == "Holy Week":
        return "LAMENTATIONS 1:12"
    if in_whitsun_week(calendar_date):
        return "ACTS 1:8"
    if is_ember_or_rogation(calendar_date):
        return "MARK 8:34"
    if is_ascension(calendar_date):
        return "HEBREWS 4:14, 16"
    if not is_sunday_or_holy_day(calendar_date):
        return MP_WEEKDAY_SENTENCES.get(calendar_date.date.weekday(), "PSALM 122:1")
    if name == "Trinity Sunday":
        return "REVELATION 4:8"
    if season in ADVENT_SEASONS:
        return "ISAIAH 40:3"
    if season in CHRISTMAS_SEASONS:
        return "LUKE 2:10-11"
    if season in EPIPHANY:
        return "MALACHI 1:11"
    if season in LENT:
        return "MATTHEW 3:2" if lent_week(calendar_date.date) <= 3 else "PSALM 51:9"
    if season in EASTER:
        return "COLOSSIANS 3:1"
    number = proper(calendar_date.date)
    if number <= 8:
        return "ISAIAH 57:15"
    if number <= 15:
        return "PSALM 43:3"
    if number <= 22:
        return "JOHN 4:23"
    return "HABAKKUK 2:20"


def ep_sentence(calendar_date):
    """The opening sentence at Evening Prayer, by its citation."""
    name = calendar_date.primary_evening.name
    season = season_name(calendar_date, evening=True)
    if "Thanksgiving Day" in name:
        return "PROVERBS 3:19-20"
    if season == "Holy Week":
        return "ISAIAH 53:6"
    if in_whitsun_week(calendar_date):
        return "REVELATION 22:17"
    if is_ember_or_rogation(calendar_date):
        return "DANIEL 9:9"
    if is_ascension(calendar_date, evening=True):
        return "HEBREWS 9:24"
    if not is_sunday_or_holy_day(calendar_date, evening=True):
        return EP_WEEKDAY_SENTENCES.get(calendar_date.date.weekday(), "PSALM 26:8")
    if name == "Trinity Sunday":
        return "ISAIAH 6:3"
    if season in ADVENT_SEASONS:
        return "MARK 13:35-36"
    if season in CHRISTMAS_SEASONS:
        return "REVELATION 21:3"
    if season in EPIPHANY:
        return "ISAIAH 60:3"
    if season in LENT:
        return "1 JOHN 1:8-9" if lent_week(calendar_date.date) <= 3 else "PSALM 51:3"
    if season in EASTER:
        return "1 CORINTHIANS 15:57"
    return "PSALM 96:9" if proper(calendar_date.date) <= 16 else "PSALM 16:8-9"


def _line_type(line):
    line_type = line.get("line_type") if isinstance(line, dict) else getattr(line, "line_type", None)
    return (line_type or "").strip()


def with_gloria_after_each_psalm(lines, gloria):
    """Psalm lines with the Gloria Patri after each psalm and each section of Psalm 119 (BCP 2019, p. 734).

    A psalm starts with a heading; a section of Psalm 119 is a subheading after its verses have begun."""
    result = []
    verses = False
    for line in lines:
        line_type = _line_type(line)
        if line_type == "heading" or (line_type == "subheading" and verses):
            if verses:
                result += gloria
            verses = False
        elif line_type in ("congregation", "leader"):
            verses = True
        result.append(line)
    return result + gloria if verses else result


# The Prayer for Mission (0 to 2, as in the Prayer Book), by the day of the week.
MP_MISSION = {0: 0, 1: 0, 2: 1, 3: 1, 4: 2, 5: 2, 6: 2}
EP_MISSION = {6: 0, 0: 0, 1: 1, 2: 1, 3: 1, 4: 2, 5: 2}

# Midday Prayer's collect (0 to 3, as in the Prayer Book), by the day of the week.
MIDDAY_COLLECT = {6: 0, 4: 0, 0: 1, 2: 1, 1: 2, 3: 2, 5: 3}


def _numbers(*parts):
    numbers = []
    for part in parts:
        numbers += list(range(part[0], part[1] + 1)) if isinstance(part, tuple) else [part]
    return numbers


# The Occasional Prayers (BCP 2019, pp. 655-691) after the collects, by the day of the week: (Week I, Week II).
# None on Wednesday and Friday mornings, when the Great Litany is said.
MP_OCCASIONAL = {
    6: (_numbers(83, (93, 96)), _numbers(97, (101, 104))),
    0: (_numbers((1, 5)), _numbers((6, 10))),
    1: (_numbers((28, 33)), _numbers(27, (34, 39))),
    2: ([], []),
    3: (_numbers((57, 60)), _numbers((61, 64))),
    4: ([], []),
    5: (_numbers((21, 26)), _numbers((75, 79))),
}
EP_OCCASIONAL = {
    6: (_numbers((89, 92), 105, 114), _numbers((98, 100), (107, 108), 115)),
    0: (_numbers((11, 15)), _numbers((16, 20))),
    1: (_numbers((40, 43)), _numbers((44, 47))),
    2: (_numbers((52, 56)), _numbers((48, 51))),
    3: (_numbers(116, (122, 125)), _numbers((117, 121))),
    4: (_numbers((65, 69)), _numbers((70, 74))),
    5: (_numbers((80, 82), (110, 112)), _numbers((85, 88), 109, 113)),
}


def advent_sunday(year):
    christmas = Date(year, 12, 25)
    # The fourth Sunday before Christmas: three weeks before the last Sunday before it (a week back from a Sunday).
    return christmas - timedelta(days=christmas.weekday() + 1 + 21)


def week_of_cycle(date):
    """0 for Week I, 1 for Week II: the weeks alternate from the First Sunday of Advent."""
    start = advent_sunday(date.year)
    if date < start:
        start = advent_sunday(date.year - 1)
    return (date - start).days // 7 % 2


def occasional_prayers(office, date):
    """The numbers of the Occasional Prayers after the collects ("morning_prayer" or "evening_prayer")."""
    table = MP_OCCASIONAL if office == "morning_prayer" else EP_OCCASIONAL
    return table[date.weekday()][week_of_cycle(date)]


def litany_with_supplication(calendar_date):
    """The Supplication ends the Litany on Fridays, and on other days but Wednesday in Advent, Lent and Holy Week
    and on Ember and Rogation Days."""
    weekday = calendar_date.date.weekday()
    if weekday == 4:
        return True
    if weekday == 2:
        return False
    return season_name(calendar_date) in ADVENT_SEASONS | LENT or is_ember_or_rogation(calendar_date)


def full_venite(calendar_date):
    """The whole Venite, with verses 8 to 11: in Advent and Lent, on Ember Days, and on Fridays that are not
    feasts outside Christmastide and Eastertide."""
    season = season_name(calendar_date)
    if season in ADVENT_SEASONS | LENT or "EMBER_DAY" in ranks(calendar_date):
        return True
    return (
        calendar_date.date.weekday() == 4 and season not in CHRISTMAS_SEASONS | EASTER and not is_feast(calendar_date)
    )


# Holy days that are not saints' days, for the invitatory antiphon.
NOT_SAINTS = ("Holy Cross", "Circumcision", "Holy Name", "Thanksgiving")


def antiphon(calendar_date):
    """The invitatory antiphon's key (MPInvitatory.ANTIPHONS), on Sundays and holy days only; otherwise None."""
    name = calendar_date.primary.name
    season = season_name(calendar_date)
    if any(word in name for word in ("Presentation", "Annunciation", "Visitation", "The Virgin Mary")):
        return "incarnation"
    if "Nativity of John the Baptist" in name:
        return "advent"
    if "Day of Pentecost" in name:
        return "pentecost"
    if name == "Trinity Sunday" or name.startswith("Michael"):
        return "trinity"
    if name.startswith("Easter Day"):
        return "easter_day"
    if is_ascension(calendar_date):
        return "ascension_day"
    if "Transfiguration" in name:
        return "transfiguration"
    if not is_sunday_or_holy_day(calendar_date):
        return None
    rank = calendar_date.primary.rank
    if rank and rank.name in ("HOLY_DAY", "OTHER_MAJOR_FEAST") and not any(word in name for word in NOT_SAINTS):
        return "saints"
    if season in ADVENT_SEASONS:
        return "advent"
    if season in CHRISTMAS_SEASONS:
        return "christmas"
    if season in EPIPHANY:
        return "epiphany"
    if season in LENT:
        return "lent"
    if season in EASTER:
        return "easter"
    number = proper(calendar_date.date)
    if number <= 10:
        return "earth"
    if number <= 20:
        return "worship"
    return "mercy"


def _primary_feast_matches(calendar_date, patterns):
    """Whether the day's principal commemoration at Morning Prayer is a feast whose name matches a pattern."""
    commemoration = calendar_date.primary
    if not commemoration or not is_feast(calendar_date):
        return False
    return any(re.search(pattern, commemoration.name) for pattern in patterns)


# The feasts on which the Athanasian Creed is said at Morning Prayer in place of the Apostles' Creed: the 1662
# Prayer Book's list, names as both calendars give them.
ATHANASIAN_FEASTS = (
    r"Christmas Day",
    r"^The Epiphany",
    r"\bMatthias\b",
    r"Easter Day",
    r"^Ascension Day",
    r"Day of Pentecost",
    r"Trinity Sunday",
    r"Nativity of (Saint )?John the Baptist",
    r"\bJames the (Elder|Apostle)",
    r"\bBartholomew\b",
    r"\bMatthew, Apostle",
    r"\bSimon and (Saint )?Jude\b",
    r"\bAndrew the Apostle",
)


def athanasian_creed(calendar_date):
    """Whether Morning Prayer says the Athanasian Creed in place of the Apostles' Creed."""
    return _primary_feast_matches(calendar_date, ATHANASIAN_FEASTS)


# The holy days of martyrs, on which the Canticle of the Martyred is the invitatory: those whose saints the Church
# has long held to have died for the faith. Not Saint John (who died in old age), Saint Luke (the tradition is
# divided), the Confession of Saint Peter or the Conversion of Saint Paul (not their deaths), or the Nativity of
# Saint John the Baptist (his birth).
MARTYRS_FEASTS = (
    r"\bStephen, Deacon and Martyr",
    r"\bHoly Innocents\b",
    r"\bMatthias\b",
    r"\bMark the Evangelist",
    r"\bPhilip and (Saint )?James\b",
    r"\bBarnabas\b",
    r"\bPeter and (Saint )?Paul\b",
    r"\bJames the (Elder|Apostle)",
    r"\bBartholomew\b",
    r"\bMatthew, Apostle",
    r"\bJames of Jerusalem",
    r"\bSimon and (Saint )?Jude\b",
    r"\bAndrew the Apostle",
    r"\bThomas the Apostle",
)


def martyrs_feast(calendar_date):
    """Whether the day is the holy day of a martyr, at Morning Prayer."""
    return _primary_feast_matches(calendar_date, MARTYRS_FEASTS)


# Compline. Python's weekday(): Monday is 0, Sunday 6.
COMPLINE_PSALMS = {
    6: "4,31:1-6,91,134",
    0: "91,134",
    1: "31:1-6,91",
    2: "31:1-6,134",
    3: "4,31:1-6",
    4: "4,91",
    5: "4,134",
}

# Compline: indexes into ComplinePrayers.collects: the collect of the day, then the prayer that follows.
COMPLINE_COLLECTS = {
    6: (0, 5),
    0: (1, 5),
    1: (1, 6),
    2: (2, 6),
    3: (2, 6),
    4: (3, 5),
    5: (4, 5),
}

# The readings printed in Compline (keys of ComplineScripture.PRAYER_BOOK_READINGS).
JEREMIAH, MATTHEW_11, HEBREWS, PETER = "jeremiah", "matthew", "hebrews", "peter"

# The others, read from the Bible.
CORINTHIANS = "2 Corinthians 4:6"
ISAIAH_26 = "Isaiah 26:3-4"
ISAIAH_30 = "Isaiah 30:15"
THESSALONIANS_5_9 = "1 Thessalonians 5:9-10"
EPHESIANS = "Ephesians 4:26-27"
THESSALONIANS_5_23 = "1 Thessalonians 5:23"
MATTHEW_6 = "Matthew 6:31-34"
BIBLE_PASSAGES = (CORINTHIANS, ISAIAH_26, ISAIAH_30, THESSALONIANS_5_9, EPHESIANS, THESSALONIANS_5_23, MATTHEW_6)

WEEKDAY_READINGS = {
    0: THESSALONIANS_5_9,
    1: PETER,
    2: EPHESIANS,
    3: THESSALONIANS_5_23,
    4: JEREMIAH,
    5: MATTHEW_6,
}

# Compline reads only the first half of Isaiah 30:15, to "in quietness and in trust shall be your strength",
# without "But you were unwilling". The word that ends it in each language's translations; a translation
# without one is read whole.
TRIM_AFTER = {ISAIAH_30: ("strength", "fortaleza", "fuerza", "安穩", "安稳", "信賴", "信赖")}


def compline_psalms(date):
    return COMPLINE_PSALMS[date.weekday()]


def compline_collects(date):
    return COMPLINE_COLLECTS[date.weekday()]


def sunday_reading(calendar_date):
    """The Sunday reading, by the season of the Sunday."""
    date = calendar_date.date
    season = calendar_date.evening_season.name if calendar_date.evening_season else ""
    primary = calendar_date.primary.name if calendar_date.primary else ""
    if season in EPIPHANY and date >= easter(date.year) - timedelta(weeks=9):
        return MATTHEW_11  # Pre-Lent: Septuagesima to Quinquagesima
    if season in ADVENT_TO_EPIPHANY:
        return CORINTHIANS
    if season in LENT:
        return MATTHEW_11
    if season in EASTER or primary in EASTER_FEASTS:
        return HEBREWS
    # The season after Trinity Sunday. Proper 16 is the Sunday from August 21 to 27, in both calendars.
    return ISAIAH_26 if (date.month, date.day) <= (8, 27) else ISAIAH_30


def compline_reading(calendar_date):
    """The day's reading: a key of ComplineScripture.PRAYER_BOOK_READINGS, or one of BIBLE_PASSAGES."""
    weekday = calendar_date.date.weekday()
    return sunday_reading(calendar_date) if weekday == 6 else WEEKDAY_READINGS[weekday]


CJK = "\u3000-\u303f\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uff00-\uffef"


def ending(text):
    """A full stop in place of the comma, colon or semicolon where a verse runs on into the next."""
    text = re.sub(r"[,;:\uff0c\uff1b\uff1a]+$", "", text.rstrip())
    if not re.search(r"[.!?\u3002\uff01\uff1f][\u201d\u2019\"'\u300d\u300f)]*$", text):
        text += "\u3002" if re.search(f"[{CJK}]$", text) else "."
    for opening, closing in (("\u201c", "\u201d"), ("\u00ab", "\u00bb"), ("\u300c", "\u300d")):
        if text.count(opening) > text.count(closing):
            text += closing
    return text


def plain_text(html):
    """A stored passage as one plain paragraph: no headings, verse or chapter numbers, or notes."""
    if not html or html.strip() == "-":
        return ""
    soup = BeautifulSoup(html, "html.parser")
    # Verse numbers and note markers are superscripts (bare <sup> in the Studium Biblicum translations).
    for tag in soup.find_all(["h1", "h2", "h3", "h4", "h5", "h6", "sup"]):
        tag.decompose()
    for tag in soup.select(
        ".versenum, .verse-num, .verse-number, .chapternum, .chapter-num, .chapter-number, "
        ".footnote, .footnotes, .crossreference, .crossrefs"
    ):
        tag.decompose()
    # Lines of poetry are separate elements: join them with spaces, then close up around punctuation.
    text = re.sub(r"\s+", " ", soup.get_text(" ")).strip()
    text = re.sub(r"\s+([,.;:!?\u2019\u201d)\]])", r"\1", text)
    text = re.sub(r"([\u2018\u201c(\[])\s+", r"\1", text)
    text = re.sub(f"(?<=[{CJK}]) (?=[{CJK}])", "", text)
    return ending(text) if text else ""


def trimmed(passage, text):
    """The text of the passage as Compline reads it (see TRIM_AFTER)."""
    for word in TRIM_AFTER.get(passage, ()):
        match = re.search(re.escape(word) + r"[^\w\s]*", text)
        if match:
            return ending(text[: match.end()])
    return text
