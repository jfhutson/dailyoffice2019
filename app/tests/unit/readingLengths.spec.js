// @vitest-environment jsdom
import { flushPromises, mount } from '@vue/test-utils';
import { reactive } from 'vue';
import { describe, expect, it, vi } from 'vitest';

import SettingsPanel from '@/components/SettingsPanel.vue';
import UiKit from '@/ui';

const setting = (name, site_name, values) => ({
  uuid: name,
  name,
  title: name === 'reading_length' ? 'Reading Length' : name,
  site_name,
  options: values.map((value) => ({ value, name: value })),
});
const LENGTHS = ['full', 'abbreviated', 'morning_prayer', 'evening_prayer'];

function mountPanel(saved, { lengths = LENGTHS, ...props } = {}) {
  const state = reactive({ settings: saved });
  const store = {
    state,
    dispatch: vi.fn(async (_, settings) => {
      state.settings = settings;
    }),
  };
  const wrapper = mount(SettingsPanel, {
    props: {
      tab: 'readings',
      availableSettings: [
        setting('reading_length', 'Daily Office', lengths),
        setting('family_readings', 'Family Prayer', ['brief', 'long']),
      ],
      ...props,
    },
    global: { plugins: [UiKit], mocks: { $store: store } },
  });
  const row = () =>
    wrapper
      .findAll('.setting-row')
      .find((each) =>
        each.find('.setting-row__title').text().includes('Reading Length')
      );
  return { wrapper, state, row };
}

const boxes = (row) =>
  Object.fromEntries(
    row
      .findAll('.setting-option')
      .map((option) => [
        option.find('.setting-option__name').text(),
        option.find('input').element.checked,
      ])
  );

describe('the Reading Length setting', () => {
  it('has a checkbox for each service, in place of two settings', async () => {
    const { wrapper, row } = mountPanel({
      reading_length: 'abbreviated',
      family_readings: 'long',
    });
    expect(wrapper.text()).not.toContain('family_readings');
    expect(row().text()).toContain(
      'Shorter at Morning Prayer and Evening Prayer'
    );
    await row().find('button').trigger('click');
    expect(boxes(row())).toEqual({
      'Morning Prayer': true,
      'Evening Prayer': true,
      'Family Prayer': false,
    });
  });

  it('saves each choice to the setting the server reads', async () => {
    const { row, state } = mountPanel({
      psalter: '30',
      reading_length: 'full',
      family_readings: 'brief',
    });
    // The defaults: no mark of a change.
    expect(row().find('.setting-row__changed').exists()).toBe(false);
    await row().find('button').trigger('click');
    const steps = [
      [1, 'evening_prayer', 'brief'],
      [0, 'abbreviated', 'brief'],
      [2, 'abbreviated', 'long'],
      [1, 'morning_prayer', 'long'],
      [0, 'full', 'long'],
    ];
    for (const [box, reading_length, family_readings] of steps) {
      await row().findAll('input')[box].trigger('change');
      await flushPromises();
      expect(state.settings).toEqual({
        psalter: '30',
        reading_length,
        family_readings,
      });
    }
    expect(row().find('.setting-row__changed').exists()).toBe(true);
  });

  it('shows Family Prayer’s alone among its settings, and keeps the others', async () => {
    const { row, state } = mountPanel(
      { reading_length: 'morning_prayer', family_readings: 'brief' },
      { familyOnly: true }
    );
    await row().find('button').trigger('click');
    expect(boxes(row())).toEqual({ 'Family Prayer': true });
    await row().find('input').trigger('change');
    await flushPromises();
    expect(state.settings).toEqual({
      reading_length: 'morning_prayer',
      family_readings: 'long',
    });
  });

  it('leaves both settings as they are with a server that can’t do one office', () => {
    const { wrapper, row } = mountPanel(
      { reading_length: 'full', family_readings: 'brief' },
      { lengths: ['full', 'abbreviated'] }
    );
    expect(row().text()).toContain('full');
    expect(wrapper.text()).toContain('family_readings');
  });
});
