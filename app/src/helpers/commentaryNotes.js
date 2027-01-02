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
import { splitReferences } from '@/helpers/scriptureLinks';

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
    import('@/data/commentaryCompline'),
  ])
    .then(([office, collects, litany, prayers, compline]) => {
      commentaryNotes.value = [
        ...office.COMMENTARY_NOTES,
        ...collects.COLLECT_NOTES,
        ...collects.LATER_COLLECT_NOTES,
        ...litany.LITANY_NOTES,
        ...prayers.PRAYER_NOTES,
        ...compline.COMPLINE_NOTES,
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

// Where the words of a text end, other than at the next one's note
const AFTER = ['heading', 'citation'];
const GLORIA = /^glory (be )?to the father/;

/** The end of the text that starts at a line, before its Amen or Gloria. */
function lastWords(lines, start, end) {
  let last = start;
  for (let index = start; index < end; index++) {
    const { line_type, content } = lines[index];
    const words = plain(content);
    if (
      index > start &&
      (AFTER.includes(line_type) || words === 'amen' || GLORIA.test(words))
    ) {
      break;
    }
    if (SPOKEN.includes(line_type) && words) last = index;
    if (last === index && words.endsWith(' amen')) break;
  }
  return {
    index: last,
    at: lines[last].content.replace(/\s*(Amen\.?)?\s*$/, '').length,
  };
}

/**
 * The numbers for the phrases in a module that have references, given its notes
 * on whole texts: { index of a line: [{ id, number, words, references, at }] },
 * where `at` is the place in the line after which the number goes, `words` the
 * end of the phrase, and `references` as in groupsOf. References for a whole
 * text have no `words` and go at its end. A phrase that the office lacks has no
 * number. The ids are for one showing of the text; `prefix` tells the showings
 * on a page apart.
 */
export function phrasesOf(lines, notes, prefix = '') {
  const starts = Object.keys(notes).map(Number);
  const found = {};
  for (const start of starts) {
    const { id, title, phrases = [] } = notes[start];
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
      if (!after) {
        placed.push({ ...lastWords(lines, start, end), references });
        return;
      }
      // In the order of the text, or anywhere in it where that has changed
      const next = search(after, place) || search(after, beginning);
      if (!next) return;
      place = next;
      const words = lines[next.index].content
        .slice(0, next.at)
        .split(/\s+/)
        .slice(-4)
        .join(' ');
      placed.push({ ...next, words, references });
    });
    placed
      .sort((a, b) => a.index - b.index || a.at - b.at)
      .forEach(({ index, references, ...phrase }, position) => {
        (found[index] ||= []).push({
          id: `${prefix}note-${id}-${position + 1}`,
          number: position + 1,
          label: title,
          references: groupsOf(references),
          ...phrase,
        });
      });
  }
  return found;
}

/**
 * The references of a phrase, with the quotations apart from the allusions,
 * which the data has after "cf.": [{ verses, quoted, credits }].
 */
export const groupsOf = (references) =>
  references.flatMap(({ verses, credits = [] }) => {
    const [quoted, compared] = verses.split(/(?:^|; )cf\. /);
    const linked = credits.map(({ unit, ...credit }) =>
      unit ? { ...credit, url: unitUrl(unit) } : credit
    );
    return [
      { verses: quoted, quoted: true, credits: linked },
      { verses: compared, quoted: false, credits: linked },
    ].filter((group) => group.verses);
  });

/** A list of references, each with the name of its book: ["2 Cor 1:3", …] */
const inFull = (verses) => {
  let book = '';
  return verses.split('; ').map((text) => {
    const [, name, place] = /^((?:[123] )?[A-Z][A-Za-z ]* )?(.*)$/.exec(text);
    book = name || book;
    return `${book}${place}`;
  });
};

/** The other way about: a list that names each book once. */
const inBrief = (references) =>
  references
    .map((text, index) => {
      const book = text.match(/^.*[a-z] /)[0];
      return references[index - 1]?.match(/^.*[a-z] /)[0] === book
        ? text.slice(book.length)
        : text;
    })
    .join('; ');

/**
 * The passages of `references`, which are as in groupsOf, one by one:
 * [{ text, citation, quoted, credits, last }]. The book is in `text` where it
 * changes, and in the first after the quotations; `last` is the end of a group
 * with the same credits.
 */
export function listOf(references) {
  const passages = references.flatMap(({ verses, ...group }) =>
    inFull(verses).map((verse, index, { length }) => ({
      ...group,
      verse,
      last: index === length - 1,
    }))
  );
  return [true, false].flatMap((isQuoted) => {
    const some = passages.filter(({ quoted }) => quoted === isQuoted);
    if (!some.length) return [];
    return splitReferences(inBrief(some.map(({ verse }) => verse))).map(
      ({ text, citation }, index) => {
        const { quoted, credits, last } = some[index];
        return { text, citation, quoted, credits, last };
      }
    );
  });
}

/** The page of a prayer on Lex Orandi, named as "US1928.collect-advent-1" */
export const unitUrl = (unit) =>
  `https://lexorandi.net/scripture/${unit.split('.')[0]}?unit=${unit}`;
