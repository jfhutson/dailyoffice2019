import { describe, expect, it } from 'vitest';
import {
  differs,
  mergeSettings,
  plainValues,
  stampChanges,
} from '@/helpers/syncedSettings';

const PSALTER = 'settings.psalter';

function merge({ local, base = {}, remote, changedAt = 100 }) {
  return mergeSettings({
    local,
    base,
    remote,
    changed: stampChanges(local, base, {}, changedAt),
  });
}

describe('mergeSettings', () => {
  it('puts everything in an empty account', () => {
    const result = merge({ local: { [PSALTER]: '30' }, remote: null });
    expect(result.upload).toEqual({ [PSALTER]: { v: '30', t: 100 } });
    expect(result.apply).toEqual({});
    expect(result.base).toEqual({ [PSALTER]: '30' });
  });

  it('sends a change made here and takes one made elsewhere', () => {
    const result = merge({
      local: { [PSALTER]: '60', readingFont: 'caslon' },
      base: { [PSALTER]: '30', readingFont: 'caslon' },
      remote: {
        [PSALTER]: { v: '30', t: 500 },
        readingFont: { v: 'sans', t: 50 },
      },
    });
    expect(result.upload).toEqual({ [PSALTER]: { v: '60', t: 100 } });
    expect(result.apply).toEqual({ readingFont: 'sans' });
    expect(result.base).toEqual({ [PSALTER]: '60', readingFont: 'sans' });
  });

  it('keeps the newer change when both sides changed a setting', () => {
    const sides = { local: { [PSALTER]: '60' }, base: { [PSALTER]: '30' } };
    const older = merge({ ...sides, remote: { [PSALTER]: { v: '7', t: 99 } } });
    expect(older.upload[PSALTER].v).toBe('60');
    const newer = merge({
      ...sides,
      remote: { [PSALTER]: { v: '7', t: 101 } },
    });
    expect(newer.upload).toEqual({});
    expect(newer.apply).toEqual({ [PSALTER]: '7' });
  });

  it('prefers the account to a default filled in here', () => {
    const result = merge({
      local: { 'settings.new_one': 'default' },
      base: { [PSALTER]: '30' },
      remote: { 'settings.new_one': { v: 'chosen', t: 1 } },
    });
    expect(result.apply['settings.new_one']).toBe('chosen');
  });

  it('ignores damaged values and ones this version does not sync', () => {
    const remote = {
      fontSize: { v: '42', t: 1 },
      readingFont: { v: 5, t: 1 },
      rubricStyle: null,
    };
    expect(merge({ local: {}, remote }).apply).toEqual({});
    expect(plainValues(remote)).toEqual({});
  });
});

it('stampChanges keeps the time a change was first seen', () => {
  const base = { a: '1', b: '1' };
  const first = stampChanges({ a: '2', b: '1' }, base, {}, 10);
  expect(first).toEqual({ a: { v: '2', t: 10 } });
  expect(stampChanges({ a: '2', b: '1' }, base, first, 20)).toEqual(first);
  expect(stampChanges({ a: '3', b: '1' }, base, first, 20).a.t).toBe(20);
});

it('differs only counts settings both sides have', () => {
  const remote = { [PSALTER]: { v: '30', t: 1 } };
  expect(differs({}, remote)).toBe(false);
  expect(differs({ [PSALTER]: '30' }, remote)).toBe(false);
  expect(differs({ [PSALTER]: '60' }, remote)).toBe(true);
  expect(differs({ [PSALTER]: '60' }, null)).toBe(false);
});
