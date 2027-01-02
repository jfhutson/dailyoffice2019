import { readdirSync } from 'node:fs';
import { mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import OfficeLines from '../../src/components/OfficeLines.vue';
import Reading from '../../src/components/Reading.vue';
import initials from '../../src/data/lessonInitials.json';
import prayers from '../../src/data/prayerInitials.json';
import { displayState } from '../../src/helpers/displayPreferences';
import { officePage } from '../../src/helpers/ebook';
import { firstVerse, lessonPicture } from '../../src/helpers/lessonInitials';
import crops from '../../scripts/lesson-initials.json';

// As the ESV and Bible Gateway send a lesson
const ROMANS =
  '<h3 class="passage-heading">Greeting</h3><p><sup class="verse-num">1</sup> ' +
  'Paul, a servant of Christ Jesus, called to be an apostle,</p>' +
  '<p>To all those in Rome.</p>' +
  `<p>First, ${'I thank my God. '.repeat(90)}</p><p>For I am not ashamed.</p>`;
const HEAR = '<p><sup class="verse-num">1</sup> "Hear, O Israel: today</p>';
const boxed = (html) =>
  `<div class="passage-content"><div class="text-html">${html}</div></div>`;

const lesson = (citation, content) => [
  { line_type: 'heading', content: 'The First Lesson' },
  { line_type: 'subheading', content: citation },
  { line_type: 'reader', content: 'A reading' },
  { line_type: 'html', content },
  { line_type: 'reader', content: 'The Word of the Lord.' },
];
const modules = (lines) => [{ name: 'First Reading', lines }];
const mountLesson = (...args) =>
  mount(OfficeLines, { props: { modules: modules(lesson(...args)) } });
const mountReading = (citation, text) => {
  const passage = { name: 'The First Lesson', citation, text };
  return mount(Reading, {
    props: {
      reading: { full: passage, abbreviated: passage },
      id: 'one',
      translation: 'esv',
    },
    global: { stubs: ['UiSegmented'] },
  });
};

beforeEach(() => {
  displayState.dropCaps = true;
  displayState.initialStyle = 'color';
});
afterEach(() => {
  displayState.dropCaps = false;
  displayState.initialStyle = 'color';
});

describe('firstVerse', () => {
  it.each([
    ['Romans 1', 'romans 1:1'],
    ['Romans 1:1-7', 'romans 1:1'],
    ['Isaiah 9:1-7', 'isaiah 9:1'],
    ['ISAIAH 9:1-7', 'isaiah 9:1'],
    ['I Corinthians 1:1-9', 'i corinthians 1:1'],
    ['2 Peter 1', 'ii peter 1:1'],
    ['Acts 6:8-7:2,  7:51-60', 'acts 6:8'],
    ['Philemon 1-25', 'philemon 1:1'],
    ['Philemon', 'philemon 1:1'],
    ['Jude 17-25', 'jude 1:17'],
    ['', null],
    [undefined, null],
  ])('of %s is %s', (citation, verse) => {
    expect(firstVerse(citation)).toBe(verse);
  });
});

describe('lessonPicture', () => {
  it('goes by the verse and by the first letter', () => {
    expect(lessonPicture('Romans 1:1-7', ROMANS)).toBe('romans');
    expect(lessonPicture('Romans 1', boxed(ROMANS))).toBe('romans');
    expect(lessonPicture('Deuteronomy 9', HEAR)).toBe('moses');
    // Another translation may begin with another letter.
    expect(lessonPicture('Romans 1', '<p>This</p>')).toBeNull();
    expect(lessonPicture('Romans 2', ROMANS)).toBeNull();
    expect(lessonPicture('I John 1', '<p>In</p>')).toBeNull();
  });

  it('needs a paragraph to stand beside', () => {
    expect(
      lessonPicture('Romans 1', '<div class="poetry">Paul</div>')
    ).toBeNull();
    expect(lessonPicture('Romans 1', '')).toBeNull();
  });

  it('is only for the painted style', () => {
    displayState.initialStyle = 'woodcut';
    expect(lessonPicture('Romans 1', ROMANS)).toBeNull();
    displayState.initialStyle = 'black';
    expect(lessonPicture('Romans 1', ROMANS)).toBeNull();
  });
});

describe.each([
  ['an office', mountLesson],
  ['the Readings page', mountReading],
])('a lesson of %s', (_, show) => {
  it('opens with its picture, and keeps its words whole', () => {
    const wrapper = show('Romans 1', ROMANS);
    const link = wrapper.get('a.prayer-initial');
    expect(link.attributes('title')).toBe(
      'Initial P of Romans: Paul hands his letter to a messenger. ' +
        'Abbey Bible, fol. 423'
    );
    expect(link.get('img').attributes('src')).toBe(
      '/painted/lessons/romans.webp'
    );
    const paragraph = link.element.nextElementSibling;
    expect(paragraph.textContent).toContain('Paul, a servant');
    expect(paragraph.className).toBe('drop-cap--pictured');
  });

  it('gives no letter to the paragraphs beside the picture', () => {
    const wrapper = show('Romans 1', ROMANS);
    expect(
      wrapper.findAll('p.drop-cap').map((p) => p.text().slice(0, 3))
    ).toEqual(['For']);
  });

  it('starts lower beside a flourish that rises above the letter', () => {
    const wrapper = show('John 1', '<p>In the beginning was the Word</p>');
    const drop = wrapper.get('a.prayer-initial + .prayer-initial-drop + p');
    expect(drop.text()).toContain('In the beginning');
    const { top } = initials.john;
    expect(top).toBeGreaterThan(0.1);
    expect(wrapper.html()).toContain(`--top: ${top}`);
  });

  it('keeps an opening quotation mark in the margin', () => {
    const wrapper = show('Deuteronomy 9', HEAR);
    expect(
      wrapper.get('a.prayer-initial + p').attributes('data-opening-quote')
    ).toBe('"');
  });

  it('opens with a letter if the picture cannot be loaded', async () => {
    const wrapper = show('Romans 1', ROMANS);
    await wrapper.get('.prayer-initial__picture').trigger('error');
    expect(wrapper.find('a.prayer-initial').exists()).toBe(false);
    expect(wrapper.get('p.drop-cap--woodcut').text()).toContain('Paul');
  });

  it('has no picture with the setting off', () => {
    displayState.dropCaps = false;
    const wrapper = show('Romans 1', ROMANS);
    expect(wrapper.find('.prayer-initial').exists()).toBe(false);
  });
});

describe('a lesson in an e-book', () => {
  const page = (html) => {
    const image = { href: 'images/romans.jpg' };
    const { xhtml } = officePage(
      { date: new Date(2026, 11, 1), office: 'office/morning_prayer' },
      {
        modules: modules(lesson('Romans 1', html)),
        // The letter without its stem, which is too tall for a page
        initials: new Map([
          [`painted/lessons/romans.webp#${initials.romans.body}`, image],
        ]),
      },
      'en',
      { dropCaps: true }
    );
    return new window.DOMParser().parseFromString(
      xhtml,
      'application/xhtml+xml'
    );
  };

  it('has its picture, for the letter that the words then lack', () => {
    const doc = page(boxed(ROMANS));
    const img = doc.querySelector('.html .pictured > img');
    expect(img.getAttribute('src')).toBe('../images/romans.jpg');
    expect(img.getAttribute('alt')).toBe('P');
    expect(doc.querySelector('.drop-cap--pictured').textContent).toMatch(
      /^\s*aul, a servant/
    );
    expect(doc.querySelector('a.prayer-initial')).toBeNull();
    expect(doc.querySelectorAll('img')).toHaveLength(1);
    expect(
      doc.querySelector('.html > .opening > h3 + .pictured')
    ).not.toBeNull();
    // The rest of the text may go on to the next page.
    expect(doc.querySelector('.opening').textContent).not.toContain('ashamed');
  });

  it('does not hold a long first paragraph on one page', () => {
    const doc = page(`<p>Paul, ${'called to be an apostle, '.repeat(40)}</p>`);
    expect(doc.querySelector('.opening')).toBeNull();
    expect(doc.querySelector('img + p').getAttribute('style')).toMatch(
      /^orphans: \d$/
    );
  });
});

describe('the letters of the lessons', () => {
  it('have a picture for each one listed, and no others', () => {
    const files = readdirSync('public/painted/lessons').map((name) =>
      name.replace('.webp', '')
    );
    expect(files.sort()).toEqual(Object.keys(initials).sort());
    expect(Object.keys(crops)).toEqual(Object.keys(initials));
    for (const [name, { height }] of Object.entries(initials)) {
      expect(height, name).toBe(Math.round(320 * (crops[name].size || 1)));
      // A name is a lesson's or a prayer's, not both.
      expect(prayers[name], name).toBeUndefined();
    }
  });

  it('credit the museum where its pictures ask for it', () => {
    for (const { source, link } of Object.values(initials)) {
      expect(source.includes('(CC BY-SA 3.0)')).toBe(
        link.includes('thedigitalwalters.org')
      );
    }
  });

  it('do not show God the Father or the Trinity', () => {
    for (const { scene } of Object.values(initials)) {
      expect(scene).not.toMatch(/\bGod\b(?!’s hand)|Trinity|Creator/);
    }
  });
});
