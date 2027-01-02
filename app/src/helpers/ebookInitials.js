/*
  The painted initials that an e-book has in the place of others. Some letters
  have a stem or flourish that runs far up or down the page. An e-reader can't
  set text beside a picture that tall (TALLEST_EM in ebook.js), and all of it
  would be too small to see. The book has another picture there: whole, of the
  same letter, and with a scene that suits the text too.
*/
import psalms from '@/data/psalmInitials.json';
import { textInitial } from '@/helpers/initialPictures';
import {
  initialPlace,
  initialSize,
  paintedInitial,
} from '@/helpers/paintedInitials';
import { flowerLetter } from '@/helpers/paintedLetters';

// A man reads from a book: for the letters of Paul and Peter
const READER = 'heth';

// By the pictures' names in psalmInitials.json, prayerInitials.json and
// lessonInitials.json. Null: no other scene has the letter, so the book has the
// one among flowers.
export const INSTEAD = {
  // Psalms and their sections
  2: '52', // Saul threatens David: "the rulers take counsel"
  6: '102', // David kneels before Christ
  7: '63', // David with sword and shield
  8: 'kaph', // The Christ Child: "out of the mouth of babes"
  12: '69', // David calls for help in deep water
  13: null,
  15: '67', // Aaron at the Ark: "who may dwell in your tabernacle?"
  18: '54', // David and Saul, from whom he was delivered
  21: '27', // David is crowned
  22: '50', // A lamb is offered
  24: '110', // The Ascension: "the King of glory shall come in"
  25: 'mary-magdalene', // She kneels before the risen Christ
  28: 'daniel', // Among the lions: a cry for help
  29: 'clergy', // The same scene, a priest who offers a ram
  32: 'messenger', // John the Baptist, for a baptism
  33: '45', // David plays the harp there too
  37: '62', // A tower falls on a man: the end of the wicked
  38: '130', // Jonah, for a psalm of penitence
  41: '112', // The same scene, bread for the poor
  44: '60', // David speaks with a man
  56: '51', // Nathan and David: both begin "Miserere mei"
  58: '129', // A man is stoned as he prays
  68: '30', // A bishop blesses a church, for the Ark
  73: 'mem', // A teacher, for Moses and the Law
  77: '95', // David prays before Christ
  89: '132', // The promise to David, fulfilled in Christ
  91: '84', // A priest at the altar
  146: 'before-the-cross', // A kneeling emperor, for a king in prayer
  gimel: null,
  // Prayers: none that the same prayer has in another turn
  'compline-confession': 'confession', // A man carries a lamb
  'humbled-king': 'mary-magdalene', // Kneeling too
  expulsion: 'isaac', // Another angel with a sword, and mercy
  absolution: 'three-marys', // The Resurrection too
  perils: 'the-way', // Christ, for "Lighten our darkness"
  chrysostom: 'daniel', // The same scene
  // Lessons
  romans: READER,
  '1-corinthians': READER,
  '2-corinthians': READER,
  galatians: READER,
  ephesians: READER,
  philippians: READER,
  colossians: READER,
  '1-thessalonians': READER,
  '2-thessalonians': READER,
  '1-timothy': READER,
  '2-timothy': READER,
  titus: READER,
  philemon: READER,
  '1-peter': READER,
  john: 'john-baptist', // Of whom the chapter tells
  nativity: '85', // The same scene
  rock: 'thanksgiving', // The same scene
  throne: 'among-angels', // Christ enthroned
};

const instead = (name) => (name in INSTEAD ? INSTEAD[name] : name);

const psalmPicture = (name, initial = psalms[name]) => ({
  letter: initial.letter,
  width: initial.width,
  height: initial.height,
  file: initial.file || `painted/psalms/${name}.webp`,
  size: initialSize(initial),
  about: `${initial.about || initial.scene}. ${initialPlace(initial).source}`,
});

const scenePicture = (name) =>
  psalms[name] ? psalmPicture(name) : textInitial(name);

/** The picture that opens a prayer or lesson in the book, by its name. */
export const bookInitial = (name, black) =>
  black ? textInitial(name, true) : scenePicture(instead(name));

/** The one that opens a Latin title, by the picture's name there; or null. */
export function bookTitleInitial(name, title) {
  const initial = paintedInitial(name, title);
  if (!initial) return null;
  // That letter among flowers, for want of the picture or of its letter
  if (initial.file) return psalmPicture(name, initial);
  const other = instead(name);
  return other ? scenePicture(other) : psalmPicture(name, flowerLetter(title));
}
