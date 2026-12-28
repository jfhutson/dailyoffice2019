/*
  Office hymns
  ============
  A reader's option ("Office Hymns" in Settings, off to start) to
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
  hymn for Sext (261) and Compline the hymn for Compline (264).

  On a saint's day or other holy day Morning and Evening Prayer take its hymns
  (data/saintsDayHymns.js). Which feast is kept, and whether the evening before
  is its eve, is what the app's calendar says at the top of the office, so that
  the two agree when a feast is moved or gives way to a Sunday.

  A hymn has its plainsong with it or, if the reader prefers, its modern tune
  ("Hymn music"); see helpers/hymnTunes.js.

  The settings are kept on this device (localStorage), like My intercessions.
*/
import { reactive } from 'vue';
import { notifyStorageChange } from '@/helpers/storage';

import { OFFICE_HYMNS } from '@/data/officeHymns';
import { SAINTS_DAY_HYMNS } from '@/data/saintsDayHymns';

export const STORAGE_KEY = 'officeHymns';
export const MUSIC_KEY = 'officeHymnMusic';

/** The music a reader can have with the hymns, the default first. */
export const HYMN_MUSIC = [
  { value: 'chant', label: 'Plainsong' },
  { value: 'tune', label: 'Modern tune' },
];

/** The hymn book, scanned at archive.org: the words, and the edition with music. */
export const HYMN_BOOK_URL = 'https://archive.org/details/englishhymnal00unse';
export const TUNE_BOOK_URL =
  'https://archive.org/details/theenglishhymnal00milfuoft';

/** The page of the hymn book where a hymn starts. */
export function hymnPageUrl(hymn) {
  return `${HYMN_BOOK_URL}/page/n${hymn.leaf}/mode/1up`;
}

export const officeHymns = reactive({ show: false, music: 'chant' });

function readShow() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function readMusic() {
  try {
    return window.localStorage.getItem(MUSIC_KEY) === 'tune' ? 'tune' : 'chant';
  } catch {
    return 'chant';
  }
}

export function reloadOfficeHymns() {
  officeHymns.show = readShow();
  officeHymns.music = readMusic();
}

export function setHymnMusic(music) {
  officeHymns.music = music === 'tune' ? 'tune' : 'chant';
  try {
    window.localStorage.setItem(MUSIC_KEY, officeHymns.music);
  } catch {
    // As below, the choice lasts the visit.
  }
  notifyStorageChange(MUSIC_KEY);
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
  notifyStorageChange(STORAGE_KEY);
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

  const easter = easterDay(year);
  const fromEaster = Math.round((d - easter) / 86400000);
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

/** The hymn of a saint's day at Morning or Evening Prayer, or undefined. */
function saintsDayHymn(office, season, feast) {
  const [, eve, name] = String(feast || '')
    .replace(/<[^>]*>/g, '')
    .trim()
    .match(/^(Eve of )?(.*)$/s);
  const hymns = SAINTS_DAY_HYMNS.find(({ day }) => name.startsWith(day));
  if (!hymns) return undefined;
  const inEastertide = season === 'easter' || season === 'ascension';
  const { morning, evening, ...rest } =
    (inEastertide && hymns.eastertide) || hymns;
  if (office === 'morning_prayer') return morning;
  return eve ? rest.eve : evening;
}

/*
  The hymn the book appoints for an office: its number, or its number and
  verses, or null where the book has none. feast is the name of the day (or,
  in the evening, of the evening) in the app's calendar.
*/
function appointedHymn(office, date, feast) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return null;
  if (office === 'midday_prayer') return 261;
  if (office === 'compline') return 264;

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
 * The number of the office hymn in The English Hymnal (1906) for an office on
 * a day, or null where the book has none. office is 'morning_prayer',
 * 'midday_prayer', 'evening_prayer' or 'compline'; feast is the name the app's
 * calendar gives the day, or the evening ("Eve of Andrew the Apostle").
 */
export function officeHymnNumber(office, date, feast) {
  const appointed = appointedHymn(office, date, feast);
  return appointed?.number ?? appointed;
}

/**
 * Whether a day is a feria, neither a Sunday nor a feast. The app's calendar
 * names ferias, fasts, and Ember and Rogation days by their weekday ("Friday
 * after the First Sunday of Christmas", "Ember Day (Spring Friday)"), and
 * civil holidays by their country.
 */
export function isFeria(date, feast) {
  if (!feast) return date.getDay() !== 0;
  return /(Mon|Tues|Wednes|Thurs|Fri|Satur)day\b|\((Canada|United States)\)/.test(
    feast
  );
}

/**
 * The hymn itself: its number and its entry in OFFICE_HYMNS, or null. Where
 * the book appoints only some of its verses, verses has those alone,
 * verseNumbers their numbers in the book, and part the book's name for them.
 * feria says whether the day is one, for a hymn with a chant for ferias.
 */
export function officeHymnFor(office, date, feast) {
  const number = officeHymnNumber(office, date, feast);
  const hymn = number && OFFICE_HYMNS[number];
  if (!hymn) return null;
  const { verses: verseNumbers, part } = appointedHymn(office, date, feast);
  const feria = isFeria(date, feast);
  if (!verseNumbers) return { number, ...hymn, feria };
  return {
    number,
    ...hymn,
    feria,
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
    if ([STORAGE_KEY, MUSIC_KEY].includes(event.key)) reloadOfficeHymns();
  });
}
