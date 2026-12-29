import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  bookFeastChoice,
  withFeastChoice,
  withReadingsKept,
} from '@/helpers/feastChoiceFallback';
import { observedDay, observedMonth } from '@/helpers/observanceFallback';
import { dayUrl } from '@/offline/urls';

let kept = [];
vi.mock('@/helpers/feastChoice', () => ({
  keptAlternates: vi.fn(async () => kept),
}));

const PRECEDENCE = { PRINCIPAL_FEAST: 1, PRIVILEGED_OBSERVANCE: 1, SUNDAY: 2 };
const LESSER = { HOLY_DAY: 3, ALTERNATE_SUNDAY: 4 };
const feast = (name, rank, date_string = null) => ({
  name,
  rank: {
    name: rank,
    precedence: PRECEDENCE[rank] || LESSER[rank] || 7,
  },
  date_string,
});
const SUNDAY = 'The First Sunday of Christmas';
const JOHN = 'John, Apostle and Evangelist';
const INNOCENTS = 'The Holy Innocents';
const BECKET = 'Thomas Becket';

// December 24 to 31, 2026, and some other days, as the live server sends them.
const DAYS = {
  '2026-12-24': [feast('Thursday', 'ADVENT_FERIA')],
  '2026-12-25': [feast('Christmas Day', 'PRINCIPAL_FEAST', 'December 25')],
  '2026-12-26': [feast('Stephen', 'HOLY_DAY', 'December 26')],
  '2026-12-27': [
    feast(SUNDAY, 'SUNDAY'),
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
  '2026-12-31': [feast('Thursday', 'FERIA')],
  '2026-11-16': [feast('Monday', 'FERIA')],
  '2026-11-17': [
    feast('Tuesday', 'FERIA'),
    feast('Hugh', 'COMMEMORATION_ANGLICAN', 'November 17'),
  ],
  '2026-11-18': [
    feast('Ember Day', 'EMBER_DAY'),
    feast('Wednesday', 'FERIA'),
    feast('Hilda', 'COMMEMORATION_ANGLICAN', 'November 18'),
  ],
  '2026-11-19': [feast('Thursday', 'FERIA')],
  '2026-11-20': [feast('Friday', 'FERIA')],
  '2026-5-30': [feast('Saturday', 'FERIA')],
  '2026-5-31': [
    feast('Trinity Sunday (Proper 4)', 'PRINCIPAL_FEAST'),
    feast('The Visitation', 'ALTERNATE_SUNDAY', 'May 31'),
  ],
  '2026-6-1': [feast('The Visitation', 'HOLY_DAY', 'May 31')],
  '2026-6-2': [feast('Tuesday', 'FERIA')],
  '2027-11-6': [feast('Saturday', 'FERIA')],
  '2027-11-7': [
    feast('The Twenty-fifth Sunday', 'SUNDAY'),
    feast("All Saints' Sunday", 'ALTERNATE_SUNDAY'),
    feast('Willibrord', 'COMMEMORATION_ANGLICAN', 'November 7'),
  ],
  '2027-11-8': [feast('Monday', 'FERIA')],
  '2027-11-9': [feast('Tuesday', 'FERIA')],
  '2027-3-27': [feast('Holy Saturday', 'PRIVILEGED_OBSERVANCE')],
  '2027-3-28': [
    feast('Easter Day', 'PRINCIPAL_FEAST'),
    feast('A Commemoration', 'COMMEMORATION_ANGLICAN', 'March 28'),
  ],
  '2027-3-29': [feast('Monday of Easter Week', 'PRIVILEGED_OBSERVANCE')],
};
const calendar = (key) => ({
  date: key,
  season: {
    name: key.startsWith('2027-3') ? 'Eastertide' : 'Christmastide',
  },
  commemorations: DAYS[key],
  evening_commemorations: DAYS[key],
});
const keyOf = (url) => url.split('/').pop();
const get = () =>
  vi.fn(async (url) => {
    if (!DAYS[keyOf(url)]) throw new Error(`no ${url}`);
    return { data: calendar(keyOf(url)) };
  });
const at = (key) => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d, 15, 30);
};
const observe = async (key) =>
  (await observedDay(calendar(key), { date: at(key), get: get() })).day;
const observed = async (key) =>
  (await observe(key)).commemorations.map((c) => [c.name, c.observance_note]);
const names = (list) => list.map((c) => c.name);

describe('the test site imitating transfers and their notes', () => {
  beforeEach(() => {
    kept = [];
  });

  it('keeps a holy day on its Sunday, or says where it is from', async () => {
    const choices = (john) => [
      {
        value: 'primary',
        name: JOHN,
        rank: 'HOLY_DAY',
        note: 'may be observed on this Sunday or transferred to the nearest following weekday',
        selected: john,
      },
      {
        value: 'alternate',
        name: SUNDAY,
        rank: 'SUNDAY',
        note: '',
        selected: !john,
      },
    ];
    const own = await observe('2026-12-27');
    expect(names(own.commemorations)).toEqual([JOHN]);
    expect(own.commemorations[0].rank.name).toBe('HOLY_DAY');
    expect(own.feast_choices).toEqual(choices(true));

    kept = ['2026-12-27'];
    const sunday = await observe('2026-12-27');
    expect(names(sunday.commemorations)).toEqual([SUNDAY]);
    expect(sunday.feast_choices).toEqual(choices(false));
    expect(await observed('2026-12-28')).toEqual([
      [JOHN, 'transferred from December 27th, the First Sunday of Christmas'],
      ['Monday', ''],
    ]);
    expect(await observed('2026-6-1')).toEqual([
      ['The Visitation', 'transferred from May 31st, Trinity Sunday'],
    ]);
  });

  it('keeps the Sunday first when the setting says so', async () => {
    kept = ['sundays'];
    const sunday = await observe('2026-12-27');
    expect(names(sunday.commemorations)).toEqual([SUNDAY]);
    expect(sunday.feast_choices).toEqual([
      {
        value: 'primary',
        name: SUNDAY,
        rank: 'SUNDAY',
        note: '',
        selected: true,
      },
      {
        value: 'alternate',
        name: JOHN,
        rank: 'HOLY_DAY',
        note: 'may be observed on this Sunday or transferred to the nearest following weekday',
        selected: false,
      },
    ]);
    const monday = await observe('2026-12-28');
    expect(monday.primary_feast).toBe(JOHN);
    expect(monday.feast_choices.map((c) => [c.name, c.selected])).toEqual([
      [JOHN, true],
      [INNOCENTS, false],
    ]);
    expect((await observe('2026-12-29')).primary_feast).toBe(INNOCENTS);

    kept = ['sundays', '2026-12-27'];
    expect((await observe('2026-12-27')).primary_feast).toBe(JOHN);
    const after = await observe('2026-12-28');
    expect(after.primary_feast).toBe(INNOCENTS);
    expect(after.feast_choices).toEqual([]);
  });

  it("offers All Saints' Sunday instead of the Sunday", async () => {
    const own = await observe('2027-11-7');
    expect(names(own.commemorations)).toEqual([
      'The Twenty-fifth Sunday',
      'Willibrord',
    ]);
    expect(own.feast_choices.map((c) => [c.name, c.selected])).toEqual([
      ['The Twenty-fifth Sunday', true],
      ["All Saints' Sunday", false],
    ]);

    kept = ['2027-11-07'];
    const saints = await observe('2027-11-7');
    expect(names(saints.commemorations)).toEqual(["All Saints' Sunday"]);
    expect(saints.commemorations[0].rank.name).toBe('HOLY_DAY');
    expect(names((await observe('2027-11-8')).commemorations)).toEqual([
      'Willibrord',
      'Monday',
    ]);
  });

  it("offers Sunday's holy day again on Monday", async () => {
    const days = async (...keys) =>
      Promise.all(
        keys.map(async (key) => {
          const day = await observe(key);
          return [
            day.primary_feast,
            day.feast_choices.map((c) => [c.name, c.selected]),
          ];
        })
      );
    const [monday, tuesday] = ['2026-12-28', '2026-12-29'];
    expect(await days(monday)).toEqual([
      [
        INNOCENTS,
        [
          [INNOCENTS, true],
          [JOHN, false],
        ],
      ],
    ]);
    // As the live server has them.
    kept = [monday];
    expect(await days('2026-12-27', monday, tuesday)).toEqual([
      [
        SUNDAY,
        [
          [JOHN, false],
          [SUNDAY, true],
        ],
      ],
      [
        JOHN,
        [
          [INNOCENTS, false],
          [JOHN, true],
        ],
      ],
      [
        INNOCENTS,
        [
          [INNOCENTS, true],
          [BECKET, false],
        ],
      ],
    ]);
    const saturday = await observe('2026-12-26');
    expect(names(saturday.evening_commemorations)).toContain(
      `Eve of ${SUNDAY}`
    );
    const { note } = (await observe(monday)).feast_choices[1];
    expect(note).toBe(
      'transferred from December 27th, the First Sunday of Christmas'
    );
  });

  it('offers it on an ordinary Monday, beside the weekday and its commemoration', async () => {
    const LUKE = 'Luke the Evangelist';
    const week = {
      '2026-10-17': [feast('Saturday', 'FERIA')],
      '2026-10-18': [
        feast('The Sunday (Proper 24)', 'SUNDAY'),
        feast(LUKE, 'ALTERNATE_SUNDAY', 'October 18'),
      ],
      '2026-10-19': [
        feast(LUKE, 'HOLY_DAY', 'October 18'),
        feast('Monday', 'FERIA'),
        feast('Henry Martyn', 'COMMEMORATION_ANGLICAN', 'October 19'),
      ],
      '2026-10-20': [feast('Tuesday', 'FERIA')],
      '2026-10-21': [feast('Wednesday', 'FERIA')],
    };
    const day = (key) => ({
      season: { name: 'Season After Pentecost' },
      commemorations: week[key],
      evening_commemorations: week[key],
    });
    const on = async (key) =>
      (
        await observedDay(day(key), {
          date: at(key),
          get: async (url) => ({ data: day(keyOf(url)) }),
        })
      ).day;
    const choices = async () =>
      (await on('2026-10-19')).feast_choices.map((c) => [c.name, c.selected]);
    const MARTYN = 'Henry Martyn';
    expect(names((await on('2026-10-19')).commemorations)).toEqual([
      MARTYN,
      'Monday',
    ]);
    expect(await choices()).toEqual([
      [MARTYN, true],
      ['Monday', false],
      [LUKE, false],
    ]);
    kept = ['2026-10-19~0'];
    expect(names((await on('2026-10-19')).commemorations)).toEqual(['Monday']);
    expect(await choices()).toEqual([
      [MARTYN, false],
      ['Monday', true],
      [LUKE, false],
    ]);
    kept = ['2026-10-19'];
    expect(names((await on('2026-10-19')).commemorations)).toEqual([
      LUKE,
      'Monday',
    ]);
    expect(await choices()).toEqual([
      [MARTYN, false],
      ['Monday', false],
      [LUKE, true],
    ]);
    expect(names((await on('2026-10-20')).commemorations)).toEqual([
      MARTYN,
      'Tuesday',
    ]);
  });

  it.each(['Advent', 'Lent', 'Holy Week', 'Eastertide'])(
    'keeps a Sunday of %s',
    async (season) => {
      const day = { ...calendar('2026-12-27'), season: { name: season } };
      const date = at('2026-12-27');
      const sunday = (await observedDay(day, { date, get: get() })).day;
      expect(names(sunday.commemorations)).toEqual([SUNDAY]);
      expect(sunday.feast_choices).toEqual([]);
    }
  );

  it('moves a commemoration off a holy day to the next free weekday', async () => {
    kept = ['2026-12-27'];
    expect(names((await observe('2026-12-29')).commemorations)).toEqual([
      INNOCENTS,
      'Tuesday',
    ]);
    expect(await observed('2026-12-30')).toEqual([
      [BECKET, 'may be transferred from December 29th, the Holy Innocents'],
      ['Wednesday', ''],
    ]);
  });

  it('carries a choice over to the days after', async () => {
    const month = async () =>
      (
        await observedMonth(
          Object.keys(DAYS)
            .filter((key) => key > '2026-12-24' && key < '2026-12-30')
            .map(calendar),
          get()
        )
      ).map((day) => day.commemorations.map((c) => c.name).join(', '));
    expect((await month()).slice(2)).toEqual([
      JOHN,
      `${INNOCENTS}, Monday`,
      `${BECKET}, Tuesday`,
    ]);
    kept = ['2026-12-27', '2026-12-28'];
    expect((await month()).slice(2)).toEqual([
      SUNDAY,
      `${INNOCENTS}, Monday`,
      `${JOHN}, Tuesday`,
    ]);
    expect(names((await observe('2026-12-30')).commemorations)).toContain(
      BECKET
    );
  });

  it('moves no commemoration in Advent or Lent, but offers it', async () => {
    const inAdvent = vi.fn(async (url) => {
      if (!DAYS[keyOf(url)]) throw new Error(`no ${url}`);
      return {
        data: { ...calendar(keyOf(url)), season: { name: 'Advent' } },
      };
    });
    const on = async (key) =>
      (
        await observedDay((await inAdvent(key)).data, {
          date: at(key),
          get: inAdvent,
        })
      ).day;
    const tuesday = await on('2026-12-29');
    expect(names(tuesday.commemorations)).toEqual([INNOCENTS, 'Tuesday']);
    expect(tuesday.feast_choices.map((c) => c.name)).toEqual([
      INNOCENTS,
      BECKET,
    ]);
    expect(names((await on('2026-12-30')).commemorations)).toEqual([
      'Wednesday',
    ]);
  });

  it('keeps a commemoration instead of a holy day, which moves on', async () => {
    kept = ['2026-12-27'];
    const choices = async () =>
      (await observe('2026-12-29')).feast_choices.map((c) => [
        c.name,
        c.selected,
      ]);
    expect(await choices()).toEqual([
      [INNOCENTS, true],
      [BECKET, false],
    ]);
    kept = ['2026-12-27', '2026-12-29'];
    expect(await choices()).toEqual([
      [INNOCENTS, false],
      [BECKET, true],
    ]);
    expect(names((await observe('2026-12-29')).commemorations)).toEqual([
      BECKET,
      'Tuesday',
    ]);
    expect(names((await observe('2026-12-30')).commemorations)).toEqual([
      INNOCENTS,
      'Wednesday',
    ]);
  });

  it('keeps a commemoration or the weekday', async () => {
    const day = async (key) => {
      const own = await observe(key);
      return [
        names(own.commemorations),
        names(own.evening_commemorations),
        own.primary_feast,
        own.feast_choices.map((c) => [c.value, c.name, c.selected]),
      ];
    };
    const hugh = ['Hugh', 'Tuesday'];
    expect(await day('2026-11-17')).toEqual([
      hugh,
      hugh,
      'Hugh',
      [
        ['primary', 'Hugh', true],
        ['0', 'Tuesday', false],
      ],
    ]);
    expect(
      (await observe('2026-11-17')).feast_choices.map((c) => c.rank)
    ).toEqual(['COMMEMORATION_ANGLICAN', 'FERIA']);
    // An Ember Day comes before its commemoration.
    const ember = ['Ember Day', 'Wednesday'];
    expect(await day('2026-11-18')).toEqual([
      ember,
      ember,
      'Ember Day',
      [
        ['primary', 'Ember Day', true],
        ['1', 'Hilda', false],
      ],
    ]);

    kept = ['2026-11-17~0', '2026-11-18~1'];
    expect(await day('2026-11-17')).toEqual([
      ['Tuesday'],
      ['Tuesday'],
      'Tuesday',
      [
        ['primary', 'Hugh', false],
        ['0', 'Tuesday', true],
      ],
    ]);
    expect((await day('2026-11-18'))[0]).toEqual(['Hilda', ...ember]);
    expect((await day('2026-11-19'))[3]).toEqual([]);
  });

  it('makes the evening before the eve of the feast kept', async () => {
    const evening = async () =>
      names((await observe('2026-12-26')).evening_commemorations);
    expect(await evening()).toEqual(['Stephen', `Eve of ${JOHN}`]);
    kept = ['2026-12-27'];
    expect(await evening()).toEqual(['Stephen', `Eve of ${SUNDAY}`]);
  });

  it('offers no holy day in place of a Principal Feast', async () => {
    const trinity = await observe('2026-5-31');
    expect(trinity.commemorations).toHaveLength(1);
    expect(trinity.feast_choices).toEqual([]);
  });

  it('leaves a commemoration that Easter Week would keep waiting', async () => {
    expect(await observed('2027-3-28')).toHaveLength(2);
  });

  it('leaves the calendar alone offline, and once the server has the choices', async () => {
    const day = calendar('2026-12-30');
    const offline = vi.fn().mockRejectedValue(new Error('offline'));
    const date = at('2026-12-30');
    expect((await observedDay(day, { date, get: offline })).day).toBe(day);
    const sent = { ...day, feast_choices: [] };
    const request = get();
    expect((await observedDay(sent, { date, get: request })).day).toBe(sent);
    expect(await observedMonth([sent], request)).toEqual([sent]);
    expect(request).not.toHaveBeenCalled();
  });

  it('gives an office the collects of what is kept', async () => {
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
        office: 'morning_prayer',
        date: at(key),
        settings: {},
        officeUrl: (d) =>
          `office/${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`,
        get: async (url) =>
          url.startsWith('office')
            ? { data: office(keyOf(url)) }
            : calendarGet(url),
      });
      return [
        result.modules[0].lines
          .filter((l) => l.line_type === 'subheading')
          .map((l) => l.content),
        result.feast_imitated,
      ];
    };
    // The live server's office for December 27 is of the Sunday, and for
    // December 29 of the Holy Innocents.
    expect(await load('2026-12-27')).toEqual([[JOHN], true]);
    expect(await load('2026-12-29')).toEqual([['Tuesday', BECKET], true]);
    kept = ['2026-12-27'];
    expect(await load('2026-12-28')).toEqual([[JOHN, 'Monday'], false]);
    expect(await load('2026-12-30')).toEqual([[BECKET, 'Wednesday'], false]);
    // The live server has both days' collects, so a commemoration kept keeps
    // its audio; a weekday kept alone has none.
    expect(await load('2026-11-17')).toEqual([['Tuesday', 'Hugh'], false]);
    kept = ['2026-11-17~0'];
    expect(await load('2026-11-17')).toEqual([['Tuesday'], true]);
    kept = ['2026-12-27', '2026-12-28'];
    expect(await load('2026-12-29')).toEqual([[JOHN, 'Tuesday'], true]);
  });

  it('makes a book from the days already loaded, or not at all', async () => {
    kept = ['2026-12-27'];
    const make = (request, days) =>
      bookFeastChoice(request, days)(
        { calendar_day: calendar('2026-12-30'), modules: [] },
        { office: 'morning_prayer', date: at('2026-12-30'), settings: {} }
      );
    const days = Object.keys(DAYS).map((key) => {
      const [y, m, d] = key.split('-').map(Number);
      return [dayUrl(new Date(y, m - 1, d)), { data: calendar(key) }];
    });
    const request = vi.fn().mockRejectedValue(new Error('offline'));
    const made = await make(request, days);
    expect(names(made.calendar_day.commemorations)).toEqual([
      BECKET,
      'Wednesday',
    ]);
    expect(request).not.toHaveBeenCalled();
    await expect(make(request, [])).rejects.toThrow('offline');
    expect(request).toHaveBeenCalledTimes(3);
  });

  it('gives the readings of what is kept', async () => {
    const readings = (key) => ({
      calendarDate: calendar(key),
      services: Object.fromEntries(
        [
          {
            name: `Morning Prayer (${DAYS[key][0].name})`,
            type: 'daily_office',
          },
          ...DAYS[key].map(({ name }) => ({ name, type: 'mass', on: key })),
        ].map((service) => [service.name, service])
      ),
    });
    kept = ['2026-12-27', '2026-12-28'];
    const calendarGet = get();
    const result = await withReadingsKept(readings('2026-12-29'), {
      date: at('2026-12-29'),
      readingsUrl: (d) => `readings/2026-12-${d.getDate()}`,
      get: async (url) =>
        url.startsWith('readings')
          ? { data: readings(keyOf(url)) }
          : calendarGet(url),
    });
    expect(result.calendarDate.primary_feast).toBe(JOHN);
    expect(
      Object.values(result.services).map((s) => [s.name, s.on, s.rank])
    ).toEqual([
      [`Morning Prayer (${JOHN})`, undefined, undefined],
      [JOHN, '2026-12-27', 'HOLY_DAY'],
      ['Tuesday', '2026-12-29', 'FERIA'],
    ]);
  });
});
