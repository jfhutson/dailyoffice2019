<!--
  The words of a line, with the numbers of the notes on its phrases. The
  numbers are drawn by the style, to keep them out of the words that the audio
  player follows.
-->
<template>
  <template v-for="piece in pieces" :key="piece.phrase?.id || 'end'"
    >{{ piece.words
    }}<span
      v-if="piece.phrase"
      class="phrase-end"
      :class="{ 'phrase-end--next': !piece.last }"
      >{{ piece.last
      }}<button
        :id="piece.phrase.id"
        type="button"
        class="phrase-mark"
        :aria-label="`Note ${piece.phrase.number}: ${piece.phrase.words || piece.phrase.label}`"
        :aria-expanded="open.has(piece.phrase.id) ? 'true' : 'false'"
        :data-number="piece.phrase.number"
        @click="$emit('toggle', piece.phrase.id)"
      ></button></span
  ></template>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  text: { type: String, required: true },
  // From phrasesOf in helpers/commentaryNotes.js, in the order of the text
  phrases: { type: Array, required: true },
  // The ids of the open ones
  open: { type: Set, required: true },
});
defineEmits(['toggle']);

const pieces = computed(() => {
  let from = 0;
  const cut = (to, phrase) => {
    const words = props.text.slice(from, to).replace(/ ?\*/, '\u00a0*');
    from = to;
    // The last word stays on one line with the number.
    const last = phrase ? words.match(/\S*$/)[0] : '';
    return { words: words.slice(0, words.length - last.length), last, phrase };
  };
  return [
    ...props.phrases.map((phrase) => cut(phrase.at, phrase)),
    cut(props.text.length),
  ];
});
</script>

<style scoped>
.phrase-end {
  white-space: nowrap;
}

/* Numbers in one place, far enough apart to touch each */
.phrase-end--next {
  margin-left: 0.6rem;
}

.phrase-mark {
  position: relative;
  padding: 0 0.15em;
  color: var(--accent);
  font-family: var(--font-book);
  font-size: 0.6em;
  font-weight: normal;
  line-height: 1;
  vertical-align: 0.6em;
  /* So that the number does not push the lines apart */
  margin-block: -0.5em;
}

.phrase-mark::after {
  content: attr(data-number);
}

/* A larger target for touch around the small number */
.phrase-mark::before {
  content: '';
  position: absolute;
  inset: -0.8rem -0.35rem;
}

.phrase-mark:focus-visible {
  outline: none;
  border-radius: var(--radius-sm);
  box-shadow: var(--focus-ring);
}

@media print {
  .phrase-mark {
    display: none;
  }
}
</style>
