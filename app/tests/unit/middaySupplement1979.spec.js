import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import MiddaySupplement1979 from '@/views/MiddaySupplement1979.vue';
import SettingRow from '@/components/SettingRow.vue';

vi.mock('@/views/Pray.vue', () => ({ default: {} }));
vi.mock('@/views/Today.vue', () => ({ default: {} }));
vi.mock('@/views/PageNotFound.vue', () => ({ default: {} }));

const push = vi.fn();
vi.mock('vue-router', async (importOriginal) => ({
  ...(await importOriginal()),
  useRouter: () => ({ push }),
}));

const stubs = { Ornament: true, UiIcon: true, RouterLink: true };

describe('Midday supplement to the 1979 lectionary page', () => {
  it('lists the readings of both years by week', () => {
    const wrapper = mount(MiddaySupplement1979, { global: { stubs } });
    const text = wrapper.text();
    expect(text).toContain('Year One');
    expect(text).toContain('Year Two');
    expect(text).toContain('Week of 1 Advent');
    expect(
      wrapper.find('a[href*="saint-aelfric-customary.org"]').exists()
    ).toBe(true);
  });

  it('shows each day of the 1979 lectionary beside its Midday reading', () => {
    const wrapper = mount(MiddaySupplement1979, { global: { stubs } });
    const row = (week, day, nth = 0) => {
      const tables = wrapper
        .findAll('table')
        .filter((table) => table.find('caption').text() === week);
      return tables[nth]
        .findAll('tbody tr')
        .find((tr) => tr.find('th').text().startsWith(day))
        .findAll('td')
        .map((td) => td.text());
    };

    const [lessons, midday] = row('Week of 1 Advent', 'Thursday');
    expect(lessons).toContain('Isa 2:12–22; 1 Thess 3:1–13; Luke 20:27–40');
    expect(lessons).toContain('Psalms 18:1–20 (morning); 18:21–50 (evening).');
    expect(midday).toBe(
      'Isaiah 3:1–8; Isaiah 3:16–4:1; Isaiah 5:26–30; Isaiah 10:20–34'
    );

    // Sundays have no Midday reading of their own.
    expect(row('Week of 1 Advent', 'Sunday')[1]).toBe('');
    // A day whose Offices have their own lessons, and one with an alternative.
    expect(row('Week of 4 Advent', 'Dec 24')[0]).toContain(
      'Evening: Isa 59:15b–21; Phil 2:5–11'
    );
    expect(row('Proper 20', 'Thursday', 1)[0]).toContain(
      'Esth 7:1–10 or Jdt 12:1–20'
    );
    expect(row('Holy Week', 'Friday')[0]).toContain(
      '1 Pet 1:10–20; John 13:36–38 (morning), John 19:38–42 (evening)'
    );
    expect(row('Trinity Sunday', 'Sunday')[0]).toContain('Eph 4:1–16');
    // Weeks that take each other's place have the same readings.
    expect(row('Week of 4 Epiphany', 'Monday')[1]).toBe(
      row('Proper 1', 'Monday')[1]
    );
    expect(row('Holy Days', 'Sep 21')[0]).toContain('Isa 8:11–20');
  });

  it('has its own route', async () => {
    const router = (await import('@/router')).default;
    expect(router.resolve('/midday-supplement-1979').name).toBe(
      'MiddaySupplement1979'
    );
  });
});

describe('links in setting descriptions', () => {
  const setting = {
    name: 'midday_prayer_lectionary',
    title: 'Midday Prayer Lectionary',
    description: 'See <a href="/midday-supplement-1979">the readings</a>.',
    options: [
      {
        value: 'x',
        name: 'X',
        description:
          '<a href="https://saint-aelfric-customary.org/" target="_blank">Customary</a>',
      },
    ],
  };

  it('open pages of the app in the app, and others as written', async () => {
    const wrapper = mount(SettingRow, {
      props: { setting, value: 'x', open: true },
      global: { stubs },
    });
    await wrapper.find('a[href="/midday-supplement-1979"]').trigger('click');
    expect(push).toHaveBeenCalledWith('/midday-supplement-1979');
    push.mockClear();
    await wrapper.find('a[target="_blank"]').trigger('click');
    expect(push).not.toHaveBeenCalled();
  });
});
