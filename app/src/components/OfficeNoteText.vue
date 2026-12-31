<template>
  <template v-if="!headless">
    <div class="note-title">{{ note.title }}</div>
    <OfficeNoteSource :note="note" />
  </template>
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
        <div v-for="[phrase, , part] in references(text)" :key="phrase">
          <template v-if="text.parts.length > 1">
            <i>{{ phrase }}</i
            >{{ ' ' }}</template
          ><OfficeNoteReferences :references="referencesOf(note, text, part)" />
        </div>
      </div>
    </details>
    <div v-else-if="references(text).length" class="note-credit">
      Scripture references beside the text
      <OfficeNoteWork :work="referencesFrom(text)" />
    </div>
  </template>
  <details
    v-if="others.length"
    class="note-more"
    open
    @toggle="$emit('resize')"
  >
    <summary>Scripture references</summary>
    <div class="note-body" tabindex="0">
      <div
        v-for="({ words: phrase, references: list }, index) in others"
        :key="index"
      >
        <template v-if="phrase">
          <i>{{ phrase }}</i
          >{{ ' ' }}</template
        ><OfficeNoteReferences :references="list" />
      </div>
    </div>
  </details>
  <div v-if="units.length" class="note-credit">
    Some references found through Lex Orandi
    <template v-for="{ book, url } in units" :key="url"
      >(<a :href="url" target="_blank" rel="noopener noreferrer"
        >{{ book }} text</a
      >)
    </template>
  </div>
  <OfficeNotePassage
    v-for="passage in note.passages"
    :key="passage"
    :passage="passage"
    @resize="$emit('resize')"
  />
</template>

<script setup>
import { computed } from 'vue';
import OfficeNotePassage from '@/components/OfficeNotePassage.vue';
import OfficeNoteSource from '@/components/OfficeNoteSource.vue';
import OfficeNoteReferences from '@/components/OfficeNoteReferences.vue';
import OfficeNoteWork from '@/components/OfficeNoteWork.vue';
import {
  hasPhrases,
  otherReferencesOf,
  referencesFrom,
  referencesOf,
  unitUrl,
} from '@/helpers/commentaryNotes';

const props = defineProps({
  // From src/data/commentaryNotes.js
  note: { type: Object, required: true },
  // When the title and the source stand elsewhere
  headless: { type: Boolean, default: false },
});
defineEmits(['resize']);

const words = ({ parts, lines }) =>
  parts.map(([phrase]) => phrase).join(lines ? '\n' : ' ');
// Those parts of a text that have references: [words, verses, part]
const references = ({ parts }) =>
  parts
    .map(([phrase, verses], part) => [phrase, verses, part])
    .filter(([, verses]) => verses);
const others = computed(() => otherReferencesOf(props.note));
// The prayer's pages on Lex Orandi, named as "US1928.collect-advent-1"
const units = computed(() =>
  [...new Set(props.note.more?.map(({ unit }) => unit))]
    .filter(Boolean)
    .map((unit) => ({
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

.note-quote + .note-quote {
  margin-top: var(--space-2);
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

.note-body > div + div {
  margin-top: var(--space-1);
}
</style>

<style src="./officeNoteMore.css" scoped></style>
