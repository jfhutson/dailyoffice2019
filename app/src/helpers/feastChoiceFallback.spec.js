import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { withFeastChoice } from '@/helpers/feastChoiceFallback';
import { feastsFromCalendar } from '@/helpers/lectionary1979Fallback';

const kept = vi.hoisted(() => ({ dates: [] }));
vi.mock('@/helpers/feastChoice', () => ({
  keptAlternates: async () => kept.dates,
}));

const JOHN = 'John, Apostle and Evangelist';
const INNOCENTS = 'The Holy Innocents';
const PRECEDENCE = { HOLY_DAY: 3, ALTERNATE_SUNDAY: 4, FERIA: 7 };
const feast = (name, rank, color, date_string = null) => ({
  name,
  rank: { name: rank, precedence: PRECEDENCE[rank] },
  colors: [color],
  date_string,
});
const collect = (name) => [
  { content: 'Collect of the Day', line_type: 'heading' },
  { content: name, line_type: 'subheading' },
  { content: `Prayer of ${name}`, line_type: 'leader' },
];
const lesson = (name, citation) => ({
  name,
  lines: [
    { content: name, line_type: 'heading' },
    { content: citation, line_type: 'subheading' },
  ],
});

const monday = () => [
  feast(JOHN, 'HOLY_DAY', 'white', 'December 28'),
  feast(INNOCENTS, 'ALTERNATE_SUNDAY', 'purple', 'December 28'),
  feast('Monday', 'FERIA', 'white'),
];
const weekday = [feast('A weekday', 'FERIA', 'white')];

function office(commemorations = monday()) {
  return {
    calendar_day: {
      commemorations,
      evening_commemorations: commemorations,
      primary_feast: JOHN,
      primary_color: 'white',
    },
    modules: [
      {
        name: 'Psalms',
        lines: [
          { content: 'The Psalms Appointed', line_type: 'heading' },
          { content: 'Sunday & Holy Day Psalms', line_type: 'subheading' },
          { content: 'Psalm 92', line_type: 'heading' },
          { content: '', line_type: 'spacer' },
          { content: 'Glory be to the Father', line_type: 'congregation' },
        ],
      },
      lesson('First Reading', 'Exodus 33:18-23'),
      lesson('Third Reading', 'John 21:9-25'),
      {
        name: 'Collect(s) of the Day',
        lines: [...collect(JOHN), ...collect(INNOCENTS)],
      },
    ],
  };
}

const reading = (number, citation) => ({
  full: { reading_number: number, citation },
});
const context = (more) => ({
  office: 'morning_prayer',
  date: new Date(2026, 11, 28),
  settings: {},
  apiUrl: '/',
  officeUrl: (_, changes) => `office/${changes?.lectionary || ''}`,
  get: vi.fn(async (url) => {
    if (url.includes('/calendar/'))
      return { data: { commemorations: weekday, season: {} } };
    return {
      data: {
        modules: [lesson('First Reading', 'Wisdom 9')],
        services: {
          [INNOCENTS]: {
            readings: [
              reading(1, 'Jeremiah 31:15-17'),
              reading(2, 'Psalms 124'),
              reading(4, 'Matthew 2:13-18'),
            ],
          },
        },
      },
    };
  }),
  ...more,
});
const contents = (data, name) =>
  data.modules.find((m) => m.name === name).lines.map((l) => l.content);

const names = (list) => list.map((c) => c.name);
const collects = (data) =>
  data.modules
    .find((m) => m.name === 'Collect(s) of the Day')
    .lines.filter((l) => l.line_type === 'subheading')
    .map((l) => l.content);

describe('the test site imitating the choice of feast', () => {
  beforeEach(() => {
    kept.dates = ['2026-12-28'];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url) => ({
        ok: true,
        json: async () =>
          url.includes('/bible/')
            ? { text: 'text', html: '<p>text</p>' }
            : {
                number: 124,
                latin_title: 'Nisi quia Dominus',
                verses: [{ number: 1, first_half: 'If', second_half: 'now' }],
              },
      }))
    );
  });
  afterEach(() => vi.unstubAllGlobals());

  it('leaves an office alone once the server sends the choices', async () => {
    const data = office();
    data.calendar_day.feast_choices = [];
    expect(await withFeastChoice(data, context())).toBe(data);
  });

  it('keeps the other feast, for the other lectionaries too', async () => {
    const data = office();
    const result = await withFeastChoice(data, context());
    expect(result.calendar_day.primary_feast).toBe(INNOCENTS);
    expect(result.calendar_day.primary_evening_feast).toBe(INNOCENTS);
    expect(result.calendar_day.primary_color).toBe('purple');
    expect(result.calendar_day.commemorations[0].rank.name).toBe('HOLY_DAY');
    expect(feastsFromCalendar(result.calendar_day)).toEqual({
      feast: 'Dec 28',
      eveningFeast: 'Dec 28',
    });
    expect(names(result.calendar_day.commemorations)).toEqual([
      INNOCENTS,
      'Monday',
    ]);
    expect(collects(result)).toEqual([INNOCENTS]);
    expect(result.feast_imitated).toBe(true);
    // The 2019 lessons go by the date, and the response isn't changed in place.
    expect(contents(result, 'First Reading')[1]).toBe('Exodus 33:18-23');
    expect(data).toEqual(office());
  });

  it("reads the other feast's Eucharist psalms and lessons", async () => {
    const result = await withFeastChoice(
      office(),
      context({ settings: { lectionary: 'mass-readings' } })
    );
    expect(contents(result, 'First Reading')[1]).toBe('Jeremiah 31:15-17');
    expect(contents(result, 'Third Reading')[1]).toBe('Matthew 2:13-18');
    const psalms = contents(result, 'Psalms');
    expect(psalms).toContain('Psalm 124');
    expect(psalms).not.toContain('Psalm 92');
    expect(psalms.at(-1)).toBe('Glory be to the Father');
  });

  it('reads the daily lessons on a day left without a feast', async () => {
    // Nothing is kept here once the feast is kept on the day before.
    kept.dates = ['2026-12-27'];
    const get = context().get;
    const result = await withFeastChoice(
      office([
        feast(INNOCENTS, 'HOLY_DAY', 'purple', 'December 27'),
        feast('Monday', 'FERIA', 'white'),
      ]),
      context({
        settings: { lectionary: 'mass-readings' },
        get: async (url) => {
          if (!url.endsWith('2026-12-27')) return get(url);
          return {
            data: {
              season: {},
              commemorations: [
                {
                  ...feast('Sunday', 'SUNDAY', 'white'),
                  rank: { name: 'SUNDAY', precedence: 2 },
                },
                feast(INNOCENTS, 'ALTERNATE_SUNDAY', 'purple', 'December 27'),
              ],
            },
          };
        },
      })
    );
    expect(result.calendar_day.primary_feast).toBe('Monday');
    expect(contents(result, 'First Reading')[1]).toBe('Wisdom 9');
    // A third lesson is only for a feast.
    expect(result.modules.map((m) => m.name)).not.toContain('Third Reading');
  });
});
