// @vitest-environment jsdom

import { describe, expect, it } from 'vitest';

import { saintPortraits } from '@/helpers/saintPortrait';

const BASE = 'https://api.dailyoffice2019.com/';
const image = {
  url: '/uploads/saints/abc-Q44344.jpg',
  subject: 'Hilary of Poitiers',
  title: 'Saint Hilary',
  artist: '',
  license: 'Public domain',
  license_url: '',
  source_url: 'https://commons.wikimedia.org/wiki/File:Hilary.jpg',
  credit: 'Saint Hilary. Public domain, via Wikimedia Commons',
};

describe('saintPortraits', () => {
  it('gives the full address on the API server, the credit and the source', () => {
    const [portrait] = saintPortraits(
      { name: 'Hilary of Poitiers', images: [image] },
      'Hilary of Poitiers',
      BASE
    );
    expect(portrait).toEqual({
      url: 'https://api.dailyoffice2019.com/uploads/saints/abc-Q44344.jpg',
      subject: 'Hilary of Poitiers',
      alt: 'Hilary of Poitiers: Saint Hilary',
      credit: 'Public domain',
      source: 'https://commons.wikimedia.org/wiki/File:Hilary.jpg',
      license: 'Public domain',
      licenseUrl: '',
    });
  });

  it('shows one picture for each of a pair, in order, named for whom it shows', () => {
    const portraits = saintPortraits(
      {
        name: 'Timothy and Titus',
        images: [
          {
            ...image,
            url: '/uploads/saints/t1.jpg',
            subject: 'Timothy',
            title: 'Saint Timothy',
          },
          {
            ...image,
            url: '/uploads/saints/t2.jpg',
            subject: 'Titus',
            title: 'Saint Titus',
            license: 'CC BY-SA 3.0',
            license_url: 'https://creativecommons.org/licenses/by-sa/3.0',
          },
        ],
      },
      'Timothy and Titus',
      BASE
    );
    expect(portraits.map((p) => p.subject)).toEqual(['Timothy', 'Titus']);
    expect(portraits.map((p) => p.alt)).toEqual([
      'Timothy: Saint Timothy',
      'Titus: Saint Titus',
    ]);
    expect(portraits[1].licenseUrl).toBe(
      'https://creativecommons.org/licenses/by-sa/3.0'
    );
  });

  it('shows nothing without an approved picture', () => {
    expect(saintPortraits({ name: 'X', images: [] })).toEqual([]);
    expect(saintPortraits({ name: 'X' })).toEqual([]);
    expect(saintPortraits(null)).toEqual([]);
  });

  it('takes the name without its markup for the alt text', () => {
    const [portrait] = saintPortraits(
      { name: 'x', images: [{ ...image, title: '' }] },
      'Thursday <em>(O Adonai)</em>',
      BASE
    );
    expect(portrait.alt).toBe('Thursday (O Adonai)');
  });
});

// TEST SITE ONLY: the live server sends no `images`, so the bundled list is used.
describe('saintPortraits on the test site', () => {
  it('uses the bundled list when the server sends no images', () => {
    const [portrait] = saintPortraits(
      {
        uuid: 'd9555a8f-b053-4bb5-834b-6a5f857a95f4',
        name: 'Vedanayagam Samuel Azariah, Bishop in South India, Evangelist, 1945',
      },
      '',
      BASE
    );
    expect(portrait.url).toMatch(/^https:\/\/[a-z]+\.wikimedia\.org\//);
    expect(portrait.credit).toMatch(/^[^,]+, CC BY/);
  });

  it('keeps to what the server sends once it sends images', () => {
    expect(
      saintPortraits(
        { uuid: 'd9555a8f-b053-4bb5-834b-6a5f857a95f4', images: [] },
        '',
        BASE
      )
    ).toEqual([]);
  });
});

describe('picture credits', () => {
  it('names the artist only where the licence requires it, and never the title', () => {
    const [cc, pd] = saintPortraits(
      {
        images: [
          {
            ...image,
            url: '/a.jpg',
            artist: 'Jane Doe',
            license: 'CC BY-SA 4.0',
          },
          {
            ...image,
            url: '/b.jpg',
            artist: 'Rubens',
            license: 'Public domain',
          },
        ],
      },
      'Saints',
      BASE
    );
    expect(cc.credit).toBe('Jane Doe, CC BY-SA 4.0');
    expect(pd.credit).toBe('Public domain');
  });
});
