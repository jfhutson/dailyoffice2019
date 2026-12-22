import { describe, expect, it, vi } from 'vitest';
import { withFeastChoice } from '@/helpers/feastChoiceFallback';
import { withObservances } from '@/helpers/observanceFallback';

const feast = (name, rank, date_string = null) => ({
  name,
  rank: { name: rank },
  date_string,
});
const JOHN = 'John, Apostle and Evangelist';
const INNOCENTS = 'The Holy Innocents';
const BECKET = 'Thomas Becket';

// December 24 to 30, 2026, and some other days, as the live server sends them.
const DAYS = {
  '2026-12-24': [feast('Thursday', 'ADVENT_FERIA')],
  '2026-12-25': [feast('Christmas Day', 'PRINCIPAL_FEAST', 'December 25')],
  '2026-12-26': [feast('Stephen', 'HOLY_DAY', 'December 26')],
  '2026-12-27': [
    feast('The First Sunday of Christmas', 'SUNDAY'),
    feast(JOHN, 'ALTERNATE_SUNDAY', 'December 27'),
  ],
  '2026-12-28': [
    feast(JOHN, 'HOLY_DAY', 'December 27'),
    feast(INNOCENTS, 'ALTERNATE_SUNDAY', 'December 28'),
    feast('Monday', 'FERIA'),
  ],
  '2026-12-29': [
    feast(INNOCENTS, 'HOLY_DAY', 'December 28'),
    feast('Tuesday', 'FERIA'),
    feast(BECKET, 'COMMEMORATION_ANGLICAN', 'December 29'),
  ],
  '2026-12-30': [feast('Wednesday', 'FERIA')],
  '2026-5-31': [
    feast('Trinity Sunday (Proper 4)', 'PRINCIPAL_FEAST'),
    feast('The Visitation', 'ALTERNATE_SUNDAY', 'May 31'),
  ],
  '2026-6-1': [feast('The Visitation', 'HOLY_DAY', 'May 31')],
  '2027-3-28': [
    feast('Easter Day', 'PRINCIPAL_FEAST'),
    feast('A Commemoration', 'COMMEMORATION_ANGLICAN', 'March 28'),
  ],
  '2027-3-29': [feast('Monday of Easter Week', 'PRIVILEGED_OBSERVANCE')],
};
const calendar = (key) => ({
  commemorations: DAYS[key],
  evening_commemorations: DAYS[key],
});
const get = () =>
  vi.fn(async (url) => {
    const key = url.split('/').pop();
    if (!DAYS[key]) throw new Error(`no ${key}`);
    return { data: calendar(key) };
  });
const at = (key) => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d, 15, 30);
};
const observed = async (key) =>
  (
    await withObservances(calendar(key), { date: at(key), get: get() })
  ).day.commemorations.map((c) => [c.name, c.observance_note || '']);

describe('the test site imitating transfers and their notes', () => {
  it('notes a holy day on a Sunday, and where it is transferred from', async () => {
    expect((await observed('2026-12-27'))[1]).toEqual([
      JOHN,
      'may be observed on this Sunday or transferred to the nearest following weekday',
    ]);
    expect(await observed('2026-12-28')).toEqual([
      [JOHN, 'transferred from December 27th, the First Sunday of Christmas'],
      [INNOCENTS, ''],
      ['Monday', ''],
    ]);
    expect(await observed('2026-6-1')).toEqual([
      ['The Visitation', 'transferred from May 31st, Trinity Sunday'],
    ]);
  });

  it('moves a commemoration off a holy day to the next free weekday', async () => {
    expect((await observed('2026-12-29')).map(([name]) => name)).toEqual([
      INNOCENTS,
      'Tuesday',
    ]);
    expect(await observed('2026-12-30')).toEqual([
      ['Wednesday', ''],
      [BECKET, 'may be transferred from December 29th, the Holy Innocents'],
    ]);
  });

  it('offers no holy day in place of a Principal Feast', async () => {
    expect(await observed('2026-5-31')).toHaveLength(1);
  });

  it('leaves a commemoration that Easter Week would keep waiting', async () => {
    expect(await observed('2027-3-28')).toHaveLength(2);
  });

  it('leaves the calendar alone offline, and once the server has the notes', async () => {
    const day = calendar('2026-12-30');
    const offline = vi.fn().mockRejectedValue(new Error('offline'));
    const date = at('2026-12-30');
    expect((await withObservances(day, { date, get: offline })).day).toBe(day);
    const noted = {
      commemorations: [{ ...DAYS['2026-12-28'][0], observance_note: '' }],
    };
    const request = get();
    expect((await withObservances(noted, { date, get: request })).day).toBe(
      noted
    );
    expect(request).not.toHaveBeenCalled();
  });

  it("moves the commemoration's collect with it", async () => {
    const collect = (name) => [
      { content: 'Collect of the Day', line_type: 'heading' },
      { content: name, line_type: 'subheading' },
    ];
    const office = (key) => ({
      calendar_day: calendar(key),
      modules: [
        {
          name: 'Collect(s) of the Day',
          lines: DAYS[key].flatMap((c) => collect(c.name)),
        },
      ],
    });
    const load = async (key) => {
      const calendarGet = get();
      const result = await withFeastChoice(office(key), {
        date: at(key),
        settings: {},
        feast: 'primary',
        officeUrl: () => 'office',
        get: async (url) =>
          url === 'office' ? { data: office('2026-12-29') } : calendarGet(url),
      });
      return result.modules[0].lines
        .filter((l) => l.line_type === 'subheading')
        .map((l) => l.content);
    };
    expect(await load('2026-12-29')).toEqual([INNOCENTS, 'Tuesday']);
    expect(await load('2026-12-30')).toEqual(['Wednesday', BECKET]);
  });
});
