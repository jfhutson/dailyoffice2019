/*
  Commentary notes
  ================
  What the notes are for, and what a note may hold, is in
  src/data/commentaryNotes.js. They load when the reader turns them on.

  A note is found by the opening words of its text, in contemporary or
  traditional language, or by the name of its section where the text changes
  from day to day; an opening sentence, by its citation. It stands before the
  first line of that text. The phrases that have Scripture references are
  numbered in the order of the text.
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
  ])
    .then(([office, collects, litany, prayers]) => {
      commentaryNotes.value = [
        ...office.COMMENTARY_NOTES,
        ...collects.COLLECT_NOTES,
        ...collects.LATER_COLLECT_NOTES,
        ...litany.LITANY_NOTES,
        ...prayers.PRAYER_NOTES,
      ];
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
 * The numbers for the phrases in a module that have references, given its notes
 * on whole texts: { index of a line: [{ id, number, words, references, at }] },
 * where `at` is the place in the line after which the number goes, and `words`
 * the end of the phrase. A phrase that the office lacks has none. The ids are
 * for one showing of the text; `prefix` tells the showings on a page apart.
 */
export function phrasesOf(lines, notes, prefix = '') {
  const starts = Object.keys(notes).map(Number);
  const found = {};
  for (const start of starts) {
    const { id, phrases = [] } = notes[start];
    const end = Math.min(...starts.filter((s) => s > start), lines.length);
    const search = (after, { index: first, at: from }) => {
      for (let index = first; index < end; index++) {
        if (!SPOKEN.includes(lines[index].line_type)) continue;
        const at = after
          .map((words) =>
            endOf(words, lines[index].content, index === first ? from : 0)
          )
          .find((position) => position >= 0);
        if (at !== undefined) return { index, at };
      }
      return null;
    };
    const beginning = { index: start, at: 0 };
    let place = beginning;
    const placed = [];
    phrases.forEach(({ after, references }) => {
      // In the order of the text, or anywhere in it where that has changed
      const next = search(after, place) || search(after, beginning);
      if (!next) return;
      place = next;
      placed.push({ ...next, references });
    });
    placed
      .sort((a, b) => a.index - b.index || a.at - b.at)
      .forEach(({ index, at, references }, position) => {
        (found[index] ||= []).push({
          id: `${prefix}note-${id}-${position + 1}`,
          number: position + 1,
          words: lines[index].content
            .slice(0, at)
            .split(/\s+/)
            .slice(-4)
            .join(' '),
          references,
          at,
        });
      });
  }
  return found;
}

/** The page of a prayer on Lex Orandi, named as "US1928.collect-advent-1" */
export const unitUrl = (unit) =>
  `https://lexorandi.net/scripture/${unit.split('.')[0]}?unit=${unit}`;
