<!--
  The works that have a Scripture reference: "SPCK, 1839; Shepherd, p. 91".
  A reference that no work has was chosen by AI, and is marked so.
-->
<template>
  <span v-if="!credits.length">AI-generated</span>
  <span v-else class="note-credits"
    ><template
      v-for="({ work, place, leaf, url }, index) in credits"
      :key="index"
      >{{ index ? '; ' : ''
      }}<a
        :href="url || workUrl(work, leaf)"
        target="_blank"
        rel="noopener noreferrer"
        :class="{ 'note-credits__short': WORKS[work].short }"
        :title="WORKS[work].name"
        >{{ WORKS[work].short || WORKS[work].name }}</a
      >{{ place ? `, ${place}` : '' }}</template
    ></span
  >
</template>

<script setup>
import { WORKS, workUrl } from '@/data/commentaryWorks';

defineProps({
  // [{ work, place, leaf, url }], from groupsOf in helpers/commentaryNotes.js
  credits: { type: Array, required: true },
});
</script>

<style scoped>
.note-credits {
  font-size: var(--text-xs);
  font-style: normal;
}

.note-credits a {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

/* A short name stays in one piece at the end of a list. */
.note-credits .note-credits__short {
  white-space: nowrap;
}
</style>
