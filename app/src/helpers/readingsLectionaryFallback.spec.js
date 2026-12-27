import { beforeEach, describe, expect, it, vi } from 'vitest';
import { withReadingsLectionary } from './readingsLectionaryFallback';

const reading = (citation, cycle = null, number = 1) => {
  const format = {
    name: 'x',
    citation,
    text: 't',
    cycle,
    reading_number: number,
  };
  return { full: format, abbreviated: format };
};

const DATES = { 'Andrew the Apostle': 'November 30' };
const commemoration = (given) =>
  given.name
    ? given
    : {
        name: given,
        rank: { name: DATES[given] ? 'HOLY_DAY' : 'FERIA' },
        date_string: DATES[given] || null,
      };

function live(
  name = '',
  commemorations = ['Monday'],
  evening = commemorations
) {
  const names = [`Morning Prayer${name}`, `Evening Prayer${name}`];
  const services = names.map((service) => ({
    name: service,
    type: 'daily_office',
    readings: [
      reading(`Psalms 120,  121 ${service}`, '30', 0),
      reading('Psalm 78:1-18', '60', 0),
      reading('Sirach 11'),
    ],
  }));
  services.push({
    name: commemoration(commemorations[0]).name,
    type: 'mass',
    collects: ['The collect.'],
    readings: [],
  });
  return {
    calendarDate: {
      commemorations: commemorations.map(commemoration),
      evening_commemorations: evening.map(commemoration),
    },
    services: Object.fromEntries(services.map((s) => [s.name, s])),
  };
}

const context = (date, lectionary, more = {}) => ({
  date,
  settings: {
    alternative_lectionaries: 'on',
    morning_evening_prayer_lectionary: lectionary,
  },
  translation: 'esv',
  psalms: 'contemporary',
  style: 'whole_verse',
  apiUrl: 'https://api.test/',
  ...more,
});

const citations = (service, length = 'full') =>
  service.readings.map((r) => r[length].citation);

beforeEach(() => {
  window.fetch = vi.fn(async (url) => ({
    ok: true,
    json: async () =>
      url.includes('/psalms/')
        ? {
            verses: [1, 2, 3].map((number) => ({
              number,
              first_half: `first <${number}>`,
              second_half: `second ${number}`,
              first_half_tle: `old ${number}`,
              second_half_tle: `olde ${number}`,
            })),
          }
        : { text: 'text', html: `<p>${decodeURIComponent(url)}</p>` },
  }));
});

describe('Readings page lectionary stand-in', () => {
  const monday = new Date(2026, 11, 7);

  it('leaves the 2019 lectionary, and a server that names its own', async () => {
    const data = live();
    for (const settings of [
      {},
      { morning_evening_prayer_lectionary: '1945' },
      {
        alternative_lectionaries: 'on',
        morning_evening_prayer_lectionary: '2019',
      },
    ])
      expect(
        await withReadingsLectionary(data, context(monday, '', { settings }))
      ).toBe(data);
    data.services['Morning Prayer'].lectionary = null;
    data.services.Monday.lectionary = null;
    expect(await withReadingsLectionary(data, context(monday, '1945'))).toBe(
      data
    );
    expect(window.fetch).not.toHaveBeenCalled();
  });

  it('gives the 1945 lectionary, and keeps the Eucharist', async () => {
    // As the server's test_older_lectionary_and_scripture_text.
    const { services } = await withReadingsLectionary(
      live(),
      context(new Date(2026, 10, 29), '1945')
    );
    expect(Object.keys(services)).toEqual([
      'Morning Prayer',
      'Evening Prayer',
      'Monday',
    ]);
    const morning = services['Morning Prayer'];
    expect(morning.lectionary).toBe('1928 Prayer Book Lectionary (1945)');
    expect(morning.imitated).toBe(true);
    expect(citations(morning)).toEqual([
      'Psalm 50',
      'Malachi 3:1-6, 4:4-6',
      'Luke 1:5-25',
    ]);
    expect(morning.readings[2].full.text).toContain('Luke 1:5-25');
    expect(services.Monday.lectionary).toBe(
      '1928 Prayer Book Epistles and Gospels'
    );
  });

  it('gives two or three lessons of the 1979 lectionary', async () => {
    for (const [table, count] of [
      ['1979-2', 3],
      ['1979-3', 4],
    ]) {
      const { services } = await withReadingsLectionary(
        live(),
        context(monday, table)
      );
      const morning = services['Morning Prayer'];
      expect(morning.lectionary).toBe('1979 Daily Office Lectionary');
      expect(morning.readings).toHaveLength(count);
      expect(morning.readings.every((r) => r.full.cycle === null)).toBe(true);
    }
  });

  it('reads the monthly Psalter with the 1928 table, and lists Psalm 95', async () => {
    const { services } = await withReadingsLectionary(
      live(),
      context(new Date(2027, 0, 25), '1928')
    );
    const { full } = services['Evening Prayer'].readings[0];
    expect(full.citation).toBe('Psalms 120,  121 Evening Prayer');
    expect(full.cycle).toBeNull();
    const lent = await withReadingsLectionary(
      live(),
      context(new Date(2027, 2, 19), '1945')
    );
    expect(citations(lent.services['Morning Prayer'])[0]).toBe(
      'Psalms 95, 141:1-4, 146'
    );
  });

  it('joins a lesson in two books', async () => {
    const { services } = await withReadingsLectionary(
      live(),
      context(new Date(2027, 0, 13), '1928')
    );
    expect(citations(services['Evening Prayer'])[1]).toBe(
      'I Kings 22:51-53; II Kings 1'
    );
  });

  it('has one service for each Office on a holy day, and names an eve', async () => {
    const andrew = 'Andrew the Apostle';
    const data = live(` (${andrew})`, [andrew]);
    data.services['Morning Prayer (Sequential)'] = {
      name: 'Morning Prayer (Sequential)',
      type: 'daily_office',
      readings: [],
    };
    const day = await withReadingsLectionary(
      data,
      context(new Date(2027, 10, 30), '1945')
    );
    expect(Object.keys(day.services)).toEqual([
      `Morning Prayer (${andrew})`,
      `Evening Prayer (${andrew})`,
      andrew,
    ]);
    const eve = await withReadingsLectionary(
      live('', ['Monday'], [`Eve of ${andrew}`]),
      context(new Date(2027, 10, 29), '1945')
    );
    expect(Object.keys(eve.services).slice(0, 2)).toEqual([
      'Morning Prayer',
      `Evening Prayer (Eve of ${andrew})`,
    ]);
  });

  it('sets the psalms as the server does', async () => {
    const text = async (more) => {
      const { services } = await withReadingsLectionary(
        live(),
        context(new Date(2026, 10, 29), '1945', more)
      );
      return services['Morning Prayer'].readings[0].full.text;
    };
    const whole = await text({});
    expect(whole).toContain("<div class='psalm'><h3>50</h3>");
    expect(whole).toContain('first &lt;1&gt; <span');
    expect(whole).toContain('<strong>second 2</strong>');
    expect(await text({ psalms: 'traditional' })).toContain('olde 3');
    const half = await text({ style: 'half_verse' });
    expect(half).toContain('<strong>second 1</strong>');
    expect(await text({ style: 'unison' })).not.toContain('<strong>');
  });

  it('says so where a text cannot be loaded', async () => {
    window.fetch = vi.fn(async () => ({ ok: false, status: 503 }));
    const { services } = await withReadingsLectionary(
      live(),
      context(new Date(2027, 5, 14), '1945')
    );
    for (const { full } of services['Morning Prayer'].readings.slice(1))
      expect(full.text).toContain('could not be loaded');
  });

  it('gives the Eucharist the readings of the same Prayer Book', async () => {
    const sunday = {
      name: 'Proper 23',
      rank: { name: 'SUNDAY' },
      date_string: null,
    };
    const paulinus = {
      name: 'Paulinus',
      rank: { name: 'COMMEMORATION_ANGLICAN' },
      date_string: 'October 10',
    };
    const { services } = await withReadingsLectionary(
      live('', ['Monday', paulinus, sunday]),
      context(new Date(2027, 9, 10), '1979-2')
    );
    expect(Object.keys(services).slice(2)).toEqual([
      'Paulinus (I) ',
      'Paulinus (II) ',
      'Proper 23',
      'Monday',
    ]);
    const mass = services['Proper 23'];
    expect(mass).toMatchObject({
      type: 'mass',
      rank: 'SUNDAY',
      lectionary: '1979 Eucharistic Lectionary',
      imitated: true,
    });
    expect(citations(mass)).toEqual([
      'Amos 5:6-7, 10-15',
      'Psalm 90',
      'Hebrews 3:1-6',
      'Mark 10:17-31',
    ]);
    expect(citations(mass, 'abbreviated')[1]).toBe('Psalm 90:1-8, 12');
    expect(mass.readings.map((r) => r.full.name)).toEqual([
      'The First Lesson',
      'The Psalm',
      'The Second Lesson',
      'The Gospel',
    ]);
    expect(services.Monday.collects).toEqual(['The collect.']);
  });

  it('keeps a feast that the calendar moves, and offices named already', async () => {
    const data = live('', ['Andrew the Apostle']);
    data.services['Morning Prayer'].lectionary = 'named';
    const { services } = await withReadingsLectionary(
      data,
      context(new Date(2026, 11, 1), '1945')
    );
    expect(services['Morning Prayer'].lectionary).toBe('named');
    const andrew = services['Andrew the Apostle'];
    expect(citations(andrew)).toEqual(['Romans 10:9-21', 'Matthew 4:18-22']);
    expect(andrew.readings[0].full.name).toBe('The Epistle');
  });
});
