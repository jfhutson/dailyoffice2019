<!--
  A whole passage of commentary, folded under its author and heading. The text
  loads when the reader opens it.
-->
<template>
  <details class="note-more" @toggle="load">
    <summary>
      {{ WORKS[work].author }}, <cite>{{ title }}</cite>
    </summary>
    <div v-if="failed" role="status">
      This passage could not be loaded. Close it and open it again to retry.
    </div>
    <div v-if="text" class="note-body" tabindex="0">
      <!-- From src/data/commentaryPassages.js -->
      <!-- eslint-disable vue/no-v-html -->
      <div
        v-for="(paragraph, index) in text.paragraphs"
        :key="index"
        class="note-paragraph"
      >
        <span v-html="paragraph" />{{ ' ' }}
        <OfficeNoteWork
          v-if="index === text.paragraphs.length - 1"
          :work="work"
          :leaf="leaf"
        />
      </div>
      <div v-if="text.notes" class="note-footnotes">
        <div v-for="[number, words] in text.notes" :key="number">
          <sup>{{ number }}</sup> <span v-html="words" />
        </div>
      </div>
      <!-- eslint-enable vue/no-v-html -->
    </div>
  </details>
</template>

<script setup>
import { nextTick, ref, shallowRef } from 'vue';
import OfficeNoteWork from '@/components/OfficeNoteWork.vue';
import { PASSAGES, WORKS } from '@/data/commentaryWorks';

const props = defineProps({
  // A key of PASSAGES
  passage: { type: String, required: true },
});
const emit = defineEmits(['resize']);

const { work, title, leaf } = PASSAGES[props.passage];
const text = shallowRef(null);
const failed = ref(false);

async function load({ target }) {
  if (target.open && !text.value) {
    try {
      const passages = await import('@/data/commentaryPassages');
      text.value = passages.default[props.passage];
      failed.value = false;
    } catch {
      failed.value = true;
    }
    await nextTick();
  }
  emit('resize');
}
</script>

<style src="./officeNoteMore.css" scoped></style>

<style scoped>
.note-paragraph + .note-paragraph {
  margin-top: var(--space-2);
}

.note-paragraph :deep(b) {
  color: var(--ink);
  font-weight: inherit;
  font-variant-caps: all-small-caps;
  letter-spacing: var(--tracking-caps);
}

.note-paragraph :deep(sup),
.note-footnotes sup {
  font-size: 0.75em;
  line-height: 0;
}

.note-footnotes {
  margin-top: var(--space-2);
  padding-top: var(--space-2);
  border-top: 1px solid var(--rule);
  font-size: var(--text-xs);
}
</style>
