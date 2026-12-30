/*
  Which engraved initial opens which text, in the engraved style. The pictures
  come from the Illustrated Book of Common Prayer (New York, 1843), where each
  letter holds a scene from the words that it opens
  (scripts/make-engraved-initials.py). They stand at the text's first line, as
  they do in that book. A text that opens with another letter, as in another
  translation, keeps its Lombardic initial.
*/
import initials from '@/data/engravedInitials.json';
import { displayState } from '@/helpers/displayPreferences';
import { collectPictures } from '@/helpers/engravedCollects';
import { sentencePictures } from '@/helpers/engravedSentences';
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

// The psalms that open with another letter than in 1843, in contemporary
// English (29 and 116 in traditional too), and the pictures that open them then:
// each has the right letter, and a scene that suits the psalm.
const OTHER_PSALMS = {
  5: ['43'],
  20: ['trinity-21-epistle'], // the armor of God, for the day of trouble
  29: ['trinity-epistle'], // about the throne of the King
  35: ['lent-5-epistle'], // the soldier with the spear
  38: ['advent-4-epistle'], // one who prays
  42: ['st-matthew-gospel'], // the waters of Bethesda
  49: ['12'], // the rich man
  58: ['140'], // the venom of serpents
  62: ['epiphany-epistle'], // Paul, waiting in prison
  65: ['quinquagesima-epistle'], // the raging of the seas
  66: ['trinity-9-epistle'], // the sea turned into dry land
  67: ['easter-tuesday-epistle'], // the way made known
  81: ['cantate-domino'], // singing to the harp
  84: ['61'],
  87: ['sentences'], // the holy temple
  105: ['trinity-9-collect'], // the rock opened
  111: ['benedic-anima-mea'],
  112: ['146'], // light in the darkness
  116: ['safe-return'], // delivered from death
  118: ['christmas-epistle'],
  127: ['st-mark-epistle'],
  131: ['epiphany-1-collect'], // children with their mother
  147: ['104'], // food for the cattle
  148: ['benedic-anima-mea'], // the angels
  149: ['113'],
  150: ['16'],
  '119-beth': ['51'], // hyssop, to cleanse
  '119-heth': ['trinity-15-epistle'],
  '119-yodh': ['trinity-15-epistle'],
  '119-nun': ['quinquagesima-epistle'], // light above the sea
  '119-pe': ['trinity-15-epistle'],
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

// A psalm's own picture, or that of a section of Psalm 119, by its Hebrew
// letter, and then those that suit it in another translation
function psalmPictures(number, section) {
  const name =
    section && section !== 'Aleph' ? `119-${section.toLowerCase()}` : number;
  return [String(name), ...(OTHER_PSALMS[name] || [])];
}

/** The picture that opens a psalm, or a section of Psalm 119, or null. */
export function engravedPsalm({ number, section, text }) {
  if (displayState.initialStyle !== 'black') return null;
  return fitting(psalmPictures(number, section), text);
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
      names = number ? psalmPictures(number) : canticlePictures(line.content);
    } else if (line.psalm_section) {
      names = psalmPictures(119, line.content);
    }
    const spoken = ['leader', 'congregation'].includes(line.line_type);
    // The Gloria Patri has an initial of its own.
    if (!spoken || !dropCaps.has(index) || GLORIA_PATRI.test(line.content)) {
      return line;
    }
    const initial = fitting(
      [
        ...names,
        prayerPicture(line.content),
        ...collectPictures(line.content),
        ...sentencePictures(line.content),
      ],
      line.content
    );
    if (!initial) return line;
    names = [];
    others.delete(index);
    return { ...line, initial };
  });
  return { ...module, lines: marked, dropCaps: others };
}
