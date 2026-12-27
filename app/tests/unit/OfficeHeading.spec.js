import { mount } from '@vue/test-utils';
import { expect, it } from 'vitest';
import OfficeHeading from '@/components/OfficeHeading.vue';

it('sets the title of a book in a heading in italics', () => {
  const content = 'Poem from the <em>Christian Year</em>';
  const heading = mount(OfficeHeading, { props: { line: { content } } });
  expect(heading.get('h2').text()).toBe('Poem from the Christian Year');
  expect(heading.get('h2 em').text()).toBe('Christian Year');
});
