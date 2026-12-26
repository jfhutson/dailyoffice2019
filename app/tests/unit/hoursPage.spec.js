import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { createMemoryHistory, createRouter } from 'vue-router';
import SettingRow from '@/components/SettingRow.vue';
import { HOURS, HOURS_SETTING, hourAt, hourPsalms } from '@/helpers/hours';
import routes from '@/router';
import UiKit from '@/ui';
import Hours from '@/views/Hours.vue';

const router = () =>
  createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/:any(.*)*', component: { template: '<i />' } }],
  });

describe('the page about the eight hours', () => {
  it('has its own address, not taken for an office', () => {
    expect(routes.resolve('/hours').name).toBe('Hours');
  });

  it('tells when each hour begins and lists every psalm that is said', () => {
    const page = mount(Hours, { global: { plugins: [router(), UiKit] } });
    const times = page.findAll('.hours-list__time').map((t) => t.text());
    expect(times).toEqual([
      'from 4 a.m.',
      'from 6 a.m.',
      'from 7 a.m.',
      'from 9 a.m.',
      'from noon',
      'from 3 p.m.',
      'from 5 p.m.',
      'from 8 p.m.',
    ]);
    expect(hourAt(20)).toBe('compline');
    expect(page.findAll('.hours-list dt').map((t) => t.text())).toEqual(
      HOURS.map((hour, i) => `${hour.text} ${times[i]}`)
    );
    const tables = page
      .findAll('table')
      .map((table) => table.text().replace(/–/g, '-'));
    for (const weekday of [0, 1, 2, 3, 4, 5, 6]) {
      expect(tables[0]).toContain(hourPsalms('prime', weekday).join(', '));
      for (const hour of ['terce', 'sext', 'none']) {
        expect(tables[1]).toContain(hourPsalms(hour, weekday).join(', '));
      }
    }
  });

  it('is linked from the setting, which opens it without choosing', async () => {
    const plugin = router();
    const row = mount(SettingRow, {
      props: { setting: HOURS_SETTING, value: 'four', open: true },
      global: { plugins: [plugin, UiKit] },
      attachTo: document.body,
    });
    const [four, eight] = row.findAll('.setting-option__description');
    expect(four.text()).toContain('Book of Common Prayer (2019)');
    await eight.find('a').trigger('click');
    await plugin.isReady();
    expect(plugin.currentRoute.value.path).toBe('/hours');
    expect(row.emitted('change')).toBeUndefined();
    row.unmount();
  });
});
