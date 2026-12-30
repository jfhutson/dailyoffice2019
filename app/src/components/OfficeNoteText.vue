<template>
  <div v-if="!untitled" class="note-title">{{ note.title }}</div>
  <div v-for="quote in note.quotes" :key="quote.text" class="note-quote">
    “{{ quote.text }}”
    <OfficeNoteWork :work="quote.work" />
  </div>
  <template v-for="text in note.texts" :key="text.label">
    <details class="note-more" @toggle="$emit('resize')">
      <summary>{{ text.label }}</summary>
      <div class="note-body" tabindex="0">
        <div class="note-words">
          {{ words(text) }}
          <OfficeNoteWork :work="text.work" :leaf="text.leaf" />
        </div>
        <!-- What the book says of the signs in its text -->
        <div v-if="text.key" class="note-key">{{ text.key.join('\n') }}</div>
      </div>
    </details>
    <details
      v-if="references(text).length && !hasPhrases(text)"
      class="note-more"
      open
      @toggle="$emit('resize')"
    >
      <summary>Scripture references</summary>
      <div class="note-body" tabindex="0">
        <div v-for="[phrase, verses] in references(text)" :key="phrase">
          <template v-if="text.parts.length > 1">
            <i>{{ phrase }}</i
            >{{ ' ' }}</template
          ><OfficeNoteVerses :references="verses" />
        </div>
        <OfficeNoteWork work="references" />
      </div>
    </details>
  </template>
  <OfficeNotePassage
    v-for="passage in note.passages"
    :key="passage"
    :passage="passage"
    @resize="$emit('resize')"
  />
</template>

<script setup>
import OfficeNotePassage from '@/components/OfficeNotePassage.vue';
import OfficeNoteVerses from '@/components/OfficeNoteVerses.vue';
import OfficeNoteWork from '@/components/OfficeNoteWork.vue';
import { hasPhrases } from '@/helpers/commentaryNotes';

defineProps({
  // From src/data/commentaryNotes.js
  note: { type: Object, required: true },
  // When the title stands elsewhere
  untitled: { type: Boolean, default: false },
});
defineEmits(['resize']);

const words = ({ parts, lines }) =>
  parts.map(([phrase]) => phrase).join(lines ? '\n' : ' ');
const references = ({ parts }) => parts.filter(([, verses]) => verses);
</script>

<style scoped>
/* Divs, since the book styles set every paragraph at the reading size. */
.note-title {
  color: var(--ink);
  font-size: var(--text-md);
  font-variant-caps: all-small-caps;
  letter-spacing: var(--tracking-caps);
}

.note-quote + .note-quote {
  margin-top: var(--space-2);
}

.note-words {
  white-space: pre-line;
}

.note-key {
  font-size: var(--text-xs);
  white-space: pre-line;
}

.note-body > div + div {
  margin-top: var(--space-1);
}
</style>

<style src="./officeNoteMore.css" scoped></style>
