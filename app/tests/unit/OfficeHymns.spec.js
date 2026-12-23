// @vitest-environment jsdom

import { mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { nextTick } from 'vue';

import OfficeContents from '@/components/OfficeContents.vue';
import OfficeLines from '@/components/OfficeLines.vue';
import { OFFICE_HYMNS } from '@/data/officeHymns';
import {
  STORAGE_KEY,
  adventSunday,
  easterDay,
  hymnPageUrl,
  hymnSeason,
  officeHymnNumber,
  officeHymns,
  reloadOfficeHymns,
  setShowOfficeHymns,
} from '@/helpers/officeHymns';

const d = (iso) => {
  const [y, m, day] = iso.split('-').map(Number);
  return new Date(y, m - 1, day);
};
const mp = (iso) => officeHymnNumber('morning_prayer', d(iso));
const ep = (iso) => officeHymnNumber('evening_prayer', d(iso));

beforeEach(() => {
  window.localStorage.clear();
  reloadOfficeHymns();
});

describe('the calendar', () => {
  it('finds Easter and Advent Sunday', () => {
    expect(easterDay(2025)).toEqual(d('2025-04-20'));
    expect(easterDay(2026)).toEqual(d('2026-04-05'));
    expect(easterDay(2027)).toEqual(d('2027-03-28'));
    expect(adventSunday(2025)).toEqual(d('2025-11-30'));
    expect(adventSunday(2026)).toEqual(d('2026-11-29'));
    expect(adventSunday(2027)).toEqual(d('2027-11-28'));
  });

  it('names the seasons of the hymn book', () => {
    expect(hymnSeason(d('2026-12-17'))).toBe('advent');
    expect(hymnSeason(d('2026-12-25'))).toBe('christmas');
    expect(hymnSeason(d('2027-01-05'))).toBe('christmas');
    expect(hymnSeason(d('2027-01-13'))).toBe('epiphany');
    expect(hymnSeason(d('2027-01-14'))).toBe('epiphanyToLent');
    expect(hymnSeason(d('2027-02-10'))).toBe('lent');
    expect(hymnSeason(d('2027-02-28'))).toBe('midLent');
    expect(hymnSeason(d('2027-03-14'))).toBe('passiontide');
    expect(hymnSeason(d('2027-03-25'))).toBe('triduum');
    expect(hymnSeason(d('2027-04-04'))).toBe('easter');
    expect(hymnSeason(d('2027-05-06'))).toBe('ascension');
    expect(hymnSeason(d('2027-05-16'))).toBe('whitsun');
    expect(hymnSeason(d('2027-05-23'))).toBe('trinitySunday');
    expect(hymnSeason(d('2027-05-24'))).toBe('trinity');
  });
});

describe('the hymn for each office', () => {
  it('follows Advent and Christmas', () => {
    expect(mp('2026-12-17')).toBe(2);
    expect(ep('2026-12-17')).toBe(1);
    // The Saturday before Advent Sunday: Trinity season in the morning, the
    // first Evensong of Advent at night.
    expect(mp('2026-11-28')).toBe(165);
    expect(ep('2026-11-28')).toBe(1);
    expect(mp('2026-12-24')).toBe(2);
    expect(ep('2026-12-24')).toBe(14);
    expect(mp('2026-12-25')).toBe(17);
    expect(ep('2026-12-25')).toBe(18);
    expect(ep('2027-01-05')).toBe(38);
    expect(mp('2027-01-06')).toBe(38);
  });

  it('gives each day its own hymn from the Epiphany till Lent', () => {
    // Thursday 14 January 2027
    expect(mp('2027-01-14')).toBe(55);
    expect(ep('2027-01-14')).toBe(61);
    expect(ep('2027-01-16')).toBe(49); // Saturday
    expect(mp('2027-01-17')).toBe(50); // Sunday
    expect(ep('2027-01-17')).toBe(51);
    expect(mp('2027-01-18')).toBe(52); // Monday
    expect(ep('2027-01-18')).toBe(58);
    // Shrove Tuesday keeps its weekday hymn; Lent begins on Ash Wednesday.
    expect(ep('2027-02-09')).toBe(59);
    expect(mp('2027-02-10')).toBe(66);
    expect(ep('2027-02-10')).toBe(65);
  });

  it('follows Lent and Passiontide, with none from Maundy Thursday', () => {
    expect(ep('2027-02-27')).toBe(67); // first Evensong of Lent III
    expect(mp('2027-02-28')).toBe(68);
    expect(ep('2027-03-13')).toBe(94); // first Evensong of Passion Sunday
    expect(mp('2027-03-14')).toBe(95);
    expect(ep('2027-03-24')).toBe(94); // Wednesday in Holy Week
    expect(mp('2027-03-25')).toBeNull(); // Maundy Thursday
    expect(ep('2027-03-26')).toBeNull(); // Good Friday
    expect(mp('2027-03-28')).toBeNull(); // Easter Day
    expect(ep('2027-03-28')).toBeNull();
  });

  it('follows Eastertide to Trinity Sunday and the season after', () => {
    expect(ep('2027-04-03')).toBe(125); // first Evensong of Low Sunday
    expect(mp('2027-04-04')).toBe(123);
    expect(ep('2027-05-05')).toBe(141); // Ascension Eve
    expect(mp('2027-05-06')).toBe(142);
    expect(ep('2027-05-15')).toBe(150); // Whitsun Eve
    expect(mp('2027-05-16')).toBe(150);
    expect(ep('2027-05-16')).toBe(151);
    expect(ep('2027-05-22')).toBe(159); // first Evensong of Trinity Sunday
    expect(mp('2027-05-23')).toBe(160);
    expect(ep('2027-05-23')).toBe(159);
    expect(mp('2027-05-24')).toBe(165);
    expect(ep('2027-05-24')).toBe(51);
    expect(ep('2027-05-29')).toBe(164); // Saturday
  });

  it('gives Midday Prayer and Compline their own hymns every day', () => {
    for (const iso of ['2026-12-17', '2027-03-26', '2027-07-04']) {
      expect(officeHymnNumber('midday_prayer', d(iso))).toBe(261);
      expect(officeHymnNumber('compline', d(iso))).toBe(264);
    }
    expect(officeHymnNumber('family_morning_prayer', d('2026-12-17'))).toBe(
      null
    );
  });

  it('has the words of every hymn it names, for every day of two years', () => {
    let day = d('2026-01-01');
    while (day < d('2028-01-01')) {
      for (const office of [
        'morning_prayer',
        'midday_prayer',
        'evening_prayer',
        'compline',
      ]) {
        const number = officeHymnNumber(office, day);
        if (number !== null) expect(OFFICE_HYMNS[number]).toBeTruthy();
      }
      day = new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1);
    }
  });

  it('keeps each hymn whole: verses of even length, ending in a doxology', () => {
    for (const [number, hymn] of Object.entries(OFFICE_HYMNS)) {
      expect(hymn.verses.length, number).toBeGreaterThan(1);
      const lines = hymn.verses[0].length;
      for (const verse of hymn.verses) expect(verse.length, number).toBe(lines);
      expect(hymn.verses.at(-1).at(-1), number).toMatch(/Amen\.$/);
      expect(hymn.latin && hymn.author && hymn.translator, number).toBeTruthy();
    }
  });
});

const MODULES = {
  morning_prayer: [
    {
      name: 'Intercessions, Thanksgivings, and Praise',
      lines: [
        {
          content: 'Intercessions, Thanksgivings, and Praise',
          line_type: 'heading',
        },
        { content: 'A hymn or anthem may be sung.', line_type: 'rubric' },
        {
          content: 'Let us pause to offer our own intercessions.',
          line_type: 'leader',
        },
      ],
    },
    {
      name: 'Final Prayers',
      lines: [{ content: 'The General Thanksgiving', line_type: 'heading' }],
    },
  ],
  midday_prayer: [
    {
      name: 'Invitatory',
      lines: [
        { content: 'Invitatory', line_type: 'heading' },
        {
          content: 'O God, make speed to save us;',
          line_type: 'leader_dialogue',
        },
      ],
    },
    {
      name: 'Psalms',
      lines: [{ content: 'The Psalms', line_type: 'heading' }],
    },
  ],
  compline: [
    {
      name: 'Scripture',
      lines: [
        { content: 'The Reading', line_type: 'heading' },
        { content: 'Thanks be to God.', line_type: 'congregation_dialogue' },
      ],
    },
    {
      name: 'Prayers',
      lines: [{ content: 'The Prayers', line_type: 'heading' }],
    },
  ],
};

function officeText(office, date) {
  return mount(OfficeLines, {
    props: { modules: MODULES[office], hymnFor: { office, date: d(date) } },
  }).text();
}

describe('in the office', () => {
  it('is left out until the reader turns hymns on', () => {
    expect(officeText('morning_prayer', '2026-12-17')).not.toContain(
      'High Word of God'
    );
  });

  it('follows the rubric for a hymn in Morning Prayer, with its credit', () => {
    setShowOfficeHymns(true);
    const text = officeText('morning_prayer', '2026-12-17');
    expect(text.indexOf('A hymn or anthem may be sung.')).toBeLessThan(
      text.indexOf('High Word of God')
    );
    // Right after the rubric, before the rest of the section.
    expect(text.indexOf('High Word of God')).toBeLessThan(
      text.indexOf('Let us pause')
    );
    expect(text).toContain('Verbum supernum prodiens');
    expect(text).toContain('The English Hymnal (1906), no. 2');
  });

  it.each(['morning_prayer', 'evening_prayer'])(
    'comes between the collects and the Great Litany at %s',
    (office) => {
      setShowOfficeHymns(true);
      const module = (name, heading) => ({
        name,
        lines: [
          { content: heading, line_type: 'heading' },
          { content: `Text of ${name}.`, line_type: 'leader' },
        ],
      });
      const text = mount(OfficeLines, {
        props: {
          modules: [
            module('Additional Collects', 'A Collect for Grace'),
            module('Great Litany', 'The Great Litany'),
          ],
          hymnFor: { office, date: d('2026-12-23') },
        },
      }).text();
      const places = [
        'Text of Additional Collects.',
        'A hymn or anthem may be sung.',
        office === 'morning_prayer' ? 'High Word of God' : 'Creator of the',
        'The Great Litany',
      ].map((words) => text.indexOf(words));
      expect(places).not.toContain(-1);
      expect(places).toEqual([...places].sort((a, b) => a - b));
    }
  );

  it('adds the Prayer Book rubric at Midday Prayer and Compline', () => {
    setShowOfficeHymns(true);
    const midday = officeText('midday_prayer', '2026-12-17');
    expect(midday.indexOf('O God, make speed')).toBeLessThan(
      midday.indexOf('A suitable hymn may be sung.')
    );
    expect(midday.indexOf('O God of truth, O Lord of might')).toBeLessThan(
      midday.indexOf('The Psalms')
    );
    const compline = officeText('compline', '2026-12-17');
    expect(compline.indexOf('Thanks be to God.')).toBeLessThan(
      compline.indexOf('Before the ending of the day')
    );
    expect(compline.indexOf('Before the ending of the day')).toBeLessThan(
      compline.indexOf('The Prayers')
    );
  });

  it('prints nothing on days without an office hymn', () => {
    setShowOfficeHymns(true);
    const text = officeText('morning_prayer', '2027-03-26');
    expect(text).not.toContain('The English Hymnal');
  });

  it('remembers the choice on this device', () => {
    setShowOfficeHymns(true);
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('true');
    officeHymns.show = false;
    reloadOfficeHymns();
    expect(officeHymns.show).toBe(true);
  });
});

describe('the source of a hymn', () => {
  it('is a page of the scanned hymn book, in the order of the book', () => {
    const leaves = Object.values(OFFICE_HYMNS).map((hymn) => hymn.leaf);
    expect(leaves.every(Number.isInteger)).toBe(true);
    expect(leaves).toEqual([...leaves].sort((a, b) => a - b));
  });

  it('is linked from its credit', () => {
    setShowOfficeHymns(true);
    const link = mount(OfficeLines, {
      props: {
        modules: MODULES.morning_prayer,
        hymnFor: { office: 'morning_prayer', date: d('2026-12-17') },
      },
    }).get('.office-hymn__credit a');
    expect(link.text()).toBe('The English Hymnal (1906), no. 2');
    expect(link.attributes('href')).toBe(hymnPageUrl(OFFICE_HYMNS[2]));
    expect(link.attributes('href')).toContain('englishhymnal00unse/page/n21/');
  });
});

describe('the contents in the margin', () => {
  let page;
  afterEach(() => page.unmount());

  const entries = () =>
    page.findAll('.office-contents__link').map((link) => link.text());

  it('lists the hymn in its place while hymns are on', async () => {
    const heading = (content) => ({ content, line_type: 'heading' });
    const modules = [
      { name: 'collects', lines: [heading('The Collects')] },
      {
        name: 'intercessions',
        lines: [heading('Intercessions, Thanksgivings, and Praise')],
      },
      { name: 'dismissal', lines: [heading('The Dismissal')] },
    ];
    page = mount(
      {
        components: { OfficeContents, OfficeLines },
        setup: () => ({
          modules,
          hymnFor: { office: 'morning_prayer', date: d('2026-12-17') },
        }),
        template: `<div>
          <OfficeContents :source="modules" />
          <div id="main"><OfficeLines :modules="modules" :hymn-for="hymnFor" /></div>
        </div>`,
      },
      { attachTo: document.body }
    );
    await nextTick();
    await nextTick();
    expect(entries()).toHaveLength(3);

    setShowOfficeHymns(true);
    await nextTick();
    await nextTick();
    await nextTick();
    expect(entries()).toEqual([
      'The Collects',
      'Intercessions, Thanksgivings, and Praise',
      'HymnHigh Word of God, who once didst come',
      'The Dismissal',
    ]);
    const id = page.get('.office-hymn__title').attributes('id');
    const hrefs = page
      .findAll('.office-contents__link')
      .map((link) => link.attributes('href'));
    expect(hrefs[2]).toBe(`#${id}`);
    expect(new Set(hrefs).size).toBe(4);
  });
});
