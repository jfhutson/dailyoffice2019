import { describe, expect, it } from 'vitest';
import { intercessionsPlace } from './intercessions';
import { RUBRICS, withOtherIntercessions } from './otherIntercessionsFallback';

const section = (name, content = name) => ({
  name,
  lines: [{ content, line_type: 'leader' }],
});
const midday = [section('Prayers', 'Collect'), section('Conclusion')];
const compline = [
  section('Prayers', 'Collect'),
  section('Nunc Dimittis'),
  section('Conclusion'),
];

describe('the rubric for other intercessions, stand-in', () => {
  it.each([
    ['midday_prayer', midday],
    ['compline', compline],
  ])('ends the collects of %s, where the list goes', (office, modules) => {
    const shown = withOtherIntercessions(modules, { office, settings: {} });
    expect(shown[0].lines.at(-1)).toMatchObject({
      content: RUBRICS.english,
      line_type: 'rubric',
    });
    expect(shown.slice(1)).toEqual(modules.slice(1));
    // My intercessions come right after it.
    expect(intercessionsPlace(shown)).toEqual({ module: 0, line: -1 });
    // Once only, and not when the server sends it.
    expect(withOtherIntercessions(shown, { office, settings: {} })).toBe(shown);
  });

  it('follows the extra collects at Midday Prayer', () => {
    const modules = [midday[0], section('Additional Collects'), midday[1]];
    const shown = withOtherIntercessions(modules, { office: 'midday_prayer' });
    expect(shown[0]).toBe(modules[0]);
    expect(shown[1].lines).toHaveLength(2);
  });

  it('uses the office language, and leaves other offices alone', () => {
    const settings = { display_language: 'spanish' };
    const shown = withOtherIntercessions(compline, {
      office: 'compline',
      settings,
    });
    expect(shown[0].lines.at(-1).content).toBe(RUBRICS.spanish);
    expect(withOtherIntercessions(midday, { office: null })).toBe(midday);
    expect(withOtherIntercessions(midday, { office: 'evening_prayer' })).toBe(
      midday
    );
  });
});
