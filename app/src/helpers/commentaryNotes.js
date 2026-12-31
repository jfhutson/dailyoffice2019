/*
  Commentary notes
  ================
  Quotations from the old commentaries on the Prayer Book, with the text that
  each prayer comes from and its Scripture references. The notes are in
  src/data/commentaryNotes.js, commentaryCollects.js, commentaryLitany.js and
  commentaryPrayers.js, with more references in commentaryReferences.js, and
  load when the reader turns them on.

  A note is found by the opening words of its text, in contemporary or
  traditional language, or by the name of its section where the text changes
  from day to day; an opening sentence, by its citation. It stands before the
  first line of that text. The phrases of the text have notes of their own,
  numbered as in the 1839 book, or in the order of an adapted text.
*/
import { shallowRef } from 'vue';

/** The notes that have loaded, for notesForModules */
export const commentaryNotes = shallowRef([]);

let loading = null;

/** Loads the notes; offline without them, the texts go without. */
export function loadCommentaryNotes() {
  loading ||= Promise.all([
    import('@/data/commentaryNotes'),
    import('@/data/commentaryCollects'),
    import('@/data/commentaryLitany'),
    import('@/data/commentaryPrayers'),
    import('@/data/commentaryReferences'),
  ])
    .then(([office, collects, litany, prayers, { MORE_REFERENCES }]) => {
      commentaryNotes.value = [
        ...office.COMMENTARY_NOTES,
        ...collects.COLLECT_NOTES,
        ...collects.LATER_COLLECT_NOTES,
        ...litany.LITANY_NOTES,
        ...prayers.PRAYER_NOTES,
      ].map((note) => ({ ...note, more: MORE_REFERENCES[note.id] }));
    })
    .catch(() => {
      loading = null;
    });
  return loading;
}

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

/** Whether a text begins so; "…" stands for the name of a saint. */
const opensWith = (text, words) => {
  const [start, afterName] = words.split(' … ');
  return (
    text.startsWith(start) &&
    (!afterName || text.includes(` ${afterName}`, start.length))
  );
};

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
    // The appointed psalms may open as a canticle or a prayer does.
    if (name === 'Psalms' || name === 'Psalm') return found;
    const spoken = lines
      .map((line, index) => ({ line, index }))
      .filter(
        ({ line }) => SPOKEN.includes(line.line_type) && plain(line.content)
      );
    spoken.forEach(({ line, index }) => {
      const text = plain(line.content);
      add(
        index,
        commentaryNotes.value.find(({ opens = [] }) =>
          opens.some((words) => opensWith(text, words))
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
        commentaryNotes.value.find(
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
    .map((word) => [...word].join("[’'-]?"))
    .join('[^a-z]+');
  const match = new RegExp(`\\b${pattern}(?![a-z])[,.;:]*`, 'i').exec(
    content.slice(from)
  );
  return match ? from + match.index + match[0].length : -1;
}

/**
 * The notes on phrases in a module, given its notes on whole texts:
 * { index of a line: [{ id, number, label, work, credit, words, verses, at }] },
 * where `at` is the place in the line after which the number goes and `credit`
 * the work that has the references. The ids are for one
 * showing of the text; `prefix` tells the showings on a page apart.
 */
export function phrasesOf(lines, notes, prefix = '') {
  const starts = Object.keys(notes).map(Number);
  const found = {};
  for (const start of starts) {
    const note = notes[start];
    const text = note.texts.find(hasPhrases) || { parts: [] };
    const { label, work, parts } = text;
    const { adapted } = note;
    const end = Math.min(...starts.filter((s) => s > start), lines.length);
    const search = (where, { index: first, at: after }) => {
      for (let index = first; index < end; index++) {
        if (!SPOKEN.includes(lines[index].line_type)) continue;
        const from = index === first ? after : 0;
        const at = where
          .map((text) => endOf(text, lines[index].content, from))
          .find((position) => position >= 0);
        if (at !== undefined) return { index, at };
      }
      return null;
    };
    const beginning = { index: start, at: 0 };
    let place = beginning;
    let placed = [];
    parts.forEach(([words, verses, where]) => {
      let next = where ? search(where, place) : null;
      if (adapted) {
        next ||= where ? search(where, beginning) : null;
        if (!next) return;
      }
      place = next || place;
      placed.push({ ...place, words, verses });
    });
    if (adapted) {
      placed = placed.sort((a, b) => a.index - b.index || a.at - b.at);
    }
    placed.forEach(({ index, at, words, verses }, position) => {
      (found[index] ||= []).push({
        id: `${prefix}note-${note.id}-${position + 1}`,
        number: position + 1,
        label,
        work,
        credit: referencesFrom(text),
        words,
        verses,
        at,
      });
    });
  }
  return found;
}

/** Whether the phrases of a note's text have notes of their own. */
export const hasPhrases = ({ parts }) => parts.some(([, , where]) => where);

/**
 * The work that a text's references come from, a key of WORKS. The book of
 * 1839 has them for the texts of 1662; others have their own.
 */
export const referencesFrom = ({ label, work, references }) =>
  references || (label === '1662 text' ? 'references' : work);
