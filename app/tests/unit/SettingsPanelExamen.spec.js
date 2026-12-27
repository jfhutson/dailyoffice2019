import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import SettingsPanel from '@/components/SettingsPanel.vue';
import { countMatchingRows } from '@/helpers/settingsUiMetadata';

const setting = (name, title, values, order) => ({
  uuid: name,
  name,
  title,
  site_name: 'Daily Office',
  setting_type: 2,
  order,
  options: values.map((value) => ({ value, name: value })),
});

async function openPanel(values) {
  const wrapper = mount(SettingsPanel, {
    props: {
      availableSettings: [
        setting(
          'daily_examen',
          'Daily Examen',
          ['off', 'evening_prayer', 'compline', 'both'],
          1
        ),
        setting(
          'evening_prayer_examen_confession',
          'After Evening Prayer’s',
          ['on', 'off'],
          2
        ),
        setting(
          'compline_examen_confession',
          'After Compline’s',
          ['on', 'off'],
          3
        ),
      ],
      site: 'Daily Office',
      values,
    },
    global: { stubs: { UiIcon: true } },
  });
  await wrapper.find('.setting-row__summary').trigger('click');
  return wrapper;
}
const shown = (wrapper) =>
  wrapper
    .findAll('.setting-row__nested-title, .is-multiple .setting-option__name')
    .map((each) => each.text());

describe('the confession after the Daily Examen', () => {
  it.each([
    ['off', ['evening_prayer', 'compline']],
    [
      'evening_prayer',
      ['evening_prayer', 'After Evening Prayer’s', 'compline'],
    ],
    ['compline', ['evening_prayer', 'compline', 'After Compline’s']],
    [
      'both',
      [
        'evening_prayer',
        'After Evening Prayer’s',
        'compline',
        'After Compline’s',
      ],
    ],
  ])(
    'with the examen set to %s, is a choice under each office that has it',
    async (value, rows) => {
      expect(shown(await openPanel({ daily_examen: value }))).toEqual(rows);
    }
  );

  it('is included by default, and left out for one office alone', async () => {
    const wrapper = await openPanel({ daily_examen: 'both' });
    const choices = wrapper.findAll('.is-nested input');
    expect(choices.map((choice) => choice.element.checked)).toEqual([
      true,
      false,
      true,
      false,
    ]);
    await choices[3].trigger('change');
    expect(wrapper.emitted('update:values')).toEqual([
      [{ daily_examen: 'both', compline_examen_confession: 'off' }],
    ]);
  });

  it('counts with the Daily Examen as one result of a search', () => {
    const settings = [
      setting('daily_examen', 'Daily Examen', ['off'], 1),
      setting('evening_prayer_examen_confession', 'After the examen', [], 2),
      setting('compline_examen_confession', 'After the examen', [], 3),
      setting('confession', 'Confession', [], 4),
    ];
    expect(countMatchingRows(settings, 'examen')).toBe(1);
    expect(countMatchingRows(settings, '')).toBe(2);
  });
});
