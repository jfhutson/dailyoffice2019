<!--
  Where the text of a commentary note comes from: the Prayer Books that have it,
  and what the commentaries say, with a link to the page that has it in its first language.
-->
<template>
  <div v-if="books || note.source || note.original" class="note-source">
    <div v-if="books" class="note-books">{{ books }}</div>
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
// "1662 Prayer Book", or "1979 and Canadian 1918 Prayer Books, from the …". A
// prayer from another kind of book has only "From …".
const books = computed(() => {
  const { from, texts } = props.note;
  const names = texts
    .map(({ label }) => label.match(/^((?:[A-Z][a-z]+ )?\d{4}) text$/)?.[1])
    .filter(Boolean);
  if (!names.length) return from ? `From ${from}` : '';
  const last = names.pop();
  const list = names.length
    ? `${names.join(', ')} and ${last} Prayer Books`
    : `${last} Prayer Book`;
  return from ? `${list}, from ${from}` : list;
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

.note-books {
  color: var(--ink);
  font-style: italic;
}

.note-source a {
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 0.15em;
}
</style>
