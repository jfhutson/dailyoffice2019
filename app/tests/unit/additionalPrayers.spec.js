import { flushPromises, mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createStore } from 'vuex';

import Collect from '@/components/Collect.vue';
import {
  addPrayersToOffice,
  withAdditionalPrayers,
} from '@/helpers/additionalPrayers';
import { ADDITIONAL_PRAYERS } from '@/helpers/additionalPrayersData';
import {
  bySubcategory,
  inSubcategories,
  OTHER_PRAYERS,
} from '@/helpers/prayerSubcategories';
import UiKit from '@/ui';
import CollectsSubcategory from '@/components/CollectsSubcategory.vue';
import CollectsPage from '@/views/CollectsNew.vue';
import OccasionalPrayersPage from '@/views/OccasionalPrayers.vue';
import { GROUPED_COLLECTS } from './occasionalPrayers.fixture';

const { getMock, stored } = vi.hoisted(() => ({
  getMock: vi.fn(),
  stored: new Map(),
}));
vi.mock('axios', () => ({ default: { get: getMock } }));
vi.mock('@/helpers/storage', () => ({
  DynamicStorage: {
    getItem: async (key) => stored.get(key) ?? null,
    setItem: async (key, value) => stored.set(key, value),
  },
}));

// The sections of the Occasional Prayers, as the API names them.
const SECTIONS = [
  'The Church',
  'Creation',
  'The Nation',
  'The Nation (Specific to Canada)',
  'The Nation (Specific to the United States or Mexico)',
  'Social Order',
  'Those in Need',
  'Family and Personal Life',
  'Family and Personal Life (Throughout the Day)',
  'Personal Devotion',
  'At Times of Prayer and Worship',
  'Death, the Departed, and the Communion of Saints',
  'Thanksgivings',
];

const RETREAT = ADDITIONAL_PRAYERS.find(
  (prayer) => prayer.title === 'For a Retreat or Quiet Day'
);
const CANDLES = ADDITIONAL_PRAYERS.find(
  (prayer) => prayer.title === 'At the Lighting of Candles'
);

beforeEach(() => {
  stored.clear();
  getMock.mockReset().mockResolvedValue({ data: GROUPED_COLLECTS });
});

describe('the prayers', () => {
  it('each have a section, a source, words, and an id of their own', () => {
    for (const prayer of ADDITIONAL_PRAYERS) {
      expect(SECTIONS).toContain(prayer.section);
      expect(prayer.source).toBeTruthy();
      expect(prayer.url).toMatch(/^https:\/\/\S+$/);
      for (const words of [prayer.paragraphs, prayer.contemporary || []]) {
        expect(words.every(Boolean)).toBe(true);
        expect(words.join(' ').replace(/<\/?em>/g, '')).not.toMatch(
          /Amen|[<>&*[\]]/
        );
      }
      // The server fails on an id that isn't a uuid.
      expect(prayer.uuid).toMatch(
        /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/
      );
    }
    const ids = new Set(ADDITIONAL_PRAYERS.map((prayer) => prayer.uuid));
    expect(ids.size).toBe(ADDITIONAL_PRAYERS.length);
  });

  it('match their contemporary versions', () => {
    // The words to change for the person prayed for.
    const changeable = (words) => words.join(' ').match(/<em>.*?<\/em>/g);
    for (const { title, paragraphs, contemporary } of ADDITIONAL_PRAYERS) {
      if (!contemporary) continue;
      expect(contemporary, title).toHaveLength(paragraphs.length);
      expect(changeable(contemporary), title).toEqual(changeable(paragraphs));
      expect(contemporary.join(' '), title).not.toMatch(
        /\b(thee|thou|thy|thine|thyself|ye|hast|hath|didst|dost|doth|unto|beseech|vouchsafe|ghost|livest|reignest)\b/i
      );
    }
  });

  it("follow the Prayer Book's own in their section", () => {
    const [creation] = withAdditionalPrayers([
      { name: 'Creation', collects: [{ number: 21 }, { number: 22 }] },
    ]);
    const [first, second, ...added] = creation.collects;
    expect([first.number, second.number]).toEqual([21, 22]);
    const expected = ADDITIONAL_PRAYERS.filter((p) => p.section === 'Creation');
    expect(added.map((prayer) => prayer.title)).toEqual(
      expected.map((p) => p.title)
    );
    expect(added[0].attribution).toBe(expected[0].source);
  });
});

describe('the subcategories', () => {
  // The first and last number of each section in the Prayer Book.
  const NUMBERS = {
    'The Church': [1, 20],
    Creation: [21, 26],
    'The Nation': [27, 33],
    'The Nation (Specific to Canada)': [34, 36],
    'The Nation (Specific to the United States or Mexico)': [37, 39],
    'Social Order': [40, 51],
    'Those in Need': [52, 64],
    'Family and Personal Life': [65, 82],
    'Family and Personal Life (Throughout the Day)': [83, 86],
    'Personal Devotion': [87, 96],
    'At Times of Prayer and Worship': [97, 108],
    'Death, the Departed, and the Communion of Saints': [109, 115],
    Thanksgivings: [116, 125],
  };

  it.each(SECTIONS)('take in every prayer once, if over 20: %s', (name) => {
    const [first, last] = NUMBERS[name];
    const collects = Array.from({ length: last - first + 1 }, (_, index) => ({
      uuid: `bcp-${first + index}`,
      number: first + index,
    }));
    const [section] = withAdditionalPrayers([{ name, collects }]);
    const ids = section.collects.map((prayer) => prayer.uuid);
    const added = ADDITIONAL_PRAYERS.filter((p) => p.section === name);
    expect([...ids].sort()).toEqual(
      [...collects, ...added].map((prayer) => prayer.uuid).sort()
    );

    const groups = bySubcategory(section.collects);
    if (ids.length <= 20) {
      expect(groups.map((group) => group.name)).toEqual(['']);
      return;
    }
    expect(groups.length).toBeGreaterThan(1);
    for (const group of groups) {
      expect(group.name).toBeTruthy();
      expect(group.name).not.toBe(OTHER_PRAYERS);
      expect(group.collects.length).toBeLessThanOrEqual(12);
      // The Prayer Book's own come first, in its order.
      const numbers = group.collects.map((prayer) => prayer.number || 999);
      expect(numbers).toEqual([...numbers].sort((a, b) => a - b));
    }
  });

  it('put a prayer that is not listed at the end', () => {
    const [last] = inSubcategories('The Church', [
      { title: 'New' },
      { number: 1 },
    ]).slice(-1);
    expect(last).toEqual({ title: 'New', subcategory: OTHER_PRAYERS });
  });

  describe('on the page', () => {
    const [church] = withAdditionalPrayers(
      GROUPED_COLLECTS[0].subcategories.slice(0, 1)
    );
    const show = (props) =>
      mount(CollectsSubcategory, {
        props: { subcategory: church, ...props },
        global: { plugins: [UiKit] },
      });
    const parts = (wrapper) =>
      wrapper.findAll('details.collects-group__part').map((part) => ({
        title: part.get('.ui-disclosure__title').text(),
        meta: part.get('.ui-disclosure__meta').text(),
        open: part.element.open,
      }));

    it('are folded, with their counts and the chosen ones', () => {
      const wrapper = show({ extraCollects: { compline: [RETREAT.uuid] } });
      const shown = parts(wrapper);
      expect(shown).toHaveLength(5);
      expect(shown.some((part) => part.open)).toBe(false);
      expect(shown[0]).toMatchObject({
        title: 'The Whole Church and Its Unity',
        meta: '3',
      });
      expect(shown[1]).toMatchObject({
        title: 'The Congregation',
        meta: '1 chosen · 4',
      });
    });

    it('open for a search and for the chosen prayers', async () => {
      const wrapper = show();
      await wrapper.setProps({ searching: true });
      expect(parts(wrapper).every((part) => part.open)).toBe(true);
      await wrapper.setProps({ searching: false });
      expect(parts(wrapper).some((part) => part.open)).toBe(false);

      wrapper.vm.showOnlySelected([RETREAT.uuid]);
      await flushPromises();
      const open = parts(wrapper).filter((part) => part.open);
      expect(open.map((part) => part.title)).toEqual(['The Congregation']);
    });

    it('open and fold with the whole section', async () => {
      const wrapper = show();
      const [expand, collapse] = wrapper.findAll('.collects-group__tool');
      expect(collapse.element.disabled).toBe(true);
      await expand.trigger('click');
      expect(parts(wrapper).every((part) => part.open)).toBe(true);
      expect(expand.element.disabled).toBe(true);
      await collapse.trigger('click');
      expect(parts(wrapper).some((part) => part.open)).toBe(false);
    });

    it('are not there without the additional prayers', () => {
      const [section] = GROUPED_COLLECTS[0].subcategories;
      const wrapper = show({ subcategory: section });
      expect(parts(wrapper)).toEqual([]);
      expect(wrapper.findAll('.collect')).toHaveLength(2);
    });
  });
});

const byUuid = ({ collects }, uuid) =>
  collects.find((collect) => collect.uuid === uuid);

describe.each([
  ['the Occasional Prayers', OccasionalPrayersPage],
  ['the Collects', CollectsPage],
])('the checkbox on the page of %s', (_, page) => {
  const open = async () => {
    const wrapper = mount(page, {
      global: {
        plugins: [
          UiKit,
          createStore({
            state: { settings: {} },
            actions: { initializeSettings: () => {} },
          }),
        ],
        mocks: { $http: { get: getMock } },
      },
    });
    await flushPromises();
    return wrapper;
  };

  const checkbox = (wrapper) =>
    wrapper
      .findAll('.ui-check')
      .find((label) => label.text() === 'Additional Occasional Prayers')
      .get('input');

  it('is off at first, adds the prayers, and is remembered', async () => {
    const wrapper = await open();
    const box = checkbox(wrapper);
    expect(box.element.checked).toBe(false);
    expect(wrapper.text()).not.toContain(RETREAT.title);

    await box.setValue(true);
    await flushPromises();
    expect(wrapper.text()).toContain(RETREAT.title);

    const again = await open();
    expect(again.text()).toContain(RETREAT.title);
    await checkbox(again).setValue(false);
    expect(again.text()).not.toContain(RETREAT.title);
  });

  it('has a note that they are not from the 2019 book', async () => {
    const wrapper = await open();
    const button = wrapper.get('.additional-prayers__button');
    const note = wrapper.get('[role="tooltip"]');
    expect(note.text()).toContain('do not come from the 2019');
    expect(button.attributes('aria-describedby')).toBe(note.attributes('id'));
    expect(note.element.style.display).toBe('none');

    await button.trigger('click');
    expect(note.element.style.display).toBe('');
    await button.trigger('keydown', { key: 'Escape' });
    expect(note.element.style.display).toBe('none');
  });

  it.runIf(page === CollectsPage)(
    'follows Occasional Prayers, and is there only while that is ticked',
    async () => {
      const wrapper = await open();
      const labels = () =>
        wrapper.findAll('.ui-check').map((label) => label.text());
      const shown = labels();
      const at = shown.indexOf('Occasional Prayers');
      expect(shown[at + 1]).toBe('Additional Occasional Prayers');

      await wrapper.findAll('.ui-check')[at].get('input').setValue(false);
      expect(labels()).not.toContain('Additional Occasional Prayers');
      await wrapper.findAll('.ui-check')[at].get('input').setValue(true);
      expect(labels()).toContain('Additional Occasional Prayers');
    }
  );
});

describe('a prayer', () => {
  it.each([
    [false, 'Come away into'],
    [true, 'Come ye apart'],
  ])('with traditional %s, reads "%s"', (traditional, words) => {
    const [church] = withAdditionalPrayers([
      { name: 'The Church', collects: [] },
    ]);
    const wrapper = mount(Collect, {
      props: { collect: byUuid(church, RETREAT.uuid), traditional, open: true },
      global: { plugins: [UiKit] },
    });
    expect(wrapper.text()).toContain(words);
    expect(wrapper.text().includes('Lightly edited by Claude')).toBe(
      !traditional
    );
  });
});

describe('a prayer without a contemporary version', () => {
  beforeEach(() =>
    ADDITIONAL_PRAYERS.push({ ...RETREAT, uuid: 'x', contemporary: undefined })
  );
  afterEach(() => ADDITIONAL_PRAYERS.pop());

  it.each([
    [false, true],
    [true, false],
  ])('with traditional %s, says so: %s', (traditional, says) => {
    const [church] = withAdditionalPrayers([
      { name: 'The Church', collects: [] },
    ]);
    const wrapper = mount(Collect, {
      props: { collect: byUuid(church, 'x'), traditional, open: true },
      global: { plugins: [UiKit] },
    });
    expect(wrapper.text()).toContain('Come ye apart');
    expect(wrapper.text().includes('contemporary version')).toBe(says);
  });

  it('is in its traditional words in an office', () => {
    const modules = [{ name: 'Prayers', lines: [] }];
    const [prayers] = addPrayersToOffice(modules, 'compline', ['x']);
    expect(prayers.lines[2].content).toContain('Come ye apart');
  });
});

describe("a prayer's source", () => {
  const link = (collect) =>
    mount(Collect, {
      props: { collect, open: true },
      global: { plugins: [UiKit] },
    }).find('h5 a');

  it('links to the page in the book', () => {
    const [church] = withAdditionalPrayers([
      { name: 'The Church', collects: [] },
    ]);
    const source = link(byUuid(church, RETREAT.uuid));
    expect(source.text()).toBe(RETREAT.source);
    expect(source.attributes('href')).toBe(RETREAT.url);
  });

  it('has no link where none is given', () => {
    const [{ subcategories }] = GROUPED_COLLECTS;
    const collect = { ...subcategories[0].collects[0], attribution: 'Ken' };
    expect(link(collect).exists()).toBe(false);
  });
});

describe('in an office', () => {
  const module = (name) => ({
    name,
    lines: [{ line_type: 'leader', content: name }],
  });

  it('stand with the collects of Morning and Evening Prayer', () => {
    const modules = ['Prayers', 'Additional Collects', 'Dismissal'].map(module);
    const office = addPrayersToOffice(modules, 'morning_prayer', [
      'c1',
      CANDLES.uuid,
    ]);
    expect(office[1].lines.map((line) => line.line_type)).toEqual([
      'leader',
      'heading',
      'leader',
      'leader',
      'congregation',
    ]);
    expect(office[1].lines[1].content).toBe(CANDLES.title);
    expect(office[2].lines).toHaveLength(1);
    // The downloaded copy is left as it was.
    expect(modules[1].lines).toHaveLength(1);
  });

  it('end the prayers of Midday Prayer and Compline', () => {
    const modules = ['Prayers', 'Nunc Dimittis'].map(module);
    const office = addPrayersToOffice(modules, 'compline', [RETREAT.uuid]);
    expect(office[0].lines.map((line) => line.line_type)).toEqual([
      'leader',
      'spacer',
      'subheading',
      'leader',
      'congregation',
    ]);
  });

  it.each([
    ['contemporary', 'you said to your disciples'],
    ['traditional', 'who didst say unto thy disciples'],
    [undefined, 'you said to your disciples'],
  ])("are in the office's language: %s", (style, words) => {
    const [prayers] = addPrayersToOffice(
      [module('Prayers')],
      'compline',
      [RETREAT.uuid],
      style
    );
    expect(prayers.lines[3].content).toContain(words);
  });

  it('have no italics there', () => {
    const accident = ADDITIONAL_PRAYERS.find(
      (prayer) => prayer.title === 'After an Accident'
    );
    expect(accident.paragraphs[0]).toContain('that <em>he</em>, calling');
    const [prayers] = addPrayersToOffice([module('Prayers')], 'compline', [
      accident.uuid,
    ]);
    expect(prayers.lines[3].content).toContain('that he, calling');
  });

  it('change nothing when none is chosen', () => {
    const modules = [module('Prayers')];
    expect(addPrayersToOffice(modules, 'compline', ['c1'])).toBe(modules);
    expect(addPrayersToOffice(modules, 'compline', [''])).toBe(modules);
  });
});
