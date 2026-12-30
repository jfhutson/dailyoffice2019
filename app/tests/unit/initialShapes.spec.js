import { mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import PaintedTitle from '../../src/components/PaintedTitle.vue';
import PrayerInitial from '../../src/components/PrayerInitial.vue';
import shapes from '../../src/data/initialShapes.json';
import prayers from '../../src/data/prayerInitials.json';
import psalms from '../../src/data/psalmInitials.json';
import { displayState } from '../../src/helpers/displayPreferences';
import { initialShape } from '../../src/helpers/initialShapes';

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
    const [[y, x]] = shapes.prayers.confession;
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

  it('only moves left going down', () => {
    const known = { prayers, psalms };
    Object.entries(shapes).forEach(([folder, pictures]) => {
      Object.entries(pictures).forEach(([name, steps]) => {
        expect(known[folder], `${folder}/${name}`).toHaveProperty(name);
        steps.reduce(
          ([lastY, lastX], [y, x]) => {
            expect(y).toBeGreaterThan(lastY);
            expect(x).toBeLessThan(lastX);
            return [y, x];
          },
          [0, 100]
        );
      });
    });
  });
});
