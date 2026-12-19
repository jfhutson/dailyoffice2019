// TEST SITE ONLY (see historicLectionariesFallback.js).
import { describe, expect, it, vi } from 'vitest';
import {
  appointed,
  feastsFromCalendar,
  key,
  serverHasHistoricLectionaries,
  withHistoricLectionaries,
  withHistoricLectionarySettings,
} from '@/helpers/historicLectionariesFallback';
import { withLectionarySettings } from '@/helpers/lectionary1979Fallback';

const date = (y, m, d) => new Date(Date.UTC(y, m - 1, d));
const lessons = (...args) => appointed(...args).lessons.map((l) => l[0]);

describe('older lectionaries stand-in', () => {
  it('follows the older church year, as the server does', () => {
    expect(key('1945', date(2027, 2, 10))).toEqual([
      'Quinquagesima',
      'Wednesday',
    ]);
    expect(key('1945', date(2027, 1, 8))).toEqual(['Christmas', 'Jan 8']);
    expect(key('1928', date(2027, 1, 8))).toEqual(['Epiphany', 'Friday']);
    expect(key('1945', date(2027, 9, 15))).toEqual([
      'Autumn Ember',
      'Wednesday',
    ]);
    expect(key('1928', date(2027, 9, 15))).toEqual(['Trinity 16', 'Wednesday']);
    expect(key('1945', date(2038, 11, 7))).toEqual([
      'Before Advent 3',
      'Sunday',
    ]);
    // The 25th Sunday after Trinity reads an omitted Sunday after the Epiphany.
    expect(lessons('1928', date(2027, 11, 14), 'mp')).toEqual([
      'Daniel 3:8-30',
      'Mark 10:46-52',
    ]);
  });

  it('appoints psalms and lessons, with the 1928 table’s Proper and Sunday Psalms', () => {
    const advent = appointed('1945', date(2026, 11, 29), 'mp');
    expect(advent.psalms).toBe('50');
    expect(advent.lessons).toEqual([['Malachi 3:1-6, 4:4-6'], ['Luke 1:5-25']]);
    expect(appointed('1928', date(2027, 2, 10), 'ep').psalms).toBe(
      '102,130,143'
    );
    expect(appointed('1928', date(2027, 1, 24), 'mp').psalmsFrom).toBe(
      'Psalms for the Sundays'
    );
    expect(appointed('1928', date(2027, 1, 25), 'mp').psalms).toBeNull();
    expect(appointed('1928', date(2027, 1, 13), 'ep').lessons[0]).toEqual([
      'I Kings 22:51-53',
      'II Kings 1',
    ]);
  });

  it('keeps holy days and eves by the BCP 2019 calendar', () => {
    const calendar = feastsFromCalendar({
      commemorations: [{ name: 'Thursday' }],
      evening_commemorations: [{ name: 'Eve of Andrew the Apostle' }],
    });
    expect(calendar).toEqual({ feast: null, eveningFeast: 'Nov 30' });
    expect(
      appointed('rec-2005', date(2027, 11, 29), 'ep', calendar).title
    ).toBe('Eve of Saint Andrew');
    const july4 = feastsFromCalendar({
      commemorations: [{ name: 'Independence Day (United States)' }],
    });
    expect(lessons('1945', date(2026, 7, 4), 'mp', july4)[1]).toBe(
      'John 8:31-36'
    );
  });

  it('adds the choices and setting only until the server has them', () => {
    const daily = { site: 1, setting_type: 1 };
    const psalter = {
      ...daily,
      name: 'psalter',
      uuid: 'p',
      order: 4,
      setting_string_order: 3,
      options: [{ value: '60' }, { value: '30' }],
    };
    const added = withHistoricLectionarySettings(
      withLectionarySettings([psalter])
    );
    const morning = added.find((s) => s.name === 'morning_prayer_lectionary');
    expect(morning.options.map((o) => [o.value, o.abbreviation])).toEqual([
      ['2019', 'A'],
      ['1979-2', 'B'],
      ['1979-3', 'C'],
      ['rec-2005', 'D'],
      ['1945', 'E'],
      ['1928', 'F'],
    ]);
    const names = added.map((s) => s.name);
    expect(names.indexOf('historic_lectionary_psalms')).toBe(
      names.indexOf('lectionary_1979_psalms') + 1
    );
    // Run again (settings reloaded): no duplicates.
    const again = withHistoricLectionarySettings(added);
    expect(
      again.filter((s) => s.name === 'historic_lectionary_psalms')
    ).toHaveLength(1);
    expect(
      again.find((s) => s.name === 'evening_prayer_lectionary').options
    ).toHaveLength(6);
    const server = [
      ...added,
      { name: 'historic_lectionary_psalms', uuid: 'real', options: [] },
    ];
    expect(serverHasHistoricLectionaries(server)).toBe(true);
    expect(withHistoricLectionarySettings(server)).toBe(server);
  });

  const officeModules = () => [
    {
      name: 'Psalms',
      lines: [
        { content: 'Psalm 1', line_type: 'heading' },
        { content: '', line_type: 'spacer' },
        { content: 'Glory be to the Father', line_type: 'congregation' },
      ],
    },
    { name: 'First Reading', lines: [{ content: 'The First Lesson' }] },
    { name: 'Second Reading', lines: [{ content: 'The Second Lesson' }] },
    { name: 'Second Canticle', lines: [] },
    { name: 'Third Reading', lines: [{ content: 'Mass reading' }] },
  ];
  const office = (name, settings, when = new Date(2026, 10, 29)) => ({
    office: name,
    date: when,
    settings,
    apiUrl: 'https://api.example/',
    available: [],
  });

  it('swaps the lessons and psalms at the offices that choose a table', async () => {
    const fetch = vi.fn(async (url) => ({
      ok: true,
      json: async () =>
        url.includes('/psalms/')
          ? { latin_title: '', verses: [] }
          : { html: '<p>Text</p>', text: 'Text' },
    }));
    vi.stubGlobal('fetch', fetch);
    window.fetch = fetch;
    const settings = {
      alternative_lectionaries: 'on',
      morning_prayer_lectionary: '1945',
      evening_prayer_lectionary: '2019',
      historic_lectionary_psalms: 'table',
    };
    const morning = await withHistoricLectionaries(
      officeModules(),
      office('morning_prayer', settings)
    );
    expect(morning.map((m) => m.name)).not.toContain('Third Reading');
    expect(morning[1].lines[1].content).toBe('Malachi 3:1-6, 4:4-6');
    expect(morning[0].lines.map((l) => l.content)).toEqual([
      'The Psalm Appointed',
      '1928 Prayer Book Lectionary (1945)',
      'Psalm 50',
      '',
      '',
      'Glory be to the Father',
    ]);
    expect(
      await withHistoricLectionaries(
        officeModules(),
        office('evening_prayer', settings)
      )
    ).toBeNull();
    // The Psalter Cycle keeps the server's psalms.
    const cycle = await withHistoricLectionaries(
      officeModules(),
      office('morning_prayer', {
        ...settings,
        historic_lectionary_psalms: 'cycle',
      })
    );
    expect(cycle[0].lines[0].content).toBe('Psalm 1');
    // The 1928 table on a day without psalms: the monthly Psalter.
    const monthly = await withHistoricLectionaries(
      officeModules(),
      office(
        'evening_prayer',
        { ...settings, evening_prayer_lectionary: '1928' },
        new Date(2027, 0, 25)
      )
    );
    expect(monthly[0].lines[1].content).toBe('Thirty Day Cycle');
    expect(monthly[0].lines[2].content).toBe('Psalm 119:73-104');
    expect(
      await withHistoricLectionaries(officeModules(), {
        ...office('morning_prayer', settings),
        available: [{ name: 'historic_lectionary_psalms', uuid: 'real' }],
      })
    ).toBeNull();
    vi.unstubAllGlobals();
  });
});
