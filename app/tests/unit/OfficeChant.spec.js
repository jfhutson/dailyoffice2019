// @vitest-environment jsdom

import { flushPromises, mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { role } from '@/chant/settings';
import OfficeLines from '@/components/OfficeLines.vue';
import UiKit from '@/ui';
import { feedbackState } from '@/ui/feedback';
import { displayState } from '@/helpers/displayPreferences';
import { officeHymns } from '@/helpers/officeHymns';

/*
  Chant (upstream pull request #343) redraws the office's lines. What the test
  site adds to an office must still be there.
*/
const INVITATION =
  'The Officiant may invite the People to offer intercessions and thanksgivings.';
const MODULES = [
  {
    name: 'Preces',
    lines: [
      { content: 'The Preces', line_type: 'heading' },
      { content: 'O Lord, open our lips;', line_type: 'leader_dialogue' },
      {
        content: 'And our mouth shall proclaim your praise.',
        line_type: 'congregation_dialogue',
      },
    ],
  },
  {
    name: 'Intercessions',
    lines: [
      {
        content: 'Intercessions, Thanksgivings, and Praise',
        line_type: 'heading',
      },
      // Left out of the page, so not counted in a line's place.
      { content: 'Officiant', line_type: 'speaker' },
      { content: INVITATION, line_type: 'rubric' },
      {
        content: 'Before the close of the office a hymn may be sung.',
        line_type: 'rubric',
      },
      {
        content: 'Almighty God, hear us.',
        line_type: 'leader',
        drop_cap: true,
      },
    ],
  },
];

async function office(props = {}) {
  const wrapper = mount(OfficeLines, {
    props: { modules: MODULES, ...props },
    global: {
      plugins: [UiKit],
      stubs: {
        MyIntercessions: { template: '<p class="mine">MINE</p>' },
        OfficeHymn: { template: '<p class="hymn">HYMN</p>' },
      },
    },
  });
  await vi.dynamicImportSettled();
  await flushPromises();
  return wrapper;
}

beforeEach(() => {
  role.value = 'leader';
});
afterEach(() => {
  role.value = 'off';
  displayState.dropCaps = false;
  displayState.signOfTheCross = false;
  officeHymns.show = false;
});

describe('the office with chant on', () => {
  it('draws staves, and none with chant off', async () => {
    const wrapper = await office();
    expect(wrapper.findAll('.staff')).toHaveLength(2);
    role.value = 'off';
    await flushPromises();
    expect(wrapper.findAll('.staff')).toHaveLength(0);
    expect(wrapper.text()).toContain('O Lord, open our lips;');
  });

  it('keeps the ordinary office until chant has loaded', () => {
    const wrapper = mount(OfficeLines, {
      props: { modules: MODULES },
      global: { plugins: [UiKit] },
    });
    expect(wrapper.findAll('.staff')).toHaveLength(0);
    expect(wrapper.text()).toContain('O Lord, open our lips;');
  });

  it('goes back to the ordinary office when chant can’t be drawn', async () => {
    // A line the chant code can't read: its words are not text.
    const wrapper = await office({
      modules: [
        ...MODULES,
        { name: 'Broken', lines: [{ content: 7, line_type: 'spacer' }] },
      ],
    });
    expect(wrapper.findAll('.staff')).toHaveLength(0);
    expect(wrapper.text()).toContain('O Lord, open our lips;');
    expect(feedbackState.toasts.at(-1).title).toBe('Chant could not be shown');
  });

  it.each(['off', 'book', 'leader'])(
    'keeps the intercessions after their rubric (%s)',
    async (chosen) => {
      role.value = chosen;
      const wrapper = await office({
        intercessionsDate: new Date(2026, 11, 1),
      });
      expect(wrapper.findAll('.mine')).toHaveLength(1);
      expect(wrapper.text()).toMatch(/thanksgivings\.\s*MINE\s*Before/);
    }
  );

  it.each(['off', 'book', 'leader'])(
    'keeps the office hymn at its place (%s)',
    async (chosen) => {
      role.value = chosen;
      officeHymns.show = true;
      const date = new Date(2026, 11, 17);
      // After its rubric in Morning Prayer
      const morning = await office({
        hymnFor: { office: 'morning_prayer', date },
        modules: [
          {
            name: 'Intercessions',
            lines: [
              {
                content: 'Intercessions, Thanksgivings, and Praise',
                line_type: 'heading',
              },
              { content: 'A hymn or anthem may be sung.', line_type: 'rubric' },
              { content: 'Let us pause.', line_type: 'leader' },
            ],
          },
        ],
      });
      expect(morning.text()).toMatch(/be sung\.\s*HYMN\s*Let us pause/);
      // At the end of the Invitatory at Midday
      const midday = await office({
        hymnFor: { office: 'midday_prayer', date },
        modules: [
          {
            name: 'Invitatory',
            lines: [
              { content: 'Invitatory', line_type: 'heading' },
              {
                content: 'O God, make speed to save us;',
                line_type: 'leader_dialogue',
              },
              {
                content: 'O Lord, make haste to help us.',
                line_type: 'congregation_dialogue',
              },
            ],
          },
          {
            name: 'Next',
            lines: [{ content: 'The Next Part', line_type: 'heading' }],
          },
        ],
      });
      expect(midday.text()).toMatch(/help us\.\s*HYMN\s*The Next Part/);
    }
  );

  it('keeps initials on lines that are not sung', async () => {
    displayState.dropCaps = true;
    const wrapper = await office();
    expect(wrapper.findAll('p.drop-cap').map((p) => p.text())).toContain(
      'Almighty God, hear us.'
    );
  });

  it('draws the sign of the cross among the sung words', async () => {
    displayState.signOfTheCross = true;
    const wrapper = await office();
    expect(wrapper.find('.sung-line p:not(.rubric)').text()).toBe(
      'O Lord, ✠ open our lips;'
    );
  });
});
