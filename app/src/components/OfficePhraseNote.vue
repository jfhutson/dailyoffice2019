<!--
  The note on a phrase, or on a whole text: its number and its Scripture
  references.
  In the margin it always shows; elsewhere it opens under the line, from the
  number in the text.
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
      :class="{ 'phrase-note__body--open': open }"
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
      <span class="phrase-note__number">{{ phrase.number }}</span
      ><OfficeNoteReferences
        :references="phrase.references"
        @resize="arrange"
      />
    </div>
  </div>
</template>

<script setup>
import OfficeNoteReferences from '@/components/OfficeNoteReferences.vue';
import { arrange, useNoteMargin } from '@/helpers/noteMargin';

const props = defineProps({
  // From phrasesOf in helpers/commentaryNotes.js
  phrase: { type: Object, required: true },
  // Chosen by its number in the text: shown, or in the margin marked
  open: { type: Boolean, default: false },
});

const { anchor, place, gap } = useNoteMargin({
  target: () => document.getElementById(props.phrase.id),
  space: 6,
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

.phrase-note--margin .phrase-note__body--open {
  border-left-color: var(--accent);
  color: var(--ink);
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

.phrase-note__number {
  margin-right: 0.35em;
  color: var(--accent);
  font-size: 0.8em;
  line-height: 1;
  vertical-align: 0.35em;
}

@media print {
  .phrase-note {
    display: none;
  }
}
</style>
