import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  appointed1979,
  withEucharistOfDay,
} from '@/helpers/eucharistAtMorningPrayerFallback';
import { hasEucharistLessons } from '@/helpers/principalLiturgyFallback';

const c = (name, rank, precedence, date_string = null) => ({
  name,
  rank: { name: rank, precedence },
  date_string,
});
const WEEKDAY = c('Tuesday', 'FERIA', 7);
const JUSTIN = c('Justin, Martyr', 'COMMEMORATION_ECUMENICAL', 8, 'June 1');
const OTHER = c('Another', 'COMMEMORATION_ANGLICAN', 8, 'June 1');
const ANDREW = c('Andrew the Apostle', 'HOLY_DAY', 3, 'November 30');
const JUNE_1 = new Date(2027, 5, 1);

const office = (...commemorations) => ({
  calendar_day: { commemorations },
  modules: [
    {
      name: 'Psalms',
      lines: [
        { content: 'The Psalm Appointed', line_type: 'heading' },
        { content: 'Sixty Day Cycle', line_type: 'subheading' },
        { content: 'Psalm 78:1-18', line_type: 'heading' },
        { content: '', line_type: 'spacer' },
        { content: 'Glory be to the Father', line_type: 'congregation' },
      ],
    },
    ...['First', 'Second'].map((n) => ({
      name: `${n} Reading`,
      lines: [
        { content: `The ${n} Lesson`, line_type: 'heading' },
        { content: 'Deuteronomy 33', line_type: 'subheading' },
      ],
    })),
    { name: 'Second Canticle', lines: [] },
  ],
});
const ON_1979 = {
  alternative_lectionaries: 'on',
  morning_evening_prayer_lectionary: '1979-2',
};
const context = (settings, more = {}) => ({
  office: 'morning_prayer',
  date: JUNE_1,
  settings: { lectionary: 'mass-readings', ...settings },
  apiUrl: '/',
  available: [],
  get: vi.fn(async () => ({
    data: {
      services: {
        'Justin, Martyr': {
          readings: [
            [1, 'Jeremiah 15:15-21'],
            [2, 'Psalms 34'],
            [3, 'Revelation 7:9-17'],
            [4, 'Luke 12:4-12'],
          ].map(([reading_number, citation]) => ({
            full: { reading_number, citation },
          })),
        },
      },
    },
  })),
  ...more,
});
const cited = ({ modules }) =>
  modules
    .filter(({ name }) => / Reading$/.test(name))
    .map(
      ({ lines }) => lines.find((l) => l.line_type === 'subheading').content
    );
const psalms = ({ modules }) =>
  modules[0].lines
    .filter((l) => /^Psalm \d/.test(l.content))
    .map((l) => l.content);

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url) => ({
      ok: true,
      json: async () =>
        String(url).includes('/psalms/')
          ? {
              latin_title: 'Latin',
              verses: Array.from({ length: 20 }, (_, i) => ({
                number: i + 1,
                first_half: 'a',
                second_half: 'b',
              })),
            }
          : { text: '<p>Text</p>' },
      text: async () => '<p>Text</p>',
    }))
  );
});
afterEach(() => vi.unstubAllGlobals());

describe('the Eucharist at Morning Prayer', () => {
  it('has a lesser saint’s readings, of the first saint', async () => {
    const result = await withEucharistOfDay(
      office(WEEKDAY, JUSTIN, OTHER),
      context({})
    );
    expect(cited(result)).toEqual([
      'Jeremiah 15:15-21',
      'Revelation 7:9-17',
      'Luke 12:4-12',
    ]);
    expect(psalms(result)).toEqual(['Psalm 34']);
    expect(result.feast_imitated).toBe(true);
  });

  it('has the 1979 book’s with its lectionary', async () => {
    const settings = { ...ON_1979, lectionary: 'mass-readings' };
    const result = await withEucharistOfDay(
      office(WEEKDAY, JUSTIN),
      context(ON_1979)
    );
    expect(cited(result)).toEqual([
      'Jeremiah 15:15-21',
      'I Peter 4:12-19',
      'Mark 8:34-38',
    ]);
    expect(psalms(result)).toEqual(['Psalm 124']);
    expect(hasEucharistLessons(result.modules, settings)).toBe(true);
    const feast = await withEucharistOfDay(
      office(ANDREW, WEEKDAY),
      context(ON_1979, { date: new Date(2026, 10, 30) })
    );
    expect(cited(feast)[2]).toBe('Matthew 4:18-22');
  });

  it('takes the sets of a common in turn', () => {
    const gospels = (dates) =>
      dates.map(
        ([y, m, d]) =>
          appointed1979(JUSTIN, new Date(y, m - 1, d)).lessons.at(-1).full
      );
    const [one, two, three] = [
      'Matthew 10:16-22',
      'Luke 12:2-12',
      'Mark 8:34-38',
    ];
    // As test_the_sets_of_a_common_take_turns on the server.
    expect(gospels([1, 2, 3].map((d) => [2027, 6, d]))).toEqual([
      three,
      one,
      two,
    ]);
    expect(gospels([2027, 2028, 2029, 2030].map((y) => [y, 6, 1]))).toEqual([
      three,
      one,
      two,
      three,
    ]);
  });

  it('chooses the principal service, and one lesson of alternatives', () => {
    const christmas = c(
      'The Nativity of Our Lord Jesus Christ: Christmas Day',
      'PRINCIPAL_FEAST',
      1,
      'December 25'
    );
    const { lessons } = appointed1979(christmas, new Date(2026, 11, 25));
    expect(lessons.at(-1).full).toMatch(/^Luke 2:/);
    const easter = c('Easter Day', 'PRINCIPAL_FEAST', 1);
    const day = appointed1979(easter, new Date(2027, 2, 28));
    expect(day.lessons).toHaveLength(3);
    expect(day.psalm.number).toBe(118);
  });

  it('leaves other offices, days and settings alone', async () => {
    const data = office(WEEKDAY, JUSTIN);
    const same = async (value, ctx) =>
      expect(await withEucharistOfDay(value, ctx)).toBe(value);
    await same(data, context({}, { office: 'evening_prayer' }));
    await same(data, context({ lectionary: 'daily-office-readings' }));
    await same(office(WEEKDAY), context(ON_1979));
    await same(office(ANDREW, WEEKDAY), context({}));
    await same(
      data,
      context({}, { get: vi.fn().mockRejectedValue(new Error('offline')) })
    );
    // Once the server has the feature.
    const third = { name: 'Third Reading', lines: [{ content: 'x' }] };
    await same({ ...data, modules: [...data.modules, third] }, context({}));
  });
});
