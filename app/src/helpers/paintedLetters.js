/*
  The painted alphabet, for every text that has no picture of its own: letters
  among flowers, and smaller ones in gold (scripts/make-painted-letters.py).
  book.css draws them in the place of the text's first letter, from one file
  with the whole alphabet in a row.
*/
import { reactive } from 'vue';
import letters from '@/data/paintedLetters.json';
import { displayState } from '@/helpers/displayPreferences';
import { OPENING_MARKS } from '@/helpers/openingMarks';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const FOLDER = 'painted/letters'; // in public/

// Whether the two files are there; without them the typefaces' letters show.
const files = reactive({ asked: false, missing: false });

function askForFiles() {
  if (files.asked || typeof window === 'undefined') return;
  files.asked = true;
  for (const style of ['flowers', 'gold']) {
    const picture = new window.Image();
    picture.onerror = () => {
      files.missing = true;
    };
    picture.src = `${import.meta.env.BASE_URL}${FOLDER}/${style}.webp`;
  }
}

/** The files of the whole alphabet, each letter in its own, for e-books. */
export const paintedLetterFiles = () =>
  displayState.initialStyle === 'color'
    ? ['flowers', 'gold'].flatMap((style) =>
        [...ALPHABET].map((letter) => letterFile(letter, style === 'flowers'))
      )
    : [];

/** A letter's own file in public/: among flowers, or a small gold one. */
export const letterFile = (letter, flowers) =>
  `${FOLDER}/${flowers ? 'flowers' : 'gold'}/${letter}.webp`;

/**
 * What a paragraph needs for its first letter to be a painted one: a class
 * and a style, to bind to it. Null in the other styles, and for a letter that
 * the alphabet doesn't have.
 */
export function paintedLetter(text) {
  if (displayState.initialStyle !== 'color' || files.missing) return null;
  const letter = String(text || '')
    .replace(OPENING_MARKS, '')
    .trim()[0];
  const index = letter ? ALPHABET.indexOf(letter) : -1;
  if (index < 0) return null;
  askForFiles();
  const place = (100 * index) / (ALPHABET.length - 1);
  return {
    class: 'drop-cap--painted',
    style: { '--painted-letter': `${place}%` },
  };
}

/**
 * The letter that opens a Latin title without a picture of its own, described
 * as those in psalmInitials.json are; or null.
 */
export function flowerLetter(title) {
  const letter = title?.[0];
  if (!letter || !ALPHABET.includes(letter)) return null;
  // The scribe wrote I for J and U for V. A W is the M upside down.
  const own = { J: 'I', V: 'U', W: 'M' }[letter] || letter;
  const { folio, flowers } = letters[own];
  return {
    letter,
    file: letterFile(letter, true),
    about: `Painted initial ${own}, with ${flowers}`,
    source: `Alphabet Book, 16th century, Walters Art Museum W.200, fol. ${folio}`,
    link: 'https://www.thedigitalwalters.org/Data/WaltersManuscripts/html/W200/description.html',
    width: 320,
    height: 320,
  };
}
