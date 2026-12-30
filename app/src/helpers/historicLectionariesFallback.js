/*
  TEST SITE ONLY. The older lectionaries (the Reformed Episcopal Church's of
  2005, the 1928 Prayer Book's of 1945, and its own Table of Lessons of 1928)
  are a server feature (site/office/historic_lectionaries.py), but the test
  site talks to the live server, which doesn't have them yet. Until it does,
  this adds them to the Morning & Evening Prayer Lectionary setting, and swaps
  the psalms and lessons after the office loads, as lectionary1979Fallback.js
  does for the 1979 lectionary. One thing the server does is left out: when a
  table appoints Psalm 95 first, it is dropped from the psalms here, but the
  invitatory isn't changed to say it in full in place of the Venite. Once the
  server sends the choices itself, none of this runs.
*/
import rec2005 from '../../../site/office/data/lectionary_rec2005.json';
import lectionary1945 from '../../../site/office/data/lectionary_1945.json';
import lectionary1928 from '../../../site/office/data/lectionary_1928.json';
import {
  advent,
  chosen,
  easter,
  FEASTS_2019,
  line,
  OFFICE_SETTING,
  passageLines,
  psalmLines,
  psalmList,
} from './lectionary1979Fallback';
import { hasEucharistLessons } from './principalLiturgyFallback';
import { psalterSource, rowName, sourced, withDay } from './readingSources';

const DATA = {
  'rec-2005': rec2005,
  1945: lectionary1945,
  1928: lectionary1928,
};
export const SUBHEADINGS = {
  'rec-2005': 'Reformed Episcopal Church Lectionary',
  1945: '1928 Prayer Book Lectionary (1945)',
  1928: '1928 Prayer Book Table of Lessons',
};
// ThirtyDayPsalterDay (office/models.py): the monthly Psalter, read with the 1928 table on days it appoints no psalms.
const THIRTY_DAYS = {
  1: ['1,2,3,4,5', '6,7,8'],
  2: ['9,10,11', '12,13,14'],
  3: ['15,16,17', '18'],
  4: ['19,20,21', '22,23'],
  5: ['24,25,26', '27,28,29'],
  6: ['30,31', '32,33,34'],
  7: ['35,36', '37'],
  8: ['38,39,40', '41,42,43'],
  9: ['44,45,46', '47,48,49'],
  10: ['50,51,52', '53,54,55'],
  11: ['56,57,58', '59,60,61'],
  12: ['62,63,64', '65,66,67'],
  13: ['68', '69,70'],
  14: ['71,72', '73,74'],
  15: ['75,76,77', '78'],
  16: ['79,80,81', '82,83,84,85'],
  17: ['86,87,88', '89'],
  18: ['90,91,92', '93,94'],
  19: ['95,96,97', '98,99,100,101'],
  20: ['102,103', '104'],
  21: ['105', '106'],
  22: ['107', '108,109'],
  23: ['110,111,112,113', '114,115'],
  24: ['116,117,118', '119:1-32'],
  25: ['119:33-72', '119:73-104'],
  26: ['119:105-144', '119:145-176'],
  27: ['120,121,122,123,124,125', '126,127,128,129,130,131'],
  28: ['132,133,134,135', '136,137,138'],
  29: ['139,140', '141,142,143'],
  30: ['144,145,146', '147,148,149,150'],
  31: ['120,121,122,123,124,125,126,127', '128,129,130,131,132,133,134'],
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

const day = (y, m, d) => new Date(Date.UTC(y, m - 1, d));
const addDays = (date, n) => new Date(date.getTime() + n * 86400000);
const diffDays = (a, b) => Math.round((a - b) / 86400000);
const dated = (date) => `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}`;
const monthDay = (date) => (date.getUTCMonth() + 1) * 100 + date.getUTCDate();

const SEASONAL = Object.fromEntries(
  Object.entries(DATA).map(([table, data]) => [
    table,
    new Map(data.seasonal.map((e) => [`${e.week}|${e.day}`, e])),
  ])
);
const entryFor = (table, week, weekday) =>
  SEASONAL[table].get(`${week}|${weekday}`);

function firstSundayAfterEpiphany(year) {
  const january7 = day(year, 1, 7);
  return addDays(january7, (7 - january7.getUTCDay()) % 7);
}

// The Wednesday, Friday and Saturday after Holy Cross Day (September 14).
function autumnEmberDay(date) {
  const cross = day(date.getUTCFullYear(), 9, 14);
  const wednesday = addDays(cross, (3 - cross.getUTCDay() + 7) % 7 || 7);
  return [0, 2, 3].some((n) => diffDays(date, wednesday) === n);
}

export function sundaysAfterTrinity(year) {
  const trinity = addDays(easter(year), 56);
  return Math.floor(diffDays(advent(year), trinity) / 7) - 1;
}

// As historic_lectionaries.key: [week, day] in the table's church year.
export function key(table, date) {
  const weekday = DAY_NAMES[date.getUTCDay()];
  const year = date.getUTCFullYear();
  const md = monthDay(date);
  const firstAdvent = advent(year);
  if (date >= firstAdvent && md < 1225) {
    const week = `Advent ${Math.floor(diffDays(date, firstAdvent) / 7) + 1}`;
    if (md === 1224 && weekday !== 'Sunday' && entryFor(table, week, 'Dec 24'))
      return [week, 'Dec 24'];
    return [week, weekday];
  }
  if (md >= 1225 || md <= 106) {
    if (weekday === 'Sunday' && ![1225, 101, 106].includes(md))
      return [md >= 1225 ? 'Christmas 1' : 'Christmas 2', 'Sunday'];
    return ['Christmas', dated(date)];
  }
  const yearEaster = easter(year);
  const sunday = addDays(date, -date.getUTCDay());
  const epiphany1 = firstSundayAfterEpiphany(year);
  if (date < epiphany1) {
    if (entryFor(table, 'Christmas', dated(date)))
      return ['Christmas', dated(date)];
    return ['Epiphany', weekday];
  }
  if (date < addDays(yearEaster, -63)) {
    const n = Math.min(6, Math.floor(diffDays(sunday, epiphany1) / 7) + 1);
    return [`Epiphany ${n}`, weekday];
  }
  const before = diffDays(yearEaster, sunday);
  const gesimas = { 63: 'Septuagesima', 56: 'Sexagesima', 49: 'Quinquagesima' };
  if (gesimas[before]) return [gesimas[before], weekday];
  if (date < yearEaster) return [`Lent ${6 - (before / 7 - 1)}`, weekday];
  const after = Math.floor(diffDays(sunday, yearEaster) / 7);
  if (after === 0) return ['Easter', weekday];
  if (after <= 5) return [`Easter ${after}`, weekday];
  if (after <= 8)
    return [['Ascension', 'Whitsunday', 'Trinity'][after - 6], weekday];
  if (
    table !== '1928' &&
    autumnEmberDay(date) &&
    entryFor(table, 'Autumn Ember', weekday)
  )
    return ['Autumn Ember', weekday];
  const number = after - 8;
  const total = sundaysAfterTrinity(year);
  if (table === '1928') {
    if (number === total) return ['Before Advent 1', weekday];
    return [`Trinity ${Math.min(number, 26)}`, weekday];
  }
  if (number > total - 3)
    return [`Before Advent ${total - number + 1}`, weekday];
  return [`Trinity ${Math.min(number, 24)}`, weekday];
}

// The Sunday after the Epiphany whose lessons a 25th or 26th Sunday after Trinity reads (1928).
export function omittedEpiphanySunday(date, week) {
  const extra = sundaysAfterTrinity(date.getUTCFullYear()) - 1 - 24;
  const position = Number(week.split(' ')[1]) - 24;
  return `Epiphany ${6 - extra + position}`;
}

// Printed among the days of Christmas, by date, but the calendar may keep them on a later day.
const CHRISTMAS_HOLY_DAYS = ['Dec 26', 'Dec 27', 'Dec 28'];

function holyDay(table, feast) {
  if (!feast) return null;
  if (CHRISTMAS_HOLY_DAYS.includes(feast))
    return entryFor(table, 'Christmas', feast);
  return (
    DATA[table].holy_days.find((e) =>
      feast === 'thanksgiving'
        ? e.special === 'thanksgiving'
        : `${MONTHS[e.month - 1]} ${e.day}` === feast
    ) || null
  );
}

function properPsalms1928(date, week, weekday, feast) {
  // A holy day's psalms are for the day the calendar keeps it; Christmas and the like never move.
  const isToday = (own) => own === (holyDay('1928', own) ? feast : dated(date));
  return (
    lectionary1928.proper_psalms.find(
      (e) =>
        (e.special && e.special === feast) ||
        (e.month && isToday(`${MONTHS[e.month - 1]} ${e.day}`)) ||
        (e.week && e.week === week && e.weekday === weekday)
    ) || null
  );
}

const asPassages = (lesson) => (Array.isArray(lesson) ? lesson : [lesson]);

// As CONDITIONS in office/historic_lectionaries.py: the days, counted from
// Easter Day, on which a holy day has another lesson.
const CONDITIONS = {
  'after Septuagesima': [-62, -1],
  'after Easter': [1, Infinity],
  'in the week after Trinity': [57, 62],
  'in the week of Trinity I': [63, 69],
  'before Trinity III': [1, 76],
  'after Trinity III': [78, Infinity],
};

function applies(condition, date) {
  if (condition === 'on January 13') return monthDay(date) === 113;
  const days = diffDays(date, easter(date.getUTCFullYear()));
  const [first, last] = CONDITIONS[condition];
  return days >= first && days <= last;
}

// As PSALTER_2019 in office/historic_lectionaries.py: portions that have other
// numbers in the contemporary psalter.
const PSALTER_2019 = {
  '74:1-11': '74:1-10',
  '74:12-24': '74:11-23',
  '89:1-18': '89:1-17',
  '89:1-19': '89:1-18',
  '89:1-30': '89:1-29',
  '89:19-37': '89:18-37',
  '89:19-38': '89:18-38',
};

export function historicPsalms(citations, translation) {
  return psalmList(
    citations,
    translation === 'traditional' ? {} : PSALTER_2019
  );
}

/*
  As historic_lectionaries.appointed. feast and eveningFeast ("Nov 30", or
  "thanksgiving") come from the BCP 2019 calendar (feastsFromCalendar).
*/
export function appointed(table, date, office, { feast, eveningFeast } = {}) {
  const [week, weekday] = key(table, date);
  const entry = entryFor(table, week, weekday);
  let title = entry?.title || '';
  let sets = entry?.[office];
  let source = 'seasonal';
  if (office === 'ep' && eveningFeast && eveningFeast !== feast) {
    const eve =
      eveningFeast === 'thanksgiving' ? null : holyDay(table, eveningFeast);
    if (eve?.eve) {
      title = `Eve of ${eve.title}`;
      sets = eve.eve;
      source = 'eve';
    }
  }
  if (source === 'seasonal') {
    const holy = holyDay(table, feast);
    if (holy?.[office]) {
      title = holy.title;
      sets = holy[office];
      source = 'holy day';
    }
  }
  if (entry && source === 'seasonal' && entry.use === 'omitted epiphany') {
    sets = entryFor(table, omittedEpiphanySunday(date, week), 'Sunday')[office];
  }
  const first = (sets || [{}])[0];
  const condition = Object.keys(first.when || {}).find((c) => applies(c, date));
  const lessons = condition ? first.when[condition] : first.lessons || [];
  const result = {
    title,
    psalms: first.psalms || null,
    lessons: lessons.map(asPassages),
    psalmsFrom: SUBHEADINGS[table],
    occasion: { eve: 'eve', 'holy day': 'feast' }[source] || '',
  };
  if (table === '1928') {
    const proper =
      source === 'eve' ? null : properPsalms1928(date, week, weekday, feast);
    const sunday =
      weekday === 'Sunday' ? lectionary1928.sunday_psalms[week] : null;
    const psalms = proper || sunday;
    result.psalms = psalms ? psalms[office] : null;
    result.psalmsFrom = proper
      ? 'Proper Psalms'
      : sunday
        ? 'Psalms for the Sundays'
        : '';
  }
  // An ordinary weekday's title is only "Tuesday".
  const name = title && title !== weekday ? title : rowName(week, weekday);
  result.lessonsSource = withDay(SUBHEADINGS[table], name);
  // Without psalms, the monthly Psalter is read.
  const psalmsFrom = [...new Set([SUBHEADINGS[table], result.psalmsFrom])];
  result.source = result.psalms
    ? withDay(psalmsFrom.filter(Boolean).join(', '), name)
    : psalterSource('30', date.getUTCDate());
  return result;
}

function feastOf(commemoration) {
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

export function feastsFromCalendar(calendarDay) {
  return {
    feast: feastOf(calendarDay?.commemorations?.[0]),
    eveningFeast: feastOf(calendarDay?.evening_commemorations?.[0]),
  };
}

// The settings -------------------------------------------------------------

export function serverHasHistoricLectionaries(available) {
  return (available || []).some(
    (s) =>
      s.name === OFFICE_SETTING &&
      s.options?.some(
        (o) => o.value === 'rec-2005' && !o.uuid?.startsWith('test-site-')
      )
  );
}

// As office/migrations/0043_historic_lectionaries.py.
const OFFICE_OPTIONS = [
  [
    'Reformed Episcopal Church (2005)',
    'rec-2005',
    'The psalms and lessons for the Christian Year of the Reformed Episcopal Church’s Book of Common Prayer (2005), each day of the church year',
  ],
  [
    '1928 Prayer Book, 1945 Lectionary',
    '1945',
    'The psalms and lessons for the Christian Year authorized in 1943 for the 1928 Book of Common Prayer and printed in it from 1945',
  ],
  [
    '1928 Prayer Book, Original Table',
    '1928',
    'The 1928 Book of Common Prayer’s own Table of Lessons, used until 1944, with its Proper Psalms and Psalms for the Sundays, and the 30-day Psalter on other days',
  ],
];

export function withHistoricLectionarySettings(available) {
  if (!Array.isArray(available) || serverHasHistoricLectionaries(available))
    return available;
  return available.map((s) => {
    if (s.name !== OFFICE_SETTING) return s;
    const options = s.options.filter(
      (o) => !OFFICE_OPTIONS.some(([, value]) => value === o.value)
    );
    return {
      ...s,
      options: [
        ...options,
        ...OFFICE_OPTIONS.map(([name, value, description], i) => ({
          uuid: `test-site-${s.name}-${value}`,
          name,
          description,
          value,
          order: options.length + i,
          abbreviation: 'ABCDEFGHIJ'[options.length + i],
        })),
      ],
    };
  });
}

// The office ---------------------------------------------------------------

function isoDate(date) {
  return day(date.getFullYear(), date.getMonth() + 1, date.getDate());
}

/*
  The modules with the older lectionary's psalms and lessons, or null when
  nothing changes.
*/
export async function withHistoricLectionaries(
  modules,
  { office, date, settings, apiUrl, available, calendarDay }
) {
  if (serverHasHistoricLectionaries(available)) return null;
  const which = { morning_prayer: 'mp', evening_prayer: 'ep' }[office];
  if (!which || !Array.isArray(modules)) return null;
  const table = chosen(settings, which);
  if (!DATA[table]) return null;
  if (hasEucharistLessons(modules, settings)) return null;
  const appointedDay = appointed(
    table,
    isoDate(date),
    which,
    feastsFromCalendar(calendarDay)
  );
  // Two lessons, even where the server sent three.
  const replaced = modules
    .filter((m) => m.name !== 'Third Reading')
    .map((m) => ({ ...m }));
  for (const [index, name] of [
    [0, 'First Reading'],
    [1, 'Second Reading'],
  ]) {
    const module = replaced.find((m) => m.name === name);
    const passages = appointedDay.lessons[index];
    if (!module || !passages) continue;
    const lines = [module.lines[0]];
    for (const text of passages)
      lines.push(...(await passageLines(text, settings, apiUrl)));
    module.lines = sourced(lines, appointedDay.lessonsSource);
  }
  const module = replaced.find((m) => m.name === 'Psalms');
  if (module) {
    const thirtyDays = !appointedDay.psalms;
    const psalms = thirtyDays
      ? THIRTY_DAYS[isoDate(date).getUTCDate()][which === 'mp' ? 0 : 1].split(
          ','
        )
      : appointedDay.psalms.split(',');
    // Psalm 95 first is said in place of the Venite.
    const citations =
      !thirtyDays && which === 'mp' && psalms[0] === '95' && psalms.length > 1
        ? psalms.slice(1)
        : psalms;
    const list = historicPsalms(citations, settings.psalm_translation);
    const gloria = module.lines.findIndex((l) =>
      /^Glory be to the Father/.test(l.content || '')
    );
    const tail = gloria > 0 ? module.lines.slice(gloria - 1) : [];
    module.lines = [
      line(
        list.length > 1 ? 'The Psalms Appointed' : 'The Psalm Appointed',
        'heading',
        { source: appointedDay.source }
      ),
      line(
        thirtyDays ? 'Thirty Day Cycle' : appointedDay.psalmsFrom,
        'subheading'
      ),
      ...(await psalmLines(list, settings, apiUrl)),
      ...tail,
    ];
  }
  return replaced;
}
