import { flushPromises, mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ref } from 'vue';
import OfficeHeading from '@/components/OfficeHeading.vue';
import { appointed1979 } from '@/helpers/eucharistAtMorningPrayerFallback';
import {
  appointed as appointedHistoric,
  withHistoricLectionaries,
} from '@/helpers/historicLectionariesFallback';
import {
  appointed,
  withLectionary1979,
} from '@/helpers/lectionary1979Fallback';
import {
  withLiveReadingSources,
  withLiveSources,
} from '@/helpers/liveSourcesFallback';
import ReadingsSource from '@/components/ReadingsSource.vue';
import { OTHER_YEAR_RULE, serviceSource } from '@/helpers/readingSources';
import { withReadingsLectionary } from '@/helpers/readingsLectionaryFallback';

const NAME = '1979 Daily Office Lectionary';
const OTHER_YEAR = '(at Evening Prayer the first lesson is the other year’s)';
const DEC_29 = new Date(2026, 11, 29);
const EVENING = [
  `${NAME}, Year One: December 29`,
  `${NAME}, Year Two: December 29 ${OTHER_YEAR}`,
  `${NAME}, Year One: December 29`,
];
const utc = (y, m, d) => new Date(Date.UTC(y, m - 1, d));
const using = (table, more = {}) => ({
  alternative_lectionaries: 'on',
  morning_evening_prayer_lectionary: table,
  psalter: '30',
  ...more,
});
const calendar = (name, rank = 'FERIA', precedence = 9) => ({
  commemorations: [{ name, rank: { name: rank, precedence } }],
});
const office = (...names) => ({
  calendar_day: calendar('Tuesday'),
  modules: names.map((name) => ({
    name,
    lines: [{ line_type: 'heading', content: `The ${name}` }],
  })),
});
const DAILY = office('Psalms', 'First Reading', 'Second Reading');
const sourcesOf = (modules) => modules.map(({ lines }) => lines[0].source);
const live = (data, name, settings, date = DEC_29) =>
  sourcesOf(withLiveSources(data, { office: name, date, settings }).modules);

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => ({
      ok: true,
      json: async () => ({ html: '<p>Text</p>', verses: [], latin_title: '' }),
    }))
  );
});
afterEach(() => vi.unstubAllGlobals());

describe('a lesson built by a stand-in has its source', () => {
  const context = (table, date = DEC_29) => ({
    office: 'evening_prayer',
    date,
    settings: using(table),
    apiUrl: '',
    available: [],
    calendarDay: calendar('Tuesday'),
  });

  it('from the 1979 lectionary, with the year of each', async () => {
    const built = await withLectionary1979(DAILY.modules, context('1979-2'));
    expect(sourcesOf(built)).toEqual(EVENING);
    expect(built[2].lines[1].content).toBe('John 7:37-52');
  });

  it.each([
    ['1928', '1928 Prayer Book Table of Lessons'],
    ['1945', '1928 Prayer Book Lectionary (1945)'],
    ['rec-2005', 'Reformed Episcopal Church Lectionary'],
  ])('from an older lectionary: %s', async (table, name) => {
    const day = new Date(2026, 5, 16);
    const built = await withHistoricLectionaries(
      DAILY.modules,
      context(table, day)
    );
    const [psalms, first, second] = sourcesOf(built);
    expect([first, second]).toEqual(
      Array(2).fill(`${name}: Tuesday, Trinity 2`)
    );
    expect(psalms).toBe(
      table === '1928' ? 'BCP 2019 Psalter, 30-day cycle: day 16' : first
    );
  });

  it('on the Readings page, in both lengths', async () => {
    const data = await withReadingsLectionary(
      { calendarDate: calendar('Tuesday'), services: {} },
      {
        date: DEC_29,
        settings: using('1979-2'),
        translation: 'esv',
        apiUrl: '',
      }
    );
    const { readings } = data.services['Evening Prayer'];
    expect(readings.map(({ full }) => full.source)).toEqual(EVENING);
    expect(readings.map((r) => r.abbreviated.source)).toEqual(EVENING);
    const [mass] = Object.values(data.services).filter(
      ({ type }) => type === 'mass'
    );
    expect(mass.readings[0].full.source).toMatch(/Year B$/);
  });

  it('on every day of two years, and on holy days', () => {
    for (let n = 0; n < 731; n += 1) {
      const day = utc(2026, 11, 29 + n);
      for (const which of ['mp', 'ep']) {
        const { source, lessonSources, lessons } = appointed(day, which);
        expect(lessonSources).toHaveLength(lessons.length);
        for (const text of [source, ...lessonSources])
          expect(text).toMatch(/^1979 .*, Year (One|Two): \S/);
        for (const table of ['1928', '1945', 'rec-2005'])
          expect(appointedHistoric(table, day, which).lessonsSource).toMatch(
            /: \S/
          );
      }
    }
    expect(
      appointed(utc(2026, 11, 30), 'mp', false, { feast: 'Nov 30' }).source
    ).toMatch(/^1979 Daily Office Lectionary, Holy Days: .*Andrew/);
  });

  const BECKET = {
    name: 'Thomas Becket, Archbishop of Canterbury and Martyr',
    rank: { name: 'COMMEMORATION_ECUMENICAL', precedence: 8 },
    date_string: 'December 29',
  };

  it('from the common of a saint, with the set of the year', () => {
    const { source } = appointed1979(BECKET, DEC_29);
    expect(source).toBe(
      `1979 Eucharistic Lectionary: Common of a Martyr III (${BECKET.name})`
    );
    expect(appointed1979(BECKET, new Date(2027, 11, 29)).source).toContain(
      'Common of a Martyr I ('
    );
  });

  it('from the common, on the Readings page', async () => {
    const day = { commemorations: [BECKET] };
    const context = { date: DEC_29, settings: using('1979-2'), apiUrl: '' };
    const format = { name: 'The Gospel', reading_number: 4 };
    const live = withLiveReadingSources(
      {
        calendarDate: day,
        services: {
          [BECKET.name]: {
            type: 'mass',
            name: BECKET.name,
            rank: BECKET.rank.name,
            readings: [{ full: format, abbreviated: format }],
          },
        },
      },
      DEC_29
    );
    const [mass] = Object.values(live.services);
    expect(serviceSource(mass, '30').day).toBe('Common of a Martyr');
    const { services } = await withReadingsLectionary(live, context);
    const third = services[`${BECKET.name} (III) `];
    expect(serviceSource(third, '30')).toMatchObject({
      lectionary: '1979 Eucharistic Lectionary',
      day: 'Common of a Martyr III',
    });
  });

  it('from the 1979 Eucharist', () => {
    const [sunday] = calendar(
      'The First Sunday of Christmas',
      'SUNDAY',
      4
    ).commemorations;
    expect(appointed1979(sunday, new Date(2026, 11, 27)).source).toMatch(
      /, Year B: The First Sunday of Christmas$/
    );
  });
});

describe('what the live server built', () => {
  const OWN = 'BCP 2019 Daily Office Lectionary';

  it('has the 2019 lectionary and the cycle of psalms', () => {
    expect(live(DAILY, 'morning_prayer', { psalter: '30' })).toEqual([
      'BCP 2019 Psalter, 30-day cycle: day 29',
      OWN,
      OWN,
    ]);
    const cycle = `${OWN}, Evening Prayer (two-year cycle)`;
    expect(
      live(DAILY, 'morning_prayer', { psalter: '60', reading_cycle: '2' })
    ).toEqual(['BCP 2019 Psalter, 60-day cycle', cycle, cycle]);
  });

  it('has the Eucharist and its year', () => {
    const { modules } = office('Psalms', 'First Reading', 'Third Reading');
    const data = {
      modules,
      calendar_day: calendar('The First Sunday of Christmas', 'SUNDAY', 4),
    };
    const settings = { lectionary: 'mass-readings' };
    expect(
      live(data, 'morning_prayer', settings, new Date(2026, 11, 27))
    ).toEqual(
      Array(3).fill(
        'BCP 2019 Sunday, Holy Day, and Commemoration Lectionary, Year B: The First Sunday of Christmas'
      )
    );
  });

  it('has the prayer book at Midday and Compline, and nothing elsewhere', () => {
    const data = office('Psalms', 'Scripture');
    expect(new Set(live(data, 'midday_prayer', {}))).toEqual(
      new Set(['BCP 2019, Midday Prayer'])
    );
    expect(new Set(live(data, 'compline', {}))).toEqual(
      new Set(['BCP 2019, Compline'])
    );
    expect(live(data, null, {})).toEqual([undefined, undefined]);
  });

  it('is left alone once the server sends sources', () => {
    const [psalms, ...rest] = DAILY.modules;
    const sent = {
      modules: [
        { ...psalms, lines: [{ ...psalms.lines[0], source: 'Sent' }] },
        ...rest,
      ],
    };
    expect(
      withLiveSources(sent, { office: 'morning_prayer', settings: {} })
    ).toBe(sent);
  });

  it('has a source for each reading of the Readings page', () => {
    const format = (more) => ({ full: { ...more }, abbreviated: { ...more } });
    const data = {
      services: {
        office: {
          type: 'daily_office',
          readings: [
            format({ cycle: '30' }),
            format({ cycle: '60' }),
            format({ cycle: null }),
          ],
        },
        sunday: { type: 'mass', rank: 'SUNDAY', readings: [format()] },
        feast: { type: 'mass', rank: 'HOLY_DAY', readings: [format()] },
        sent: { type: 'mass', readings: [format({ source: null })] },
      },
    };
    const { services } = withLiveReadingSources(data, DEC_29);
    const sources = (name) =>
      services[name].readings.map(({ full }) => full.source);
    expect(sources('office')).toEqual([
      'BCP 2019 Psalter, 30-day cycle: day 29',
      'BCP 2019 Psalter, 60-day cycle',
      OWN,
    ]);
    const eucharist = 'BCP 2019 Sunday, Holy Day, and Commemoration Lectionary';
    expect(sources('sunday')).toEqual([`${eucharist}, Year B`]);
    expect(sources('feast')).toEqual([eucharist]);
    expect(sources('sent')).toEqual([null]);
  });
});

describe('the head of the Readings page', () => {
  const service = (lectionary, ...readings) => ({
    lectionary,
    readings: readings.map(([name, source, cycle = null]) => ({
      full: { name, source, cycle },
    })),
  });

  it('has the year and day once, and the lesson of the other year', () => {
    const evening = service(
      NAME,
      ['The Psalm', EVENING[0]],
      ['The First Lesson', EVENING[1]],
      ['The Second Lesson', EVENING[2]]
    );
    expect(serviceSource(evening, '30')).toEqual({
      lectionary: NAME,
      day: 'Year One: December 29',
      others: [{ text: 'The First Lesson: Year Two', rule: OTHER_YEAR_RULE }],
    });
  });

  it('explains the lesson of the other year', async () => {
    const props = {
      lectionary: NAME,
      others: [
        { text: 'The First Lesson: Year Two', rule: 'Because' },
        { text: 'The Psalms: Proper Psalms', rule: '' },
      ],
    };
    const head = mount(ReadingsSource, { props });
    expect(head.findAll('button')).toHaveLength(1);
    await head.get('button').trigger('click');
    expect(head.get('[role=tooltip]').text()).toBe('Because');
    head.unmount();
  });

  it('names the 2019 lectionary, and the cycle of psalms shown', () => {
    const own = 'BCP 2019 Daily Office Lectionary';
    const thirty = 'BCP 2019 Psalter, 30-day cycle: day 29';
    const sixty = 'BCP 2019 Psalter, 60-day cycle';
    const daily = service(
      null,
      ['The Psalms', thirty, '30'],
      ['The Psalm', sixty, '60'],
      ['The First Lesson', own],
      ['The Second Lesson', own]
    );
    expect(serviceSource(daily, '60')).toEqual({
      lectionary: own,
      day: '',
      others: [{ text: `The Psalm: ${sixty}`, rule: '' }],
    });
    expect(serviceSource(daily, '30').others).toEqual([
      { text: `The Psalms: ${thirty}`, rule: '' },
    ]);
  });

  it('is empty without sources', () => {
    const nothing = { lectionary: '', day: '', others: [] };
    expect(serviceSource(undefined, '30')).toEqual(nothing);
    expect(serviceSource(service(null, ['The Psalm']), '30')).toEqual(nothing);
  });
});

describe('the tooltip', () => {
  const line = { content: 'The First Lesson', source: 'From here' };

  it('opens and closes, and leaves the heading its text', async () => {
    const heading = mount(OfficeHeading, { props: { line } });
    expect(heading.get('h2').text()).toBe('The First Lesson');
    const button = heading.get('button');
    await button.trigger('click');
    const tip = heading.get('[role=tooltip]');
    expect(tip.text()).toBe('From here');
    expect(button.attributes('aria-describedby')).toBe(tip.attributes('id'));
    await button.trigger('keydown', { key: 'Escape' });
    expect(heading.find('[role=tooltip]').exists()).toBe(false);
    await button.trigger('click');
    document.dispatchEvent(new window.Event('pointerdown'));
    await heading.vm.$nextTick();
    expect(heading.find('[role=tooltip]').exists()).toBe(false);
    heading.unmount();
  });

  it('stands over the book, not in the heading, until the page turns', async () => {
    const root = ref(document.body.appendChild(document.createElement('div')));
    const view = ref(0);
    const heading = mount(OfficeHeading, {
      props: { line },
      global: { provide: { bookReader: { root, moved: () => view.value } } },
    });
    const tip = () => root.value.querySelector('[role=tooltip]');
    await heading.get('button').trigger('click');
    expect(tip().textContent).toBe('From here');
    expect(heading.get('h2').element.textContent).toBe('The First Lesson');
    view.value = 1;
    await flushPromises();
    expect(tip()).toBe(null);
    heading.unmount();
    root.value.remove();
  });
});
