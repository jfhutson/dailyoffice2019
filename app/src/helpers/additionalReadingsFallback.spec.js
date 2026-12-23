// TEST SITE ONLY (see additionalReadingsFallback.js). As
// office/test_additional_readings.py.
import { describe, expect, it } from 'vitest';
import portions from '../../../site/office/data/rule_of_benedict.json';
import comments from '../../../site/office/data/patristic_readings.json';
import homilies from '../../../site/office/data/matins_homilies.json';
import {
  christianYearDay,
  commentOnLesson,
  gospelSpans,
  homilyOnLesson,
  migratedReadingsSettings,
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
  it('adds one below Reading Headings, off, and appended to share links', () => {
    const settings = withAdditionalReadingsSettings(available);
    expect(names(settings)).toEqual([
      'psalter',
      'reading_headings',
      'additional_readings',
      'grace',
    ]);
    const [, , added] = settings;
    expect(added).toMatchObject({ site: 1, setting_string_order: 4 });
    expect(added.options.slice(0, 5).map((o) => o.value)).toEqual([
      'off',
      'fathers',
      'homilies',
      'keble',
      'rule',
    ]);
    expect(new Set(added.options.map((o) => o.abbreviation)).size).toBe(16);
    expect(added.options.at(-1).value).toBe('fathers-homilies-keble-rule');
  });

  it("leaves the server's own setting alone", () => {
    const server = [
      ...available,
      { uuid: 'd', name: 'additional_readings', site: 1 },
    ];
    expect(withAdditionalReadingsSettings(server)).toEqual(server);
  });

  it('keeps what was chosen when there were two settings', () => {
    expect(migratedReadingsSettings({ psalter: '60' })).toBeNull();
    expect(
      migratedReadingsSettings({
        psalter: '60',
        patristic_readings: 'on',
        rule_of_benedict: 'compline',
        additional_readings: 'off',
      })
    ).toEqual({ psalter: '60', additional_readings: 'fathers-rule' });
    expect(
      migratedReadingsSettings({
        patristic_readings: 'off',
        rule_of_benedict: 'off',
        additional_readings: 'keble',
      })
    ).toEqual({ additional_readings: 'keble' });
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

describe('homilies and poems', () => {
  it('finds the homily that starts in the lesson', () => {
    expect(homilyOnLesson(homilies, 'Luke 21:20-28', 2026)).toMatchObject({
      citation: 'Luke 21:25-33',
      father: 'St. Gregory the Great',
      source_url:
        'https://archive.org/details/romanbreviaryref01cathuoft/page/n299',
    });
    expect(homilyOnLesson(homilies, 'Luke 21:26-38', 2026)).toBeNull();
  });

  it.each([
    [[2026, 11, 29], 'Advent Sunday'],
    [[2027, 1, 24], 'Septuagesima Sunday'],
    [[2027, 5, 30], 'First Sunday after Trinity'],
    [[2027, 11, 21], 'Sunday next before Advent'],
    [[2027, 6, 2], null],
  ])('names %s as %s', ([year, month, day], name) => {
    expect(christianYearDay(new Date(year, month - 1, day))).toBe(name);
  });
});

describe('the office', () => {
  it('is unchanged unless a reading is chosen', async () => {
    const off = context({ additional_readings: 'off' });
    expect(
      await withAdditionalReadings(office('Luke 6:12-16'), off)
    ).toBeNull();
    expect(
      await withAdditionalReadings(office('Luke 6:12-16'), context({}))
    ).toBeNull();
  });

  it('has a comment and a homily after a Gospel lesson only', async () => {
    const settings = context({ additional_readings: 'fathers-homilies' });
    const gospel = await withAdditionalReadings(
      office('Luke 6:12-19'),
      settings
    );
    expect(names(gospel)).toEqual([
      'Psalms',
      'Second Reading',
      'Reading from the Fathers',
      'Homily on the Gospel',
      'Dismissal',
    ]);
    expect(gospel[2].lines.at(-1)).toMatchObject({
      content: 'On Luke 6:12-16, from the Catena Aurea',
      source_url: 'https://isidore.co/aquinas/english/CALuke.htm#6',
    });
    const epistle = await withAdditionalReadings(office('Romans 8'), settings);
    expect(names(epistle)).toEqual(names(office('Romans 8')));
  });

  it('ends the morning with the Rule and the evening with the poem', async () => {
    const settings = { additional_readings: 'keble-rule' };
    const sunday = new Date(2026, 11, 20);
    const last = async (name, date = sunday) =>
      (
        await withAdditionalReadings(
          office('Romans 8'),
          context(settings, { office: name, date })
        )
      )?.at(-1);
    const rule = await last('morning_prayer');
    expect(rule.name).toBe('The Rule of St. Benedict');
    expect(rule.lines.at(-1).source_url).toContain('#chapter-');
    const poem = await last('evening_prayer');
    expect(poem.lines[1].content).toBe('Fourth Sunday in Advent');
    expect(poem.lines[3]).toMatchObject({
      extra_space_before: true,
      indented: false,
    });
    expect(
      await last('evening_prayer', new Date(2026, 11, 22))
    ).toBeUndefined();
    expect(await last('compline')).toBeUndefined();
  });

  it('is left to the server once it has the setting, and to family prayer', async () => {
    const settings = { additional_readings: 'fathers-homilies-keble-rule' };
    const server = [{ uuid: 'd', name: 'additional_readings' }];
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
