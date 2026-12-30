/*
  Where a day's psalms and lessons come from: which lectionary, which of its
  years, and which of its days. The Readings page has a note under each citation
  and the offices a tooltip on each heading (components/ReadingSource.vue).

  Neither the server nor its stand-ins say this, so it is worked out again from
  the settings, the date and the calendar. In an office, a lesson that isn't the
  one expected here has no source, rather than a wrong one.
*/
import {
  appointed1979,
  isLesserSaint,
} from './eucharistAtMorningPrayerFallback';
import { EUCHARIST_NAMES, yearLetter } from './eucharistFallback';
import {
  appointed as appointedHistoric,
  feastsFromCalendar as historicFeasts,
  key as historicKey,
  SUBHEADINGS,
} from './historicLectionariesFallback';
import {
  appointed,
  chosen,
  feastsFromCalendar,
  madeUp,
  middayPassages,
  passage,
  temporalKeys,
  yearNumber,
} from './lectionary1979Fallback';
import { aelfricSupplement } from './middayReadingsFallback';
import { hasEucharistLessons } from './principalLiturgyFallback';

const OFFICE_2019 = 'BCP 2019 Daily Office Lectionary';
const EUCHARIST_2019 =
  'BCP 2019 Sunday, Holy Day, and Commemoration Lectionary';
const OFFICE_1979 = '1979 Daily Office Lectionary';
const CUSTOMARY = 'Saint Aelfric Customary';
const LESSONS = ['First Reading', 'Second Reading', 'Third Reading'];
const MONTHS = {
  Jan: 'January',
  Feb: 'February',
  Mar: 'March',
  Apr: 'April',
  May: 'May',
  Jun: 'June',
  Jul: 'July',
  Aug: 'August',
  Sep: 'September',
  Oct: 'October',
  Nov: 'November',
  Dec: 'December',
};

const utcDate = (date) =>
  new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
const yearName = (number) => (number === 1 ? 'Year One' : 'Year Two');
const plain = (name) => String(name || '').replace(/<[^>]*>/g, '');
const withDay = (source, day) => (day ? `${source}: ${day}` : source);

// A table's own name for a day: "Thursday, Week of 3 Advent", "December 29".
function rowName([week, day]) {
  const [month, number] = day.split(' ');
  if (MONTHS[month] && number) return `${MONTHS[month]} ${number}`;
  return week ? `${day}, ${week}` : '';
}

const psalterSource = (cycle, date) =>
  String(cycle) === '60'
    ? 'BCP 2019 Psalter, 60-day cycle'
    : `BCP 2019 Psalter, 30-day cycle: day ${date.getDate()}`;

/*
  The 1979 or an older Daily Office lectionary's day for "mp" or "ep", as
  { psalms, lessons }: the sources, and with each lesson the passages it reads.
*/
function officeSources(table, office, { date, calendarDay }) {
  const day = utcDate(date);
  if (table.startsWith('1979')) {
    const once = table === '1979-3';
    const feasts = feastsFromCalendar(calendarDay);
    const entry = appointed(day, office, once, feasts);
    const number = yearNumber(day);
    const name = entry.title || rowName(temporalKeys(day)[0]);
    const source = (year) =>
      withDay(
        entry.occasion
          ? `${OFFICE_1979}, Holy Days`
          : `${OFFICE_1979}, ${yearName(year)}`,
        name
      );
    // At Evening Prayer the first lesson is usually the other year's.
    const [ownFirst] = appointed(day, office, true, feasts).lessons;
    const borrowed = !entry.occasion && entry.lessons[0] !== ownFirst;
    return {
      psalms: source(number),
      lessons: entry.lessons.map((citation, index) => ({
        passages: [passage(citation), passage(citation, true)],
        source:
          index === 0 && borrowed
            ? `${source(3 - number)} (at Evening Prayer the first lesson is the other year’s)`
            : source(number),
      })),
    };
  }
  const entry = appointedHistoric(
    table,
    day,
    office,
    historicFeasts(calendarDay)
  );
  // These tables title an ordinary weekday only "Tuesday".
  const row = historicKey(table, day);
  const name =
    entry.title && entry.title !== row[1] ? entry.title : rowName(row);
  const book = SUBHEADINGS[table];
  const psalms = [...new Set([book, entry.psalmsFrom])].join(', ');
  return {
    psalms: entry.psalms ? withDay(psalms, name) : psalterSource('30', date),
    lessons: entry.lessons.map((passages) => ({
      passages,
      source: withDay(book, name),
    })),
  };
}

// The readings page ------------------------------------------------------------

// The source of each reading of a service of the Readings page, in order.
export function serviceSources(service, { date, settings, calendarDay }) {
  const { readings = [], lectionary } = service || {};
  if (!date) return readings.map(() => '');
  const isOffice = service.type === 'daily_office';
  const office = service.name?.startsWith('Evening Prayer') ? 'ep' : 'mp';

  const table = chosen(settings || {}, office);
  if (isOffice && [OFFICE_1979, SUBHEADINGS[table]].includes(lectionary)) {
    const { psalms, lessons } = officeSources(table, office, {
      date,
      calendarDay,
    });
    return readings.map(({ full }) =>
      full.reading_number === 0
        ? psalms
        : lessons[full.reading_number - 1]?.source || ''
    );
  }
  // The 2019 Office gives its psalms by both cycles; a lesser saint's lessons,
  // read there from the Eucharist, have none.
  if (isOffice && readings.some(({ full }) => full.cycle))
    return readings.map(({ full }) =>
      full.cycle ? psalterSource(full.cycle, date) : OFFICE_2019
    );
  const name = lectionary || EUCHARIST_2019;
  const threeYears =
    /SUNDAY|FERIA/.test(service.rank || '') &&
    [EUCHARIST_2019, EUCHARIST_NAMES['1979-2']].includes(name);
  const source = threeYears
    ? `${name}, Year ${yearLetter(utcDate(date))}`
    : name;
  return readings.map(() => source);
}

// The offices --------------------------------------------------------------------

const subheadings = (module) =>
  (module?.lines || [])
    .filter(({ line_type }) => line_type === 'subheading')
    .map(({ content }) => String(content).trim());

// The sources of an office with the Eucharist's psalm and lessons, by module.
function eucharistSources(modules, { date, settings, calendarDay }) {
  const commemorations = calendarDay?.commemorations || [];
  const [primary] = commemorations;
  const kept =
    primary?.rank?.precedence <= 4
      ? primary
      : commemorations.find((c) => c.rank && isLesserSaint(c));
  if (!kept) return {};
  const lessons = chosen(settings, 'mp').startsWith('1979')
    ? appointed1979(kept, date, settings.psalm_translation).lessons
    : [];
  const year = kept.rank.name.includes('SUNDAY')
    ? `, Year ${yearLetter(utcDate(date))}`
    : '';
  const source = withDay(
    `${lessons.length ? EUCHARIST_NAMES['1979-2'] : EUCHARIST_2019}${year}`,
    plain(kept.name)
  );
  const isRead = (module, index) =>
    !lessons.length ||
    subheadings(module).some((text) =>
      [lessons[index]?.full, lessons[index]?.short].includes(text)
    );
  return Object.fromEntries([
    ['Psalms', source],
    ...LESSONS.map((name, index) => [
      name,
      isRead(
        modules.find((m) => m.name === name),
        index
      ) && source,
    ]),
  ]);
}

function dailySources(modules, office, context) {
  const { date, settings } = context;
  const module = (name) => modules.find((m) => m.name === name);
  const [psalmsFrom] = subheadings(module('Psalms'));
  if (
    office === 'mp' &&
    (psalmsFrom === 'Sunday & Holy Day Psalms' ||
      hasEucharistLessons(modules, settings))
  )
    return eucharistSources(modules, context);

  const table = chosen(settings, office);
  if (table !== '2019') {
    const { psalms, lessons } = officeSources(table, office, context);
    return Object.fromEntries([
      ['Psalms', psalms],
      ...LESSONS.map((name, index) => {
        const lesson = lessons[index];
        const isRead = subheadings(module(name)).some((text) =>
          lesson?.passages.includes(text)
        );
        return [name, isRead && lesson.source];
      }),
    ]);
  }
  // In the two-year cycle both offices read the lessons of one of them.
  const lessons =
    Number(settings.reading_cycle) === 2
      ? `${OFFICE_2019}, ${date.getFullYear() % 2 ? 'Morning' : 'Evening'} Prayer (two-year cycle)`
      : OFFICE_2019;
  return {
    Psalms: psalterSource(settings.psalter, date),
    'First Reading':
      settings.apocrypha_readings === 'alternate'
        ? `${lessons}, with an alternate for a lesson from the Apocrypha`
        : lessons,
    'Second Reading': lessons,
  };
}

function middaySources({ date, settings }) {
  const own = 'BCP 2019, Midday Prayer';
  const day = utcDate(date);
  const choice = chosen(settings, 'midday');
  let reading = choice === '2019' ? own : `${own}, by the ${CUSTOMARY}`;
  if (choice === '1979-supplement') {
    if (middayPassages(day).length)
      reading = `Supplementary readings for the ${OFFICE_1979}, ${yearName(yearNumber(day))}`;
    else if (madeUp(day, chosen(settings, 'mp') === '1979-3').length)
      reading = OFFICE_1979;
  } else if (choice === 'aelfric-supplement' && aelfricSupplement(day).length) {
    reading = `${CUSTOMARY}, Supplemental Lectionary`;
  }
  const psalms =
    settings.alternative_lectionaries === 'on' &&
    settings.midday_prayer_psalms === 'aelfric';
  return { Psalms: psalms ? CUSTOMARY : own, Scripture: reading };
}

function complineSources({ settings }) {
  const source = (setting) =>
    settings[setting] === 'aelfric' ? CUSTOMARY : 'BCP 2019, Compline';
  return {
    Psalms: source('compline_psalms'),
    Scripture: source('compline_reading'),
  };
}

/*
  The modules of an office of the Daily Office, with the source of each reading
  as `source` on the line of its heading.
*/
export function withReadingSources(modules, context) {
  const { office, settings } = context;
  if (!Array.isArray(modules) || !settings || !context.date) return modules;
  let sources = {};
  if (office === 'morning_prayer')
    sources = dailySources(modules, 'mp', context);
  else if (office === 'evening_prayer')
    sources = dailySources(modules, 'ep', context);
  else if (office === 'midday_prayer') sources = middaySources(context);
  else if (office === 'compline') sources = complineSources(context);
  return modules.map((module) => {
    const source = sources[module.name];
    const at = source
      ? module.lines.findIndex(({ line_type }) => line_type === 'heading')
      : -1;
    if (at < 0) return module;
    return {
      ...module,
      lines: module.lines.with(at, { ...module.lines[at], source }),
    };
  });
}
