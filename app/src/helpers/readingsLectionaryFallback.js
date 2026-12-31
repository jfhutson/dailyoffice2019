/*
  TEST SITE ONLY. The server gives the Readings page the psalms and lessons of
  the lectionary chosen for Morning and Evening Prayer
  (alternative_lectionary_service in site/office/api/views/index.py), and the
  Holy Eucharist the same Prayer Book's readings (eucharist_readings there), but
  the live server doesn't yet. Until it does, this puts them in place of the
  2019 lectionary's, from the same tables as the office's stand-ins (the
  Eucharist's are in eucharistFallback.js). The live server
  would read the 2019 lessons aloud, so these services are marked `imitated`
  and have no audio. Once the server names a service's `lectionary` (null for
  the 2019), none of this runs.
*/
import {
  APOCRYPHA,
  appointed as appointed1979,
  bibleText,
  chosen,
  feastsFromCalendar,
  passage,
  psalm,
  psalms1979,
} from './lectionary1979Fallback';
import {
  common1979,
  EUCHARIST_NAMES,
  eucharistReadings,
  yearLetter,
} from './eucharistFallback';
import {
  appointed as appointedHistoric,
  historicPsalms,
  SUBHEADINGS,
} from './historicLectionariesFallback';
import { commonSource, eucharistSource, OFFICE_1979 } from './readingSources';

const OFFICES = { mp: 'Morning Prayer', ep: 'Evening Prayer' };
const NUMBERS = ['First', 'Second', 'Third'];

const notice = (what) => `<p>The text of ${what} could not be loaded.</p>`;

// The Eucharist's portions can be in parts (ranges), with a citation.
const citationOf = ({ number, from, to, citation }) =>
  citation || `${number}${from ? `:${from}-${to}` : ''}`;

function escaped(text) {
  const element = document.createElement('span');
  element.textContent = text;
  return element.innerHTML;
}

// As psalm_html in psalter/utils.py, with simplified citations.
function psalmHtml(portion, data, { psalms, style }) {
  const traditional = psalms === 'traditional';
  const { from, to } = portion;
  const parts = portion.ranges || (from ? [[from, to]] : null);
  const verses = data.verses.filter(
    ({ number }) => !parts || parts.some(([a, b]) => number >= a && number <= b)
  );
  const lines = verses.map((v, i) => {
    const first = traditional ? v.first_half_tle : v.first_half;
    const second = traditional ? v.second_half_tle : v.second_half;
    if (!first || !second) return '';
    const strong = (text, on) =>
      on ? `<strong>${escaped(text)}</strong>` : escaped(text);
    const whole = !['half_verse', 'unison', 'none'].includes(style);
    const answer = whole && i % 2 === 1;
    const section = v.section_heading
      ? `<h4 class='psalm-section'>${escaped(v.section_heading)}</h4>`
      : '';
    return (
      `${section}<p class='hanging-indent'><sup class='versenum'>${v.number}</sup> ` +
      `${strong(first, answer)} <span class='asterisk'>*</span> </p>` +
      `<p class='indent'>${strong(second, answer || style === 'half_verse')}</p>`
    );
  });
  return `<div class='psalm'><h3>${citationOf(portion)}</h3>${lines.join('')}</div>`;
}

export async function psalmReading(portions, source, context) {
  const plural = portions.length > 1 ? 's' : '';
  const texts = await Promise.all(
    portions.map(async (portion) =>
      psalmHtml(portion, await psalm(portion.number, context.apiUrl), context)
    )
  ).catch(() => [notice('these psalms')]);
  const format = {
    name: `The Psalm${plural}`,
    citation: `Psalm${plural} ${portions.map(citationOf).join(', ')}`,
    text: texts.join(''),
    testament: 'OT',
    cycle: null,
    reading_number: 0,
    source,
  };
  return { full: format, abbreviated: format };
}

async function lessonFormat(passages, index, source, { translation, apiUrl }) {
  const texts = await Promise.all(
    passages.map((text) =>
      bibleText(text, { bible_translation: translation }, apiUrl).catch(() =>
        notice('this reading')
      )
    )
  );
  const book = passages[0].replace(/\s+\d.*$/, '');
  return {
    name: `The ${NUMBERS[index]} Lesson`,
    citation: passages.join('; '),
    text: texts.join(''),
    testament: APOCRYPHA.has(book) ? 'DC' : null,
    cycle: null,
    reading_number: index + 1,
    source,
  };
}

export async function lessonReading(
  { full, abbreviated, source },
  index,
  context
) {
  const whole = await lessonFormat(full, index, source, context);
  const same = full.join() === abbreviated.join();
  return {
    full: whole,
    abbreviated: same
      ? whole
      : await lessonFormat(abbreviated, index, source, context),
  };
}

// The day's portions of psalms (null for the monthly Psalter) and lessons.
function appointedFor(table, day, office, feasts, psalms) {
  if (table.startsWith('1979')) {
    const entry = appointed1979(day, office, table === '1979-3', feasts);
    return {
      occasion: entry.occasion,
      source: entry.source,
      portions: psalms1979(entry.psalms, psalms),
      lessons: entry.lessons.map((citation, index) => ({
        source: entry.lessonSources[index],
        full: [passage(citation)],
        abbreviated: [passage(citation, true)],
      })),
    };
  }
  const entry = appointedHistoric(table, day, office, feasts);
  return {
    occasion: entry.occasion,
    source: entry.source,
    portions: entry.psalms && historicPsalms(entry.psalms.split(','), psalms),
    lessons: entry.lessons.map((passages) => ({
      source: entry.lessonsSource,
      full: passages,
      abbreviated: passages,
    })),
  };
}

// One reading of eucharistReadings, as mass_readings on the server.
async function eucharistReading(reading, source, context) {
  const { name, number, psalm: portion, shortPsalm, full, short } = reading;
  const format = async (text, verses) => {
    if (verses) {
      const { full: psalms } = await psalmReading([verses], source, context);
      return { ...psalms, name, reading_number: number };
    }
    const lesson = await lessonFormat([text], number - 1, source, context);
    const testament = reading.testament || lesson.testament;
    return { ...lesson, name, testament };
  };
  const whole = await format(full, portion);
  const same = portion ? portion === shortPsalm : full === short;
  return {
    full: whole,
    abbreviated: same ? whole : await format(short, shortPsalm),
  };
}

// As ReadingsSerializer.get_services: the day's and the evening's
// commemorations, those of ranked days before those of ferias.
async function eucharists(table, day, calendarDay, live, context) {
  const all = [
    ...(calendarDay?.commemorations || []),
    ...(calendarDay?.evening_commemorations || []),
  ].filter(
    ({ name, rank }, index, list) =>
      rank && list.findIndex((other) => other.name === name) === index
  );
  const isFeria = ({ rank }) => rank.name.includes('FERIA');
  const ordered = [
    ...all.filter((c) => !isFeria(c)),
    ...all.filter((c) => isFeria(c)),
  ];
  const services = ordered.flatMap((commemoration) => {
    const { name, rank } = commemoration;
    const common = table.startsWith('1979') && common1979(commemoration);
    const sourceOf = (set) =>
      eucharistSource(
        EUCHARIST_NAMES[table],
        rank.name,
        yearLetter(day),
        common && commonSource(common, set)
      );
    const own = live.filter(
      (s) => s.name === name || s.name.startsWith(`${name} (`)
    );
    return Object.entries(
      eucharistReadings(table, commemoration, day, context.psalms)
    ).map(async ([title, readings]) => {
      const collects = own.find((s) => s.name.includes(`(${title})`)) || own[0];
      return {
        collects: collects?.collects || [],
        traditional_collects: collects?.traditional_collects || [],
        type: 'mass',
        name: title ? `${name} (${title}) ` : name,
        rank: rank.name,
        lectionary: EUCHARIST_NAMES[table],
        imitated: true,
        readings: await Promise.all(
          readings.map((reading) =>
            eucharistReading(reading, sourceOf(title), context)
          )
        ),
      };
    });
  });
  return Promise.all(services);
}

/*
  The readings (the API's answer, with the feasts the reader keeps) by the
  lectionary chosen: one Morning and one Evening Prayer, then the Eucharists.
  Each kind is left alone once the server names its lectionary.
*/
export async function withReadingsLectionary(data, context) {
  const { date, settings, psalms } = context;
  const table = chosen(settings || {}, 'mp');
  const lectionary = table.startsWith('1979')
    ? OFFICE_1979
    : SUBHEADINGS[table];
  const services = Object.values(data?.services || {});
  const daily = services.filter(({ type }) => type === 'daily_office');
  const masses = services.filter(({ type }) => type === 'mass');
  const named = (list) => list.some((service) => 'lectionary' in service);
  if (!lectionary || (named(daily) && named(masses))) return data;

  const day = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  );
  const calendarDay = data.calendarDate;
  const feasts = feastsFromCalendar(calendarDay);
  const imitatedOffices = () =>
    Object.entries(OFFICES).map(async ([office, title]) => {
      const live = daily.find(({ name }) => name.startsWith(title));
      const entry = appointedFor(table, day, office, feasts, psalms);
      // The 1928 table's other days: the monthly Psalter, as the server sent it.
      const monthly = live?.readings.find(({ full }) => full.cycle === '30');
      const alone = (format) => ({ ...format, cycle: null });
      const readings = await Promise.all([
        entry.portions || !monthly
          ? psalmReading(entry.portions || [], entry.source, context)
          : { full: alone(monthly.full), abbreviated: alone(monthly.full) },
        ...entry.lessons.map((lesson, index) =>
          lessonReading(lesson, index, context)
        ),
      ]);
      const feast = {
        eve: calendarDay?.evening_commemorations?.[0]?.name,
        feast: calendarDay?.commemorations?.[0]?.name,
      }[entry.occasion];
      return {
        collects: [],
        traditional_collects: [],
        type: 'daily_office',
        name: feast ? `${title} (${feast})` : live?.name || title,
        lectionary,
        imitated: true,
        readings,
      };
    });
  const [offices, eucharist] = await Promise.all([
    named(daily) ? daily : Promise.all(imitatedOffices()),
    named(masses)
      ? masses
      : eucharists(table, day, calendarDay, masses, context),
  ]);
  return {
    ...data,
    services: Object.fromEntries(
      [...offices, ...eucharist].map((service) => [service.name, service])
    ),
  };
}
