/*
  TEST SITE ONLY. With the Eucharistic lectionary at Morning Prayer, the server
  has the days of lesser saints too, and the 1979 book's Eucharist when its
  lectionary is chosen (lesser_saint and eucharist_1979 in
  site/office/api/views/index.py), but the live server doesn't yet. Until it
  does, this puts those psalms and lessons in the office. The audio, made by
  the live server, would read others, so the office is marked like one whose
  feast is imitated, which has none.
*/
import {
  common1979,
  EUCHARIST_NAMES,
  eucharistReadings,
  yearLetter,
} from './eucharistFallback';
import { eucharistModules } from './feastChoiceFallback';
import {
  chosen,
  line,
  passageLines,
  psalmLines,
  serverHasLectionary,
} from './lectionary1979Fallback';
import { commonSource, eucharistSource } from './readingSources';

const LESSONS = [
  ['First Reading', 'The First Lesson'],
  ['Second Reading', 'The Second Lesson'],
  ['Third Reading', 'The Third Lesson'],
];

export const isLesserSaint = ({ rank }) =>
  rank.name.startsWith('COMMEMORATION');

// Grows by one from day to day, and from year to year on the same day of the
// month (eucharistic_lectionaries.py _turn).
function turn(date) {
  const month = date.getUTCMonth();
  const inLeapYear = Date.UTC(2000, month, date.getUTCDate());
  return (
    date.getUTCFullYear() + (inLeapYear - Date.UTC(1999, 11, 31)) / 86400000
  );
}

// Of the day's services, the name of the principal one; the sets of a common take turns
// (eucharistic_lectionaries.py _principal).
function principalName(commemoration, services, date) {
  const { name } = commemoration;
  const sets = Object.keys(services);
  if (isLesserSaint(commemoration) && sets.length)
    return sets[turn(date) % sets.length];
  for (const service of ['Principal Service', 'Liturgy of the Word'])
    if (services[service]) return service;
  if (name.includes('Christmas Day') && services.II) return 'II';
  return sets[0];
}

export const principal = (commemoration, services, date) =>
  services[principalName(commemoration, services, date)] || [];

/*
  The psalm and the lessons of the 1979 Eucharist: of alternatives, the first
  (eucharistic_lectionaries.py at_morning_prayer).
*/
export function appointed1979(commemoration, date, psalter) {
  const utc = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  );
  const services = eucharistReadings('1979-2', commemoration, utc, psalter);
  const set = principalName(commemoration, services, utc);
  const readings = services[set] || [];
  const lessons = readings.filter(
    ({ name, number }, index) =>
      / Lesson$| Gospel$/.test(name) &&
      readings.findIndex((other) => other.number === number) === index
  );
  const { name } = commemoration;
  const common = common1979(commemoration);
  const source = eucharistSource(
    EUCHARIST_NAMES['1979-2'],
    commemoration.rank.name,
    yearLetter(utc),
    common ? commonSource(common, set, name) : name
  );
  return { psalm: readings.find(({ psalm }) => psalm)?.psalm, lessons, source };
}

async function modules1979(modules, day, { settings, apiUrl }) {
  const { psalm, lessons, source } = day;
  const abbreviated = settings.reading_length === 'abbreviated';
  const read = await Promise.all(
    LESSONS.slice(0, lessons.length).map(async ([name, heading], index) => ({
      name,
      lines: [
        line(heading, 'heading', { source }),
        ...(await passageLines(
          lessons[index][abbreviated ? 'short' : 'full'],
          settings,
          apiUrl
        )),
      ],
    }))
  );
  const result = [];
  for (const module of modules) {
    const own = read.find(({ name }) => name === module.name);
    if (own) result.push({ ...module, lines: own.lines });
    else if (module.name === 'Psalms' && psalm) {
      const gloria = module.lines.findIndex((l) =>
        /^Glory be to the Father/.test(l.content || '')
      );
      result.push({
        ...module,
        lines: [
          line('The Psalm Appointed', 'heading', { source }),
          line('Sunday & Holy Day Psalms', 'subheading'),
          ...(await psalmLines([psalm], settings, apiUrl)),
          ...(gloria > 0 ? module.lines.slice(gloria - 1) : []),
        ],
      });
    } else if (module.name !== 'Third Reading') result.push(module);
  }
  // An ordinary weekday has no third lesson.
  if (read[2] && !result.some(({ name }) => name === 'Third Reading')) {
    const second = result.findIndex(({ name }) => name === 'Second Reading');
    if (second >= 0) result.splice(second + 1, 0, read[2]);
  }
  return result;
}

const hasThirdLesson = (modules) =>
  modules.some((m) => m.name === 'Third Reading' && m.lines?.length > 0);

// Marked for hasEucharistLessons (principalLiturgyFallback.js).
const marked = (data, modules) => ({
  ...data,
  modules: modules.map((m) =>
    m.name === 'First Reading' ? { ...m, eucharist: true } : m
  ),
  feast_imitated: true,
});

/*
  An office with the psalm and lessons of its Eucharist, where the live server
  has others. Takes the context of withFeastChoice, and goes after it.
*/
export async function withEucharistOfDay(data, context) {
  const { office, date, settings, available } = context;
  const commemorations = data?.calendar_day?.commemorations || [];
  if (
    office !== 'morning_prayer' ||
    settings?.lectionary !== 'mass-readings' ||
    !Array.isArray(data?.modules) ||
    !commemorations.length
  )
    return data;
  const feast = commemorations[0].rank.precedence <= 4 && commemorations[0];
  const saint = !feast && commemorations.find(isLesserSaint);
  if (!feast && !saint) return data;
  try {
    if (
      chosen(settings, 'mp').startsWith('1979') &&
      !serverHasLectionary(available)
    ) {
      const day = appointed1979(
        feast || saint,
        date,
        settings.psalm_translation
      );
      if (day.lessons.length)
        return marked(data, await modules1979(data.modules, day, context));
    }
    // The server has a third lesson only at the Eucharist.
    if (saint && !hasThirdLesson(data.modules))
      return marked(data, await eucharistModules(data.modules, saint, context));
  } catch {
    // Not reachable, or not in the live server's calendar: the day's own.
  }
  return data;
}
