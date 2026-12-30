<template>
  <div class="note-title">{{ note.title }}</div>
  <div class="note-source">{{ note.source }}</div>
  <div>{{ note.text }}</div>
  <div class="note-foot">
    <span v-if="note.scripture">{{ note.scripture }}. </span
    ><template v-for="(work, index) in works" :key="work.url"
      ><template v-if="index">; </template
      ><a :href="work.url" target="_blank" rel="noopener noreferrer">{{
        work.name
      }}</a></template
    >
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { WORKS } from '@/data/commentaryNotes';

const props = defineProps({
  // From src/data/commentaryNotes.js
  note: { type: Object, required: true },
});

const works = computed(() => props.note.works.map((key) => WORKS[key]));
</script>

<style scoped>
/* Divs, since the book styles set every paragraph at the reading size. */
.note-title {
  color: var(--ink);
  font-size: var(--text-md);
  font-variant-caps: all-small-caps;
  letter-spacing: var(--tracking-caps);
}

.note-source {
  margin-bottom: var(--space-1);
  color: var(--ink);
  font-style: italic;
}

.note-foot {
  margin-top: var(--space-1);
  font-size: var(--text-xs);
}

.note-foot a {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 0.15em;
}
</style>
