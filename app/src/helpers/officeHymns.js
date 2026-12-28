/*
  Office hymns
  ============
  A reader's option ("Office hymns" in the Display panel, off to start) to
  print the words of the day's office hymn from The English Hymnal (1906) at
  the place the 2019 Prayer Book allows a hymn:

  - Morning and Evening Prayer: "A hymn or anthem may be sung" in
    Intercessions, Thanksgivings, and Praise. When the Great Litany takes
    the place of that section: after the collects, before the Litany.
  - Midday Prayer: "A suitable hymn may be sung" after the opening versicles.
  - Compline: "A suitable hymn may be sung" after the reading.

  Which hymn follows the book's own scheme. Its "Office Hymn" headings give
  E. for Evensong and M. for Mattins, "the first Evensong being that on the
  day before the festival" (Explanatory Notes). Morning Prayer takes the M.
  hymn and Evening Prayer the E. hymn; the evening before a season or feast
  that has a first Evensong takes that season's hymn. The book has "No
  Office Hymns from Maundy Thursday till Low Sunday". Midday Prayer takes the
  hymn for Sext (261).

  Compline takes that book's hymn for Compline (264) on ordinary days, and at
  other times the hymn the Sarum Breviary appoints, from The Hymner (1905); see
  complineHymn() below.

  On a saint's day or other holy day Morning and Evening Prayer take its hymns
  (data/saintsDayHymns.js). Which feast is kept, and whether the evening before
  is its eve, is what the app's calendar says at the top of the office, so that
  the two agree when a feast is moved or gives way to a Sunday.

  The setting is kept on this device (localStorage), like My intercessions.
*/
import { reactive } from 'vue';

import {
  COMPLINE_HYMNS,
  DOXOLOGIES,
  HOLY_NAME_ENDING,
} from '@/data/complineHymns';
import { OFFICE_HYMNS } from '@/data/officeHymns';
import { SAINTS_DAY_HYMNS } from '@/data/saintsDayHymns';

export const STORAGE_KEY = 'officeHymns';

/** The hymn book, scanned at archive.org. */
export const HYMN_BOOK_URL = 'https://archive.org/details/englishhymnal00unse';

/** Where the seasonal hymns at Compline come from. */
export const COMPLINE_BOOK_URL = 'https://archive.org/details/TheHymner';

/** The name of the book a hymn is from. */
export function hymnBookName(hymn) {
  return hymn.book === 'hymner'
    ? 'The Hymner (1905)'
    : 'The English Hymnal (1906)';
}

/** The page of the hymn book where a hymn starts. */
export function hymnPageUrl(hymn) {
  const book = hymn.book === 'hymner' ? COMPLINE_BOOK_URL : HYMN_BOOK_URL;
  return `${book}/page/n${hymn.leaf}/mode/1up`;
}

export const officeHymns = reactive({ show: false });

function readShow() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function reloadOfficeHymns() {
  officeHymns.show = readShow();
}

export function setShowOfficeHymns(show) {
  officeHymns.show = Boolean(show);
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      officeHymns.show ? 'true' : 'false'
    );
  } catch {
    // Storage may be unavailable (private browsing); the choice lasts the visit.
  }
}

// Dates are local calendar days; times of day are ignored.
function day(year, month, date) {
  return new Date(year, month, date);
}

function addDays(date, days) {
  return day(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

/** Easter Day in the Gregorian calendar (the anonymous Gregorian algorithm). */
export function easterDay(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const date = ((h + l - 7 * m + 114) % 31) + 1;
  return day(year, month - 1, date);
}

/** How many days a day is after (or, below zero, before) that year's Easter. */
function daysFromEaster(date) {
  const d = day(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.round((d - easterDay(d.getFullYear())) / 86400000);
}

/** Advent Sunday: the Sunday from November 27 to December 3. */
export function adventSunday(year) {
  const december3 = day(year, 11, 3);
  return addDays(december3, -december3.getDay());
}

/*
  The book's seasons for its office hymns, by day. Each season's hymns:
  morning and evening (by weekday, 0 = Sunday, where they change through the
  week), and firstEvensong for the evening before it begins, where the book
  gives one.
*/
const SEASONS = {
  advent: { morning: 2, evening: 1, firstEvensong: 1 },
  // Christmas Eve's Evensong takes 14; Christmas Day to the Epiphany, 17 and 18.
  christmas: { morning: 17, evening: 18, firstEvensong: 14 },
  // The Epiphany and its octave.
  epiphany: { morning: 38, evening: 38, firstEvensong: 38 },
  // "From the octave of the Epiphany till Lent": a hymn for each day.
  epiphanyToLent: {
    morning: [50, 52, 53, 54, 55, 56, 57],
    evening: [51, 58, 59, 60, 61, 62, 49],
  },
  // Ash Wednesday till the Third Sunday in Lent.
  lent: { morning: 66, evening: 65 },
  // The Third Sunday in Lent till Passion Sunday.
  midLent: { morning: 68, evening: 67, firstEvensong: 67 },
  // Passion Sunday "and daily till Maundy Thursday".
  passiontide: { morning: 95, evening: 94, firstEvensong: 94 },
  // "No Office Hymns from Maundy Thursday till Low Sunday."
  triduum: { morning: null, evening: null },
  // Low Sunday till the Ascension.
  easter: { morning: 123, evening: 125, firstEvensong: 125 },
  // The Ascension till Whitsun Eve.
  ascension: { morning: 142, evening: 141, firstEvensong: 141 },
  // Whitsun Eve's Evensong, then daily till Trinity Sunday.
  whitsun: { morning: 150, evening: 151, firstEvensong: 150 },
  trinitySunday: { morning: 160, evening: 159, firstEvensong: 159 },
  // "From Trinity Sunday till Advent": 165 every morning; 51 every evening
  // but Saturday, which has 164.
  trinity: {
    morning: [165, 165, 165, 165, 165, 165, 165],
    evening: [51, 51, 51, 51, 51, 51, 164],
  },
};

/** The book's season for its office hymns on a given day. */
export function hymnSeason(date) {
  const d = day(date.getFullYear(), date.getMonth(), date.getDate());
  const year = d.getFullYear();
  const month = d.getMonth();
  const dateOfMonth = d.getDate();

  if (month === 11 && dateOfMonth >= 25) return 'christmas';
  if (month === 0 && dateOfMonth <= 5) return 'christmas';
  if (month === 0 && dateOfMonth <= 13) return 'epiphany';
  if (d >= adventSunday(year)) return 'advent';

  const fromEaster = daysFromEaster(d);
  if (fromEaster < -46) return 'epiphanyToLent';
  if (fromEaster < -28) return 'lent';
  if (fromEaster < -14) return 'midLent';
  if (fromEaster < -3) return 'passiontide';
  if (fromEaster < 7) return 'triduum';
  if (fromEaster < 39) return 'easter';
  if (fromEaster < 49) return 'ascension';
  if (fromEaster < 56) return 'whitsun';
  if (fromEaster === 56) return 'trinitySunday';
  return 'trinity';
}

function forWeekday(hymns, date) {
  return Array.isArray(hymns) ? hymns[date.getDay()] : hymns;
}

// "Eve of Andrew the Apostle" → its eve, and the name of the feast.
function readFeast(feast) {
  const [, eve, name] = String(feast || '')
    .replace(/<[^>]*>/g, '')
    .trim()
    .match(/^(Eve of )?(.*)$/s);
  return { eve: Boolean(eve), name };
}

/** The hymn of a saint's day at Morning or Evening Prayer, or undefined. */
function saintsDayHymn(office, season, feast) {
  const { eve, name } = readFeast(feast);
  const hymns = SAINTS_DAY_HYMNS.find(({ day }) => name.startsWith(day));
  if (!hymns) return undefined;
  const inEastertide = season === 'easter' || season === 'ascension';
  const { morning, evening, ...rest } =
    (inEastertide && hymns.eastertide) || hymns;
  if (office === 'morning_prayer') return morning;
  return eve ? rest.eve : evening;
}

const FEASTS_OF_MARY = [
  'The Presentation of Our Lord',
  'The Visitation',
  'The Virgin Mary',
];

/*
  The hymn at Compline, by the rubrics of The Hymner (pp. 113-119), with which
  Palmer's Order of Compline throughout the Year (1899) agrees:

  - Te lucis: ordinary days from the octave of the Epiphany to the First Sunday
    in Lent, and from Trinity Sunday to Christmas.
  - Salvator mundi (107): Christmas Eve to the octave of the Epiphany; Whitsun
    Eve, and Thursday to Saturday in Whitsun week; and "all Double Feasts" of
    the two times that have Te lucis. Those are here Trinity Sunday and the
    holy days of data/saintsDayHymns.js, each from its eve, as its first
    Evensong is.
  - Christe, qui Lux es (108): the First Sunday in Lent till Passion Sunday.
  - Cultor Dei (109): Passion Sunday to the Wednesday in Holy Week.
  - None from Maundy Thursday till Low Sunday.
  - Jesu Salvator seculi (110): Low Sunday till Ascension Day.
  - Jesu nostra redempcio (111): Ascension Day till Whitsun Eve.
  - Alma chorus Domini (112): Whitsun Day and the three days after, and the
    Feast of the Holy Name, which the Prayer Book keeps on January 1.

  The octaves of Corpus Christi, of feasts of the Blessed Virgin Mary, and of
  the Dedication are left out, as the Prayer Book does not keep them.
*/
function complineHymn(date, feast) {
  const fromHymner = (number, doxology) => ({
    book: 'hymner',
    number,
    doxology,
  });
  const { name } = readFeast(feast);
  if (name.includes('Holy Name')) return fromHymner(112, 'holyName');

  const season = hymnSeason(date);
  const isChristmasEve = date.getMonth() === 11 && date.getDate() === 24;
  if (season === 'christmas' || isChristmasEve) {
    return fromHymner(107, 'virginBorn');
  }
  const fromEaster = daysFromEaster(date);
  switch (season) {
    case 'epiphany':
      return fromHymner(107, 'epiphany');
    case 'lent':
      // Ash Wednesday and the days after it still have Te lucis.
      if (fromEaster >= -42) return fromHymner(108);
      break;
    case 'midLent':
      return fromHymner(108);
    case 'passiontide':
      return fromHymner(109);
    case 'triduum':
      return null;
    case 'easter':
      return fromHymner(110);
    case 'ascension':
      return fromEaster === 48 ? fromHymner(107, 'ascension') : fromHymner(111);
    case 'whitsun':
      return fromEaster <= 52 ? fromHymner(112) : fromHymner(107, 'whitsun');
    case 'trinitySunday':
      return fromHymner(107, 'ordinary');
  }

  if (!SAINTS_DAY_HYMNS.some(({ day }) => name.startsWith(day))) return 264;
  const beforeCandlemas = date.getMonth() === 0;
  const ofMary = FEASTS_OF_MARY.some((day) => name.startsWith(day));
  return fromHymner(107, beforeCandlemas || ofMary ? 'virginBorn' : 'ordinary');
}

// The hymn itself for what complineHymn() appoints from The Hymner.
function hymnFromHymner({ number, doxology }) {
  const hymn = COMPLINE_HYMNS[number];
  let { verses } = hymn;
  if (doxology === 'holyName') {
    verses = [[...verses[0].slice(0, -1), HOLY_NAME_ENDING]];
  } else if (doxology) {
    verses = [...verses, ...DOXOLOGIES[doxology]];
  }
  return { book: 'hymner', number, ...hymn, verses };
}

/*
  The hymn the book appoints for an office: its number, or its number and
  verses, or null where the book has none. feast is the name of the day (or,
  in the evening, of the evening) in the app's calendar.
*/
function appointedHymn(office, date, feast) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return null;
  if (office === 'midday_prayer') return 261;
  if (office === 'compline') return complineHymn(date, feast);

  if (office !== 'morning_prayer' && office !== 'evening_prayer') return null;

  const season = hymnSeason(date);
  const ofSaint = season !== 'triduum' && saintsDayHymn(office, season, feast);
  if (ofSaint) return ofSaint;
  if (office === 'morning_prayer') {
    return forWeekday(SEASONS[season].morning, date);
  }

  // The evening before a season or feast with a first Evensong.
  const tomorrow = addDays(date, 1);
  const next = hymnSeason(tomorrow);
  if (next !== season && SEASONS[next].firstEvensong) {
    return SEASONS[next].firstEvensong;
  }
  return forWeekday(SEASONS[season].evening, date);
}

/**
 * The number of the office hymn for an office on a day, or null where there is
 * none: in The English Hymnal (1906), or for the seasonal hymns at Compline
 * (107 to 112) in The Hymner (1905). office is 'morning_prayer',
 * 'midday_prayer', 'evening_prayer' or 'compline'; feast is the name the app's
 * calendar gives the day, or the evening ("Eve of Andrew the Apostle").
 */
export function officeHymnNumber(office, date, feast) {
  const appointed = appointedHymn(office, date, feast);
  return appointed?.number ?? appointed;
}

/**
 * The hymn itself: its number and its entry in OFFICE_HYMNS, or null. One from
 * The Hymner has book: 'hymner', and the doxology of the day. Where
 * the book appoints only some of its verses, verses has those alone,
 * verseNumbers their numbers in the book, and part the book's name for them.
 */
export function officeHymnFor(office, date, feast) {
  const appointed = appointedHymn(office, date, feast);
  if (appointed?.book === 'hymner') return hymnFromHymner(appointed);
  const number = officeHymnNumber(office, date, feast);
  const hymn = number && OFFICE_HYMNS[number];
  if (!hymn) return null;
  const { verses: verseNumbers, part } = appointedHymn(office, date, feast);
  if (!verseNumbers) return { number, ...hymn };
  return {
    number,
    ...hymn,
    part,
    verseNumbers,
    verses: verseNumbers.map((n) => hymn.verses[n - 1]),
  };
}

// Where the hymn goes: the heading of its section; the rubric it follows
// there, where the office text has the Prayer Book's rubric (afterRubric);
// or, where the text lacks it, the rubric to print with the hymn at the end
// of the section (rubric). without says where it goes, with its rubric, when
// that section is not in the office.
const BEFORE_LITANY = {
  before: 'The Great Litany',
  rubric: 'A hymn or anthem may be sung.',
};

const PLACES = {
  morning_prayer: {
    after: 'Intercessions, Thanksgivings, and Praise',
    afterRubric: 'A hymn or anthem may be sung',
    rubric: null,
    without: BEFORE_LITANY,
  },
  evening_prayer: {
    after: 'Intercessions, Thanksgivings, and Praise',
    afterRubric: 'A hymn or anthem may be sung',
    rubric: null,
    without: BEFORE_LITANY,
  },
  midday_prayer: {
    after: 'Invitatory',
    rubric: 'A suitable hymn may be sung.',
  },
  compline: { after: 'The Reading', rubric: 'A suitable hymn may be sung.' },
};

export function hymnPlace(office) {
  return PLACES[office] || null;
}

reloadOfficeHymns();
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) reloadOfficeHymns();
  });
}
