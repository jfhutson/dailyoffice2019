// TEST SITE ONLY (see helpers/biographyLinksFallback.js).
import { describe, expect, it } from 'vitest';
import {
  fallbackBiographyLinks,
  withBiographyLinksOption,
} from '@/helpers/biographyLinksFallback';

const LAUD = '247ee656-c1da-4a77-8e3c-bb63e55494c1';
const UNKNOWN = '00000000-0000-4000-8000-000000000000';

const info = (...values) => [
  { name: 'psalter', options: [] },
  {
    name: 'commemoration_info',
    options: values.map((value, order) => ({ value, order })),
  },
];

describe('the test site stand-in for biography links', () => {
  it('gives the links the server would', () => {
    const links = fallbackBiographyLinks({ uuid: LAUD });
    expect(links.map((l) => [l.source, l.pdf])).toEqual([
      ['Lesser Feasts and Fasts (Episcopal Church)', true],
      ['A Great Cloud of Witnesses (Episcopal Church)', true],
      ['For All the Saints (blog)', false],
      ['For All the Saints (Canada)', true],
    ]);
    expect(links[0].url).toMatch(/\.pdf#page=42$/);
    expect(links[2].url).toMatch(/^https:\/\/forallsaints\.wordpress\.com\/20/);
  });

  it('gives none for a day no source has', () => {
    expect(fallbackBiographyLinks({ uuid: UNKNOWN })).toEqual([]);
    expect(fallbackBiographyLinks(undefined)).toEqual([]);
  });

  it('adds the choice before Off', () => {
    const [psalter, setting] = withBiographyLinksOption(
      info('full_hagiography', 'wikipedia', 'off')
    );
    expect(psalter.options).toEqual([]);
    expect(setting.options.map((o) => [o.value, o.order])).toEqual([
      ['full_hagiography', 0],
      ['wikipedia', 1],
      ['biography_links', 2],
      ['off', 3],
    ]);
  });

  it('leaves the setting alone once the server has the choice', () => {
    const server = info('full_hagiography', 'biography_links', 'off');
    expect(withBiographyLinksOption(server)).toEqual(server);
  });
});
