// TEST SITE ONLY (see lectionary1979Fallback.js).
import { describe, expect, it } from 'vitest';
import {
  announcement,
  appointed,
  passage,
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
});
