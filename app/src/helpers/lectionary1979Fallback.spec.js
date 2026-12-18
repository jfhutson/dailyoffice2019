// TEST SITE ONLY (see lectionary1979Fallback.js).
import { describe, expect, it } from 'vitest';
import {
  announcement,
  appointed,
  FEASTS_2019,
  feastsFromCalendar,
  middayPassages,
  passage,
  withLectionary1979,
  serverHasLectionary,
  withLectionarySettings,
} from '@/helpers/lectionary1979Fallback';
import lectionaryData from '../../../site/office/data/lectionary_1979.json';

const date = (y, m, d) => new Date(Date.UTC(y, m - 1, d));

describe('1979 lectionary stand-in', () => {
  it('appoints the lessons by the rubric', () => {
    const mp = appointed(date(2026, 12, 17), 'mp').lessons.map((c) =>
      passage(c)
    );
    const ep = appointed(date(2026, 12, 17), 'ep').lessons.map((c) =>
      passage(c)
    );
    expect(mp).toEqual(['Isaiah 9:18-10:4', 'II Peter 2:10-16']);
    expect(ep).toEqual(['Zechariah 4:1-14', 'Matthew 3:1-12']);
  });

  it('names every 1979 holy day by its BCP 2019 calendar name', () => {
    const named = new Set(Object.values(FEASTS_2019));
    const days = lectionaryData.holy_days
      .filter((e) => e.day && !e.title.startsWith('Eve of'))
      .map((e) => e.day);
    expect(days.filter((d) => !named.has(d))).toEqual([]);
  });

  it('keeps holy days as the BCP 2019 calendar does', () => {
    const day = (primary, evening = primary) =>
      feastsFromCalendar({
        commemorations: [{ name: primary }],
        evening_commemorations: [{ name: evening }],
      });
    const title = (d, office, calendar) =>
      appointed(d, office, false, calendar).title;
    // Stephen falls on a Sunday in 2027; the calendar moves him to Monday.
    expect(
      title(date(2027, 12, 26), 'mp', day('The First Sunday of Christmas'))
    ).not.toMatch(/Stephen/);
    expect(
      title(date(2027, 12, 27), 'mp', day('Stephen, Deacon and Martyr'))
    ).toBe('Saint Stephen, Deacon and Martyr');
    // The Annunciation transferred out of Holy Week and Easter Week.
    const annunciation =
      'The Annunciation of our Lord Jesus Christ to the Virgin Mary';
    expect(title(date(2027, 3, 25), 'mp', day('Maundy Thursday'))).not.toMatch(
      /Annunciation/
    );
    expect(title(date(2027, 4, 5), 'mp', day(annunciation))).toMatch(
      /Annunciation/
    );
    // Its eve, kept when the calendar keeps it.
    expect(
      title(
        date(2026, 3, 24),
        'ep',
        day('Tuesday after the Fifth Sunday in Lent', `Eve of ${annunciation}`)
      )
    ).toBe('Eve of the Annunciation');
    // A saint's day the calendar gives way to a Sunday.
    expect(
      title(
        date(2027, 7, 25),
        'mp',
        day('The Tenth Sunday after Pentecost (Proper 12)')
      )
    ).not.toMatch(/James/);
    expect(
      title(date(2026, 11, 26), 'mp', day('Thanksgiving Day (United States)'))
    ).toBe('Thanksgiving Day');
  });

  it('reads all three lessons with the Two Year cycle', () => {
    const lessons = appointed(date(2026, 12, 17), 'ep', true).lessons;
    expect(lessons.map((c) => passage(c))).toEqual([
      'Isaiah 9:18-10:4',
      'II Peter 2:10-16',
      'Matthew 3:1-12',
    ]);
  });

  it('announces readings as the server does', () => {
    expect(announcement('II Peter 2:10-16')).toBe(
      'A reading from the Second Epistle of St. Peter, beginning with the second chapter, the tenth verse'
    );
    expect(announcement('Jude 17-25')).toBe(
      'A reading from the Epistle of St. Jude, beginning with the seventeenth verse'
    );
    expect(announcement('Psalms 119:145-176')).toContain(
      'one hundred and nineteenth'
    );
  });

  it('adds the settings only until the server has them', () => {
    const psalter = { name: 'psalter', uuid: 'p', options: [{ value: '60' }] };
    const added = withLectionarySettings([psalter]);
    expect(added.map((s) => s.name)).toEqual([
      'psalter',
      'daily_office_lectionary',
    ]);
    expect(serverHasLectionary(added)).toBe(false);
    const server = [
      psalter,
      { name: 'daily_office_lectionary', uuid: 'x', options: [] },
    ];
    expect(serverHasLectionary(server)).toBe(true);
    expect(withLectionarySettings(server)).toBe(server);
  });

  it('appoints the supplementary Midday readings', () => {
    expect(middayPassages(date(2026, 12, 17))).toEqual(['II Esdras 2:48-3:36']);
    expect(middayPassages(date(2026, 12, 31))).toEqual([
      'Luke 2:1-21',
      'II Esdras 7:1-18',
    ]);
    expect(middayPassages(date(2026, 12, 20))).toEqual([]); // Sunday
    expect(middayPassages(date(2028, 2, 14))).toEqual([]); // 6 Epiphany
  });

  it('announces the Apocrypha read at Midday', () => {
    expect(announcement('Tobit 1')).toBe(
      'A reading from the Book of Tobit, beginning with the first chapter, the first verse'
    );
    expect(announcement('Prayer of Manasseh 1-15')).toBe(
      'A reading from Prayer of Manasseh, beginning with the first verse'
    );
  });

  it('swaps the Midday reading only with the 1979 lectionary', async () => {
    const modules = [
      { name: 'Psalms', lines: [] },
      { name: 'Scripture', lines: [{ content: 'JOHN 12:31-32' }] },
    ];
    const settings = { daily_office_lectionary: '1979' };
    const swapped = await withLectionary1979(modules, {
      office: 'midday_prayer',
      date: new Date(2026, 11, 17),
      settings,
      available: [],
    });
    const lines = swapped[1].lines.map((l) => l.content);
    expect(lines[0]).toBe('The Reading');
    expect(lines[1]).toBe('II Esdras 2:48-3:36');
    expect(lines).toContain(
      'The text of this reading is not yet available here.'
    );
    expect(
      await withLectionary1979(modules, {
        office: 'midday_prayer',
        date: new Date(2026, 11, 20),
        settings,
        available: [],
      })
    ).toBeNull();
    expect(
      await withLectionary1979(modules, {
        office: 'midday_prayer',
        date: new Date(2026, 11, 17),
        settings: { daily_office_lectionary: '2019' },
        available: [],
      })
    ).toBeNull();
  });
});
