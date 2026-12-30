import { flushPromises, mount, RouterLinkStub } from '@vue/test-utils';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createStore } from 'vuex';

import OfficeLines from '@/components/OfficeLines.vue';
import {
  addIntercession,
  intercessions,
  setShowInOffice,
} from '@/helpers/intercessions';
import {
  linkedRubric,
  occasionalPrayers,
  searchPrayers,
} from '@/helpers/occasionalPrayers';
import UiKit from '@/ui';
import OccasionalPrayersPage from '@/views/OccasionalPrayers.vue';
import { GROUPED_COLLECTS } from './occasionalPrayers.fixture';

const { getMock } = vi.hoisted(() => ({ getMock: vi.fn() }));
vi.mock('axios', () => ({ default: { get: getMock } }));
vi.mock('@/helpers/storage', () => ({
  DynamicStorage: {
    getItem: vi.fn().mockResolvedValue(null),
    setItem: vi.fn().mockResolvedValue(),
  },
  notifyStorageChange: vi.fn(),
}));

function mountWith(component, props = {}, settings = {}) {
  const store = createStore({
    state: { settings },
    actions: { initializeSettings: () => {} },
  });
  return mount(component, {
    props,
    global: {
      plugins: [UiKit, store],
      stubs: { RouterLink: RouterLinkStub },
    },
  });
}

beforeEach(() => {
  getMock.mockReset();
  intercessions.items = [];
  setShowInOffice(true);
});

describe('the Occasional Prayers', () => {
  it("are the Prayer Book's numbered ones, in their sections", () => {
    const sections = occasionalPrayers(GROUPED_COLLECTS);
    expect(sections.map((section) => section.name)).toEqual([
      'The Church',
      'Thanksgivings',
    ]);
    expect(
      sections.flatMap((section) => section.collects.map((c) => c.number))
    ).toEqual([1, 2, 116]);
    expect(occasionalPrayers(null)).toEqual([]);
  });

  it('are searched by title and by the words of either version', () => {
    const sections = occasionalPrayers(GROUPED_COLLECTS);
    const numbers = (query) =>
      searchPrayers(sections, query).flatMap((section) =>
        section.collects.map((c) => c.number)
      );
    expect(numbers(' litany ')).toEqual([116]);
    expect(numbers('purify it')).toEqual([2]);
    expect(numbers('thy whole Church')).toEqual([1]);
    expect(numbers('')).toEqual([1, 2, 116]);
    expect(numbers('nothing has this')).toEqual([]);
  });
});

describe('the page', () => {
  const opened = async (settings) => {
    getMock.mockResolvedValue({ data: GROUPED_COLLECTS });
    const wrapper = mountWith(OccasionalPrayersPage, {}, settings);
    await flushPromises();
    await wrapper.get('#occasional-prayers-search').setValue('universal');
    const prayer = wrapper.get('details.collect');
    prayer.element.open = true;
    await prayer.trigger('toggle');
    return wrapper;
  };

  it('lists the sections and opens a prayer', async () => {
    const wrapper = await opened({});
    expect(getMock.mock.calls[0][0]).toMatch(/api\/v1\/grouped_collects$/);
    expect(wrapper.text()).toContain('The Church');
    expect(wrapper.text()).not.toContain('Thanksgivings');
    expect(wrapper.text()).toContain('Look favorably on your whole Church');
  });

  it("opens in the language of the reader's offices", async () => {
    const wrapper = await opened({ language_style: 'traditional' });
    expect(wrapper.text()).toContain('Look favorably upon thy whole Church');
  });

  it('says when the prayers could not be loaded, and tries again', async () => {
    getMock.mockRejectedValueOnce(new Error('Network Error'));
    const wrapper = mountWith(OccasionalPrayersPage);
    await flushPromises();
    expect(wrapper.text()).toContain("Couldn't load the Occasional Prayers");
    getMock.mockResolvedValue({ data: GROUPED_COLLECTS });
    await wrapper.get('button').trigger('click');
    await flushPromises();
    expect(wrapper.text()).toContain('The Church');
  });
});

describe('the link in the office', () => {
  const FAMILY_MIDDAY = [
    {
      name: 'Intercessions',
      lines: [
        { line_type: 'heading', content: 'Intercessions' },
        {
          line_type: 'rubric',
          content: 'Prayers may be offered for ourselves and others.',
        },
      ],
    },
    {
      name: "The Lord's Prayer",
      lines: [{ line_type: 'heading', content: "The Lord's Prayer" }],
    },
  ];
  const links = (wrapper) =>
    wrapper
      .findAllComponents(RouterLinkStub)
      .filter((link) => link.props('to') === '/occasional-prayers');

  it('is on the words of the rubric, above my intercessions', () => {
    addIntercession({ name: 'Mom' });
    const wrapper = mountWith(OfficeLines, {
      modules: FAMILY_MIDDAY,
      intercessionsDate: new Date(2026, 11, 21),
    });
    expect(links(wrapper).map((link) => link.text())).toEqual(['Prayers']);
    expect(wrapper.find('.rubric').text()).toBe(
      'Prayers may be offered for ourselves and others.'
    );
    const text = wrapper.text();
    expect(text).not.toContain('Occasional Prayers');
    const order = [
      'for ourselves and others',
      'My intercessions',
      "The Lord's Prayer",
    ].map((words) => text.indexOf(words));
    expect(order).not.toContain(-1);
    expect(order).toEqual([...order].sort((a, b) => a - b));
  });

  it('stays when my intercessions are turned off', () => {
    setShowInOffice(false);
    const wrapper = mountWith(OfficeLines, {
      modules: FAMILY_MIDDAY,
      intercessionsDate: new Date(2026, 11, 21),
    });
    expect(links(wrapper)).toHaveLength(1);
    expect(wrapper.text()).not.toContain('Start a list');
  });

  it.each([
    [
      'The Officiant may invite the People to offer intercessions and thanksgivings.',
      'intercessions and thanksgivings',
    ],
    [
      'Silence may be kept, and other intercessions and thanksgivings may be offered.',
      'other intercessions and thanksgivings',
    ],
    [
      'The Officiant may add other prayers, and may end the Litany, saying',
      'other prayers',
    ],
    [
      'El Oficiante puede agregar otras oraciones y puede terminar la Letanía diciendo',
      'otras oraciones',
    ],
    ['可靜默片刻，亦可獻上其他代禱及感恩。', '其他代禱及感恩'],
  ])('is in the rubric “%s”', (rubric, words) => {
    const { before, link, after } = linkedRubric(rubric);
    expect(link).toBe(words);
    expect(before + link + after).toBe(rubric);
  });

  const litany = (...rubrics) => [
    {
      name: 'Great Litany',
      lines: [
        { line_type: 'heading', content: 'The Great Litany' },
        { line_type: 'leader', content: 'Last collect' },
        ...rubrics.map((content) => ({ line_type: 'rubric', content })),
      ],
    },
  ];
  const linkIn = (modules) => {
    const wrapper = mountWith(OfficeLines, {
      modules,
      intercessionsDate: new Date(2026, 11, 21),
    });
    expect(links(wrapper).map((link) => link.text())).toHaveLength(1);
    return wrapper.text();
  };

  it('has a rubric of its own when the Litany ends with the Supplication', () => {
    const ending = 'The Supplication may end here, or may conclude with';
    const text = linkIn(litany(ending));
    const at = text.indexOf('The Officiant may add other prayers.');
    expect(at).toBeGreaterThan(text.indexOf('Last collect'));
    expect(at).toBeLessThan(text.indexOf(ending));
    expect(linkIn(litany('La Súplica puede terminar aquí'))).toContain(
      'El Oficiante puede agregar otras oraciones.'
    );
  });

  it('is in the first part of the Litany’s own rubric at its other ending', () => {
    const own =
      'The Officiant may add other prayers, and may end the Litany, saying';
    expect(linkIn(litany(own)).match(/other prayers/g)).toHaveLength(1);
  });

  it('is in no other rubric', () => {
    expect(linkedRubric('The Officiant and People pray together')).toBeNull();
    expect(
      linkedRubric('The Supplication may end here, or may conclude with')
    ).toBeNull();
    expect(linkedRubric(null)).toBeNull();
  });
});
