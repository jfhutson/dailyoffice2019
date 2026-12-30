import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import SettingsPanel from '@/components/SettingsPanel.vue';

const setting = (name, title, order, values) => ({
  uuid: name,
  name,
  title,
  site_name: 'Daily Office',
  setting_type: 1,
  order,
  options: values.map((value) => ({ value, name: value })),
});
const MIDDAY = 'Midday Prayer Lectionary';

function panel(values, searchQuery = '') {
  return mount(SettingsPanel, {
    props: {
      availableSettings: [
        setting('alternative_lectionaries', 'Alternatives', 1, ['off', 'on']),
        setting('morning_evening_prayer_lectionary', 'Office', 2, [
          '2019',
          '1979-2',
          '1979-3',
          'rec-2005',
          '1945',
          '1928',
        ]),
        setting('midday_prayer_lectionary', MIDDAY, 3, [
          '2019',
          'aelfric-week',
          'aelfric-supplement',
          '1979-supplement',
        ]),
      ],
      site: 'Daily Office',
      values: { alternative_lectionaries: 'on', ...values },
      searchQuery,
    },
    global: { stubs: { UiIcon: true } },
  });
}

async function middayChoices(values) {
  const wrapper = panel(values);
  const row = wrapper
    .findAll('.setting-row')
    .find((each) => each.text().includes(MIDDAY));
  await row.find('.setting-row__summary').trigger('click');
  const inputs = row.findAll('input');
  return {
    shown: inputs.map((input) => input.element.value),
    checked: inputs.find((input) => input.element.checked)?.element.value,
    label: row.find('.setting-row__value').text(),
  };
}

describe('the Midday Prayer Lectionary’s supplementary lectionaries', () => {
  it.each([
    [undefined, ['2019', 'aelfric-week', 'aelfric-supplement']],
    ['2019', ['2019', 'aelfric-week', 'aelfric-supplement']],
    ['1979-2', ['2019', 'aelfric-week', '1979-supplement']],
    ['1979-3', ['2019', 'aelfric-week', '1979-supplement']],
    ['rec-2005', ['2019', 'aelfric-week']],
    ['1945', ['2019', 'aelfric-week']],
    ['1928', ['2019', 'aelfric-week']],
  ])('with %s for Morning and Evening Prayer', async (lectionary, choices) => {
    const values = { morning_evening_prayer_lectionary: lectionary };
    expect((await middayChoices(values)).shown).toEqual(choices);
  });

  it('shows the choice in effect while the one saved is hidden', async () => {
    const midday_prayer_lectionary = '1979-supplement';
    const hidden = await middayChoices({
      midday_prayer_lectionary,
      morning_evening_prayer_lectionary: '1945',
    });
    expect(hidden).toMatchObject({ checked: '2019', label: '2019' });
    const shown = await middayChoices({
      midday_prayer_lectionary,
      morning_evening_prayer_lectionary: '1979-2',
    });
    expect(shown.checked).toBe('1979-supplement');
  });

  it('are not found by a search while hidden', () => {
    const wrapper = panel(
      { morning_evening_prayer_lectionary: '1945' },
      '1979-supplement'
    );
    expect(wrapper.text()).not.toContain(MIDDAY);
  });
});
