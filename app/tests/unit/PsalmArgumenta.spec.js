// @vitest-environment jsdom

import { flushPromises, mount, RouterLinkStub } from '@vue/test-utils';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import DisplaySettings from '@/components/DisplaySettings.vue';
import OfficeLines from '@/components/OfficeLines.vue';
import argumenta from '@/data/psalmArgumenta.json';
import {
  ARGUMENTA_SETS,
  displayState,
  loadDisplayPreferences,
  setPsalmArgumenta,
} from '@/helpers/displayPreferences';
import {
  ARGUMENTA_SOURCES,
  argumentaFor,
  loadArgumenta,
  markIncipits,
  smallCapsParts,
} from '@/helpers/psalmArgumenta';
import { DynamicStorage } from '@/helpers/storage';
import UiKit from '@/ui';
import Psalm from '@/views/Psalm.vue';

vi.mock('@/helpers/storage', () => ({
  DynamicStorage: { getItem: vi.fn(), setItem: vi.fn() },
}));

const heading = (content) => ({ line_type: 'heading', content });
const subheading = (content) => ({ line_type: 'subheading', content });
const psalm = (citation, incipit) => [
  heading(`Psalm ${citation}`),
  subheading(incipit),
  { line_type: 'leader', content: 'A verse *' },
];

const MODULES = [
  {
    name: 'Psalms',
    lines: [
      heading('The Psalms Appointed'),
      subheading('Thirty Day Cycle'),
      ...psalm('1', 'Beatus vir qui non abiit'),
      ...psalm('54', 'Deus, in nomine'),
    ],
  },
];

beforeEach(async () => {
  DynamicStorage.getItem.mockReset().mockResolvedValue(null);
  DynamicStorage.setItem.mockReset().mockResolvedValue();
  await loadArgumenta();
  await setPsalmArgumenta('none');
});

describe('the argumenta themselves', () => {
  it('has every psalm except those without argumenta in the book', () => {
    const missing = [];
    for (let number = 1; number <= 150; number += 1) {
      if (!argumenta[number]) missing.push(number);
    }
    expect(missing).toEqual([10, 54, 115]);
  });

  it('names every source, and offers only sources that exist', () => {
    const used = new Set(Object.values(argumenta).flatMap(Object.keys));
    expect([...used].sort()).toEqual(Object.keys(ARGUMENTA_SOURCES).sort());
    for (const { value } of ARGUMENTA_SETS) {
      if (value !== 'none' && value !== 'all') expect(used).toContain(value);
    }
  });

  it('is free of footnote marks and empty paragraphs', () => {
    const text = Object.values(argumenta).flatMap((sources) =>
      Object.values(sources).flat()
    );
    for (const paragraph of text) {
      expect(paragraph).toMatch(/\S/);
      expect(paragraph).not.toMatch(/\*|[a-z.,]\d/);
    }
  });
});

describe('marking incipits', () => {
  const marked = (lines) =>
    markIncipits(lines)
      .filter((line) => line.psalm)
      .map((line) => [line.psalm, line.content]);

  it('numbers the subheading after a psalm heading, and no other', () => {
    expect(marked(MODULES[0].lines)).toEqual([
      [1, 'Beatus vir qui non abiit'],
      [54, 'Deus, in nomine'],
    ]);
  });

  it('knows part of a psalm, and the headings of other languages', () => {
    expect(
      marked([
        ...psalm('31:1-6', 'In te, Domine, speravi'),
        heading('Salmo 23'),
        subheading('Dominus regit me'),
        heading('詩篇 24'),
        subheading('Domini est terra'),
      ]).map(([number]) => number)
    ).toEqual([31, 23, 24]);
  });

  it('marks a divided psalm, or one joined to the last, only once', () => {
    expect(
      marked([
        ...psalm('119:1-8', 'Beati immaculati'),
        ...psalm('119:9-16', 'Beati immaculati'),
        ...psalm('9', 'Confitebor tibi'),
        ...psalm('10', 'Ut quid, Domine?'),
      ]).map(([number]) => number)
    ).toEqual([119, 9]);
  });
});

describe('choosing argumenta', () => {
  it('gives none, one set, or all of them', async () => {
    expect(argumentaFor(1)).toEqual([]);
    await setPsalmArgumenta('bede');
    expect(argumentaFor(1).map((entry) => entry.label)).toEqual([
      'Venerable Bede',
    ]);
    await setPsalmArgumenta('all');
    expect(argumentaFor(1).map((entry) => entry.source)).toEqual([
      'thomasius',
      'bede',
      'arabic',
    ]);
  });

  it('gives Psalm 10 the argumenta of Psalm 9, as the book says', async () => {
    await setPsalmArgumenta('thomasius');
    expect(argumentaFor(10)).toEqual(argumentaFor(9));
    expect(argumentaFor(10)).toHaveLength(1);
  });

  it('remembers the choice, and ignores one it does not know', async () => {
    await setPsalmArgumenta('jerome');
    expect(DynamicStorage.setItem).toHaveBeenCalledWith(
      'psalmArgumenta',
      'jerome'
    );
    await setPsalmArgumenta('nobody');
    expect(displayState.psalmArgumenta).toBe('jerome');
    DynamicStorage.getItem.mockResolvedValue('nobody');
    await loadDisplayPreferences();
    expect(displayState.psalmArgumenta).toBe('none');
  });

  it('can be chosen in the display settings', async () => {
    const wrapper = mount(DisplaySettings, { global: { plugins: [UiKit] } });
    await wrapper
      .find('select[aria-label="Psalm argumenta"]')
      .setValue('syriac');
    expect(displayState.psalmArgumenta).toBe('syriac');
  });
});

describe('showing argumenta', () => {
  it('leaves the office as it was when off', () => {
    const wrapper = mount(OfficeLines, { props: { modules: MODULES } });
    expect(wrapper.find('.argumenta').exists()).toBe(false);
    expect(wrapper.findAll('h4.subheading')).toHaveLength(3);
  });

  it('follows the incipit with a bar and the chosen set', async () => {
    await setPsalmArgumenta('thomasius');
    const wrapper = mount(OfficeLines, { props: { modules: MODULES } });
    const incipits = wrapper.findAll('.psalm-incipit');
    // Psalm 54 has none in the book, so its incipit stands alone.
    expect(incipits).toHaveLength(1);
    expect(incipits[0].text()).toMatch(
      /^Beatus vir qui non abiit *\| *That Christ is the Tree of Life\./
    );
    expect(incipits[0].text()).not.toContain('Thomasius');
    expect(wrapper.text()).toContain('Deus, in nomine');
  });

  it('sets the names the book has in small capitals, and no others', () => {
    expect(smallCapsParts('The LORD’s Psalm XII. to CHRIST')).toEqual([
      { text: 'The ', smallCaps: false },
      { text: 'Lord', smallCaps: true },
      { text: '’s Psalm XII. to ', smallCaps: false },
      { text: 'Christ', smallCaps: true },
    ]);
  });

  it('names each source when showing all', async () => {
    await setPsalmArgumenta('all');
    const wrapper = mount(OfficeLines, { props: { modules: MODULES } });
    expect(
      wrapper.findAll('.argumenta__source').map((source) => source.text())
    ).toEqual(['Thomasius.', 'Venerable Bede.', 'Arabic Psalter.']);
  });

  it('shows them on the page of a single psalm', async () => {
    await setPsalmArgumenta('thomasius');
    const data = { number: 1, latin_title: 'Beatus vir', verses: [] };
    const wrapper = mount(Psalm, {
      global: {
        plugins: [UiKit],
        stubs: { RouterLink: RouterLinkStub, Ornament: true },
        mocks: {
          $route: { params: { number: '1' } },
          $http: { get: vi.fn().mockResolvedValue({ data }) },
        },
      },
    });
    await flushPromises();
    expect(wrapper.find('.page-lede').text()).toMatch(
      /^Beatus vir *\| *That Christ is the Tree of Life\./
    );
  });
});
