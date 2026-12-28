/*
  Office hymns
  ============
  A reader's option ("Office hymns", one of the choices in the Additional
  Readings and Hymns setting) to print the words of a hymn at the place the
  2019 Prayer Book allows one:

  - Morning and Evening Prayer: "A hymn or anthem may be sung" in
    Intercessions, Thanksgivings, and Praise. When the Great Litany takes
    the place of that section: after the collects, before the Litany.
  - Midday Prayer: "A suitable hymn may be sung" after the opening versicles.
  - Compline: "A suitable hymn may be sung" after the reading.
  - The eight hours (helpers/hours.js): Matins after the Invitatory, where the
    old office had it; the others where the offices they are made from do.

  One hymn for each office
  ------------------------
  The hymns are those of the old hours, in The English Hymnal and in The Hymner
  (1905), both from the Sarum Breviary. Morning Prayer was made from Mattins,
  Lauds and Prime, and Midday Prayer stands for Terce, Sext and None, so each
  has several hymns to choose from. The choice depends only on the day, so that
  it is the same for everyone praying the office, and again on opening it:

  1. A holy day has its own hymn.
  2. A season with hymns of its own has those of Mattins and Lauds, day about,
     leaving out one that Evening Prayer has on the same day.
  3. Other days, from the Epiphany to Lent and from Trinity to Advent, have the
     hymns of Mattins, Lauds and Prime in turn. The weekdays have their own at
     Mattins and Lauds, seven of each, so three weeks go by before all have
     been sung. The Sarum books keep one pair for every day after Trinity; here
     its weekdays have the weekday hymns, as in the Roman Breviary.
  4. Midday Prayer has the hymns of Terce, Sext and None in turn, and at
     Whitsuntide Veni Creator, Terce's own hymn then.

  Evening Prayer has The English Hymnal's hymn for Evensong, "the first Evensong
  being that on the day before the festival" (Explanatory Notes): the evening
  before a season or feast that has a first Evensong takes that season's hymn.
  Compline follows The Hymner; see complineHymn() below. There are "No Office
  Hymns from Maundy Thursday till Low Sunday".

  The eight hours
  ---------------
  Each hour has its own hymn, so nothing is taken in turn: Matins and Lauds
  have the two the morning would choose between, Prime, Terce, Sext and None
  theirs, and Vespers the hymn of Evening Prayer.

  A reader can choose Bishop Ken's three hymns instead (KEN below), in the
  office_hymns setting, which is shown once hymns are chosen.

  On a saint's day or other holy day Morning and Evening Prayer take its hymns
  (data/saintsDayHymns.js). Which feast is kept, and whether the evening before
  is its eve, is what the app's calendar says at the top of the office, so that
  the two agree when a feast is moved or gives way to a Sunday.

  A hymn of The English Hymnal has its plainsong with it or, if the reader
  prefers, its modern tune ("Hymn music", kept on this device); see
  helpers/hymnTunes.js.

  The server only keeps these settings: its text is the same with and without
  hymns, so they are left out of what the app asks it for (offline/urls.js).
*/
import { reactive } from 'vue';
import { notifyStorageChange } from '@/helpers/storage';

import { DOXOLOGIES, HOLY_NAME_ENDING, HYMNER_HYMNS } from '@/data/hymnerHymns';
import { KEN_HYMNS } from '@/data/kenHymns';
import { OFFICE_HYMNS } from '@/data/officeHymns';
import { SAINTS_DAY_HYMNS } from '@/data/saintsDayHymns';

/** Which hymns a reader has chosen in their settings, 'sarum' or 'ken', or null. */
export function chosenHymns(settings) {
  const chosen = String(settings?.additional_readings || '').split('-');
  if (!chosen.includes('hymns')) return null;
  return settings.office_hymns === 'ken' ? 'ken' : 'sarum';
}

export const MUSIC_KEY = 'officeHymnMusic';

/** The music a reader can have with the hymns, the default first. */
export const HYMN_MUSIC = [
  { value: 'chant', label: 'Plainsong' },
  { value: 'tune', label: 'Modern tune' },
];

/** The hymn book, scanned at archive.org. */
const HYMN_BOOK_URL = 'https://archive.org/details/englishhymnal00unse';

/** Its edition with music. */
export const TUNE_BOOK_URL =
  'https://archive.org/details/theenglishhymnal00milfuoft';

/** The other books: the hymns' own (hymn.book), and where they are scanned. */
const HYMNER_URL = 'https://archive.org/details/TheHymner';
const KEN_BOOK_URL = 'https://archive.org/details/amanualprayersf03kengoog';

const BOOKS = {
  hymner: { name: 'The Hymner (1905)', url: HYMNER_URL },
  ken: { name: 'A Manual of Prayers (1725)', url: KEN_BOOK_URL },
};
const ENGLISH_HYMNAL = {
  name: 'The English Hymnal (1906)',
  url: HYMN_BOOK_URL,
};

/** The name of the book a hymn is from. */
export function hymnBookName(hymn) {
  return (BOOKS[hymn.book] || ENGLISH_HYMNAL).name;
}

/** The page of the hymn book where a hymn starts. */
export function hymnPageUrl(hymn) {
  const { url } = BOOKS[hymn.book] || ENGLISH_HYMNAL;
  return `${url}/page/n${hymn.leaf}/mode/1up`;
}

export const officeHymns = reactive({ music: 'chant' });

function readMusic() {
  try {
    return window.localStorage.getItem(MUSIC_KEY) === 'tune' ? 'tune' : 'chant';
  } catch {
    return 'chant';
  }
}

export function reloadOfficeHymns() {
  officeHymns.music = readMusic();
}

export function setHymnMusic(music) {
  officeHymns.music = music === 'tune' ? 'tune' : 'chant';
  try {
    window.localStorage.setItem(MUSIC_KEY, officeHymns.music);
  } catch {
    // Storage may be unavailable (private browsing); the choice lasts the visit.
  }
  notifyStorageChange(MUSIC_KEY);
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

// A hymn of The Hymner; the others are numbers in The English Hymnal.
const hymner = (number) => ({ book: 'hymner', number });

/*
  The book's seasons for its office hymns, by day. Each season's hymns:
  mattins and lauds, and evening (by weekday, 0 = Sunday, where they change
  through the week), and firstEvensong for the evening before it begins, where
  the book gives one. ordinary marks the seasons without hymns of their own.
*/
const WEEKDAY_HYMNS = {
  mattins: [14, 17, 20, 23, 26, 29].map(hymner),
  lauds: [52, 53, 54, 55, 56, 57],
};

const SEASONS = {
  advent: { mattins: 2, lauds: hymner(3), evening: 1, firstEvensong: 1 },
  // Christmas Eve's Evensong takes 14; Christmas Day to the Epiphany, 17 and 18.
  christmas: { mattins: 17, lauds: 18, evening: 18, firstEvensong: 14 },
  // The Epiphany and its octave.
  epiphany: { mattins: 38, lauds: hymner(9), evening: 38, firstEvensong: 38 },
  // "From the octave of the Epiphany till Lent": a hymn for each day.
  epiphanyToLent: {
    ordinary: true,
    mattins: [50, ...WEEKDAY_HYMNS.mattins],
    lauds: [hymner(12), ...WEEKDAY_HYMNS.lauds],
    evening: [51, 58, 59, 60, 61, 62, 49],
  },
  // Ash Wednesday till the Third Sunday in Lent.
  lent: { mattins: hymner(32), lauds: 66, evening: 65 },
  // The Third Sunday in Lent till Passion Sunday.
  midLent: { mattins: 68, lauds: hymner(36), evening: 67, firstEvensong: 67 },
  // Passion Sunday "and daily till Maundy Thursday".
  passiontide: { mattins: 95, lauds: 96, evening: 94, firstEvensong: 94 },
  // "No Office Hymns from Maundy Thursday till Low Sunday."
  triduum: { evening: null },
  // Low Sunday till the Ascension.
  easter: { mattins: 123, lauds: 124, evening: 125, firstEvensong: 125 },
  // The Ascension till Whitsun Eve.
  ascension: { mattins: 141, lauds: 142, evening: 141, firstEvensong: 141 },
  // Whitsun Eve's Evensong, then daily till Trinity Sunday.
  whitsun: {
    mattins: 150,
    lauds: hymner(47),
    evening: 151,
    firstEvensong: 150,
  },
  trinitySunday: { mattins: 159, lauds: 160, evening: 159, firstEvensong: 159 },
  // "From Trinity Sunday till Advent": 51 every evening but Saturday, which has
  // 164.
  trinity: {
    ordinary: true,
    mattins: [165, ...WEEKDAY_HYMNS.mattins],
    lauds: [hymner(56), ...WEEKDAY_HYMNS.lauds],
    evening: [51, 51, 51, 51, 51, 51, 164],
  },
};

const PRIME = hymner(101);
const TERCE = hymner(102);
const TERCE_AT_WHITSUN = hymner(103);
const SEXT = 261;
const NONE = hymner(105);

/*
  Bishop Ken wrote for the morning, the evening, and waking at midnight.
  Compline has the second half of the last, from "All praise to thee, in light
  array'd" to "And make my very dreams devout"; the first half is for one who
  has just woken. He wrote nothing for the day, so Midday Prayer keeps the hymn
  it would have.

  In the eight hours Matins, the night office, has the first half, and Lauds and
  Prime share the Morning Hymn, Prime's half beginning "All praise to thee, who
  safe hast kept". Each half ends with the hymn's doxology.
*/
const KEN = {
  morning_prayer: { hymn: 'morning' },
  evening_prayer: { hymn: 'evening' },
  compline: { hymn: 'midnight', verses: [7, 8, 9, 10, 11, 12, 13] },
  matins: { hymn: 'midnight', verses: [1, 2, 3, 4, 5, 6, 13] },
  lauds: { hymn: 'morning', verses: [1, 2, 3, 4, 5, 6, 7, 8, 14] },
  prime: { hymn: 'morning', verses: [9, 10, 11, 12, 13, 14] },
  vespers: { hymn: 'evening' },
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

/**
 * The hymn of a saint's day at Morning or Evening Prayer, Matins or Lauds, or
 * undefined.
 */
function saintsDayHymn(office, season, feast) {
  const { eve, name } = readFeast(feast);
  const hymns = SAINTS_DAY_HYMNS.find(({ day }) => name.startsWith(day));
  if (!hymns) return undefined;
  const inEastertide = season === 'easter' || season === 'ascension';
  const { morning, evening, ...rest } =
    (inEastertide && hymns.eastertide) || hymns;
  if (office === 'morning_prayer') return morning;
  if (office === 'matins') return rest.matins || morning;
  if (office === 'lauds') return rest.lauds || evening;
  return eve ? rest.eve : evening;
}

const FEASTS_OF_MARY = [
  'The Presentation of Our Lord',
  'The Visitation',
  'The Virgin Mary',
];

/*
  The Hymner's "Special Doxology" for a day (pp. 109-110), or undefined on an
  ordinary day. The day is taken as a whole: the evening before a season has
  the doxology of its own day, but a feast's begins on its eve.
*/
function specialDoxology(date, feast) {
  const bySeason = {
    christmas: 'virginBorn',
    epiphany: 'epiphany',
    easter: 'easter',
    ascension: 'ascension',
    whitsun: 'whitsun',
  }[hymnSeason(date)];
  if (bySeason) return bySeason;
  const month = date.getMonth();
  const toCandlemas = month === 0 || (month === 1 && date.getDate() <= 2);
  const { name } = readFeast(feast);
  const ofMary = FEASTS_OF_MARY.some((day) => name.startsWith(day));
  return toCandlemas || ofMary ? 'virginBorn' : undefined;
}

/*
  The hymn at Compline, by the rubrics of The Hymner (pp. 113-119), with which
  Palmer's Order of Compline throughout the Year (1899) agrees:

  - Te lucis: ordinary days from the octave of the Epiphany to the First Sunday
    in Lent, and from Trinity Sunday to Christmas.
  - Salvator mundi (107), its doxology changing with the day: Christmas Eve to
    the octave of the Epiphany; Whitsun Eve, and Thursday to Saturday in Whitsun
    week; and "all Double Feasts" of the two times that have Te lucis. Those are
    here Trinity Sunday and the holy days of data/saintsDayHymns.js, each from
    its eve, as its first Evensong is.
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
  const { name } = readFeast(feast);
  if (name.includes('Holy Name')) return { ...hymner(112), ofHolyName: true };

  const season = hymnSeason(date);
  if (season === 'christmas' || season === 'epiphany') return hymner(107);
  if (date.getMonth() === 11 && date.getDate() === 24) {
    return { ...hymner(107), doxology: 'virginBorn' };
  }
  const fromEaster = daysFromEaster(date);
  switch (season) {
    case 'lent':
      // Ash Wednesday and the days after it still have Te lucis.
      if (fromEaster >= -42) return hymner(108);
      break;
    case 'midLent':
      return hymner(108);
    case 'passiontide':
      return hymner(109);
    case 'triduum':
      return null;
    case 'easter':
      return hymner(110);
    case 'ascension':
      return hymner(fromEaster === 48 ? 107 : 111);
    case 'whitsun':
      return hymner(fromEaster <= 52 ? 112 : 107);
    case 'trinitySunday':
      return hymner(107);
  }
  const isHolyDay = SAINTS_DAY_HYMNS.some(({ day }) => name.startsWith(day));
  return isHolyDay ? hymner(107) : 264;
}

// Each of a list of hymns in turn, a day to each.
function inTurn(hymns, date) {
  const dayNumber =
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
  return hymns[dayNumber % hymns.length];
}

/** The hymn at Morning Prayer on a day without one of its own. */
function morningHymn(season, date) {
  if (season === 'triduum') return null;
  const { mattins, lauds, evening, ordinary } = SEASONS[season];
  const hymns = [forWeekday(mattins, date), forWeekday(lauds, date)];
  if (ordinary) return inTurn([...hymns, PRIME], date);
  return inTurn(
    hymns.filter((hymn) => hymn !== evening),
    date
  );
}

// "On Whitsun-day, and three days after."
const terceHymn = (season, date) =>
  season === 'whitsun' && daysFromEaster(date) <= 52 ? TERCE_AT_WHITSUN : TERCE;

function middayHymn(season, date) {
  if (season === 'triduum') return null;
  const ofTerce = terceHymn(season, date);
  if (ofTerce === TERCE_AT_WHITSUN) return ofTerce;
  return inTurn([ofTerce, SEXT, NONE], date);
}

/** The hymn of one of the eight hours, or undefined for an office. */
function hourHymn(hour, season, date) {
  const hymns = {
    matins: () => forWeekday(SEASONS[season].mattins, date),
    lauds: () => forWeekday(SEASONS[season].lauds, date),
    prime: () => PRIME,
    terce: () => terceHymn(season, date),
    sext: () => SEXT,
    none: () => NONE,
  };
  if (!hymns[hour]) return undefined;
  return season === 'triduum' ? null : hymns[hour]();
}

/*
  The hymn appointed for an office: its number in The English Hymnal, or its
  number and verses, or its book and number, or null where there is none. feast
  is the name of the day (or, in the evening, of the evening) in the app's
  calendar.
*/
const HAS_SAINTS_HYMNS = [
  'morning_prayer',
  'evening_prayer',
  'matins',
  'lauds',
];

function appointedHymn(office, date, feast) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return null;
  if (office === 'compline') return complineHymn(date, feast);
  if (office === 'vespers') return appointedHymn('evening_prayer', date, feast);

  const season = hymnSeason(date);
  if (office === 'midday_prayer') return middayHymn(season, date);
  if (!HAS_SAINTS_HYMNS.includes(office)) {
    return hourHymn(office, season, date) ?? null;
  }

  const ofSaint = season !== 'triduum' && saintsDayHymn(office, season, feast);
  if (ofSaint) return ofSaint;
  if (office === 'matins' || office === 'lauds') {
    return hourHymn(office, season, date);
  }
  if (office === 'morning_prayer') return morningHymn(season, date);

  // The evening before a season or feast with a first Evensong.
  const tomorrow = addDays(date, 1);
  const next = hymnSeason(tomorrow);
  if (next !== season && SEASONS[next].firstEvensong) {
    return SEASONS[next].firstEvensong;
  }
  return forWeekday(SEASONS[season].evening, date);
}

/**
 * Which hymn is appointed for an office on a day: its number in The English
 * Hymnal, as "H" and its number for one in The Hymner, or null where there is
 * none. office is 'morning_prayer', 'midday_prayer', 'evening_prayer',
 * 'compline' or one of the eight hours; feast is the name the app's calendar gives the day, or the
 * evening ("Eve of Andrew the Apostle").
 */
export function officeHymnNumber(office, date, feast) {
  const appointed = appointedHymn(office, date, feast);
  if (appointed?.book === 'hymner') return `H${appointed.number}`;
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

function onlyVerses(hymn, verseNumbers) {
  if (!verseNumbers) return hymn;
  return {
    ...hymn,
    verseNumbers,
    verses: verseNumbers.map((n) => hymn.verses[n - 1]),
  };
}

// The hymn itself, for what is appointed from The Hymner.
function hymnFromHymner({ number, doxology, ofHolyName }, date, feast) {
  const hymn = HYMNER_HYMNS[number];
  let { verses } = hymn;
  if (ofHolyName) {
    verses = [[...verses[0].slice(0, -1), HOLY_NAME_ENDING]];
  } else if (hymn.doxology) {
    const ending = doxology || specialDoxology(date, feast) || hymn.doxology;
    verses = [...verses, ...DOXOLOGIES[ending]];
  }
  return { ...hymn, book: 'hymner', numberInBook: number, verses };
}

function kenHymn(office) {
  const { hymn, verses } = KEN[office];
  return onlyVerses({ ...KEN_HYMNS[hymn], book: 'ken' }, verses);
}

/**
 * The hymn for an office on a day, or null where there is none: Bishop Ken's,
 * if hymns is 'ken', or the one appointed.
 *
 * One of The English Hymnal has number, its number there; one of another book
 * has book, and numberInBook if it is numbered. Where only some of its verses
 * are sung, verses has those alone, verseNumbers their numbers in the book, and
 * part the book's name for them. doxologyFrom names the book its last verse is
 * from, when that is another one.
 */
export function officeHymnFor(office, date, feast, hymns = 'sarum') {
  if (hymns === 'ken' && KEN[office]) return kenHymn(office);
  const appointed = appointedHymn(office, date, feast);
  if (appointed?.book === 'hymner') {
    return hymnFromHymner(appointed, date, feast);
  }
  const number = appointed?.number ?? appointed;
  const words = number && OFFICE_HYMNS[number];
  if (!words) return null;
  // feria: some hymns have another chant then.
  const hymn = { number, ...words, feria: isFeria(date, feast) };
  // The hymns of Terce, Sext and None change their doxology together.
  const doxology = number === SEXT && specialDoxology(date, feast);
  if (doxology) {
    return {
      ...hymn,
      verses: [...hymn.verses.slice(0, -1), ...DOXOLOGIES[doxology]],
      doxologyFrom: 'hymner',
    };
  }
  if (!appointed.verses) return hymn;
  return { ...onlyVerses(hymn, appointed.verses), part: appointed.part };
}

// Where the hymn goes: the heading of its section; the rubric it follows
// there, where the office text has the Prayer Book's rubric (afterRubric);
// or, where the text lacks it, the rubric to print with the hymn at the end
// of the section (rubric). without says where it goes, with its rubric, when
// that section is not in the office. inModule is for a section whose heading
// changes: its name in the office text instead.
const BEFORE_LITANY = {
  before: 'The Great Litany',
  rubric: 'A hymn or anthem may be sung.',
};

const AT_INTERCESSIONS = {
  after: 'Intercessions, Thanksgivings, and Praise',
  afterRubric: 'A hymn or anthem may be sung',
  rubric: null,
  without: BEFORE_LITANY,
};
const AT_MIDDAY = {
  after: 'Invitatory',
  rubric: 'A suitable hymn may be sung.',
};

const PLACES = {
  morning_prayer: AT_INTERCESSIONS,
  evening_prayer: AT_INTERCESSIONS,
  midday_prayer: AT_MIDDAY,
  compline: { after: 'The Reading', rubric: 'A suitable hymn may be sung.' },
  // Its heading is the canticle's: Venite, or Pascha nostrum.
  matins: { inModule: 'Invitatory', rubric: 'A suitable hymn may be sung.' },
  lauds: AT_INTERCESSIONS,
  prime: AT_MIDDAY,
  terce: AT_MIDDAY,
  sext: AT_MIDDAY,
  none: AT_MIDDAY,
  vespers: AT_INTERCESSIONS,
};

export function hymnPlace(office) {
  return PLACES[office] || null;
}

reloadOfficeHymns();
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === MUSIC_KEY) reloadOfficeHymns();
  });
}
