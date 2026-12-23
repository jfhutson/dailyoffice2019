<template>
  <span class="argumenta">
    <span class="argumenta__bar" aria-hidden="true"> | </span>
    <span v-for="entry in entries" :key="entry.source" class="argumenta__entry">
      <span v-if="entries.length > 1" class="argumenta__source"
        >{{ entry.label }}.
      </span>
      <span
        v-for="(paragraph, index) in entry.paragraphs"
        :key="index"
        class="argumenta__paragraph"
        ><span
          v-for="(part, place) in smallCapsParts(paragraph)"
          :key="place"
          :class="{ argumenta__name: part.smallCaps }"
          >{{ part.text }}</span
        ></span
      >
    </span>
  </span>
</template>

<script setup>
import { smallCapsParts } from '@/helpers/psalmArgumenta';

/*
  Argumenta that follow a psalm's incipit on its own line: "Beatus vir | That
  Christ is the Tree of Life...". Spans, so they can sit inside a paragraph.
*/
defineProps({
  // From argumentaFor() in helpers/psalmArgumenta.js
  entries: { type: Array, required: true },
});
</script>

<style scoped>
.argumenta {
  font-style: normal;
}

.argumenta__bar {
  color: var(--ink-faint);
}

/* The first of each follows on; the rest start a line of their own. */
.argumenta__entry + .argumenta__entry,
.argumenta__paragraph + .argumenta__paragraph {
  display: block;
  margin-top: 0.4em;
}

.argumenta__name {
  font-variant-caps: small-caps;
}

.argumenta__source {
  font-variant-caps: all-small-caps;
  letter-spacing: 0.06em;
}
</style>
