import { flushPromises, mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createStore } from 'vuex';

import Collect from '@/components/Collect.vue';
import {
  addPrayersToOffice,
  withAdditionalPrayers,
} from '@/helpers/additionalPrayers';
import { ADDITIONAL_PRAYERS } from '@/helpers/additionalPrayersData';
import UiKit from '@/ui';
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
    const [church] = withAdditionalPrayers(
      GROUPED_COLLECTS[0].subcategories.slice(0, 1)
    );
    const [first, second, ...added] = church.collects;
    expect([first.number, second.number]).toEqual([1, 2]);
    expect(added.map((prayer) => prayer.title)).toEqual(
      ADDITIONAL_PRAYERS.filter((p) => p.section === 'The Church').map(
        (p) => p.title
      )
    );
    expect(added[0].attribution).toBe('A Book of Offices (1917), p. 169');
  });
});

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
      props: { collect: church.collects[0], traditional, open: true },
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
      props: { collect: church.collects.at(-1), traditional, open: true },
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
    const source = link(church.collects[0]);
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
