import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import lessons from '../../src/data/lessonInitials.json';
import prayers from '../../src/data/prayerInitials.json';
import psalms from '../../src/data/psalmInitials.json';
import { displayState } from '../../src/helpers/displayPreferences';
import {
  bookInitial,
  bookTitleInitial,
  INSTEAD,
} from '../../src/helpers/ebookInitials';
import { initialSize } from '../../src/helpers/paintedInitials';
import { prayerPictures } from '../../src/helpers/prayerInitials';

const all = { ...psalms, ...prayers, ...lessons };
const sizeOf = (name) =>
  psalms[name] ? initialSize(psalms[name]) : all[name].height / 320;

beforeEach(() => {
  displayState.dropCaps = true;
  displayState.initialStyle = 'color';
});
afterEach(() => {
  displayState.dropCaps = false;
});

describe('the painted initials of an e-book', () => {
  it('has names that are each of one picture', () => {
    expect(Object.keys(all)).toHaveLength(
      [psalms, prayers, lessons].flatMap(Object.keys).length
    );
  });

  it('puts a whole letter, and the same one, in the place of a tall one', () => {
    for (const [name, other] of Object.entries(INSTEAD)) {
      expect(sizeOf(name), name).toBeGreaterThan(1.8);
      if (other === null) continue;
      expect(all[other].letter, name).toBe(all[name].letter);
      expect(INSTEAD, other).not.toHaveProperty(other);
      expect(sizeOf(other), other).toBeLessThanOrEqual(1.8);
    }
  });

  it('opens a psalm with the other scene, and says which it is', () => {
    const picture = bookTitleInitial('29', 'Afferte Domino');
    expect(picture.file).toBe('painted/prayers/clergy.webp');
    expect(picture.about).toContain('A priest offers a ram before an altar');
    expect(bookTitleInitial('2', 'Quare fremuerunt?').file).toBe(
      'painted/psalms/52.webp'
    );
    expect(bookTitleInitial('1', 'Beatus vir').file).toBe(
      'painted/psalms/1.webp'
    );
    // No whole R; and no picture for another language's first letter
    expect(bookTitleInitial('gimel', 'Retribue servo tuo').file).toBe(
      'painted/letters/flowers/R.webp'
    );
    expect(bookTitleInitial('29', 'Beatus vir').file).toBe(
      'painted/letters/flowers/B.webp'
    );
  });

  it('opens lessons and prayers with theirs, and no engraving', () => {
    expect(bookInitial('romans').file).toBe('painted/psalms/heth.webp');
    expect(bookInitial('romans').about).toBe(
      'A man reads from a book. Lewis Psalter, fol. ' + psalms.heth.folio
    );
    expect(bookInitial('peace').file).toBe('painted/prayers/peace.webp');
    expect(bookInitial('confession', true).file).toMatch(/^engraved/);
  });

  it('keeps a prayer’s pictures different as they take turns', () => {
    for (const name of Object.keys(prayers)) {
      const files = prayerPictures(name).map((one) => bookInitial(one).file);
      expect(new Set(files).size, name).toBe(files.length);
    }
  });
});
