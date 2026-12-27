import { existsSync } from 'node:fs';
import { mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import crops from '../../scripts/painted-letters.json';
import OfficeLines from '../../src/components/OfficeLines.vue';
import letters from '../../src/data/paintedLetters.json';
import { displayState } from '../../src/helpers/displayPreferences';
import { markDropCap } from '../../src/helpers/dropCap';
import { flowerLetter, paintedLetter } from '../../src/helpers/paintedLetters';

const ALPHABET = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
const place = (painted) => painted?.style['--painted-letter'];

beforeEach(() => {
  displayState.dropCaps = true;
});
afterEach(() => {
  displayState.dropCaps = false;
  displayState.initialStyle = 'color';
});

const line = (line_type, content, more) => ({ line_type, content, ...more });
const mountOffice = () =>
  mount(OfficeLines, {
    props: {
      modules: [
        {
          name: 'Preces',
          lines: [
            line('leader_dialogue', 'O Lord, open our lips;', {
              drop_cap: true,
            }),
          ],
        },
        {
          name: 'Collect(s) of the Day',
          lines: [
            line('leader', 'Stir up your power, O Lord,', { drop_cap: true }),
            line('leader', 'Our Father, who art in heaven,', {
              drop_cap: true,
            }),
          ],
        },
      ],
    },
  });

describe('the painted alphabet', () => {
  it('has a place in the row for each letter', () => {
    expect(place(paintedLetter('And it came to pass'))).toBe('0%');
    expect(place(paintedLetter('Zion hears and is glad'))).toBe('100%');
    expect(new Set(ALPHABET.map((l) => place(paintedLetter(l)))).size).toBe(26);
    // The letter stands for a quotation mark before it too.
    expect(paintedLetter('“Behold, my servant')).toEqual(
      paintedLetter('Behold')
    );
  });

  it('leaves other scripts and letters to the typefaces', () => {
    for (const text of [
      'Él es mi roca',
      '我信上帝',
      '1 In those days',
      '',
      null,
    ]) {
      expect(paintedLetter(text), String(text)).toBe(null);
    }
  });

  it('belongs to the painted style only', () => {
    for (const style of ['woodcut', 'black']) {
      displayState.initialStyle = style;
      expect(paintedLetter('And it came to pass')).toBe(null);
    }
  });

  it('has a file, and a page of the book, for each letter', () => {
    for (const letter of ALPHABET) {
      const { file, about, source } = flowerLetter(letter);
      expect(existsSync(`public/${file}`), file).toBe(true);
      expect(existsSync(`public/${file.replace('flowers', 'gold')}`)).toBe(
        true
      );
      expect(`${about} ${source}`).not.toContain('undefined');
    }
    expect(Object.keys(crops.flowers)).toEqual(Object.keys(letters));
    expect(Object.keys(crops.gold)).toEqual(Object.keys(letters));
  });
});

describe('an office', () => {
  it('has only painted initials in the painted style', () => {
    const wrapper = mountOffice();
    const opened = wrapper.findAll('p.drop-cap');
    expect(opened).toHaveLength(2);
    for (const paragraph of opened) {
      expect(paragraph.classes()).toContain('drop-cap--painted');
      expect(paragraph.attributes('style')).toContain('--painted-letter');
    }
    expect(opened[1].classes()).toContain('drop-cap--woodcut');
    expect(wrapper.findAll('.prayer-initial')).toHaveLength(1);
  });

  it('has no pictures in the woodcut style', () => {
    displayState.initialStyle = 'woodcut';
    const wrapper = mountOffice();
    expect(wrapper.findAll('p.drop-cap')).toHaveLength(3);
    expect(wrapper.find('img').exists()).toBe(false);
    expect(wrapper.find('.drop-cap--painted').exists()).toBe(false);
  });
});

describe('a reading', () => {
  it('opens with a painted letter, whatever stands before it', () => {
    const html = markDropCap(
      '<p><sup class="versenum">4</sup>“When you pray</p><p>And then</p>'
    );
    const body = document.createElement('div');
    body.innerHTML = html;
    const [first, second] = body.querySelectorAll('p');
    expect(first.className).toContain('drop-cap--painted');
    expect(first.style.getPropertyValue('--painted-letter')).toBe('88%');
    expect(first.textContent).toBe('4“When you pray');
    expect(second.className).toContain('drop-cap--painted');
    displayState.initialStyle = 'woodcut';
    expect(markDropCap('<p>When you pray</p>')).not.toContain('painted');
  });
});
