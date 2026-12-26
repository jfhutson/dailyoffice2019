// TEST SITE ONLY (see historicLectionariesFallback.js).
import { describe, expect, it, vi } from 'vitest';
import {
  appointed,
  feastsFromCalendar,
  historicPsalms,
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

  it('keeps a holy day’s own lessons and psalms when the calendar moves it', () => {
    // In 2026 the Sunday moves St. John to December 28 and the Holy Innocents to the 29th; in 2027 St. Stephen too.
    const moved = [
      [date(2026, 12, 28), 'john, apostle and evangelist', 27],
      [date(2026, 12, 29), 'the holy innocents', 28],
      [date(2027, 12, 27), 'stephen, deacon and martyr', 26],
      [date(2027, 12, 28), 'john, apostle and evangelist', 27],
    ];
    for (const table of ['rec-2005', '1945', '1928'])
      for (const [on, name, own] of moved)
        for (const office of ['mp', 'ep']) {
          const kept = feastsFromCalendar({ commemorations: [{ name }] });
          const result = appointed(table, on, office, kept);
          expect(result.lessons).toEqual(
            appointed(table, date(2028, 12, own), office).lessons
          );
          expect(result.occasion).toBe('feast');
        }
    expect(
      appointed('1945', date(2026, 12, 28), 'mp', { feast: 'Dec 27' }).psalms
    ).toBe('23,24');
    // The Annunciation fell in Holy Week in 2024.
    expect(appointed('1928', date(2024, 3, 25), 'mp').psalms).toBeNull();
    expect(
      appointed('1928', date(2024, 4, 8), 'mp', { feast: 'Mar 25' }).psalms
    ).toBe('89:1-30');
    expect(appointed('1928', date(2024, 12, 25), 'mp').psalms).toBe('19,45,85');
  });

  it('reads the lessons for a condition when it applies', () => {
    const second = (table, d, office, feasts) =>
      lessons(table, d, office, feasts)[1];
    const purification = { feast: 'Feb 2' };
    for (const table of ['rec-2005', '1945']) {
      expect(second(table, date(2028, 2, 2), 'mp', purification)).toBe(
        'Galatians 4:1-7'
      );
      // After Septuagesima.
      expect(second(table, date(2027, 2, 2), 'mp', purification)).toBe(
        'Romans 8:14-21'
      );
      // Before Trinity III.
      expect(second(table, date(2025, 6, 29), 'mp', { feast: 'Jun 29' })).toBe(
        'Acts 3'
      );
    }
    expect(lessons('1945', date(2030, 1, 13), 'mp')[0]).toBe('Isaiah 60:10-22');
    expect(lessons('1945', date(2031, 1, 12), 'mp')[0]).toBe('Isaiah 60:1-9');
  });

  it('numbers the psalms as the psalter of the translation does', () => {
    const morning = (translation) =>
      historicPsalms(['74:12-24', '75'], translation);
    expect(morning('contemporary')).toEqual([
      { number: 74, from: 11, to: 23 },
      { number: 75 },
    ]);
    expect(morning('traditional')[0]).toEqual({ number: 74, from: 12, to: 24 });
  });

  it('adds the choices only until the server has them', () => {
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
    const lectionary = (settings) =>
      settings.find((s) => s.name === 'morning_evening_prayer_lectionary');
    expect(
      lectionary(added).options.map((o) => [o.value, o.abbreviation])
    ).toEqual([
      ['2019', 'A'],
      ['1979-2', 'B'],
      ['1979-3', 'C'],
      ['rec-2005', 'D'],
      ['1945', 'E'],
      ['1928', 'F'],
    ]);
    // Run again (settings reloaded): no duplicates.
    const again = withHistoricLectionarySettings(added);
    expect(again).toHaveLength(added.length);
    expect(lectionary(again).options).toHaveLength(6);
    const server = [
      psalter,
      {
        name: 'morning_evening_prayer_lectionary',
        uuid: 'real',
        options: [{ uuid: 'o', value: 'rec-2005' }],
      },
    ];
    expect(serverHasHistoricLectionaries(added)).toBe(false);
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

  it('swaps the lessons and psalms when a table is chosen', async () => {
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
      morning_evening_prayer_lectionary: '1945',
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
        office('evening_prayer', {
          ...settings,
          morning_evening_prayer_lectionary: '2019',
        })
      )
    ).toBeNull();
    // The 1928 table on a day without psalms: the monthly Psalter.
    const monthly = await withHistoricLectionaries(
      officeModules(),
      office(
        'evening_prayer',
        { ...settings, morning_evening_prayer_lectionary: '1928' },
        new Date(2027, 0, 25)
      )
    );
    expect(monthly[0].lines[1].content).toBe('Thirty Day Cycle');
    expect(monthly[0].lines[2].content).toBe('Psalm 119:73-104');
    expect(
      await withHistoricLectionaries(officeModules(), {
        ...office('morning_prayer', settings),
        available: [
          {
            name: 'morning_evening_prayer_lectionary',
            uuid: 'real',
            options: [{ uuid: 'o', value: 'rec-2005' }],
          },
        ],
      })
    ).toBeNull();
    vi.unstubAllGlobals();
  });
});
