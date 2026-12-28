import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  athanasianCreed,
  calendarDate,
  keepsEve,
  martyrsCanticle,
  martyrsFeast,
  plainText,
  serverHasCustomary,
  trimmed,
  withAelfricCustomary,
  withCustomarySettings,
  withMoreCustomarySettings,
  migratedCustomarySettings,
} from './aelfricCustomaryFallback';

const option = (value, abbreviation) => ({ value, abbreviation });
const available = [
  {
    uuid: 'a',
    name: 'canticle_rotation',
    setting_string_order: 7,
    options: [option('default', 'A'), option('2011', 'B'), option('1979', 'C')],
  },
  {
    uuid: 'b',
    name: 'collects',
    order: 9,
    site: 1,
    setting_type: 2,
    setting_string_order: 17,
    options: [option('rotating', 'A'), option('fixed', 'B')],
  },
  {
    uuid: 'c',
    name: 'great_litany_ending',
    setting_string_order: 29,
    options: [option('supplication', 'S'), option('litany', 'L')],
  },
];

const l = (content, line_type = 'congregation', extra = {}) => ({
  content,
  line_type,
  ...extra,
});
const contents = (lines) => lines.map((x) => x.content);
const commemoration = (name, rank = 'FERIA', precedence = 7) => ({
  name,
  rank: { name: rank, precedence },
});
const calendarDay = (date, season, primary = commemoration('A weekday')) => ({
  date,
  season: { name: season },
  commemorations: [primary],
  evening_commemorations: [primary],
});
const GLORIA = [
  l('', 'spacer'),
  l('Glory be to the Father, and to the Son, and to the Holy Spirit; *'),
  l(
    'as it was in the beginning, is now, and ever shall be, world without end. Amen.'
  ),
];

afterEach(() => {
  vi.unstubAllGlobals();
});

function stubFetch(routes) {
  const fetch = vi.fn(async (url) => {
    const route = routes.find(([pattern]) => pattern.test(url));
    if (!route) return { ok: false, status: 404, json: async () => ({}) };
    return { ok: true, json: async () => route[1](url) };
  });
  vi.stubGlobal('fetch', fetch);
  return fetch;
}

const context = (office, day, settings) => ({
  office,
  date: new Date(
    ...day.date.split('-').map((n, i) => Number(n) - (i === 1 ? 1 : 0))
  ),
  settings,
  available,
  calendarDay: day,
  apiUrl: 'https://api.example/',
});

// Every part but the Occasional Prayers.
const CUSTOMARY = Object.fromEntries(
  [
    'office_opening_sentence',
    'morning_prayer_creed',
    'prayer_for_mission',
    'midday_collect',
    'compline_psalms',
    'compline_reading',
    'compline_prayers',
  ].map((name) => [name, 'aelfric'])
);

describe('Saint Aelfric Customary stand-in: settings', () => {
  it('adds a setting for each part, off first, appended to share links', () => {
    const early = withCustomarySettings(available);
    const settings = withMoreCustomarySettings(early);
    const added = settings.filter((s) => s.uuid?.startsWith('test-site-'));
    const order = (name) =>
      settings.find((s) => s.name === name).setting_string_order;
    expect(added.map((s) => s.name).sort()).toEqual(
      [...Object.keys(CUSTOMARY), 'occasional_prayers'].sort()
    );
    // Where the two settings before them stood.
    expect([
      order('office_opening_sentence'),
      order('occasional_prayers'),
    ]).toEqual([30, 31]);
    expect(added.map((s) => s.setting_string_order).sort()).toEqual([
      30, 31, 32, 33, 34, 35, 36, 37,
    ]);
    for (const { options } of added) {
      expect(options.map((o) => o.abbreviation)).toEqual(['A', 'B']);
      expect(options[1].value).toBe('aelfric');
      expect(options[1].description).toMatch(
        /^From the <a href="https:\/\/saint-aelfric-customary\.org\/[a-z-]+\/"/
      );
    }
    expect(withMoreCustomarySettings(settings)).toHaveLength(settings.length);
  });

  it('adds the Customary as the last choice, with a letter not yet used', () => {
    const settings = withCustomarySettings(available);
    const last = (name) => settings.find((s) => s.name === name).options.at(-1);
    expect([
      last('canticle_rotation').value,
      last('canticle_rotation').abbreviation,
    ]).toEqual(['aelfric', 'D']);
    expect(last('great_litany_ending').abbreviation).toBe('A');
    expect(withCustomarySettings(settings)).toEqual(settings);
  });

  it('steps aside once the server has the settings', () => {
    const live = [
      ...available,
      { uuid: 'real', name: 'office_opening_sentence', options: [] },
    ];
    expect(serverHasCustomary(live)).toBe(true);
    expect(withCustomarySettings(live)).toBe(live);
    expect(withMoreCustomarySettings(live)).toBe(live);
  });

  it('keeps what the one switch held, for those who had it on', () => {
    const old = (customary, occasional) =>
      migratedCustomarySettings({
        psalter: '30',
        occasional_prayers: 'off',
        saint_aelfric_customary: customary,
        aelfric_occasional_prayers: occasional,
      });
    const off = { psalter: '30', occasional_prayers: 'off' };
    expect(old('on', 'off')).toEqual({ ...off, ...CUSTOMARY });
    expect(old('on', 'on').occasional_prayers).toBe('aelfric');
    // The second waited for the first.
    expect(old('off', 'on')).toEqual(off);
    expect(migratedCustomarySettings(off)).toBeNull();
  });
});

describe('Saint Aelfric Customary stand-in: the calendar', () => {
  it('takes the next day’s season on the eve of its feast', () => {
    const day = {
      ...calendarDay('2027-12-24', 'Advent'),
      evening_commemorations: [
        commemoration(
          'Eve of The Nativity of Our Lord Jesus Christ',
          'PRINCIPAL_FEAST',
          1
        ),
      ],
    };
    expect(keepsEve(day)).toBe(true);
    const cal = calendarDate(day, 'Christmastide');
    expect([cal.season, cal.eveningSeason, cal.weekday]).toEqual([
      'Advent',
      'Christmastide',
      4,
    ]);
    expect(keepsEve(calendarDay('2027-12-22', 'Advent'))).toBe(false);
  });
});

describe('Saint Aelfric Customary stand-in: text', () => {
  it('reads a passage as one plain paragraph', () => {
    const html =
      '<h3>Heading</h3><p><span class="chapternum">30 </span>For thus said the Lord God,<sup class="versenum">15</sup> “In returning and rest you shall be saved;</p><p class="line">in quietness and in trust shall be your strength.” But you were unwilling,</p>';
    const text = plainText(html);
    expect(text).toBe(
      'For thus said the Lord God, “In returning and rest you shall be saved; in quietness and in trust shall be your strength.” But you were unwilling.'
    );
    expect(trimmed('Isaiah 30:15', text)).toBe(
      'For thus said the Lord God, “In returning and rest you shall be saved; in quietness and in trust shall be your strength.”'
    );
    expect(plainText('-')).toBe('');
  });
});

describe('Saint Aelfric Customary stand-in: the offices', () => {
  it('does nothing unless something of the Customary is chosen', async () => {
    const day = calendarDay('2027-09-06', 'Season After Pentecost');
    const modules = [{ name: 'Psalms', lines: [] }];
    expect(
      await withAelfricCustomary(modules, context('morning_prayer', day, {}))
    ).toBeNull();
    expect(
      await withAelfricCustomary(
        modules,
        context('morning_prayer', day, { occasional_prayers: 'off' })
      )
    ).toBeNull();
    const live = {
      ...context('morning_prayer', day, CUSTOMARY),
    };
    live.available = [{ uuid: 'real', name: 'office_opening_sentence' }];
    expect(await withAelfricCustomary(modules, live)).toBeNull();
  });

  it('Morning Prayer: sentence, Prayer for Mission, and Occasional Prayers only when chosen', async () => {
    // Monday, December 7, 2026: Week II of the cycle that began on Advent Sunday.
    const day = calendarDay('2026-12-07', 'Advent');
    stubFetch([
      [
        /api\/v1\/collects$/,
        () => [
          {
            title: 'A Prayer for Mission',
            order: 9,
            text: '<p>Second. <strong>Amen.</strong></p>',
            tags: [{ key: 'morning_prayer' }],
          },
          {
            title: 'A Prayer for Mission',
            order: 8,
            text: '<p>First. <strong>Amen.</strong></p>',
            tags: [{ key: 'morning_prayer' }],
          },
          {
            title: 'A Prayer for Mission',
            order: 24,
            text: '<p>Evening. Amen.</p>',
            tags: [{ key: 'evening_prayer' }],
          },
          ...[6, 7, 8, 9, 10, 11].map((number) => ({
            title: `Prayer ${number}`,
            number,
            text: `<p>Text ${number}. Amen.</p>`,
          })),
        ],
      ],
    ]);
    const modules = [
      {
        name: 'Opening Sentence',
        lines: [
          l('Opening Sentence', 'heading'),
          l('Old', 'leader'),
          l('OLD 1:1', 'citation'),
        ],
      },
      {
        name: 'Psalms',
        lines: [
          l('Psalm 1', 'heading'),
          l('verse'),
          l('Psalm 2', 'heading'),
          l('verse'),
          ...GLORIA,
        ],
      },
      {
        name: 'Additional Collects',
        lines: [
          l('A Collect for the Renewal of Life', 'heading'),
          l('Monday', 'subheading'),
          l('Weekly', 'leader'),
          l('Amen.'),
          l('A Prayer for Mission', 'heading'),
          l('Server’s pick', 'leader'),
          l('Amen.'),
        ],
      },
    ];
    const run = async (settings) =>
      Object.fromEntries(
        (
          await withAelfricCustomary(
            modules,
            context('morning_prayer', day, {
              ...CUSTOMARY,
              collects: 'rotating',
              ...settings,
            })
          )
        ).map((m) => [m.name, contents(m.lines)])
      );
    const by = await run({});
    // A weekday in Advent: the weekday sentence.
    expect(by['Opening Sentence']).toEqual([
      'Opening Sentence',
      'Grace to you and peace from God our Father and the Lord Jesus Christ.',
      'PHILIPPIANS 1:2',
    ]);
    // The Gloria Patri is a setting of its own.
    expect(by.Psalms.filter((c) => c.startsWith('Glory be')).length).toBe(1);
    const collects = [
      'A Collect for the Renewal of Life',
      'Monday',
      'Weekly',
      'Amen.',
      'A Prayer for Mission',
      'First.',
      'Amen.',
    ];
    expect(by['Additional Collects']).toEqual(collects);
    const off = await run({ occasional_prayers: 'off' });
    expect(off['Additional Collects']).toEqual(collects);
    const on = await run({ occasional_prayers: 'aelfric' });
    expect(on['Additional Collects']).toEqual([
      ...collects,
      ...[6, 7, 8, 9, 10].flatMap((n) => [
        `Prayer ${n}`,
        `Text ${n}.`,
        'Amen.',
      ]),
    ]);
  });

  it('the Venite: to verse 7 on most days, whole on Fridays, with its own antiphon on Sundays and the usual one on other days', async () => {
    const venite = [
      l('Venite', 'heading'),
      l('O Come', 'subheading'),
      l('Officiant and People, all standing', 'rubric'),
      l('Server antiphon', 'leader'),
      l('O come, let us adore him.'),
      l('', 'spacer'),
      l('O come, let us sing unto the Lord; *'),
      l('The following verses may be omitted.', 'rubric      '),
      l('Today, if you will hear his voice'),
      l('Psalm 95:1-7, 8-11', 'citation'),
      l('Server antiphon', 'leader'),
      l('O come, let us adore him.'),
    ];
    const usual = ['Server antiphon', 'O come, let us adore him.'];
    const settings = { morning_prayer_invitatory: 'aelfric' };
    const run = async (day) =>
      contents(
        (
          await withAelfricCustomary(
            [{ name: 'Invitatory', lines: venite }],
            context('morning_prayer', day, settings)
          )
        )[0].lines
      );
    expect(
      await run(calendarDay('2027-09-09', 'Season After Pentecost'))
    ).toEqual([
      'Venite',
      'O Come',
      'Officiant and People, all standing',
      ...usual,
      '',
      'O come, let us sing unto the Lord; *',
      'Psalm 95:1-7',
      ...usual,
    ]);
    expect(
      await run(calendarDay('2027-09-10', 'Season After Pentecost'))
    ).toEqual([
      'Venite',
      'O Come',
      'Officiant and People, all standing',
      ...usual,
      '',
      'O come, let us sing unto the Lord; *',
      'Today, if you will hear his voice',
      ...usual,
    ]);
    const sunday = await run(
      calendarDay(
        '2027-09-05',
        'Season After Pentecost',
        commemoration('Sunday', 'SUNDAY', 5)
      )
    );
    expect(sunday[3]).toBe('Worship the Lord in the beauty of holiness:');
    expect(sunday.at(-2)).toBe('Worship the Lord in the beauty of holiness:');
  });

  it('the canticles: REC 2011, the Te Deum on Maundy Thursday', async () => {
    const day = calendarDay(
      '2027-03-25',
      'Holy Week',
      commemoration('Maundy Thursday', 'PRIVILEGED_OBSERVANCE', 1)
    );
    const fetch = stubFetch([
      [
        /api\/v1\/office\/morning_prayer\/.*canticle_rotation=2011/,
        () => ({
          modules: [
            {
              name: 'First Canticle',
              lines: [
                l('', 'leader'),
                l('KYRIE PANTOKRATOR', 'heading'),
                l('A Song of Penitence', 'subheading'),
                l(
                  'The following Canticle is sung or said, all standing',
                  'rubric'
                ),
                l('O Lord and Ruler'),
              ],
            },
            { name: 'Second Canticle', lines: [l('BENEDICTUS', 'heading')] },
          ],
        }),
      ],
      [
        /api\/v1\/canticles$/,
        () => ({
          canticles: [
            {
              slug: 'te-deum',
              texts: { contemporary: [l('We praise you, O God; *')] },
            },
          ],
        }),
      ],
    ]);
    const modules = [
      {
        name: 'First Canticle',
        lines: [l('BENEDICTUS ES, DOMINE', 'heading')],
      },
      { name: 'Second Canticle', lines: [l('BENEDICTUS', 'heading')] },
    ];
    const out = await withAelfricCustomary(
      modules,
      context('morning_prayer', day, { canticle_rotation: 'aelfric' })
    );
    expect(contents(out[0].lines)).toEqual([
      '',
      'TE DEUM LAUDAMUS',
      'We Praise You, O God',
      'The following Canticle is sung or said, all standing',
      'We praise you, O God; *',
    ]);
    expect(fetch.mock.calls[0][0]).toContain('canticle_rotation=2011');
  });

  it('the canticles: the Nunc dimittis the server sent, on weekdays in Eastertide', async () => {
    const day = calendarDay('2027-04-06', 'Eastertide');
    stubFetch([
      [
        /canticle_rotation=2011/,
        () => ({
          modules: [
            { name: 'First Canticle', lines: [l('MAGNIFICAT', 'heading')] },
            {
              name: 'Second Canticle',
              lines: [l('DEUS MISEREATUR', 'heading')],
            },
          ],
        }),
      ],
    ]);
    const modules = [
      { name: 'First Canticle', lines: [l('MAGNIFICAT', 'heading')] },
      { name: 'Second Canticle', lines: [l('NUNC DIMITTIS', 'heading')] },
    ];
    const out = await withAelfricCustomary(
      modules,
      context('evening_prayer', day, { canticle_rotation: 'aelfric' })
    );
    expect(out[1].lines[0].content).toBe('NUNC DIMITTIS');
  });

  it('the Litany: asks for the Supplication on Fridays', async () => {
    const day = calendarDay('2027-09-10', 'Season After Pentecost');
    const fetch = stubFetch([
      [
        /great_litany_ending=supplication/,
        () => ({
          modules: [
            { name: 'Great Litany', lines: [l('The Supplication', 'heading')] },
          ],
        }),
      ],
    ]);
    const out = await withAelfricCustomary(
      [
        {
          name: 'Great Litany',
          lines: [l('A Prayer of St. John Chrysostom', 'heading')],
        },
      ],
      context('morning_prayer', day, { great_litany_ending: 'aelfric' })
    );
    expect(out[0].lines[0].content).toBe('The Supplication');
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('Midday Prayer: one collect by the day', async () => {
    const day = calendarDay('2027-09-11', 'Season After Pentecost'); // Saturday
    const lines = [
      l('The Prayers', 'heading'),
      l('Let us pray.', 'leader_dialogue'),
      l('', 'spacer'),
      l('One', 'leader'),
      l('Amen.'),
      l('', 'spacer'),
      l('Two', 'leader'),
      l('Amen.'),
    ];
    const out = await withAelfricCustomary(
      [{ name: 'Prayers', lines }],
      context('midday_prayer', day, CUSTOMARY)
    );
    const result = contents(out[0].lines);
    expect(result.length).toBe(5);
    expect(result[3]).toMatch(/^Pour your grace into our hearts/);
  });

  it('Compline: the day’s psalms, its reading from the Bible, and its collects', async () => {
    // Sunday, September 5, 2027: all four psalms, and Isaiah 30:15 after Proper 16.
    const day = calendarDay(
      '2027-09-05',
      'Season After Pentecost',
      commemoration('Sunday', 'SUNDAY', 5)
    );
    stubFetch([
      [
        /api\/v1\/bible\/Isaiah%2030%3A15\/esv_xml/,
        () => ({
          html: '<p><sup class="versenum">15 </sup>in quietness and in trust shall be your strength.” But you were unwilling,</p>',
        }),
      ],
    ]);
    const psalm = (n) => [
      l(`Psalm ${n}`, 'heading'),
      l('Latin', 'subheading'),
      l('verse', 'leader'),
    ];
    const modules = [
      {
        name: 'Psalms',
        lines: [
          l('The Psalms', 'heading'),
          ...psalm('4'),
          ...psalm('31:1-6'),
          ...psalm('91'),
          ...psalm('134'),
          ...GLORIA,
        ],
      },
      {
        name: 'Scripture',
        lines: [
          l('The Reading', 'heading'),
          l('Old', 'leader'),
          l('1 PETER 5:8-9', 'citation'),
          l('The Word of the Lord', 'leader_dialogue'),
          l('Thanks be to God.', 'congregation_dialogue'),
        ],
      },
      {
        name: 'Prayers',
        lines: [
          l('The Prayers', 'heading'),
          l('Let us pray.', 'leader_dialogue'),
          l('', 'spacer'),
          l('A Collect for Evening', 'subheading'),
          l('Old', 'leader'),
          l('Amen.'),
        ],
      },
    ];
    const out = await withAelfricCustomary(
      modules,
      context('compline', day, {
        ...CUSTOMARY,
        bible_translation: 'esv',
      })
    );
    const by = Object.fromEntries(out.map((m) => [m.name, contents(m.lines)]));
    expect(by.Psalms.filter((c) => c.startsWith('Glory be')).length).toBe(1);
    expect(by.Scripture.slice(0, 3)).toEqual([
      'The Reading',
      'in quietness and in trust shall be your strength.”',
      'ISAIAH 30:15',
    ]);
    expect(by.Prayers.filter((c, i, all) => all[i - 1] === '' && c)).toEqual([
      'A Collect for Evening',
      'A Collect for Mission',
    ]);
  });

  it('Compline on a weekday keeps two of the four psalms', async () => {
    const day = calendarDay('2027-09-06', 'Season After Pentecost'); // Monday: Psalms 91 and 134
    const psalm = (n) => [l(`Psalm ${n}`, 'heading'), l('verse', 'leader')];
    const modules = [
      {
        name: 'Psalms',
        lines: [
          l('The Psalms', 'heading'),
          ...psalm('4'),
          ...psalm('31:1-6'),
          ...psalm('91'),
          ...psalm('134'),
          ...GLORIA,
        ],
      },
    ];
    const out = await withAelfricCustomary(
      modules,
      context('compline', day, CUSTOMARY)
    );
    expect(
      contents(out[0].lines).filter((c) => c.startsWith('Psalm '))
    ).toEqual(['Psalm 91', 'Psalm 134']);
  });
});

describe('Saint Aelfric Customary stand-in: the Athanasian Creed and the Canticle of the Martyred', () => {
  const venite = [
    l('Venite', 'heading'),
    l('O Come', 'subheading'),
    l('Officiant and People, all standing', 'rubric'),
    l('', 'spacer'),
    l('O come, let us sing unto the Lord; *'),
  ];
  const apostles = [l("The Apostles' Creed", 'heading'), l('I believe in God')];
  const run = async (day, settings) =>
    Object.fromEntries(
      (
        await withAelfricCustomary(
          [
            { name: 'Invitatory', lines: venite },
            { name: "The Apostle's Creed", lines: apostles },
          ],
          context('morning_prayer', day, settings)
        )
      ).map((m) => [m.name, contents(m.lines)])
    );
  const andrew = calendarDay(
    '2027-11-30',
    'Advent',
    commemoration('Andrew the Apostle', 'HOLY_DAY', 4)
  );
  const both = {
    ...CUSTOMARY,
    morning_prayer_invitatory: 'aelfric',
  };

  it('Saint Andrew: the canticle, without an antiphon, and the Athanasian Creed', async () => {
    const office = await run(andrew, both);
    const canticle = office.Invitatory;
    expect(canticle[0]).toBe('Canticle of the Martyred');
    expect(canticle[4]).toBe('Righteous are you, O LORD, *');
    expect(canticle.at(-4)).toMatch(/^Glory be to the Father/);
    expect(canticle.at(-1)).toMatch(/^Ps. 119:137,/);
    expect(office["The Apostle's Creed"][0]).toBe('The Athanasian Creed');
    expect(office["The Apostle's Creed"][4]).toBe('Whosoever will be saved, *');
  });

  it('each under its own setting', async () => {
    const creedOnly = await run(andrew, { morning_prayer_creed: 'aelfric' });
    expect(creedOnly.Invitatory[0]).toBe('Venite');
    expect(creedOnly["The Apostle's Creed"][0]).toBe('The Athanasian Creed');
    const canticleOnly = await run(andrew, {
      morning_prayer_invitatory: 'aelfric',
    });
    expect(canticleOnly.Invitatory[0]).toBe('Canticle of the Martyred');
    expect(canticleOnly["The Apostle's Creed"][0]).toBe("The Apostles' Creed");
  });

  it('the days', () => {
    const cal = (name, rank = 'HOLY_DAY') =>
      calendarDate(
        calendarDay(
          '2027-06-01',
          'Season After Pentecost',
          commemoration(name, rank, 4)
        )
      );
    expect(
      athanasianCreed(
        cal('The Sunday of the Resurrection, or Easter Day', 'PRINCIPAL_FEAST')
      )
    ).toBe(true);
    expect(
      athanasianCreed(
        cal('The Nativity of Saint John the Baptist', 'FEAST_OF_OUR_LORD')
      )
    ).toBe(true);
    expect(athanasianCreed(cal('Stephen, Deacon and Martyr'))).toBe(false);
    expect(martyrsFeast(cal('Stephen, Deacon and Martyr'))).toBe(true);
    expect(
      martyrsFeast(
        cal('Saint Peter and Saint Paul, Apostles', 'OTHER_MAJOR_FEAST')
      )
    ).toBe(true);
    expect(martyrsFeast(cal('John, Apostle and Evangelist'))).toBe(false);
    expect(martyrsFeast(cal('Luke the Evangelist and Companion of Paul'))).toBe(
      false
    );
    expect(
      martyrsFeast(cal('Andrew the Apostle', 'OPTIONAL_COMMEMORATION'))
    ).toBe(false);
    expect(
      martyrsCanticle(cal('Thursday in Easter Week', 'PRINCIPAL_FEAST'))
    ).toBe(false);
  });
});
