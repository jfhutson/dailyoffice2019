/*
  TEST SITE ONLY. The server gives each psalm and lesson its source as it builds
  it (site/office/reading_sources.py), but the live server doesn't yet. Until it
  does, this adds the sources to what the live server built, as soon as its
  answer arrives. The psalms and lessons that the other stand-ins build have
  their own. The live server has only the 2019 lectionaries.
*/
import { common2019, yearLetter } from './eucharistFallback';
import { hasEucharistLessons } from './principalLiturgyFallback';
import {
  commonSource,
  COMPLINE,
  EUCHARIST_2019,
  eucharistSource,
  MIDDAY,
  OFFICE_2019,
  psalterSource,
  sourced,
} from './readingSources';

const LESSONS = ['First Reading', 'Second Reading', 'Third Reading'];

const utc = (date) =>
  new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));

// The source of the Eucharist's lessons for a commemoration of the calendar.
// With `named`, it has the commemoration's name.
export function liveEucharistSource(commemoration, date, named = true) {
  const { name, rank } = commemoration;
  const saint = named ? name : '';
  const common = common2019(commemoration);
  return eucharistSource(
    EUCHARIST_2019,
    rank?.name,
    yearLetter(utc(date)),
    common ? commonSource(common, '', saint) : saint
  );
}

function officeSources(data, { office, date, settings }) {
  if (office === 'midday_prayer') return { Psalms: MIDDAY, Scripture: MIDDAY };
  if (office === 'compline') return { Psalms: COMPLINE, Scripture: COMPLINE };
  if (!['morning_prayer', 'evening_prayer'].includes(office)) return {};
  const primary = data.calendar_day?.commemorations?.[0];
  if (primary && hasEucharistLessons(data.modules, settings)) {
    const source = liveEucharistSource(primary, date);
    return Object.fromEntries(
      ['Psalms', ...LESSONS].map((name) => [name, source])
    );
  }
  // In the two-year cycle both offices read the lessons of one of them.
  const cycle =
    Number(settings.reading_cycle) === 2
      ? `, ${date.getFullYear() % 2 ? 'Morning' : 'Evening'} Prayer (two-year cycle)`
      : '';
  const alternate =
    settings.apocrypha_readings === 'alternate'
      ? ', with an alternate for a lesson from the Apocrypha'
      : '';
  return {
    Psalms: psalterSource(settings.psalter, date.getDate()),
    'First Reading': `${OFFICE_2019}${cycle}${alternate}`,
    'Second Reading': `${OFFICE_2019}${cycle}`,
  };
}

const hasSource = (modules) =>
  modules.some(({ lines }) => lines?.some(({ source }) => source));

// The live server's answer for an office.
export function withLiveSources(data, context) {
  if (
    !Array.isArray(data?.modules) ||
    !context.settings ||
    hasSource(data.modules)
  )
    return data;
  const sources = officeSources(data, context);
  return {
    ...data,
    modules: data.modules.map((module) =>
      sources[module.name] && module.lines
        ? { ...module, lines: sourced(module.lines, sources[module.name]) }
        : module
    ),
  };
}

// The live server's answer for the Readings page.
export function withLiveReadingSources(data, date) {
  if (!data?.services) return data;
  const sourceOf = (service, { cycle }) => {
    if (cycle) return psalterSource(cycle, date.getDate());
    if (service.type === 'daily_office') return OFFICE_2019;
    const { name = '', rank } = service;
    const kept = [
      ...(data.calendarDate?.commemorations || []),
      ...(data.calendarDate?.evening_commemorations || []),
    ].find((c) => name.trim() === c.name || name.startsWith(`${c.name} (`));
    return liveEucharistSource({ ...kept, rank: { name: rank } }, date, false);
  };
  const labelled = (service, format) =>
    // One that names another lectionary isn't the 2019's.
    format && !service.lectionary && !('source' in format)
      ? { ...format, source: sourceOf(service, format) }
      : format;
  return {
    ...data,
    services: Object.fromEntries(
      Object.entries(data.services).map(([key, service]) => [
        key,
        {
          ...service,
          readings: (service.readings || []).map((reading) => ({
            ...reading,
            full: labelled(service, reading.full),
            abbreviated: labelled(service, reading.abbreviated),
          })),
        },
      ])
    ),
  };
}
