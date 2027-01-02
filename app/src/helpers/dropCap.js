/*
  Drop caps
  =========
  Marks the opening paragraph of a scripture reading so book.css can set its
  first letter as a large red initial, as in printed breviaries. The text
  itself is left as it is, so the audio player still finds every word.

  A verse or chapter number before the first word is marked too, and hidden
  while drop caps are on: the initial stands for the start of the reading,
  and the citation above it names the verse.

  A quotation mark (or bracket) before the first word would be enlarged with
  the letter, as ::first-letter takes both. It is hidden too, and named in
  data-opening-quote on the paragraph, from which book.css draws it at the
  size of the text, in the margin beside the initial.

  A reading opens with a woodcut initial (drop-cap--woodcut, book.css), and
  so does each psalm: the Readings page sends each as a div.psalm, which gets
  one at its first verse. In the Offices psalms arrive as lines, marked by
  officeDropCapLines below, with the Gloria Patri and the other texts the
  server flags (canticles, creeds, collects and so on); officeWoodcutLines
  picks the openings among them that take a woodcut. The engraved style
  ('black') has no woodcuts: what has no engraving opens with a Lombardic
  capital.

  In color some lessons open with a painted scene (lessonInitials.js), which
  markDropCap sets before the paragraph as PrayerInitial.vue does a prayer's.
*/
import { displayState } from '@/helpers/displayPreferences';
import { initialFolder, textInitial } from '@/helpers/initialPictures';
import { initialEdge, initialShape } from '@/helpers/initialShapes';
import { OPENING_MARKS } from '@/helpers/openingMarks';
import { GLORIA_PATRI, paintedInitial } from '@/helpers/paintedInitials';
import { paintedLetter } from '@/helpers/paintedLetters';

const PLAIN = ['drop-cap'];
const WOODCUT = ['drop-cap', 'drop-cap--woodcut'];
const PICTURED = ['drop-cap--pictured'];

// About how much text stands beside a square picture: five lines on a wide page.
const BESIDE_PICTURE = 330;

const NUMBER_CLASSES = [
  'versenum',
  'verse-num',
  'verse-number',
  'chapternum',
  'vnumVis',
];

/*
  What stands before the paragraph's first word: its number markers, and the
  text nodes that open with quotation marks. Null when its first text is not a
  word to set as an initial (an empty paragraph, or one in a heading).
*/
function beforeFirstWord(paragraph) {
  const markers = [];
  const quotes = [];
  const walker = paragraph.ownerDocument.createTreeWalker(
    paragraph,
    window.NodeFilter.SHOW_TEXT
  );
  let node = walker.nextNode();
  while (node) {
    if (node.data.trim()) {
      const marker = node.parentElement?.closest(
        NUMBER_CLASSES.map((name) => `.${name}`).join(', ')
      );
      if (marker && paragraph.contains(marker)) {
        if (!markers.includes(marker)) markers.push(marker);
      } else {
        if (OPENING_MARKS.test(node.data)) quotes.push(node);
        if (/[\p{L}\p{N}]/u.test(node.data)) return { markers, quotes };
        // A mark can stand alone, with the words in an element after it.
        if (node.data.replace(OPENING_MARKS, '')) return null;
      }
    }
    node = walker.nextNode();
  }
  return null;
}

// In color the first letter is a painted one (paintedLetters.js).
function paintFirstLetter(paragraph, markers) {
  const words = paragraph.cloneNode(true);
  if (markers.length) {
    words
      .querySelectorAll('.drop-cap-number')
      .forEach((marker) => marker.remove());
  }
  const painted = paintedLetter(words.textContent);
  if (!painted) return;
  paragraph.classList.add(painted.class);
  for (const [name, value] of Object.entries(painted.style)) {
    paragraph.style.setProperty(name, value);
  }
}

/*
  Mark one paragraph for an initial, with the `classes` given, and set aside
  what stands before its first word.
*/
function markParagraph(paragraph, { markers, quotes }, classes) {
  paragraph.classList.add(...classes);
  markers.forEach((marker) => marker.classList.add('drop-cap-number'));
  if (classes !== PICTURED) paintFirstLetter(paragraph, markers);
  if (!quotes.length) return;
  const marks = quotes.map((node) => {
    const [mark] = node.data.match(OPENING_MARKS);
    const span = paragraph.ownerDocument.createElement('span');
    span.className = 'drop-cap-quote';
    span.textContent = mark;
    node.before(span);
    node.data = node.data.slice(mark.length);
    return mark;
  });
  paragraph.dataset.openingQuote = marks.join('').replace(/\s+/g, '');
}

/*
  The first paragraph in `container` that opens with a word, and what stands
  before that word; or null. A reading set as poetry comes as a div.poetry of
  lines, with no paragraphs: the div stands for one.
*/
function findOpening(container) {
  for (const paragraph of container.querySelectorAll('p, div.poetry')) {
    if (paragraph.closest('h1, h2, h3, h4, h5, h6')) continue;
    if (paragraph.matches('div') && paragraph.querySelector('p')) continue;
    const before = beforeFirstWord(paragraph);
    if (before === null) {
      if (paragraph.textContent.trim()) return null;
      continue;
    }
    return { paragraph, before };
  }
  return null;
}

/*
  Mark that paragraph with the `classes` given. Returns whether there was one.
*/
function markOpening(container, classes = ['drop-cap']) {
  const opening = findOpening(container);
  if (opening) markParagraph(opening.paragraph, opening.before, classes);
  return Boolean(opening);
}

const parse = (html) =>
  new window.DOMParser().parseFromString(`<body>${html}</body>`, 'text/html');

/**
 * The letter that a picture before the reading's first paragraph would stand
 * for, as a capital. Null for a reading that has no place for one.
 */
export function openingLetter(html) {
  if (!html || typeof window === 'undefined' || !window.DOMParser) return null;
  const { paragraph, before } = findOpening(parse(html).body) || {};
  if (!paragraph?.matches('p')) return null;
  before.markers.forEach((marker) => marker.remove());
  return paragraph.textContent.match(/\p{L}/u)?.[0].toUpperCase() || null;
}

/*
  Set a picture before the paragraph whose first letter it stands for, with the
  same elements as PrayerInitial.vue (book.css).
*/
function setPicture({ paragraph, before }, name) {
  markParagraph(paragraph, before, PICTURED);
  const doc = paragraph.ownerDocument;
  const { file, link, about, size, top, width, height } = textInitial(name);
  const folder = initialFolder(name);
  const shape = initialShape(folder, name);
  const edge = initialEdge(folder, name, { width, height });
  const anchor = doc.createElement('a');
  anchor.className = 'prayer-initial';
  anchor.classList.toggle('prayer-initial--tall', size > 1.4);
  anchor.classList.toggle('prayer-initial--long', size > 2.7);
  const measures =
    `--size: ${size}; --aspect: ${width / height}` +
    (top ? `; --top: ${top}` : '');
  anchor.setAttribute(
    'style',
    `${measures}; --edge: ${edge}${shape ? `; shape-outside: ${shape}` : ''}`
  );
  anchor.href = link;
  anchor.title = about;
  anchor.target = '_blank';
  anchor.rel = 'noopener';
  const image = doc.createElement('img');
  image.className = 'prayer-initial__picture';
  image.setAttribute('src', `${import.meta.env.BASE_URL}${file}`);
  image.setAttribute('width', width);
  image.setAttribute('height', height);
  image.alt = about;
  anchor.append(image);
  paragraph.before(anchor);
  // Beside a flourish above the letter the text starts lower.
  if (top) {
    const drop = doc.createElement('span');
    drop.className = 'prayer-initial-drop';
    drop.setAttribute('style', measures);
    paragraph.before(drop);
  }
  return size * BESIDE_PICTURE;
}

/*
  Give the paragraphs after the first a smaller letter. Those that may stand
  beside a picture, in the first `beside` characters, have none, as it would
  have to start below the picture.
*/
function markSecondaryParagraphs(container, beside = 0) {
  let text = 0;
  for (const paragraph of container.querySelectorAll('p')) {
    if (
      paragraph.classList.contains('drop-cap') ||
      paragraph.closest('h1, h2, h3, h4, h5, h6')
    ) {
      continue;
    }
    const start = text;
    text += paragraph.textContent.length;
    if (start < beside) continue;
    const before = beforeFirstWord(paragraph);
    if (before === null) continue;
    markParagraph(paragraph, before, ['drop-cap', 'drop-cap--lombardic']);
  }
}

/**
 * The reading's HTML with its opening paragraph marked for a drop cap: a
 * woodcut, but not in the engraved style, or the `picture` of this name
 * (lessonPicture).
 */
export function markDropCap(
  html,
  woodcuts = displayState.initialStyle !== 'black',
  picture = null
) {
  if (!html || typeof window === 'undefined' || !window.DOMParser) return html;
  const doc = parse(html);
  const body = doc.body;
  // A short reading can arrive as bare text; set it as a paragraph.
  if (!body.querySelector('p, div, h1, h2, h3, h4, h5, h6, iframe')) {
    if (!/[\p{L}\p{N}]/u.test(body.textContent)) return html;
    const paragraph = doc.createElement('p');
    paragraph.append(...body.childNodes);
    body.append(paragraph);
  }
  const psalms = body.querySelectorAll('.psalm');
  const classes = woodcuts ? WOODCUT : PLAIN;
  let marked;
  if (psalms.length) {
    marked =
      Array.from(psalms).filter((psalm) => markOpening(psalm, classes)).length >
      0;
  } else if (picture) {
    const opening = findOpening(body);
    marked = Boolean(opening);
    if (marked) markSecondaryParagraphs(body, setPicture(opening, picture));
  } else {
    marked = markOpening(body, classes);
    if (marked) markSecondaryParagraphs(body);
  }
  return marked ? body.innerHTML : html;
}

// A psalm's heading in the Offices: "Psalm 31", "Salmo 31", "詩篇 31".
const PSALM_HEADING = /^(Psalm|Salmo|詩篇)\s/;

// Lines the server may flag (office.api.line.drop_cap).
const FLAGGED_LINE_TYPES = [
  'leader',
  'congregation',
  'reader',
  'leader_dialogue',
  'congregation_dialogue',
];

function isVerse(line) {
  return (
    line.indented === 'hangingIndent' &&
    ['leader', 'congregation'].includes(line.line_type)
  );
}

/*
  The indexes of an office module's lines that open with a drop cap: the
  first half-verse after each psalm's heading, each Gloria Patri (as in the
  St. Bernard Breviary), and the lines the server flags with drop_cap: the
  first line of each canticle, creed, confession, absolution, Lord's Prayer,
  collect, closing prayer, opening sentence, dismissal and grace, of the Great
  Litany, and the first versicle of each set (the preces, suffrages). Lines
  are numbered as the module lists them.
*/
export function officeDropCapLines(lines) {
  const opening = officePsalmOpenings(lines);
  (lines || []).forEach((line, index) => {
    if (line.drop_cap && FLAGGED_LINE_TYPES.includes(line.line_type)) {
      opening.add(index);
    }
    if (isVerse(line) && GLORIA_PATRI.test(String(line.content || '').trim())) {
      opening.add(index);
    }
  });
  return opening;
}

/*
  The indexes of the lines that open a psalm, or a section of Psalm 119: the
  first half-verse after each one's heading. These take a woodcut initial
  (book.css), as the psalms do in the St. Bernard Breviary.
*/
export function officePsalmOpenings(lines) {
  const opening = new Set();
  let inPsalm = false;
  (lines || []).forEach((line, index) => {
    if (line.line_type === 'heading') {
      inPsalm = PSALM_HEADING.test(String(line.content || '').trim());
    } else if (line.psalm_section) {
      inPsalm = true;
    } else if (isVerse(line)) {
      if (inPsalm) opening.add(index);
      inPsalm = false;
    }
  });
  return opening;
}

// The office modules (by the server's module names) whose texts open with a
// woodcut initial.
const READING_MODULES = [
  'First Reading',
  'Second Reading',
  'Third Reading',
  'Reading',
  'Scripture',
];
const CANTICLE_MODULES = [
  'Invitatory',
  'First Canticle',
  'Second Canticle',
  'Nunc Dimittis',
];
const CREED_MODULES = ["The Apostle's Creed"];
const CONFESSION_MODULES = ['Confession of Sin', 'Confession'];
const PRAYER_MODULES = [
  'The Prayers',
  'Prayers',
  'Collect(s) of the Day',
  'Additional Collects',
  'Final Prayers',
];
const DIALOGUE_LINE_TYPES = ['leader_dialogue', 'congregation_dialogue'];

const isDialogue = (line) => DIALOGUE_LINE_TYPES.includes(line?.line_type);
const isGloria = (line) =>
  GLORIA_PATRI.test(String(line?.content || '').trim());

/*
  Which of an office's openings take a woodcut initial; the rest keep the
  Lombardic one (book.css). `modules` lists each module as { name, lines,
  openings }, its openings being the indexes of the lines that open a text
  (officeDropCapLines). Returns a Set of line indexes for each module.

  A woodcut opens each psalm, reading, canticle (the invitatory among them)
  and creed, the confession itself (not the bidding before it or the
  absolution), and each prayer: the Lord's Prayer, the collects, the General
  Thanksgiving. Prayers that follow one another share one, on the first: the
  Collect of the Day and the collects after it, the General Thanksgiving and
  the Prayer of St. John Chrysostom. Versicles between them, or another
  section, end the run. The opening sentence, the absolution, the versicles,
  the Gloria Patri and the dismissal keep the Lombardic initial. A reading
  the server sends as HTML gets its woodcut from markDropCap.
*/
export function officeWoodcutLines(modules) {
  let afterPrayer = false;
  return (modules || []).map(({ name, lines = [], openings } = {}) => {
    const woodcuts = officePsalmOpenings(lines);
    const texts = [...(openings || [])]
      .filter((index) => lines[index] && !isGloria(lines[index]))
      .sort((a, b) => a - b);
    const first = (test) => {
      const index = texts.find((i) => test(lines[i]));
      if (index !== undefined) woodcuts.add(index);
    };
    if (READING_MODULES.includes(name)) {
      if (!lines.some((line) => line.line_type === 'html')) {
        first((line) => !isDialogue(line));
      }
    } else if (CANTICLE_MODULES.includes(name)) {
      first((line) => !isDialogue(line));
    } else if (CREED_MODULES.includes(name)) {
      first(() => true);
    } else if (CONFESSION_MODULES.includes(name)) {
      first((line) => line.line_type === 'congregation');
    }
    if (PRAYER_MODULES.includes(name)) {
      const opens = new Set(texts);
      lines.forEach((line, index) => {
        if (isDialogue(line)) {
          afterPrayer = false;
        } else if (opens.has(index)) {
          if (!afterPrayer) woodcuts.add(index);
          afterPrayer = true;
        }
      });
    } else {
      afterPrayer = false;
    }
    return woodcuts;
  });
}

/*
  An office module's openings without those that a painted initial stands
  over (PaintedTitle.vue): the text after such a title starts plainly, so that
  a psalm or canticle has only the one initial. Its Gloria Patri keeps its
  own. With `painted`, the module's text is under one from its first line.
*/
export function withoutPaintedOpenings(openings, lines, painted = false) {
  const kept = new Set(openings);
  let under = painted;
  lines.forEach((line, index) => {
    if (line.line_type === 'heading') under = false;
    if (line.picture && paintedInitial(line.picture, line.content)) {
      under = true;
    }
    if (under && !isDialogue(line) && !isGloria(line)) kept.delete(index);
  });
  return kept;
}

/*
  Room beside an initial
  ======================
  An initial set with initial-letter reaches down two lines (three for a
  psalm's woodcut initial, src/styles/book.css). In the
  Offices a psalm verse, canticle or creed comes as one paragraph per line;
  the browser keeps the following paragraphs clear of the initial, but a
  hanging indent pulls a line's first words back over it (the "I" of the
  Apostles' Creed, the "O" of the Venite). Lines beside an initial lose their
  hanging indent, so they start where the first line's text does, as in a
  single paragraph. (With the float that other browsers use, the following
  lines already wrap around the initial.)
*/
const ROOM = 'data-initial-room';

/*
  Mark a line whose room is about to change. With the device's "reduce motion"
  setting every element has a tiny transition (base.css), so a padding just
  removed would still be measured, and added to again each time.
*/
function adjust(line) {
  line.setAttribute(ROOM, '');
  line.style.setProperty('transition-property', 'none');
}

// The typefaces that the initials of each style need for sure
const INITIAL_FONTS = {
  color: ['Painted Letters'],
  woodcut: ['Junicode Lombardic', 'Shaw Woodcut'],
  black: ['Junicode Lombardic'],
};

function firstCharacter(paragraph, after = 0) {
  const walker = paragraph.ownerDocument.createTreeWalker(
    paragraph,
    window.NodeFilter.SHOW_TEXT
  );
  let skipped = 0;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    // Neither the hidden verse number or quotation mark nor a symbol shown as
    // an image (such as a cross before the first word) is the text's first
    // character.
    if (
      node.parentElement?.closest(
        '.drop-cap-number, .drop-cap-quote, [role="img"]'
      )
    ) {
      continue;
    }
    for (let i = 0; i < node.data.length; i += 1) {
      if (/\s/.test(node.data[i])) continue;
      if (skipped < after) {
        skipped += 1;
        continue;
      }
      const range = paragraph.ownerDocument.createRange();
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      // Text that is not drawn (a verse number hidden by the reader's
      // settings) has no box, and would measure as the window's left edge.
      if (range.getClientRects && !range.getClientRects().length) break;
      return range.getBoundingClientRect?.() || null;
    }
  }
  return null;
}

function initialLines(paragraph) {
  // A painted letter floats beside as many lines as the one it replaces.
  if (paragraph.classList.contains('drop-cap--painted')) {
    return paragraph.classList.contains('drop-cap--woodcut') ? 3 : 2;
  }
  const style = window.getComputedStyle(paragraph, '::first-letter');
  const value = style.initialLetter || style.webkitInitialLetter || '';
  const lines = parseFloat(value);
  return Number.isFinite(lines) ? lines : 0;
}

// The left edge of the last line of a paragraph's text, or null
function lastLineLeft(paragraph) {
  const range = paragraph.ownerDocument.createRange();
  range.selectNodeContents(paragraph);
  const boxes = Array.from(range.getClientRects?.() || []).filter(
    ({ width }) => width > 0
  );
  const last = boxes[boxes.length - 1];
  if (!last) return null;
  return Math.min(
    ...boxes.filter(({ bottom }) => bottom > last.top).map(({ left }) => left)
  );
}

function isOneLine(paragraph) {
  const { lineHeight } = window.getComputedStyle(paragraph);
  const { height } = paragraph.getBoundingClientRect();
  return height < 1.5 * parseFloat(lineHeight);
}

/*
  The text beside a painted initial (.beside-initial, book.css) goes on below
  it. Where the picture ends between the halves of a verse, a second half of
  one line stays under the first. A longer one would leave a blank under the
  picture, so it goes back to the margin. So does one that in the book view no
  longer fits on the page with its first half.
*/
function keepVersesTogether(root) {
  let first = null;
  for (const half of root.querySelectorAll('.beside-initial p')) {
    const start = firstCharacter(half);
    if (!half.classList.contains('indent')) {
      const { textIndent } = window.getComputedStyle(half);
      first = start && {
        // Where the lines after a verse's first one begin
        edge: start.left - (parseFloat(textIndent) || 0),
        end: lastLineLeft(half),
        left: start.left,
        top: start.top,
      };
    } else if (
      start &&
      first &&
      first.end >= first.left - 0.5 &&
      first.edge > start.left + 0.5 &&
      isOneLine(half)
    ) {
      adjust(half);
      half.style.paddingInlineStart = `${first.edge - start.left}px`;
      if (!isOneLine(half) || firstCharacter(half).top < first.top) {
        half.style.removeProperty('padding-inline-start');
      }
    }
  }
}

/*
  The top of an element where it begins. In the book view a paragraph can run
  over several pages, which are columns side by side: its bounding box takes
  in all of them, and so starts at the top of the page.
*/
function startingTop(element) {
  const parts = Array.from(element.getClientRects?.() || []);
  const first = parts.find(({ height }) => height > 0);
  return (first || element.getBoundingClientRect()).top;
}

export function makeRoomBesideInitials(root) {
  if (!root?.querySelectorAll || typeof window === 'undefined') return;
  for (const line of root.querySelectorAll(`[${ROOM}]`)) {
    line.style.removeProperty('text-indent');
    line.style.removeProperty('padding-inline-start');
    line.removeAttribute(ROOM);
  }
  keepVersesTogether(root);
  const paragraphs = Array.from(root.querySelectorAll('p'));
  for (const paragraph of root.querySelectorAll(
    'p.drop-cap:not(.drop-cap--dialogue)'
  )) {
    const lines = initialLines(paragraph);
    if (lines < 2) continue;
    const lineHeight = parseFloat(
      window.getComputedStyle(paragraph).lineHeight
    );
    const top = startingTop(paragraph);
    // Where the text beside the initial begins: its first word after the
    // initial letter (the second visible character).
    const beside = firstCharacter(paragraph, 1);
    if (!Number.isFinite(lineHeight) || !beside) continue;
    const bottom = top + lines * lineHeight;
    for (const line of paragraphs.slice(paragraphs.indexOf(paragraph) + 1)) {
      if (!line.getBoundingClientRect().height) continue;
      if (startingTop(line) >= bottom - lineHeight / 2) break;
      let start = firstCharacter(line);
      if (!start || start.left >= beside.left - 0.5) continue;
      adjust(line);
      line.style.textIndent = '0px';
      start = firstCharacter(line);
      if (!start || start.left >= beside.left - 0.5) continue;
      // Still short of it: add the difference to the line's own padding.
      const padding = parseFloat(
        window.getComputedStyle(line).paddingInlineStart
      );
      line.style.paddingInlineStart = `${
        beside.left - start.left + (padding || 0)
      }px`;
    }
  }
}

/*
  Keep room beside the initials in `element` as the page reflows: a new
  width, text size or typeface. Returns { arrange, stop }; call arrange after
  the content changes and stop when the element goes away.
*/
export function keepRoomBesideInitials(element) {
  const nextFrame = window.requestAnimationFrame
    ? (callback) => window.requestAnimationFrame(callback)
    : (callback) => window.setTimeout(callback, 0);
  const cancelFrame = window.cancelAnimationFrame
    ? (id) => window.cancelAnimationFrame(id)
    : (id) => window.clearTimeout(id);
  let frame = 0;
  const arrange = () => {
    cancelFrame(frame);
    frame = nextFrame(() => makeRoomBesideInitials(element));
  };
  const observer = window.ResizeObserver
    ? new window.ResizeObserver(arrange)
    : null;
  observer?.observe(element);
  // The initials' typeface loads only when first used, after the lines are
  // drawn; measure again once it (or any other typeface) arrives.
  document.fonts?.ready.then(arrange);
  if (displayState.dropCaps) {
    for (const family of INITIAL_FONTS[displayState.initialStyle]) {
      document.fonts?.load?.(`1em "${family}"`).then(arrange, () => {});
    }
  }
  document.fonts?.addEventListener?.('loadingdone', arrange);
  arrange();
  return {
    arrange,
    stop() {
      cancelFrame(frame);
      observer?.disconnect();
      document.fonts?.removeEventListener?.('loadingdone', arrange);
    },
  };
}
