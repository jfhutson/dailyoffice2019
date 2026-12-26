/*
  TEST SITE ONLY. The server gives the Readings page the psalms and lessons of
  the lectionary chosen for Morning and Evening Prayer
  (alternative_lectionary_service in site/office/api/views/index.py), but the
  live server doesn't yet. Until it does, this puts them in place of the 2019
  lectionary's, from the same tables as the office's stand-ins. The live server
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
  appointed as appointedHistoric,
  historicPsalms,
  SUBHEADINGS,
} from './historicLectionariesFallback';

const NAME_1979 = '1979 Daily Office Lectionary';
const OFFICES = { mp: 'Morning Prayer', ep: 'Evening Prayer' };
const NUMBERS = ['First', 'Second', 'Third'];

const notice = (what) => `<p>The text of ${what} could not be loaded.</p>`;

const citationOf = ({ number, from, to }) =>
  `${number}${from ? `:${from}-${to}` : ''}`;

function escaped(text) {
  const element = document.createElement('span');
  element.textContent = text;
  return element.innerHTML;
}

// As psalm_html in psalter/utils.py, with simplified citations.
function psalmHtml(portion, data, { psalms, style }) {
  const traditional = psalms === 'traditional';
  const { from, to } = portion;
  const verses = data.verses.filter(
    (v) => !from || (v.number >= from && v.number <= to)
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

async function psalmReading(portions, context) {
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
  };
  return { full: format, abbreviated: format };
}

async function lessonFormat(passages, index, { translation, apiUrl }) {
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
  };
}

async function lessonReading({ full, abbreviated }, index, context) {
  const whole = await lessonFormat(full, index, context);
  const same = full.join() === abbreviated.join();
  return {
    full: whole,
    abbreviated: same ? whole : await lessonFormat(abbreviated, index, context),
  };
}

// The day's portions of psalms (null for the monthly Psalter) and lessons.
function appointedFor(table, day, office, feasts, psalms) {
  if (table.startsWith('1979')) {
    const entry = appointed1979(day, office, table === '1979-3', feasts);
    return {
      occasion: entry.occasion,
      portions: psalms1979(entry.psalms, psalms),
      lessons: entry.lessons.map((citation) => ({
        full: [passage(citation)],
        abbreviated: [passage(citation, true)],
      })),
    };
  }
  const entry = appointedHistoric(table, day, office, feasts);
  return {
    occasion: entry.occasion,
    portions: entry.psalms && historicPsalms(entry.psalms.split(','), psalms),
    lessons: entry.lessons.map((passages) => ({
      full: passages,
      abbreviated: passages,
    })),
  };
}

/*
  The readings (the API's answer, with the feasts the reader keeps) by the
  lectionary chosen: one Morning and one Evening Prayer, then the Eucharists.
*/
export async function withReadingsLectionary(data, context) {
  const { date, settings, psalms } = context;
  const table = chosen(settings || {}, 'mp');
  const lectionary = table.startsWith('1979') ? NAME_1979 : SUBHEADINGS[table];
  const services = Object.values(data?.services || {});
  const daily = services.filter(({ type }) => type === 'daily_office');
  if (!lectionary || daily.some((service) => 'lectionary' in service))
    return data;

  const day = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  );
  const calendarDay = data.calendarDate;
  const feasts = feastsFromCalendar(calendarDay);
  const offices = await Promise.all(
    Object.entries(OFFICES).map(async ([office, title]) => {
      const live = daily.find(({ name }) => name.startsWith(title));
      const entry = appointedFor(table, day, office, feasts, psalms);
      // The 1928 table's other days: the monthly Psalter, as the server sent it.
      const monthly = live?.readings.find(({ full }) => full.cycle === '30');
      const alone = (format) => ({ ...format, cycle: null });
      const readings = await Promise.all([
        entry.portions || !monthly
          ? psalmReading(entry.portions || [], context)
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
    })
  );
  const others = services.filter(({ type }) => type !== 'daily_office');
  return {
    ...data,
    services: Object.fromEntries(
      [...offices, ...others].map((service) => [service.name, service])
    ),
  };
}
