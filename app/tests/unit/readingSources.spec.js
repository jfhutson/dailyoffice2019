import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import OfficeHeading from '@/components/OfficeHeading.vue';
import OfficeLines from '@/components/OfficeLines.vue';
import { serviceSources, withReadingSources } from '@/helpers/readingSources';

const NAME = '1979 Daily Office Lectionary';
const using = (table, more = {}) => ({
  alternative_lectionaries: 'on',
  morning_evening_prayer_lectionary: table,
  psalter: '30',
  ...more,
});
const DEC_29 = new Date(2026, 11, 29);
const calendar = (name, rank = 'FERIA', precedence = 9) => ({
  commemorations: [{ name, rank: { name: rank, precedence } }],
});
const WEEKDAY = calendar('Tuesday');

const lesson = (name, citation) => ({
  name,
  lines: [
    { line_type: 'heading', content: `The ${name}` },
    { line_type: 'subheading', content: citation },
  ],
});
const officeOf = (first, second, psalms = NAME) => [
  lesson('Psalms', psalms),
  lesson('First Reading', first),
  lesson('Second Reading', second),
];
const sources = (modules, office, settings, calendarDay = WEEKDAY, more = {}) =>
  withReadingSources(modules, {
    office,
    date: DEC_29,
    settings,
    calendarDay,
    ...more,
  }).map((module) => module.lines[0].source);

const reading = (reading_number, cycle = null) => ({
  full: { reading_number, cycle },
});
const service = (more) => ({
  type: 'daily_office',
  name: 'Evening Prayer',
  lectionary: null,
  readings: [reading(0), reading(1), reading(2)],
  ...more,
});
const page = (own, settings, date = DEC_29, calendarDay = WEEKDAY) =>
  serviceSources(service(own), { date, settings, calendarDay });

describe('the sources of an office', () => {
  it('names the year of each 1979 lesson', () => {
    const one = `${NAME}, Year One: December 29`;
    expect(
      sources(
        officeOf('Isaiah 12:1-6', 'Revelation 1:1-8'),
        'morning_prayer',
        using('1979-2')
      )
    ).toEqual([one, one, one]);
    // The evening's first lesson is the other year's.
    const evening = sources(
      officeOf('II Samuel 23:13-17', 'John 7:37-52'),
      'evening_prayer',
      using('1979-2')
    );
    expect(evening[1]).toContain(`${NAME}, Year Two: December 29`);
    expect(evening[2]).toBe(one);
  });

  it('says nothing of a lesson that is not the one appointed', () => {
    expect(
      sources(
        officeOf('Isaiah 12:1-6', 'Luke 1:1-4'),
        'morning_prayer',
        using('1979-2')
      )[2]
    ).toBeUndefined();
  });

  it('names a holy day instead of the year', () => {
    const [psalms] = sources(
      officeOf('', ''),
      'morning_prayer',
      using('1979-2'),
      calendar('Andrew the Apostle', 'HOLY_DAY', 3),
      { date: new Date(2026, 10, 30) }
    );
    expect(psalms).toMatch(
      /^1979 Daily Office Lectionary, Holy Days: .*Andrew/
    );
  });

  it('names the 2019 lectionary and the cycle of psalms', () => {
    const modules = officeOf('Isaiah 60', 'Luke 3', 'Thirty Day Cycle');
    expect(sources(modules, 'morning_prayer', { psalter: '30' })).toEqual([
      'BCP 2019 Psalter, 30-day cycle: day 29',
      'BCP 2019 Daily Office Lectionary',
      'BCP 2019 Daily Office Lectionary',
    ]);
    const twoYears = { psalter: '60', reading_cycle: '2' };
    expect(sources(modules, 'morning_prayer', twoYears)).toEqual([
      'BCP 2019 Psalter, 60-day cycle',
      'BCP 2019 Daily Office Lectionary, Evening Prayer (two-year cycle)',
      'BCP 2019 Daily Office Lectionary, Evening Prayer (two-year cycle)',
    ]);
  });

  it('names the Eucharist and its year', () => {
    const modules = officeOf('Isaiah 61', 'John 1', 'Sunday & Holy Day Psalms');
    const sunday = calendar('The First Sunday of Christmas', 'SUNDAY', 4);
    const named = sources(
      modules,
      'morning_prayer',
      { lectionary: 'mass-readings' },
      sunday,
      { date: new Date(2026, 11, 27) }
    );
    expect(new Set(named)).toEqual(
      new Set([
        'BCP 2019 Sunday, Holy Day, and Commemoration Lectionary, Year B: The First Sunday of Christmas',
      ])
    );
  });

  it('names what Midday Prayer and Compline read', () => {
    const modules = [lesson('Psalms', ''), lesson('Scripture', '')];
    expect(sources(modules, 'midday_prayer', {})).toEqual([
      'BCP 2019, Midday Prayer',
      'BCP 2019, Midday Prayer',
    ]);
    expect(
      sources(modules, 'compline', { compline_reading: 'aelfric' })
    ).toEqual(['BCP 2019, Compline', 'Saint Aelfric Customary']);
  });

  it('leaves family prayer as it is', () => {
    const modules = [lesson('Reading', '')];
    expect(
      withReadingSources(modules, { office: null, date: DEC_29, settings: {} })
    ).toEqual(modules);
  });
});

describe('the sources on the Readings page', () => {
  it('names the 1979 years', () => {
    const [psalms, first, second] = page({ lectionary: NAME }, using('1979-2'));
    expect(psalms).toBe(`${NAME}, Year One: December 29`);
    expect(first).toContain('Year Two');
    expect(second).toBe(psalms);
  });

  it.each([
    ['1928', '1928 Prayer Book Table of Lessons'],
    ['1945', '1928 Prayer Book Lectionary (1945)'],
    ['rec-2005', 'Reformed Episcopal Church Lectionary'],
  ])('names an older lectionary: %s', (table, name) => {
    const day = new Date(2026, 5, 16);
    const [, first] = page({ lectionary: name }, using(table), day);
    expect(first).toBe(`${name}: Tuesday, Trinity 2`);
  });

  it('names the 2019 lectionary, and each cycle of psalms', () => {
    const readings = [reading(0, '30'), reading(0, '60'), reading(1)];
    expect(page({ readings }, {})).toEqual([
      'BCP 2019 Psalter, 30-day cycle: day 29',
      'BCP 2019 Psalter, 60-day cycle',
      'BCP 2019 Daily Office Lectionary',
    ]);
  });

  it('names the year of the Eucharist only where it has three', () => {
    const mass = (rank, lectionary = null) =>
      page({ type: 'mass', name: 'X', rank, lectionary }, {})[0];
    const own = 'BCP 2019 Sunday, Holy Day, and Commemoration Lectionary';
    expect(mass('SUNDAY')).toBe(`${own}, Year B`);
    expect(mass('HOLY_DAY')).toBe(own);
    const older = '1928 Prayer Book Epistles and Gospels';
    expect(mass('SUNDAY', older)).toBe(older);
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

  it('is only where it is asked for', () => {
    const modules = [
      { name: 'First Reading', lines: [{ ...line, line_type: 'heading' }] },
    ];
    const buttons = (props) =>
      mount(OfficeLines, { props: { modules, ...props } }).findAll('h2 button')
        .length;
    expect(buttons({ readingSources: true })).toBe(1);
    expect(buttons({})).toBe(0);
  });
});
