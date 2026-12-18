// TEST SITE ONLY (see middayReadingsFallback.js). As office/test_midday_readings.py.
import { describe, expect, it } from 'vitest';
import {
  aelfricPassage,
  aelfricSupplement,
} from '@/helpers/middayReadingsFallback';

describe('Saint Aelfric Customary Midday readings', () => {
  it('divides the short passages across the week', () => {
    const week = [3, 4, 5, 6, 7, 8, 9].map((d) =>
      aelfricPassage(`2027-01-0${d}`)
    );
    expect(week).toEqual([
      'john',
      'corinthians',
      'corinthians',
      'corinthians',
      'malachi',
      'malachi',
      'john',
    ]);
  });

  it('reads the Supplemental Lectionary by date', () => {
    expect(aelfricSupplement('2027-01-02')).toEqual(['Wisdom 12']);
    expect(aelfricSupplement('2027-02-03')).toEqual(['I Esdras 1:46-58']);
    expect(aelfricSupplement('2026-12-29')).toEqual([
      'Letter of Jeremiah 1-40',
    ]);
    expect(aelfricSupplement('2027-01-27')).toEqual([]);
    expect(aelfricSupplement('2028-02-29')).toEqual([]);
  });

  it('puts the moveable holy days first', () => {
    expect(aelfricSupplement('2027-02-10')).toEqual(['Hebrews 12:3-17']);
    expect(aelfricSupplement('2027-03-26')).toEqual(['Genesis 22:1-18']);
    expect(aelfricSupplement('2027-03-28')).toEqual(['Exodus 12:1-28']);
    expect(aelfricSupplement('2027-05-06')).toEqual(['Daniel 7:9-14']);
    expect(aelfricSupplement('2027-05-18')).toEqual(['Joel 2:21-32']);
  });
});
