// TEST SITE ONLY (see lectionary1979Fallback.js).
import { describe, expect, it } from 'vitest';
import {
  announcement,
  appointed,
  middayPassages,
  passage,
  withLectionary1979,
  serverHasLectionary,
  withLectionarySettings,
} from '@/helpers/lectionary1979Fallback';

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
