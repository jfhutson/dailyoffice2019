/*
  Tunes for the office hymns (data/hymnTunes.js): the ABC notation that
  HymnTune.vue draws with abcjs, and the timed notes that the chant player
  (helpers/chantPlayer.js) plays.
*/
import { HYMN_TUNES, TUNES_FOR_HYMNS } from '@/data/hymnTunes';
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

/** The whole tune in ABC notation, a staff to each line of the verse. */
export function tuneAbc(tune) {
  const last = tune.lines.length - 1;
  return [
    'X:1',
    `M:${tune.meter}`,
    'L:1/2',
    `K:${tune.key}`,
    ...tune.lines.flatMap((line, i) => [
      // A change of time that opens a line needs a line of its own, or abcjs
      // prints it only at the end of the staff before.
      `${line.replace(/^\[(M:[^\]]*)\] /, '$1\n')} ${i === last ? '|]' : '||'}`,
      `w:${wordsLine(line, tune.words[i])}`,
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
