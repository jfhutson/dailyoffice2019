/*
  TEST SITE ONLY. The Midday Prayer Psalms setting is a server feature
  (site/office/midday_psalms.py), but the test site talks to the live server,
  which doesn't have it yet. Until it does, lectionary1979Fallback.js adds the
  setting with the other Alternative Lectionaries settings, and this picks the
  Saint Aelfric Customary's psalms for the day, as the server would, so that
  they can replace the four psalms the server sends.
  https://saint-aelfric-customary.org/customary-midday-prayer/
*/

// Index 0 is Sunday.
const PENITENTIAL = [
  [
    '124,126',
    '19',
    '119:1-16',
    '119:17-32',
    '119:33-48',
    '119:49-64',
    '119:65-80',
  ],
  [
    '124,126',
    '119:81-96',
    '119:97-112',
    '119:113-128',
    '119:129-144',
    '119:145-160',
    '119:161-176',
  ],
];
const FESTAL = [
  ['120', '121', '122', '123', '124', '125', '126'],
  ['127', '128', '129', '130', '131', '132', '133'],
];
const ORDINARY = ['67', '119:105-112', '121', '124', '126', '130', '19'];

const FESTAL_RANKS = new Set(['PRINCIPAL_FEAST', 'HOLY_DAY']);
const PENITENTIAL_RANKS = new Set(['EMBER_DAY', 'ROGATION_DAY']);

const DAY = 86400000;
const utc = (y, m, d) => new Date(Date.UTC(y, m - 1, d));
const addDays = (date, n) => new Date(date.getTime() + n * DAY);
const days = (a, b) => Math.round((a - b) / DAY);

export function easter(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d =
    (19 * a +
      b -
      Math.floor(b / 4) -
      Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) +
      15) %
    30;
  // Python's % is never negative.
  const e =
    (((32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - d - (c % 4)) % 7) + 7) % 7;
  const f = d + e - 7 * Math.floor((a + 11 * d + 22 * e) / 451) + 114;
  return utc(year, Math.floor(f / 31), (f % 31) + 1);
}

const firstSundayAfter = (date) => addDays(date, 7 - date.getUTCDay());
const firstSundayOnOrAfter = (date) =>
  addDays(date, (7 - date.getUTCDay()) % 7);

export function adventSunday(year) {
  const christmas = utc(year, 12, 25);
  return addDays(christmas, -(christmas.getUTCDay() || 7) - 21);
}

// The kind of season and the date of its first Sunday (midday_psalms.season).
function season(date) {
  const year = date.getUTCFullYear();
  const easterDay = easter(year);
  const ashWednesday = addDays(easterDay, -46);
  const pentecost = addDays(easterDay, 49);
  const trinity = addDays(pentecost, 7);
  const advent = adventSunday(year);
  if (date >= utc(year, 12, 25))
    return ['festal', firstSundayAfter(utc(year, 12, 25))];
  if (date >= advent) return ['penitential', advent];
  if (date >= trinity) return ['ordinary', trinity];
  if (date >= pentecost) return ['festal', pentecost];
  if (date >= easterDay) return ['festal', easterDay];
  if (date >= ashWednesday)
    return ['penitential', firstSundayOnOrAfter(ashWednesday)];
  if (date >= utc(year, 1, 6))
    return ['ordinary', firstSundayAfter(utc(year, 1, 6))];
  return ['festal', firstSundayAfter(utc(year - 1, 12, 25))];
}

/*
  The Saint Aelfric Customary's psalms for a date ("YYYY-MM-DD" or a UTC
  Date), as "119:1-16" or "124,126", given the rank of the day's primary
  commemoration and the ranks of all of them (midday_psalms.aelfric).
*/
export function aelfricPsalms(day, primaryRank = null, ranks = []) {
  const date =
    typeof day === 'string' ? utc(...day.split('-').map(Number)) : day;
  let [kind, firstSunday] = season(date);
  if (FESTAL_RANKS.has(primaryRank)) kind = 'festal';
  else if (ranks.some((rank) => PENITENTIAL_RANKS.has(rank)))
    kind = 'penitential';
  const weekday = date.getUTCDay();
  if (kind === 'ordinary') return ORDINARY[weekday];
  const week = Math.floor(Math.max(0, days(date, firstSunday)) / 7) % 2;
  return (kind === 'penitential' ? PENITENTIAL : FESTAL)[week][weekday];
}

// The psalms for the office's calendar day, or null for the Prayer Book's own.
export function middayPsalms(settings, day, calendarDay) {
  if (settings.alternative_lectionaries !== 'on') return null;
  if (settings.midday_prayer_psalms !== 'aelfric') return null;
  const commemorations = calendarDay?.commemorations || [];
  const ranks = commemorations.map((c) => c.rank?.name).filter(Boolean);
  return aelfricPsalms(day, ranks[0] || null, ranks);
}
