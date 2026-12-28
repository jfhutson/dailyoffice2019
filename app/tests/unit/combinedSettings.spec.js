// @vitest-environment jsdom
import { flushPromises, mount } from '@vue/test-utils';
import { reactive } from 'vue';
import { describe, expect, it, vi } from 'vitest';

import SettingsPanel from '@/components/SettingsPanel.vue';
import UiKit from '@/ui';

const setting = (name, values, site_name = 'Daily Office') => ({
  uuid: name,
  name,
  title: name,
  site_name,
  options: values.map((value) => ({ value, name: value })),
});
const litany = (office) =>
  ['off', 'w_f_s', 'everyday'].map((days) => `${office}_litany_${days}`);
const SETTINGS = [
  setting('collects', ['rotating', 'fixed']),
  setting('national_holidays', ['all', 'us']),
  setting('mp_great_litany', litany('mp')),
  setting('ep_great_litany', litany('ep')),
  setting('great_litany_ending', ['supplication', 'litany']),
  setting('family_collect', ['time_of_day', 'day_of_week'], 'Family Prayer'),
];

function mountPanel(saved = {}, props = {}) {
  const state = reactive({
    // As the store does, the first choice of each unless saved.
    settings: {
      ...Object.fromEntries(
        SETTINGS.map(({ name, options }) => [name, options[0].value])
      ),
      ...saved,
    },
  });
  const store = {
    state,
    dispatch: vi.fn(async (_, settings) => {
      state.settings = settings;
    }),
  };
  const wrapper = mount(SettingsPanel, {
    props: { tab: 'prayers', availableSettings: SETTINGS, ...props },
    global: { plugins: [UiKit], mocks: { $store: store } },
  });
  const row = (title) =>
    wrapper
      .findAll('.setting-row')
      .find((each) =>
        each.find('.setting-row__title, h3').text().startsWith(title)
      );
  const open = (title) => row(title).find('button').trigger('click');
  const pick = async (value) => {
    await wrapper.find(`input[value="${value}"]`).trigger('change');
    await flushPromises();
  };
  return { wrapper, state, row, open, pick };
}
const name = (title) => title.element.firstChild.textContent.trim();
const sections = (row) => row.findAll('h3').map(name);
const titles = (wrapper) => wrapper.findAll('.setting-row__title').map(name);

describe('the Collects, in one row', () => {
  it('has a section for each, which saves to its own setting', async () => {
    const { wrapper, state, row, open, pick } = mountPanel();
    expect(titles(wrapper)).toEqual([
      'Hours of Prayer',
      'Sign of the Cross',
      'Office Hymns',
      'Collects',
      'Great Litany',
      'Holy Days on Sundays',
    ]);
    expect(row('Collects').text()).toContain('Default');
    await open('Collects');
    expect(sections(row('Collects'))).toEqual([
      'At Morning & Evening Prayer',
      'At Family Prayer',
      'On National Holidays',
    ]);
    await pick('fixed');
    await pick('day_of_week');
    expect(state.settings).toMatchObject({
      collects: 'fixed',
      family_collect: 'day_of_week',
    });
    expect(row('Collects').text()).toContain('2 changed');
  });

  it('is found by any of them, and leaves one alone to itself', async () => {
    const { wrapper } = mountPanel({}, { searchQuery: 'time_of_day' });
    expect(titles(wrapper)).toEqual(['Collects']);
    await wrapper.setProps({ searchQuery: '', service: 'Family Prayer' });
    expect(titles(wrapper)).toEqual([
      'Sign of the Cross',
      'family_collect at Family Prayer',
      'Holy Days on Sundays',
    ]);
  });
});

describe('the Opening Sentence, in one row', () => {
  it('has a section for each service, and names the choice at both', async () => {
    const { row, open, state, pick } = mountPanel(
      {
        office_opening_sentence: 'prayer_book',
        'family-opening-sentence': 'fixed',
      },
      {
        availableSettings: [
          setting('office_opening_sentence', ['prayer_book', 'aelfric']),
          setting(
            'family-opening-sentence',
            ['fixed', 'seasonal'],
            'Family Prayer'
          ),
        ],
      }
    );
    expect(row('Opening Sentence').text()).toContain('prayer_book · fixed');
    await open('Opening Sentence');
    expect(sections(row('Opening Sentence'))).toEqual([
      'At Morning & Evening Prayer',
      'At Family Prayer',
    ]);
    await pick('seasonal');
    expect(state.settings).toMatchObject({
      office_opening_sentence: 'prayer_book',
      'family-opening-sentence': 'seasonal',
    });
  });
});

describe('the Great Litany, in one row', () => {
  it('has a checkbox for each office, then the days and the ending', async () => {
    const { state, row, open, pick } = mountPanel();
    const saved = () => [
      state.settings.mp_great_litany,
      state.settings.ep_great_litany,
    ];
    const isMarked = () =>
      row('Great Litany').find('.setting-row__changed').exists();
    expect(row('Great Litany').text()).toContain('Off');
    expect(isMarked()).toBe(false);
    await open('Great Litany');
    expect(sections(row('Great Litany'))).toEqual(['Where to Pray It']);

    await pick('morning_prayer');
    expect(saved()).toEqual(['mp_litany_w_f_s', 'ep_litany_off']);
    expect(isMarked()).toBe(true);
    expect(sections(row('Great Litany'))).toEqual([
      'Where to Pray It',
      'On Which Days',
      'How to End It',
    ]);
    await pick('everyday');
    expect(saved()).toEqual(['mp_litany_everyday', 'ep_litany_off']);
    // The second office takes the days of the first.
    await pick('evening_prayer');
    expect(saved()).toEqual(['mp_litany_everyday', 'ep_litany_everyday']);
    expect(row('Great Litany').text()).toContain(
      'Morning Prayer & Evening Prayer'
    );
    await pick('morning_prayer');
    await pick('evening_prayer');
    expect(saved()).toEqual(['mp_litany_off', 'ep_litany_off']);
    // And starts again with the traditional days.
    await pick('evening_prayer');
    expect(saved()).toEqual(['mp_litany_off', 'ep_litany_w_f_s']);
    expect(
      row('On Which Days').find('input[value="w_f_s"]').element
    ).toHaveProperty('checked', true);
  });

  it('keeps different days for the two until the reader picks', async () => {
    const { state, row, open, pick } = mountPanel({
      mp_great_litany: 'mp_litany_everyday',
      ep_great_litany: 'ep_litany_w_f_s',
    });
    await open('Great Litany');
    const days = row('On Which Days');
    expect(days.text()).toContain(
      'Now every day at Morning Prayer, and on Wednesday, Friday and Sunday at Evening Prayer.'
    );
    expect(days.findAll('input').some(({ element }) => element.checked)).toBe(
      false
    );
    await pick('w_f_s');
    expect(state.settings.mp_great_litany).toBe('mp_litany_w_f_s');
  });

  it('works on a copy of the settings, as for a podcast', async () => {
    const { wrapper, open, pick } = mountPanel(
      {},
      {
        values: {
          mp_great_litany: 'mp_litany_off',
          ep_great_litany: 'ep_litany_w_f_s',
        },
      }
    );
    await open('Great Litany');
    await pick('everyday');
    expect(wrapper.emitted('update:values')).toEqual([
      [
        {
          mp_great_litany: 'mp_litany_off',
          ep_great_litany: 'ep_litany_everyday',
        },
      ],
    ]);
  });
});
