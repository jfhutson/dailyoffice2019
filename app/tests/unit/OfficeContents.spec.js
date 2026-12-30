import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import OfficeContents from '@/components/OfficeContents.vue';
import UiSheet from '@/ui/UiSheet.vue';

let wrapper;

async function mountContents(titles) {
  document.body.innerHTML = `<div id="main">${titles
    .map((title) => `<div><h2>${title}</h2></div>`)
    .join('')}</div>`;
  wrapper = mount(OfficeContents, {
    attachTo: document.body,
    global: {
      components: { UiSheet },
      stubs: { UiIcon: true, transition: true },
    },
  });
  await nextTick();
  await nextTick();
}

const button = () => document.querySelector('.contents-button');

async function scrollTo(y) {
  window.scrollY = y;
  window.dispatchEvent(new Event('scroll'));
  await nextTick();
}

describe('OfficeContents on small screens', () => {
  beforeEach(() => {
    window.scrollY = 0;
    Element.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    wrapper.unmount();
    document.body.innerHTML = '';
    delete Element.prototype.scrollIntoView;
  });

  it('hides the button while reading down and returns it on scrolling up', async () => {
    await mountContents(['Confession', 'Psalms', 'Lessons']);
    expect(button()).not.toBeNull();
    await scrollTo(500);
    expect(button()).toBeNull();
    await scrollTo(450);
    expect(button()).not.toBeNull();
  });

  it('opens the list, marks the section being read, and jumps', async () => {
    await mountContents(['Confession', 'Psalms', 'Lessons']);
    const tops = [-400, -10, 900];
    const headings = [...document.querySelectorAll('#main h2')];
    headings.forEach((heading, i) => {
      heading.getBoundingClientRect = () => ({ top: tops[i] });
    });
    button().click();
    await nextTick();
    const links = [...document.querySelectorAll('.contents-sheet a')];
    expect(links.map((a) => a.textContent)).toEqual([
      'Confession',
      'Psalms',
      'Lessons',
    ]);
    expect(links[1].getAttribute('aria-current')).toBe('location');

    links[2].click();
    await nextTick();
    await nextTick();
    expect(document.querySelector('.contents-sheet')).toBeNull();
    expect(Element.prototype.scrollIntoView.mock.contexts.at(-1)).toBe(
      headings[2]
    );
    expect(document.activeElement).toBe(headings[2]);
  });

  it('shows no button for an office with few sections', async () => {
    await mountContents(['Psalm', 'Prayers']);
    expect(button()).toBeNull();
  });
});
