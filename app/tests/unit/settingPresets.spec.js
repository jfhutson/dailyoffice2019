import { flushPromises, mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createStore } from 'vuex';
import SettingPresets from '@/components/SettingPresets.vue';
import { SETTING_PRESETS, presetChanges } from '@/helpers/settingPresets';
import { dismissToast, feedbackState } from '@/ui/feedback';

const { network } = vi.hoisted(() => ({ network: { online: true } }));
vi.mock('@/offline', () => ({ network }));

const setting = (name, ...values) => ({
  name,
  options: values.map((value) => ({ value })),
});
const AVAILABLE = [
  setting('display_language', 'english', 'spanish'),
  setting('bible_translation', 'esv', 'kjv', 'nvi'),
  setting('psalter', '60', '30'),
  setting('reading_length', 'full', 'abbreviated'),
  setting('confession', 'long-on-fast', 'short', 'long'),
];
const [traditional, shorter] = SETTING_PRESETS;

describe('presetChanges', () => {
  it('lists what differs, counting unset settings as their defaults', () => {
    expect(presetChanges(shorter, {}, AVAILABLE)).toEqual({
      reading_length: 'abbreviated',
      confession: 'short',
    });
    expect(presetChanges(traditional, { psalter: '30' }, AVAILABLE)).toEqual({
      bible_translation: 'kjv',
    });
  });

  it('skips settings and options the server does not offer', () => {
    const older = [setting('psalter', '60'), setting('confession', 'long')];
    expect(presetChanges(traditional, {}, older)).toEqual({});
    expect(presetChanges(shorter, {}, older)).toEqual({});
  });

  it('keeps a Bible in the reader’s language', () => {
    const settings = { display_language: 'spanish', bible_translation: 'nvi' };
    expect(presetChanges(traditional, settings, AVAILABLE)).toEqual({
      psalter: '30',
    });
  });
});

describe('SettingPresets', () => {
  let store;
  const open = (settings) => {
    store = createStore({
      state: { settings },
      mutations: { set: (state, value) => (state.settings = value) },
      actions: { saveSettings: ({ commit }, value) => commit('set', value) },
    });
    return mount(SettingPresets, {
      props: { availableSettings: AVAILABLE },
      global: {
        plugins: [store],
        stubs: { UiTag: { template: '<i><slot /></i>' } },
      },
    });
  };

  beforeEach(() => (network.online = true));
  afterEach(() => [...feedbackState.toasts].forEach((t) => dismissToast(t.id)));

  it('applies a preset over the other settings, and undoes it', async () => {
    const own = { bible_translation: 'esv', confession: 'long', other: 'kept' };
    const panel = open(own);
    const button = panel.findAll('button')[1];
    await button.trigger('click');
    await flushPromises();
    expect(store.state.settings).toEqual({
      ...own,
      reading_length: 'abbreviated',
      confession: 'short',
    });
    expect(button.text()).toContain('In use');
    expect(button.element.disabled).toBe(true);
    const [message] = feedbackState.toasts;
    expect(message.message).toBe('2 settings changed.');

    store.commit('set', { ...store.state.settings, psalter: '30' });
    await message.undo();
    expect(store.state.settings).toEqual({
      ...own,
      reading_length: 'full',
      psalter: '30',
    });
    expect(panel.emitted('changed')).toHaveLength(2);
  });

  it('takes the message away with the page', async () => {
    const panel = open({});
    await panel.findAll('button')[0].trigger('click');
    await flushPromises();
    expect(feedbackState.toasts).toHaveLength(1);
    panel.unmount();
    expect(feedbackState.toasts).toHaveLength(0);
  });

  it('waits for a connection', () => {
    network.online = false;
    const panel = open({});
    expect(panel.findAll('button:not([disabled])')).toHaveLength(0);
    expect(panel.text()).toContain('Presets need a connection.');
  });
});
