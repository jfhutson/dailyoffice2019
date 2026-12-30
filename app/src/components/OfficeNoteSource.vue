<!--
  Where the text of a commentary note comes from, in the words of the books,
  with a link to the page that has it in its first language.
-->
<template>
  <div v-if="note.source || note.original" class="note-source">
    <div v-for="(source, index) in note.source" :key="index">
      “{{ source.text }}”
      <OfficeNoteWork :work="source.work" :leaf="source.leaf" />
    </div>
    <div v-if="note.original">
      <a :href="href" target="_blank" rel="noopener noreferrer">{{
        note.original.label
      }}</a>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import OfficeNoteWork from '@/components/OfficeNoteWork.vue';
import { WORKS } from '@/data/commentaryWorks';

const props = defineProps({
  // From src/data/commentaryNotes.js
  note: { type: Object, required: true },
});
const href = computed(() => {
  const { work, leaf } = props.note.original;
  return `${WORKS[work].url}/page/n${leaf}`;
});
</script>

<style scoped>
.note-source {
  font-size: var(--text-xs);
}

.note-source > div + div {
  margin-top: var(--space-1);
}

.note-source a {
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 0.15em;
}
</style>
