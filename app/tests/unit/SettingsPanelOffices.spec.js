import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import SettingsPanel from '@/components/SettingsPanel.vue';

const setting = (name, title, values, order) => ({
  uuid: name,
  name,
  title,
  site_name: 'Daily Office',
  setting_type: 2,
  order,
  options: values.map((value) => ({ value, name: value })),
});
const OFFICES = ['morning_prayer', 'midday_prayer', 'evening_prayer'];

function panel(values, searchQuery = '') {
  return mount(SettingsPanel, {
    props: {
      availableSettings: [
        setting(
          'additional_readings',
          'Additional Readings and Hymns',
          [
            'off',
            'homilies',
            'sermons',
            'keble',
            'rule',
            'homilies-rule',
            'lives',
            'hymns',
          ],
          1
        ),
        setting('matins_sermons_office', 'Sermons office', OFFICES, 2),
        setting('christian_year_office', 'Poems office', OFFICES, 3),
        setting('rule_of_benedict_office', 'Rule office', OFFICES, 4),
        setting('saints_lives_office', 'Lives office', OFFICES, 5),
        setting('office_hymns', 'Which hymns', ['sarum', 'ken'], 6),
      ],
      site: 'Daily Office',
      values,
      searchQuery,
    },
    global: { stubs: { UiIcon: true } },
  });
}
const nested = (wrapper) =>
  wrapper.findAll('.setting-row__nested-title').map((title) => title.text());

describe('the office for each of the Additional Readings', () => {
  it('shows once its readings are chosen, in the open row', async () => {
    const wrapper = panel({ additional_readings: 'homilies-rule' });
    expect(wrapper.findAll('.setting-row')).toHaveLength(1);
    await wrapper.find('.setting-row__summary').trigger('click');
    expect(nested(wrapper)).toEqual(['Rule office']);

    await wrapper.setProps({ values: { additional_readings: 'keble' } });
    expect(nested(wrapper)).toEqual(['Poems office']);
    await wrapper.setProps({ values: { additional_readings: 'sermons' } });
    expect(nested(wrapper)).toEqual(['Sermons office']);
    await wrapper.setProps({ values: { additional_readings: 'lives' } });
    expect(nested(wrapper)).toEqual(['Lives office']);
    await wrapper.setProps({ values: { additional_readings: 'homilies' } });
    expect(nested(wrapper)).toEqual([]);
  });

  it('comes right after the readings it is for', async () => {
    const wrapper = panel({ additional_readings: 'homilies-rule' });
    await wrapper.find('.setting-row__summary').trigger('click');
    const shown = wrapper
      .findAll('.setting-row__nested-title, .is-multiple .setting-option__name')
      .map((each) => each.text());
    expect(shown).toEqual([
      'homilies',
      'sermons',
      'keble',
      'rule',
      'Rule office',
      'lives',
      'hymns',
    ]);
  });

  it('shows which hymns once hymns are chosen', async () => {
    const wrapper = panel({ additional_readings: 'hymns' });
    await wrapper.find('.setting-row__summary').trigger('click');
    expect(nested(wrapper)).toEqual(['Which hymns']);
    const hymns = wrapper.findAll('.is-nested input');
    expect(hymns.map((each) => each.element.checked)).toEqual([true, false]);
    await hymns[1].trigger('change');
    expect(wrapper.emitted('update:values')).toEqual([
      [{ additional_readings: 'hymns', office_hymns: 'ken' }],
    ]);
  });

  it('is Morning Prayer by default, and changes only its own setting', async () => {
    const wrapper = panel({ additional_readings: 'keble' });
    await wrapper.find('.setting-row__summary').trigger('click');
    const offices = wrapper.findAll('.is-nested input');
    expect(offices.map((office) => office.element.checked)).toEqual([
      true,
      false,
      false,
    ]);
    await offices[2].trigger('change');
    expect(wrapper.emitted('update:values')).toEqual([
      [
        {
          additional_readings: 'keble',
          christian_year_office: 'evening_prayer',
        },
      ],
    ]);
  });

  it('is found by a search, by way of Additional Readings', () => {
    const wrapper = panel({}, 'poems office');
    expect(wrapper.find('.setting-row__title').text()).toContain(
      'Additional Readings and Hymns'
    );
  });
});
