<!--
  A commentary note: the source of the text, commentary on it and, folded, the
  text of its source and longer commentary. Its Scripture references stand at the
  numbers in the text.
-->
<template>
  <template v-if="!headless">
    <div class="note-title">{{ note.title }}</div>
    <OfficeNoteSource :note="note" />
  </template>
  <div v-for="quote in note.quotes" :key="quote.text" class="note-quote">
    “{{ quote.text }}”
    <OfficeNoteWork :work="quote.work" :leaf="quote.leaf" />
  </div>
  <details
    v-for="text in note.texts"
    :key="text.label"
    class="note-more"
    @toggle="$emit('resize')"
  >
    <summary>{{ text.label }}</summary>
    <div class="note-body" tabindex="0">
      <div class="note-words">
        {{ text.text }}
        <OfficeNoteWork :work="text.work" :leaf="text.leaf" />
      </div>
    </div>
  </details>
  <OfficeNotePassage
    v-for="passage in note.passages"
    :key="passage"
    :passage="passage"
    @resize="$emit('resize')"
  />
  <div v-if="note.further" class="note-credit note-further">
    Further reading:
    <template v-for="({ work, leaf, url }, index) in note.further" :key="work"
      ><template v-if="index">; </template
      ><a
        :href="url || workUrl(work, leaf)"
        target="_blank"
        rel="noopener noreferrer"
        >{{ WORKS[work].name }}</a
      ></template
    >
  </div>
  <div v-if="units.length" class="note-credit">
    Some references found through Lex Orandi
    <template v-for="{ book, url } in units" :key="url"
      >(<a :href="url" target="_blank" rel="noopener noreferrer"
        >{{ book }} text</a
      >)
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import OfficeNotePassage from '@/components/OfficeNotePassage.vue';
import OfficeNoteSource from '@/components/OfficeNoteSource.vue';
import OfficeNoteWork from '@/components/OfficeNoteWork.vue';
import { WORKS, workUrl } from '@/data/commentaryWorks';
import { unitUrl } from '@/helpers/commentaryNotes';

const props = defineProps({
  // From src/data/commentaryNotes.js
  note: { type: Object, required: true },
  // When the title and the source stand elsewhere
  headless: { type: Boolean, default: false },
});
defineEmits(['resize']);

// The prayer's pages on Lex Orandi, named as "US1928.collect-advent-1"
const units = computed(() =>
  (props.note.units || []).map((unit) => ({
    book: unit.split('.')[0].replace('US', ''),
    url: unitUrl(unit),
  }))
);
</script>

<style scoped>
/* Divs, since the book styles set every paragraph at the reading size. */
.note-title {
  color: var(--ink);
  font-size: var(--text-md);
  font-variant-caps: all-small-caps;
  letter-spacing: var(--tracking-caps);
}

.note-quote {
  margin-top: var(--space-1);
}

.note-credit {
  font-size: var(--text-xs);
}

.note-credit a {
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

.note-words {
  white-space: pre-line;
}
</style>

<style src="./officeNoteMore.css" scoped></style>
