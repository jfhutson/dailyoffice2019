import { mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import PaintedTitle from '../../src/components/PaintedTitle.vue';
import PrayerInitial from '../../src/components/PrayerInitial.vue';
import shapes from '../../src/data/initialShapes.json';
import lessons from '../../src/data/lessonInitials.json';
import prayers from '../../src/data/prayerInitials.json';
import psalms from '../../src/data/psalmInitials.json';
import { displayState } from '../../src/helpers/displayPreferences';
import { initialEdge, initialShape } from '../../src/helpers/initialShapes';

const shapeOf = (wrapper) => wrapper.get('a').element.style.shapeOutside || '';
const prayer = (initial) =>
  mount(PrayerInitial, { props: { line: { initial, content: 'Almighty' } } });
const title = (picture, words) =>
  mount(PaintedTitle, { props: { picture, title: words } });

beforeEach(() => {
  displayState.dropCaps = true;
  displayState.initialStyle = 'color';
});

afterEach(() => {
  displayState.dropCaps = false;
  displayState.initialStyle = 'color';
});

describe('the text beside a painted letter', () => {
  it('comes in under a letter with a tail', () => {
    const [[y, x]] = shapes.prayers.confession.steps;
    const shape = initialShape('prayers', 'confession');
    expect(shape).toContain(
      `calc(100% + var(--initial-gap)) ${y}%, ` +
        `calc(${x}% + var(--initial-gap)) ${y}%`
    );
    expect(shapeOf(prayer('confession'))).toContain('polygon(');
    expect(shapeOf(title('29', psalms['29'].letter))).toContain('polygon(');
  });

  it('keeps clear of a square letter', () => {
    expect(initialShape('prayers', 'our-father')).toBeNull();
    expect(shapeOf(prayer('our-father'))).toBe('');
  });

  it('keeps clear of an engraving, which has no tail', () => {
    displayState.initialStyle = 'black';
    expect(shapeOf(prayer('confession'))).toBe('');
  });

  it('keeps clear of a letter among flowers in the place of a picture', () => {
    expect(shapeOf(title('79', 'Beatus vir'))).toBe('');
  });

  it('lines up with the letter, whose tail hangs in the margin', () => {
    const edgeOf = (wrapper) =>
      Number(wrapper.get('a').element.style.getPropertyValue('--edge'));
    const { width, height } = prayers.confession;
    const { edge } = shapes.prayers.confession;
    expect(edge).toBeGreaterThan(30);
    expect(initialEdge('prayers', 'confession', { width, height })).toBeCloseTo(
      ((edge / 100) * width) / height
    );
    expect(edgeOf(prayer('confession'))).toBeGreaterThan(0.25);
    expect(edgeOf(title('135', psalms['135'].letter))).toBeGreaterThan(0.1);
    // Not a square letter, nor one among flowers in a picture's place
    expect(edgeOf(prayer('our-father'))).toBe(0);
    expect(edgeOf(title('135', 'Beatus vir'))).toBe(0);
    displayState.initialStyle = 'black';
    expect(edgeOf(prayer('confession'))).toBe(0);
  });

  it('starts level with a psalm’s letter that has a stem above it', () => {
    const topOf = (wrapper) =>
      Number(wrapper.element.style.getPropertyValue('--top'));
    // The D of "Domine, ne in furore" is the lower half of its picture.
    const low = title('6', 'Domine, ne in furore');
    expect(topOf(low)).toBeGreaterThan(0.45);
    expect(low.classes()).toContain('painted-title--lowest');
    expect(title('25', 'Ad te').classes()).toContain('painted-title--low');
    // The stem of an L is the letter. And a letter among flowers is square.
    for (const [name, words] of [
      ['121', 'Levavi oculos'],
      ['23', 'Dominus regit me'],
      ['6', 'Beatus vir'],
    ]) {
      expect(topOf(title(name, words)), name).toBe(0);
      expect(title(name, words).classes().join()).not.toContain('--low');
    }
  });

  it('has a straight edge, which moves only once beside a picture', () => {
    const known = { lessons, prayers, psalms };
    Object.entries(shapes).forEach(([folder, pictures]) => {
      Object.entries(pictures).forEach(([name, { steps = [] }]) => {
        expect(known[folder], `${folder}/${name}`).toHaveProperty(name);
        const moves = steps.filter(([y]) => y > 0);
        expect(moves.length, `${folder}/${name}`).toBeLessThanOrEqual(1);
        steps.forEach(([, x]) => expect(x).toBeLessThanOrEqual(100));
      });
    });
  });
});
