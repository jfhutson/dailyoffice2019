// @vitest-environment jsdom
import { flushPromises, mount } from '@vue/test-utils';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import DisplaySettings from '@/components/DisplaySettings.vue';
import { displayState } from '@/helpers/displayPreferences';
import { officeHymns, setHymnMusic } from '@/helpers/officeHymns';
import {
  SETTING_TABS,
  createNormalizedApiSetting,
  settingServices,
} from '@/helpers/settingsUiMetadata';
import { DynamicStorage } from '@/helpers/storage';
import UiKit from '@/ui';
import { confirm } from '@/ui/feedback';
import Settings from '@/views/Settings.vue';

vi.mock('@/helpers/storage', () => ({
  DynamicStorage: { getItem: vi.fn(), setItem: vi.fn() },
  notifyStorageChange: vi.fn(),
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

  it('knows which services a setting changes', () => {
    const services = (name, site_name = 'Daily Office') =>
      settingServices({ name, site_name });
    expect(services('psalm_translation')).toEqual([
      'Daily Office',
      'Family Prayer',
    ]);
    expect(services('psalter')).toEqual(['Daily Office']);
    expect(services('family-creed', 'Family Prayer')).toEqual([
      'Family Prayer',
    ]);
  });

  it('gives each setting one place, and one to those it does not know', () => {
    const names = SETTING_TABS.flatMap(({ groups }) =>
      groups.flatMap((group) => group.names)
    );
    expect(new Set(names).size).toBe(names.length);

    const placed = (extra) => {
      const { tab, group } = createNormalizedApiSetting(
        { ...setting('new_setting', 'Daily Office', ['off']), ...extra },
        () => {}
      );
      return `${tab}/${group}`;
    };
    expect(placed({ ui_category: 'Readings' })).toBe('readings/lessons');
    expect(placed({ ui_category: 'Something new' })).toBe('prayers/more');
    // The app's place wins over the server's broader category.
    expect(placed({ name: 'lectionary', ui_category: 'Calendar' })).toBe(
      'readings/lessons'
    );
  });

  it('sorts the settings by topic, whatever service they are for', async () => {
    const { wrapper } = await mountSettings();
    expect(titles(wrapper)).toEqual(['language_style', 'Audio Player']);
    await tab(wrapper, 'Readings').trigger('click');
    expect(titles(wrapper)).toEqual([
      'psalter',
      'Pointed for Chant',
      'Psalm Argumenta',
    ]);
    await tab(wrapper, 'Prayers').trigger('click');
    expect(titles(wrapper)).toEqual([
      'Hours of Prayer',
      'Sign of the Cross',
      'family-creed at Family Prayer',
      'Holy Days on Sundays',
    ]);
  });

  it('names Family Prayer in the titles of its own settings, and tells where each is used', async () => {
    const { wrapper } = await mountSettings();
    const row = wrapper.find('.setting-row');
    await row.find('button').trigger('click');
    expect(row.text()).toContain('Used in: Daily Office and Family Prayer');

    await tab(wrapper, 'Prayers').trigger('click');
    expect(titles(wrapper)).toContain('family-creed at Family Prayer');
    expect(wrapper.find('.setting-row .ui-tag').exists()).toBe(false);
  });

  it('offers the places for the sign of the cross once it is on', async () => {
    const { wrapper } = await mountSettings('prayers');
    const row = wrapper
      .findAll('.setting-row')
      .find((each) => each.text().includes('Sign of the Cross'));
    await row.find('button').trigger('click');
    expect(row.find('.cross-places').exists()).toBe(false);
    await row.find('input[value="on"]').trigger('change');
    await flushPromises();
    expect(displayState.signOfTheCross).toBe(true);
    await row
      .findAll('.cross-places button')
      .find((button) => button.text() === 'Mark all')
      .trigger('click');
    expect(displayState.signOfTheCrossPlaces.trinity).toBe(true);

    await restore(wrapper).trigger('click');
    await flushPromises();
    expect(displayState.signOfTheCross).toBe(false);
    expect(displayState.signOfTheCrossPlaces).toEqual({});
  });

  it('opens the tab last open, or the first for one there no longer is', async () => {
    expect(titles((await mountSettings('prayers')).wrapper)).toContain(
      'family-creed at Family Prayer'
    );
    expect(titles((await mountSettings('office')).wrapper)).toContain(
      'language_style'
    );
  });

  it('keeps chant on this device, and follows a change made elsewhere', async () => {
    const { wrapper, store } = await mountSettings('readings');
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
    const { wrapper, store } = await mountSettings('readings');
    await restore(wrapper).trigger('click');
    await flushPromises();
    expect(store.dispatch).toHaveBeenLastCalledWith('saveSettings', {
      language_style: 'traditional',
      psalter: '60',
      'family-creed': 'yes',
    });
    expect(displayState.chantMode).toBe(false);
    expect(displayState.audioEnabled).toBe(false);

    await tab(wrapper, 'Language').trigger('click');
    await restore(wrapper).trigger('click');
    await flushPromises();
    expect(displayState.audioEnabled).toBe(true);
  });

  it('says what choosing a service does, and shows all until one is chosen', async () => {
    const { wrapper } = await mountSettings();
    expect(wrapper.text()).toContain('Show only settings relevant to:');
    const choices = wrapper.findAll('.settings-service [role=radio]');
    expect(choices.map((button) => button.text())).toEqual([
      'Daily Office',
      'Family Prayer',
      'Show all',
    ]);
    expect(choices.at(-1).attributes('aria-checked')).toBe('true');
  });

  it('can show and restore only what one service uses', async () => {
    const { wrapper, store } = await mountSettings('readings');
    const show = (label) =>
      wrapper
        .findAll('.settings-service [role=radio]')
        .find((button) => button.text() === label)
        .trigger('click');
    await show('Family Prayer');
    expect(titles(wrapper)).toEqual(['Pointed for Chant', 'Psalm Argumenta']);
    await wrapper.find('#settings-search').setValue('psalter');
    expect(titles(wrapper)).toEqual([]);
    await wrapper.find('#settings-search').setValue('');

    await restore(wrapper).trigger('click');
    await flushPromises();
    expect(store.dispatch.mock.lastCall[1].psalter).toBe('30');

    await tab(wrapper, 'Prayers').trigger('click');
    expect(titles(wrapper)).toEqual([
      'Sign of the Cross',
      'family-creed at Family Prayer',
      'Holy Days on Sundays',
    ]);
    await show('Daily Office');
    expect(titles(wrapper)).toEqual([
      'Hours of Prayer',
      'Sign of the Cross',
      'Holy Days on Sundays',
    ]);
    await tab(wrapper, 'Readings').trigger('click');
    expect(titles(wrapper)).toEqual([
      'psalter',
      'Pointed for Chant',
      'Psalm Argumenta',
    ]);
    await show('Show all');
    await tab(wrapper, 'Prayers').trigger('click');
    expect(titles(wrapper)).toContain('family-creed at Family Prayer');
  });

  it('offers which hymns, and their music, once hymns are chosen', async () => {
    const { wrapper, store } = await mountSettings('readings');
    store.state.availableSettings.push(
      setting('additional_readings', 'Daily Office', ['off', 'rule', 'hymns']),
      setting('office_hymns', 'Daily Office', ['sarum', 'ken'])
    );
    const open = async (additional_readings) => {
      store.state.settings = { ...store.state.settings, additional_readings };
      const again = mount(Settings, {
        global: { plugins: [UiKit], mocks: { $store: store } },
      });
      await flushPromises();
      await again
        .findAll('.setting-row__summary')
        .find((button) => button.text().includes('additional_readings'))
        .trigger('click');
      return again;
    };
    expect(titles(wrapper)).not.toContain('Hymn Music');
    expect((await open('rule')).findAll('.is-nested')).toHaveLength(0);
    const [which, music] = (await open('rule-hymns')).findAll('.is-nested');
    expect(which.text()).toContain('office_hymns');
    expect(music.text()).toContain('Hymn Music');
    const [chant, tune] = music.findAll('input');
    expect(chant.element.value).toBe('chant');
    expect(chant.element.checked).toBe(true);
    await tune.trigger('change');
    await flushPromises();
    expect(officeHymns.music).toBe('tune');
    setHymnMusic('chant');
  });

  it('points a search to the other tabs', async () => {
    const { wrapper } = await mountSettings('prayers');
    await wrapper.find('#settings-search').setValue('chant');
    expect(wrapper.find('.settings-elsewhere').text()).toContain(
      'Readings (2)'
    );
  });

  it.each(['initials', 'engraved', 'black and white', 'painted', 'woodcuts'])(
    'finds the choice of initials by "%s"',
    async (words) => {
      const { wrapper } = await mountSettings('prayers');
      expect(wrapper.find('[aria-label="Show initials"]').exists()).toBe(false);
      await wrapper.find('#settings-search').setValue(words);
      expect(wrapper.find('[aria-label="Show initials"]').exists()).toBe(true);
    }
  );
});

describe('the Display settings', () => {
  it('leave audio and chant to the other tabs, but keep chant in the panel', async () => {
    const wrapper = mount(DisplaySettings, { global: { plugins: [UiKit] } });
    expect(wrapper.text()).not.toContain('Audio player');
    expect(wrapper.text()).not.toContain('Pointed for chant');
    await wrapper.setProps({ compact: true });
    expect(wrapper.text()).toContain('Pointed for chant');
  });
});
