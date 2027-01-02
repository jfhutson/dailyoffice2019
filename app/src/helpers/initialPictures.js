/*
  The pictures that stand for the first letter of a text (PrayerInitial.vue,
  helpers/dropCap.js for lessons, and helpers/ebook.js for e-books). In color they
  are painted and open some prayers (prayerInitials.js) and lessons
  (lessonInitials.js); in the engraved style they are engravings, and open
  psalms and canticles too (engravedInitials.js).
*/
import engravedInitials from '@/data/engravedInitials.json';
import lessonInitials from '@/data/lessonInitials.json';
import prayerInitials from '@/data/prayerInitials.json';

// The books of the engravings, by their scans at the Internet Archive
const BOOKS = {
  illustratedbooko00prot: 'Illustrated Book of Common Prayer, 1843',
  // For the Magnificat, which the book of 1843 doesn't have
  prayerbookofedwa00chur: 'Prayer Book of King Edward VII, 1903',
};

// The height of a square letter's picture; the others are larger or smaller.
const SQUARE = 320;

// The page that a letter comes from. The painted ones are from several
// manuscripts, and say so themselves.
function placeOf(initial, engraved) {
  if (!engraved) return initial;
  const { book = 'illustratedbooko00prot', page, leaf } = initial;
  return {
    source: `${BOOKS[book]}, p. ${page}`,
    link: `https://archive.org/details/${book}/page/n${leaf}/mode/1up`,
  };
}

/** The folder in public/painted/ that a painted picture is in, by its name. */
export const initialFolder = (name) =>
  lessonInitials[name] ? 'lessons' : 'prayers';

/**
 * A picture by its name: its letter and measures, its file in public/, how
 * tall it is beside a square letter's, its page in the old book, and what to
 * say about it: what the letter opens there, which for a painted one is
 * another text, and what it shows.
 */
export function textInitial(name, engraved) {
  const painted = lessonInitials[name] || prayerInitials[name];
  const initial = engraved ? engravedInitials[name] : painted;
  const { letter, opens, scene, width, height, body } = initial;
  const { source, link } = placeOf(initial, engraved);
  const what = opens ? `Initial ${letter} of ${opens}` : `Initial ${letter}`;
  return {
    letter,
    width,
    height,
    file: `${engraved ? 'engraved-initials' : `painted/${initialFolder(name)}`}/${name}.webp`,
    size: height / SQUARE,
    // How far down the picture its letter starts, as a part of the height
    top: initial.top || 0,
    // What an e-book shows of a letter with a long stem: from where to where
    // in its height, and from where in its width, as parts of them
    body,
    link,
    about: `${what}: ${scene}. ${source}`,
  };
}
