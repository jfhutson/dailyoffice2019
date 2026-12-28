// TEST SITE ONLY (see calendarCorrectionsFallback.js). As churchcal/test_book_corrections.py.
import { describe, expect, it } from 'vitest';
import { correctAnswer } from './calendarCorrectionsFallback';

const API = 'https://api.example.com/api/v1/';
const PRECEDENCE = { PRINCIPAL_FEAST: 1, SUNDAY: 2, ALTERNATE_SUNDAY: 4 };
const feast = (name, rank = 'COMMEMORATION_ANGLICAN', more = {}) => ({
  name,
  rank: {
    name: rank,
    precedence: PRECEDENCE[rank] || (rank === 'FERIA' ? 7 : 8),
  },
  collect: `Give thanks for ${name.split(',')[0]}.`,
  ...more,
});
const day = (...commemorations) => ({
  season: { name: 'Season After Pentecost', colors: ['green'] },
  commemorations,
  evening_commemorations: commemorations,
  major_or_minor_feast: null,
});
const names = ({ commemorations }) => commemorations.map((c) => c.name);
const line = (content, line_type = 'leader') => ({ content, line_type });
const collect = (title, text) => [
  line('Collect of the Day', 'heading'),
  line(title, 'subheading'),
  line(text),
  line('Amen.', 'congregation'),
];
const contents = (data, name) =>
  data.modules.find((m) => m.name === name).lines.map((l) => l.content);

const FRY = 'Elizabeth Fry, Renewer of Society, 1845';
const UNDERHILL = 'Evelyn Underhill, Teacher of the Faith, 1941';
const ALEXANDER =
  'Cecil Frances Alexander, Hymn-writer and Teacher of the Faith, 1895';
const HERMAN = 'Herman, Monk and Missionary to the Native Alaskans, 1837';
const OTHERS = {
  'calendar/2026-6-15': day(
    feast('Monday', 'FERIA'),
    feast(UNDERHILL, undefined, { ai_one_sentence: 'A mystic.' })
  ),
  'calendar/2026-8-9': day(
    feast('Sunday', 'SUNDAY'),
    feast(HERMAN, 'COMMEMORATION_ECUMENICAL', { date_string: 'August 9' })
  ),
  'calendar/2027-11-7': day(
    feast('Sunday', 'SUNDAY'),
    feast("All Saints' Sunday", 'ALTERNATE_SUNDAY')
  ),
};
const correct = (path, data, others = OTHERS) =>
  correctAnswer(API + path, data, async (url) => {
    const answer = others[url.replace(API, '')];
    if (!answer) throw new Error(`Not asked for: ${url}`);
    return answer;
  });

describe('the calendar', () => {
  it("has the book's commemorations and not the others", async () => {
    const live = day(feast('Monday', 'FERIA'), feast(FRY));
    const right = await correct('calendar/2026-10-12', live);
    expect(names(right)).toEqual(['Monday', ALEXANDER]);
    expect(right.commemorations[1]).toMatchObject({
      collect: 'Give thanks for Cecil Frances Alexander.',
      date_string: 'October 12',
      ai_one_sentence: null,
    });
    expect(right.major_or_minor_feast).toBe(ALEXANDER);
    expect(names(live)).toEqual(['Monday', FRY]); // as it is stored offline
  });

  it('has Herman on November 15', async () => {
    const live = day(feast('Sunday', 'SUNDAY'));
    const right = await correct('calendar/2026-11-15', live);
    expect(right.commemorations[1]).toMatchObject({
      name: HERMAN,
      date_string: 'November 15',
    });
  });

  it("offers Canada's All Saints' Sunday in the years it is meant for", async () => {
    const live = day(feast('Sunday', 'SUNDAY'), feast('A Saint'));
    const names2027 = names(await correct('calendar/2027-10-31', live));
    expect(names2027).toEqual([
      'Sunday',
      "All Saints' Sunday (Canada)",
      'A Saint',
    ]);
    // Remembrance Day observances fall on November 8 in 2026, the second Sunday.
    expect(names(await correct('calendar/2026-10-25', live))).toHaveLength(2);
  });

  it('corrects each day of a month, and the spelling of O Dayspring', async () => {
    const [first, second] = await correct('calendar/2026-12', [
      {
        ...day(feast('(O Oriens / O Daypsring)', 'SUNDAY')),
        date: '2026-12-20',
      },
      { ...day(feast('Monday', 'FERIA')), date: '2026-12-21' },
    ]);
    expect(names(first)).toEqual(['(O Oriens / O Dayspring)']);
    expect(names(second)).toEqual(['Monday']);
  });

  it('keeps Pentecost in the Easter season', async () => {
    const live = day(
      feast('The Day of Pentecost: Whitsunday', 'PRINCIPAL_FEAST')
    );
    const right = await correct('calendar/2026-5-24', live);
    expect(right.season.name).toBe('Eastertide');
  });

  it('leaves alone what the server already has right', async () => {
    const live = day(feast('Monday', 'FERIA'), feast(ALEXANDER));
    const right = await correct('calendar/2026-10-12', live, {});
    expect(names(right)).toEqual(['Monday', ALEXANDER]);
  });

  it('comes without the addition when the other day cannot be had', async () => {
    const live = day(feast('Monday', 'FERIA'), feast(FRY));
    expect(names(await correct('calendar/2026-10-12', live, {}))).toEqual([
      'Monday',
    ]);
  });
});

describe('the offices', () => {
  it('say the collect of the commemoration added', async () => {
    const office = (title) => ({
      calendar_day: day(feast('Monday', 'FERIA'), feast(title)),
      modules: [
        {
          name: 'Collect(s) of the Day',
          lines: [
            ...collect('Monday', 'O God.'),
            ...collect(title, `Give thanks for ${title.split(',')[0]}.`),
          ],
        },
      ],
    });
    const right = await correct(
      'office/evening_prayer/2026-10-12?a=1&alternates=2026-10-12',
      office(FRY),
      { ...OTHERS, 'office/evening_prayer/2026-6-15?a=1': office(UNDERHILL) }
    );
    expect(contents(right, 'Collect(s) of the Day')).toEqual([
      ...['Collect of the Day', 'Monday', 'O God.', 'Amen.'],
      ...['Collect of the Day', ALEXANDER],
      ...['Give thanks for Cecil Frances Alexander.', 'Amen.'],
    ]);
  });

  const EARTH = 'The earth is the Lord’s for he made it:';
  const office = (name) => ({
    calendar_day: day(feast(name, 'PRINCIPAL_FEAST')),
    modules: [
      {
        name: 'Opening Sentence',
        lines: [line('Grace to you.'), line('PHILIPPIANS 1:2', 'citation')],
      },
      {
        name: 'Invitatory',
        lines: [line(EARTH), line('O come, let us adore him.')],
      },
      { name: 'Dismissal', lines: [line('Let us bless the Lord.')] },
    ],
  });

  it("have Pentecost's own texts", async () => {
    const right = await correct(
      'office/morning_prayer/2026-5-24?language_style=contemporary',
      office('The Day of Pentecost: Whitsunday')
    );
    expect(contents(right, 'Opening Sentence')[1]).toBe('ACTS 1:8');
    expect(contents(right, 'Invitatory')).toEqual([
      'Alleluia. The Spirit of the Lord renews the face of the earth:',
      'O come, let us adore him. Alleluia.',
    ]);
    expect(contents(right, 'Dismissal')).toEqual([
      'Alleluia, alleluia. Let us bless the Lord.',
    ]);
  });

  it("have All Saints' antiphon, and nothing else changed", async () => {
    const live = office("All Saints' Day");
    const right = await correct('office/morning_prayer/2026-11-1', live);
    expect(contents(right, 'Invitatory')).toEqual([
      'The Lord is glorious in his saints:',
      'O come, let us adore him.',
    ]);
    expect(right.modules[0]).toEqual(live.modules[0]);
    expect(right.modules[2]).toEqual(live.modules[2]);
  });
});

describe('the readings', () => {
  it('are those of the commemoration added', async () => {
    const readings = (title) => ({
      calendarDate: day(feast('Monday', 'FERIA'), feast(title)),
      services: {
        [title]: {
          name: title,
          type: 'mass',
          rank: 'COMMEMORATION_ANGLICAN',
          collects: [`Give thanks for ${title.split(',')[0]}.`],
          traditional_collects: [],
          readings: [title],
        },
        Monday: { name: 'Monday', type: 'mass', rank: 'FERIA' },
      },
    });
    const right = await correct('readings/2026-10-12?t=esv', readings(FRY), {
      ...OTHERS,
      'readings/2026-6-15?t=esv': readings(UNDERHILL),
    });
    expect(Object.keys(right.services)).toEqual([ALEXANDER, 'Monday']);
    expect(right.services[ALEXANDER]).toMatchObject({
      collects: ['Give thanks for Cecil Frances Alexander.'],
      readings: [UNDERHILL],
    });
  });
});

it('other addresses are not touched', async () => {
  const data = { commemorations: [] };
  expect(await correct('commemorations/abc', data)).toBe(data);
});
