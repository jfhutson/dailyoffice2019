import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import Commemoration from '@/components/Commemoration.vue';
import UiTag from '@/ui/UiTag.vue';

const BOOK = {
  source: 'Lesser Feasts and Fasts',
  origin: 'TEC',
  title: '',
  url: 'https://example.org/lff.pdf#page=42',
  pdf: true,
};
const BLOG = {
  source: 'For All the Saints',
  origin: 'blog',
  title: '',
  url: 'https://example.org/william-laud/',
  pdf: false,
};

const WIKIPEDIA = 'https://en.wikipedia.org/wiki/William_Laud';

function mountWith(
  biography_links,
  info = 'biography_links',
  links = [WIKIPEDIA]
) {
  return mount(Commemoration, {
    props: {
      commemoration: {
        uuid: 'c1',
        name: 'William Laud',
        colors: ['red'],
        links,
        ai_one_sentence: 'Archbishop of Canterbury.',
        biography_links,
      },
    },
    global: {
      components: { UiTag },
      mocks: { $store: { state: { settings: { commemoration_info: info } } } },
      stubs: { UiIcon: true, RouterLink: true },
    },
  });
}

describe('Commemoration Info: biography links', () => {
  it('folds the links away under "Further reading"', () => {
    const list = mountWith([BOOK, BLOG]).find('details');
    expect(list.find('summary').text()).toBe('Further reading');
    expect(list.attributes('open')).toBeUndefined();
    expect(list.findAll('a')).toHaveLength(3);
  });

  it('links to every source, Wikipedia first, and marks the PDFs', () => {
    const items = mountWith([BOOK, BLOG]).findAll('li');
    expect(items.map((li) => li.find('a').attributes('href'))).toEqual([
      WIKIPEDIA,
      BOOK.url,
      BLOG.url,
    ]);
    expect(items.map((li) => li.find('a').text())).toEqual([
      'Wikipedia',
      'Lesser Feasts and Fasts (TEC)',
      'For All the Saints (blog)',
    ]);
    expect(items.map((li) => li.find('.ui-tag').exists())).toEqual([
      false,
      true,
      false,
    ]);
    expect(items[1].text()).toMatch(/\(TEC\)\s+PDF$/);
  });

  it('names each life when a source has several', () => {
    const lives = ['Lydia', 'Dorcas'].map((title, i) => ({
      ...BOOK,
      title,
      url: `https://example.org/lff.pdf#page=${i}`,
    }));
    const links = mountWith(lives, 'biography_links', []).findAll('a');
    expect(links.map((a) => a.text())).toEqual([
      'Lesser Feasts and Fasts (TEC): Lydia',
      'Lesser Feasts and Fasts (TEC): Dorcas',
    ]);
  });

  it('names the Wikipedia articles when there are several', () => {
    const links = mountWith([], 'biography_links', [
      'https://en.wikipedia.org/wiki/Saint_Timothy',
      'https://en.wikipedia.org/wiki/C%C3%A6dmon',
    ]).findAll('a');
    expect(links.map((a) => a.text())).toEqual([
      'Wikipedia: Saint Timothy',
      'Wikipedia: C\u00e6dmon',
    ]);
  });

  it.each([[[]], [undefined]])('still offers Wikipedia with %s', (links) => {
    expect(mountWith(links).findAll('details a')).toHaveLength(1);
  });

  it('shows nothing without any links', () => {
    const wrapper = mountWith([], 'biography_links', []);
    expect(wrapper.find('details').exists()).toBe(false);
  });

  it.each(['full_hagiography', 'wikipedia', 'off'])(
    'shows none when the reader chose %s',
    (info) => {
      expect(mountWith([BOOK], info).html()).not.toContain(BOOK.url);
    }
  );
});
