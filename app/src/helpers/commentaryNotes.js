/*
  Commentary notes
  ================
  Quotations from the old commentaries on the Prayer Book, with the text that
  each prayer comes from and its Scripture references. The notes are in
  src/data/commentaryNotes.js.

  A note is found by the opening words of its text, in contemporary or
  traditional language, or by the name of its section where the text changes
  from day to day. It stands before the first line of that text.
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
      add(
        first,
        COMMENTARY_NOTES.find(({ section }) => section && section === name)
      );
    }
    return found;
  });
}
