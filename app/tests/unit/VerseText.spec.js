import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import OfficeCongregation from '@/components/OfficeCongregation.vue';
import OfficeLeader from '@/components/OfficeLeader.vue';

const show = (component, line) => mount(component, { props: { line } });

describe('the asterisk in a psalm verse', () => {
  it('is set apart from the words, which stay as they were', () => {
    for (const component of [OfficeLeader, OfficeCongregation]) {
      const wrapper = show(component, {
        content: 'The Lord is my shepherd; *',
        preface: 1,
      });
      expect(wrapper.find('.verse-asterisk').text()).toBe('*');
      expect(wrapper.find('p').element.textContent).toBe(
        '1\u00a0The Lord is my shepherd;\u00a0*'
      );
    }
  });

  it('keeps its place inside a line, and the space after the number', () => {
    const wrapper = show(OfficeLeader, {
      content: 'Praise him; * all you his saints',
      preface: 2,
      extra_space_before: true,
    });
    expect(wrapper.find('p').element.textContent.trim()).toBe(
      '2 Praise him;\u00a0* all you his saints'
    );
  });

  it('is absent from lines without one', () => {
    const wrapper = show(OfficeLeader, { content: 'Let us pray.' });
    expect(wrapper.find('.verse-asterisk').exists()).toBe(false);
    expect(wrapper.find('p').text()).toBe('Let us pray.');
  });
});
