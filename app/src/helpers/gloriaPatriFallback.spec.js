import { describe, expect, it } from 'vitest';
import { withGloriaPatri, withGloriaPatriSetting } from './gloriaPatriFallback';

const l = (content, line_type = 'congregation') => ({ content, line_type });
const GLORIA = [
  l('Glory be to the Father, and to the Son, and to the Holy Spirit; *'),
  l('as it was in the beginning, is now, and ever shall be.'),
];
const psalm = (number) => [
  l(`Psalm ${number}`, 'heading'),
  l('Latin', 'subheading'),
  l('verse', 'leader'),
];
const office = (...lines) => [{ name: 'Psalms', lines }];
const run = (modules, choice = 'each', context = {}) =>
  withGloriaPatri(modules, {
    office: 'morning_prayer',
    settings: { gloria_patri: choice },
    ...context,
  })?.[0].lines.map(({ content }) =>
    content.startsWith('Glory be') ? 'G' : content
  );
const count = (contents) => contents.filter((each) => each === 'G').length;

describe('Gloria Patri stand-in', () => {
  it('says it after each psalm and section of Psalm 119', () => {
    const contents = run(
      office(
        l('The Psalms', 'heading'),
        l('Psalm 119:1-16', 'heading'),
        l('Aleph', 'subheading'),
        l('verse'),
        l('Beth', 'subheading'),
        l('verse'),
        ...psalm(121),
        l('', 'spacer'),
        ...GLORIA
      )
    );
    expect(count(contents)).toBe(3);
    expect(contents.slice(0, 7)).toEqual([
      'The Psalms',
      'Psalm 119:1-16',
      'Aleph',
      'verse',
      '',
      'G',
      GLORIA[1].content,
    ]);
    expect(contents.at(-1)).toBe(GLORIA[1].content);
  });

  it('also at Midday, where the server puts no space before it', () => {
    const contents = run(
      office(...psalm(121), ...psalm(124), ...GLORIA),
      'each',
      { office: 'midday_prayer' }
    );
    expect(count(contents)).toBe(2);
  });

  it('changes nothing by default, in Family Prayer, or once the server has it', () => {
    const modules = office(...psalm(1), ...psalm(2), ...GLORIA);
    expect(run(modules, 'last')).toBeUndefined();
    expect(run(modules, 'each', { office: null })).toBeUndefined();
    const available = [{ name: 'gloria_patri', uuid: 'real' }];
    expect(run(modules, 'each', { available })).toBeUndefined();
  });

  it('adds the setting below Psalm Style, last in share links', () => {
    const settings = withGloriaPatriSetting([
      { name: 'psalm_style', setting_string_order: 4, options: [] },
      { name: 'grace', setting_string_order: 9, options: [] },
    ]);
    expect(settings.map(({ name }) => name)).toEqual([
      'psalm_style',
      'gloria_patri',
      'grace',
    ]);
    expect(settings[1].setting_string_order).toBe(10);
    expect(withGloriaPatriSetting(settings)).toBe(settings);
  });
});
