/*
  API addresses shared by the pages and the sync engine
  =====================================================
  The sync engine downloads exactly what a page would ask for, so both build
  their addresses here.
*/

import { withLectionaryOf } from '@/helpers/principalLiturgyFallback';
import { isoDate } from './keys';

export function apiUrl(path) {
  return `${import.meta.env.VITE_API_URL || '/'}api/v1/${path}`;
}

// The API's date form: 2026-11-2 (no padding).
export function apiDate(date) {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

export function withDefaultTranslation(settings) {
  const copy = { ...(settings || {}) };
  if (!copy.bible_translation) copy.bible_translation = 'esv';
  return copy;
}

/*
  The app adds the office hymns itself (helpers/officeHymns.js). Left out of
  the address, they change nothing already downloaded, nor the audio.
*/
function withoutHymns(settings) {
  const asked = { ...settings };
  delete asked.office_hymns;
  if (asked.additional_readings) {
    asked.additional_readings =
      asked.additional_readings
        .split('-')
        .filter((each) => each !== 'hymns')
        .join('-') || 'off';
  }
  return asked;
}

export function settingsQuery(settings) {
  return Object.entries(withoutHymns(settings))
    .map(([key, value]) => key + '=' + value)
    .join('&');
}

const OFFICE_COLLECT_NAMES = {
  morning_prayer: 'Morning Prayer',
  midday_prayer: 'Midday Prayer',
  evening_prayer: 'Evening Prayer',
  compline: 'Compline',
};

// Extra collects chosen for one daily office, as the API takes them.
export function extraCollectsFor(serviceType, office, extraCollects) {
  if (serviceType !== 'office' || !extraCollects) return '';
  const list = extraCollects[OFFICE_COLLECT_NAMES[office]];
  return Array.isArray(list) ? list.join(',') : '';
}

// Among the alternates: the reader keeps Sundays, not the holy days on them,
// unless they choose otherwise.
export const SUNDAYS_FIRST = 'sundays';

// The dates in `alternates` (helpers/feastChoice.js) that bear on these days: a
// feast not kept moves to the days after, one moved to Monday leaves the Sunday,
// and its eve is the day before that. One between a weekday and its
// commemorations (2026-12-29~0) bears on that day alone. SUNDAYS_FIRST bears on
// every day.
export function alternatesNear(alternates, first, last = first) {
  const from = new Date(first);
  from.setDate(from.getDate() - 7);
  const to = new Date(last);
  to.setDate(to.getDate() + 2);
  const iso = (d) => isoDate(d.getFullYear(), d.getMonth() + 1, d.getDate());
  return (alternates || []).filter((d) => {
    const [day, observance] = d.split('~');
    if (observance) return day >= iso(first) && day <= iso(last);
    return d === SUNDAYS_FIRST || (d >= iso(from) && d <= iso(to));
  });
}

function alternatesQuery(separator, alternates, first, last) {
  const dates = alternatesNear(alternates, first, last);
  return dates.length ? `${separator}alternates=${dates.join(',')}` : '';
}

export function officeUrl({
  serviceType,
  office,
  date,
  settings,
  extraCollects,
  alternates,
}) {
  // TEST SITE ONLY (helpers/principalLiturgyFallback.js).
  const asked =
    serviceType === 'office'
      ? withLectionaryOf(settings, office, date)
      : settings;
  return (
    apiUrl(`${serviceType}/${office}/`) +
    apiDate(date) +
    '?' +
    settingsQuery(withDefaultTranslation(asked)) +
    '&extra_collects=' +
    extraCollectsFor(serviceType, office, extraCollects) +
    alternatesQuery('&', alternates, date)
  );
}

export function readingsUrl({
  date,
  translation,
  psalms,
  style,
  settings,
  alternates,
}) {
  return (
    apiUrl(`readings/${apiDate(date)}`) +
    `?translation=${translation}&psalms=${psalms}&style=${style}&` +
    settingsQuery(settings || {}) +
    alternatesQuery('&', alternates, date)
  );
}

/*
  The settings that choose other readings for Morning, Midday and Evening
  Prayer, for readings audio: the same readings as readingsUrl's, which sends
  every setting. They are the Eucharist's at Morning Prayer, and another
  lectionary. None by default, so that audio keeps its address.
*/
export function lectionaryParams(settings) {
  const eucharist = settings?.lectionary;
  const params =
    eucharist && eucharist !== 'daily-office-readings'
      ? { lectionary: eucharist }
      : {};
  if (settings?.alternative_lectionaries !== 'on') return params;
  const chosen = [
    'morning_evening_prayer_lectionary',
    'midday_prayer_lectionary',
    'midday_prayer_psalms',
  ].filter((name) => settings[name] && settings[name] !== '2019');
  if (!chosen.length) return params;
  return {
    ...params,
    alternative_lectionaries: 'on',
    ...Object.fromEntries(chosen.map((name) => [name, settings[name]])),
  };
}

export function dayUrl(date, alternates) {
  return (
    apiUrl(`calendar/${apiDate(date)}`) + alternatesQuery('?', alternates, date)
  );
}

export function monthUrl(year, month, alternates) {
  const first = new Date(year, month - 1, 1);
  const last = new Date(year, month, 0);
  return (
    apiUrl(`calendar/${year}-${month}`) +
    alternatesQuery('?', alternates, first, last)
  );
}

export const DAILY_OFFICES = [
  'morning_prayer',
  'midday_prayer',
  'evening_prayer',
  'compline',
];

export const FAMILY_OFFICES = [
  'morning_prayer',
  'midday_prayer',
  'early_evening_prayer',
  'close_of_day_prayer',
];
