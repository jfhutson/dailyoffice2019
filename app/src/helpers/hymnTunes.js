/*
  Tunes for the office hymns (data/hymnTunes.js): the ABC notation that
  HymnTune.vue draws with abcjs, and the timed notes that the chant player
  (helpers/chantPlayer.js) plays.
*/
import { HYMN_TUNES, TUNES_FOR_HYMNS } from '@/data/hymnTunes';

/** The tune of a hymn of The English Hymnal, with its first verse, or null. */
export function hymnTuneFor(number) {
  const setting = TUNES_FOR_HYMNS[number];
  return setting ? { ...HYMN_TUNES[setting.tune], words: setting.words } : null;
}

/** How many notes each syllable of a line of a tune has. */
export function notesPerSyllable(line) {
  return line
    .replace(/![^!]*!/g, '')
    .match(/\([^)]*\)|[A-Ga-g]/g)
    .map((group) => group.match(/[A-Ga-g]/g).length);
}

/** A line of words as syllables: "Be-fore the" → ["Be-", "fore", "the"]. */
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
      `${line} ${i === last ? '|]' : '||'}`,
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
