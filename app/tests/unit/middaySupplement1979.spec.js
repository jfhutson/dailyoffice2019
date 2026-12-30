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
    expect(text).toContain(
      'Isaiah 3:16-4:1; Isaiah 5:24-30; Isaiah 13:14-14:16'
    );
    expect(
      wrapper.find('a[href*="saint-aelfric-customary.org"]').exists()
    ).toBe(true);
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
