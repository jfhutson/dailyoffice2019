<!--
  The note on a phrase: its Scripture references with their source and, folded,
  its words in the book it comes from. In the margin the references always show;
  elsewhere the note opens under the line, from the number in the text.
-->
<template>
  <div
    ref="anchor"
    class="phrase-note"
    :class="{ 'phrase-note--margin': place.width }"
  >
    <div
      v-if="place.width || open"
      class="phrase-note__body"
      :style="
        place.width
          ? {
              left: `calc(100% + ${gap}px)`,
              top: `${place.offset}px`,
              width: `${place.width}px`,
            }
          : null
      "
    >
      <span v-if="!folds" class="phrase-note__number">{{ phrase.number }}</span>
      <button
        v-else
        type="button"
        class="phrase-note__toggle"
        :aria-label="`Note ${phrase.number}: ${label}`"
        :title="label"
        :aria-expanded="wordsShown ? 'true' : 'false'"
        @click="toggleWords"
      >
        {{ phrase.number }}
      </button>
      <span v-if="wordsShown || phrase.older" class="phrase-note__words"
        >{{ phrase.words }} <OfficeNoteWork :work="phrase.work" />{{
          ' '
        }}</span
      >
      <OfficeNoteReferences
        v-if="phrase.references.length"
        class="phrase-note__verses"
        :references="phrase.references"
        @resize="arrange"
      />
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, ref, watch } from 'vue';
import OfficeNoteReferences from '@/components/OfficeNoteReferences.vue';
import OfficeNoteWork from '@/components/OfficeNoteWork.vue';
import { arrange, useNoteMargin } from '@/helpers/noteMargin';

const props = defineProps({
  // From phrasesOf in helpers/commentaryNotes.js
  phrase: { type: Object, required: true },
  // Opened from the number in the text: the words in the margin, where the
  // references show anyway, and the note itself elsewhere
  open: { type: Boolean, default: false },
});
const emit = defineEmits(['toggle']);

const { anchor, place, gap } = useNoteMargin({
  target: () => document.getElementById(props.phrase.id),
  space: 6,
});

const label = computed(() => props.phrase.label);
const words = ref(false);
// Words that the text above lacks always show; for a whole text, none do.
const folds = computed(() => props.phrase.words && !props.phrase.older);
const wordsShown = computed(
  () => folds.value && (place.width ? props.open : words.value)
);
function toggleWords() {
  if (place.width) emit('toggle');
  else words.value = !words.value;
}
watch(wordsShown, async () => {
  await nextTick();
  arrange();
});
</script>

<style scoped>
.phrase-note--margin {
  position: relative;
  height: 0;
}

.phrase-note__body {
  /* For the tooltips of the references */
  position: relative;
  color: var(--ink-soft);
  font-family: var(--font-book);
  font-size: var(--text-sm);
  line-height: var(--leading-ui);
  text-align: left;
  /* Not the hanging indent beside a painted title */
  text-indent: 0;
}

/* The lists are long: small type keeps them nearer to their phrases. */
.phrase-note--margin .phrase-note__body {
  font-size: var(--text-xs);
  line-height: 1.3;
  position: absolute;
  padding-left: var(--space-3);
  border-left: 1px solid var(--rule-strong);
}

.phrase-note:not(.phrase-note--margin) .phrase-note__body {
  /* Clear of an initial */
  display: flow-root;
  margin: var(--space-1) 0 var(--space-3);
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  background-color: var(--paper-raised);
}

.phrase-note__words + .phrase-note__verses {
  display: block;
}

.phrase-note__words {
  font-style: italic;
  white-space: pre-line;
}

.phrase-note__number {
  margin-right: 0.35em;
  color: var(--accent);
  font-size: 0.8em;
  line-height: 1;
  vertical-align: 0.35em;
}

.phrase-note__toggle {
  position: relative;
  margin-right: 0.35em;
  color: var(--accent);
  font: inherit;
  font-size: 0.8em;
  line-height: 1;
  vertical-align: 0.35em;
}

/* Like the marker of the folded parts of the other notes */
.phrase-note__toggle::after {
  content: '\2009\25B8' / '';
}

.phrase-note__toggle[aria-expanded='true']::after {
  content: '\2009\25BE' / '';
}

/* A larger target around the small number */
.phrase-note__toggle::before {
  content: '';
  position: absolute;
  inset: -0.4rem -0.3rem;
}

.phrase-note__toggle:focus-visible {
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
