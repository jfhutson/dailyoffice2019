<template>
  <div v-if="!untitled" class="note-title">{{ note.title }}</div>
  <OfficeNoteSource :note="note" />
  <div v-for="quote in note.quotes" :key="quote.text" class="note-quote">
    “{{ quote.text }}”
    <OfficeNoteWork :work="quote.work" />
  </div>
  <details v-if="note.translation" class="note-more" @toggle="$emit('resize')">
    <summary>The Latin in English</summary>
    <div class="note-body" tabindex="0">
      <div class="note-words">
        {{ note.translation.text }}
        <OfficeNoteWork
          :work="note.translation.work"
          :leaf="note.translation.leaf"
        />
      </div>
    </div>
  </details>
  <template v-for="text in note.texts" :key="text.label">
    <details class="note-more" @toggle="$emit('resize')">
      <summary>{{ text.label }}</summary>
      <div class="note-body" tabindex="0">
        <div class="note-words">
          {{ words(text) }}
          <OfficeNoteWork :work="text.work" :leaf="text.leaf" />
        </div>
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
        <OfficeNoteWork :work="referencesFrom(text)" />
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
import OfficeNoteSource from '@/components/OfficeNoteSource.vue';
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
// The 1839 book has them for the texts of 1662; others have their own
const referencesFrom = ({ label, work, references: from }) =>
  from || (label === '1662 text' ? 'references' : work);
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

.note-body > div + div {
  margin-top: var(--space-1);
}
</style>

<style src="./officeNoteMore.css" scoped></style>
