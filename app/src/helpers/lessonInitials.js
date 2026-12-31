/*
  Which painted initial opens which lesson: the Gospels, and other readings. Each
  is of the lesson's first letter, with a scene from it or one that suits it; many
  opened the same book in a Latin Bible (scripts/make-lesson-initials.py). A
  translation that starts with another letter has a letter among flowers instead.
*/
import lessonInitials from '@/data/lessonInitials.json';
import prayerInitials from '@/data/prayerInitials.json';
import { displayState } from '@/helpers/displayPreferences';
import { openingLetter } from '@/helpers/dropCap';

// The names of the pictures, by the verse where the lesson starts.
const LESSONS = {
  'Romans 1:1': 'romans',
  'I Corinthians 1:1': '1-corinthians',
  'II Corinthians 1:1': '2-corinthians',
  'Galatians 1:1': 'galatians',
  'Ephesians 1:1': 'ephesians',
  'Philippians 1:1': 'philippians',
  'Colossians 1:1': 'colossians',
  'I Thessalonians 1:1': '1-thessalonians',
  'II Thessalonians 1:1': '2-thessalonians',
  'I Timothy 1:1': '1-timothy',
  'II Timothy 1:1': '2-timothy',
  'Titus 1:1': 'titus',
  'Philemon 1:1': 'philemon',
  'I Peter 1:1': '1-peter',
  'II Peter 1:1': '2-peter',
  'James 1:1': 'james',
  'Jude 1:1': 'jude',
  'John 1:1': 'john',
  'Luke 1:26': 'annunciation',
  'Ruth 1:1': 'ruth',
  'Ezra 1:1': 'ezra',
  'Matthew 3:1': 'john-baptist',
  'Luke 2:22': 'presentation',
  'Luke 1:46': 'visitation',
  'John 14:1': 'the-way',
  'John 10:11': 'shepherd',
  'Mark 6:30': 'apostles',
  'Mark 7:1': 'pharisees',
  'Matthew 16:13': 'peter-paul',
  'John 12:31': 'lifted-up',
  'John 13:1': 'last-supper',
  'Matthew 26:31': 'gethsemane',
  'Luke 22:39': 'betrayal',
  'Luke 23:26': 'crucifixion',
  'John 19:1': 'pilate',
  'Matthew 28:1': 'two-marys',
  'Matthew 28:9': 'mary-magdalene',
  'John 20:19': 'peace',
  'Genesis 22:1': 'isaac',
  'Exodus 17:1': 'rock',
  'Deuteronomy 9:1': 'moses',
  'Isaiah 9:1': 'nativity',
  'Ezekiel 47:1': 'temple-water',
  'Daniel 12:1': 'daniel',
  'Malachi 3:1': 'messenger',
  'Acts 6:8': 'stephen',
  'Acts 10:34': 'pentecost',
  'Acts 26:1': 'conversion',
  'Titus 2:11': 'grace-appeared',
  'Hebrews 13:1': 'emmaus',
  'Revelation 1:1': 'majesty',
  'Revelation 2:18': 'throne',
  'Revelation 7:9': 'tears',
  'Revelation 9:1': 'trumpet',
};

const PARTS =
  /^(?:([1-3]|I{1,3})\s+)?([A-Za-z ]*[A-Za-z])\s*(?:(\d+)(?::(\d+))?)?/i;
const ONE_CHAPTER = ['philemon', 'jude'];
const key = (number, book, chapter, verse) =>
  `${number ? `${number} ` : ''}${book} ${chapter}:${verse}`.toLowerCase();

/**
 * The verse where a citation starts, such as "ii peter 1:1" for "2 Peter 1".
 * A book of one chapter may be cited by its verses alone: "Philemon 1-25".
 */
export function firstVerse(citation) {
  const parts = PARTS.exec(String(citation || '').trim());
  if (!parts) return null;
  const [, number, book, chapter = '1', verse] = parts;
  const roman = /^\d/.test(number || '') ? 'I'.repeat(number) : number;
  if (!verse && ONE_CHAPTER.includes(book.toLowerCase())) {
    return key(roman, book, 1, chapter);
  }
  return key(roman, book, chapter, verse || 1);
}

const PICTURES = new Map(
  Object.entries(LESSONS).map(([verse, name]) => [verse.toLowerCase(), name])
);

/**
 * The name of the picture that opens a lesson, by its citation and its HTML, or
 * null: for another lesson, another first letter, or another style.
 */
export function lessonPicture(citation, html) {
  if (displayState.initialStyle !== 'color') return null;
  const name = PICTURES.get(firstVerse(citation));
  if (!name) return null;
  const { letter } = lessonInitials[name] || prayerInitials[name];
  return openingLetter(html) === letter ? name : null;
}

/**
 * Name the picture for each lesson among an office module's lines, as `initial`.
 * A lesson is a line of HTML, and the subheading before it is its citation.
 */
export function markLessonInitials(lines) {
  let citation = null;
  return lines.map((line) => {
    if (line.line_type === 'subheading') citation = line.content;
    else if (line.line_type === 'heading') citation = null;
    if (line.line_type !== 'html' || !citation) return line;
    const initial = lessonPicture(citation, line.content);
    return initial ? { ...line, initial } : line;
  });
}
