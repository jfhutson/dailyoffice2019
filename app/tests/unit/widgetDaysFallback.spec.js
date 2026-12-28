import { describe, expect, it, vi } from 'vitest';
import { widgetDays } from '@/helpers/widgetDaysFallback';

let kept = [];
vi.mock('@/helpers/feastChoice', () => ({
  keptAlternates: vi.fn(async () => kept),
}));

const PRECEDENCE = { PRINCIPAL_FEAST: 1, SUNDAY: 2, HOLY_DAY: 3 };
const feast = (name, rank, date_string = null) => ({
  name,
  rank: { name: rank, precedence: PRECEDENCE[rank] || 7 },
  colors: ['white'],
  collect: 'long',
  date_string,
});
// As the live server has them: John moved to Monday, the Innocents to Tuesday.
const LIVE = {
  '2026-12-25': [feast('Christmas Day', 'PRINCIPAL_FEAST', 'December 25')],
  '2026-12-26': [feast('Stephen', 'HOLY_DAY', 'December 26')],
  '2026-12-27': [
    feast('The First Sunday of Christmas', 'SUNDAY'),
    feast('John', 'ALTERNATE_SUNDAY', 'December 27'),
  ],
  '2026-12-28': [
    feast('John', 'HOLY_DAY', 'December 27'),
    feast('The Holy Innocents', 'ALTERNATE_SUNDAY', 'December 28'),
  ],
  '2026-12-29': [feast('The Holy Innocents', 'HOLY_DAY', 'December 28')],
};
const day = (y, m, d) => {
  const at = new Date(Date.UTC(y, m - 1, d));
  const date = at.toISOString().slice(0, 10);
  const commemorations = [...(LIVE[date] || []), feast('Weekday', 'FERIA')];
  return {
    date,
    season: { name: 'Christmastide' },
    commemorations,
    evening_commemorations: commemorations,
  };
};
const get = async (url) => {
  const [y, m, d] = url.split('?')[0].split('/').pop().split('-').map(Number);
  if (d) return { data: day(y, m, d) };
  const length = new Date(y, m, 0).getDate();
  return { data: Array.from({ length }, (_, i) => day(y, m, i + 1)) };
};
const today = new Date(2026, 11, 28, 14);

describe('the days given to the Android widget', () => {
  it('names the feast kept by default, or the one chosen', async () => {
    kept = [];
    const days = await widgetDays(today, get);
    expect(Object.keys(days)).toHaveLength(62);
    expect(days['2026-12-27'].primary_feast).toBe('John');
    expect(days['2026-12-28'].primary_feast).toBe('The Holy Innocents');
    const [innocents, weekday] = days['2026-12-28'].commemorations.filter(
      ({ name }) => name !== 'John'
    );
    expect(innocents).not.toHaveProperty('collect');
    expect(innocents.images).toEqual([
      {
        url: expect.stringMatching(/^https:/),
        artist: expect.any(String),
        license: expect.any(String),
      },
    ]);
    expect(weekday.images).toEqual([]);

    kept = ['2026-12-28'];
    const chosen = await widgetDays(today, get);
    expect(chosen['2026-12-28'].primary_feast).toBe('John');
    expect(chosen['2026-12-29'].primary_feast).toBe('The Holy Innocents');
  });

  it('gives none once the server knows the choices', async () => {
    const knows = async (url) => ({
      data: (await get(url)).data.map((d) => ({ ...d, feast_choices: [] })),
    });
    expect(await widgetDays(today, knows)).toEqual({});
  });
});
