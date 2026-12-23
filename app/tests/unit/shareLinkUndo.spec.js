import { mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { route, stored } = vi.hoisted(() => ({
  route: { path: '/', hash: '', query: {} },
  stored: new Map(),
}));

vi.mock('@/router', () => ({
  default: {
    currentRoute: { _value: route },
    replace: vi.fn(async ({ query }) => {
      route.query = query;
    }),
  },
}));
vi.mock('@/helpers/storage', () => ({
  DynamicStorage: {
    getItem: vi.fn(async (key) => stored.get(key) ?? null),
    setItem: vi.fn(async (key, value) => stored.set(key, value)),
    deleteItem: vi.fn(async (key) => stored.delete(key)),
  },
}));
vi.mock('@/helpers/nativeAudioRequests', () => ({
  saveNativeAudioRequests: vi.fn(),
}));

const AVAILABLE = [
  ['psalter', '60', '30'],
  ['confession', 'long-on-fast', 'short'],
  ['suffrages', 'rotating', 'new'],
].map(([name, ...values], order) => ({
  name,
  setting_string_order: order,
  options: values.map((value, i) => ({ value, abbreviation: 'AB'[i] })),
}));

let feedback;

async function open(query) {
  vi.resetModules();
  route.query = query;
  feedback = await import('@/ui/feedback');
  const store = (await import('@/store')).default;
  store.commit('saveAvailableSettings', AVAILABLE);
  await store.dispatch('initializeSettings');
  return { store, toast: feedback.feedbackState.toasts[0] };
}

const saved = (key) => JSON.parse(stored.get(key) ?? 'null');

describe('undoing a share link', () => {
  const reload = vi.fn();

  beforeEach(() => {
    stored.clear();
    reload.mockClear();
    vi.stubGlobal('location', { ...window.location, reload });
  });
  afterEach(() => vi.unstubAllGlobals());

  it('gives the reader back their own settings', async () => {
    const own = { psalter: '30', confession: 'short', suffrages: 'rotating' };
    stored.set('settings', JSON.stringify(own));
    const { toast } = await open({ psalter: '60', suffrages: 'new' });
    expect(saved('settings')).toMatchObject({
      psalter: '60',
      suffrages: 'new',
    });
    await toast.undo();
    expect(saved('settings')).toEqual(own);
    expect(reload).toHaveBeenCalledOnce();
  });

  it('works for a compact link', async () => {
    stored.set('settings', JSON.stringify({ psalter: '30' }));
    const { toast } = await open({ settings: 'ABB' });
    expect(saved('settings')).toEqual({
      psalter: '60',
      confession: 'short',
      suffrages: 'new',
    });
    await toast.undo();
    expect(saved('settings')).toEqual({
      psalter: '30',
      confession: 'long-on-fast',
      suffrages: 'rotating',
    });
  });

  it('keeps a setting changed since the link was opened', async () => {
    const { store, toast } = await open({ psalter: '30' });
    await store.dispatch('saveSettings', {
      ...store.state.settings,
      confession: 'short',
    });
    await toast.undo();
    expect(saved('settings')).toMatchObject({
      psalter: '60',
      confession: 'short',
    });
  });

  it('gives back the extra collects, or their absence', async () => {
    const own = JSON.stringify({ Compline: ['mine'] });
    for (const before of [own, null]) {
      stored.clear();
      if (before) stored.set('extraCollects', before);
      const { toast } = await open({ compline_collects: 'theirs' });
      expect(saved('extraCollects')).toEqual({ Compline: ['theirs'] });
      await toast.undo();
      expect(stored.get('extraCollects') ?? null).toBe(before);
    }
  });

  it('offers nothing to undo when the link changes nothing', async () => {
    const { toast } = await open({ psalter: '60' });
    expect(toast.title).toBe('Settings applied from the share link');
    expect(toast.undo).toBeNull();
  });

  it('shows an Undo button that closes the message', async () => {
    vi.resetModules();
    feedback = await import('@/ui/feedback');
    const Host = (await import('@/ui/UiFeedbackHost.vue')).default;
    const undo = vi.fn();
    feedback.toast.success({
      title: 'Applied',
      link: { label: 'Review', action: () => {} },
      undo,
      duration: 0,
    });
    const host = mount(Host, { global: { stubs: { UiSheet: true } } });
    const buttons = host.findAll('.ui-toast__link');
    expect(buttons.map((b) => b.text())).toEqual(['Review', 'Undo']);
    await buttons[1].trigger('click');
    expect(undo).toHaveBeenCalledOnce();
    expect(feedback.feedbackState.toasts).toHaveLength(0);
  });
});
