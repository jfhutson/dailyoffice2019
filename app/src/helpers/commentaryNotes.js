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
    import('@/data/commentaryReferences'),
    import('@/data/commentaryQuotations'),
  ])
    .then(
      ([office, collects, litany, prayers, { MORE_REFERENCES }, quoted]) => {
        commentaryNotes.value = [
          ...office.COMMENTARY_NOTES,
          ...collects.COLLECT_NOTES,
          ...collects.LATER_COLLECT_NOTES,
          ...litany.LITANY_NOTES,
          ...prayers.PRAYER_NOTES,
        ].map((note) => ({
          ...note,
          more: MORE_REFERENCES[note.id] || [],
          quotations: quoted.QUOTATIONS[note.id] || {},
        }));
      }
    )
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

/**
 * The notes on phrases in a module, given its notes on whole texts:
 * { index of a line: [{ id, number, label, work, words, older, references, at }] },
 * where `at` is the place in the line after which the number goes and
 * `references` are as in referencesOf. References for a whole text have no
 * `words`, and go at its end; so do those for a phrase that this text lacks,
 * which are `older`. The ids are for one showing of the text; `prefix` tells
 * the showings on a page apart.
 */
export function phrasesOf(lines, notes, prefix = '') {
  const starts = Object.keys(notes).map(Number);
  const found = {};
  for (const start of starts) {
    const note = notes[start];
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
    const text = mainText(note);
    const placed = [];
    if (text && hasPhrases(text)) {
      let place = beginning;
      text.parts.forEach(([words, , where], part) => {
        let next = where ? search(where, place) : null;
        if (adapted) {
          next ||= where ? search(where, beginning) : null;
          if (!next) return;
        }
        place = next || place;
        const references = referencesOf(note, text, part);
        placed.push({ ...place, text, words, references });
      });
    } else if (text) {
      const references = referencesOf(note, text, 0);
      placed.push({ ...lastWords(lines, start, end), text, references });
    }
    for (const { words, where, text: from, references } of otherReferencesOf(
      note
    )) {
      const place = where && search(where, beginning);
      const same =
        place &&
        placed.find(
          (other) =>
            other.words === words &&
            other.index === place.index &&
            other.at === place.at
        );
      if (same) same.references = [...same.references, ...references];
      else {
        placed.push({
          ...(place || lastWords(lines, start, end)),
          text: from,
          words,
          older: !place && !!words,
          references,
        });
      }
    }
    // The parts of a text that is not adapted are in its order already.
    placed.sort((a, b) => a.index - b.index || a.at - b.at);
    placed.forEach(({ index, text: from, ...phrase }, position) => {
      (found[index] ||= []).push({
        id: `${prefix}note-${note.id}-${position + 1}`,
        number: position + 1,
        label: from.label,
        work: from.work,
        ...phrase,
      });
    });
  }
  return found;
}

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

/** Whether the phrases of a note's text have notes of their own. */
export const hasPhrases = ({ parts }) => parts.some(([, , where]) => where);

/**
 * The work that a text's references come from, a key of WORKS. The book of
 * 1839 has them for the texts of 1662; others have their own.
 */
export const referencesFrom = ({ label, work, references }) =>
  references || (label === '1662 text' ? 'references' : work);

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

/** The credits of an entry in commentaryReferences.js, with links to Lex Orandi */
const creditsOf = ({ credits, unit }) =>
  credits.map((credit) =>
    credit.work === 'lexorandi' ? { ...credit, url: unitUrl(unit) } : credit
  );

/**
 * The references for a part of a note's text, by the works that have them:
 * [{ verses, quoted, credits: [{ work, place, leaf, url }] }]. First come those
 * that are `quoted`, whose words the text has. A passage that more than one work
 * names is there once, with all of them.
 */
export function referencesOf(note, text, part) {
  const [, verses] = text.parts[part];
  const passages = new Map();
  const add = (list, credits) =>
    inFull(list).forEach((passage) => {
      const all = passages.get(passage) || [];
      const isNew = ({ work }) => !all.some((credit) => credit.work === work);
      passages.set(passage, [...all, ...credits.filter(isNew)]);
    });
  if (verses) add(verses, [{ work: referencesFrom(text) }]);
  if (text === mainText(note)) {
    note.more
      ?.filter(({ phrase }) => phrase === part + 1)
      .forEach((entry) => add(entry.verses, creditsOf(entry)));
  }
  const quotations = text === mainText(note) && note.quotations?.[part + 1];
  const quoted = new Set(quotations ? inFull(quotations) : []);
  const groups = new Map();
  passages.forEach((credits, passage) => {
    const group = { quoted: quoted.has(passage), credits };
    const key = JSON.stringify(group);
    if (!groups.has(key)) groups.set(key, { ...group, passages: [] });
    groups.get(key).passages.push(passage);
  });
  return [...groups.values()]
    .sort((a, b) => b.quoted - a.quoted)
    .map(({ passages: list, ...group }) => ({
      ...group,
      verses: inBrief(list),
    }));
}

/**
 * The passages of `references`, which are as in referencesOf, one by one:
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

/**
 * The references for phrases that none of a note's texts has a part for:
 * [{ words, where, text, references }], where `text` is the one, of the year
 * of the Prayer Book that they were found under, that has the words.
 */
const otherReferencesOf = ({ more = [], texts }) =>
  more
    .filter(({ phrase }) => !phrase)
    .map((entry) => ({
      words: entry.words,
      where: entry.where,
      text:
        texts.find(({ label }) => label === `${yearOf(entry.unit)} text`) ||
        texts[0],
      references: [
        {
          verses: entry.verses,
          quoted: Boolean(entry.quoted),
          credits: creditsOf(entry),
        },
      ],
    }));

/** The text whose parts commentaryReferences.js counts. */
export const mainText = ({ texts }) =>
  texts.find(hasPhrases) ||
  texts.find(({ parts }) => parts.some(([, verses]) => verses));

/** The page of a prayer on Lex Orandi, named as "US1928.collect-advent-1" */
export const unitUrl = (unit) =>
  `https://lexorandi.net/scripture/${unit.split('.')[0]}?unit=${unit}`;

/** The year of the Prayer Book that it is under there */
export const yearOf = (unit) => unit?.split('.')[0].replace('US', '');
