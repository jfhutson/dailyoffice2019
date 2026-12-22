/*
  TEST SITE ONLY. Choosing between a day's two feasts is a server feature
  (Office._choose_feast in site/office/api/views/index.py), but the test site
  talks to the live server, which doesn't have it yet. Until it does, this
  lists the choices, leaves out the feast not kept and its collect, and for the
  alternate feast changes the day's title and color and, with the Sunday & Holy
  Day lectionary, the psalms and lessons. The 1979 and older lectionaries take the feast from
  the calendar day changed here. Left out: canticles and an invitatory that
  differ between the two feasts, and the audio, which the live server makes for
  the day's own feast. Once the server sends feast_choices, none of this runs.
*/
import { readingsUrl } from '@/offline/urls';
import { withObservances } from './observanceFallback';
import { passageLines, psalmLines, psalmList } from './lectionary1979Fallback';

const HOLY_DAY = {
  name: 'HOLY_DAY',
  formatted_name: 'Holy Day',
  precedence: 3,
};
// The Eucharist's reading_number for each lesson; 2 is the psalm.
const LESSONS = { 'First Reading': 1, 'Second Reading': 3, 'Third Reading': 4 };

const plain = (html) =>
  String(html || '')
    .replace(/<[^>]*>/g, '')
    .trim();

const without = (list, name) => (list || []).filter((c) => c.name !== name);

function keepFirst(list, name) {
  const kept = (list || []).find((c) => c.name === name);
  if (!kept) return list;
  return [{ ...kept, rank: HOLY_DAY }, ...list.filter((c) => c !== kept)];
}

function calendarKeeping(day, name) {
  const commemorations = keepFirst(day.commemorations, name);
  const evening = keepFirst(day.evening_commemorations, name);
  const color = (list, own) => list?.[0]?.colors?.[0] || own;
  return {
    ...day,
    commemorations,
    evening_commemorations: evening,
    primary_feast: name,
    primary_evening_feast: evening?.[0]?.name || name,
    primary_color: color(commemorations, day.primary_color),
    primary_evening_color: color(evening, day.primary_evening_color),
    major_feast: name,
    major_or_minor_feast: name,
  };
}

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

const collectsWithout = (lines, name) =>
  splitCollects(lines)
    .filter((c) => !collectOf(name)(c))
    .flat();

const COLLECTS = 'Collect(s) of the Day';

/*
  The office with the notes and transfers of observanceFallback.js, and the
  collects to match: one moved here is taken from the office of its own day.
*/
async function withTransfers(data, { date, get, officeUrl }) {
  const { day, removed, added } = await withObservances(data.calendar_day, {
    date,
    get,
  });
  if (day === data.calendar_day) return data;
  const modules = [];
  for (const module of data.modules) {
    if (module.name !== COLLECTS) {
      modules.push(module);
      continue;
    }
    let lines = removed.reduce(collectsWithout, module.lines);
    for (const { name, from } of added) {
      const own = await get(officeUrl(from)).catch(() => null);
      const collects = own?.data.modules.find((m) => m.name === COLLECTS);
      lines = [
        ...lines,
        ...(splitCollects(collects?.lines || []).find(collectOf(name)) || []),
      ];
    }
    modules.push({ ...module, lines });
  }
  return { ...data, modules, calendar_day: day };
}

async function eucharistKeeping(
  modules,
  name,
  { date, settings, apiUrl, get }
) {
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

  return Promise.all(
    modules.map(async (module) => {
      const lesson = LESSONS[module.name] && citation(LESSONS[module.name]);
      if (lesson) {
        return {
          ...module,
          lines: [
            module.lines[0],
            ...(await passageLines(lesson, settings, apiUrl)),
          ],
        };
      }
      const psalms = citation(2)?.match(/^Psalms?\s+(\d.*)$/)?.[1];
      if (module.name !== 'Psalms' || !psalms) return module;
      const list = psalmList(
        psalms.includes(':') ? [psalms] : psalms.split(',')
      );
      const gloria = module.lines.findIndex((l) =>
        /^Glory be to the Father/.test(l.content || '')
      );
      return {
        ...module,
        lines: [
          ...module.lines.slice(0, 2),
          ...(await psalmLines(list, settings, apiUrl)),
          ...(gloria > 0 ? module.lines.slice(gloria - 1) : []),
        ],
      };
    })
  );
}

/*
  The office response with feast_choices and, when feast is "alternate", the
  other feast kept. feast_imitated marks an office changed here.
*/
export async function withFeastChoice(response, context) {
  if (!response?.calendar_day || 'feast_choices' in response) return response;
  const data = await withTransfers(response, context);
  const list = data.calendar_day.commemorations || [];
  const primary = list[0];
  const alternate = list
    .slice(1)
    .find((c) => c.rank?.name === 'ALTERNATE_SUNDAY');
  if (!alternate || primary.rank?.name === 'PRINCIPAL_FEAST') return data;

  const keep = context.feast === 'alternate';
  const feast_choices = [
    { value: 'primary', feast: primary, selected: !keep },
    { value: 'alternate', feast: alternate, selected: keep },
  ].map(({ feast, ...choice }) => ({
    ...choice,
    name: plain(feast.name),
    note: feast.observance_note || '',
  }));
  const dropped = keep ? primary.name : alternate.name;
  const calendar_day = {
    ...data.calendar_day,
    commemorations: without(list, dropped),
    evening_commemorations: without(
      data.calendar_day.evening_commemorations,
      dropped
    ),
  };
  let modules = data.modules.map((module) =>
    module.name === COLLECTS
      ? { ...module, lines: collectsWithout(module.lines, dropped) }
      : module
  );
  if (!keep) return { ...data, modules, calendar_day, feast_choices };

  if (
    ['morning_prayer', 'evening_prayer'].includes(context.office) &&
    context.settings.lectionary === 'mass-readings'
  ) {
    modules = await eucharistKeeping(modules, alternate.name, context);
  }
  return {
    ...data,
    modules,
    calendar_day: calendarKeeping(calendar_day, alternate.name),
    feast_choices,
    feast_imitated: true,
  };
}
