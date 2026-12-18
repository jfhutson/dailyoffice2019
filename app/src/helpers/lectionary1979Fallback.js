/*
  TEST SITE ONLY. The 1979 Daily Office Lectionary is a server feature
  (site/office/lectionary_1979.py), but the test site talks to the live server,
  which doesn't have it yet. Until it does, this adds the settings in the app
  (Alternative Lectionaries and the lectionary for each office) and swaps the
  psalms and lessons of Morning and Evening Prayer after the office loads, and
  the supplementary readings and the psalms (middayPsalmsFallback.js, for
  the Midday Prayer Psalms setting; middayReadingsFallback.js for the Saint
  Aelfric Customary's readings) of Midday Prayer. The Bible text comes from
  the live server's passage API (api/v1/bible/<passage>/<version>) in the chosen
  translation, falling back as the server's own readings do; the ESV, from the
  server's ESV files, includes the Apocrypha. Holy days follow the BCP 2019 calendar sent with the
  office, with its precedence and transfers. Once the server sends the
  setting itself, none of this runs.
*/
import data from '../../../site/office/data/lectionary_1979.json';
import middayData from '../../../site/office/data/midday_1979.json';
import { middayPsalms } from './middayPsalmsFallback';
import {
  aelfricPassage,
  aelfricSupplement,
  SHORT_PASSAGES,
} from './middayReadingsFallback';

const DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];
const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
const CHRISTMAS = 'Christmas Day and Following';
const EPIPHANY = 'The Epiphany and Following';
const BOOKS = {
  Gen: 'Genesis',
  Exod: 'Exodus',
  Lev: 'Leviticus',
  Num: 'Numbers',
  Deut: 'Deuteronomy',
  Josh: 'Joshua',
  Judg: 'Judges',
  Ruth: 'Ruth',
  '1 Sam': 'I Samuel',
  '2 Sam': 'II Samuel',
  '1 Kgs': 'I Kings',
  '1 Kings': 'I Kings',
  '2 Kgs': 'II Kings',
  '1 Chr': 'I Chronicles',
  '2 Chr': 'II Chronicles',
  Ezra: 'Ezra',
  Neh: 'Nehemiah',
  Esth: 'Esther',
  Job: 'Job',
  Prov: 'Proverbs',
  Eccles: 'Ecclesiastes',
  Song: 'Song of Songs',
  Isa: 'Isaiah',
  Jer: 'Jeremiah',
  Lam: 'Lamentations',
  Ezek: 'Ezekiel',
  Dan: 'Daniel',
  Hos: 'Hosea',
  Joel: 'Joel',
  Amos: 'Amos',
  Obad: 'Obadiah',
  Jonah: 'Jonah',
  Mic: 'Micah',
  Nah: 'Nahum',
  Hab: 'Habakkuk',
  Zeph: 'Zephaniah',
  Hag: 'Haggai',
  Zech: 'Zechariah',
  Mal: 'Malachi',
  Jdt: 'Judith',
  Wis: 'Wisdom',
  Sir: 'Sirach',
  Bar: 'Baruch',
  Baruch: 'Baruch',
  '1 Macc': 'I Maccabees',
  '2 Macc': 'II Maccabees',
  '2 Esd': 'II Esdras',
  Matt: 'Matthew',
  Mark: 'Mark',
  Luke: 'Luke',
  John: 'John',
  Acts: 'Acts',
  Rom: 'Romans',
  '1 Cor': 'I Corinthians',
  '2 Cor': 'II Corinthians',
  Gal: 'Galatians',
  Eph: 'Ephesians',
  Phil: 'Philippians',
  Col: 'Colossians',
  '1 Thess': 'I Thessalonians',
  '2 Thess': 'II Thessalonians',
  '1 Tim': 'I Timothy',
  '2 Tim': 'II Timothy',
  Titus: 'Titus',
  Phlm: 'Philemon',
  Heb: 'Hebrews',
  Jas: 'James',
  James: 'James',
  '1 Pet': 'I Peter',
  '2 Pet': 'II Peter',
  '1 John': 'I John',
  '2 John': 'II John',
  '3 John': 'III John',
  Jude: 'Jude',
  Rev: 'Revelation',
};
const ONE_CHAPTER = new Set([
  'Obadiah',
  'Philemon',
  'II John',
  'III John',
  'Jude',
]);
const APOCRYPHA = new Set([
  'Tobit',
  'Judith',
  'Additions to Esther',
  'Wisdom',
  'Sirach',
  'Baruch',
  'Letter of Jeremiah',
  'Prayer of Azariah',
  'Susanna',
  'Bel and the Dragon',
  'I Maccabees',
  'II Maccabees',
  'I Esdras',
  'II Esdras',
  'Prayer of Manasseh',
]);

const day = (y, m, d) => new Date(Date.UTC(y, m - 1, d));
const addDays = (date, n) => new Date(date.getTime() + n * 86400000);
const diffDays = (a, b) => Math.round((a - b) / 86400000);
const label = (date) => `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}`;
const same = (a, b) => a.getTime() === b.getTime();

function easter(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d =
    (19 * a +
      b -
      Math.floor(b / 4) -
      Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) +
      15) %
    30;
  const e = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - d - (c % 4)) % 7;
  const f = d + e - 7 * Math.floor((a + 11 * d + 22 * e) / 451) + 114;
  return day(year, Math.floor(f / 31), (f % 31) + 1);
}

function advent(year) {
  const christmas = day(year, 12, 25);
  const back = christmas.getUTCDay() || 7;
  return addDays(christmas, -back - 21);
}

export function yearNumber(date) {
  const y = date.getUTCFullYear();
  const churchYear = date >= advent(y) ? y + 1 : y;
  return churchYear % 2 ? 1 : 2;
}

function proper(sunday) {
  const anchor = day(sunday.getUTCFullYear(), 5, 11);
  return Math.max(
    1,
    Math.min(29, Math.round(diffDays(sunday, anchor) / 7) + 1)
  );
}

export function temporalKeys(date) {
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth() + 1;
  const d = date.getUTCDate();
  const name = DAY_NAMES[date.getUTCDay()];
  const md = m * 100 + d;
  const first = advent(y);
  if (date >= first && md < 1224) {
    return [
      [`Week of ${Math.floor(diffDays(date, first) / 7) + 1} Advent`, name],
      null,
    ];
  }
  if (md === 1224) return [['Week of 4 Advent', 'Dec 24'], null];
  if (md >= 1225 || md <= 105) {
    const dated = [CHRISTMAS, label(date)];
    if (date.getUTCDay() === 0 && md !== 1225 && md !== 101) {
      const title =
        m === 12
          ? 'The First Sunday after Christmas'
          : 'The Second Sunday after Christmas';
      const evening = md === 1231 || md === 105 ? dated : null;
      return [[CHRISTMAS, 'Sunday', title], evening];
    }
    return [dated, null];
  }
  const e = easter(y);
  const ash = addDays(e, -46);
  const pentecost = addDays(e, 49);
  const trinity = addDays(pentecost, 7);
  const sunday = addDays(date, -date.getUTCDay());
  const jan7 = day(y, 1, 7);
  const firstEpiphany = addDays(jan7, (7 - jan7.getUTCDay()) % 7);
  if (date < firstEpiphany) {
    const dated = [EPIPHANY, label(date)];
    if (same(date, addDays(firstEpiphany, -1)) && d !== 6) {
      return [dated, [EPIPHANY, 'Saturday']];
    }
    return [dated, null];
  }
  if (date < ash) {
    if (same(sunday, addDays(ash, -3))) {
      return [['Week of Last Epiphany', name], null];
    }
    const n = Math.floor(diffDays(sunday, firstEpiphany) / 7) + 1;
    return [[`Week of ${n} Epiphany`, name], null];
  }
  if (date < addDays(ash, 4))
    return [['Ash Wednesday and Following', name], null];
  if (date < addDays(e, -7)) {
    const n = Math.floor((diffDays(sunday, ash) + 3) / 7);
    return [[`Week of ${n} Lent`, name], null];
  }
  if (date < e) return [['Holy Week', name], null];
  if (date < addDays(e, 7)) return [['Easter Week', name], null];
  if (date < pentecost) {
    const n = Math.floor(diffDays(sunday, e) / 7) + 1;
    return [[`Week of ${n} Easter`, name], null];
  }
  if (same(date, pentecost)) return [['Pentecost', 'Sunday'], null];
  if (same(date, trinity)) return [[null, 'Sunday'], null];
  const key = [`Proper ${proper(sunday)}`, name];
  if (same(date, addDays(trinity, -1))) return [key, [null, 'Saturday']];
  return [key, null];
}

function find(number, key) {
  const table = number === 1 ? data.year_one : data.year_two;
  const [week, dayName, title] = key;
  return (
    table.find(
      (e) =>
        (e.week ?? null) === week &&
        e.day === dayName &&
        (!title || e.title === title)
    ) || null
  );
}

// The holy-day entry for a feast's date ("Nov 30"), not its eve.
function holyDayOn(dayLabel) {
  return (
    data.holy_days.find(
      (e) => e.day === dayLabel && !e.title.startsWith('Eve of')
    ) || null
  );
}

function holyDay(date) {
  return holyDayOn(label(date));
}

// The evening-only entry for the eve of the feast on that date, if any.
function eveOf(dayLabel) {
  const [month, date] = dayLabel.split(' ');
  const feast = day(2001, MONTHS.indexOf(month) + 1, Number(date));
  const eve = label(addDays(feast, -1));
  return (
    data.holy_days.find((e) => e.day === eve && e.title.startsWith('Eve of')) ||
    null
  );
}

/*
  The BCP 2019 calendar decides which holy day is kept, and when, whichever
  lectionary is chosen: as on the server (Office._feast_1979), a 1979 holy
  day is kept only when it is the calendar's primary commemoration, so its
  precedence and transfers apply. The office response names its feasts but
  doesn't date them, so they are matched by their 2019 names.
*/
export const FEASTS_2019 = {
  'confession of peter the apostle': 'Jan 18',
  'conversion of paul the apostle': 'Jan 25',
  'the presentation of our lord jesus christ in the temple (candlemas)':
    'Feb 2',
  'matthias the apostle': 'Feb 24',
  'joseph, husband of the virgin mary and guardian of jesus': 'Mar 19',
  'the annunciation of our lord jesus christ to the virgin mary': 'Mar 25',
  'mark the evangelist': 'Apr 25',
  'philip and james, apostles': 'May 1',
  'the visitation of the virgin mary to elizabeth and zechariah': 'May 31',
  'barnabas the apostle': 'Jun 11',
  'the nativity of john the baptist': 'Jun 24',
  'peter and paul, apostles': 'Jun 29',
  'mary magdalene': 'Jul 22',
  'james the elder, apostle': 'Jul 25',
  'the transfiguration of our lord jesus christ': 'Aug 6',
  'the virgin mary, mother of our lord jesus christ': 'Aug 15',
  'bartholomew the apostle': 'Aug 24',
  'holy cross day': 'Sep 14',
  'matthew, apostle and evangelist': 'Sep 21',
  'holy michael and all angels': 'Sep 29',
  'luke the evangelist and companion of paul': 'Oct 18',
  'james of jerusalem, bishop and martyr, brother of our lord': 'Oct 23',
  'simon and jude, apostles': 'Oct 28',
  "all saints' day": 'Nov 1',
  'andrew the apostle': 'Nov 30',
  'thomas the apostle': 'Dec 21',
  'stephen, deacon and martyr': 'Dec 26',
  'john, apostle and evangelist': 'Dec 27',
  'the holy innocents': 'Dec 28',
};

function feast1979(commemoration) {
  if (!commemoration?.name) return null;
  const name = commemoration.name
    .replace(/<[^>]*>/g, '')
    .replace(/^Eve of\s+/i, '')
    .replace(/\u2019/g, "'")
    .trim()
    .toLowerCase();
  if (name.includes('thanksgiving day')) return 'thanksgiving';
  return FEASTS_2019[name] || null;
}

/*
  The 1979 holy day kept today and the one whose eve is kept this evening,
  from the office response's calendar_day (the BCP 2019 calendar).
*/
export function feastsFromCalendar(calendarDay) {
  return {
    feast: feast1979(calendarDay?.commemorations?.[0]),
    eveningFeast: feast1979(calendarDay?.evening_commemorations?.[0]),
  };
}

function split(lessons) {
  if (lessons.morning || lessons.evening) {
    return [lessons.morning || null, lessons.evening || null];
  }
  return [null, null];
}

function threeReadings(number, lessons, other, office, once) {
  const gospel = lessons.gospel || lessons.third;
  if (once) return [lessons.first, lessons.second, gospel].filter(Boolean);
  if (office === 'mp') {
    const second = number === 1 || !gospel ? lessons.second : gospel;
    return [lessons.first, second].filter(Boolean);
  }
  let otherFirst = null;
  if (other) {
    const [morning] = split(other.lessons);
    otherFirst = (morning || other.lessons).first;
  }
  const last = number === 1 || !lessons.second ? gospel : lessons.second;
  return [otherFirst, last].filter(Boolean);
}

function fromEntry(number, entry, other, office, once) {
  const when = office === 'mp' ? 'morning' : 'evening';
  const [morning, evening] = split(entry.lessons);
  let explicit = office === 'mp' ? morning : evening;
  if (!morning && !evening && !entry.psalms.morning) explicit = entry.lessons;
  let lessons;
  if (explicit && office === 'mp' && explicit.second && explicit.gospel) {
    lessons = threeReadings(number, explicit, other, office, once);
  } else if (explicit) {
    lessons = ['first', 'second', 'gospel']
      .map((k) => explicit[k])
      .filter(Boolean);
  } else if (morning || evening) {
    lessons = threeReadings(number, morning || evening, other, office, once);
  } else {
    lessons = threeReadings(number, entry.lessons, other, office, once);
  }
  return {
    title: entry.title || '',
    psalms: entry.psalms[when] || [],
    lessons,
  };
}

/*
  feast and eveningFeast ("Nov 30", or "thanksgiving") come from the BCP 2019
  calendar (feastsFromCalendar), as on the server.
*/
export function appointed(
  date,
  office,
  once = false,
  { feast = null, eveningFeast = null } = {}
) {
  const number = yearNumber(date);
  const otherNumber = number === 1 ? 2 : 1;
  if (
    office === 'ep' &&
    eveningFeast &&
    eveningFeast !== feast &&
    eveningFeast !== 'thanksgiving'
  ) {
    const eve = eveOf(eveningFeast);
    if (eve) return fromEntry(number, eve, null, office, once);
  }
  if (feast) {
    const entry =
      feast === 'thanksgiving'
        ? data.holy_days.find((e) => e.title === 'Thanksgiving Day')
        : holyDayOn(feast);
    if (entry) return fromEntry(number, entry, null, office, once);
  }
  const [morningKey, eveningKey] = temporalKeys(date);
  if (office === 'ep' && eveningKey) {
    const entry = find(number, eveningKey);
    if (entry && (entry.lessons.evening || !entry.lessons.morning)) {
      return fromEntry(number, entry, null, office, once);
    }
  }
  const entry = find(number, morningKey) || holyDay(date);
  return fromEntry(number, entry, find(otherNumber, morningKey), office, once);
}

// Citations ---------------------------------------------------------------

function pieces(body, oneChapter) {
  const text = body
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/--/g, '-')
    .replace(/(\d)[ab]\b/g, '$1');
  const tokens = text.match(/\d+|[:\-,;()]/g) || [];
  const out = [];
  let pos = 0;
  let depth = 0;
  let chapter = oneChapter ? 1 : null;
  const peek = (o = 0) => tokens[pos + o];
  const isNum = (t) => t !== undefined && /^\d+$/.test(t);
  while (pos < tokens.length) {
    const token = tokens[pos];
    if (token === '(') depth += 1;
    if (token === ')') depth -= 1;
    if (!isNum(token)) {
      pos += 1;
      continue;
    }
    const number = Number(token);
    pos += 1;
    let verse;
    if (peek() === ':') {
      if (peek(1) === '(') {
        chapter = number;
        pos += 1;
        continue;
      }
      chapter = number;
      verse = Number(peek(1));
      pos += 2;
    } else if (chapter === null) {
      chapter = number;
      verse = null;
    } else {
      verse = number;
    }
    const start = [chapter, verse];
    let end = start;
    if (peek() === '-' && isNum(peek(1))) {
      const second = Number(peek(1));
      pos += 2;
      if (peek() === ':') {
        end = [second, Number(peek(1))];
        chapter = second;
        pos += 2;
      } else if (verse === null) {
        end = [second, null];
        chapter = second;
      } else {
        end = [chapter, second];
      }
    }
    out.push({ start, end, optional: depth > 0 });
  }
  return out;
}

const later = (a, b) =>
  a[0] > b[0] || (a[0] === b[0] && a[1] >= b[1]) ? a : b;

function merge(ranges) {
  const merged = [];
  for (const r of ranges) {
    const last = merged[merged.length - 1];
    if (
      last &&
      last.end[1] !== null &&
      r.start[1] !== null &&
      r.start[0] === last.end[0] &&
      r.start[1] <= last.end[1] + 1
    ) {
      last.end = later(last.end, r.end);
    } else {
      merged.push({ start: r.start, end: r.end });
    }
  }
  return merged;
}

export function passage(citation, abbreviated = false) {
  const match = citation.trim().match(/^(\d\s)?([A-Za-z]+)\s*(.*)$/);
  const book = BOOKS[(match[1] || '') + match[2]];
  const one = ONE_CHAPTER.has(book);
  const all = pieces(match[3], one);
  const kept = all.filter((p) => !(abbreviated && p.optional));
  const ranges = merge(kept.length ? kept : all);
  let chapter = null;
  const parts = ranges.map(({ start, end }, i) => {
    let text;
    if (start[1] === null) {
      text = same2(start, end) ? `${start[0]}` : `${start[0]}-${end[0]}`;
    } else if (one) {
      text = same2(start, end) ? `${start[1]}` : `${start[1]}-${end[1]}`;
    } else {
      text =
        start[0] === chapter && i > 0
          ? `${start[1]}`
          : `${start[0]}:${start[1]}`;
      if (!same2(start, end)) {
        text += end[0] === start[0] ? `-${end[1]}` : `-${end[0]}:${end[1]}`;
      }
    }
    chapter = end[0];
    return text;
  });
  return `${book} ${parts.join(', ')}`;
}

function same2(a, b) {
  return a[0] === b[0] && a[1] === b[1];
}

export function psalmList(citations) {
  const required = citations.filter((c) => !c.trim().startsWith('['));
  return (required.length ? required : citations).map((c) => {
    const text = c
      .trim()
      .replace(/[[\]]/g, '')
      .replace(/\u2013/g, '-');
    if (!text.includes(':')) return { number: Number(text) };
    const [number, verses] = text.split(':');
    const nums = verses.match(/\d+/g).map(Number);
    return {
      number: Number(number),
      from: Math.min(...nums),
      to: Math.max(...nums),
    };
  });
}

// The app -----------------------------------------------------------------

export function serverHasLectionary(available) {
  return (available || []).some(
    (s) =>
      s.name === 'alternative_lectionaries' && !s.uuid?.startsWith('test-site-')
  );
}

// As in office/migrations/0040_lectionary_1979.py.
const OFFICE_OPTIONS = [
  [
    '2019 Lectionary',
    '2019',
    'The psalms and readings of the 2019 Book of Common Prayer, by the Psalter Cycle and Reading Cycle above',
  ],
  [
    '1979 Lectionary, Two Readings',
    '1979-2',
    'The two-year Daily Office Lectionary of the 1979 Book of Common Prayer, with two of the day’s three readings, as its rubric directs when both Morning and Evening Prayer are said',
  ],
  [
    '1979 Lectionary, Three Readings',
    '1979-3',
    'The two-year Daily Office Lectionary of the 1979 Book of Common Prayer, with all three of the day’s readings, for when only one of Morning and Evening Prayer is said',
  ],
];

const SETTINGS = [
  [
    'alternative_lectionaries',
    'Alternative Lectionaries',
    'Use the lectionary of the 2019 Book of Common Prayer at every office, or choose another lectionary for Morning, Midday and Evening Prayer, each on its own, such as the two-year Daily Office Lectionary of the 1979 Book of Common Prayer.',
    [
      [
        'Off',
        'off',
        'The psalms and readings of the 2019 Book of Common Prayer at every office, as set above',
      ],
      ['On', 'on', 'Choose the lectionary for each office below'],
    ],
  ],
  [
    'morning_prayer_lectionary',
    'Morning Prayer Lectionary',
    'The psalms and readings at Morning Prayer.',
    OFFICE_OPTIONS,
  ],
  [
    'midday_prayer_lectionary',
    'Midday Prayer Lectionary',
    'The reading at Midday Prayer.',
    [
      [
        '2019 Prayer Book',
        '2019',
        'One of the short passages of Scripture printed in Midday Prayer in the 2019 Book of Common Prayer',
      ],
      // As in office/migrations/0042_midday_lectionary_aelfric.py.
      [
        'Saint Aelfric Customary, by the Week',
        'aelfric-week',
        'The three short passages printed in Midday Prayer in the 2019 Book of Common Prayer, divided across the week as the <a href="https://saint-aelfric-customary.org/customary-midday-prayer/" target="_blank" rel="noopener noreferrer">Saint Aelfric Customary</a> directs: John 12:31-32 on Saturday and Sunday, 2 Corinthians 5:17-18 from Monday to Wednesday, and Malachi 1:11 on Thursday and Friday',
      ],
      [
        'Saint Aelfric Customary Supplemental Lectionary',
        'aelfric-supplement',
        'The Supplemental Lectionary of the <a href="https://saint-aelfric-customary.org/customary-midday-prayer/" target="_blank" rel="noopener noreferrer">Saint Aelfric Customary</a>: a reading for each date, with lessons for the chief holy days, from the books and chapters that the Daily Office Lectionary of the 2019 Book of Common Prayer leaves out, among them much of the Apocrypha. Days without one take the three short passages divided across the week as the Customary directs.',
      ],
      [
        'Midday Supplement to the 1979 Lectionary',
        '1979-supplement',
        'Readings, Monday to Saturday, of every part of the Bible and the Apocrypha that the 1979 Daily Office Lectionary leaves out, so that, read beside it at Morning and Evening Prayer, you read the entire Bible in two years (<a href="/midday-supplement-1979">see the readings</a>). Sundays, and the few days without a supplementary reading, take the three short passages divided across the week as the <a href="https://saint-aelfric-customary.org/customary-midday-prayer/" target="_blank" rel="noopener noreferrer">Saint Aelfric Customary</a> directs.',
      ],
    ],
  ],
  // As in office/migrations/0041_midday_prayer_psalms.py.
  [
    'midday_prayer_psalms',
    'Midday Prayer Psalms',
    'The psalms at Midday Prayer.',
    [
      [
        '2019 Prayer Book',
        '2019',
        'The four psalms printed in Midday Prayer in the 2019 Book of Common Prayer (Psalms 119:105-112, 121, 124 and 126), every day',
      ],
      [
        'Saint Aelfric Customary',
        'aelfric',
        'A two-week cycle from the <a href="https://saint-aelfric-customary.org/customary-midday-prayer/" target="_blank" rel="noopener noreferrer">Saint Aelfric Customary</a>: in Advent, Lent and on Ember and Rogation Days, Psalm 119 by sections with Psalm 19, and Psalms 124 and 126 on Sundays; at Christmas, Easter and Whitsun and on Principal Feasts and Holy Days, the Psalms of Ascent (120 to 133); at other times, one psalm a day from Midday Prayer, or Psalm 67, 130 or 19',
      ],
    ],
  ],
  [
    'evening_prayer_lectionary',
    'Evening Prayer Lectionary',
    'The psalms and readings at Evening Prayer.',
    OFFICE_OPTIONS,
  ],
  [
    'lectionary_1979_psalms',
    'Psalms with the 1979 Lectionary',
    'The psalms at an office that uses the 1979 lectionary.',
    [
      [
        '1979 Psalms',
        '1979',
        'The psalms the 1979 lectionary appoints for the day',
      ],
      [
        'Psalter Cycle',
        'cycle',
        'The psalms of the 60- or 30-day Psalter Cycle above',
      ],
    ],
  ],
];

const STRING_ORDER = [
  'alternative_lectionaries',
  'morning_prayer_lectionary',
  'midday_prayer_lectionary',
  'evening_prayer_lectionary',
  'lectionary_1979_psalms',
  'midday_prayer_psalms',
];

export function withLectionarySettings(available) {
  if (!Array.isArray(available) || serverHasLectionary(available)) {
    return available;
  }
  const psalter = available.find((s) => s.name === 'psalter');
  if (!psalter) return available;
  const daily = available.filter(
    (s) => s.site === psalter.site && s.setting_type === psalter.setting_type
  );
  const order = Math.max(...daily.map((s) => s.order ?? 0));
  const stringOrder = Math.max(
    ...available.map((s) => s.setting_string_order || 0)
  );
  return [
    ...available.filter((s) => !s.uuid?.startsWith('test-site-')),
    ...SETTINGS.map(([name, title, description, options], index) => ({
      ...psalter,
      uuid: `test-site-${name}`,
      name,
      title,
      description,
      // After the other Daily Office settings, as the migration places them.
      order: order + 1 + index,
      // Midday Prayer Psalms came later: appended, so older links still read.
      setting_string_order: stringOrder + 1 + STRING_ORDER.indexOf(name),
      ui_category: null,
      ui_priority: null,
      ui_keywords: [],
      ui_help_short: null,
      options: options.map(([optionName, value, optionDescription], i) => ({
        uuid: `test-site-${name}-${value}`,
        name: optionName,
        description: optionDescription,
        value,
        order: i,
        abbreviation: 'ABCD'[i],
      })),
    })),
  ];
}

/*
  Settings saved with the test site's first version of this stand-in (the
  1979 lectionary in the Psalter Cycle and a Daily Office Lectionary setting),
  in the settings that replaced them, or null when there is nothing to move.
*/
export function migratedLectionarySettings(settings) {
  if (!settings) return null;
  const psalms = settings.psalter === '1979';
  const readings = settings.daily_office_lectionary === '1979';
  if (!psalms && !('daily_office_lectionary' in settings)) return null;
  const next = { ...settings };
  delete next.daily_office_lectionary;
  if (psalms) next.psalter = '60';
  if (readings) {
    // Its Two Year cycle read all three lessons at each office.
    const choice = settings.reading_cycle === '2' ? '1979-3' : '1979-2';
    next.alternative_lectionaries = 'on';
    next.morning_prayer_lectionary = choice;
    next.evening_prayer_lectionary = choice;
    next.midday_prayer_lectionary = '1979-supplement';
    next.lectionary_1979_psalms = psalms ? '1979' : 'cycle';
  }
  return next;
}

// The lectionary chosen for an office (office/lectionary_1979.py chosen).
function chosen(settings, office) {
  if (settings.alternative_lectionaries !== 'on') return '2019';
  const name = {
    mp: 'morning_prayer_lectionary',
    midday: 'midday_prayer_lectionary',
    ep: 'evening_prayer_lectionary',
  }[office];
  return settings[name] || '2019';
}

const line = (content, line_type, extra = {}) => ({
  content,
  line_type,
  indented: false,
  preface: null,
  ...extra,
});

// Scripture.BIBLE_TRANSLATIONS and OfficeDay.TRANSLATION_FALLBACKS (office/models.py).
const BIBLE_TRANSLATIONS = new Set([
  'esv',
  'kjv',
  'rsv',
  'nrsvce',
  'nabre',
  'niv',
  'nasb',
  'coverdale',
  'renewed_coverdale',
  'cuvs',
  'cuv',
  'sigao',
  'znsigao',
  'nvi',
  'rv1960',
]);
const TRANSLATION_FALLBACKS = {
  cuvs: 'znsigao',
  cuv: 'sigao',
  esv: 'nrsvce',
  niv: 'nrsvce',
  nasb: 'nrsvce',
  sigao: 'nrsvce',
  znsigao: 'nrsvce',
  nvi: 'nrsvce',
  rv1960: 'nvi',
};

/*
  The passage API's versions to try, in the order the server falls back for its
  own readings (scripture_translation in office/alternate_readings.py; the
  import_scripture command fills the KJV's Apocrypha from "av"). The ESV comes
  from the server's ESV files (esv_xml), which have every book. The other
  versions are fetched from Bible Gateway or Oremus as they are asked for, and
  those sites sometimes fail; the server reads its stored copies, so last of all
  comes the ESV, which is always there.
*/
export function bibleSources(translation) {
  const chosen = String(translation || '').toLowerCase();
  const t = BIBLE_TRANSLATIONS.has(chosen) ? chosen : 'esv';
  const order = t === 'kjv' ? ['kjv', 'av'] : [t];
  order.push(TRANSLATION_FALLBACKS[t] || 'nrsvce', 'nrsvce', 'esv');
  return [...new Set(order.map((s) => (s === 'esv' ? 'esv_xml' : s)))];
}

/*
  A citation such as "Sirach 1:1-10, 18-27" as the passages the server fetches
  one by one (break_apart_passages in import_scripture): "Sirach 1:1-10",
  "Sirach 1:18-27".
*/
export function citationParts(passageText) {
  const [, book, rest] = passageText.match(/^(.*?[A-Za-z])\s+(\d.*)$/);
  let chapter = null;
  return rest.split(/,\s*/).map((piece) => {
    const text =
      !piece.includes(':') && chapter ? `${chapter}:${piece}` : piece;
    const chapters = [...piece.matchAll(/(\d+):/g)];
    if (chapters.length) chapter = chapters[chapters.length - 1][1];
    return `${book} ${text}`;
  });
}

const passageCache = new Map();
function fetchPassage(apiUrl, text, source) {
  const key = `${source}|${text}`;
  if (!passageCache.has(key)) {
    const request = window
      .fetch(`${apiUrl}api/v1/bible/${encodeURIComponent(text)}/${source}`)
      .then(async (response) => {
        if (!response.ok) throw new Error(`${source} ${response.status}`);
        const json = await response.json();
        if (!json.text?.trim()) throw new Error(`${source}: no text`);
        return json.html.trim();
      });
    // A failure (Bible Gateway is sometimes down) is tried again next time.
    request.catch(() => passageCache.delete(key));
    passageCache.set(key, request);
  }
  return passageCache.get(key);
}

const VERSE_NUMBER_CLASSES = ['versenum', 'verse-num', 'verse-number'];

/*
  As ReadingModule.remove_headings_if_needed: verse 1 in place of an opening
  chapter number (Scripture.without_opening_chapter_number), and no headings
  unless they are turned on (Scripture.no_headings).
*/
export function cleanReading(html, settings) {
  const doc = new window.DOMParser().parseFromString(
    `<div>${html}</div>`,
    'text/html'
  );
  const root = doc.body.firstElementChild;
  for (const tag of root.querySelectorAll('*')) {
    if (VERSE_NUMBER_CLASSES.some((c) => tag.classList.contains(c))) break;
    if (tag.classList.contains('chapternum')) {
      const verse = doc.createElement('sup');
      verse.className = 'versenum';
      verse.textContent = '1 ';
      tag.replaceWith(verse);
      break;
    }
  }
  if (settings.reading_headings !== 'on') {
    root.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach((h) => h.remove());
  }
  return root.innerHTML;
}

async function bibleText(passageText, settings, apiUrl) {
  const parts = citationParts(passageText);
  let error;
  for (const source of bibleSources(settings.bible_translation)) {
    try {
      const html = await Promise.all(
        parts.map((part) => fetchPassage(apiUrl, part, source))
      );
      return cleanReading(html.join(' '), settings);
    } catch (e) {
      error = e;
    }
  }
  throw error;
}

// How the server announces each book (office/utils.py books).
const ANNOUNCED = {
  Acts: ['the Acts of the Apostles', false],
  'Additions to Esther': ['the Book of Esther', false],
  'Bel and the Dragon': ['Bel and the Dragon', false],
  'I Chronicles': ['the First Book of Chronicles', false],
  'I Esdras': ['the First Book of Esdras', false],
  'II Maccabees': ['the Second Book of the Maccabees', false],
  'Letter of Jeremiah': ['the Letter of Jeremiah', true],
  'Prayer of Azariah': ['Prayer of Azariah', true],
  'Prayer of Manasseh': ['Prayer of Manasseh', true],
  'Song of Songs': ['the Song of Songs', false],
  Tobit: ['the Book of Tobit', false],
  Amos: ['the Prophet Amos', false],
  Baruch: ['the Book of Baruch the Prophet', false],
  Colossians: ['the Epistle of St. Paul to the Colossians', false],
  Daniel: ['the Prophet Daniel', false],
  Deuteronomy: ['the Book of Deuteronomy', false],
  Ecclesiastes: ['the Book of Ecclesiastes', false],
  Ephesians: ['the Epistle of St. Paul to the Ephesians', false],
  Esther: ['the Book of Esther', false],
  Exodus: ['the Book of Exodus', false],
  Ezekiel: ['the Prophet Ezekiel', false],
  Ezra: ['the Book of Ezra', false],
  Galatians: ['the Epistle of St. Paul to the Galatians', false],
  Genesis: ['the Book of Genesis', false],
  Habakkuk: ['the Prophet Habakkuk', false],
  Haggai: ['the Prophet Haggai', false],
  Hebrews: ['the Epistle to the Hebrews', false],
  Hosea: ['the Prophet Hosea', false],
  'I Corinthians': ["St. Paul's First Epistle to the Corinthians", false],
  'I John': ['the First Epistle of St. John', false],
  'I Kings': ['the First Book of Kings', false],
  'I Maccabees': ['the First Book of the Maccabees', false],
  'I Peter': ['the First Epistle of St. Peter', false],
  'I Samuel': ['the First Book of Samuel', false],
  'I Thessalonians': ["St. Paul's First Epistle to the Thessalonians", false],
  'I Timothy': ["St. Paul's First Epistle to St. Timothy", false],
  'II Chronicles': ['the Second Book of Chronicles', false],
  'II Corinthians': ["St. Paul's Second Epistle to the Corinthians", false],
  'II Esdras': ['the Second Book of Esdras', false],
  'II John': ['the Second Epistle of St. John', true],
  'II Kings': ['the Second Book of Kings', false],
  'II Peter': ['the Second Epistle of St. Peter', false],
  'II Samuel': ['the Second Book of Samuel', false],
  'II Thessalonians': ["St. Paul's Second Epistle to the Thessalonians", false],
  'II Timothy': ["St. Paul's Second Epistle to St. Timothy", false],
  'III John': ['the Third Epistle of St. John', true],
  Isaiah: ['the Prophet Isaiah', false],
  James: ['the Epistle of St. James', false],
  Jeremiah: ['the Book of Jeremiah', false],
  Job: ['the Book of Job', false],
  Joel: ['the Prophet Joel', false],
  John: ['the Gospel of our Lord Jesus Christ according to St. John', false],
  Jonah: ['the Prophet Jonah', false],
  Joshua: ['the Book of Joshua', false],
  Jude: ['the Epistle of St. Jude', true],
  Judges: ['the Book of Judges', false],
  Judith: ['the Book of Judith', false],
  Lamentations: ['the Lamentations of Jeremiah', false],
  Leviticus: ['the Book of Leviticus', false],
  Luke: ['the Gospel of our Lord Jesus Christ according to St. Luke', false],
  Malachi: ['the Prophet Malachi', false],
  Mark: ['the Gospel of our Lord Jesus Christ according to St. Mark', false],
  Matthew: [
    'the Gospel of our Lord Jesus Christ according to St. Matthew',
    false,
  ],
  Micah: ['the Prophet Micah', false],
  Nahum: ['the Prophet Nahum', false],
  Nehemiah: ['the Book of Nehemiah', false],
  Numbers: ['the Book of Numbers', false],
  Obadiah: ['the Prophet Obadiah', true],
  Philemon: ["St. Paul's Epistle to Philemon", true],
  Philippians: ['the Epistle of St. Paul to the Philippians', false],
  Proverbs: ['Proverbs', false],
  Revelation: ['the Revelation of Our Lord Jesus Christ to St. John', false],
  Romans: ["St. Paul's Epistle to the Romans", false],
  Ruth: ['the Book of Ruth', false],
  Sirach: ['Ecclesiasticus, the Wisdom of Jesus Son of Sirach', false],
  Titus: ["St. Paul's Epistle to St. Titus", false],
  Wisdom: ['the Wisdom of Solomon', false],
  Zechariah: ['the Prophet Zechariah', false],
  Zephaniah: ['the Prophet Zephaniah', false],
};

const ONES = [
  '',
  'first',
  'second',
  'third',
  'fourth',
  'fifth',
  'sixth',
  'seventh',
  'eighth',
  'ninth',
  'tenth',
  'eleventh',
  'twelfth',
  'thirteenth',
  'fourteenth',
  'fifteenth',
  'sixteenth',
  'seventeenth',
  'eighteenth',
  'nineteenth',
];
const CARDINAL = [
  '',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
];
const TENS = [
  '',
  '',
  'twenty',
  'thirty',
  'forty',
  'fifty',
  'sixty',
  'seventy',
  'eighty',
  'ninety',
];
const TENTHS = [
  '',
  '',
  'twentieth',
  'thirtieth',
  'fortieth',
  'fiftieth',
  'sixtieth',
  'seventieth',
  'eightieth',
  'ninetieth',
];

// num2words(n, ordinal=True), as the server says chapter and verse numbers.
function ordinal(n) {
  if (n >= 100) {
    const rest = n % 100;
    const hundreds = `${CARDINAL[Math.floor(n / 100)]} hundred`;
    return rest ? `${hundreds} and ${ordinal(rest)}` : `${hundreds}th`;
  }
  if (n < 20) return ONES[n];
  const tens = Math.floor(n / 10);
  const one = n % 10;
  return one ? `${TENS[tens]}-${ONES[one]}` : TENTHS[tens];
}

// passage_to_citation (office/utils.py) for an English office.
export function announcement(passageText) {
  const [, book, chapter, verse] = passageText.match(
    /^((?:I{1,3} )?[A-Za-z ]+?)\s+(\d+)(?::(\d+))?/
  );
  if (book === 'Susanna') {
    return 'The Book of Daniel, beginning with thirteenth chapter, the first verse, the Story of Susanna';
  }
  const [name, oneChapter] = ANNOUNCED[book] || [book, false];
  if (oneChapter) {
    return `A reading from ${name}, beginning with the ${ordinal(Number(chapter))} verse`;
  }
  return `A reading from ${name}, beginning with the ${ordinal(Number(chapter))} chapter, the ${ordinal(Number(verse || 1))} verse`;
}

async function passageLines(text, settings, apiUrl) {
  const book = text.replace(/\s+\d.*$/, '');
  const apocrypha = APOCRYPHA.has(book);
  let body;
  try {
    body = line(await bibleText(text, settings, apiUrl), 'html');
  } catch {
    body = line('The text of this reading could not be loaded.', 'rubric');
  }
  return [
    line(text, 'subheading'),
    line(announcement(text), 'reader'),
    line('', 'spacer'),
    body,
    line('', 'spacer'),
    line(
      apocrypha ? 'Here ends the Reading.' : 'The Word of the Lord.',
      'reader'
    ),
    ...(apocrypha ? [] : [line('Thanks be to God.', 'congregation')]),
  ];
}

async function readingLines(citation, settings, apiUrl) {
  return passageLines(
    passage(citation, settings.reading_length === 'abbreviated'),
    settings,
    apiUrl
  );
}

const MIDDAY = new Map(
  [
    [1, 'year_one'],
    [2, 'year_two'],
  ].flatMap(([number, key]) =>
    middayData[key].map((entry) => [
      `${number}|${entry.week}|${entry.day}`,
      entry.passages,
    ])
  )
);

/*
  The supplementary Midday passages for the day (office/lectionary_1979.py
  midday), or none: Sundays and the weeks some years skip have none.
*/
export function middayPassages(date) {
  const [key] = temporalKeys(date);
  return MIDDAY.get(`${yearNumber(date)}|${key[0]}|${key[1]}`) || [];
}

/*
  The Midday reading by the Midday Prayer Lectionary (office/midday_readings.py):
  a supplementary reading of the 1979 lectionary or of the Saint Aelfric
  Customary, or else, with either of those or the Customary's weekly division,
  the short passage the Customary appoints for the day of the week.
*/
async function withMidday1979(modules, date, settings, apiUrl) {
  const choice = chosen(settings, 'midday');
  const module = modules.find((m) => m.name === 'Scripture');
  if (choice === '2019' || !module) return null;
  const day = isoDate(date);
  const passages =
    choice === '1979-supplement'
      ? middayPassages(day)
      : choice === 'aelfric-supplement'
        ? aelfricSupplement(day)
        : [];
  if (!passages.length) return withShortPassage(modules, module, day, settings);
  const lines = [line('The Reading', 'heading')];
  for (const text of passages)
    lines.push(...(await passageLines(text, settings, apiUrl)));
  lines.push(line('A meditation, silent or spoken, may follow.', 'rubric'));
  return modules.map((m) => (m === module ? { ...m, lines } : m));
}

// The server's short passage swapped for the one the Customary appoints.
function withShortPassage(modules, module, day, settings) {
  const passage = SHORT_PASSAGES[aelfricPassage(day)];
  const citation = module.lines.findIndex((l) => l.line_type === 'citation');
  if (citation < 1 || module.lines[citation].content === passage.citation)
    return null;
  const text =
    settings.language_style === 'traditional'
      ? passage.traditional
      : passage.sentence;
  const lines = module.lines.map((l, i) => {
    if (i === citation - 1) return { ...l, content: text, audio_id: null };
    if (i === citation)
      return { ...l, content: passage.citation, audio_id: null };
    return l;
  });
  return modules.map((m) => (m === module ? { ...m, lines } : m));
}

// The Midday Prayer Psalms setting (middayPsalmsFallback.js).
async function withMiddayPsalms(modules, date, settings, apiUrl, calendarDay) {
  const psalms = middayPsalms(settings, isoDate(date), calendarDay);
  const module = modules.find((m) => m.name === 'Psalms');
  if (!psalms || !module) return null;
  const gloria = module.lines.findIndex((l) =>
    /^Glory be to the Father/.test(l.content || '')
  );
  const tail = gloria > 0 ? module.lines.slice(gloria) : [];
  const lines = [
    line('The Psalms', 'heading'),
    ...(await psalmLines(psalmList(psalms.split(',')), settings, apiUrl)),
    ...tail,
  ];
  return modules.map((m) => (m === module ? { ...m, lines } : m));
}

const psalmCache = new Map();
async function psalm(number, apiUrl) {
  if (!psalmCache.has(number)) {
    psalmCache.set(
      number,
      window.fetch(`${apiUrl}api/v1/psalms/${number}/`).then((r) => r.json())
    );
  }
  return psalmCache.get(number);
}

async function psalmLines(citations, settings, apiUrl) {
  const traditional = settings.psalm_translation === 'traditional';
  const lines = [];
  for (const { number, from, to } of citations) {
    const data = await psalm(number, apiUrl);
    const verses = data.verses.filter(
      (v) => !from || (v.number >= from && v.number <= to)
    );
    lines.push(
      line(`Psalm ${number}${from ? `:${from}-${to}` : ''}`, 'heading'),
      line(data.latin_title, 'subheading')
    );
    for (const v of verses) {
      if (v.section_heading) {
        lines.push(
          line(v.section_heading, 'subheading', { psalm_section: true })
        );
      }
      const first = traditional ? v.first_half_tle : v.first_half;
      const second = traditional ? v.second_half_tle : v.second_half;
      lines.push(
        line(`${first} *`, 'leader', {
          indented: 'hangingIndent',
          preface: v.number,
        }),
        line(second, 'leader', { indented: 'indent' })
      );
    }
  }
  return lines;
}

function isoDate(date) {
  return day(date.getFullYear(), date.getMonth() + 1, date.getDate());
}

/*
  The modules with the 1979 psalms and lessons, or null when nothing changes.
*/
export async function withLectionary1979(
  modules,
  { office, date, settings, apiUrl, available, calendarDay }
) {
  if (serverHasLectionary(available)) return null;
  if (office === 'midday_prayer' && Array.isArray(modules)) {
    const withPsalms = await withMiddayPsalms(
      modules,
      date,
      settings,
      apiUrl,
      calendarDay
    );
    const withReading = await withMidday1979(
      withPsalms || modules,
      date,
      settings,
      apiUrl
    );
    return withReading || withPsalms;
  }
  const which = { morning_prayer: 'mp', evening_prayer: 'ep' }[office];
  if (!which || !Array.isArray(modules)) return null;
  const choice = chosen(settings, which);
  if (!['1979-2', '1979-3'].includes(choice)) return null;
  const psalms = settings.lectionary_1979_psalms !== 'cycle';
  const once = choice === '1979-3';
  const appointedDay = appointed(
    isoDate(date),
    which,
    once,
    feastsFromCalendar(calendarDay)
  );
  const replaced = modules.map((m) => ({ ...m }));
  // Sundays and holy days keep the Mass readings when those are chosen
  // (the server sends a Third Lesson only then).
  const massDay =
    settings.lectionary === 'mass-readings' &&
    replaced.some((m) => m.name === 'Third Reading' && m.lines?.length);
  for (const [index, name] of [
    [0, 'First Reading'],
    [1, 'Second Reading'],
  ]) {
    const module = replaced.find((m) => m.name === name);
    if (!module || massDay) continue;
    const citation = appointedDay.lessons[index];
    if (!citation) continue;
    module.lines = [
      module.lines[0],
      ...(await readingLines(citation, settings, apiUrl)),
    ];
  }
  // With three readings, the third.
  const third = appointedDay.lessons[2];
  if (third && !massDay) {
    const lines = [
      line('The Third Lesson', 'heading'),
      ...(await readingLines(third, settings, apiUrl)),
    ];
    const existing = replaced.find((m) => m.name === 'Third Reading');
    if (existing) {
      existing.lines = lines;
    } else {
      const after = replaced.findIndex((m) => m.name === 'Second Canticle');
      replaced.splice(after + 1, 0, { name: 'Third Reading', lines });
    }
  }
  if (psalms) {
    const module = replaced.find((m) => m.name === 'Psalms');
    if (module) {
      let citations = appointedDay.psalms;
      if (which === 'mp' && citations[0] === '95')
        citations = citations.slice(1);
      const list = psalmList(citations);
      const gloria = module.lines.findIndex((l) =>
        /^Glory be to the Father/.test(l.content || '')
      );
      const tail = gloria > 0 ? module.lines.slice(gloria - 1) : [];
      module.lines = [
        line(
          list.length > 1 ? 'The Psalms Appointed' : 'The Psalm Appointed',
          'heading'
        ),
        line('1979 Daily Office Lectionary', 'subheading'),
        ...(await psalmLines(list, settings, apiUrl)),
        ...tail,
      ];
    }
  }
  return replaced;
}
