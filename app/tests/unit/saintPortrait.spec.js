// @vitest-environment jsdom

import { describe, expect, it } from 'vitest';

import { saintPortrait } from '@/helpers/saintPortrait';

const image = {
  url: '/uploads/saints/abc.jpg',
  title: 'Saint Hilary',
  artist: '',
  license: 'Public domain',
  source_url: 'https://commons.wikimedia.org/wiki/File:Hilary.jpg',
  credit: 'Saint Hilary. Public domain, via Wikimedia Commons',
};

describe('saintPortrait', () => {
  it('gives the full address on the API server, the credit and the source', () => {
    const portrait = saintPortrait(
      { name: 'Hilary of Poitiers', image },
      'Hilary of Poitiers',
      'https://api.dailyoffice2019.com/'
    );
    expect(portrait).toEqual({
      url: 'https://api.dailyoffice2019.com/uploads/saints/abc.jpg',
      alt: 'Hilary of Poitiers: Saint Hilary',
      credit: 'Saint Hilary. Public domain, via Wikimedia Commons',
      source: 'https://commons.wikimedia.org/wiki/File:Hilary.jpg',
      license: 'Public domain',
      licenseUrl: '',
    });
  });

  it('links to a Creative Commons licence', () => {
    const portrait = saintPortrait(
      {
        name: 'Felix',
        image: {
          ...image,
          license: 'CC BY-SA 3.0',
          license_url: 'https://creativecommons.org/licenses/by-sa/3.0',
        },
      },
      'Felix',
      'https://api.dailyoffice2019.com/'
    );
    expect(portrait.license).toBe('CC BY-SA 3.0');
    expect(portrait.licenseUrl).toBe(
      'https://creativecommons.org/licenses/by-sa/3.0'
    );
  });

  it('shows nothing without an approved picture', () => {
    expect(saintPortrait({ name: 'X', image: null })).toBeNull();
    expect(saintPortrait({ name: 'X' })).toBeNull();
    expect(saintPortrait(null)).toBeNull();
  });

  it('takes the name without its markup for the alt text', () => {
    const portrait = saintPortrait(
      { name: 'x', image: { ...image, title: '' } },
      'Thursday <em>(O Adonai)</em>',
      'https://api.dailyoffice2019.com/'
    );
    expect(portrait.alt).toBe('Thursday (O Adonai)');
  });
});
