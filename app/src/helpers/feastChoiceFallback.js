/*
  TEST SITE ONLY. The server makes an office and the readings of a day for the
  feasts the reader keeps (kept_calendar_date in site/office/api/views/index.py),
  but the live server doesn't yet. Until it does, this puts the calendar day of
  observanceFallback.js in their place and changes what follows from it: the
  collects, the Eucharist's readings and, with the Sunday & Holy Day
  lectionary, an office's psalms and lessons. The 1979 and older lectionaries
  take the feast from the calendar day changed here. Left out: canticles and an
  invitatory that differ between two feasts, and the audio, which the live
  server makes for its own calendar. Once the server sends feast_choices, none
  of this runs.
*/
import { readingsUrl } from '@/offline/urls';
import { observedDay, plain } from './observanceFallback';
import { passageLines, psalmLines, psalmList } from './lectionary1979Fallback';
import {
  liveEucharistSource,
  withLiveReadingSources,
  withLiveSources,
} from './liveSourcesFallback';
import { sourced } from './readingSources';

const COLLECTS = 'Collect(s) of the Day';
// The Eucharist's reading_number for each lesson; 2 is the psalm.
const LESSONS = { 'First Reading': 1, 'Second Reading': 3, 'Third Reading': 4 };
const PSALMS = 'Psalms';

const names = (commemorations) => (commemorations || []).map((c) => c.name);
const withoutEve = (name) => name.replace(/^Eve of /, '');
const isFeast = (commemoration) => commemoration.rank.precedence <= 4;

// Each collect is a heading, its feast's name, the prayer and the Amen.
function splitCollects(lines) {
  const collects = [];
  for (const l of lines) {
    if (l.line_type === 'heading' || !collects.length) collects.push([]);
    collects[collects.length - 1].push(l);
  }
  return collects;
}

const collectOf = (name) => (c) => plain(c[1]?.content) === plain(name);

/*
  The collects of the commemorations now listed. One the live server has on
  another day is taken from the office of that day.
*/
async function collectsFor(lines, before, after, sources, getOffice) {
  let collects = splitCollects(lines);
  for (const name of before.filter((n) => !after.includes(n)))
    collects = collects.filter((c) => !collectOf(name)(c));
  for (const name of after.filter((n) => !before.includes(n))) {
    const own = await getOffice(sources.get(name)).catch(() => null);
    const module = own?.modules.find((m) => m.name === COLLECTS);
    const found = splitCollects(module?.lines || []).find(
      collectOf(withoutEve(name))
    );
    if (!found) continue;
    const collect = [
      found[0],
      { ...found[1], content: name },
      ...found.slice(2),
    ];
    if (name === after[0]) collects.unshift(collect);
    else collects.push(collect);
  }
  return collects.flat();
}

// The psalms and lessons of the Eucharist of this feast.
export async function eucharistModules(
  modules,
  commemoration,
  { date, settings, apiUrl, get }
) {
  const { name } = commemoration;
  const source = liveEucharistSource(commemoration, date);
  const response = await get(
    readingsUrl({
      date,
      translation: settings.bible_translation || 'esv',
      psalms: settings.psalm_translation || 'contemporary',
      style: settings.psalm_style || 'whole_verse',
    })
  );
  const services = response.data.services || {};
  const service = Object.keys(services).find(
    (key) => plain(key) === plain(name)
  );
  if (!service) throw new Error(`No Eucharist readings for ${name}`);
  const length =
    settings.reading_length === 'abbreviated' ? 'abbreviated' : 'full';
  const citation = (number) =>
    services[service].readings
      .map((reading) => reading[length] || reading.full)
      .find((reading) => reading.reading_number === number)?.citation;

  // An ordinary weekday has no third lesson.
  const second = modules.findIndex((m) => m.name === 'Second Reading');
  if (
    citation(LESSONS['Third Reading']) &&
    second >= 0 &&
    !modules.some((m) => m.name === 'Third Reading')
  ) {
    const heading = {
      ...modules[second].lines[0],
      content: 'The Third Lesson',
    };
    modules = modules.toSpliced(second + 1, 0, {
      name: 'Third Reading',
      lines: [heading],
    });
  }

  return Promise.all(
    modules.map(async (module) => {
      const lesson = LESSONS[module.name] && citation(LESSONS[module.name]);
      if (lesson) {
        return {
          ...module,
          lines: sourced(
            [
              module.lines[0],
              ...(await passageLines(lesson, settings, apiUrl)),
            ],
            source
          ),
        };
      }
      const psalms = citation(2)?.match(/^Psalms?\s+(\d.*)$/)?.[1];
      if (module.name !== PSALMS || !psalms) return module;
      const list = psalmList(
        psalms.includes(':') ? [psalms] : psalms.split(',')
      );
      const gloria = module.lines.findIndex((l) =>
        /^Glory be to the Father/.test(l.content || '')
      );
      return {
        ...module,
        lines: sourced(
          [
            ...module.lines.slice(0, 2).map((l) => {
              if (l.content === 'The Psalm Appointed')
                return { ...l, content: 'The Psalms Appointed' };
              return / Cycle$/.test(l.content || '')
                ? { ...l, content: 'Sunday & Holy Day Psalms' }
                : l;
            }),
            ...(await psalmLines(list, settings, apiUrl)),
            ...(gloria > 0 ? module.lines.slice(gloria - 1) : []),
          ],
          source
        ),
      };
    })
  );
}

/*
  An office with the reader's feasts. feast_imitated marks one that the live
  server's audio doesn't fit: its feast is another, or a weekday is kept without
  its commemoration. A commemoration kept has the weekday's collect too, in the
  live server's order (the server will put it second), so its audio still fits.
  officeUrl(date, changedSettings) is this office's address on another day or
  with other settings.
*/
export async function withFeastChoice(data, context) {
  const { office, date, settings, get, officeUrl } = context;
  const live = data?.calendar_day;
  if (!live) return data;
  const { day, sources } = await observedDay(live, { date, get });
  if (day === live) return data;

  const kept = day.commemorations[0];
  const evening = ['evening_prayer', 'compline'].includes(office);
  const list = evening ? 'evening_commemorations' : 'commemorations';
  // A weekday and its commemorations have the same psalms and lessons.
  const changed =
    names(live.commemorations)[0] !== kept.name &&
    [kept, live.commemorations[0]].some(isFeast);
  const dropped =
    !isFeast(kept) &&
    names(live[list]).some((name) => !names(day[list]).includes(name));
  const getOffice = async (on, changes) =>
    (await get(officeUrl(on, changes))).data;

  let modules = await Promise.all(
    data.modules.map(async (module) =>
      module.name === COLLECTS
        ? {
            ...module,
            lines: await collectsFor(
              module.lines,
              names(live[list]),
              names(day[list]),
              sources,
              getOffice
            ),
          }
        : module
    )
  );
  if (
    changed &&
    ['morning_prayer', 'evening_prayer'].includes(office) &&
    settings.lectionary === 'mass-readings'
  ) {
    if (isFeast(kept)) {
      modules = await eucharistModules(modules, kept, {
        ...context,
        date: sources.get(kept.name),
      });
    } else {
      // No feast after all: the lessons of the day in the daily lectionary.
      const standard = { lectionary: 'daily-office-readings' };
      const daily = withLiveSources(await getOffice(date, standard), {
        office,
        date,
        settings: { ...settings, ...standard },
      });
      // A third lesson is only for a feast.
      modules = modules.flatMap((module) =>
        module.name === PSALMS || LESSONS[module.name]
          ? daily.modules.filter((m) => m.name === module.name)
          : module
      );
    }
  }
  return {
    ...data,
    modules,
    calendar_day: day,
    feast_imitated: changed || dropped,
  };
}

/*
  withFeastChoice for the many offices of an e-book. `days` are calendar days
  already loaded (by dayUrl), so few are asked for again. A page falls back to
  the live calendar when it can't load what it needs, but a book would then
  mix the two, so this tries again and then throws.
*/
export function bookFeastChoice(get, days) {
  const loaded = new Map(days);
  const load = async (url, tries = 3) => {
    try {
      return await get(url);
    } catch (error) {
      if (tries <= 1 || error?.name === 'CanceledError') throw error;
      return load(url, tries - 1);
    }
  };
  return async (data, context) => {
    let failure = null;
    const result = await withFeastChoice(data, {
      ...context,
      get: (url) => {
        if (!loaded.has(url)) loaded.set(url, load(url));
        return Promise.resolve(loaded.get(url)).catch((error) => {
          loaded.delete(url);
          failure = error;
          throw error;
        });
      },
    });
    if (failure) throw failure;
    return result;
  };
}

/*
  The Readings page with the reader's feasts: the services of those kept. One
  the live server has on another day is taken from the readings of that day.
*/
export async function withReadingsKept(data, { date, get, readingsUrl: url }) {
  const live = data?.calendarDate;
  if (!live || !data.services) return data;
  const { day, sources } = await observedDay(live, { date, get });
  if (day === live) return data;

  const of = (services, name) =>
    Object.values(services).filter(
      (service) =>
        service.type !== 'daily_office' &&
        (service.name.trim() === name || service.name.startsWith(`${name} (`))
    );
  const primary = live.commemorations[0].name;
  const daily = Object.values(data.services)
    .filter((service) => service.type === 'daily_office')
    .map((service) => ({
      ...service,
      name: service.name.replace(`(${primary})`, `(${day.primary_feast})`),
    }));
  const listed = [...day.commemorations];
  for (const c of day.evening_commemorations)
    if (!listed.some(({ name }) => name === c.name)) listed.push(c);
  const eucharists = [];
  for (const { name, rank } of listed) {
    let found = of(data.services, name);
    if (!found.length && sources.has(name)) {
      const on = sources.get(name);
      const own = await get(url(on)).catch(() => null);
      const base = withoutEve(name);
      const { services } = withLiveReadingSources(own?.data, on) || {};
      found = of(services || {}, base).map((service) => ({
        ...service,
        name: service.name.replace(base, name),
      }));
    }
    eucharists.push(
      ...found.map((service) => ({ ...service, rank: rank.name }))
    );
  }
  const feria = (service) => service.rank.includes('FERIA');
  const services = [
    ...daily,
    ...eucharists.filter((service) => !feria(service)),
    ...eucharists.filter(feria),
  ];
  return {
    ...data,
    calendarDate: day,
    services: Object.fromEntries(services.map((s) => [s.name, s])),
  };
}
