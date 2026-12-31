import { describe, expect, it, vi } from 'vitest';
import { shallowMount } from '@vue/test-utils';
import PrayModeSwitch from '@/components/PrayModeSwitch.vue';

const push = vi.fn();
vi.mock('vue-router', () => ({ useRouter: () => ({ push }) }));

describe('PrayModeSwitch', () => {
  it.each([
    ['morning_prayer', 'morning_prayer'],
    ['midday_prayer', 'midday_prayer'],
    ['sext', 'midday_prayer'],
    ['prime', 'morning_prayer'],
    ['evening_prayer', 'evening_prayer'],
    ['compline', 'evening_prayer'],
    ['close_of_day_prayer', 'evening_prayer'],
    ['day', 'morning_prayer'],
  ])('opens the readings nearest to %s: %s', async (office, service) => {
    const wrapper = shallowMount(PrayModeSwitch, {
      props: { mode: 'office', office, date: new Date(2026, 11, 22) },
      global: { stubs: { UiSegmented: true } },
    });
    await wrapper.vm.$.setupState.go('readings');
    expect(push).toHaveBeenLastCalledWith(`/readings/${service}/2026/12/22`);
  });
});
