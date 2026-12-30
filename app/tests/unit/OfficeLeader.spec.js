// @vitest-environment jsdom

import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import OfficeLeader from '@/components/OfficeLeader.vue';

const content = 'Bless your servant(s) N., and keep him safe.';

describe('OfficeLeader', () => {
  it('sets the italics of a collect without changing its words', () => {
    const segments = [
      { t: 'Bless your servant', em: false },
      { t: '(s)', em: true },
      { t: ' ', em: false },
      { t: 'N.', em: true },
      { t: ', and keep ', em: false },
      { t: 'him', em: true },
      { t: ' safe.', em: false },
    ];
    const wrapper = mount(OfficeLeader, {
      props: { line: { id: 'a', content, segments } },
    });
    expect(wrapper.find('p').text()).toBe(content);
    expect(wrapper.findAll('em').map((em) => em.text())).toEqual([
      '(s)',
      'N.',
      'him',
    ]);
  });

  it('shows plain content when there are no segments', () => {
    const wrapper = mount(OfficeLeader, {
      props: { line: { id: 'a', content } },
    });
    expect(wrapper.find('p').text()).toBe(content);
    expect(wrapper.find('em').exists()).toBe(false);
  });
});
