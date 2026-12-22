import { describe, expect, it } from 'vitest';
import { shallowMount } from '@vue/test-utils';
import SettingsPanel from '@/components/SettingsPanel.vue';
import { withCustomarySettings } from '@/helpers/aelfricCustomaryFallback';

const availableSettings = withCustomarySettings([
  {
    uuid: 'collects',
    name: 'collects',
    title: 'Additional Collects',
    site_name: 'Daily Office',
    setting_type: 2,
    order: 9,
    setting_string_order: 17,
    options: [{ value: 'rotating', name: 'Rotating', abbreviation: 'A' }],
  },
]);

const rows = (values) =>
  shallowMount(SettingsPanel, {
    props: { availableSettings, site: 'Daily Office', values },
  })
    .findAllComponents({ name: 'SettingRow' })
    .map((row) => [row.props('setting').name, row.props('value')]);

describe('the Occasional Prayer Cycle setting', () => {
  it('stays hidden while the Saint Aelfric Customary is off', () => {
    const names = ['collects', 'saint_aelfric_customary'];
    expect(rows({}).map(([name]) => name)).toEqual(names);
    expect(
      rows({ aelfric_occasional_prayers: 'on' }).map(([name]) => name)
    ).toEqual(names);
  });

  it('shows below the Customary once it is on, off by default', () => {
    expect(rows({ saint_aelfric_customary: 'on' })).toEqual([
      ['collects', 'rotating'],
      ['saint_aelfric_customary', 'on'],
      ['aelfric_occasional_prayers', 'off'],
    ]);
  });
});
