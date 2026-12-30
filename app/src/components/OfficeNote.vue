<!--
  A commentary note on the text that follows it: in the margin on wide screens
  (helpers/noteMargin.js), otherwise behind a small button above the text.
-->
<template>
  <div
    ref="anchor"
    class="office-note"
    :class="{ 'office-note--margin': place.width }"
  >
    <aside
      v-if="place.width"
      class="office-note__body"
      :aria-label="`Note: ${note.title}`"
      :style="{
        left: `calc(100% + ${gap}px)`,
        top: `${place.offset}px`,
        width: `${place.width}px`,
      }"
    >
      <!-- Folded where the notes on its phrases need the room -->
      <details v-if="folded" @toggle="toggle">
        <summary class="office-note__title">{{ note.title }}</summary>
        <OfficeNoteText :note="note" untitled @resize="arrange" />
      </details>
      <OfficeNoteText v-else :note="note" @resize="arrange" />
      <OfficeNoteSource v-if="folded && !unfolded" :note="note" />
    </aside>
    <template v-else>
      <button
        type="button"
        class="office-note__button"
        :aria-expanded="open ? 'true' : 'false'"
        :aria-controls="open ? id : null"
        :aria-label="`Note: ${note.title}`"
        @click="open = !open"
      >
        Note
      </button>
      <aside
        v-if="open"
        :id="id"
        class="office-note__body"
        :aria-label="`Note: ${note.title}`"
      >
        <OfficeNoteText :note="note" />
      </aside>
    </template>
  </div>
</template>

<script setup>
import { computed, nextTick, ref, useId } from 'vue';
import OfficeNoteSource from '@/components/OfficeNoteSource.vue';
import OfficeNoteText from '@/components/OfficeNoteText.vue';
import { hasPhrases } from '@/helpers/commentaryNotes';
import { arrange, useNoteMargin } from '@/helpers/noteMargin';

const props = defineProps({
  // From src/data/commentaryNotes.js
  note: { type: Object, required: true },
});

const folded = computed(() => props.note.texts.some(hasPhrases));
const unfolded = ref(false);
// The source stands under the title, whether the rest is folded or not.
const toggle = async ({ target }) => {
  unfolded.value = target.open;
  await nextTick();
  arrange();
};
const id = useId();
const open = ref(false);
const { anchor, place, gap } = useNoteMargin();
</script>

<style scoped>
.office-note {
  text-align: center;
}

.office-note--margin {
  position: relative;
  height: 0;
}

.office-note__body {
  color: var(--ink-soft);
  font-family: var(--font-book);
  font-size: var(--text-sm);
  line-height: var(--leading-ui);
  text-align: left;
  /* Not the hanging indent beside a painted title */
  text-indent: 0;
}

.office-note--margin .office-note__body {
  position: absolute;
  padding-left: var(--space-3);
  border-left: 1px solid var(--rule-strong);
}

.office-note__title {
  color: var(--ink);
  font-size: var(--text-md);
  font-variant-caps: all-small-caps;
  letter-spacing: var(--tracking-caps);
  cursor: pointer;
}

.office-note__title:focus-visible {
  outline: none;
  border-radius: var(--radius-sm);
  box-shadow: var(--focus-ring);
}

/* A long text or list scrolls, so that the notes below stay by their texts. */
.office-note--margin :deep(.note-body) {
  max-height: 16rem;
  overflow-y: auto;
  /* A shade at the foot while there is more, covered at the end of the list */
  background:
    linear-gradient(transparent, var(--paper) 75%) bottom / 100% 2rem no-repeat
      local,
    linear-gradient(transparent, var(--rule-strong)) bottom / 100% 0.75rem
      no-repeat;
}

.office-note:not(.office-note--margin) .office-note__body {
  /* Clear of an initial */
  display: flow-root;
  margin: var(--space-1) 0 var(--space-4);
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  background-color: var(--paper-raised);
}

.office-note__button {
  position: relative;
  padding: 0 0.35rem;
  color: var(--accent);
  font-family: var(--font-book);
  font-size: var(--text-md);
  font-variant-caps: all-small-caps;
  letter-spacing: 0.1em;
  line-height: var(--leading-ui);
  text-decoration: underline dotted 1px;
  text-underline-offset: 0.25em;
}

/* A 44px touch target around the small word */
.office-note__button::before {
  content: '';
  position: absolute;
  inset: -0.65rem -0.5rem;
}

.office-note__button:focus-visible {
  outline: none;
  border-radius: var(--radius-sm);
  box-shadow: var(--focus-ring);
}

@media print {
  .office-note {
    display: none;
  }
}
</style>
