/*
  TEST SITE ONLY. The server's calendar says when a feast is transferred, and
  moves a commemoration off a holy day (observance_note and
  _transfer_commemorations in site/churchcal/calculations.py; BCP 2019, pages
  687-690), but the live server doesn't yet. Until it does, this works the same
  out from the live calendar's days, for the offices and the page of a day.
  The month's calendar, the Readings page and the audio are left as they are.
  Once the server sends observance_note, none of this runs.
*/
import { dayUrl } from '@/offline/urls';

const SUNDAY_NOTE =
  'may be observed on this Sunday or transferred to the nearest following weekday';
const FEASTS = ['PRINCIPAL_FEAST', 'HOLY_DAY'];

const rank = (commemoration) => commemoration?.rank?.name || '';
const primaryRank = (day) => rank(day?.commemorations?.[0]);
const isCommemoration = (c) => rank(c).startsWith('COMMEMORATION_');
const addDays = (date, n) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);

function ordinal(n) {
  const teen = n % 100 >= 11 && n % 100 <= 13;
  return `${n}${(!teen && { 1: 'st', 2: 'nd', 3: 'rd' }[n % 10]) || 'th'}`;
}

function transferredFrom(date, day) {
  // Without what the live calendar adds to a name for its own day.
  const name = day.commemorations[0].name
    .replace(/<em>.*?<\/em>/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/, or Septuagesima/, '')
    .replace(/ \(Proper \d+\)/, '')
    .replace(/^The /, 'the ')
    .trim();
  const month = date.toLocaleDateString('en-US', { month: 'long' });
  return `transferred from ${month} ${ordinal(date.getDate())}, ${name}`;
}

// A feast's own date ("December 27"), the last one up to this day.
function ownDate(commemoration, date) {
  if (!commemoration.date_string) return null;
  const own = new Date(`${commemoration.date_string}, ${date.getFullYear()}`);
  if (Number.isNaN(own.getTime())) return null;
  if (own > date) own.setFullYear(own.getFullYear() - 1);
  return own;
}

// Whether a day after this feast is free before Holy Week or Easter Week.
async function canMove(date, getDay) {
  for (let n = 1; ; n += 1) {
    const next = primaryRank(await getDay(addDays(date, n)));
    if (next !== 'SUNDAY' && !FEASTS.includes(next))
      return Boolean(next) && next !== 'PRIVILEGED_OBSERVANCE';
  }
}

// The commemorations of the feasts just before this day, moved to it.
async function movedHere(date, getDay) {
  const moved = [];
  for (let n = 1; ; n += 1) {
    const from = addDays(date, -n);
    const day = await getDay(from);
    const kept = primaryRank(day);
    if (kept !== 'SUNDAY' && !FEASTS.includes(kept)) return moved;
    if (kept === 'SUNDAY') continue;
    const note = `may be ${transferredFrom(from, day)}`;
    moved.unshift(
      ...day.commemorations
        .filter(isCommemoration)
        .map((c) => ({ ...c, observance_note: note, from }))
    );
  }
}

/*
  A calendar day with its notes: { day, removed, added }, the names taken off
  it and the commemorations moved to it (each with the date it is from).
*/
export async function withObservances(day, { date: moment, get }) {
  const date = addDays(moment, 0); // midnight, whatever the hour today
  const unchanged = { day, removed: [], added: [] };
  const list = day?.commemorations || [];
  const kept = primaryRank(day);
  if (!kept || list.some((c) => 'observance_note' in c)) return unchanged;
  const getDay = async (d) => (await get(dayUrl(d))).data;
  try {
    const notes = new Map();
    for (const c of list) {
      if (!['HOLY_DAY', 'ALTERNATE_SUNDAY'].includes(rank(c))) continue;
      const own = ownDate(c, date);
      if (own && own.getTime() !== date.getTime())
        notes.set(c.name, transferredFrom(own, await getDay(own)));
      else if (rank(c) === 'ALTERNATE_SUNDAY' && date.getDay() === 0)
        notes.set(c.name, SUNDAY_NOTE);
    }

    const removed = [];
    let added = [];
    if (kept === 'PRINCIPAL_FEAST')
      removed.push(...list.filter((c) => rank(c) === 'ALTERNATE_SUNDAY'));
    if (FEASTS.includes(kept)) {
      const optional = list.filter(isCommemoration);
      if (optional.length && (await canMove(date, getDay)))
        removed.push(...optional);
    } else if (kept !== 'SUNDAY' && kept !== 'PRIVILEGED_OBSERVANCE') {
      added = await movedHere(date, getDay);
    }

    const names = removed.map((c) => c.name);
    const rewrite = (commemorations) => [
      ...(commemorations || [])
        .filter((c) => !names.includes(c.name))
        .map((c) =>
          notes.has(c.name) ? { ...c, observance_note: notes.get(c.name) } : c
        ),
      ...added,
    ];
    return {
      day: {
        ...day,
        commemorations: rewrite(list),
        evening_commemorations: rewrite(day.evening_commemorations),
      },
      removed: names,
      added,
    };
  } catch {
    // Offline, or a day that couldn't be had: the calendar as it came.
    return unchanged;
  }
}
