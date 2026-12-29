import { describe, expect, it } from 'vitest';
import { withSaintAtMorningPrayer } from './saintAtMorningPrayerFallback';

const c = (name, rank, precedence) => ({
  name,
  rank: { name: rank, precedence },
});
const BECKET = c('Thomas Becket', 'COMMEMORATION_ANGLICAN', 8);
const TUESDAY = c('Tuesday', 'FERIA', 9);
const JOHN = c('John', 'HOLY_DAY', 3);

const reading = (reading_number, name, citation) => {
  const format = { reading_number, name, citation, text: citation };
  return { full: format, abbreviated: format };
};
const service = (name, type, readings, more = {}) => ({
  name,
  type,
  collects: ['A collect'],
  readings,
  ...more,
});
const mass = (gospel) => [
  reading(1, 'The First Lesson', 'Jeremiah 15:15-21'),
  reading(2, 'The Psalm', 'Psalms 34'),
  reading(3, 'The Second Lesson', 'Revelation 7:9-17'),
  reading(3, 'The Second Lesson', 'Acts 20:24-35'),
  reading(4, 'The Gospel', gospel),
];

function day(commemorations, eucharists) {
  const services = [
    service('Morning Prayer', 'daily_office', [reading(1, 'x', 'Wisdom 9')]),
    service('Evening Prayer', 'daily_office', [reading(1, 'x', 'Song 6')]),
    ...(eucharists || [
      service('Thomas Becket', 'mass', mass('Luke 12:4-12')),
      service('Tuesday', 'mass', mass('John 1:1-18')),
    ]),
  ];
  return {
    calendarDate: { commemorations },
    services: Object.fromEntries(services.map((s) => [s.name, s])),
  };
}

const context = (settings = {}, date = new Date(2026, 11, 29)) => ({
  date,
  settings: { lectionary: 'mass-readings', ...settings },
});
const shown = ({ readings }) =>
  readings.map(({ full }) => [full.reading_number, full.name, full.citation]);

describe('a lesser saint at Morning Prayer on the Readings page', () => {
  it('has the saint’s psalm and lessons, as the Office', () => {
    const data = day([BECKET, TUESDAY]);
    for (const lectionary of ['mass-readings', 'mass-readings-holy-days']) {
      const { services } = withSaintAtMorningPrayer(
        data,
        data,
        context({ lectionary })
      );
      expect(Object.keys(services)).toEqual([
        'Morning Prayer (Thomas Becket)',
        'Evening Prayer',
        'Thomas Becket',
        'Tuesday',
      ]);
      const morning = services['Morning Prayer (Thomas Becket)'];
      expect(morning).toMatchObject({ type: 'daily_office', imitated: true });
      expect(shown(morning)).toEqual([
        [0, 'The Psalm', 'Psalms 34'],
        [1, 'The First Lesson', 'Jeremiah 15:15-21'],
        [2, 'The Second Lesson', 'Revelation 7:9-17'],
        [3, 'The Third Lesson', 'Luke 12:4-12'],
      ]);
      // The Eucharist's own stay as they were.
      expect(services['Thomas Becket']).toBe(data.services['Thomas Becket']);
    }
  });

  it('has the set of the 1979 common whose turn it is', () => {
    const lectionary = '1979 Eucharistic Lectionary';
    const sets = ['I', 'II', 'III'].map((n) =>
      service(`Thomas Becket (${n}) `, 'mass', mass(`Gospel ${n}`), {
        lectionary,
      })
    );
    const data = day([BECKET, TUESDAY], sets);
    const live = day([BECKET, TUESDAY]);
    const on = (table, year) =>
      withSaintAtMorningPrayer(
        data,
        live,
        context(
          {
            alternative_lectionaries: 'on',
            morning_evening_prayer_lectionary: table,
          },
          new Date(year, 11, 29)
        )
      ).services['Morning Prayer (Thomas Becket)'];
    const gospels = [2026, 2027, 2028].map(
      (year) => shown(on('1979-2', year)).at(-1)[2]
    );
    // December 29 is the 364th day of a leap year: 2026 + 364 = 2390, 2 mod 3.
    expect(gospels).toEqual(['Gospel III', 'Gospel I', 'Gospel II']);
    expect(on('1979-2', 2026).lectionary).toBe(lectionary);
    // With the older lectionaries the Office has the 2019 Eucharist.
    expect(shown(on('1928', 2026)).at(-1)[2]).toBe('Luke 12:4-12');
    expect(on('1928', 2026).lectionary).toBeNull();
  });

  it('leaves the weekday, feasts, Sundays and the other setting', () => {
    const same = (data, ctx = context()) =>
      expect(withSaintAtMorningPrayer(data, data, ctx)).toBe(data);
    same(day([TUESDAY]));
    same(day([JOHN, BECKET]));
    same(day([BECKET]), context({ lectionary: 'daily-office-readings' }));
    same(day([BECKET]), context({ lectionary: undefined }));
    same(day([BECKET], []));
    same({});
  });

  it('leaves a server that has the feature', () => {
    const data = day([BECKET, TUESDAY]);
    data.services['Morning Prayer (Thomas Becket)'] = service(
      'x',
      'daily_office',
      []
    );
    expect(withSaintAtMorningPrayer(data, data, context())).toBe(data);
  });
});
