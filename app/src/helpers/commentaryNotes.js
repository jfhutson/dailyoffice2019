/*
  Commentary notes
  ================
  Quotations from the old commentaries on the Prayer Book, with the text that
  each prayer comes from and its Scripture references. The notes are in
  src/data/commentaryNotes.js.

  A note is found by the opening words of its text, in contemporary or
  traditional language, or by the name of its section where the text changes
  from day to day; an opening sentence, by its citation. It stands before the first line of that text. The phrases
  of the text have notes of their own, numbered as in the 1839 book.
*/
import { COMMENTARY_NOTES } from '@/data/commentaryNotes';

const SPOKEN = [
  'leader',
  'reader',
  'congregation',
  'leader_dialogue',
  'congregation_dialogue',
];

const plain = (text) =>
  String(text || '')
    .toLowerCase()
    .replace(/[^a-z\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * The notes of an office: for each module, { index of a line: note }. Each
 * note shows once, and a text's own note comes before its section's.
 */
export function notesForModules(modules) {
  const used = new Set();
  return modules.map(({ name, lines }) => {
    const found = {};
    const add = (index, note) => {
      if (!note || used.has(note.id)) return;
      used.add(note.id);
      found[index] = note;
    };
    const spoken = lines
      .map((line, index) => ({ line, index }))
      .filter(
        ({ line }) => SPOKEN.includes(line.line_type) && plain(line.content)
      );
    spoken.forEach(({ line, index }) => {
      const text = plain(line.content);
      add(
        index,
        COMMENTARY_NOTES.find(({ opens = [] }) =>
          opens.some((words) => text.startsWith(words))
        )
      );
    });
    const first = spoken[0]?.index;
    if (first !== undefined && !found[first]) {
      const citations = lines
        .filter(({ line_type }) => line_type === 'citation')
        .map(({ content }) => String(content).toLowerCase());
      add(
        first,
        COMMENTARY_NOTES.find(
          ({ section, citation }) =>
            section &&
            section === name &&
            (!citation || citations.includes(citation))
        )
      );
    }
    return found;
  });
}

/** Where `words` end in a line, with the punctuation after them, or -1. */
function endOf(words, content, from) {
  const pattern = words
    .split(' ')
    .map((word) => [...word].join("[’']?"))
    .join('[^a-z]+');
  const match = new RegExp(`\\b${pattern}(?![a-z])[,.;:]*`, 'i').exec(
    content.slice(from)
  );
  return match ? from + match.index + match[0].length : -1;
}

/**
 * The notes on phrases in a module, given its notes on whole texts:
 * { index of a line: [{ id, number, label, work, words, verses, at }] }, where `at`
 * is the place in the line after which the number goes.
 */
export function phrasesOf(lines, notes) {
  const starts = Object.keys(notes).map(Number);
  const found = {};
  for (const start of starts) {
    const note = notes[start];
    const { label, work, parts } = note.texts.find(hasPhrases) || {
      parts: [],
    };
    const end = Math.min(...starts.filter((s) => s > start), lines.length);
    let place = { index: start, at: 0 };
    parts.forEach(([words, verses, where], position) => {
      let next = null;
      for (let index = place.index; index < end && !next; index++) {
        if (!SPOKEN.includes(lines[index].line_type)) continue;
        const from = index === place.index ? place.at : 0;
        const at = where
          .map((text) => endOf(text, lines[index].content, from))
          .find((position) => position >= 0);
        if (at !== undefined) next = { index, at };
      }
      place = next || place;
      (found[place.index] ||= []).push({
        id: `note-${note.id}-${position + 1}`,
        number: position + 1,
        label,
        work,
        words,
        verses,
        at: place.at,
      });
    });
  }
  return found;
}

/** Whether the phrases of a note's text have notes of their own. */
export const hasPhrases = ({ parts }) => parts.some(([, , where]) => where);
