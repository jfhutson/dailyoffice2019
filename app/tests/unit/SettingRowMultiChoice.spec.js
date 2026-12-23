import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import SettingRow from '@/components/SettingRow.vue';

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
