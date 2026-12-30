/*
  Synced settings
  ===============
  Which of the settings kept on this device follow the reader's account
  (helpers/account.js), and how this device's copy and the account's are
  merged. Every setting is merged by itself, under one flat list of names:
  'settings.<name>' for the API's settings (stored together as one JSON
  value) and the DynamicStorage key for the rest. My intercessions have names
  of their own (helpers/syncedIntercessions.js).

  Left out on purpose, because they suit one screen or one device: text size,
  the Book view's layout, playback, and offline downloads.
*/
import { STORAGE_KEY as INTERCESSIONS_KEY } from '@/helpers/intercessions';
import { MUSIC_KEY, reloadOfficeHymns } from '@/helpers/officeHymns';
import { DynamicStorage } from '@/helpers/storage';
import {
  isIntercessionItem,
  isIntercessionName,
  readIntercessions,
  writeIntercessions,
} from '@/helpers/syncedIntercessions';

const OFFICE_PREFIX = 'settings.';

// Kept in localStorage itself (helpers/officeHymns.js), not DynamicStorage.
const HYMN_KEYS = [MUSIC_KEY];

export const SYNCED_KEYS = [
  ...HYMN_KEYS,
  'dropCaps',
  'initialStyle',
  'verseNumbers',
  'signOfTheCross',
  'signOfTheCrossPlaces',
  'psalmArgumenta',
  'commentaryNotes',
  'dailyHours',
  'sundayHolyDays',
  'extraCollects',
  'additionalPrayers',
  'user-theme',
  'readingFont',
  'rubricStyle',
  'showContents',
  'audioEnabled',
  'chantMode',
  'canticleStyle',
  'traditionalCollects',
  'traditionalPsalms',
  'readings_translation',
  'psalms_translation',
  'psalter',
  'psalm_style',
  'calendarFeastFilter',
];

export const isSyncedKey = (key) =>
  key === 'settings' || key === INTERCESSIONS_KEY || SYNCED_KEYS.includes(key);

export const isOfficeSetting = (name) => name.startsWith(OFFICE_PREFIX);

const isSyncedName = (name) =>
  isOfficeSetting(name) ||
  isIntercessionName(name) ||
  SYNCED_KEYS.includes(name);

async function readOfficeSettings() {
  try {
    return JSON.parse(await DynamicStorage.getItem('settings')) || {};
  } catch {
    return {};
  }
}

function readHymnSetting(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeHymnSetting(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage may be unavailable (private browsing).
  }
  reloadOfficeHymns();
}

/**
 * This device's synced settings, as { name: value }. `base` is what was last
 * synced: it shows which intercessions were removed here since.
 */
export async function readLocal(base = {}) {
  const values = readIntercessions(base);
  for (const [name, value] of Object.entries(await readOfficeSettings())) {
    if (typeof value === 'string') values[OFFICE_PREFIX + name] = value;
  }
  for (const key of SYNCED_KEYS) {
    const value = HYMN_KEYS.includes(key)
      ? readHymnSetting(key)
      : await DynamicStorage.getItem(key);
    if (value !== null && value !== undefined && value !== '') {
      values[key] = String(value);
    }
  }
  return values;
}

/** Saves { name: value } on this device. */
export async function writeLocal(values) {
  const office = {};
  const intercessions = {};
  for (const [name, value] of Object.entries(values)) {
    if (isIntercessionName(name)) intercessions[name] = value;
    else if (isOfficeSetting(name))
      office[name.slice(OFFICE_PREFIX.length)] = value;
    else if (HYMN_KEYS.includes(name)) writeHymnSetting(name, value);
    else await DynamicStorage.setItem(name, value);
  }
  if (Object.keys(office).length) {
    await DynamicStorage.setItem(
      'settings',
      JSON.stringify({ ...(await readOfficeSettings()), ...office })
    );
  }
  if (Object.keys(intercessions).length) writeIntercessions(intercessions);
}

// The account's values this version of the app knows, without damaged ones.
function known(remote) {
  return Object.fromEntries(
    Object.entries(remote || {}).filter(
      ([name, entry]) => isSyncedName(name) && typeof entry?.v === 'string'
    )
  );
}

/**
 * Whether the account and this device disagree about any setting. The people
 * and needs in My intercessions are combined, so they never do.
 */
export function differs(local, remote) {
  return Object.entries(known(remote)).some(
    ([name, entry]) =>
      !isIntercessionItem(name) &&
      local[name] !== undefined &&
      local[name] !== entry.v
  );
}

/** The account's values as a plain { name: value }. */
export function plainValues(remote) {
  return Object.fromEntries(
    Object.entries(known(remote)).map(([name, entry]) => [name, entry.v])
  );
}

/**
 * What to take as last synced so that this device's settings win over the
 * account's. Intercessions that are only in the account are left out: they
 * are added here, not removed there.
 */
export function baseToKeepLocal(local, remote) {
  return Object.fromEntries(
    Object.entries(plainValues(remote)).filter(
      ([name]) => !isIntercessionItem(name) || name in local
    )
  );
}

/**
 * Notes when each setting that differs from the last sync was changed, so the
 * time survives until the device is next online.
 */
export function stampChanges(local, base, changed, now) {
  const stamped = {};
  for (const [name, value] of Object.entries(local)) {
    if (value === base[name]) continue;
    stamped[name] =
      changed[name]?.v === value ? changed[name] : { v: value, t: now };
  }
  return stamped;
}

/**
 * Merges this device's settings with the account's.
 *   local    { name: value } on this device
 *   base     { name: value } both sides had after the last sync
 *   changed  { name: { v, t } } from stampChanges
 *   remote   { name: { v, t } } in the account
 * Returns what to save in the account, what to save here, and the new base.
 *
 * A setting changed on both sides keeps the newer change. One this device has
 * never synced takes the account's value: it is usually only a new setting's
 * default, filled in when the app opened.
 */
export function mergeSettings({ local, base, changed, remote }) {
  const account = known(remote);
  const upload = {};
  const apply = {};
  const nextBase = {};
  for (const name of new Set([
    ...Object.keys(local),
    ...Object.keys(account),
  ])) {
    const here = local[name];
    const there = account[name];
    const mine = changed[name];
    const keepMine =
      mine &&
      (!there ||
        there.v === base[name] ||
        (base[name] !== undefined && mine.t >= there.t));
    if (here !== undefined && here === there?.v) {
      nextBase[name] = here;
    } else if (keepMine) {
      upload[name] = mine;
      nextBase[name] = here;
    } else if (there) {
      apply[name] = there.v;
      nextBase[name] = there.v;
    } else {
      // Already synced, and since dropped from the account: put it back.
      upload[name] = { v: here, t: 0 };
      nextBase[name] = here;
    }
  }
  return { upload, apply, base: nextBase };
}
