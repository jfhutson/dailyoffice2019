// TEST SITE ONLY (see additionalReadingsFallback.js). As
// office/test_additional_readings.py.
import { describe, expect, it } from 'vitest';
import portions from '../../../site/office/data/rule_of_benedict.json';
import comments from '../../../site/office/data/patristic_readings.json';
import {
  commentOnLesson,
  gospelSpans,
  rulePortions,
  withAdditionalReadings,
  withAdditionalReadingsSettings,
} from './additionalReadingsFallback';

const available = [
  { uuid: 'a', name: 'psalter', site: 1, setting_string_order: 0 },
  {
    uuid: 'b',
    name: 'reading_headings',
    site: 1,
    setting_type: 2,
    setting_string_order: 3,
  },
  { uuid: 'c', name: 'grace', site: 1, setting_string_order: 1 },
];
const office = (passage) => [
  { name: 'Psalms', lines: [{ line_type: 'subheading', content: 'Luke 6' }] },
  {
    name: 'Second Reading',
    lines: [
      { line_type: 'heading', content: 'The Second Lesson' },
      { line_type: 'subheading', content: passage },
    ],
  },
  { name: 'Dismissal', lines: [] },
];
const context = (settings, extra = {}) => ({
  office: 'morning_prayer',
  date: new Date(2026, 11, 22),
  settings,
  available: withAdditionalReadingsSettings(available),
  ...extra,
});
const names = (modules) => modules.map((m) => m.name);

describe('settings', () => {
  it('adds both below Reading Headings, off, and appended to share links', () => {
    const settings = withAdditionalReadingsSettings(available);
    expect(names(settings)).toEqual([
      'psalter',
      'reading_headings',
      'patristic_readings',
      'rule_of_benedict',
      'grace',
    ]);
    expect(settings[2]).toMatchObject({ site: 1, setting_string_order: 4 });
    expect(settings[3]).toMatchObject({ site: 1, setting_string_order: 5 });
    expect(settings[2].options[0].value).toBe('off');
    expect(settings[3].options[0].value).toBe('off');
  });

  it('links the sources, as the server does', () => {
    const [, , fathers, rule] = withAdditionalReadingsSettings(available);
    expect(
      fathers.description.match(/<a href="https:[^>]*>[^<]+<\/a>/g)
    ).toHaveLength(4);
    expect(
      rule.description.match(/<a href="https:[^>]*>[^<]+<\/a>/g)
    ).toHaveLength(1);
  });

  it("leaves the server's own settings alone", () => {
    const server = [
      ...available,
      { uuid: 'd', name: 'patristic_readings', site: 1 },
      { uuid: 'e', name: 'rule_of_benedict', site: 1 },
    ];
    expect(withAdditionalReadingsSettings(server)).toEqual(server);
  });
});

describe('comments', () => {
  it.each([
    [
      'John 20',
      [
        [
          [20, 1],
          [20, 999],
        ],
      ],
    ],
    [
      'Matthew 5-7',
      [
        [
          [5, 1],
          [7, 999],
        ],
      ],
    ],
    [
      'Luke 14:25-15:10',
      [
        [
          [14, 25],
          [15, 10],
        ],
      ],
    ],
    [
      'John 1:18',
      [
        [
          [1, 18],
          [1, 18],
        ],
      ],
    ],
    [
      'Luke 2:1-14(15-20)',
      [
        [
          [2, 1],
          [2, 14],
        ],
        [
          [2, 15],
          [2, 20],
        ],
      ],
    ],
    [
      'Mark 1:1-3, 9-11',
      [
        [
          [1, 1],
          [1, 3],
        ],
        [
          [1, 9],
          [1, 11],
        ],
      ],
    ],
  ])('reads %s', (passage, spans) => {
    expect(gospelSpans(passage).spans).toEqual(spans);
  });

  it('passes over other books', () => {
    for (const passage of ['1 John 4:7-21', 'I John 4', 'Acts 2', undefined]) {
      expect(commentOnLesson(comments, passage, 2026)).toBeNull();
    }
  });

  it('takes turns by year on a long lesson', () => {
    const years = Array.from({ length: 10 }, (_, i) => 2026 + i);
    const found = years.map((y) => commentOnLesson(comments, 'John 6', y).text);
    expect(new Set(found).size).toBeGreaterThan(1);
  });
});

describe('the Rule', () => {
  it.each([2026, 2028])('is read whole and in order in %i', (year) => {
    for (const [month, end] of [
      [0, new Date(year, 4, 2)],
      [4, new Date(year, 8, 1)],
      [8, new Date(year + 1, 0, 1)],
    ]) {
      const read = [];
      for (
        let date = new Date(year, month, month === 4 ? 2 : 1);
        date < end;
        date = new Date(year, date.getMonth(), date.getDate() + 1)
      ) {
        read.push(...rulePortions(portions, date));
      }
      expect(read).toEqual(portions);
    }
  });
});

describe('the office', () => {
  it('is unchanged unless a reading is chosen', async () => {
    expect(
      await withAdditionalReadings(office('Luke 6:12-16'), context({}))
    ).toBe(null);
  });

  it('has a comment after a Gospel lesson only', async () => {
    const settings = context({ patristic_readings: 'on' });
    const gospel = await withAdditionalReadings(
      office('Luke 6:12-16'),
      settings
    );
    expect(names(gospel)).toEqual([
      'Psalms',
      'Second Reading',
      'Reading from the Fathers',
      'Dismissal',
    ]);
    expect(gospel[2].lines.map((l) => l.content)).toEqual([
      'A Reading from St. John Chrysostom',
      'A reading from St. John Chrysostom.',
      expect.stringContaining('Rise then you also at night time.'),
      'On Luke 6:12-16, from the Catena Aurea',
    ]);
    expect(gospel[2].lines.at(-1).source_url).toBe(
      'https://isidore.co/aquinas/english/CALuke.htm#6'
    );
    const epistle = await withAdditionalReadings(office('Romans 8'), settings);
    expect(names(epistle)).toEqual(names(office('Romans 8')));
  });

  it('ends with the Rule only at the office chosen', async () => {
    const settings = { rule_of_benedict: 'compline' };
    const chosen = await withAdditionalReadings(
      office('Romans 8'),
      context(settings, { office: 'compline' })
    );
    expect(names(chosen).at(-1)).toBe('The Rule of St. Benedict');
    expect(chosen.at(-1).lines[1].content).toBe(
      'Chapter 65: On the Prior of the Monastery'
    );
    expect(chosen.at(-1).lines.at(-1)).toMatchObject({
      line_type: 'citation',
      source_url:
        'https://www.gutenberg.org/cache/epub/50040/pg50040-images.html#chapter-65',
    });
    expect(
      await withAdditionalReadings(office('Romans 8'), context(settings))
    ).toBeNull();
  });

  it('is left to the server once it has the settings, and to family prayer', async () => {
    const settings = {
      patristic_readings: 'on',
      rule_of_benedict: 'morning_prayer',
    };
    const server = [
      { uuid: 'd', name: 'patristic_readings' },
      { uuid: 'e', name: 'rule_of_benedict' },
    ];
    for (const extra of [{ available: server }, { office: null }]) {
      expect(
        await withAdditionalReadings(
          office('Luke 6:12-16'),
          context(settings, extra)
        )
      ).toBeNull();
    }
  });
});
