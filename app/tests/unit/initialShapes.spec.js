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
    expect(shapeOf(title('79', psalms['79'].letter))).toContain('polygon(');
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

  it('comes in and goes out again by steps worth taking', () => {
    const known = { lessons, prayers, psalms };
    Object.entries(shapes).forEach(([folder, pictures]) => {
      Object.entries(pictures).forEach(([name, { steps = [] }]) => {
        expect(known[folder], `${folder}/${name}`).toHaveProperty(name);
        steps.reduce(
          ([lastY, lastX], [y, x]) => {
            expect(y).toBeGreaterThan(lastY);
            expect(Math.abs(x - lastX)).toBeGreaterThan(11);
            expect(x).toBeLessThanOrEqual(100);
            return [y, x];
          },
          [-1, 100]
        );
      });
    });
  });
});
