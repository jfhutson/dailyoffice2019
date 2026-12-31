<!--
  The words of a line, with the numbers of the notes on its phrases. The
  numbers are drawn by the style, to keep them out of the words that the audio
  player follows.
-->
<template>
  <template v-for="piece in pieces" :key="piece.phrase?.id || 'end'"
    ><component
      :is="run.em ? 'em' : 'span'"
      v-for="(run, index) in piece.runs"
      :key="`${index}-${run.words}`"
      ><VerseText :content="run.words" /></component
    ><span
      v-if="piece.phrase"
      class="phrase-end"
      :class="{ 'phrase-end--next': !piece.last.words }"
      ><component :is="piece.last.em ? 'em' : 'span'" :key="piece.last.words"
        ><VerseText :content="piece.last.words" /></component
      ><button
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
import VerseText from '@/components/VerseText.vue';
import { CROSS, shownContent } from '@/helpers/signOfTheCross';

const props = defineProps({
  line: { type: Object, required: true },
  // From phrasesOf in helpers/commentaryNotes.js, in the order of the text
  phrases: { type: Array, required: true },
  // The ids of the open ones
  open: { type: Set, required: true },
});
defineEmits(['toggle']);

// The line's words in pieces, each up to the end of a phrase, in runs with
// the collect's italics and the ✠, as in OfficeLeader.vue.
const pieces = computed(() => {
  const { content, segments, initial } = props.line;
  const shown = shownContent(props.line, { opening: !initial });
  const cross = shown === content ? -1 : shown.indexOf(CROSS);
  const words = (from, to) =>
    cross >= from && cross < to
      ? `${content.slice(from, cross)}${CROSS} ${content.slice(cross, to)}`
      : content.slice(from, to);
  let start = 0;
  const parts = (segments || [{ t: content }]).map(({ t, em }) => ({
    em,
    start,
    end: (start += t.length),
  }));
  const runs = (from, to) =>
    parts
      .map(({ em, start, end }) => ({
        em,
        words: words(Math.max(from, start), Math.min(to, end)),
        shown: Math.max(from, start) < Math.min(to, end),
      }))
      .filter((run) => run.shown);
  let from = 0;
  const pieces = props.phrases.map((phrase) => {
    // The last word stays on one line with the number.
    const said = content.slice(from, phrase.at);
    const word = phrase.at - said.match(/\S*$/)[0].length;
    const piece = {
      phrase,
      runs: runs(from, word),
      last: runs(word, phrase.at)[0] || { words: '' },
    };
    from = phrase.at;
    return piece;
  });
  return [...pieces, { runs: runs(from, content.length) }];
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
