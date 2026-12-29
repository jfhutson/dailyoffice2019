/*
  Which feast to keep on a day that has two
  =========================================
  When a holy day falls on a Sunday, or is moved onto another holy day or an
  optional commemoration, the API offers both (a day's feast_choices), first the
  one kept by default: on a Sunday, the holy day. The dates on which the reader
  keeps the other one are remembered on the device and sent with every request
  they bear on (offline/urls.js), as the choice also decides what is moved to
  the days after: John kept on Sunday is not transferred to Monday. On Monday he
  is offered again: chosen there, he leaves the Sunday to be kept.

  A commemoration is optional, so a weekday that has one offers both too: first
  the one kept by default (the commemoration, but not on an Ember, Rogation or
  national day). Another is remembered by its place in the day's list, 0 for the
  weekday: 2026-12-29~0. It moves nothing, so it is sent only with its own day.

  The setting Holy Days on Sundays, turned off, makes the Sunday the one kept by
  default. A date then means the holy day, so each way has its own dates, and
  turning the setting back finds the choices made before.
*/
import { reactive } from 'vue';
import { DynamicStorage } from '@/helpers/storage';
import { tellWidget } from '@/helpers/voice';
import { requestSync } from '@/offline/sync';
import { isoDate } from '@/offline/keys';
import { SUNDAYS_FIRST } from '@/offline/urls';
import { toast } from '@/ui/feedback';

// Not 'keptAlternates', the first name: a date saved there on a Sunday meant
// the holy day, which is now the one kept unless the reader chooses otherwise.
const KEY = 'keptOtherFeasts';
const WEEKDAYS_KEY = 'keptOnWeekdays';
const SUNDAYS_FIRST_KEY = 'keptOtherFeastsSundaysFirst';
const SETTING_KEY = 'sundayHolyDays';

export const sundayHolyDays = reactive({ kept: true });

export async function loadSundayHolyDays() {
  sundayHolyDays.kept = (await DynamicStorage.getItem(SETTING_KEY)) !== 'off';
}

export async function setSundayHolyDays(kept) {
  sundayHolyDays.kept = Boolean(kept);
  await DynamicStorage.setItem(SETTING_KEY, kept ? 'on' : 'off');
  tellWidget(await keptAlternates());
  requestSync('settings');
}

const datesKey = () => (sundayHolyDays.kept ? KEY : SUNDAYS_FIRST_KEY);

async function saved(key) {
  try {
    const dates = JSON.parse((await DynamicStorage.getItem(key)) || '[]');
    return Array.isArray(dates) ? dates : [];
  } catch {
    return [];
  }
}

const keptDates = () => saved(datesKey());

// What the requests say of the reader's choices.
export async function keptAlternates() {
  const dates = [...(await keptDates()), ...(await saved(WEEKDAYS_KEY))];
  return sundayHolyDays.kept ? dates : [SUNDAYS_FIRST, ...dates];
}

export async function keepFeast(date, feast) {
  const iso = (d) => isoDate(d.getFullYear(), d.getMonth() + 1, d.getDate());
  const day = iso(date);
  // Of a weekday and its commemorations, by number; else a feast.
  const weekdays = (await saved(WEEKDAYS_KEY)).filter(
    (kept) => !kept.startsWith(`${day}~`)
  );
  if (/^\d$/.test(feast)) weekdays.push(`${day}~${feast}`);
  await DynamicStorage.setItem(WEEKDAYS_KEY, JSON.stringify(weekdays.sort()));
  // A choice for Sunday takes the place of one to move its feast to Monday.
  const monday =
    date.getDay() === 0 &&
    iso(new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1));
  const dates = (await keptDates()).filter(
    (kept) => kept !== day && kept !== monday
  );
  if (feast === 'alternate') dates.push(day);
  await DynamicStorage.setItem(datesKey(), JSON.stringify(dates.sort()));
  tellWidget(await keptAlternates());
  requestSync('settings');
}

/*
  Loads what buildUrl(alternates) addresses. When it can't be had with the
  reader's choices (offline, before they are downloaded), the calendar's own.
*/
export async function getKept(http, buildUrl) {
  const url = buildUrl(await keptAlternates());
  try {
    return { url, response: await http.get(url) };
  } catch (error) {
    const own = buildUrl([]);
    if (own === url) throw error;
    const response = await http.get(own);
    toast.warning("Your choice of feast couldn't be loaded.");
    return { url: own, response };
  }
}
