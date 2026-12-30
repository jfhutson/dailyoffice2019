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
import { hasEucharistLessons } from './principalLiturgyFallback';
import {
  CUSTOMARY,
  MIDDAY as MIDDAY_2019,
  OFFICE_1979,
  rowName,
  sourced,
  withDay,
  yearName,
} from './readingSources';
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
const CHRISTMAS_EVE = ['Week of 4 Advent', 'Dec 24'];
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
export const APOCRYPHA = new Set([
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

export function easter(year) {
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

export function advent(year) {
  const christmas = day(year, 12, 25);
  const back = christmas.getUTCDay() || 7;
  return addDays(christmas, -back - 21);
}

export function yearNumber(date) {
  const y = date.getUTCFullYear();
  const churchYear = date >= advent(y) ? y + 1 : y;
  return churchYear % 2 ? 1 : 2;
}

export function proper(sunday) {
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
  if (md === 1224) {
    return name === 'Sunday'
      ? [['Week of 4 Advent', name], CHRISTMAS_EVE]
      : [CHRISTMAS_EVE, null];
  }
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

// The evening-only entry for the eve of the feast on that date, if any: its
// own, or that of every apostle and evangelist (lectionary_1979.py eve_of).
function eveOf(dayLabel) {
  const [month, date] = dayLabel.split(' ');
  const feast = day(2001, MONTHS.indexOf(month) + 1, Number(date));
  const eve = label(addDays(feast, -1));
  const own = data.holy_days.find(
    (e) => e.day === eve && e.title.startsWith('Eve of')
  );
  if (own) return own;
  const feastTitle = holyDayOn(dayLabel)?.title || '';
  if (!/Apostle|Evangelist/.test(feastTitle)) return null;
  const entry = data.holy_days.find(
    (e) => e.title === 'Eves of Apostles and Evangelists'
  );
  const lessons = { ...entry.lessons.evening };
  // "Except on the Eve of St. Thomas"
  if (dayLabel === 'Dec 21') lessons.first = lessons.altFirst;
  return {
    ...entry,
    title: `Eve of ${feastTitle}`,
    lessons: { evening: lessons },
  };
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
  'independence day (united states)': 'Jul 4',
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
  // Good Friday marks one Gospel for the morning and another for the evening.
  const gospel =
    (office === 'ep' && lessons.eveningGospel) ||
    lessons.gospel ||
    lessons.third;
  if (once) return [lessons.first, lessons.second, gospel].filter(Boolean);
  // Holy Saturday marks its second reading for the morning and its third for
  // the evening, in both years.
  const inOrder = number === 1 || Boolean(lessons.third);
  if (office === 'mp') {
    const second = inOrder || !gospel ? lessons.second : gospel;
    return [lessons.first, second].filter(Boolean);
  }
  let otherFirst = null;
  if (other) {
    const [morning] = split(other.lessons);
    otherFirst = (morning || other.lessons).first;
  }
  const last = inOrder || !lessons.second ? gospel : lessons.second;
  return [otherFirst, last].filter(Boolean);
}

// Where an entry's psalms and lessons come from (lectionary_1979.py _source).
function sourceOf(number, entry, occasion) {
  const table = occasion ? 'Holy Days' : yearName(number);
  return withDay(
    `${OFFICE_1979}, ${table}`,
    entry.title || rowName(entry.week, entry.day)
  );
}

function fromEntry(number, entry, other, office, once, occasion = '') {
  const when = office === 'mp' ? 'morning' : 'evening';
  const [morning, evening] = split(entry.lessons);
  let explicit = office === 'mp' ? morning : evening;
  if (!morning && !evening && !entry.psalms.morning) explicit = entry.lessons;
  let lessons;
  let borrows = true;
  if (explicit && office === 'mp' && explicit.second && explicit.gospel) {
    lessons = threeReadings(number, explicit, other, office, once);
  } else if (explicit) {
    lessons = ['first', 'second', 'gospel']
      .map((k) => explicit[k])
      .filter(Boolean);
    borrows = false;
  } else if (morning || evening) {
    lessons = threeReadings(number, morning || evening, other, office, once);
  } else {
    lessons = threeReadings(number, entry.lessons, other, office, once);
  }
  const source = sourceOf(number, entry, occasion);
  const lessonSources = lessons.map(() => source);
  // At Evening Prayer the first lesson is the other year's (threeReadings).
  if (borrows && other && office === 'ep' && !once)
    lessonSources[0] = `${sourceOf(3 - number, other)} (at Evening Prayer the first lesson is the other year’s)`;
  return {
    title: entry.title || '',
    psalms: entry.psalms[when] || [],
    lessons,
    source,
    lessonSources,
    ...(occasion && { occasion }),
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
    if (eve) return fromEntry(number, eve, null, office, once, 'eve');
  }
  if (feast) {
    const entry =
      feast === 'thanksgiving'
        ? data.holy_days.find((e) => e.title === 'Thanksgiving Day')
        : holyDayOn(feast);
    if (entry) return fromEntry(number, entry, null, office, once, 'feast');
  }
  const [morningKey, eveningKey] = temporalKeys(date);
  if (office === 'ep' && eveningKey) {
    const entry = find(number, eveningKey);
    if (entry && (entry.lessons.evening || !entry.lessons.morning)) {
      return fromEntry(number, entry, null, office, once);
    }
  }
  let entry = find(number, morningKey) || holyDay(date);
  if (date.getUTCDay() === 6 && entry.psalms.saturday) {
    // "If today is Saturday, use Psalm 136 at Evening Prayer" (pp. 940-941).
    entry = {
      ...entry,
      psalms: { ...entry.psalms, evening: entry.psalms.saturday },
    };
  }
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
  return passageOf(book, match[3], abbreviated);
}

// The same for a book by its full name.
export function passageOf(book, body, abbreviated = false) {
  const one = ONE_CHAPTER.has(book);
  const all = pieces(body, one);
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

// The 1979 table's portions by the verse numbers of the app's psalters, as
// PSALTER_2019 and PSALTER_TRADITIONAL in office/lectionary_1979.py.
const PSALTER_2019 = {
  '18:21-50': '18:21-52',
  '21:1-14': '21:1-13',
  '37:1-18': '37:1-17',
  '37:19-42': '37:18-41',
  '40:1-19': '40:1-21',
  '51:1-20': '51:1-19',
  '63:1-11': '63:1-12',
  '69:1-23': '69:1-22',
  '69:1-38': '69:1-37',
  '78:1-39': '78:1-40',
  '78:40-72': '78:41-73',
  '89:19-52': '89:19-51',
  '105:23-45': '105:23-44',
  '106:19-48': '106:19-46',
  '139:1-23': '139:1-24',
};
const PSALTER_TRADITIONAL = {
  ...PSALTER_2019,
  '89:1-18': '89:1-19',
  '89:1-29': '89:1-30',
  '89:19-52': '89:20-51',
};

export function psalms1979(citations, translation) {
  return psalmList(
    citations,
    translation === 'traditional' ? PSALTER_TRADITIONAL : PSALTER_2019
  );
}

// numbering has the portions ("18:21-50") whose verses the psalter numbers otherwise.
export function psalmList(citations, numbering = {}) {
  const required = citations.filter((c) => !c.trim().startsWith('['));
  return (required.length ? required : citations).map((c) => {
    const text = c
      .trim()
      .replace(/[[\]]/g, '')
      .replace(/\u2013/g, '-');
    if (!text.includes(':')) return { number: Number(text) };
    const [number, verses] = text.split(':');
    const nums = verses.match(/\d+/g).map(Number);
    const portion = `${number}:${Math.min(...nums)}-${Math.max(...nums)}`;
    const [from, to] = (numbering[portion] || portion)
      .split(':')[1]
      .split('-')
      .map(Number);
    return { number: Number(number), from, to };
  });
}

// The app -----------------------------------------------------------------

export function serverHasLectionary(available) {
  return (available || []).some(
    (s) =>
      s.name === 'alternative_lectionaries' && !s.uuid?.startsWith('test-site-')
  );
}

// As in office/migrations/0040_lectionary_1979.py and 0044_one_office_lectionary.py.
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

export const OFFICE_SETTING = 'morning_evening_prayer_lectionary';

const SETTINGS = [
  [
    'alternative_lectionaries',
    'Alternative Lectionaries',
    'Use the lectionary of the 2019 Book of Common Prayer at every office, or choose another lectionary for Morning and Evening Prayer, such as the two-year Daily Office Lectionary of the 1979 Book of Common Prayer, and the readings and psalms for Midday Prayer.',
    [
      [
        'Off',
        'off',
        'The psalms and readings of the 2019 Book of Common Prayer at every office, as set above',
      ],
      ['On', 'on', 'Choose the lectionaries below'],
    ],
  ],
  [
    OFFICE_SETTING,
    'Morning & Evening Prayer Lectionary',
    'The psalms and readings at Morning and Evening Prayer. Every lectionary but the 2019 brings its own psalms, in place of the Psalter Cycle above. On the Readings page, the Holy Eucharist has the readings of the same Prayer Book: the three-year lectionary of 1979, or the Epistles and Gospels of 1928 or of the Reformed Episcopal Church.',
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
        'The three printed passages, divided across the week as in the <a href="https://saint-aelfric-customary.org/customary-midday-prayer/" target="_blank" rel="noopener noreferrer">Saint Aelfric Customary</a>',
      ],
      [
        'Saint Aelfric Customary Supplemental Lectionary',
        'aelfric-supplement',
        'A reading for each day from the <a href="https://saint-aelfric-customary.org/customary-midday-prayer/" target="_blank" rel="noopener noreferrer">Saint Aelfric Customary</a>, read beside the 2019 lectionary',
      ],
      [
        'Midday Supplement to the 1979 Lectionary',
        '1979-supplement',
        '<a href="/midday-supplement-1979">Readings</a> that complete the Bible beside the 1979 lectionary',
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
        'Psalms 119:105-112, 121, 124 and 126 every day, as printed in Midday Prayer',
      ],
      [
        'Saint Aelfric Customary',
        'aelfric',
        'A two-week cycle by season, from the <a href="https://saint-aelfric-customary.org/customary-midday-prayer/" target="_blank" rel="noopener noreferrer">Saint Aelfric Customary</a>',
      ],
    ],
  ],
];

const STRING_ORDER = [
  'alternative_lectionaries',
  OFFICE_SETTING,
  'midday_prayer_lectionary',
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

// The settings that OFFICE_SETTING replaced.
const EARLIER_SETTINGS = [
  'morning_prayer_lectionary',
  'evening_prayer_lectionary',
  'lectionary_1979_psalms',
  'historic_lectionary_psalms',
];

/*
  Settings saved with the test site's earlier versions of this stand-in (first
  the 1979 lectionary in the Psalter Cycle and a Daily Office Lectionary
  setting, then a lectionary for each office and settings for their psalms),
  in the settings that replaced them, or null when there is nothing to move.
  The old names must go: a share link needs every saved setting to be known.
*/
export function migratedLectionarySettings(settings) {
  if (!settings) return null;
  const psalms = settings.psalter === '1979';
  const first = 'daily_office_lectionary' in settings;
  if (!psalms && !first && !EARLIER_SETTINGS.some((name) => name in settings))
    return null;
  const next = { ...settings };
  if (psalms) next.psalter = '60';
  // Where the offices differed, Morning Prayer's lectionary, unless only
  // Evening Prayer had another than the 2019.
  let choice = [
    settings.morning_prayer_lectionary,
    settings.evening_prayer_lectionary,
  ].find((value) => value && value !== '2019');
  if (settings.daily_office_lectionary === '1979') {
    // Its Two Year cycle read all three lessons at each office.
    choice = settings.reading_cycle === '2' ? '1979-3' : '1979-2';
    next.alternative_lectionaries = 'on';
    next.midday_prayer_lectionary = '1979-supplement';
  }
  if (choice && (next[OFFICE_SETTING] || '2019') === '2019')
    next[OFFICE_SETTING] = choice;
  delete next.daily_office_lectionary;
  for (const name of EARLIER_SETTINGS) delete next[name];
  return next;
}

// The Morning and Evening Prayer lectionaries that each supplementary Midday
// lectionary is read beside (office/midday_readings.py BESIDE).
const BESIDE = {
  'aelfric-supplement': ['2019'],
  '1979-supplement': ['1979-2', '1979-3'],
};

// The lectionary chosen for an office (office/lectionary_1979.py and
// midday_readings.py chosen).
export function chosen(settings, office) {
  if (settings.alternative_lectionaries !== 'on') return '2019';
  const lectionary = settings[OFFICE_SETTING] || '2019';
  if (office !== 'midday') return lectionary;
  const midday = settings.midday_prayer_lectionary || '2019';
  return BESIDE[midday]?.includes(lectionary) === false ? '2019' : midday;
}

export const line = (content, line_type, extra = {}) => ({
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
    // "13-2:8" after "1:1-5" begins in chapter 1.
    const text =
      chapter && !/^\d+:/.test(piece) ? `${chapter}:${piece}` : piece;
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

/*
  The live server's ESV reader counts fewer verses in these chapters than the
  ESV has. It ends a whole chapter at its count, and reads a passage that runs
  past it as the whole book. In II Esdras 7 it mistakes verses 106-140, which
  the ESV numbers 36-70 over again, for the first verses of those numbers, so
  that chapter is safe only to verse 35. The branch esv-last-verses corrects
  this.
*/
const SAFE_VERSES = {
  Tobit: { 6: 17, 10: 12 },
  Judith: { 8: 35, 15: 13 },
  Wisdom: { 8: 20 },
  Sirach: {
    ...{ 1: 29, 3: 30, 10: 30, 13: 25, 16: 28, 17: 27, 19: 26, 20: 30 },
    ...{ 24: 31, 25: 25, 26: 20, 34: 26, 35: 24, 36: 27, 37: 30 },
  },
  Baruch: { 1: 21 },
  'II Esdras': { 7: 35 },
};

/*
  In place of a passage that the live server misreads, a longer one that it
  reads right, on to the first verse of the next chapter, with the first and
  last verses to keep of it ([chapter, verse]). For any other passage, null.
*/
export function longerPassage(part) {
  const [, book, chapter, verse, lastChapter, last] = part.match(
    /^(.*?[A-Za-z]) (\d+)(?::(\d+))?(?:-(?:(\d+):)?(\d+))?$/
  );
  const safe = SAFE_VERSES[book];
  if (!safe) return null;
  const start = [Number(chapter), Number(verse || 1)];
  // "3:17-31" ends in its own chapter; "16" and "12-13" are whole chapters.
  const end =
    verse || lastChapter
      ? [Number(lastChapter || chapter), Number(last || verse)]
      : [Number(last || chapter), Infinity];
  const isPast = ([c, v]) => v > safe[c];
  if (!isPast(start) && !isPast(end)) return null;
  const from = isPast(start) ? safe[start[0]] : start[1];
  const text = `${book} ${start[0]}:${from}-${end[0] + 1}:1`;
  return { text, book, start, end };
}

const isBefore = (a, b) => a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]);
const HEADINGS = 'h1, h2, h3, h4, h5, h6';

// The verses from start to end in the HTML of the longer passage.
export function keepVerses(html, { book, start, end }) {
  const doc = new window.DOMParser().parseFromString(
    `<div>${html}</div>`,
    'text/html'
  );
  const root = doc.body.firstElementChild;
  const numbers = [...root.querySelectorAll('.verse-num')];
  let [chapter, verse] = [start[0], 0];
  let added = 0;
  const verses = numbers.map((number) => {
    const printed = Number(number.textContent);
    if (printed + added <= verse) {
      if (book === 'II Esdras' && chapter === 7 && !added) {
        added = 70;
      } else {
        chapter += 1;
        added = 0;
      }
    }
    verse = printed + added;
    number.textContent = verse;
    return [chapter, verse];
  });
  const first = numbers.find((_, i) => !isBefore(verses[i], start));
  const after = numbers.find((_, i) => isBefore(end, verses[i]));
  if (!first || first === after) throw new Error('no text');
  const range = doc.createRange();
  if (after) {
    range.selectNodeContents(root);
    range.setStartBefore(after);
    range.deleteContents();
  }
  if (first !== numbers[0]) {
    // From the heading of the section, if the first verse opens one.
    const marks = [...root.querySelectorAll(`${HEADINGS}, .verse-num`)];
    const previous = marks[marks.indexOf(first) - 1];
    range.setStartAfter(previous);
    range.setEndBefore(first);
    const opens = previous.matches(HEADINGS) && !range.toString().trim();
    range.setStart(root, 0);
    range.setEndBefore(opens ? previous : first);
    range.deleteContents();
  }
  // What the cuts leave: the next section's heading, and empty blocks.
  range.selectNodeContents(root);
  for (const heading of root.querySelectorAll(HEADINGS)) {
    range.setStartAfter(heading);
    if (!range.toString().trim()) heading.remove();
  }
  for (const block of root.querySelectorAll('div, p')) {
    if (!block.textContent.trim()) block.remove();
  }
  return root.innerHTML.trim();
}

async function fetchPart(apiUrl, part, source) {
  const longer = source === 'esv_xml' ? longerPassage(part) : null;
  if (!longer) return fetchPassage(apiUrl, part, source);
  return keepVerses(await fetchPassage(apiUrl, longer.text, source), longer);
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

export async function bibleText(passageText, settings, apiUrl) {
  const parts = citationParts(passageText);
  let error;
  for (const source of bibleSources(settings.bible_translation)) {
    try {
      const html = await Promise.all(
        parts.map((part) => fetchPart(apiUrl, part, source))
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

export async function passageLines(text, settings, apiUrl) {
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
  midday), or none: Sundays and some days that not every year reaches have none.
*/
export function middayPassages(date) {
  const [key, eveningKey] = temporalKeys(date);
  const [week, dayName] = eveningKey === CHRISTMAS_EVE ? eveningKey : key;
  return MIDDAY.get(`${yearNumber(date)}|${week}|${dayName}`) || [];
}

/*
  The holy days of the 1979 table in the church year that begins in Advent of
  year, by day (ISO), as { feast, eveningFeast }. The server takes them from
  its calendar; the office sent by the live server has only its own day's, so
  this keeps the BCP 2019 calendar's rule for transfers: a feast waits for the
  next day free of Sundays, Ash Wednesday, Holy Week, Easter Week, Ascension
  Day and other feasts. All Saints' Day may fall on a Sunday, and Independence
  Day is then not kept. No eve is kept on a Sunday.
*/
const keptCache = new Map();
const iso = (date) => date.toISOString().slice(0, 10);

export function keptFeasts(year) {
  if (keptCache.has(year)) return keptCache.get(year);
  const kept = new Map();
  const from = advent(year);
  const until = advent(year + 1);
  const e = easter(year + 1);
  const isFull = (date) => {
    const fromEaster = diffDays(date, e);
    return (
      date.getUTCDay() === 0 ||
      kept.has(iso(date)) ||
      fromEaster === -46 ||
      fromEaster === 39 ||
      (fromEaster >= -7 && fromEaster <= 7)
    );
  };
  // Thanksgiving Day in Canada (the second Monday of October) and in the
  // United States (the fourth Thursday of November).
  const october = day(year + 1, 10, 1);
  const november = day(year + 1, 11, 1);
  kept.set(iso(addDays(october, ((8 - october.getUTCDay()) % 7) + 7)), {
    feast: 'thanksgiving',
  });
  kept.set(iso(addDays(november, ((11 - november.getUTCDay()) % 7) + 21)), {
    feast: 'thanksgiving',
  });
  const feasts = [year, year + 1]
    .flatMap((y) =>
      Object.values(FEASTS_2019).map((feast) => {
        const [month, date] = feast.split(' ');
        return [day(y, MONTHS.indexOf(month) + 1, Number(date)), feast];
      })
    )
    .filter(([date]) => date >= from && date < until)
    .sort((a, b) => a[0] - b[0]);
  for (const [date, feast] of feasts) {
    if (feast === 'Jul 4' && date.getUTCDay() === 0) continue;
    let on = date;
    while (feast !== 'Nov 1' && isFull(on)) on = addDays(on, 1);
    if (on < until) kept.set(iso(on), { feast });
  }
  for (const [text, { feast }] of [...kept]) {
    const eve = addDays(asUtc(text), -1);
    if (kept.has(iso(eve)) || !eveOf1979(feast)) continue;
    if (eve.getUTCDay() !== 0) {
      kept.set(iso(eve), { eveningFeast: feast });
    }
  }
  keptCache.set(year, kept);
  return kept;
}

const asUtc = (text) => new Date(`${text}T00:00:00Z`);
const eveOf1979 = (feast) => feast !== 'thanksgiving' && eveOf(feast);

// The day's own lessons that neither Office reads (lectionary_1979.py displaced).
function displaced(date, feasts, once) {
  const md = (date.getUTCMonth() + 1) * 100 + date.getUTCDate();
  if (!feasts || (md >= 1226 && md <= 1228)) return [];
  const citations = (all, kept) =>
    ['mp', 'ep'].flatMap(
      (office) => appointed(date, office, all, kept).lessons
    );
  const usual = citations(once);
  const read = citations(once, feasts);
  return [...new Set(citations(true))].filter(
    (citation) => usual.includes(citation) && !read.includes(citation)
  );
}

// The note on the made-up lessons (lectionary_1979.py made_up_note): their
// day, and the holy day or eve that displaced them.
export function madeUpNote(date, { feast, eveningFeast }) {
  const named = (entry) =>
    entry.title.replace(/The /g, 'the ').replace(/^Eve /, 'the Eve ');
  const kept =
    feast === 'thanksgiving'
      ? data.holy_days.find((e) => e.title === 'Thanksgiving Day')
      : feast && holyDayOn(feast);
  const eve = eveningFeast && eveningFeast !== feast && eveOf1979(eveningFeast);
  const name = date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
  const note = `Made up from ${name}, when the lessons read`;
  if (kept && eve) {
    return `${note} were those of ${named(kept)} and, at Evening Prayer, of ${named(eve)}.`;
  }
  if (eve) return `${note} at Evening Prayer were those of ${named(eve)}.`;
  return `${note} were those of ${named(kept)}.`;
}

/*
  The displaced lessons to read at Midday Prayer on a day without a
  supplementary reading, as [{ day, feasts, citation }], up to three
  (office/lectionary_1979.py made_up).
*/
export function madeUp(date, once = false) {
  const y = date.getUTCFullYear();
  const year = date >= advent(y) ? y : y - 1;
  const feastsOn = (on) =>
    keptFeasts(year - 1).get(iso(on)) || keptFeasts(year).get(iso(on));
  const isFree = (on) =>
    !middayPassages(on).length &&
    !feastsOn(on)?.feast &&
    ![0, 49, 56].includes(diffDays(on, easter(on.getUTCFullYear())));
  if (!isFree(date)) return [];
  let waiting = [];
  for (let on = advent(year - 1); on < date; on = addDays(on, 1)) {
    if (waiting.length && isFree(on)) waiting = waiting.slice(3);
    for (const citation of displaced(on, feastsOn(on), once))
      waiting.push({ day: on, feasts: feastsOn(on), citation });
  }
  return waiting.slice(0, 3);
}

// For the heading over them all: a line for each of their days
// (midday_readings.py made_up_source).
export function madeUpSource(lessons, abbreviated = false) {
  const days = new Map();
  for (const { day: on, feasts, citation } of lessons) {
    const note = madeUpNote(on, feasts);
    days.set(note, [...(days.get(note) || []), passage(citation, abbreviated)]);
  }
  if (days.size === 1) return `${OFFICE_1979}. ${[...days.keys()][0]}`;
  return [
    OFFICE_1979,
    ...[...days].map(([note, passages]) => `${passages.join('; ')}: ${note}`),
  ].join('\n');
}

async function madeUpLines(lessons, settings, apiUrl) {
  const lines = [line('The Reading', 'heading')];
  for (const { citation } of lessons) {
    lines.push(...(await readingLines(citation, settings, apiUrl)));
  }
  lines.push(line('A meditation, silent or spoken, may follow.', 'rubric'));
  const abbreviated = settings.reading_length === 'abbreviated';
  return sourced(lines, madeUpSource(lessons, abbreviated));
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
  if (!passages.length) {
    const once = chosen(settings, 'mp') === '1979-3';
    const lessons = choice === '1979-supplement' ? madeUp(day, once) : [];
    if (!lessons.length)
      return withShortPassage(modules, module, day, settings);
    const lines = await madeUpLines(lessons, settings, apiUrl);
    return modules.map((m) => (m === module ? { ...m, lines } : m));
  }
  const lines = [line('The Reading', 'heading')];
  for (const text of passages)
    lines.push(...(await passageLines(text, settings, apiUrl)));
  lines.push(line('A meditation, silent or spoken, may follow.', 'rubric'));
  const source =
    choice === 'aelfric-supplement'
      ? `${CUSTOMARY}, Supplemental Lectionary`
      : `Supplementary readings for the ${OFFICE_1979}, ${yearName(yearNumber(day))}`;
  return modules.map((m) =>
    m === module ? { ...m, lines: sourced(lines, source) } : m
  );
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
  const source = `${MIDDAY_2019}, by the ${CUSTOMARY}`;
  return modules.map((m) =>
    m === module ? { ...m, lines: sourced(lines, source) } : m
  );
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
  return modules.map((m) =>
    m === module ? { ...m, lines: sourced(lines, CUSTOMARY) } : m
  );
}

const psalmCache = new Map();
export async function psalm(number, apiUrl) {
  if (!psalmCache.has(number)) {
    psalmCache.set(
      number,
      window.fetch(`${apiUrl}api/v1/psalms/${number}/`).then((r) => r.json())
    );
  }
  return psalmCache.get(number);
}

export async function psalmLines(citations, settings, apiUrl) {
  const traditional = settings.psalm_translation === 'traditional';
  const lines = [];
  // A portion with a gap (90:1-8, 12) has its ranges of verses, and a citation.
  for (const { number, from, to, ranges, citation } of citations) {
    const data = await psalm(number, apiUrl);
    const verses = data.verses.filter(
      (v) =>
        (!from || (v.number >= from && v.number <= to)) &&
        (!ranges || ranges.some(([a, b]) => v.number >= a && v.number <= b))
    );
    lines.push(
      line(
        `Psalm ${citation || `${number}${from ? `:${from}-${to}` : ''}`}`,
        'heading'
      ),
      line(data.latin_title, 'subheading')
    );
    for (const v of verses) {
      const first = traditional ? v.first_half_tle : v.first_half;
      const second = traditional ? v.second_half_tle : v.second_half;
      // The translations number some psalms differently, so a last verse can
      // have words in only one (66:19). The server leaves it out too.
      if (!first) continue;
      // Pointed for chant, as the server's psalms are (contemporary text only).
      const chant = traditional ? null : v.chant;
      if (v.section_heading) {
        lines.push(
          line(v.section_heading, 'subheading', { psalm_section: true })
        );
      }
      lines.push(
        line(`${first} *`, 'leader', {
          indented: 'hangingIndent',
          preface: v.number,
          ...(chant && { chant: chant.first_half }),
        }),
        line(second || '', 'leader', {
          indented: 'indent',
          ...(chant && { chant: chant.second_half }),
        })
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
  if (hasEucharistLessons(modules, settings)) return null;
  const once = choice === '1979-3';
  const appointedDay = appointed(
    isoDate(date),
    which,
    once,
    feastsFromCalendar(calendarDay)
  );
  const replaced = modules.map((m) => ({ ...m }));
  for (const [index, name] of [
    [0, 'First Reading'],
    [1, 'Second Reading'],
  ]) {
    const module = replaced.find((m) => m.name === name);
    if (!module) continue;
    const citation = appointedDay.lessons[index];
    if (!citation) continue;
    module.lines = sourced(
      [module.lines[0], ...(await readingLines(citation, settings, apiUrl))],
      appointedDay.lessonSources[index]
    );
  }
  // With three readings, the third.
  const third = appointedDay.lessons[2];
  if (third) {
    const lines = sourced(
      [
        line('The Third Lesson', 'heading'),
        ...(await readingLines(third, settings, apiUrl)),
      ],
      appointedDay.lessonSources[2]
    );
    const existing = replaced.find((m) => m.name === 'Third Reading');
    if (existing) {
      existing.lines = lines;
    } else {
      const after = replaced.findIndex((m) => m.name === 'Second Canticle');
      replaced.splice(after + 1, 0, { name: 'Third Reading', lines });
    }
  }
  const psalms = replaced.find((m) => m.name === 'Psalms');
  if (psalms) {
    let citations = appointedDay.psalms;
    if (which === 'mp' && citations[0] === '95') citations = citations.slice(1);
    const list = psalms1979(citations, settings.psalm_translation);
    const gloria = psalms.lines.findIndex((l) =>
      /^Glory be to the Father/.test(l.content || '')
    );
    const tail = gloria > 0 ? psalms.lines.slice(gloria - 1) : [];
    psalms.lines = [
      line(
        list.length > 1 ? 'The Psalms Appointed' : 'The Psalm Appointed',
        'heading',
        { source: appointedDay.source }
      ),
      line(OFFICE_1979, 'subheading'),
      ...(await psalmLines(list, settings, apiUrl)),
      ...tail,
    ];
  }
  return replaced;
}
