<!--
  Words of a commentary note that are not quoted from a work, marked as
  AI-generated. The mark opens a tooltip with the quotations they rest on: under
  the pointer or the keyboard's focus, or when it is pressed.
-->
<template>
  <div
    class="note-ai"
    @pointerleave="leave"
    @focusout="blur"
    @keydown.esc="hide"
  >
    {{ text }}
    <button
      v-if="quotes.length"
      type="button"
      class="note-ai__mark note-ai__mark--button"
      :aria-expanded="shown ? 'true' : 'false'"
      :aria-controls="shown ? id : undefined"
      @pointerenter="enter"
      @click="press"
    >
      AI-generated<span class="note-ai__hint">: show the source</span></button
    ><span v-else class="note-ai__mark">AI-generated</span>
    <div v-if="shown" :id="id" class="note-ai__tip">
      <div class="note-ai__box">
        <div v-for="quote in quotes" :key="quote.text">
          “{{ quote.text }}”
          <OfficeNoteWork :work="quote.work" :leaf="quote.leaf" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, ref, useId } from 'vue';
import OfficeNoteWork from '@/components/OfficeNoteWork.vue';

defineProps({
  text: { type: String, required: true },
  // [{ text, work, leaf }]
  quotes: { type: Array, default: () => [] },
});

const id = useId();
const shown = ref(false);
// Pressed, so that it stays when the pointer goes
const pinned = ref(false);

let timer = null;
function enter({ pointerType }) {
  if (pointerType === 'touch') return;
  window.clearTimeout(timer);
  timer = window.setTimeout(() => {
    shown.value = true;
  }, 150);
}
function hide() {
  window.clearTimeout(timer);
  shown.value = false;
  pinned.value = false;
}
function leave({ pointerType }) {
  if (pointerType === 'touch') return;
  if (pinned.value) window.clearTimeout(timer);
  else hide();
}
function press() {
  if (pinned.value) {
    hide();
    return;
  }
  pinned.value = true;
  shown.value = true;
}
function blur({ currentTarget, relatedTarget }) {
  if (!currentTarget.contains(relatedTarget)) hide();
}
onBeforeUnmount(() => window.clearTimeout(timer));
</script>

<style scoped>
.note-ai {
  position: relative;
}

.note-ai__mark {
  color: var(--ink-soft);
  font-family: inherit;
  font-size: var(--text-xs);
  font-style: italic;
  white-space: nowrap;
}

.note-ai__mark--button {
  position: relative;
  color: var(--accent);
  text-decoration: underline dotted 1px;
  text-underline-offset: 0.25em;
}

/* A larger target around the small words */
.note-ai__mark--button::before {
  content: '';
  position: absolute;
  inset: -0.5rem -0.3rem;
}

.note-ai__mark--button:focus-visible {
  outline: none;
  border-radius: var(--radius-sm);
  box-shadow: var(--focus-ring);
}

.note-ai__hint {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

/* The padding joins the box to the mark, for the pointer on its way. */
.note-ai__tip {
  position: absolute;
  z-index: 10;
  top: 100%;
  right: 0;
  left: 0;
  padding-top: 0.2rem;
}

.note-ai__box {
  max-height: 16rem;
  padding: var(--space-2) var(--space-3);
  overflow-y: auto;
  border: 1px solid var(--rule-strong);
  border-radius: var(--radius-sm);
  background-color: var(--paper-raised);
  box-shadow: var(--shadow);
  color: var(--ink);
  line-height: 1.4;
}

.note-ai__box > div + div {
  margin-top: var(--space-2);
}
</style>
