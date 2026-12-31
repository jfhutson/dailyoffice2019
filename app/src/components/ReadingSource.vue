<!--
  A heading that tells where its reading comes from (or a line at the head of
  the Readings page that tells the rule for it): on hover, on keyboard
  focus, and on a tap (see helpers/readingSources.js). Goes inside the heading.
  In the book view the tooltip stands over the pages, not in the heading: they
  would clip it, and the running heads are read from the headings' text.
-->
<template>
  <span ref="root" class="reading-source">
    <button
      ref="button"
      type="button"
      class="reading-source__title"
      :aria-describedby="open ? id : null"
      :aria-expanded="open ? 'true' : 'false'"
      @pointerenter="onHover($event, true)"
      @pointerleave="onHover($event, false)"
      @pointerdown="pointer = $event.pointerType"
      @focus="onFocus"
      @blur="open = false"
      @keydown="pointer = ''"
      @keydown.esc="onEscape"
      @click="open = pointer === 'mouse' || !open"
      v-html="title"
    />
    <Teleport v-if="open" :to="book?.root.value" :disabled="!book">
      <span
        :id="id"
        ref="tip"
        role="tooltip"
        class="reading-source__tip"
        :class="{ 'reading-source__tip--book': book }"
        :style="place"
        >{{ source }}</span
      >
    </Teleport>
  </span>
</template>

<script setup>
import { inject, nextTick, onBeforeUnmount, ref, useId, watch } from 'vue';

defineProps({
  // The heading's own content, which can have italics
  title: { type: String, required: true },
  source: { type: String, required: true },
});

const id = useId();
const root = ref(null);
const button = ref(null);
const tip = ref(null);
const open = ref(false);
// What was last used on the title: a mouse has the tooltip open already.
const pointer = ref('');

function onHover(event, over) {
  if (event.pointerType === 'mouse') open.value = over;
}

function onFocus(event) {
  if (event.target.matches(':focus-visible')) open.value = true;
}

// Closes the tooltip only, and not also the book.
function onEscape(event) {
  if (!open.value) return;
  open.value = false;
  event.stopPropagation();
}

// Given by BookReader.vue, in the book view
const book = inject('bookReader', null);
const place = ref(null);
const GAP = 6;
const EDGE = 8;

// Under the title, or over it at the foot of the page, and all on the screen.
async function placeInBook() {
  place.value = null;
  await nextTick();
  if (!tip.value || !button.value) return;
  const title = button.value.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = tip.value;
  const { clientWidth, clientHeight } = book.root.value;
  const left = title.left + (title.width - width) / 2;
  const below = title.bottom + GAP;
  const top =
    below + height + EDGE > clientHeight ? title.top - GAP - height : below;
  place.value = {
    left: `${Math.max(EDGE, Math.min(left, clientWidth - width - EDGE))}px`,
    top: `${Math.max(EDGE, top)}px`,
  };
}
if (book) {
  watch(open, (isOpen) => isOpen && placeInBook());
  // At once, as the focus that turned to this page is about to open it.
  watch(book.moved, () => (open.value = false), { flush: 'sync' });
}

// A tap elsewhere closes it: on iOS a tapped button has no focus to lose.
function onOutside(event) {
  if (!root.value?.contains(event.target)) open.value = false;
}
watch(open, (isOpen) => {
  if (isOpen) document.addEventListener('pointerdown', onOutside);
  else document.removeEventListener('pointerdown', onOutside);
});
onBeforeUnmount(() => document.removeEventListener('pointerdown', onOutside));
</script>

<style scoped>
.reading-source {
  position: relative;
  display: inline-block;
}

.reading-source__title {
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  letter-spacing: inherit;
  text-transform: inherit;
  text-decoration: underline dotted var(--rule-strong) 1px;
  text-underline-offset: 0.3em;
  cursor: help;
}

.reading-source__title:focus-visible {
  outline: none;
  border-radius: var(--radius-sm);
  box-shadow: var(--focus-ring);
}

.reading-source__tip {
  position: absolute;
  top: calc(100% + 0.4rem);
  left: 50%;
  z-index: 5;
  width: max-content;
  max-width: min(20rem, 80vw);
  padding: 0.35rem 0.6rem;
  border: 1px solid var(--rule);
  border-radius: var(--radius-sm);
  background-color: var(--paper-raised);
  box-shadow: var(--shadow);
  color: var(--ink-soft);
  font-size: var(--text-xs);
  font-style: normal;
  font-variant-caps: normal;
  font-weight: 400;
  letter-spacing: normal;
  line-height: var(--leading-ui);
  text-align: center;
  text-transform: none;
  text-wrap: balance;
  white-space: pre-line;
  transform: translateX(-50%);
  pointer-events: none;
}

.reading-source__tip--book {
  top: 0;
  left: 0;
  transform: none;
}

@media print {
  .reading-source__title {
    text-decoration: none;
  }

  .reading-source__tip {
    display: none;
  }
}
</style>
