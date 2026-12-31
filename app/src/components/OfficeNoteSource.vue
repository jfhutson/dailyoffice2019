<!--
  Where the text of a commentary note comes from: the older Prayer Books that
  have it, each linked, and quotations that say who wrote it or what it was taken
  from, or else words marked as AI-generated, with a link to the page that has
  it in its first language.
-->
<template>
  <div class="note-source">
    <div v-if="note.books" class="note-books">
      <template v-for="({ name, work, leaf }, index) in note.books" :key="name"
        >{{ separator(index)
        }}<a
          :href="workUrl(work, leaf)"
          target="_blank"
          rel="noopener noreferrer"
          >{{ name }}</a
        ></template
      >
      {{ note.books.length > 1 ? 'Prayer Books' : 'Prayer Book' }}
    </div>
    <div v-for="(part, index) in note.origin" :key="index">
      <template v-if="part.quote"
        >“{{ part.quote }}” <OfficeNoteWork :work="part.work" :leaf="part.leaf"
      /></template>
      <template v-else>
        <OfficeNoteAi :text="part.ai" :quotes="part.quotes" />
        <OfficeNoteWork
          v-for="({ work, leaf }, credit) in part.credits"
          :key="credit"
          :work="work"
          :leaf="leaf"
        />
      </template>
    </div>
    <div v-if="note.original">
      <a
        :href="workUrl(note.original.work, note.original.leaf)"
        target="_blank"
        rel="noopener noreferrer"
        >{{ note.original.label }}</a
      >
    </div>
  </div>
</template>

<script setup>
import OfficeNoteAi from '@/components/OfficeNoteAi.vue';
import OfficeNoteWork from '@/components/OfficeNoteWork.vue';
import { workUrl } from '@/data/commentaryWorks';

const props = defineProps({
  // From src/data/commentaryNotes.js
  note: { type: Object, required: true },
});
// "1662", "1928 and 1979", "1662, 1928 and 1979"
const separator = (index) => {
  if (!index) return '';
  return index === props.note.books.length - 1 ? ' and ' : ', ';
};
</script>

<style scoped>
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
