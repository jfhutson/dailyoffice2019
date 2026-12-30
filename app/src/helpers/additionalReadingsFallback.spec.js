// TEST SITE ONLY (see additionalReadingsFallback.js). As
// office/test_additional_readings.py.
import { describe, expect, it } from 'vitest';
import portions from '../../../site/office/data/rule_of_benedict.json';
import parallels from '../../../site/office/data/gospel_parallels.json';
import fathers from '../../../site/office/data/homilies_of_the_fathers.json';
import breviary from '../../../site/office/data/matins_homilies.json';
import sermons from '../../../site/office/data/matins_sermons.json';
import common from '../../../site/office/data/common_sermons.json';
import lives from '../../../site/office/data/saints_lives.json';
import {
  breviarySunday,
  christianYearDay,
  commonSermon,
  gospelSpans,
  homilyModule,
  homilyOnLesson,
  migratedReadingsSettings,
  readingFor,
  ruleModule,
  rulePortions,
  sermonModule,
  takeHymnsSwitch,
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
const homilies = { breviary, fathers, parallels };
const names = (modules) => modules.map((m) => m.name);

describe('settings', () => {
  it('adds them below Reading Headings, off, and appended to share links', () => {
    const settings = withAdditionalReadingsSettings(available);
    expect(names(settings)).toEqual([
      'psalter',
      'reading_headings',
      'additional_readings',
      'matins_sermons_office',
      'christian_year_office',
      'rule_of_benedict_office',
      'office_hymns',
      'saints_lives_office',
      'grace',
    ]);
    expect(settings.slice(2, 6).map((s) => s.setting_string_order)).toEqual([
      4, 5, 6, 7,
    ]);
    for (const { options } of settings.slice(3, 6)) {
      expect(options[0].value).toBe('morning_prayer');
    }
    const [, , added] = settings;
    expect(added).toMatchObject({ site: 1, setting_string_order: 4 });
    expect(added.options.slice(0, 5).map((o) => o.value)).toEqual([
      'off',
      'homilies',
      'sermons',
      'keble',
      'rule',
    ]);
    expect(new Set(added.options.map((o) => o.abbreviation)).size).toBe(64);
    expect(added.options[15].value).toBe('homilies-sermons-keble-rule');
    // Share links made before the lives were added keep their meaning.
    const letter = (value) =>
      added.options.find((o) => o.value === value).abbreviation;
    expect(letter('homilies-sermons-keble-rule')).toBe('P');
    expect(letter('hymns')).toBe('a');
    expect(letter('homilies-sermons-keble-rule-hymns')).toBe('p');
    expect(added.options[16].value).toBe('lives');
    expect(added.options[32].value).toBe('hymns');
    expect(added.options.at(-1).value).toBe(
      'homilies-sermons-keble-rule-lives-hymns'
    );
    expect(settings[6].options.map((o) => o.value)).toEqual(['sarum', 'ken']);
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
    ).toEqual({
      psalter: '60',
      additional_readings: 'rule',
      rule_of_benedict_office: 'compline',
    });
    expect(
      migratedReadingsSettings({
        patristic_readings: 'off',
        rule_of_benedict: 'off',
        additional_readings: 'keble',
      })
    ).toEqual({ additional_readings: 'keble' });
  });

  it('keeps the hymns of a reader who had them on, asking once', () => {
    window.localStorage.setItem('officeHymns', 'true');
    expect(takeHymnsSwitch()).toBe(true);
    expect(takeHymnsSwitch()).toBe(false);
    const now = (settings) =>
      migratedReadingsSettings(settings, true)?.additional_readings;
    expect(now({ psalter: '60' })).toBe('hymns');
    expect(now({ additional_readings: 'off' })).toBe('hymns');
    expect(now({ additional_readings: 'homilies-rule' })).toBe(
      'homilies-rule-hymns'
    );
    expect(now({ additional_readings: 'fathers-keble' })).toBe('keble-hymns');
    expect(now({ additional_readings: 'rule-hymns' })).toBeUndefined();
  });

  it.each([
    ['fathers', 'off'],
    ['fathers-homilies-keble', 'homilies-keble'],
    ['homilies', 'homilies'],
  ])('leaves out what %s no longer has', (additional_readings, now) => {
    expect(
      migratedReadingsSettings({
        additional_readings,
        matins_homilies_office: 'both',
      })
    ).toEqual({ additional_readings: now });
    expect(migratedReadingsSettings({ additional_readings: now })).toBeNull();
  });
});

describe('Gospel lessons', () => {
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
      'John 14:(1-7)8-17',
      [
        [
          [14, 1],
          [14, 7],
        ],
        [
          [14, 8],
          [14, 17],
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
      expect(homilyOnLesson(homilies, passage, 2026)).toBeNull();
    }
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
      source: 'the Breviary',
      url: 'https://archive.org/details/romanbreviaryref01cathuoft/page/n299',
    });
    expect(homilyOnLesson(homilies, 'Mark 8:22-26', 2026)).toBeNull();
  });

  // As HomilyTests in office/test_additional_readings.py.
  it.each([
    ['Matthew 3:13-17', 'Matthew 3:13-15', 'Homily 12 on Matthew'],
    ['Luke 22:1-6', 'Luke 22:3-6', 'Sermon 140 on Luke'],
    ['John 7:37-52', 'John 7:37-39', 'Tractate 32 on John'],
    [
      'Mark 1:9-11',
      'the parallel passage, Matthew 3:13-15',
      'Homily 12 on Matthew',
    ],
    ['Mark 2:1-12', 'the parallel passage, Matthew 9:1-8', 'the Breviary'],
  ])('for %s has the homily on %s', (passage, citation, source) => {
    expect(homilyOnLesson(homilies, passage, 2026)).toMatchObject({
      citation,
      source,
    });
  });

  it.each([
    [[2026, 12, 27], 'First Sunday after Christmas'],
    [[2023, 1, 1], 'First Sunday after Christmas'],
    [[2026, 11, 29], 'Advent Sunday'],
    [[2027, 1, 24], 'Septuagesima Sunday'],
    [[2027, 5, 30], 'First Sunday after Trinity'],
    [[2027, 11, 21], 'Sunday next before Advent'],
    [[2027, 6, 2], null],
  ])('names %s as %s', ([year, month, day], name) => {
    expect(christianYearDay(new Date(year, month - 1, day))).toBe(name);
  });

  it.each([
    [[2026, 12, 28], 'John, Apostle and Evangelist', 'St. John’s Day'],
    [
      [2026, 6, 24],
      'The Nativity of John the Baptist',
      'St. John Baptist’s Day',
    ],
    [[2026, 7, 22], 'Mary Magdalene', null],
  ])('on %s has the poem of %s', ([year, month, day], feast, name) => {
    expect(christianYearDay(new Date(year, month - 1, day), feast)).toBe(name);
  });
});

describe('sermons', () => {
  const occasion = ([year, month, day], feast, listed) =>
    readingFor(sermons, new Date(year, month - 1, day), feast, listed)
      ?.occasion;

  // As SermonTests in office/test_additional_readings.py.
  it.each([
    [[2026, 12, 27], 'John, Apostle and Evangelist', 'the Octave of St. John'],
    [
      [2026, 12, 27],
      'The First Sunday of Christmas',
      'a day in the Octave of Christmas',
    ],
    [
      [2026, 12, 30],
      'Wednesday after Christmas Day',
      'a day in the Octave of Christmas',
    ],
    [[2026, 10, 29], 'Thursday after the Twenty-Second Sunday', undefined],
    [
      [2028, 8, 6],
      'The Ninth Sunday after Pentecost (Proper 13)',
      'the Second Sunday of August',
    ],
    [
      [2026, 8, 1],
      'Eve of The Tenth Sunday after Pentecost (Proper 13)',
      'the First Sunday of August',
    ],
    [
      [2024, 1, 28],
      'The Fourth Sunday of Epiphany, or Septuagesima',
      'the Fourth Sunday after Epiphany',
    ],
    [
      [2026, 5, 15],
      'Friday after Ascension Day',
      'the Friday after Ascension Day',
    ],
    [[2026, 4, 5], 'Easter Day', undefined],
    [[2026, 1, 18], 'The Second Sunday of Epiphany', undefined],
  ])('on %s for %s', (date, feast, expected) => {
    expect(occasion(date, feast)).toBe(expected);
  });

  it('are for the season or a commemoration on a weekday only', () => {
    const agnes = ['Agnes, Martyr at Rome, 304'];
    const weekday = 'Wednesday after the Second Sunday of Epiphany';
    expect(occasion([2026, 1, 21], weekday, agnes)).toBe('St. Agnes’s Day');
    expect(occasion([2026, 1, 21], weekday)).toBeUndefined();
    expect(
      occasion([2029, 1, 21], 'The Second Sunday of Epiphany', agnes)
    ).toBeUndefined();
    expect(
      occasion([2026, 1, 8], 'Thursday after the Epiphany: the Manifestation')
    ).toBe('the third day of the Epiphany');
  });

  it.each([
    [[2026, 7, 26], null],
    [[2028, 7, 30], 'First Sunday of August'],
    [[2026, 9, 27], 'Fifth Sunday of September'],
    [[2026, 11, 8], 'Third Sunday of November'],
    [[2028, 11, 5], 'Second Sunday of November'],
    [[2026, 11, 22], 'Fifth Sunday of November'],
    [[2026, 11, 29], null],
  ])('count the Sunday %s by the month', ([year, month, day], name) => {
    expect(breviarySunday(new Date(year, month - 1, day))).toBe(name);
  });
});

// As CommonSermonTests in office/test_additional_readings.py.
describe('sermons for any saint of a class', () => {
  it.each([
    [[2026, 1, 30], 'Charles, King and Martyr, 1649', 'Martyrs'],
    [[2026, 4, 23], 'George, Martyr, c. 304', 'Martyrs in Eastertide'],
    [[2026, 3, 17], 'Patrick, Bishop and Apostle to the Irish, 461', 'Bishops'],
    [[2026, 11, 19], 'Hilda, Abbess of Whitby, 680', 'Virgins'],
  ])('on %s for %s', ([year, month, day], feast, name) => {
    const date = new Date(year, month - 1, day);
    const weekday = 'Monday after the First Sunday';
    for (const sermon of [
      commonSermon(common, date, feast),
      commonSermon(common, date, weekday, [weekday, feast]),
    ]) {
      expect(sermon.occasion).toBe(`the common of ${name}`);
      expect(sermon.paragraphs.join(' ')).not.toContain('N.');
    }
    expect(commonSermon(common, date, 'Easter Day', [feast])).toBeNull();
  });

  it('are read with a note, where there is none for the saint', async () => {
    const lines = async (primary_feast) =>
      (
        await withAdditionalReadings(
          office('Romans 8'),
          context(
            { additional_readings: 'sermons' },
            { calendarDay: { primary_feast } }
          )
        )
      )
        .find(({ name }) => name === 'Sermon for the Day')
        .lines.map((line) => line.content);
    expect((await lines('Patrick, Bishop and Apostle, 461'))[1]).toMatch(
      /^This sermon is the same for any bishop\.$/
    );
    expect((await lines('Laurence, Deacon and Martyr, 258')).at(-1)).toContain(
      'St. Laurence'
    );
  });
});

describe('lives of the saints', () => {
  // As SaintsLifeTests in office/test_additional_readings.py.
  it.each([
    [
      'Thursday after the Fourth Sunday of Epiphany, or Septuagesima',
      'Brigid, Abbess of Kildare, 523',
      'The Life of St. Brigid',
    ],
    [
      'Ember Day',
      'Ninian, Bishop in Galloway, c. 430',
      'The Life of St. Ninian',
    ],
    ['Thomas the Apostle', '', 'The Life of St. Thomas'],
    ['Christ the King', 'Cecilia, Martyr at Rome, c. 230', undefined],
  ])('on %s with %s', (feast, listed, title) => {
    expect(
      readingFor(lives, new Date(2026, 8, 16), feast, [listed])?.title
    ).toBe(title);
  });

  it('is read at the office chosen for it, for the feast shown there', async () => {
    const settings = {
      additional_readings: 'lives-hymns',
      saints_lives_office: 'evening_prayer',
    };
    const extra = {
      date: new Date(2026, 10, 29),
      calendarDay: { primary_evening_feast: 'Eve of Andrew the Apostle' },
    };
    const evening = await withAdditionalReadings(
      office('Romans 8'),
      context(settings, { ...extra, office: 'evening_prayer' })
    );
    expect(evening.at(-1).name).toBe('Life of the Saint');
    expect(evening.at(-1).lines[0].content).toBe('The Life of St. Andrew');
    expect(evening.at(-1).lines.at(-1).source_url).toContain('/page/n');
    expect(
      await withAdditionalReadings(office('Romans 8'), context(settings, extra))
    ).toBeNull();
  });
});

describe('the office', () => {
  it('has the sermon for the feast shown, with a note for an octave', async () => {
    const sermon = async (name) =>
      (
        await withAdditionalReadings(
          office('Romans 8'),
          context(
            { additional_readings: 'sermons', matins_sermons_office: name },
            {
              office: name,
              date: new Date(2027, 0, 8),
              calendarDay: {
                primary_feast: 'Friday after the Epiphany: the Manifestation',
                primary_evening_feast: 'Eve of The Epiphany',
              },
            }
          )
        )
      ).find((module) => module.name === 'Sermon for the Day').lines;
    const morning = await sermon('morning_prayer');
    expect(morning.slice(0, 3).map((l) => l.content)).toEqual([
      'A Sermon of St. Augustine',
      'This sermon is for the Octave of the Epiphany, the eight days for which the feast was kept.',
      'A sermon of St. Augustine.',
    ]);
    expect(morning.at(-1)).toMatchObject({
      content: 'For the third day of the Epiphany, from the Breviary',
      source_url: expect.stringContaining('/page/n'),
    });
    const evening = await sermon('evening_prayer');
    expect(evening[0].content).toBe('A Sermon of St. Leo the Great');
    expect(evening.some((l) => l.line_type === 'rubric')).toBe(false);
  });

  // As test_the_sermon_follows_the_lessons in office/test_additional_readings.py.
  it.each([
    ['morning_prayer', ['Second Canticle', 'Creed']],
    ['evening_prayer', ['Second Canticle', 'Third Reading', 'Creed']],
    ['midday_prayer', ['Scripture', 'Prayers']],
    ['compline', ['Scripture', 'Prayers', 'Nunc Dimittis']],
  ])('has the sermon after the lessons at %s', async (name, sections) => {
    const modules = await withAdditionalReadings(
      ['Psalms', ...sections, 'Dismissal'].map((section) => ({
        name: section,
        lines: [],
      })),
      context(
        {
          additional_readings: 'sermons-rule',
          matins_sermons_office: name,
          rule_of_benedict_office: name,
        },
        {
          office: name,
          calendarDay: {
            primary_feast: 'Thomas the Apostle',
            primary_evening_feast: 'Thomas the Apostle',
          },
        }
      )
    );
    const next = sections.includes('Creed') ? 'Creed' : 'Prayers';
    const at = sections.indexOf(next);
    expect(names(modules)).toEqual([
      'Psalms',
      ...sections.slice(0, at),
      'Sermon for the Day',
      ...sections.slice(at),
      'Dismissal',
      'The Rule of St. Benedict',
    ]);
  });

  it('is unchanged unless a reading is chosen', async () => {
    const off = context({ additional_readings: 'off' });
    expect(
      await withAdditionalReadings(office('Luke 6:12-16'), off)
    ).toBeNull();
    expect(
      await withAdditionalReadings(office('Luke 6:12-16'), context({}))
    ).toBeNull();
  });

  it('has a homily after a Gospel lesson only, at any office', async () => {
    for (const name of ['morning_prayer', 'evening_prayer']) {
      const settings = context(
        { additional_readings: 'homilies' },
        { office: name }
      );
      const gospel = await withAdditionalReadings(
        office('Luke 6:12-19'),
        settings
      );
      expect(names(gospel)).toEqual([
        'Psalms',
        'Second Reading',
        'Homily on the Gospel',
        'Dismissal',
      ]);
      const epistle = await withAdditionalReadings(
        office('Romans 8'),
        settings
      );
      expect(names(epistle)).toEqual(names(office('Romans 8')));
    }
  });

  it('has St. Augustine on John only where the Breviary has no homily', async () => {
    const credit = async (passage) => {
      const modules = await withAdditionalReadings(
        office(passage),
        context({ additional_readings: 'homilies' })
      );
      return modules
        .find(({ name }) => name === 'Homily on the Gospel')
        .lines.at(-1);
    };
    expect(await credit('John 7:37-52')).toMatchObject({
      content: 'On John 7:37-39, from Tractate 32 on John',
      source_url: 'https://www.ccel.org/ccel/schaff/npnf107.iii.xxxiii.html',
    });
    expect((await credit('John 14:(1-7)8-17')).content).toMatch(
      /from the Breviary$/
    );
  });

  it('has the poem for the feast the reader keeps', async () => {
    const poem = async (name) =>
      (
        await withAdditionalReadings(
          office('Romans 8'),
          context(
            { additional_readings: 'keble' },
            {
              date: new Date(2026, 11, 27),
              calendarDay: { commemorations: [{ name }] },
            }
          )
        )
      ).at(-1);
    const sunday = await poem('The First Sunday of Christmas');
    expect(sunday.lines[0].content).toBe(
      'Poem from the <em>Christian Year</em>'
    );
    expect(sunday.lines[1].content).toBe('First Sunday after Christmas');
    expect(sunday.lines.at(-1)).toMatchObject({
      content: 'John Keble, The Christian Year',
      source_url: expect.stringContaining('https://ccel.org/ccel/keble/year/'),
    });
    const john = await poem('John, Apostle and Evangelist');
    expect(john.lines[1].content).toBe('St. John’s Day');
  });

  it('ends with the Rule and the poem, each at the office chosen', async () => {
    const sunday = new Date(2026, 11, 20);
    const last = async (name, settings, date = sunday) =>
      (
        await withAdditionalReadings(
          office('Romans 8'),
          context(settings, { office: name, date })
        )
      )?.at(-1);
    const both = { additional_readings: 'keble-rule' };
    // Morning Prayer, until another is chosen.
    const rule = { additional_readings: 'rule' };
    expect((await last('morning_prayer', rule)).name).toBe(
      'The Rule of St. Benedict'
    );
    expect(
      (await last('morning_prayer', rule)).lines.at(-1).source_url
    ).toContain('#chapter-');
    const poem = await last('morning_prayer', both);
    expect(poem.name).toBe('Poem from the Christian Year');
    expect(poem.lines[1].content).toBe('Fourth Sunday in Advent');
    expect(poem.lines[3]).toMatchObject({
      extra_space_before: true,
      indented: false,
    });
    expect(await last('evening_prayer', both)).toBeUndefined();

    const moved = {
      ...both,
      christian_year_office: 'evening_prayer',
      rule_of_benedict_office: 'compline',
    };
    expect(await last('morning_prayer', moved)).toBeUndefined();
    expect((await last('evening_prayer', moved)).name).toBe(
      'Poem from the Christian Year'
    );
    expect((await last('compline', moved)).name).toBe(
      'The Rule of St. Benedict'
    );
    // No poem on a weekday.
    expect(
      await last('evening_prayer', moved, new Date(2026, 11, 22))
    ).toBeUndefined();
  });

  it('is left to the server once it has the setting, and to family prayer', async () => {
    const settings = { additional_readings: 'homilies-keble-rule' };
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

describe('the paragraphs of long readings', () => {
  it.each([
    ['homily', homilyModule({ ...fathers[0], citation: 'Matthew 3:1-2' })],
    ['sermon', sermonModule(sermons[0])],
    ['Rule', ruleModule(rulePortions(portions, new Date(2026, 1, 23)))],
  ])('have a space between them: %s', (_, { lines }) => {
    const spaces = lines
      .filter((line) => line.line_type === 'reader')
      .map((line) => line.extra_space_before);
    expect(spaces.length).toBeGreaterThan(1);
    expect(spaces).toEqual(spaces.map((space, index) => index > 0));
  });
});
