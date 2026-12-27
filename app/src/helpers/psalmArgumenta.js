/*
  Psalm argumenta
  ===============
  Short summaries that early and medieval Christians set at the head of each
  psalm, as translated in J. M. Neale and R. F. Littledale, A Commentary on
  the Psalms from Primitive and Mediæval Writers. When the reader turns them on
  in the settings, one shows beside each psalm's incipit.

  The book gives several for most psalms; src/data/psalmArgumenta.json has the
  one chosen for each, as { psalm: { source, text, page } }, where page is the
  number of the web page that has all of that psalm's (pageUrl). Those from
  Thomasius are only the opening statement of what the book prints. It has none
  for Psalm 54.
*/
import argumenta from '@/data/psalmArgumenta.json';
import { displayState } from '@/helpers/displayPreferences';

const pageUrl = (page) =>
  `https://www.ecatholic2000.com/neale/untitled-${page}.shtml`;

/** The book, at its table of contents. */
export const ARGUMENTA_BOOK_URL = pageUrl('827');

// "Arg. Thomas." in the book is Cardinal Thomasius (G. M. Tomasi), who printed
// them from old manuscripts, and not Thomas Aquinas.
export const ARGUMENTA_SOURCES = {
  thomasius: 'Thomasius',
  bede: 'Bede',
  eusebius: 'Eusebius',
  athanasius: 'Athanasius',
  jerome: 'Jerome',
  syriac: 'Syriac Psalter',
  arabic: 'Arabic Psalter',
};

// The second half of a psalm that is a single one in the Vulgate has no
// argumentum of its own: the book refers the reader to the first half's.
const JOINED_TO = { 10: 9, 115: 114 };

/**
 * A psalm's argumentum, { text, source, url }, or null if none is to show: by
 * the setting, or by `shown` (an e-book reads the setting once).
 */
export function argumentumFor(psalm, shown = displayState.psalmArgumenta) {
  const entry = argumenta[JOINED_TO[psalm] ?? psalm];
  if (!shown || !entry) return null;
  return {
    text: entry.text,
    source: ARGUMENTA_SOURCES[entry.source],
    url: pageUrl(entry.page),
  };
}

// The names and titles the book prints in small capitals, which the data has
// in capitals.
const SMALL_CAPS = /\b(CHRIST|LORD|GOD|FATHER|HOLY|GHOST|WORD)\b/;

/** Split an argumentum into [{ text, smallCaps }], "LORD" becoming "Lord". */
export function smallCapsParts(text) {
  // split() with a group puts the matches at the odd places
  return text
    .split(SMALL_CAPS)
    .map((part, index) =>
      index % 2
        ? { text: part[0] + part.slice(1).toLowerCase(), smallCaps: true }
        : { text: part, smallCaps: false }
    )
    .filter((part) => part.text);
}

const PSALM_HEADING = /^(?:Psalm|Salmo|詩篇) (\d+)(?::|$)/;

/**
 * Give each psalm's incipit (the subheading right after "Psalm 23") its
 * number, so argumenta can be shown beside it. A psalm divided into several
 * citations, or joined to the one before it, has them only the first time.
 */
export function markIncipits(lines) {
  const seen = new Set();
  return lines.map((line, index) => {
    const before = lines[index - 1];
    if (line.line_type !== 'subheading' || before?.line_type !== 'heading') {
      return line;
    }
    const match = PSALM_HEADING.exec(before.content);
    if (!match) return line;
    const psalm = Number(match[1]);
    const key = JOINED_TO[psalm] ?? psalm;
    if (seen.has(key)) return line;
    seen.add(key);
    return { ...line, psalm };
  });
}
