import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import SettingsPanel from '@/components/SettingsPanel.vue';

const setting = (name, title, order) => ({
  uuid: name,
  name,
  title,
  site_name: 'Daily Office',
  setting_type: 2,
  order,
  options: [
    { value: 'off', name: 'Off' },
    { value: 'on', name: 'On' },
  ],
});
const CUSTOMARY = 'Saint Aelfric Customary';
const CYCLE = 'Occasional Prayer Cycle';

function panel(values, searchQuery = '') {
  return mount(SettingsPanel, {
    props: {
      availableSettings: [
        setting('collects', 'Additional Collects', 1),
        setting('saint_aelfric_customary', CUSTOMARY, 2),
        setting('aelfric_occasional_prayers', CYCLE, 3),
      ],
      site: 'Daily Office',
      values,
      searchQuery,
    },
    global: { stubs: { UiIcon: true } },
  });
}
const summaries = (wrapper) =>
  wrapper.findAll('.setting-row__title').map((title) => title.text());
const customaryRow = (wrapper) =>
  wrapper
    .findAll('.setting-row__summary')
    .find((button) => button.text().includes(CUSTOMARY));

describe('the Occasional Prayer Cycle, inside the Saint Aelfric Customary', () => {
  it('shows only while the Customary is on and its row is open', async () => {
    const wrapper = panel({ saint_aelfric_customary: 'on' });
    expect(summaries(wrapper)).toHaveLength(2);
    expect(wrapper.text()).not.toContain(CYCLE);

    await customaryRow(wrapper).trigger('click');
    expect(wrapper.text()).toContain(CYCLE);
    expect(summaries(wrapper)).toHaveLength(2);

    await wrapper.setProps({ values: { saint_aelfric_customary: 'off' } });
    expect(wrapper.text()).not.toContain(CYCLE);

    await wrapper.setProps({ values: { saint_aelfric_customary: 'on' } });
    await customaryRow(wrapper).trigger('click');
    expect(wrapper.text()).not.toContain(CYCLE);
  });

  it('is off by default, and changes only its own setting', async () => {
    const wrapper = panel({ saint_aelfric_customary: 'on' });
    await customaryRow(wrapper).trigger('click');
    const [off, on] = wrapper.findAll('.is-nested input');
    expect(off.element.checked).toBe(true);
    await on.trigger('change');
    expect(wrapper.emitted('update:values')).toEqual([
      [{ saint_aelfric_customary: 'on', aelfric_occasional_prayers: 'on' }],
    ]);
  });

  it('is found by a search, by way of the Customary', () => {
    const wrapper = panel({}, 'occasional prayer cycle');
    expect(summaries(wrapper)).toHaveLength(1);
    expect(summaries(wrapper)[0]).toContain(CUSTOMARY);
  });
});
