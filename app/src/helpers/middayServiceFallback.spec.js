// TEST SITE ONLY (see middayServiceFallback.js). As MiddayTests in office/test_readings_lectionary.py.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { withMiddayService } from './middayServiceFallback';

const data = () => ({
  calendarDate: { commemorations: [{ name: 'Monday', rank: {} }] },
  services: { 'Morning Prayer': { name: 'Morning Prayer' } },
});

async function midday(date, lectionary, choice, more = {}) {
  const { psalms = 'contemporary', ...settings } = more;
  const page = await withMiddayService(data(), {
    date,
    settings: {
      alternative_lectionaries: 'on',
      morning_evening_prayer_lectionary: lectionary,
      midday_prayer_lectionary: choice,
      ...settings,
    },
    translation: 'esv',
    psalms,
    style: 'whole_verse',
    apiUrl: 'https://api.test/',
  });
  return page.services['Midday Prayer'];
}

const full = (service) => service.readings.map((reading) => reading.full);
const citations = (service) => full(service).map(({ citation }) => citation);

beforeEach(() => {
  window.fetch = vi.fn(async (url) => ({
    ok: true,
    json: async () =>
      url.includes('/psalms/')
        ? {
            verses: [
              {
                number: 105,
                first_half: 'a lantern',
                second_half: 'and a light',
              },
            ],
          }
        : { text: 'text', html: '<p>The text.</p>' },
  }));
});

describe('Midday Prayer on the Readings page, stand-in', () => {
  const tuesday = new Date(2026, 11, 22);

  it('is there only with a Midday lectionary, beside its own', async () => {
    expect(await midday(tuesday, '2019', '2019')).toBeUndefined();
    expect(await midday(tuesday, '1979-2', 'aelfric-supplement')).toBe(
      undefined
    );
    expect(
      await midday(tuesday, '2019', 'aelfric-week', {
        alternative_lectionaries: 'off',
      })
    ).toBeUndefined();
  });

  it('leaves the service that the server sends', async () => {
    const sent = data();
    sent.services['Midday Prayer'] = { name: 'Midday Prayer' };
    const settings = {
      alternative_lectionaries: 'on',
      midday_prayer_lectionary: 'aelfric-week',
    };
    expect(await withMiddayService(sent, { date: tuesday, settings })).toBe(
      sent
    );
  });

  it('has a supplementary reading', async () => {
    const service = await midday(tuesday, '2019', 'aelfric-supplement');
    expect(service.lectionary).toBe(
      'Saint Aelfric Customary, Supplemental Lectionary'
    );
    expect(citations(service)).toEqual([
      'Psalms 119:105-112, 121, 124, 126',
      'Sirach 41',
    ]);
    expect(full(service)[1]).toMatchObject({
      name: 'The Reading',
      testament: 'DC',
    });
    expect(full(service)[1].text).toContain('The text.');
  });

  it('has a printed passage in the book’s wording', async () => {
    const monday = new Date(2026, 11, 21);
    const lesson = full(await midday(monday, '2019', 'aelfric-week'))[1];
    expect(lesson).toMatchObject({
      citation: '2 Corinthians 5:17-18',
      version: 'BCP 2019',
    });
    expect(lesson.text).toContain('he is a new creation');
    const traditional = await midday(monday, '2019', 'aelfric-week', {
      psalms: 'traditional',
    });
    expect(full(traditional)[1].text).toContain('he is a new creature');
  });

  it('has the lessons made up from a holy day', async () => {
    const service = await midday(
      new Date(2026, 11, 6),
      '1979-2',
      '1979-supplement'
    );
    expect(service.lectionary).toBe('1979 Daily Office Lectionary');
    const lessons = full(service).slice(1);
    expect(lessons.map(({ name }) => name)).toEqual([
      'The First Lesson',
      'The Second Lesson',
      'The Third Lesson',
    ]);
    // Those of two days: Thanksgiving Day's and Saint Andrew's.
    const sources = lessons.map(({ source }) => source);
    expect(sources[0]).toContain('Made up from Thursday, November 26');
    expect(sources[2]).toContain('Made up from Monday, November 30');
  });

  it('has the Midday psalms chosen', async () => {
    const service = await midday(tuesday, '2019', 'aelfric-week', {
      midday_prayer_psalms: 'aelfric',
    });
    expect(full(service)[0].source).toBe('Saint Aelfric Customary');
    expect(full(service)[0].citation).not.toContain('119:105');
  });
});
