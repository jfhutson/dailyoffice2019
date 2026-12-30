/*
  TEST SITE ONLY. The server gives the Eucharist's readings of the 1979 and the
  1928 Prayer Books (site/office/eucharistic_lectionaries.py), but the live
  server doesn't yet. This is the same in the app, from the same tables, for
  readingsLectionaryFallback.js: which readings a commemoration has on a date.
*/
import data1979 from '../../../site/office/data/eucharist_1979.json';
import data1928 from '../../../site/office/data/eucharist_1928.json';
import { advent, easter, passageOf, proper } from './lectionary1979Fallback';
import { key, omittedEpiphanySunday } from './historicLectionariesFallback';

const NAME_1979 = '1979 Eucharistic Lectionary';
const NAME_1928 = '1928 Prayer Book Epistles and Gospels';
export const EUCHARIST_NAMES = {
  '1979-2': NAME_1979,
  '1979-3': NAME_1979,
  1928: NAME_1928,
  1945: NAME_1928,
  'rec-2005': 'Reformed Episcopal Church Epistles and Gospels',
};

// The live server doesn't say what kind of saint it has: the 1979 commons of
// the BCP 2019's commemorations, by date (one a day). Others have "Saint".
const SAINTS = {
  Martyr:
    '1-20 1-21 1-22 1-30 2-5 2-17 2-23 3-7 4-19 4-23 5-16 6-1 6-2 6-3 6-18 6-22 7-20 8-5 8-10 8-21 9-2 9-9 9-15 9-20 10-16 10-17 10-29 11-20 11-22 11-25 12-13 12-29',
  Missionary:
    '1-14 1-26 2-3 2-14 3-1 3-8 3-17 3-23 3-27 4-11 4-12 6-5 6-6 6-9 6-19 8-9 8-31 9-4 9-6 9-10 9-16 9-27 10-1 10-10 10-11 10-19 11-7 12-2',
  Pastor:
    '1-2 1-10 1-13 1-19 2-27 3-2 3-10 3-12 3-18 3-21 3-22 3-29 3-31 4-2 4-3 4-10 5-19 5-24 5-26 6-8 6-14 6-27 6-28 7-17 8-12 8-13 8-30 9-12 9-13 9-17 9-19 9-26 10-6 10-9 10-14 11-6 11-10 11-11 11-14 11-17 11-23 12-6 12-7 12-31',
  'Theologian and Teacher':
    '1-28 4-21 4-29 5-2 5-9 6-10 6-15 7-19 7-24 8-28 11-3 11-29 12-4 12-5 12-8',
  Monastic:
    '1-17 2-1 2-10 2-28 3-20 5-8 5-15 5-20 5-25 7-11 7-18 8-8 8-11 8-14 8-20 9-25 9-30 10-4 10-15 11-19',
};
const COMMONS = Object.fromEntries(
  Object.entries(SAINTS).flatMap(([common, dates]) =>
    dates.split(' ').map((date) => [date, common])
  )
);

const CANTICLES = {
  'Canticle 2': 'Song of the Three Young Men 29-34',
  'Canticle 3': 'Luke 1:46-55',
  'Canticle 8': 'Exodus 15:1-6, 11-13, 17-18',
  'Canticle 9': 'Isaiah 12:2-6',
  'Canticle 13': 'Song of the Three Young Men 29-34',
  'Canticle 15': 'Luke 1:46-55',
};

// As PSALTER_2019 and PSALTER_TRADITIONAL on the server.
const PSALTER_2019 = {
  '16:5-11': '16:6-12',
  '16:8-11': '16:9-12',
  '22:1-21': '22:1-22',
  '22:22-30': '22:23-31',
  '27:1-7': '27:1-6',
  '27:1-9': '27:1-8',
  '27:10-18': '27:9-17',
  '27:5-11': '27:4-10',
  '30:1-6,12-13': '30:1-5,12-13',
  '31:1-5': '31:1-6',
  '31:1-5,19-24': '31:1-6,21-27',
  '33:1-8,18-22': '33:1-8,17-21',
  '33:12-15,18-22': '33:12-14,17-21',
  '33:12-22': '33:12-21',
  '33:18-22': '33:17-21',
  '37:1-18': '37:1-17',
  '37:3-10': '37:3-9',
  '40:1-10': '40:1-11',
  '40:1-11': '40:1-13',
  '40:1-14': '40:1-16',
  '40:5-10': '40:6-11',
  '49:1-11': '49:1-12',
  '51:1-11': '51:1-10',
  '51:1-13': '51:1-12',
  '51:1-18': '51:1-17',
  '51:11-16': '51:10-15',
  '62:6-14': '62:5-12',
  '63:1-8': '63:1-9',
  '69:1-18': '69:1-17',
  '69:1-23': '69:1-22',
  '69:7-10,16-18': '69:6-9,15-17',
  '69:7-15,22-23': '69:6-14,21-22',
  '71:1-12': '71:1-11',
  '71:1-17': '71:1-16',
  '71:1-6,15-17': '71:1-6,14-16',
  '71:16-24': '71:15-23',
  '78:1-25': '78:1-26',
  '78:1-29': '78:1-30',
  '78:14-20,23-25': '78:15-21,24-26',
  '84:1-6': '84:1-7',
  '84:1-8': '84:1-9',
  '84:7-12': '84:8-13',
  '96:1-4,11-12': '96:1-4,11-13',
  '104:1,13-15,25-32': '104:1,13-15,24-31',
  '104:25-32': '104:24-31',
  '104:25-37': '104:24-35',
  '116:1-8': '116:1-9',
  '116:10-17': '116:11-16',
  '139:1-17': '139:1-18',
  '145:8-14': '145:8-13',
  '146:4-9': '146:5-11',
  '147:1-13': '147:1-12',
  '147:13-21': '147:12-20',
};
const PSALTER_TRADITIONAL = {
  ...PSALTER_2019,
  '22:22-30': '22:23-32',
  '27:1-7': '27:1-5',
  '27:1-9': '27:1-7',
  '27:10-18': '27:8-16',
  '27:5-11': '27:4-9',
  '71:1-6,15-17': '71:1-5,14-16',
  '104:25-37': '104:24-36',
  '146:4-9': '146:4-10',
  '81:1-10': '81:1-11',
  '89:1-18': '89:1-19',
  '89:1-29': '89:1-30',
  '89:1-4,15-18': '89:1-4,16-19',
  '89:1-4,26-29': '89:1-4,27-30',
  '89:20-29': '89:21-30',
  '148:7-14': '148:7-13',
};

const DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];
const MONTHS =
  'January February March April May June July August September October November December'.split(
    ' '
  );
const NOT_EPISTLES = /^(Matthew|Mark|Luke|John|Acts|Revelation)$/;
const NEW_TESTAMENT =
  /^(Matthew|Mark|Luke|John|Acts|Romans|I{1,2} Corinthians|Galatians|Ephesians|Philippians|Colossians|I{1,2} Thessalonians|I{1,2} Timothy|Titus|Philemon|Hebrews|James|I{1,2} Peter|I{1,3} John|Jude|Revelation)$/;

const addDays = (date, n) => new Date(date.getTime() + n * 86400000);
const diffDays = (a, b) => Math.round((a - b) / 86400000);
const monthDay = (date) => `${date.getUTCMonth() + 1}-${date.getUTCDate()}`;
const isSunday = (date) => date.getUTCDay() === 0;
const day = (y, m, d) => new Date(Date.UTC(y, m - 1, d));

// Citations ------------------------------------------------------------------

function verses(portion) {
  const [psalm, body] = portion.split(':');
  if (!body) return [psalm, null];
  const all = new Set();
  for (const [from, to] of ranges(body))
    for (let verse = from; verse <= to; verse += 1) all.add(verse);
  return [psalm, all];
}

function ranges(body) {
  return body.split(',').map((piece) => {
    const [from, to] = piece.split('-').map(Number);
    return [from, to || from];
  });
}

function shortens(portion, whole) {
  const [psalm, some] = verses(portion);
  const [wholePsalm, all] = verses(whole);
  return (
    psalm === wholePsalm &&
    some !== null &&
    (all === null ||
      (some.size < all.size && [...some].every((v) => all.has(v))))
  );
}

// A psalm for the Readings page: its number, and its verses if not all.
function portionOf(printed, psalter) {
  const numbering =
    psalter === 'traditional' ? PSALTER_TRADITIONAL : PSALTER_2019;
  const citation = numbering[printed] || printed;
  const [number, body] = citation.split(':');
  return {
    number: Number(number),
    ranges: body ? ranges(body) : null,
    citation: citation.replaceAll(',', ', '),
  };
}

function psalms(options, vigil, psalter) {
  const readings = [];
  for (const option of options) {
    const canticle = CANTICLES[option];
    const last = readings[readings.length - 1];
    if (canticle) {
      if (!readings.some(({ full }) => full === canticle))
        readings.push({
          name: vigil ? 'A Canticle' : 'The Canticle',
          full: canticle,
          short: canticle,
          testament: 'NA',
        });
    } else if (last?.psalm && !last.shorter && shortens(option, last.printed)) {
      last.shortPsalm = portionOf(option, psalter);
      last.shorter = true;
    } else {
      const psalm = portionOf(option, psalter);
      readings.push({
        name: vigil ? 'A Psalm' : 'The Psalm',
        psalm,
        shortPsalm: psalm,
        printed: option,
        testament: 'OT',
      });
    }
  }
  return readings;
}

function lessonName(slot, book, vigil) {
  if (slot === 'gospel') return 'The Gospel';
  if (slot === 'epistle')
    return NEW_TESTAMENT.test(book) && !NOT_EPISTLES.test(book)
      ? 'The Epistle'
      : 'For the Epistle';
  if (slot === 'lesson') return 'Vigil Lesson';
  if (slot === 'second') return vigil ? 'The Epistle' : 'The Second Lesson';
  return 'The First Lesson';
}

function service(name, slots, psalter) {
  const vigil = name.includes('Vigil');
  return slots.flatMap(([slot, options], index) => {
    const readings =
      slot === 'psalm'
        ? psalms(options, vigil, psalter)
        : options.map((option) => {
            const [, book, body] = option.match(
              /^((?:I{1,3} )?[A-Za-z ]+?) (\(?\d.*)$/
            );
            return {
              name: lessonName(slot, book, vigil),
              full: passageOf(book, body),
              short: passageOf(book, body, true),
            };
          });
    return readings.map((reading) => ({ ...reading, number: index + 1 }));
  });
}

// The church year --------------------------------------------------------------

export function yearLetter(date) {
  const year = date.getUTCFullYear();
  return 'ABC'[(date >= advent(year) ? year : year - 1) % 3];
}

// The day whose readings a weekday repeats.
function properDay(date) {
  const yearEaster = easter(date.getUTCFullYear());
  let found = date;
  while (
    !isSunday(found) &&
    !['12-25', '1-6'].includes(monthDay(found)) &&
    ![-46, 39].includes(diffDays(found, yearEaster))
  )
    found = addDays(found, -1);
  return found;
}

const FIXED = { '12-25': 'Christmas', '1-1': 'Holy Name', '1-6': 'Epiphany' };

function key1979(date, weekday = false) {
  if (FIXED[monthDay(date)]) return FIXED[monthDay(date)];
  const year = date.getUTCFullYear();
  const [month, dayOfMonth] = monthDay(date).split('-').map(Number);
  const sunday = isSunday(date);
  if (date >= advent(year)) {
    if (!sunday) return null;
    if (month === 12 && dayOfMonth > 25) return '1 Christmas';
    return `${Math.floor(diffDays(date, advent(year)) / 7) + 1} Advent`;
  }
  if (month === 1 && dayOfMonth < 6) return sunday ? '2 Christmas' : null;
  const days = diffDays(date, easter(year));
  if (days > -7 && days <= 6 && days !== 0) {
    const holyWeek = {
      '-3': 'Maundy Thursday',
      '-2': 'Good Friday',
      '-1': 'Holy Saturday',
    };
    const week = days < 0 ? 'Holy Week' : 'Easter Week';
    return holyWeek[days] || `${DAY_NAMES[date.getUTCDay()]} in ${week}`;
  }
  if (days === -46) return 'Ash Wednesday';
  if (days === 39) return 'Ascension';
  if (!sunday) return null;
  if (days < -49)
    return `${Math.floor((diffDays(date, day(year, 1, 1)) + 1) / 7)} Epiphany`;
  if (days === -49) return 'Last Epiphany';
  if (days < 0) return days === -7 ? 'Palm Sunday' : `${(days + 49) / 7} Lent`;
  if (days < 49) return days === 0 ? 'Easter Day' : `${days / 7 + 1} Easter`;
  if (days === 49 && !weekday) return 'Pentecost';
  if (days === 56 && !weekday) return 'Trinity';
  return `Proper ${proper(date)}`;
}

const DAYS_1928 = {
  '-46': 'Ash Wednesday',
  '-6': 'Monday before Easter',
  '-5': 'Tuesday before Easter',
  '-4': 'Wednesday before Easter',
  '-3': 'Maundy Thursday',
  '-2': 'Good Friday',
  '-1': 'Easter Even',
  1: 'Monday in Easter Week',
  2: 'Tuesday in Easter Week',
  3: 'Easter',
  4: 'Easter',
  5: 'Easter',
  6: 'Easter',
  39: 'Ascension Day',
  42: 'Sunday after Ascension',
  49: 'Whitsunday',
  50: 'Monday in Whitsun Week',
  51: 'Tuesday in Whitsun Week',
  56: 'Trinity Sunday',
};

function key1928(date) {
  if (['12-25', '1-6'].includes(monthDay(date))) return FIXED[monthDay(date)];
  const days = diffDays(date, easter(date.getUTCFullYear()));
  if (DAYS_1928[days]) return DAYS_1928[days];
  if (!isSunday(date)) return null;
  const [week] = key('1928', date);
  if (['Trinity 25', 'Trinity 26'].includes(week))
    return omittedEpiphanySunday(date, week);
  return week.startsWith('Before Advent') ? 'Before Advent' : week;
}

function seasonal1928(date) {
  if (monthDay(date) === '1-1')
    return isSunday(date) ? data1928.holy_days['1-1'] : null;
  return data1928.seasonal[key1928(date)];
}

const seasonal1979 = (date, own = date, weekday = false) =>
  data1979.years[yearLetter(date)][key1979(own, weekday)];

// Without the set "at the First Communion", which is for the feast itself.
const weekdaySet = (entry) => entry && { '': entry[''] };

// The day's services -------------------------------------------------------------

// The entry of a day kept for an occasion, or false for other days.
function occasion(name, rank, is1979) {
  const { occasions, holy_days: holyDays } = is1979 ? data1979 : data1928;
  if (rank === 'EMBER_DAY') return occasions[is1979 ? 'Ministry' : 'Ember'];
  if (rank === 'ROGATION_DAY')
    return occasions[is1979 ? 'Rogation Days' : 'Rogation'];
  if (name.includes('Thanksgiving Day'))
    return is1979 ? holyDays.Thanksgiving : occasions.Thanksgiving;
  if (
    /^(Memorial Day|Remembrance Day|Commemoration of the Faithful Departed)/.test(
      name
    )
  )
    return occasions[is1979 ? 'Departed' : 'Burial'];
  if (name.startsWith('Canada Day')) return occasions.Nation;
  return false;
}

// "6-1" for the saint's own "June 1".
function monthAndDay(dated) {
  const [month, number] = (dated || '').split(' ');
  return dated && `${MONTHS.indexOf(month) + 1}-${number}`;
}

const isSaint = (rank) => rank?.name?.startsWith('COMMEMORATION');

// The common of a saint in the 1979 book ("a Martyr"), or null for other days
// (eucharistic_lectionaries.py common).
export function common1979({ name, rank, date_string: dated }) {
  if (!isSaint(rank) || occasion(name, rank.name, true) !== false) return null;
  return `a ${COMMONS[monthAndDay(dated)] || 'Saint'}`;
}

const COMMONS_2019 = {
  Martyr: 'a Martyr',
  Missionary: 'a Missionary or Evangelist',
  Pastor: 'a Pastor',
  'Theologian and Teacher': 'a Teacher of the Faith',
  Monastic: 'a Monastic or Religious',
};

// The same in the BCP 2019, or null where the kind of saint isn't known here.
export function common2019({ rank, date_string: dated }) {
  return (isSaint(rank) && COMMONS_2019[COMMONS[monthAndDay(dated)]]) || null;
}

function entryOf(table, { name, rank, date_string: dated }, date) {
  const is1979 = table.startsWith('1979');
  if (rank.name.includes('FERIA')) {
    const source = properDay(date);
    return is1979
      ? seasonal1979(source, source, true)
      : weekdaySet(seasonal1928(date) || seasonal1928(source));
  }
  const special = occasion(name, rank.name, is1979);
  if (special !== false) return special;

  const tables = is1979 ? data1979 : data1928;
  const kept = name.startsWith('Eve of ') ? addDays(date, 1) : date;
  if (/All Saints['’] Sunday$/.test(name)) return tables.holy_days['11-1'];
  const own = monthAndDay(dated);
  if (rank.name.startsWith('COMMEMORATION'))
    return is1979
      ? data1979.commons[COMMONS[own] || 'Saint']
      : data1928.occasions.Saint;
  if (own) {
    if (tables.holy_days[own]) return tables.holy_days[own];
    if (FIXED[own]) {
      const fixed = day(kept.getUTCFullYear(), ...own.split('-').map(Number));
      return is1979 ? seasonal1979(kept, fixed) : seasonal1928(fixed);
    }
    return is1979 || own === '9-14' ? null : data1928.occasions.Saint;
  }
  if (is1979) return seasonal1979(kept);
  const entry = seasonal1928(kept);
  return isSunday(kept) ? entry : weekdaySet(entry);
}

// Of the feast's services, those that its eve keeps.
function eveningOnly(name, services) {
  if (!name.startsWith('Eve of ')) return services;
  const vigils = Object.entries(services).filter(([title]) =>
    title.includes('Vigil')
  );
  if (vigils.length) return Object.fromEntries(vigils);
  if (name.includes('Christmas') && services.I && services.III)
    return { I: services.I };
  const communion = services['At the First Communion'];
  if (communion && Object.keys(services).length === 2) return { '': communion };
  return services;
}

/*
  The commemoration's services on the date, by name ("" when it has only one),
  each a list of readings. A lesson has its passages (full, short), a psalm its
  portions (psalm, shortPsalm), and alternatives share a number.
*/
export function eucharistReadings(table, commemoration, date, psalter) {
  const entry = entryOf(table, commemoration, date) || {};
  return Object.fromEntries(
    Object.entries(eveningOnly(commemoration.name, entry)).map(
      ([name, slots]) => [name, service(name, slots, psalter)]
    )
  );
}
