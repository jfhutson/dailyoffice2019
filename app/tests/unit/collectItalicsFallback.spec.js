// @vitest-environment jsdom

import { mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';

import OfficeLeader from '@/components/OfficeLeader.vue';
import { addPrayersToOffice } from '@/helpers/additionalPrayers';
import { ADDITIONAL_PRAYERS } from '@/helpers/additionalPrayersData';
import { withCollectItalics } from '@/helpers/collectItalicsFallback';
import { displayState } from '@/helpers/displayPreferences';

const html =
  '<p>Bless our Bishop(s) <em>N.</em>, and keep <em>them</em> safe. <strong>Amen.</strong></p>';
const content = 'Bless our Bishop(s) N., and keep them safe.';
const modules = [
  { name: 'Prayers', lines: [{ line_type: 'leader', content }] },
];
const categories = [
  { subcategories: [{ collects: [{ uuid: 'a', text: html }] }] },
];
const italics = (segments) => segments.filter(({ em }) => em).map(({ t }) => t);

describe('withCollectItalics', () => {
  it('gives an added prayer its italics', async () => {
    const [module] = await withCollectItalics(modules, {
      extraCollects: { Compline: ['a'] },
      get: async () => ({ data: categories }),
    });
    const { segments } = module.lines[0];
    expect(segments.map(({ t }) => t).join('')).toBe(content);
    expect(italics(segments)).toEqual(['N.', 'them']);
  });

  it('asks for nothing when no prayer is added, and survives a failure', async () => {
    const get = vi.fn().mockRejectedValue(new Error('offline'));
    expect(
      await withCollectItalics(modules, { extraCollects: null, get })
    ).toBeNull();
    expect(get).not.toHaveBeenCalled();
    expect(
      await withCollectItalics(modules, {
        extraCollects: { Compline: ['a'] },
        get,
      })
    ).toBeNull();
  });
});

describe('the additional prayers in an office', () => {
  it('keep their italics', () => {
    const prayer = ADDITIONAL_PRAYERS.find(({ paragraphs }) =>
      paragraphs.some((text) => text.includes('<em>'))
    );
    const [{ lines }] = addPrayersToOffice(
      [{ name: 'Prayers', lines: [] }],
      'compline',
      [prayer.uuid],
      'traditional'
    );
    const line = lines.find(({ segments }) => segments);
    expect(line.segments.map(({ t }) => t).join('')).toBe(line.content);
    expect(line.content).not.toContain('<');
  });
});

describe('OfficeLeader', () => {
  afterEach(() => {
    displayState.signOfTheCross = false;
    displayState.signOfTheCrossPlaces = {};
  });

  it('keeps the italics beside the sign of the cross', () => {
    displayState.signOfTheCross = true;
    displayState.signOfTheCrossPlaces = { departed_and_passion: true };
    const line = {
      id: 'a',
      line_type: 'leader',
      content: 'Save N. by thy cross and passion.',
      segments: [
        { t: 'Save ', em: false },
        { t: 'N.', em: true },
        { t: ' by thy cross and passion.', em: false },
      ],
    };
    const wrapper = mount(OfficeLeader, { props: { line } });
    expect(wrapper.find('p').text()).toBe(
      'Save N. ✠ by thy cross and passion.'
    );
    expect(wrapper.find('em').text()).toBe('N.');
  });
});
