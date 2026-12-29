import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// The device's storage, and a stand-in for the Firebase project.
const device = vi.hoisted(() => new Map());
const cloud = vi.hoisted(() => ({ docs: {}, user: null, offline: false }));

vi.mock('@capacitor/preferences', () => ({
  Preferences: {
    get: async ({ key }) => ({ value: device.get(key) ?? null }),
    set: async ({ key, value }) => void device.set(key, String(value)),
    remove: async ({ key }) => void device.delete(key),
  },
}));
vi.mock('@/helpers/firebaseAccount', () => {
  const online = () => {
    if (cloud.offline) throw new Error('offline');
  };
  const api = {
    currentUser: vi.fn(async () => cloud.user),
    signIn: vi.fn(async () => {
      cloud.user = { uid: 'u1', email: 'reader@example.com' };
      return cloud.user;
    }),
    signOut: vi.fn(async () => {
      cloud.user = null;
    }),
    readSettings: vi.fn(async (uid) => {
      online();
      return cloud.docs[uid] ?? null;
    }),
    updateSettings: vi.fn(async (uid, merge) => {
      online();
      const result = merge(cloud.docs[uid] ?? null);
      if (result) cloud.docs[uid] = { ...cloud.docs[uid], ...result.upload };
      return result;
    }),
    deleteAccount: vi.fn(async () => {
      delete cloud.docs.u1;
      cloud.user = null;
    }),
  };
  return api;
});

const office = () => JSON.parse(device.get('settings') || '{}');
const saved = (name) => cloud.docs.u1?.[name]?.v;

async function openApp() {
  vi.resetModules();
  const accounts = await import('@/helpers/account');
  const { DynamicStorage } = await import('@/helpers/storage');
  const { feedbackState } = await import('@/ui/feedback');
  const api = await import('@/helpers/firebaseAccount');
  const store = {
    state: { settings: office() },
    dispatch: vi.fn(async (_name, settings) => {
      store.state.settings = settings;
    }),
  };
  await accounts.installAccount({ store });
  return { ...accounts, DynamicStorage, feedbackState, api, store };
}

beforeEach(() => {
  vi.stubEnv('VITE_FIREBASE_API_KEY', 'key');
  vi.stubEnv('VITE_FIREBASE_AUTH_DOMAIN', 'example.firebaseapp.com');
  vi.stubEnv('VITE_FIREBASE_PROJECT_ID', 'example');
  device.clear();
  window.localStorage.clear();
  device.set('settings', JSON.stringify({ psalter: '30' }));
  Object.assign(cloud, { docs: {}, user: null, offline: false });
  vi.clearAllMocks();
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
});

describe('account', () => {
  it('is not offered without a Firebase project', async () => {
    vi.stubEnv('VITE_FIREBASE_PROJECT_ID', '');
    const { accountsAvailable, api } = await openApp();
    expect(accountsAvailable()).toBe(false);
    expect(api.currentUser).not.toHaveBeenCalled();
  });

  it('is offered in the Android app with a client ID, not on iPhones', async () => {
    const { accountsAvailable } = await openApp();
    const { Capacitor } = await import('@capacitor/core');
    const platform = vi.spyOn(Capacitor, 'getPlatform');
    platform.mockReturnValue('android');
    vi.stubEnv('VITE_FIREBASE_GOOGLE_CLIENT_ID', '');
    expect(accountsAvailable()).toBe(false);
    vi.stubEnv('VITE_FIREBASE_GOOGLE_CLIENT_ID', 'id');
    expect(accountsAvailable()).toBe(true);
    platform.mockReturnValue('ios');
    expect(accountsAvailable()).toBe(false);
    platform.mockRestore();
  });

  it('puts this device’s settings in a new account, but not the text size', async () => {
    device.set('readingFont', 'sans');
    device.set('fontSize', '34');
    const { account, signIn } = await openApp();
    await signIn();
    expect(account.status).toBe('signedIn');
    expect(saved('settings.psalter')).toBe('30');
    expect(saved('readingFont')).toBe('sans');
    expect(saved('fontSize')).toBeUndefined();
  });

  it('says nothing when sign-in is cancelled, and why when it fails', async () => {
    const { account, signIn, api, feedbackState } = await openApp();
    api.signIn.mockRejectedValueOnce({ code: 'cancelled', message: '[16]' });
    await signIn();
    expect(feedbackState.toasts).toHaveLength(0);
    api.signIn.mockRejectedValueOnce({
      code: 'failed',
      message: 'Unknown app',
    });
    await signIn();
    expect(feedbackState.toasts[0].message).toBe('Unknown app');
    expect(account).toMatchObject({ status: 'signedOut', busy: false });
  });

  it('asks before replacing settings, and can use the account’s', async () => {
    cloud.docs.u1 = { 'settings.psalter': { v: '60', t: 1 } };
    const { account, signIn, chooseSettings, store } = await openApp();
    await signIn();
    expect(account.status).toBe('choosing');
    expect(office().psalter).toBe('30');
    expect(saved('settings.psalter')).toBe('60');
    await chooseSettings('account');
    expect(office().psalter).toBe('60');
    expect(store.state.settings.psalter).toBe('60');
    expect(account.status).toBe('signedIn');
  });

  it('can keep this device’s settings instead', async () => {
    cloud.docs.u1 = { 'settings.psalter': { v: '60', t: Date.now() + 1e6 } };
    const { signIn, chooseSettings } = await openApp();
    await signIn();
    await chooseSettings('device');
    expect(office().psalter).toBe('30');
    expect(saved('settings.psalter')).toBe('30');
  });

  it('syncs a change shortly after it is made, and nothing otherwise', async () => {
    const { signIn, DynamicStorage, api } = await openApp();
    await signIn();
    api.readSettings.mockClear();
    vi.useFakeTimers();
    await DynamicStorage.setItem('settings', device.get('settings'));
    await vi.advanceTimersByTimeAsync(3000);
    expect(api.readSettings).not.toHaveBeenCalled();
    await DynamicStorage.setItem('settings', '{"psalter":"60"}');
    await vi.advanceTimersByTimeAsync(3000);
    expect(saved('settings.psalter')).toBe('60');
  });

  it('brings in changes from other devices when the app opens', async () => {
    await (await openApp()).signIn();
    cloud.docs.u1['settings.psalter'] = { v: '60', t: Date.now() };
    const { account, feedbackState } = await openApp();
    expect(account.status).toBe('signedIn');
    expect(office().psalter).toBe('60');
    expect(feedbackState.toasts).toHaveLength(1);
  });

  it('keeps a change made offline until it can be sent', async () => {
    const { account, signIn, syncSettings, DynamicStorage } = await openApp();
    await signIn();
    cloud.offline = true;
    await DynamicStorage.setItem('settings', '{"psalter":"60"}');
    await syncSettings();
    expect(account.syncFailed).toBe(true);
    cloud.offline = false;
    await openApp();
    expect(saved('settings.psalter')).toBe('60');
  });

  it('syncs this site’s own settings, but never intercessions', async () => {
    localStorage.setItem('officeHymnMusic', 'tune');
    localStorage.setItem('myIntercessions', '{"items":[]}');
    device.set('dailyHours', 'eight');
    await (await openApp()).signIn();
    expect(saved('officeHymnMusic')).toBe('tune');
    expect(saved('dailyHours')).toBe('eight');
    expect(JSON.stringify(cloud.docs)).not.toContain('ntercessions');
    cloud.docs.u1.officeHymnMusic = { v: 'chant', t: Date.now() };
    cloud.docs.u1.dailyHours = { v: 'four', t: Date.now() };
    await openApp();
    const { officeHymns } = await import('@/helpers/officeHymns');
    const { hoursState } = await import('@/helpers/hours');
    expect(officeHymns.music).toBe('chant');
    expect(hoursState.eight).toBe(false);
    localStorage.clear();
  });

  it('stops syncing after signing out, keeping the settings', async () => {
    const { account, signIn, signOut } = await openApp();
    await signIn();
    await signOut();
    expect(account.status).toBe('signedOut');
    expect(device.has('settingsSync')).toBe(false);
    expect(office().psalter).toBe('30');
    expect(saved('settings.psalter')).toBe('30');
  });

  it('does not bring back an account deleted on another device', async () => {
    const { account, signIn, syncSettings } = await openApp();
    await signIn();
    delete cloud.docs.u1;
    await syncSettings();
    expect(account.status).toBe('signedOut');
    expect(cloud.docs.u1).toBeUndefined();
    expect(office().psalter).toBe('30');
  });

  it('deletes the account and stays signed in if that fails', async () => {
    const { account, signIn, deleteAccount, api } = await openApp();
    await signIn();
    api.deleteAccount.mockRejectedValueOnce({
      code: 'auth/popup-closed-by-user',
    });
    await deleteAccount();
    expect(account.status).toBe('signedIn');
    await deleteAccount();
    expect(account.status).toBe('signedOut');
    expect(cloud.docs.u1).toBeUndefined();
  });
});

describe('My intercessions', () => {
  const list = () => import('@/helpers/intercessions');
  const names = async () =>
    (await list()).intercessions.items.map((item) => item.name);
  const inAccount = (id, fields, t = 1) => ({
    [`intercession.${id}`]: { v: fields && JSON.stringify(fields), t },
  });

  // The other device's changes, saved in the account.
  function elsewhere(...entries) {
    Object.assign(cloud.docs.u1, ...entries);
  }

  it('go to the account, and come back from it to another device', async () => {
    const first = await openApp();
    const { addIntercession } = await list();
    const mom = addIntercession({ name: 'Mom', note: 'surgery', days: [1] });
    addIntercession({ name: 'Our parish' });
    await first.signIn();
    expect(JSON.parse(saved(`intercession.${mom.id}`))).toEqual({
      name: 'Mom',
      note: 'surgery',
      days: [1],
      added: mom.added,
    });

    // A second device, never used.
    window.localStorage.clear();
    device.clear();
    const second = await openApp();
    expect(await names()).toEqual([]);
    await second.signIn();
    expect(second.account.status).toBe('signedIn');
    const { intercessions } = await list();
    expect(intercessions.items).toEqual([
      mom,
      expect.objectContaining({ name: 'Our parish' }),
    ]);
  });

  it.each(['account', 'device'])(
    'are combined when the reader keeps the settings of the %s',
    async (which) => {
      cloud.docs.u1 = {
        'settings.psalter': { v: '60', t: 1 },
        ...inAccount('there', { name: 'There' }),
        'intercessions.order': { v: '["there"]', t: 1 },
      };
      const { account, signIn, chooseSettings, syncSettings } = await openApp();
      const { addIntercession } = await list();
      const here = addIntercession({ name: 'Here' });
      await signIn();
      expect(account.status).toBe('choosing');
      await chooseSettings(which);
      await syncSettings();
      expect((await names()).sort()).toEqual(['Here', 'There']);
      expect(saved(`intercession.${here.id}`)).toContain('Here');
      expect(saved('intercession.there')).toContain('There');
      expect(JSON.parse(saved('intercessions.order')).sort()).toEqual(
        [here.id, 'there'].sort()
      );
    }
  );

  it('are not a reason to ask whose settings to keep', async () => {
    cloud.docs.u1 = {
      ...inAccount('there', { name: 'There' }),
      'intercessions.order': { v: '["there"]', t: 1 },
    };
    const { account, signIn } = await openApp();
    (await list()).addIntercession({ name: 'Here' });
    await signIn();
    expect(account.status).toBe('signedIn');
  });

  it('sync shortly after a change, and once removed stay removed', async () => {
    const { signIn, syncSettings } = await openApp();
    const { addIntercession, removeIntercession } = await list();
    await signIn();
    vi.useFakeTimers();
    const mom = addIntercession({ name: 'Mom' });
    await vi.advanceTimersByTimeAsync(5000);
    expect(saved(`intercession.${mom.id}`)).toContain('Mom');
    removeIntercession(mom.id);
    await vi.advanceTimersByTimeAsync(5000);
    expect(saved(`intercession.${mom.id}`)).toBe('');
    vi.useRealTimers();
    await syncSettings();
    expect(await names()).toEqual([]);
  });

  it('take an edit, a removal and a new order from elsewhere', async () => {
    const { signIn, syncSettings } = await openApp();
    const { addIntercession } = await list();
    const [a, b, c] = ['A', 'B', 'C'].map((name) => addIntercession({ name }));
    await signIn();
    const later = Date.now() + 1000;
    elsewhere(
      inAccount(a.id, { name: 'A', answered: '2026-12-29' }, later),
      inAccount(b.id, '', later),
      {
        'intercessions.order': { v: JSON.stringify([c.id, a.id]), t: later },
      }
    );
    await syncSettings();
    expect(await names()).toEqual(['C', 'A']);
    expect((await list()).intercessions.items[1].answered).toBe('2026-12-29');
  });

  it('come back, not go, when the system cleared this device’s copy', async () => {
    const { signIn } = await openApp();
    const mom = (await list()).addIntercession({ name: 'Mom' });
    await signIn();
    // Android keeps the settings elsewhere, so only the list is lost.
    window.localStorage.clear();
    await openApp();
    expect(await names()).toEqual(['Mom']);
    expect(saved(`intercession.${mom.id}`)).toContain('Mom');
  });

  it('are not taken as removed when there was no room to save them', async () => {
    const { signIn, syncSettings, account } = await openApp();
    (await list()).addIntercession({ name: 'Here' });
    await signIn();
    elsewhere(inAccount('there', { name: 'There' }));
    const full = vi
      .spyOn(Storage.prototype, 'setItem')
      .mockImplementation(() => {
        throw new Error('QuotaExceededError');
      });
    await syncSettings();
    expect(account.syncFailed).toBe(true);
    full.mockRestore();
    await openApp();
    expect(await names()).toEqual(['Here', 'There']);
    expect(saved('intercession.there')).toContain('There');
  });

  it('keep a choice made here over another device’s default', async () => {
    const { signIn } = await openApp();
    (await list()).addIntercession({ name: 'Mom' });
    await signIn();
    expect(saved('intercessions.show')).toBeUndefined();
    (await list()).setShowInOffice(false);
    const { syncSettings } = await openApp();
    expect(saved('intercessions.show')).toBe('false');
    (await list()).setShowInOffice(true);
    await syncSettings();
    expect(saved('intercessions.show')).toBe('true');
  });

  it('take one value in the account, whatever their number', async () => {
    const { packIntercessions, unpackIntercessions } =
      await import('@/helpers/syncedIntercessions');
    const values = {
      psalter: { v: '60', t: 1 },
      ...inAccount('a', { name: 'A' }),
      ...inAccount('b', ''),
      'intercessions.order': { v: '["a"]', t: 1 },
    };
    const packed = packIntercessions(values);
    expect(Object.keys(packed)).toEqual(['psalter', 'myIntercessions']);
    expect(unpackIntercessions(packed)).toEqual(values);
    expect(packIntercessions({ psalter: values.psalter })).toEqual({
      psalter: values.psalter,
    });
  });
});
