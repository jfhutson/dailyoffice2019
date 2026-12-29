/*
  The reader's account
  ====================
  Optional sign-in with Google, so settings and My intercessions follow the
  reader to their other devices. Offered on the web and in the Android app, and
  only when a Firebase project is configured (VITE_FIREBASE_* in app/README.md).

  Settings stay in DynamicStorage as always, and the app works from there. A
  sync runs when the app opens, comes back to the front or online, and shortly
  after a setting changes. What was last synced is kept under 'settingsSync':
  { uid, base, changed } (see helpers/syncedSettings.js). Without it, this
  device doesn't sync.
*/
import { reactive } from 'vue';
import { Capacitor } from '@capacitor/core';
import { loadDisplayPreferences } from '@/helpers/displayPreferences';
import { loadSundayHolyDays } from '@/helpers/feastChoice';
import { loadHours } from '@/helpers/hours';
import { DynamicStorage, onStorageChange } from '@/helpers/storage';
import {
  baseToKeepLocal,
  differs,
  isOfficeSetting,
  isSyncedKey,
  mergeSettings,
  readLocal,
  stampChanges,
  writeLocal,
} from '@/helpers/syncedSettings';
import { toast } from '@/ui/feedback';

const RECORD_KEY = 'settingsSync';
const SYNC_DELAY = 1500;

export const account = reactive({
  /** signedOut | choosing (whose settings to keep) | signedIn */
  status: 'signedOut',
  email: '',
  busy: false,
  /** The last sync failed; it is tried again by itself. */
  syncFailed: false,
  /** Goes up when settings arrive from the account. */
  arrivals: 0,
});

export function accountsAvailable() {
  const platform = Capacitor.getPlatform();
  const canSignIn =
    platform === 'web' ||
    (platform === 'android' && import.meta.env.VITE_FIREBASE_GOOGLE_CLIENT_ID);
  return Boolean(
    canSignIn &&
    import.meta.env.VITE_FIREBASE_API_KEY &&
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN &&
    import.meta.env.VITE_FIREBASE_PROJECT_ID
  );
}

let store = null;
let user = null;
let timer = null;
let running = null;
let runAgain = false;
// No syncing while the account is being deleted, or it could come back.
let deleting = false;

const firebase = () => import('@/helpers/firebaseAccount');

/**
 * Fetches the sign-in code ahead of the tap: browsers block a sign-in window
 * that opens long after it.
 */
export function prepareSignIn() {
  if (accountsAvailable()) firebase().catch(() => {});
}

async function readRecord() {
  try {
    return JSON.parse(await DynamicStorage.getItem(RECORD_KEY)) || null;
  } catch {
    return null;
  }
}

const saveRecord = (record) =>
  DynamicStorage.setItem(RECORD_KEY, JSON.stringify(record));

function forgetUser() {
  window.clearTimeout(timer);
  user = null;
  account.status = 'signedOut';
  account.email = '';
  account.syncFailed = false;
}

async function stopSyncing() {
  forgetUser();
  await DynamicStorage.deleteItem(RECORD_KEY);
}

async function applyHere(values, base, localBefore, { quiet }) {
  // Leave out anything the reader changed while the request was under way;
  // the next sync takes it up.
  const localNow = await readLocal(base);
  const wanted = Object.fromEntries(
    Object.entries(values).filter(
      ([name]) => localNow[name] === localBefore[name]
    )
  );
  const names = Object.keys(wanted);
  if (!names.length) return;
  await writeLocal(wanted);
  await loadDisplayPreferences();
  await loadHours();
  await loadSundayHolyDays();
  // Until the app has loaded its settings, it will find these by itself.
  if (!store.state.settings) return;
  const office = names.filter(isOfficeSetting);
  if (office.length) {
    const settings = { ...store.state.settings };
    office.forEach((name) => {
      settings[name.slice('settings.'.length)] = wanted[name];
    });
    // The action, which also tells Android Auto what to play.
    await store.dispatch('saveSettings', settings);
  }
  account.arrivals += 1;
  if (!quiet && (office.length || names.includes('extraCollects'))) {
    toast.info({
      title: 'Settings updated from your account',
      message: 'Reload to see this page with them.',
      link: { label: 'Reload', action: () => window.location.reload() },
      duration: 0,
    });
  }
}

async function syncOnce(options) {
  const { uid } = user;
  const record = await readRecord();
  // Signed out, or in as someone else, in another tab.
  if (record?.uid !== uid) {
    forgetUser();
    return;
  }
  const local = await readLocal(record.base);
  const changed = stampChanges(
    local,
    record.base,
    record.changed || {},
    Date.now()
  );
  await saveRecord({ ...record, changed });

  const merge = (remote) => {
    // Deleted from another device: don't put it back.
    if (!remote && Object.keys(record.base).length) return null;
    return mergeSettings({ local, base: record.base, changed, remote });
  };
  const { readSettings, signOut, updateSettings } = await firebase();
  let result = merge(await readSettings(uid));
  if (result && Object.keys(result.upload).length) {
    result = await updateSettings(uid, merge);
  }
  // Signed out while the request was under way.
  if (user?.uid !== uid || (await readRecord())?.uid !== uid) return;
  if (!result) {
    await stopSyncing();
    await signOut();
    toast.info('Your synced settings were deleted, so sync is off here.');
    return;
  }
  await applyHere(result.apply, record.base, local, options);
  await saveRecord({ uid, base: result.base, changed: {} });
}

/** Syncs now. A call during a sync runs one more after it. */
export function syncSettings(options = {}) {
  if (!user || deleting || account.status !== 'signedIn')
    return Promise.resolve();
  if (running) {
    runAgain = true;
    return running;
  }
  window.clearTimeout(timer);
  running = syncOnce(options)
    .then(() => {
      account.syncFailed = false;
    })
    .catch(() => {
      account.syncFailed = true;
    })
    .finally(() => {
      running = null;
      if (runAgain) {
        runAgain = false;
        scheduleSync();
      }
    });
  return running;
}

// The app also saves settings that haven't changed (each time it opens, and
// when a sync brings some): those need no request.
async function syncIfChanged() {
  const record = await readRecord();
  if (!record) return;
  const local = await readLocal(record.base);
  const changes = stampChanges(local, record.base, {}, 0);
  if (Object.keys(changes).length) await syncSettings();
}

function scheduleSync() {
  if (!user) return;
  window.clearTimeout(timer);
  timer = window.setTimeout(syncIfChanged, SYNC_DELAY);
}

async function startSyncing(base) {
  await saveRecord({ uid: user.uid, base, changed: {} });
  account.status = 'signedIn';
  await syncSettings({ quiet: true });
}

function explain(error) {
  const code = error?.code || '';
  // The reader closed the window.
  if (/popup-closed-by-user|cancelled-popup-request|^cancelled$/.test(code))
    return;
  if (code === 'auth/popup-blocked') {
    toast.warning({
      title: 'The sign-in window was blocked',
      message: 'Allow pop-ups for this site, then try again.',
    });
    return;
  }
  // Android's sign-in window (GoogleSignInPlugin.kt) says what went wrong.
  if (code === 'failed') {
    toast.error({
      title: 'Google couldn’t sign you in',
      message: error.message,
      duration: 0,
    });
    return;
  }
  toast.error({
    title: 'That didn’t work',
    message: 'Check your connection and try again.',
  });
}

async function whileBusy(task) {
  if (account.busy) return;
  account.busy = true;
  try {
    await task();
  } catch (error) {
    explain(error);
  } finally {
    account.busy = false;
  }
}

export function signIn() {
  return whileBusy(async () => {
    const api = await firebase();
    const signedIn = await api.signIn();
    let remote;
    try {
      remote = await api.readSettings(signedIn.uid);
    } catch (error) {
      await api.signOut();
      throw error;
    }
    user = signedIn;
    account.email = signedIn.email || '';
    if (differs(await readLocal(), remote)) {
      account.status = 'choosing';
      return;
    }
    await startSyncing({});
  });
}

/** The answer to 'choosing': keep the 'account' or the 'device' settings. */
export function chooseSettings(which) {
  return whileBusy(async () => {
    // With the account's values as the last synced ones, every difference is
    // a change made here; with none, the account's values win.
    const base =
      which === 'device'
        ? baseToKeepLocal(
            await readLocal(),
            await (await firebase()).readSettings(user.uid)
          )
        : {};
    await startSyncing(base);
  });
}

/** Stops syncing here. The settings stay, on this device and in the account. */
export function signOut() {
  return whileBusy(async () => {
    // Send a change made a moment ago.
    await syncSettings();
    await stopSyncing();
    await (await firebase()).signOut();
  });
}

/** Deletes the account and its settings. This device keeps its own. */
export function deleteAccount() {
  return whileBusy(async () => {
    deleting = true;
    try {
      await running;
      await (await firebase()).deleteAccount();
      await stopSyncing();
    } finally {
      deleting = false;
    }
    toast.success('Your account and its synced settings are deleted.');
  });
}

/** Called once, when the app starts. */
export async function installAccount(options) {
  if (!accountsAvailable()) return;
  store = options.store;
  onStorageChange((key) => {
    if (isSyncedKey(key)) scheduleSync();
  });
  window.addEventListener('online', () => syncSettings());
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') syncSettings();
  });

  const record = await readRecord();
  if (!record) return;
  try {
    const signedIn = await (await firebase()).currentUser();
    if (signedIn?.uid !== record.uid) {
      await stopSyncing();
      return;
    }
    user = signedIn;
    account.email = signedIn.email || '';
    account.status = 'signedIn';
    await syncSettings();
  } catch {
    // Offline before the sign-in code was ever stored: try next time.
  }
}
