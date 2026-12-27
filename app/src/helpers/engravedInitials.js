/*
  Which engraved initial opens which text, in black and white. The pictures
  come from the Illustrated Book of Common Prayer (New York, 1843), where each
  letter holds a scene from the words that it opens
  (scripts/make-engraved-initials.py). They stand at the text's first line, as
  they do in that book. A text that opens with another letter, as in another
  translation, keeps its woodcut or Lombardic initial.
*/
import initials from '@/data/engravedInitials.json';
import { displayState } from '@/helpers/displayPreferences';
import { OPENING_MARKS } from '@/helpers/openingMarks';
import {
  GLORIA_PATRI,
  canticleName,
  psalmNumber,
} from '@/helpers/paintedInitials';
import { prayerPicture } from '@/helpers/prayerInitials';

// The pictures for each canticle: the first that has its first letter opens
// it, in contemporary or in traditional English.
const CANTICLES = {
  // Engraved for these words
  benedicite: ['benedicite', '67'],
  'benedicite omnia opera domini': ['benedicite', '67'],
  benedictus: ['benedictus'],
  'cantate domino': ['cantate-domino'],
  'deus misereatur': ['deus-misereatur', '101'],
  'gloria in excelsis': ['gloria-in-excelsis'],
  jubilate: ['jubilate'],
  magnificat: ['magnificat'],
  'pascha nostrum': ['pascha-nostrum'],
  'te deum laudamus': ['te-deum'],
  venite: ['venite'],
  // The right letter, from another text that suits: the moon that governs the
  // night, for the evening hymn; the sea where chariot and horse are fallen,
  // for the Song of Moses; Peace, for Simeon's; Moses praying, for the Song of
  // Penitence.
  'benedictus es domine': ['gloria-in-excelsis', '134'],
  'cantemus domino': ['76'],
  'dignus es': ['81', '97'],
  'ecce deus': ['54'],
  'kyrie pantokrator': ['88'],
  'magna et mirabilia': ['139'],
  'nunc dimittis': ['85'],
  'phos hilaron': ['136'],
  'quaerite dominum': ['81'],
  'surge illuminare': ['pascha-nostrum'],
};

const canticlePictures = (latinName) =>
  CANTICLES[canticleName(latinName)] || [];

// Of the pictures named, the first whose letter opens the text, or null. The
// picture stands for a quotation mark before it too, as other initials do.
function fitting(names, text) {
  const letter = String(text || '')
    .replace(OPENING_MARKS, '')
    .trim()[0];
  return names.find((name) => initials[name]?.letter === letter) || null;
}

// A psalm's picture, or that of a section of Psalm 119, by its Hebrew letter
const psalmPicture = (number, section) =>
  section && section !== 'Aleph'
    ? `119-${section.toLowerCase()}`
    : String(number);

/** The picture that opens a psalm, or a section of Psalm 119, or null. */
export function engravedPsalm({ number, section, text }) {
  if (displayState.initialStyle !== 'black') return null;
  return fitting([psalmPicture(number, section)], text);
}

/**
 * Name the picture for each psalm, section of Psalm 119, canticle and prayer
 * that opens among an office module's lines, as markPrayerInitials does for
 * the prayers in color. A canticle's own page has no heading among its lines,
 * but gives its Latin name as the module's `title`.
 */
export function markEngravedInitials({ lines, dropCaps, title, ...module }) {
  const others = new Set(dropCaps);
  // The pictures that suit the text under the last heading
  let names = canticlePictures(title);
  const marked = lines.map((line, index) => {
    if (line.line_type === 'heading') {
      const number = psalmNumber(line);
      names = number ? [number] : canticlePictures(line.content);
    } else if (line.psalm_section) {
      names = [psalmPicture(119, line.content)];
    }
    const spoken = ['leader', 'congregation'].includes(line.line_type);
    // The Gloria Patri has an initial of its own.
    if (!spoken || !dropCaps.has(index) || GLORIA_PATRI.test(line.content)) {
      return line;
    }
    const initial = fitting(
      [...names, prayerPicture(line.content)],
      line.content
    );
    if (!initial) return line;
    names = [];
    others.delete(index);
    return { ...line, initial };
  });
  return { ...module, lines: marked, dropCaps: others };
}
