import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import OfficeCitation from '@/components/OfficeCitation.vue';

const content = 'On Luke 21:25-33, from the Breviary';
const mounted = (line) => mount(OfficeCitation, { props: { line } });

describe('OfficeCitation', () => {
  it('links a citation to its source, in a new tab', () => {
    const source_url =
      'https://archive.org/details/romanbreviaryref01cathuoft/page/n299';
    const link = mounted({ content, source_url }).get('h5 a');
    expect(link.text()).toBe(content);
    expect(link.attributes()).toMatchObject({
      href: source_url,
      target: '_blank',
      rel: 'noopener noreferrer',
    });
  });

  it('is plain text without one', () => {
    const wrapper = mounted({ content: 'MATTHEW 3:2' });
    expect(wrapper.get('h5').text()).toBe('MATTHEW 3:2');
    expect(wrapper.find('a').exists()).toBe(false);
  });
});
