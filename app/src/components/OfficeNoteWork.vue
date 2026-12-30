<!-- The book that a commentary note quotes, with a link to it. -->
<template>
  <div class="note-work">
    <a :href="WORKS[work].url" target="_blank" rel="noopener noreferrer">{{
      WORKS[work].name
    }}</a>
  </div>
</template>

<script setup>
import { WORKS } from '@/data/commentaryNotes';

defineProps({
  // A key of WORKS
  work: { type: String, required: true },
});
</script>

<style scoped>
.note-work {
  margin-top: var(--space-1);
  font-size: var(--text-xs);
}

.note-work a {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 0.15em;
}
</style>
