// TEST SITE ONLY (see middayPsalmsFallback.js). As office/test_midday_psalms.py.
import { describe, expect, it } from 'vitest';
import {
  adventSunday,
  aelfricPsalms,
  middayPsalms,
} from '@/helpers/middayPsalmsFallback';

const aelfric = (date, rank = null, ...ranks) =>
  aelfricPsalms(date, rank, rank ? [rank, ...ranks] : ranks);

describe('Saint Aelfric Customary Midday psalms', () => {
  it('follows the week of Advent', () => {
    expect(aelfric('2026-11-29')).toBe('124,126');
    expect(aelfric('2026-11-30', 'ADVENT_FERIA')).toBe('19');
    expect(aelfric('2026-12-07')).toBe('119:81-96');
    expect(aelfric('2026-12-14')).toBe('19');
    expect(aelfric('2026-12-18', 'EMBER_DAY')).toBe('119:49-64');
  });

  it('gives holy days the Psalms of Ascent', () => {
    expect(aelfric('2026-12-21', 'ADVENT_FERIA')).toBe('119:81-96');
    expect(aelfric('2026-12-21', 'HOLY_DAY')).toBe('128');
    expect(aelfric('2027-08-06', 'HOLY_DAY')).toBe('125');
    expect(aelfric('2027-01-06', 'PRINCIPAL_FEAST')).toBe('123');
  });

  it('keeps Christmas, Lent, Easter and Whitsun', () => {
    expect(aelfric('2026-12-25')).toBe('125');
    expect(aelfric('2026-12-27')).toBe('120');
    expect(aelfric('2027-01-02')).toBe('126');
    expect(aelfric('2027-01-03')).toBe('127');
    expect(aelfric('2027-02-10')).toBe('119:17-32');
    expect(aelfric('2027-02-15')).toBe('19');
    expect(aelfric('2027-02-22')).toBe('119:81-96');
    expect(aelfric('2027-03-22')).toBe('119:81-96');
    expect(aelfric('2027-03-25')).toBe('119:129-144');
    expect(aelfric('2027-03-28', 'PRINCIPAL_FEAST')).toBe('120');
    expect(aelfric('2027-04-04')).toBe('127');
    expect(aelfric('2027-05-03', 'ROGATION_DAY')).toBe('119:81-96');
    expect(aelfric('2027-05-16', 'PRINCIPAL_FEAST')).toBe('120');
    expect(aelfric('2027-05-18')).toBe('122');
    expect(aelfric('2027-05-19', 'EMBER_DAY')).toBe('119:17-32');
  });

  it('uses a psalm a day at other times', () => {
    const week = [10, 11, 12, 13, 14, 15, 16].map((d) =>
      aelfric(`2027-01-${d}`)
    );
    expect(week).toEqual([
      '67',
      '119:105-112',
      '121',
      '124',
      '126',
      '130',
      '19',
    ]);
    expect(aelfric('2027-05-23', 'PRINCIPAL_FEAST')).toBe('120');
    expect(aelfric('2027-05-24')).toBe('119:105-112');
    expect(aelfric('2027-02-09')).toBe('121');
  });

  it('finds the First Sunday of Advent', () => {
    expect(adventSunday(2022).toISOString().slice(0, 10)).toBe('2022-11-27');
    expect(adventSunday(2023).toISOString().slice(0, 10)).toBe('2023-12-03');
    expect(adventSunday(2026).toISOString().slice(0, 10)).toBe('2026-11-29');
  });

  it('waits for the setting', () => {
    const day = {
      commemorations: [
        { rank: { name: 'LESSER_FEAST' } },
        { rank: { name: 'EMBER_DAY' } },
      ],
    };
    const on = {
      alternative_lectionaries: 'on',
      midday_prayer_psalms: 'aelfric',
    };
    expect(middayPsalms(on, '2027-09-22', day)).toMatch(/^119:/);
    expect(
      middayPsalms(
        { ...on, alternative_lectionaries: 'off' },
        '2027-09-22',
        day
      )
    ).toBeNull();
    expect(
      middayPsalms({ ...on, midday_prayer_psalms: '2019' }, '2027-09-22', day)
    ).toBeNull();
  });
});
