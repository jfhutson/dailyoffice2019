// @vitest-environment jsdom

import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import CalendarCard from '@/components/CalendarCard.vue';

const thomas = {
  uuid: '72b47491-1a46-45c3-8ef0-19624312ba54',
  name: 'Thomas the Apostle',
  colors: ['red'],
};
const monday = {
  uuid: '3d2b6534-1660-4558-a611-bee0cd68cf4b',
  name: 'Monday after the Fourth Sunday in Advent',
  colors: ['purple'],
};

function card(commemorations) {
  return mount(CalendarCard, {
    props: {
      card: {
        primary_feast: 'Thomas the Apostle',
        primary_color: 'red',
        commemorations,
      },
      office: 'morning_prayer',
      serviceType: 'office',
    },
    global: {
      stubs: {
        RouterLink: { template: '<a><slot /></a>' },
        Ornament: true,
        UiTag: true,
        UiIcon: true,
      },
      mocks: { $store: { state: { settings: {} } } },
    },
  });
}

describe('saint pictures on the office pages', () => {
  it("shows the day's feast's picture under the feast", () => {
    const wrapper = card([thomas, monday]);
    const pictures = wrapper.findAll('.saint-portraits--centered img');
    expect(pictures).toHaveLength(1);
    expect(pictures[0].attributes('src')).toMatch(/wikimedia\.org/);
  });

  it('shows no picture for a day without one', () => {
    const wrapper = card([{ ...monday }]);
    expect(wrapper.findAll('img')).toHaveLength(0);
  });
});

describe('wide saint pictures', () => {
  it('gives a picture wider than it is tall a wider box', async () => {
    const wrapper = card([thomas, monday]);
    const img = wrapper.find('.saint-portraits img');
    Object.defineProperty(img.element, 'naturalWidth', { value: 960 });
    Object.defineProperty(img.element, 'naturalHeight', { value: 600 });
    await img.trigger('load');
    expect(wrapper.find('.saint-portraits__figure--wide').exists()).toBe(true);
  });

  it('keeps a portrait in the narrow box', async () => {
    const wrapper = card([thomas, monday]);
    const img = wrapper.find('.saint-portraits img');
    Object.defineProperty(img.element, 'naturalWidth', { value: 600 });
    Object.defineProperty(img.element, 'naturalHeight', { value: 900 });
    await img.trigger('load');
    expect(wrapper.find('.saint-portraits__figure--wide').exists()).toBe(false);
  });
});
