/*
  Music for the office hymns: their plainsong (data/hymnChants.js) or, where
  the reader chooses, their modern tunes (data/hymnTunes.js). Here are the ABC
  notation that HymnTune.vue draws with abcjs, and the timed notes that the
  chant player (helpers/chantPlayer.js) plays.
*/
import { CHANTS_FOR_HYMNS, HYMN_CHANTS } from '@/data/hymnChants';
import { HYMN_TUNES, TUNES_FOR_HYMNS } from '@/data/hymnTunes';
import { pulseFor } from '@/helpers/chantPlayer';
import { TUNE_BOOK_URL } from '@/helpers/officeHymns';

/** The page of the edition with music where a tune is printed. */
export function tunePageUrl(tune) {
  return `${TUNE_BOOK_URL}/page/n${tune.leaf}/mode/1up`;
}

/**
 * The tune of a hymn of The English Hymnal, with the words of a verse, or null.
 * verse is the first verse sung, for a hymn used in part.
 */
export function hymnTuneFor(number, verse = 1) {
  const setting = { ...TUNES_FOR_HYMNS[number] };
  if (verse > 1) Object.assign(setting, setting.laterVerses?.[verse]);
  const { tune, words } = setting;
  return tune ? { ...HYMN_TUNES[tune], words } : null;
}

/**
 * The plainsong of a hymn, with the words of a verse, or null. verse is the
 * first verse sung, and feria is for a hymn with a chant of its own on days
 * that are not Sundays or feasts.
 */
export function hymnChantFor(number, { verse = 1, feria = false } = {}) {
  const setting = { ...CHANTS_FOR_HYMNS[number] };
  if (verse > 1) {
    const { laterVerses } = setting;
    // The words given for a chant are its first verse.
    Object.assign(setting, { words: null }, laterVerses?.[verse]);
  }
  const chant = HYMN_CHANTS[(feria && setting.feria) || setting.chant];
  if (!chant) return null;
  return {
    ...chant,
    isChant: true,
    number: Number(number),
    leaf: setting.leaf,
    source: setting.source || 'the Sarum Antiphoner',
    words: setting.words || hymnTuneFor(number, verse).words,
  };
}

// A line without its marks: fermatas, changes of time, and triplet signs.
const bare = (line) => line.replace(/![^!]*!|\[[^\]]*\]|\(3:2:2/g, '');

/** How many notes each syllable of a line of a tune has, slurred or tied. */
export function notesPerSyllable(line) {
  return bare(line)
    .match(/\([^)]*\)|[A-Ga-g][^A-Ga-g(]*-[^A-Ga-g]*[A-Ga-g]|[A-Ga-g]/g)
    .map((group) => group.match(/[A-Ga-g]/g).length);
}

/**
  For each note on the staff, the index of the note heard: tied notes are
  printed as two but heard as one.
*/
export function heardNotes(lines) {
  let heard = -1;
  let tied = false;
  return bare(lines.join(' '))
    .match(/[A-Ga-g][^A-Ga-g]*/g)
    .map((note) => {
      if (!tied) heard += 1;
      tied = note.includes('-');
      return heard;
    });
}

/**
 * A line of words as syllables: "Be-fore the" → ["Be-", "fore", "the"]. "~"
 * joins two words sung to one note: "The~e-ter-nal".
 */
export function syllablesOf(words) {
  return words.match(/[^\s=-]+[=-]?/g) || [];
}

// ABC's words line: "-" and a space divide syllables, "\-" is a real hyphen,
// "*" passes over a note, for the later notes of a slur, and "~" is a space,
// which keeps the ends of words apart where the notes are close.
function wordsLine(line, words) {
  const counts = notesPerSyllable(line);
  return syllablesOf(words)
    .map((syllable, i) => {
      const held = ' *'.repeat(Math.max(0, (counts[i] || 1) - 1));
      const end = /[=-]$/.test(syllable) ? '' : '~';
      return syllable.replace('=', '\\-') + end + held;
    })
    .join(' ');
}

/**
 * The whole tune or chant in ABC notation, a staff to each line of the verse.
 * A chant is in black notes of one length, without bars.
 */
export function tuneAbc(tune) {
  const last = tune.lines.length - 1;
  return [
    'X:1',
    `M:${tune.isChant ? 'none' : tune.meter}`,
    `L:${tune.isChant ? '1/4' : '1/2'}`,
    `K:${tune.key}`,
    // The stems are hidden (HymnTune.vue), but keep every slur below its notes.
    ...(tune.isChant ? ['V:1 stem=up'] : []),
    ...tune.lines.flatMap((line, i) => [
      // A change of time that opens a line needs a line of its own, or abcjs
      // prints it only at the end of the staff before.
      `${line.replace(/^\[(M:[^\]]*)\] /, '$1\n')} ${i === last ? '|]' : '||'}`,
      // Two verses can stand under one staff.
      ...[tune.words[i]].flat().map((words) => `w:${wordsLine(line, words)}`),
    ]),
  ].join('\n');
}

/**
  A timeline for createChantPlayer from the notes abcjs reads in the tune
  (setUpAudio(), which counts in whole notes). Each note is also a "syllable"
  with its index, so that the note being played can be lit.
*/
export function tuneTimeline(audio, tempo) {
  const seconds = (wholeNotes) => (wholeNotes * 2 * 60) / tempo;
  const notes = audio.tracks
    .flat()
    .filter((event) => event.cmd === 'note')
    .map((event) => ({
      midi: event.pitch,
      start: seconds(event.start),
      end: seconds(event.start + event.duration),
    }));
  return {
    notes,
    syllables: notes.map(({ start, end }, index) => ({ index, start, end })),
    duration: notes.length ? notes[notes.length - 1].end : 0,
  };
}

/**
  The same for a chant. Its notes are equal, at the pace of the psalms; the
  last of each line is held for two, with a breath after it.
*/
export function chantTimeline(audio, lines) {
  const pulse = pulseFor('normal');
  const lineEnds = new Set();
  let count = 0;
  lines
    .flatMap((line) => line.split(/\|+/))
    .forEach((line) => {
      count += line.match(/[A-Ga-g]/g).length;
      lineEnds.add(count - 1);
    });
  let time = 0;
  const notes = audio.tracks
    .flat()
    .filter((event) => event.cmd === 'note')
    .map((event, index) => {
      const start = time;
      const end = start + pulse * (lineEnds.has(index) ? 2 : 1);
      time = end + (lineEnds.has(index) ? pulse / 2 : 0);
      return { midi: event.pitch, start, end };
    });
  return {
    notes,
    syllables: notes.map(({ start, end }, index) => ({ index, start, end })),
    duration: notes.length ? notes[notes.length - 1].end : 0,
  };
}
