// @vitest-environment jsdom

import { flushPromises, mount, RouterLinkStub } from '@vue/test-utils';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import OfficeLines from '@/components/OfficeLines.vue';
import SettingsPanel from '@/components/SettingsPanel.vue';
import argumenta from '@/data/psalmArgumenta.json';
import {
  displayState,
  loadDisplayPreferences,
  setPsalmArgumenta,
} from '@/helpers/displayPreferences';
import {
  ARGUMENTA_BOOK_URL,
  ARGUMENTA_SOURCES,
  argumentumFor,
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
  await setPsalmArgumenta(false);
  displayState.dropCaps = false;
});

describe('the argumenta themselves', () => {
  it('has every psalm except those without argumenta in the book', () => {
    const missing = [];
    for (let number = 1; number <= 150; number += 1) {
      if (!argumenta[number]) missing.push(number);
    }
    expect(missing).toEqual([10, 54, 115]);
  });

  it('gives each a known source, and uses every source', () => {
    const used = new Set(Object.values(argumenta).map(({ source }) => source));
    expect([...used].sort()).toEqual(Object.keys(ARGUMENTA_SOURCES).sort());
  });

  it('gives each its own page of the book', () => {
    const pages = Object.values(argumenta).map(({ page }) => page);
    for (const page of pages) expect(page).toMatch(/^\d{2,3}$/);
    expect(new Set(pages).size).toBe(pages.length);
  });

  it('is a few lines at most, and free of footnote marks', () => {
    for (const { text } of Object.values(argumenta)) {
      expect(text).toMatch(/^[A-Z].*\.$/);
      expect(text.length).toBeLessThanOrEqual(300);
      expect(text).not.toMatch(/\*|[a-z.,]\d/);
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

describe('turning argumenta on', () => {
  it('gives one with its source when on, and none when off', async () => {
    expect(argumentumFor(1)).toBeNull();
    await setPsalmArgumenta(true);
    expect(argumentumFor(1)).toEqual({
      text: 'That CHRIST is the Tree of Life.',
      source: 'Thomasius',
      url: 'https://www.ecatholic2000.com/neale/untitled-09.shtml',
    });
    expect(argumentumFor(54)).toBeNull();
  });

  it('gives the second half of a divided psalm the first half’s', async () => {
    await setPsalmArgumenta(true);
    expect(argumentumFor(10)).toEqual(argumentumFor(9));
    expect(argumentumFor(115)).toEqual(argumentumFor(114));
    expect(argumentumFor(10)).not.toBeNull();
  });

  it('is remembered, and off unless turned on', async () => {
    await setPsalmArgumenta(true);
    expect(DynamicStorage.setItem).toHaveBeenCalledWith(
      'psalmArgumenta',
      'true'
    );
    await loadDisplayPreferences();
    expect(displayState.psalmArgumenta).toBe(false);
    DynamicStorage.getItem.mockResolvedValue('true');
    await loadDisplayPreferences();
    expect(displayState.psalmArgumenta).toBe(true);
  });

  it('is set with the psalms, without the API', async () => {
    const dispatch = vi.fn();
    const wrapper = mount(SettingsPanel, {
      props: { tab: 'readings' },
      global: {
        plugins: [UiKit],
        mocks: { $store: { state: { settings: {} }, dispatch } },
      },
    });
    expect(wrapper.find('.section-title').text()).toBe('Psalms');
    await wrapper
      .findAll('.setting-row__summary')
      .find((button) => button.text().includes('Psalm Argumenta'))
      .trigger('click');
    expect(wrapper.find('.setting-row__description a').attributes('href')).toBe(
      ARGUMENTA_BOOK_URL
    );
    const [off, on] = wrapper.findAll('input[type="radio"]');
    expect(off.element.checked).toBe(true);
    await on.trigger('change');
    expect(displayState.psalmArgumenta).toBe(true);
    expect(dispatch).not.toHaveBeenCalled();
  });

  it('is not offered for a copy of the settings', () => {
    const wrapper = mount(SettingsPanel, {
      props: { tab: 'readings', values: {} },
      global: {
        plugins: [UiKit],
        mocks: { $store: { state: { settings: {} } } },
      },
    });
    expect(wrapper.find('.setting-row').exists()).toBe(false);
  });
});

describe('showing argumenta', () => {
  it('leaves the office as it was when off', () => {
    const wrapper = mount(OfficeLines, { props: { modules: MODULES } });
    expect(wrapper.find('.argumentum').exists()).toBe(false);
    expect(wrapper.findAll('h4.subheading')).toHaveLength(3);
  });

  it.each([
    ['on', '.painted-title--followed'],
    ['off', '.psalm-incipit'],
  ])('follows the incipit, with initials %s', async (initials, incipit) => {
    displayState.dropCaps = initials === 'on';
    await setPsalmArgumenta(true);
    const wrapper = mount(OfficeLines, { props: { modules: MODULES } });
    // A bar, the argumentum and its source
    const incipits = wrapper.findAll(incipit);
    // Psalm 54 has none in the book, so its incipit stands alone.
    expect(incipits).toHaveLength(1);
    expect(incipits[0].text()).toMatch(
      /^Beatus vir qui non abiit *\| *That Christ is the Tree of Life\. \(Thomasius\)$/
    );
    expect(incipits[0].find('em').text()).toBe(
      'That Christ is the Tree of Life.'
    );
    const link = incipits[0].find('.argumentum a');
    expect(link.text()).toBe('Thomasius');
    expect(link.attributes('href')).toBe(argumentumFor(1).url);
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

  it('shows them on the page of a single psalm', async () => {
    await setPsalmArgumenta(true);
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
      /^Beatus vir *\| *That Christ is the Tree of Life\. \(Thomasius\)$/
    );
  });
});
