/*
  Notes in the margin
  ===================
  A note goes in the margin beside its text when there is room, and opens in
  the text otherwise. The room depends on the text size as well as the window,
  so it is measured rather than left to a media query. A note that would run
  into the one above it moves down.
*/
import { nextTick, onBeforeUnmount, onMounted, reactive, ref } from 'vue';

const GAP = 28;
const MIN_WIDTH = 220;
const MAX_WIDTH = 300;
const BETWEEN = 20;

/** The width for a note, or 0 if the margin is too narrow for one. */
export function noteWidth(textRight, windowWidth) {
  const width = windowWidth - textRight - 2 * GAP;
  return width < MIN_WIDTH ? 0 : Math.min(width, MAX_WIDTH);
}

/**
 * How far to move each note down, from [{ top, height, space }] in page order;
 * `space` is the least distance from the note above.
 */
export function noteOffsets(notes) {
  let free = -Infinity;
  return notes.map(({ top, height, space = BETWEEN }) => {
    const place = Math.max(top, free + space);
    free = place + height;
    return place - top;
  });
}

const shown = new Set();
let observer = null;

/** Places every note again, for example when one of them opens. */
export async function arrange() {
  const notes = [...shown].sort((a, b) =>
    a.anchor.compareDocumentPosition(b.anchor) &
    window.Node.DOCUMENT_POSITION_FOLLOWING
      ? -1
      : 1
  );
  const windowWidth = document.documentElement.clientWidth;
  notes.forEach(({ anchor, place }) => {
    place.width = noteWidth(anchor.getBoundingClientRect().right, windowWidth);
  });
  await nextTick();
  const beside = notes.filter(
    ({ anchor, place }) => place.width && anchor.isConnected
  );
  const tops = beside.map(
    ({ anchor, target }) => (target?.() || anchor).getBoundingClientRect().top
  );
  const offsets = noteOffsets(
    beside.map(({ anchor, space }, index) => ({
      top: tops[index],
      height: anchor.firstElementChild?.offsetHeight || 0,
      space,
    }))
  );
  beside.forEach(({ anchor, place }, index) => {
    place.offset =
      tops[index] + offsets[index] - anchor.getBoundingClientRect().top;
  });
}

/**
 * For a note's component: `anchor` goes on its root element. The note stands
 * level with the element that `target` returns, or else with its anchor.
 */
export function useNoteMargin({ target, space } = {}) {
  const anchor = ref(null);
  const place = reactive({ width: 0, offset: 0 });
  let note = null;

  onMounted(() => {
    note = { anchor: anchor.value, place, target, space };
    shown.add(note);
    if (!observer && typeof window.ResizeObserver !== 'undefined') {
      // The page's height changes with the text size and typeface.
      observer = new window.ResizeObserver(arrange);
      observer.observe(document.body);
    }
    arrange();
  });
  onBeforeUnmount(() => {
    shown.delete(note);
    if (shown.size) return;
    observer?.disconnect();
    observer = null;
  });

  return { anchor, place, gap: GAP };
}
