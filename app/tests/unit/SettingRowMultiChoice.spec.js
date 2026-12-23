import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import SettingRow from '@/components/SettingRow.vue';
import { settingChoices } from '@/helpers/settingsUiMetadata';

const examen = {
  name: 'daily_examen',
  title: 'Daily Examen',
  options: [
    { value: 'off', name: 'Off' },
    { value: 'evening_prayer', name: 'Evening Prayer' },
    { value: 'compline', name: 'Compline' },
    { value: 'both', name: 'Evening Prayer and Compline' },
  ],
};

const row = (value, props = {}) =>
  mount(SettingRow, {
    props: { setting: examen, value, open: true, ...props },
    global: { stubs: { UiIcon: true } },
  });
const names = (wrapper) =>
  wrapper.findAll('.setting-option__name').map((name) => name.text());
const boxes = (wrapper) => wrapper.findAll('input[type="checkbox"]');

describe('the Daily Examen setting', () => {
  it('has one checkbox for each office', () => {
    const wrapper = row('off');
    expect(names(wrapper)).toEqual(['Evening Prayer', 'Compline']);
    expect(boxes(wrapper)).toHaveLength(2);
    expect(wrapper.find('[role="group"]').exists()).toBe(true);
  });

  it.each([
    ['off', [false, false], ['evening_prayer', 'compline'], 'Off'],
    ['evening_prayer', [true, false], ['off', 'both'], 'Evening Prayer'],
    ['compline', [false, true], ['both', 'off'], 'Compline'],
    [
      'both',
      [true, true],
      ['compline', 'evening_prayer'],
      'Evening Prayer and Compline',
    ],
  ])(
    'set to %s, checks its offices and saves one value when either changes',
    async (value, checked, next, label) => {
      const wrapper = row(value);
      expect(boxes(wrapper).map((box) => box.element.checked)).toEqual(checked);
      expect(wrapper.find('.setting-row__value').text()).toBe(label);
      for (const box of boxes(wrapper)) await box.trigger('change');
      expect(wrapper.emitted('change')).toEqual(next.map((each) => [each]));
    }
  );

  it('offline, locks a box by the value it would lead to', () => {
    const wrapper = row('evening_prayer', {
      offline: true,
      unavailable: ['both', 'compline'],
    });
    expect(boxes(wrapper).map((box) => box.element.disabled)).toEqual([
      false,
      true,
    ]);
  });
});

describe('the Additional Readings setting', () => {
  const values = [
    'off',
    'fathers',
    'homilies',
    'keble',
    'rule',
    'fathers-homilies',
    'fathers-keble',
    'fathers-rule',
    'homilies-keble',
    'homilies-rule',
    'keble-rule',
    'fathers-homilies-keble',
    'fathers-homilies-rule',
    'fathers-keble-rule',
    'homilies-keble-rule',
    'fathers-homilies-keble-rule',
  ];
  const setting = {
    name: 'additional_readings',
    title: 'Additional Readings',
    options: values.map((value) => ({ value, name: value })),
  };

  it('has a checkbox for each source, in any combination', async () => {
    const wrapper = row('fathers-rule', { setting });
    expect(names(wrapper)).toEqual(['fathers', 'homilies', 'keble', 'rule']);
    expect(boxes(wrapper).map((box) => box.element.checked)).toEqual([
      true,
      false,
      false,
      true,
    ]);
    for (const box of boxes(wrapper)) await box.trigger('change');
    expect(wrapper.emitted('change')).toEqual([
      ['rule'],
      ['fathers-homilies-rule'],
      ['fathers-keble-rule'],
      ['fathers'],
    ]);
  });

  it('can be cleared and filled from any value', () => {
    for (const value of values) {
      for (const { next } of settingChoices(setting, value)) {
        expect(values).toContain(next);
      }
    }
  });
});

describe('any other setting', () => {
  it('keeps one choice from a list, the first being the default', async () => {
    const wrapper = row('off', { setting: { ...examen, name: 'other' } });
    const radios = wrapper.findAll('input[type="radio"]');
    expect(radios.map((radio) => radio.element.checked)).toEqual([
      true,
      false,
      false,
      false,
    ]);
    expect(names(wrapper)[0]).toContain('default');
    await radios[3].trigger('change');
    expect(wrapper.emitted('change')).toEqual([['both']]);
  });
});
