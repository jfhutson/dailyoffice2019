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

  it('sets it to the right of the short life, when there is one', () => {
    const life = 'Thomas was one of the twelve.';
    const wrapper = card([{ ...thomas, ai_one_sentence: life }, monday]);
    expect(wrapper.findAll('img')).toHaveLength(1);
    expect(wrapper.find('.commemoration__portraits img').exists()).toBe(true);
    expect(wrapper.find('.saint-portraits--centered').exists()).toBe(false);
    expect(wrapper.find('.has-picture .commemoration__bio').text()).toContain(
      life
    );
  });

  it('shows no picture for a day without one', () => {
    const wrapper = card([{ ...monday }]);
    expect(wrapper.findAll('img')).toHaveLength(0);
  });
});

describe('the size of a saint picture', () => {
  async function load(naturalWidth, naturalHeight) {
    const wrapper = card([thomas, monday]);
    const img = wrapper.find('.saint-portraits img');
    Object.defineProperty(img.element, 'naturalWidth', { value: naturalWidth });
    Object.defineProperty(img.element, 'naturalHeight', {
      value: naturalHeight,
    });
    await img.trigger('load');
    const figure = wrapper.find('.saint-portraits__figure').element;
    return {
      width: Number(figure.style.getPropertyValue('--picture-width')),
      classes: wrapper.find('.saint-portraits').classes(),
    };
  }

  it('gives a picture much wider than it is tall more room', async () => {
    const { width, classes } = await load(960, 437);
    expect(width).toBeGreaterThan(28);
    expect(classes).toContain('saint-portraits--panorama');
  });

  it('keeps a portrait small, beside the text', async () => {
    const { width, classes } = await load(600, 800);
    expect(width).toBe(6.75);
    expect(classes).not.toContain('saint-portraits--panorama');
    expect(classes).not.toContain('saint-portraits--wide');
  });
});
