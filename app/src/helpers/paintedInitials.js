/*
  Which painted initial opens which title. Most of the pictures come from the
  Lewis Psalter (scripts/make-psalm-initials.py), which has most of the
  canticles after the psalms. Others replace those of its letters that show God
  the Father as a man: no picture here may do that. A title without a picture
  has a letter among flowers (paintedLetters.js). Only the painted style has
  these: for the engraved style see engravedInitials.js.
*/
import initials from '@/data/psalmInitials.json';
import { displayState } from '@/helpers/displayPreferences';
import { flowerLetter } from '@/helpers/paintedLetters';

// By the canticle's Latin name, in small letters and without its commas. A
// canticle that is a psalm has the psalm's picture.
const CANTICLES = {
  // Painted for these words
  benedicite: 'benedicite',
  'benedicite omnia opera domini': 'benedicite',
  benedictus: 'benedictus',
  'cantate domino': '98',
  'cantemus domino': 'cantemus-domino',
  'deus misereatur': '67',
  magnificat: 'magnificat',
  'nunc dimittis': 'nunc-dimittis',
  'te deum laudamus': 'te-deum',
  venite: '95',
  // Painted for the same song, or the same opening words: Psalm 66 begins
  // "Jubilate Deo" too, and Psalm 100's own initial was never painted.
  'benedictus es domine': 'benedicite',
  jubilate: '66',
  'kyrie pantokrator': 'kyrie',
  // The right letter, from another text that suits: a prophet, a bishop who
  // teaches, two men in prayer, the Ascension, and the angel's trumpet for
  // "Arise, shine".
  'ecce deus': 'ego-dixi',
  'quaerite dominum': 'quicumque',
  'magna et mirabilia': '89',
  'dignus es': '110',
  'surge illuminare': '12',
  // No picture: these have a letter among flowers.
  'gloria in excelsis': 'gloria-in-excelsis',
  'pascha nostrum': 'pascha-nostrum',
  'phos hilaron': 'phos-hilaron',
};

// The Latin titles that the prayer book sets above the Hebrew letters of
// Psalm 119's sections. The server sends only the letters.
const SECTIONS = {
  Aleph: 'Beati immaculati',
  Beth: 'In quo corrigit?',
  Gimel: 'Retribue servo tuo',
  Daleth: 'Adhæsit pavimento',
  He: 'Legem pone',
  Waw: 'Et veniat super me',
  Zayin: 'Memor esto verbi tui',
  Heth: 'Portio mea, Domine',
  Teth: 'Bonitatem fecisti',
  Yodh: 'Manus tuæ fecerunt me',
  Kaph: 'Defecit anima mea',
  Lamedh: 'In æternum, Domine',
  Mem: 'Quomodo dilexi!',
  Nun: 'Lucerna pedibus meis',
  Samekh: 'Iniquos odio habui',
  Ayin: 'Feci judicium',
  Pe: 'Mirabilia',
  Sadhe: 'Justus es, Domine',
  Qoph: 'Clamavi in toto corde meo',
  Resh: 'Vide humilitatem',
  Shin: 'Principes persecuti sunt',
  Taw: 'Appropinquet deprecatio',
};

/**
 * The Latin title of a section of Psalm 119, by its Hebrew letter, and the
 * name of the title's picture; or null. The first title is also the psalm's.
 */
export function psalmSection(letter) {
  const title = SECTIONS[letter];
  if (!title) return null;
  return { title, picture: letter === 'Aleph' ? '119' : letter.toLowerCase() };
}

/** A canticle's Latin name in small letters, without its commas. */
export const canticleName = (latinName) =>
  String(latinName || '')
    .toLowerCase()
    .replace(/[^a-z ]/g, '')
    .trim();

/** The picture for a canticle's Latin name, or null. */
export function canticlePicture(latinName) {
  return CANTICLES[canticleName(latinName)] || null;
}

/**
 * The details of the picture that opens this title: the one named, if it is of
 * the title's first letter, or else that letter among flowers. Null in the
 * other styles, and for a title that can't have either.
 */
export function paintedInitial(picture, title) {
  if (displayState.initialStyle !== 'color' || !picture) return null;
  const found = initials[picture];
  return found && found.letter === title?.[0] ? found : flowerLetter(title);
}

/**
 * How much taller than a square initial: a letter with a long stem or tail
 * has its own size, and the letter I is a strip beside several lines.
 */
export function initialSize({ size, width, height }) {
  return size || (height > 2 * width ? 1.62 : 1);
}

const PSALM_HEADING = /^(?:Psalm|Salmo|詩篇) (\d+)(?::|$)/;

/** The psalm that a line is the heading of, as a string, or null. */
export const psalmNumber = (line) =>
  line?.line_type === 'heading' ? PSALM_HEADING.exec(line.content)?.[1] : null;
const sectionOf = (line) =>
  line?.psalm_section ? psalmSection(line.content) : null;

/** The Gloria Patri after the psalms and canticles, in each language. */
export const GLORIA_PATRI =
  /^(Glory be to the Father|Gloria al Padre|但願榮耀歸於聖父)/;

// What ends the text that stands beside a painted initial: the next title, or
// a block of HTML.
const ENDS_TEXT = ['heading', 'html', 'audio'];

/**
 * Name the picture for each Latin title among an office's lines: a canticle's
 * heading, and the subheading right after "Psalm 23". Each section of Psalm
 * 119 gets its own title: the first one shown has it in the psalm's place,
 * the others above their Hebrew letters. Such a title and the text after it
 * are marked `beside`, since they stand beside the picture (book.css): "text",
 * or "gloria" from the Gloria Patri on, which has an initial of its own.
 */
export function markPaintedTitles(lines) {
  let beside = null;
  return nameTitles(lines).map((line) => {
    const { picture, title } = line.section || {
      picture: line.picture,
      title: line.content,
    };
    if (paintedInitial(picture, title)) beside = 'text';
    else if (ENDS_TEXT.includes(line.line_type)) beside = null;
    else if (beside && GLORIA_PATRI.test(String(line.content || '').trim())) {
      beside = 'gloria';
    }
    return beside ? { ...line, beside } : line;
  });
}

function nameTitles(lines) {
  return lines.map((line, index) => {
    const section = sectionOf(line);
    if (section) {
      return psalmNumber(lines[index - 2]) ? line : { ...line, section };
    }
    let picture = null;
    if (line.line_type === 'heading') {
      picture = canticlePicture(line.content);
    } else if (line.line_type === 'subheading' && line.content) {
      picture = psalmNumber(lines[index - 1]);
      const first = picture && sectionOf(lines[index + 1]);
      if (first) {
        return { ...line, content: first.title, picture: first.picture };
      }
    }
    return picture ? { ...line, picture } : line;
  });
}

const SCANS = 'https://openn.library.upenn.edu/Data/0023/html/lewis_e_185.html';

// The page that a letter comes from: of the Lewis Psalter, or of the
// manuscript that it names itself.
export function initialPlace({ folio, source, link }) {
  if (source) return { source, link };
  return { source: `Lewis Psalter, fol. ${folio}`, link: `${SCANS}#a${folio}` };
}
