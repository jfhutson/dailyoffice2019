import axios from 'axios';
import { flushPromises, mount, RouterLinkStub } from '@vue/test-utils';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import PsalmCycles from '../../src/components/PsalmCycles.vue';
import Psalm from '../../src/views/Psalm.vue';
import Psalms from '../../src/views/Psalms.vue';
import {
  loadPsalmCycles,
  occasionLabel,
  resetPsalmCycles,
} from '../../src/helpers/psalmCycles';
import UiKit from '../../src/ui';

vi.mock('axios', () => ({ default: { get: vi.fn() } }));
// TEST SITE ONLY: without the stand-ins (src/helpers/psalmCyclesFallback.spec.js).
vi.mock('@/helpers/psalmCyclesFallback', () => ({
  addMissingCycles: (cycles) => cycles,
}));
vi.mock('@/helpers/storage', () => ({
  DynamicStorage: {
    getItem: vi.fn().mockResolvedValue(false),
    setItem: vi.fn().mockResolvedValue(),
  },
}));

const CYCLES = [
  {
    key: '30',
    name: 'Thirty Day Cycle',
    description: 'Every month.',
    psalms: {
      1: [{ verses: '', office: 'Morning Prayer', days: ['Day 1'] }],
      119: [
        { verses: '1-32', office: 'Evening Prayer', days: ['Day 24'] },
        { verses: '33-72', office: 'Morning Prayer', days: ['Day 25'] },
        { verses: '73-104', office: 'Evening Prayer', days: ['Day 25'] },
      ],
    },
  },
  {
    key: 'sundays',
    name: 'Sunday & Holy Day Psalms',
    description: 'Over three years.',
    psalms: {
      1: [{ verses: '', office: '', days: ['Proper 18 (Year C)', 'Proper 1'] }],
    },
  },
  {
    key: 'daily',
    name: 'Every Day',
    description: 'The same every day.',
    psalms: {
      119: [
        { verses: '105-112', office: 'Midday Prayer', days: ['Every day'] },
      ],
    },
  },
];

beforeEach(() => {
  resetPsalmCycles();
  axios.get.mockReset().mockResolvedValue({ data: CYCLES });
});

async function mountCycles(number) {
  const wrapper = mount(PsalmCycles, {
    props: { number },
    global: { plugins: [UiKit] },
  });
  await flushPromises();
  return wrapper;
}

describe('occasionLabel', () => {
  it('names the office and the verses, where there are any', () => {
    const label = (office, verses) => occasionLabel({ office, verses });
    expect(label('Compline', '')).toBe('Compline');
    expect(label('Compline', '1-6')).toBe('Compline, verses 1–6');
    expect(label('', '14-17, 22-24')).toBe('Verses 14–17, 22–24');
    expect(label('', '')).toBe('');
  });
});

describe('loadPsalmCycles', () => {
  it('asks once, and again after a failure', async () => {
    axios.get.mockRejectedValueOnce(new Error('offline'));
    await expect(loadPsalmCycles()).rejects.toThrow('offline');
    await loadPsalmCycles();
    await loadPsalmCycles();
    expect(axios.get).toHaveBeenCalledTimes(2);
    expect(axios.get.mock.calls[1][0]).toMatch(/api\/v1\/psalms\/cycles\/$/);
  });
});

describe('When a psalm is prayed, on its own page', () => {
  it('shows only the cycles that have the psalm', async () => {
    const wrapper = await mountCycles(119);
    expect(wrapper.findAll('h2').map((h) => h.text())).toEqual([
      'Thirty Day Cycle',
      'Every Day',
    ]);
    expect(wrapper.findAll('li').map((li) => li.text())).toEqual([
      'Evening Prayer, verses 1–32: Day 24',
      'Morning Prayer, verses 33–72: Day 25',
      'Evening Prayer, verses 73–104: Day 25',
      'Midday Prayer, verses 105–112: Every day',
    ]);
  });

  it('comes after the text of the psalm', async () => {
    const psalm = {
      number: 1,
      latin_title: 'Beatus vir',
      topics: [],
      chant_tone: null,
      verses: [{ number: 1, first_half: 'Blessed', second_half: 'Nor sat' }],
    };
    const wrapper = mount(Psalm, {
      global: {
        plugins: [UiKit],
        stubs: { RouterLink: RouterLinkStub, Ornament: true },
        mocks: {
          $route: { params: { number: '1' } },
          $http: { get: vi.fn().mockResolvedValue({ data: psalm }) },
        },
      },
    });
    await flushPromises();
    expect(
      wrapper.find('.psalm-text + .psalm-cycles + .psalm-nav').exists()
    ).toBe(true);
  });

  it('gives the days of the month on the closed row, each once', async () => {
    const wrapper = await mountCycles(119);
    expect(wrapper.find('details').attributes('open')).toBeUndefined();
    expect(wrapper.find('summary').text()).toMatch(/Days 24–25$/);
    await wrapper.setProps({ number: 1 });
    expect(wrapper.find('summary').text()).toMatch(/Day 1$/);
  });

  it('follows the psalm shown', async () => {
    const wrapper = await mountCycles(119);
    await wrapper.setProps({ number: 1 });
    expect(wrapper.findAll('li').map((li) => li.text())).toEqual([
      'Morning Prayer: Day 1',
      'Proper 18 (Year C)\u00a0· Proper 1',
    ]);
  });

  it('shows nothing when the cycles cannot be had', async () => {
    axios.get.mockRejectedValue(new Error('offline'));
    expect((await mountCycles(1)).find('details').exists()).toBe(false);
  });
});

describe('When Prayed, in the list of psalms', () => {
  const psalm = (number) => ({
    number,
    latin_title: `Title ${number}`,
    topics: [],
    verses: [{ first_half: `First ${number}` }],
  });

  async function mountList() {
    const wrapper = mount(Psalms, {
      global: {
        plugins: [UiKit],
        stubs: { RouterLink: RouterLinkStub, Ornament: true },
        mocks: {
          $route: { query: {} },
          $router: { replace: vi.fn() },
          $http: {
            get: vi.fn((url) =>
              Promise.resolve({
                data: url.includes('topics') ? [] : [psalm(1), psalm(119)],
              })
            ),
          },
        },
      },
    });
    await flushPromises();
    return wrapper;
  }
  const numbers = (wrapper) =>
    wrapper.findAll('.psalm-entry__number').map((n) => n.text());

  it('says when each psalm of the chosen cycle is prayed', async () => {
    const wrapper = await mountList();
    expect(wrapper.find('.psalm-entry__when').exists()).toBe(false);
    await wrapper.find('#psalter-cycle').setValue('30');
    expect(numbers(wrapper)).toEqual(['1', '119']);
    expect(wrapper.find('.psalm-entry__when').text()).toBe(
      'Morning Prayer: Day 1'
    );
  });

  it('leaves out psalms the cycle does not have, until reset', async () => {
    const wrapper = await mountList();
    await wrapper.find('#psalter-cycle').setValue('daily');
    expect(numbers(wrapper)).toEqual(['119']);
    expect(wrapper.find('.psalter-count').text()).toContain('1 psalm');
    await wrapper.find('.psalter-count__reset').trigger('click');
    expect(numbers(wrapper)).toEqual(['1', '119']);
  });

  it('lists the psalms without the choice when the cycles cannot be had', async () => {
    axios.get.mockRejectedValue(new Error('offline'));
    const wrapper = await mountList();
    expect(numbers(wrapper)).toEqual(['1', '119']);
    expect(wrapper.find('#psalter-cycle').exists()).toBe(false);
  });
});
