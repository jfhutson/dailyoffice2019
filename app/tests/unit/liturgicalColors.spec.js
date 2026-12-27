import { flushPromises, mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import CalendarCard from '@/components/CalendarCard.vue';
import CommemorationView from '@/views/Commemoration.vue';
import { colorsForFeast, describeColors } from '@/helpers/liturgicalColors';
import UiKit from '@/ui';

const INNOCENTS = {
  uuid: 'innocents',
  name: 'The Holy Innocents',
  rank: { name: 'HOLY_DAY', formatted_name: 'Holy Day' },
  colors: ['purple', 'red'],
};
const BECKET = { name: 'Thomas Becket', colors: ['red'] };

describe('describeColors', () => {
  it('lists the colors in order, each once', () => {
    expect(describeColors(['White'])).toBe('white');
    expect(describeColors(['purple', 'red'])).toBe('purple or red');
    expect(describeColors(['black', 'purple', 'red'])).toBe(
      'black, purple, or red'
    );
    // Maundy Thursday, as the API sends it.
    expect(describeColors(['purple', 'white', 'red', 'white'])).toBe(
      'purple, white, or red'
    );
    expect(describeColors(undefined)).toBe('');
  });
});

describe('colorsForFeast', () => {
  it('finds the alternates in the feast’s own record', () => {
    expect(
      colorsForFeast('The Holy  Innocents', 'purple', [BECKET, INNOCENTS])
    ).toEqual(['purple', 'red']);
    expect(
      colorsForFeast('<em>The Holy Innocents</em>', 'Purple', [INNOCENTS])
    ).toEqual(['purple', 'red']);
  });

  it('keeps the day’s color when the record is missing or disagrees', () => {
    expect(colorsForFeast('Tuesday', 'white', [INNOCENTS])).toEqual(['white']);
    expect(colorsForFeast('Tuesday', 'white', null)).toEqual(['white']);
    expect(colorsForFeast('The Holy Innocents', 'red', [INNOCENTS])).toEqual([
      'red',
    ]);
  });
});

describe('the office header', () => {
  const card = {
    primary_feast: 'Tuesday',
    primary_color: 'white',
    commemorations: [{ name: 'Tuesday', colors: ['white'] }],
    primary_evening_feast: INNOCENTS.name,
    primary_evening_color: 'purple',
    evening_commemorations: [INNOCENTS],
  };
  const swatch = (office, props = { card }) =>
    mount(CalendarCard, {
      props: { office, serviceType: 'office', ...props },
      global: { plugins: [UiKit], stubs: { Commemoration: true } },
    }).find('.swatch');

  it('names the alternates of the morning or the evening', () => {
    expect(swatch('morning_prayer').attributes('title')).toBe(
      'Liturgical color: white'
    );
    const evening = swatch('evening_prayer');
    expect(evening.attributes('title')).toBe('Liturgical color: purple or red');
    expect(evening.classes()).toContain('swatch--purple');
  });

  it('renders without a card', () => {
    expect(swatch('morning_prayer', { card: null }).exists()).toBe(false);
  });
});

describe('the page of a feast', () => {
  it('names the alternates and keeps the first color', async () => {
    const wrapper = mount(CommemorationView, {
      global: {
        plugins: [UiKit],
        mocks: {
          $http: { get: vi.fn().mockResolvedValue({ data: INNOCENTS }) },
          $route: { params: { uuid: 'innocents' }, query: {} },
        },
        stubs: { Loading: true, RouterLink: true },
      },
    });
    await flushPromises();
    expect(wrapper.find('.saint-header__color').text()).toContain(
      'purple or red'
    );
    expect(wrapper.find('.saint-swatch').classes()).toContain('swatch--purple');
  });
});
