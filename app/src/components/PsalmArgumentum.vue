<template>
  <span class="argumentum"
    ><span class="argumentum__bar" aria-hidden="true"> | </span
    ><em
      ><span
        v-for="(part, index) in smallCapsParts(argumentum.text)"
        :key="index"
        :class="{ argumentum__name: part.smallCaps }"
        >{{ part.text }}</span
      ></em
    >
    (<a :href="argumentum.url" target="_blank" rel="noopener noreferrer">{{
      argumentum.source
    }}</a
    >)</span
  >
</template>

<script setup>
import { smallCapsParts } from '@/helpers/psalmArgumenta';

/*
  The argumentum that follows a psalm's incipit on its own line: "Beatus vir |
  That Christ is the Tree of Life. (Thomasius)". The name is a link to the
  psalm's argumenta in the book. Spans, so it can sit inside a paragraph.
*/
defineProps({
  // From argumentumFor() in helpers/psalmArgumenta.js
  argumentum: { type: Object, required: true },
});
</script>

<style scoped>
.argumentum {
  font-style: normal;
}

.argumentum__bar {
  color: var(--ink-faint);
}

.argumentum__name {
  font-variant-caps: small-caps;
}
</style>
