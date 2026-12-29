/*
  TEST SITE ONLY. The server works out the calendar with the reader's choices
  of feast (?alternates=), keeps a weekday or its commemoration, moves
  commemorations off holy days and says what is transferred
  (site/churchcal/calculations.py; BCP 2019, pages 687-690), but the live
  server doesn't yet. Until it does, this works the same out again
  from the live calendar's days, for the calendar, the page of a day, the
  offices and the readings. Once the server sends feast_choices, none of this
  runs.
*/
import { keptAlternates } from '@/helpers/feastChoice';
import { isoDate } from '@/offline/keys';
import { SUNDAYS_FIRST, dayUrl } from '@/offline/urls';

const SUNDAY_NOTE =
  'may be observed on this Sunday or transferred to the nearest following weekday';
const ALL_SAINTS_NOTE =
  'may be observed on this Sunday in addition to its observance on November 1st';
const HOLY_DAY = {
  name: 'HOLY_DAY',
  formatted_name: 'Holy Day',
  precedence: 3,
};
const FEASTS = ['PRINCIPAL_FEAST', 'HOLY_DAY'];
const REQUIRED = ['PRIVILEGED_OBSERVANCE', 'SUNDAY', ...FEASTS];
const NO_ALTERNATE = ['Advent', 'Lent', 'Holy Week', 'Eastertide'];

export const plain = (html) =>
  String(html || '')
    .replace(/<[^>]*>/g, '')
    .trim();

const rank = (commemoration) => commemoration?.rank?.name || '';
const primaryRank = (day) => rank(day?.commemorations?.[0]);
const isCommemoration = (c) => rank(c).startsWith('COMMEMORATION_');
const isFeria = (c) => rank(c).includes('FERIA');
const isFeastOrSunday = (name) => name === 'SUNDAY' || FEASTS.includes(name);
const iso = (d) => isoDate(d.getFullYear(), d.getMonth() + 1, d.getDate());
const addDays = (date, n) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);

function ordinal(n) {
  const teen = n % 100 >= 11 && n % 100 <= 13;
  return `${n}${(!teen && { 1: 'st', 2: 'nd', 3: 'rd' }[n % 10]) || 'th'}`;
}

function transferredFrom(date, kept) {
  // Without what the live calendar adds to a name for its own day.
  const name = kept.name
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

// The first free day after this feast, if it is before Holy Week or Easter Week.
async function freeDayAfter(date, getDay) {
  for (let n = 1; ; n += 1) {
    const day = await getDay(addDays(date, n));
    const next = primaryRank(day);
    if (!isFeastOrSunday(next))
      return next && next !== 'PRIVILEGED_OBSERVANCE' ? day : null;
  }
}

// When commemorations are to be limited: one displaced isn't moved.
const isLimited = (day) => ['Advent', 'Lent'].includes(day.season?.name);

// The observances of a weekday, the one kept by default first, by their number:
// the weekday is 0. Not a commemoration by default on an Ember Day, say.
function observancesOf(weekday, commemorations) {
  const numbered = [weekday, ...commemorations].map((feast, index) => ({
    feast,
    index,
  }));
  const [first] = numbered.splice(isFeria(weekday) ? 1 : 0, 1);
  return [first, ...numbered].map(({ feast, index }, place) => ({
    value: place ? String(index) : 'primary',
    feast,
    index,
  }));
}

/*
  The days from `first` to `last`, and the one after for its eve, worked out
  as ChurchYear does: from the last day before them that nothing can have been
  moved from. `from` on a feast is the day the live server has it on.
*/
async function workOut(first, last, getDay, alternates) {
  let date = first;
  while (isFeastOrSunday(primaryRank(await getDay(addDays(date, -1)))))
    date = addDays(date, -1);

  const days = [];
  const choices = new Set(); // feasts the live calendar offers, then moves on
  let moved = [];
  let waiting = [];
  let mondayOffer = null; // a holy day kept on its Sunday, offered on Monday
  for (; date <= addDays(last, 1); date = addDays(date, 1)) {
    const raw = await getDay(date);
    const own = [];
    for (const c of raw.commemorations) {
      // All Saints' Sunday has no date of its own, and isn't transferred.
      const holy =
        rank(c) === 'HOLY_DAY' ||
        (rank(c) === 'ALTERNATE_SUNDAY' && c.date_string);
      const its = holy && ownDate(c, date);
      const elsewhere = its && its.getTime() !== date.getTime();
      // One moved here by the live calendar is moved again, or not, below.
      if (elsewhere && choices.has(c.name)) continue;
      if (holy && rank(c) !== 'HOLY_DAY') choices.add(c.name);
      const feast = { ...c, from: date, observance_note: '' };
      if (holy) feast.rank = HOLY_DAY;
      if (elsewhere)
        feast.observance_note = transferredFrom(
          its,
          (await getDay(its)).commemorations[0]
        );
      own.push(feast);
    }
    const required = [
      ...moved,
      ...own.filter((c) => REQUIRED.includes(rank(c))),
    ].sort((a, b) => a.rank.precedence - b.rank.precedence);
    let optional = own.filter((c) => !REQUIRED.includes(rank(c)));

    const offers =
      rank(required[1]) === 'HOLY_DAY' &&
      rank(required[0]) !== 'PRINCIPAL_FEAST' &&
      !NO_ALTERNATE.includes(raw.season?.name);
    // A holy day is kept on its own Sunday, unless the reader keeps the Sunday
    // or, by the setting, all such Sundays.
    const ownSunday =
      offers && rank(required[0]) === 'SUNDAY' && !required[1].observance_note;
    const onItsSunday = ownSunday && !alternates.includes(SUNDAYS_FIRST);
    if (onItsSunday) required.unshift(...required.splice(1, 1));
    const primary = onItsSunday
      ? { ...required[0], observance_note: SUNDAY_NOTE }
      : required[0];
    let alternate = offers ? { ...required[1] } : null;
    if (ownSunday && !onItsSunday) alternate.observance_note = SUNDAY_NOTE;
    // All Saints' Sunday may be kept instead; neither is moved.
    const allSaints =
      required.length === 1 &&
      rank(primary) === 'SUNDAY' &&
      optional.find((c) => rank(c) === 'ALTERNATE_SUNDAY');
    if (allSaints) {
      optional = optional.filter((c) => c !== allSaints);
      alternate = {
        ...allSaints,
        rank: HOLY_DAY,
        observance_note: ALL_SAINTS_NOTE,
      };
    }
    const picked = alternates.includes(iso(date));
    const sundayFeast = mondayOffer;
    mondayOffer =
      onItsSunday && !picked
        ? {
            ...required[0],
            observance_note: transferredFrom(date, required[1]),
          }
        : null;
    // Chosen on Monday, it leaves the Sunday to be kept.
    const movedToMonday =
      mondayOffer && alternates.includes(iso(addDays(date, 1)));
    // An optional commemoration may be kept instead of a lone holy day.
    let commemoration = null;
    if (required.length === 1 && rank(primary) === 'HOLY_DAY' && !sundayFeast) {
      commemoration = optional.find(isCommemoration) || null;
      if (commemoration && !(await freeDayAfter(date, getDay)))
        commemoration = null;
    }
    const keepsAlternate = Boolean(
      alternate && !sundayFeast && (picked || movedToMonday)
    );
    const givesWay = Boolean(commemoration && picked);
    let kept = keepsAlternate ? alternate : primary;
    if (givesWay) kept = null;
    const place = date;
    moved = (
      keepsAlternate || givesWay
        ? [required[0], ...required.slice(2)]
        : required.slice(1)
    )
      .filter((c) => rank(c) !== 'SUNDAY')
      .map((c) => ({
        ...c,
        observance_note:
          c.observance_note || transferredFrom(place, kept || commemoration),
      }));
    const offered = alternate || (commemoration && { ...commemoration });

    let gaveWay = [];
    if (FEASTS.includes(rank(kept))) {
      const giveWay = optional.filter(isCommemoration);
      gaveWay = giveWay;
      const free = giveWay.length && (await freeDayAfter(date, getDay));
      if (free) {
        optional = optional.filter((c) => !isCommemoration(c));
        const observance_note = `may be ${transferredFrom(date, kept)}`;
        if (!isLimited(raw) && !isLimited(free))
          waiting.push(...giveWay.map((c) => ({ ...c, observance_note })));
      }
    } else if (!isFeastOrSunday(rank(kept))) {
      optional = [...optional, ...waiting];
      waiting = [];
    }
    // What is kept on Monday if Sunday's holy day isn't moved there.
    const instead =
      sundayFeast && (picked ? alternate || optional[0] : kept || optional[0]);
    const either = (one, other, keepsOther) => [
      { value: 'primary', feast: one, selected: !keepsOther },
      { value: 'alternate', feast: other, selected: keepsOther },
    ];
    let feastChoices = offered
      ? either(primary, offered, keepsAlternate || givesWay)
      : [];
    if (instead && rank(instead) !== 'PRINCIPAL_FEAST')
      feastChoices = either(instead, sundayFeast, picked);

    // A commemoration is optional: it is kept, or the weekday.
    const weekday = optional.find((c) => !isCommemoration(c));
    const here = optional.filter(isCommemoration);
    const commemorations = here.length ? here : gaveWay;
    let observance = givesWay ? commemoration : null;
    if (
      !givesWay &&
      weekday &&
      commemorations.length &&
      (!kept || instead === weekday)
    ) {
      const observances = observancesOf(weekday, commemorations);
      const asked = observances.find(({ index }) =>
        alternates.includes(`${iso(date)}~${index}`)
      );
      if (!kept) observance = (asked || observances[0]).feast;
      feastChoices = [
        ...observances.map(({ value, feast }) => ({
          value,
          feast,
          selected: feast === observance,
        })),
        // Sunday's holy day, on Monday.
        ...feastChoices.slice(1),
      ];
    }
    if (observance)
      optional = [
        observance,
        ...optional.filter((c) => c !== observance && !isCommemoration(c)),
      ];
    days.push({
      date,
      raw,
      primary,
      alternate: offered,
      kept,
      choices: feastChoices,
      // A Sunday offered as the alternate is listed only if it is kept.
      others: alternate
        ? []
        : required.slice(1).filter((c) => rank(c) === 'SUNDAY'),
      optional,
    });
  }
  return days
    .slice(0, -1)
    .map((day, index) => asTheServerSends(day, days[index + 1]))
    .filter(({ date: d }) => d >= first);
}

function asTheServerSends(result, next) {
  const { date, raw, primary, alternate, kept, choices } = result;
  const required = [kept, ...result.others].filter(Boolean);
  const all = [...required, ...result.optional];
  let evening = all;
  if (REQUIRED.includes(rank(next.kept)) && rank(next.kept) !== REQUIRED[0]) {
    const offered = [primary, alternate, ...all].map((c) => c?.name);
    // The eve goes without the day's O Antiphon.
    const name = `Eve of ${next.kept.name.replace(/ <em>.*<\/em>/, '')}`;
    const eve = !offered.includes(next.kept.name) && {
      ...next.kept,
      observance_note: '',
      ...raw.evening_commemorations.find((c) => c.name === name),
      name,
    };
    const dropFeria = [next.primary, next.alternate].some(
      (c) => rank(c) === 'SUNDAY'
    );
    evening = [
      ...required.filter((c) => rank(c) !== 'PRIVILEGED_OBSERVANCE'),
      ...(eve ? [eve] : []),
      ...result.optional.filter((c) => !dropFeria || !isFeria(c)),
    ];
  }
  const color = (c) => c?.colors?.[0] || null;
  const sources = new Map([...all, ...evening].map((c) => [c.name, c.from]));
  const sent = (list) => list.map(({ from, ...c }) => c); // eslint-disable-line no-unused-vars
  return {
    date,
    sources,
    day: {
      ...raw,
      commemorations: sent(all),
      evening_commemorations: sent(evening),
      primary_feast: all[0].name,
      primary_evening_feast: evening[0].name,
      primary_color: color(all[0]),
      primary_evening_color: color(evening[0]),
      major_feast: required[0]?.name || null,
      major_or_minor_feast: all.find((c) => !isFeria(c))?.name || null,
      feast_choices: choices.map(({ value, feast, selected }) => ({
        value,
        name: plain(feast.name),
        rank: rank(feast),
        note: feast.observance_note,
        selected,
      })),
    },
  };
}

// The live server's days by date, those known and then those asked for.
function dayGetter(known, get) {
  const days = new Map(known);
  return (date) => {
    const key = iso(date);
    if (!days.has(key))
      days.set(
        key,
        get(dayUrl(date)).then(({ data }) => data)
      );
    return days.get(key);
  };
}

/*
  A calendar day with the reader's feasts: { day, sources }, the second being
  the date the live server has each of its commemorations on.
*/
export async function observedDay(raw, { date, get }) {
  const unchanged = { day: raw, sources: new Map() };
  if (!raw?.commemorations?.length || 'feast_choices' in raw) return unchanged;
  const day = addDays(date, 0); // midnight, whatever the hour today
  const getDay = dayGetter([[iso(day), raw]], get);
  try {
    return (await workOut(day, day, getDay, await keptAlternates()))[0];
  } catch {
    // Offline, or a day that couldn't be had: the calendar as it came.
    return unchanged;
  }
}

// The same for all the days of a month, in order.
export async function observedMonth(raw, get) {
  if (!raw?.length || !raw[0].commemorations || 'feast_choices' in raw[0])
    return raw;
  const parse = ({ date }) => {
    const [y, m, d] = date.split('-').map(Number);
    return new Date(y, m - 1, d);
  };
  const known = raw.map((day) => [iso(parse(day)), day]);
  try {
    const days = await workOut(
      parse(raw[0]),
      parse(raw[raw.length - 1]),
      dayGetter(known, get),
      await keptAlternates()
    );
    return days.map(({ day }) => day);
  } catch {
    return raw;
  }
}
