/*
  Psalm argumenta
  ===============
  Short summaries that early and medieval Christians set at the head of each
  psalm, as translated in J. M. Neale and R. F. Littledale, A Commentary on
  the Psalms from Primitive and Mediæval Writers. The reader chooses one set,
  or all of them, in the display settings; they show beside the incipit.

  The text (src/data/psalmArgumenta.json) is { psalm: { source: [paragraph] } },
  with the sources in the order the book prints them. It is large, so it loads
  only once a reader turns argumenta on.
*/
import { shallowRef, watch } from 'vue';
import { displayState } from '@/helpers/displayPreferences';
import { toast } from '@/ui/feedback';

// Every source in the book. Those with only a psalm or two are not offered as
// sets (ARGUMENTA_SETS in displayPreferences.js), and show only with "all".
// "Arg. Thomas." in the book is Cardinal Thomasius (G. M. Tomasi), who printed
// them from old manuscripts, and not Thomas Aquinas.
export const ARGUMENTA_SOURCES = {
  thomasius: 'Thomasius',
  bede: 'Venerable Bede',
  eusebius: 'Eusebius of Cæsarea',
  athanasius: 'St. Athanasius',
  jerome: 'St. Jerome',
  syriac: 'Syriac Psalter',
  arabic: 'Arabic Psalter',
  ethiopic: 'Ethiopic Psalter',
  targum: 'Chaldee Targum',
  arnobius: 'Arnobius',
  augustine: 'St. Augustine',
  cassiodorus: 'Cassiodorus',
  anonymous: 'Anonymous',
};

// The second half of a psalm that is a single one in the Vulgate has no
// argumenta of its own: the book refers the reader to the first half's.
const JOINED_TO = { 10: 9, 115: 114 };

const argumenta = shallowRef(null);
let loading = null;

export function loadArgumenta() {
  loading ??= import('@/data/psalmArgumenta.json')
    .then((module) => {
      argumenta.value = module.default;
    })
    .catch(() => {
      loading = null; // choosing a set again tries again
      toast.error({
        title: 'Argumenta could not be loaded',
        message: 'Please try again when you are online.',
      });
    });
  return loading;
}

watch(
  () => displayState.psalmArgumenta,
  (choice) => {
    if (choice !== 'none') loadArgumenta();
  },
  { immediate: true }
);

/** The chosen argumenta of a psalm: [{ source, label, paragraphs }]. */
export function argumentaFor(psalm) {
  const choice = displayState.psalmArgumenta;
  if (choice === 'none' || !argumenta.value) return [];
  const sources = argumenta.value[JOINED_TO[psalm] ?? psalm] || {};
  return Object.entries(sources)
    .filter(([source]) => choice === 'all' || source === choice)
    .map(([source, paragraphs]) => ({
      source,
      label: ARGUMENTA_SOURCES[source],
      paragraphs,
    }));
}

// The names and titles the book prints in small capitals, which the data has
// in capitals. (Not every word in capitals: there are Roman numerals too.)
const SMALL_CAPS =
  /\b(CHRIST|LORD|GOD|FATHER|SON|HOLY|GHOST|SPIRIT|JESUS|SAVIOUR|WORD|CHURCH|POOR|MAN)\b/;

/** Split a paragraph into [{ text, smallCaps }], "LORD" becoming "Lord". */
export function smallCapsParts(paragraph) {
  // split() with a group puts the matches at the odd places
  return paragraph
    .split(SMALL_CAPS)
    .map((text, index) =>
      index % 2
        ? { text: text[0] + text.slice(1).toLowerCase(), smallCaps: true }
        : { text, smallCaps: false }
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
