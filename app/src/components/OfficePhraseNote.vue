<!--
  The note on a phrase: its words in the book it comes from, and their
  Scripture references. In the margin the words always show; elsewhere the
  note opens under the line, from the number in the text.
-->
<template>
  <div
    ref="anchor"
    class="phrase-note"
    :class="{ 'phrase-note--margin': place.width }"
  >
    <div
      v-if="place.width"
      class="phrase-note__body"
      :style="{
        left: `calc(100% + ${gap}px)`,
        top: `${place.offset}px`,
        width: `${place.width}px`,
      }"
    >
      <button
        type="button"
        class="phrase-note__words"
        :aria-expanded="open ? 'true' : 'false'"
        @click="$emit('toggle')"
      >
        <span class="phrase-note__number">{{ phrase.number }}</span>
        {{ phrase.words }}
      </button>
      <div v-if="open">{{ phrase.verses }}</div>
    </div>
    <div v-else-if="open" class="phrase-note__body">
      <div class="phrase-note__words">
        <span class="phrase-note__number">{{ phrase.number }}</span>
        {{ phrase.words }}
      </div>
      <div>{{ phrase.verses }}</div>
    </div>
  </div>
</template>

<script setup>
import { nextTick, watch } from 'vue';
import { arrange, useNoteMargin } from '@/helpers/noteMargin';

const props = defineProps({
  // From phrasesOf in helpers/commentaryNotes.js
  phrase: { type: Object, required: true },
  open: { type: Boolean, default: false },
});
defineEmits(['toggle']);

const { anchor, place, gap } = useNoteMargin({
  target: () => document.getElementById(props.phrase.id),
  space: 6,
});
watch(
  () => props.open,
  async () => {
    await nextTick();
    arrange();
  }
);
</script>

<style scoped>
.phrase-note--margin {
  position: relative;
  height: 0;
}

.phrase-note__body {
  color: var(--ink-soft);
  font-family: var(--font-book);
  font-size: var(--text-sm);
  line-height: var(--leading-ui);
  text-align: left;
}

.phrase-note--margin .phrase-note__body {
  position: absolute;
  padding-left: var(--space-3);
  border-left: 1px solid var(--rule-strong);
}

.phrase-note:not(.phrase-note--margin) .phrase-note__body {
  margin: var(--space-1) 0 var(--space-3);
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  background-color: var(--paper-raised);
}

.phrase-note__words {
  font-style: italic;
  text-align: left;
  white-space: pre-line;
}

.phrase-note__number {
  color: var(--accent);
  font-size: 0.8em;
  font-style: normal;
  line-height: 0;
  vertical-align: 0.35em;
}

/* Like the marker of the folded parts of the other notes */
button.phrase-note__words::after {
  content: ' \25B8' / '';
  color: var(--accent);
  font-style: normal;
}

button.phrase-note__words[aria-expanded='true']::after {
  content: ' \25BE' / '';
}

button.phrase-note__words:hover {
  color: var(--accent);
}

button.phrase-note__words:focus-visible {
  outline: none;
  border-radius: var(--radius-sm);
  box-shadow: var(--focus-ring);
}

@media print {
  .phrase-note {
    display: none;
  }
}
</style>
