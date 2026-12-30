/*
  Reading a PrayerMate export
  ===========================
  PrayerMate (prayermate.net) saves its prayer lists as a .json file. This
  turns that file into items for My intercessions (helpers/intercessions.js).
  It is read on the device, like the rest of the list, and never uploaded.

  PrayerMate doesn't document the file. This follows real exports and two open
  source tools that read them (monty5811/prayermate-elm and
  dowens76/PrayerMate-list-editor), and is lenient about anything missing:

  { Categories: [            the reader's lists
      { name, visible, ordering, subjects: [      a person or need
          { name, createdDate, ordering, cards: [ what to pray
              { text, archived, autoArchiveDate } ] } ] } ] }

  The schedule (`schedulingMode`, `dayOfTheWeekMask`) is on the cards in older
  exports and on the subject in newer ones.
*/
/* global TextDecoder */
import { NAME_LIMIT, NOTE_LIMIT, dayKey } from '@/helpers/intercessions';

export const NOT_PRAYERMATE = "That isn't a PrayerMate export.";

// PrayerMate's schedulingMode. Dates (2) and days of the month (3) have no
// match in My intercessions.
const ANY_DAY = 0;
const DAYS_OF_WEEK = 1;

/** The text of a file: exports from iPhones have been UTF-16, others UTF-8. */
export function decodeExport(buffer) {
  const bytes = new Uint8Array(buffer);
  let encoding = 'utf-8';
  // A byte order mark, or the "{" that opens the file as two bytes.
  if ((bytes[0] === 0xff && bytes[1] === 0xfe) || (bytes[0] && !bytes[1])) {
    encoding = 'utf-16le';
  } else if (
    (bytes[0] === 0xfe && bytes[1] === 0xff) ||
    (bytes[0] === 0 && bytes[1])
  ) {
    encoding = 'utf-16be';
  }
  return new TextDecoder(encoding).decode(bytes);
}

const clean = (value) =>
  typeof value === 'string' ? value.replace(/\r\n?/g, '\n').trim() : '';

const objects = (value) =>
  Array.isArray(value) ? value.filter((v) => v && typeof v === 'object') : [];

/** In PrayerMate's own order, where the file gives one. */
function inOrder(value) {
  const list = objects(value);
  return list.every((v) => Number.isFinite(v.ordering))
    ? [...list].sort((a, b) => a.ordering - b.ordering)
    : list;
}

/** "2026-12-24T00:00" as 2026-12-24, or null. */
function dateOf(value) {
  return /^\d{4}-\d{2}-\d{2}/.exec(clean(value))?.[0] || null;
}

/** Bit 0 is Sunday, as in Date.getDay(). */
function daysOf(mask) {
  return [0, 1, 2, 3, 4, 5, 6].filter((day) => Number(mask) & (1 << day));
}

function scheduleOf(subject, card) {
  const from = Number(subject.schedulingMode) ? subject : card;
  const mode = Number(from?.schedulingMode) || ANY_DAY;
  return {
    days: mode === DAYS_OF_WEEK ? daysOf(from.dayOfTheWeekMask) : [],
    // Prayed for on dates we can't keep to, so it becomes every day.
    rescheduled: mode !== ANY_DAY && mode !== DAYS_OF_WEEK,
  };
}

/*
  One subject as items. Usually that is one item, with its cards as the note;
  cards prayed on different days, or until different days, become items of their
  own so that each keeps its schedule.
*/
function itemsOf(subject, today) {
  const cards = inOrder(subject.cards);
  const current = cards.filter((card) => {
    const until = dateOf(card.autoArchiveDate);
    return card.archived !== true && !(until && until < today);
  });
  if (cards.length && !current.length) return [];

  const groups = new Map();
  for (const card of current.length ? current : [null]) {
    const schedule = scheduleOf(subject, card);
    const expires = dateOf(card?.autoArchiveDate);
    const key = `${schedule.days.join('')}|${expires}`;
    if (!groups.has(key)) {
      groups.set(key, { ...schedule, expires, texts: [] });
    }
    const group = groups.get(key);
    group.rescheduled = group.rescheduled || schedule.rescheduled;
    const text = clean(card?.text);
    if (text) group.texts.push(text);
  }

  return [...groups.values()].flatMap(
    ({ days, expires, rescheduled, texts }) => {
      let note = texts.join('\n\n');
      let name = clean(subject.name);
      if (!name) {
        // Untitled: called by its first line.
        [name] = note.split('\n');
        note = note.slice(name.length).trim();
      }
      if (!name) return [];
      return [
        {
          fields: {
            name,
            note,
            days,
            expires,
            added: dateOf(subject.createdDate) || undefined,
          },
          rescheduled,
          shortened: name.length > NAME_LIMIT || note.length > NOTE_LIMIT,
        },
      ];
    }
  );
}

/**
 * The lists in an export's text: [{ key, name, visible, items, archived }],
 * leaving out lists with nothing in them. `archived` counts the subjects left
 * out because PrayerMate no longer shows them. Each item is
 * { fields, rescheduled, shortened }, with `fields` ready for
 * addIntercessions(). Throws if the text isn't a PrayerMate export.
 */
export function parsePrayerMate(text, date = new Date()) {
  let parsed;
  try {
    parsed = JSON.parse(text.replace(/^\uFEFF/, ''));
  } catch {
    throw new Error(NOT_PRAYERMATE);
  }
  if (!Array.isArray(parsed?.Categories)) throw new Error(NOT_PRAYERMATE);

  const today = dayKey(date);
  const seen = new Map();
  return inOrder(parsed.Categories)
    .map((category, index) => {
      let archived = 0;
      const items = inOrder(category.subjects).flatMap((subject) => {
        // The same subject gets the same id in every export, so bringing a
        // file in again adds only what is new. PrayerMate's own ids aren't in
        // every export.
        const source = `${clean(subject.name)}|${clean(subject.createdDate).slice(0, 16)}`;
        const nth = (seen.get(source) || 0) + 1;
        seen.set(source, nth);
        const found = itemsOf(subject, today);
        if (!found.length && objects(subject.cards).length) archived += 1;
        return found.map((item, part) => ({
          ...item,
          fields: { ...item.fields, id: `pm|${source}|${nth}|${part + 1}` },
        }));
      });
      return {
        key: String(index),
        name: clean(category.name) || 'Untitled list',
        visible: category.visible !== false,
        items,
        archived,
      };
    })
    .filter((list) => list.items.length || list.archived);
}
