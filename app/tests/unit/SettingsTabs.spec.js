// @vitest-environment jsdom
import { flushPromises, mount } from '@vue/test-utils';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import DisplaySettings from '@/components/DisplaySettings.vue';
import { displayState } from '@/helpers/displayPreferences';
import { ALL_SERVICES, settingSite } from '@/helpers/settingsUiMetadata';
import { DynamicStorage } from '@/helpers/storage';
import UiKit from '@/ui';
import { confirm } from '@/ui/feedback';
import Settings from '@/views/Settings.vue';

vi.mock('@/helpers/storage', () => ({
  DynamicStorage: { getItem: vi.fn(), setItem: vi.fn() },
}));
vi.mock('@/ui/feedback', () => ({
  confirm: vi.fn(),
  toast: { success: vi.fn(), error: vi.fn() },
}));

const setting = (name, site_name, values) => ({
  uuid: name,
  name,
  title: name,
  site_name,
  setting_type: 1,
  order: 1,
  options: values.map((value) => ({ value, name: value })),
});

async function mountSettings(pane = null) {
  DynamicStorage.getItem.mockImplementation(async (key) =>
    key === 'settingsPane' ? pane : null
  );
  const store = {
    state: {
      settings: {
        language_style: 'traditional',
        psalter: '30',
        'family-creed': 'yes',
      },
      availableSettings: [
        setting('language_style', 'Daily Office', [
          'contemporary',
          'traditional',
        ]),
        setting('psalter', 'Daily Office', ['60', '30']),
        setting('family-creed', 'Family Prayer', ['no', 'yes']),
      ],
    },
    dispatch: vi.fn().mockResolvedValue(),
  };
  const wrapper = mount(Settings, {
    global: { plugins: [UiKit], mocks: { $store: store } },
  });
  await flushPromises();
  return { wrapper, store };
}

const titles = (wrapper) =>
  wrapper
    .findAll('.setting-row__title')
    .map((title) => title.element.firstChild.textContent.trim());
const tab = (wrapper, label) =>
  wrapper
    .findAll('.settings-tabs [role=radio]')
    .find((button) => button.text() === label);
const restore = (wrapper) =>
  wrapper
    .findAll('button')
    .find((button) => button.text() === 'Restore defaults');

describe('the tabs of the Settings page', () => {
  beforeEach(() => {
    DynamicStorage.setItem.mockReset().mockResolvedValue();
    confirm.mockReset().mockResolvedValue(true);
    displayState.chantMode = false;
    displayState.audioEnabled = true;
  });

  it('files under All services what Family Prayer reads too', () => {
    const site = (name) => settingSite({ name, site_name: 'Daily Office' });
    expect(site('bible_translation')).toBe(ALL_SERVICES);
    expect(site('psalm_translation')).toBe(ALL_SERVICES);
    expect(site('psalter')).toBe('Daily Office');
    expect(settingSite({ name: 'x', site_name: 'Family Prayer' })).toBe(
      'Family Prayer'
    );
  });

  it('opens on All services, and shows each setting under one tab', async () => {
    const { wrapper } = await mountSettings();
    expect(titles(wrapper)).toEqual([
      'language_style',
      'Pointed for Chant',
      'Psalm Argumenta',
      'Sign of the Cross',
      'Audio Player',
    ]);
    await tab(wrapper, 'Daily Office').trigger('click');
    expect(titles(wrapper)).toEqual(['psalter', 'Office Hymns']);
    await tab(wrapper, 'Family Prayer').trigger('click');
    expect(titles(wrapper)).toEqual(['family-creed']);
  });

  it('keeps the tab a reader had open before', async () => {
    const { wrapper } = await mountSettings('office');
    expect(titles(wrapper)).toEqual(['psalter', 'Office Hymns']);
  });

  it('keeps chant on this device, and follows a change made elsewhere', async () => {
    const { wrapper, store } = await mountSettings();
    const row = wrapper
      .findAll('.setting-row')
      .find((each) => each.text().includes('Pointed for Chant'));
    await row.find('button').trigger('click');
    await row.find('input[value="on"]').trigger('change');
    await flushPromises();
    expect(displayState.chantMode).toBe(true);
    expect(DynamicStorage.setItem).toHaveBeenCalledWith('chantMode', 'true');
    expect(store.dispatch).not.toHaveBeenCalledWith(
      'saveSettings',
      expect.anything()
    );

    displayState.chantMode = false;
    await flushPromises();
    expect(row.find('input[value="off"]').element.checked).toBe(true);
  });

  it('restores the defaults of the open tab alone', async () => {
    displayState.chantMode = true;
    displayState.audioEnabled = false;
    const { wrapper, store } = await mountSettings('office');
    await restore(wrapper).trigger('click');
    await flushPromises();
    expect(store.dispatch).toHaveBeenLastCalledWith('saveSettings', {
      language_style: 'traditional',
      psalter: '60',
      'family-creed': 'yes',
    });
    expect(displayState.chantMode).toBe(true);

    await tab(wrapper, ALL_SERVICES).trigger('click');
    await restore(wrapper).trigger('click');
    await flushPromises();
    expect(store.dispatch).toHaveBeenLastCalledWith('saveSettings', {
      language_style: 'contemporary',
      psalter: '30',
      'family-creed': 'yes',
    });
    expect(displayState.chantMode).toBe(false);
    expect(displayState.audioEnabled).toBe(true);
  });

  it('points a search to the other tabs', async () => {
    const { wrapper } = await mountSettings('office');
    await wrapper.find('#settings-search').setValue('chant');
    expect(wrapper.find('.settings-elsewhere').text()).toContain(
      'All services (1)'
    );
  });
});

describe('the Display settings', () => {
  it('leave audio and chant to All services, but keep chant in the panel', async () => {
    const wrapper = mount(DisplaySettings, { global: { plugins: [UiKit] } });
    expect(wrapper.text()).not.toContain('Audio player');
    expect(wrapper.text()).not.toContain('Pointed for chant');
    await wrapper.setProps({ compact: true });
    expect(wrapper.text()).toContain('Pointed for chant');
  });
});
