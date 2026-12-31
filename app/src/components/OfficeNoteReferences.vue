<!--
  Scripture references: "Rom 13:12; cf. Is 9:2". After "cf." come all the
  passages that the text does not quote. A tooltip on each names the works that
  have it. Where nothing can hover, a button shows them in the list instead:
  "Rom 13:12 (SPCK, 1839; Shepherd, p. 91); cf. Is 9:2 (SPCK, 1839)".
-->
<template>
  <span class="note-references"
    ><template v-for="(item, index) in items" :key="index"
      >{{ index ? '; ' : ''
      }}<template v-if="index === firstCompared"
        ><abbr title="compare">cf.</abbr>{{ ' ' }}</template
      ><OfficeNoteVerse
        :text="item.text"
        :citation="item.citation"
        :credits="item.credits"
      /><template v-if="sourcesShown && item.last && item.credits.length"
        >{{ ' ' }}(<OfficeNoteCredits :credits="item.credits" />)</template
      ></template
    ><button
      v-if="items.some(({ credits }) => credits.length)"
      type="button"
      class="note-references__sources"
      :aria-label="sourcesShown ? 'Hide the sources' : 'Show the sources'"
      :aria-expanded="sourcesShown ? 'true' : 'false'"
      @click="toggleSources"
    >
      <UiIcon name="info" /></button
  ></span>
</template>

<script setup>
import { computed, nextTick, ref } from 'vue';
import OfficeNoteCredits from '@/components/OfficeNoteCredits.vue';
import OfficeNoteVerse from '@/components/OfficeNoteVerse.vue';
import { listOf } from '@/helpers/commentaryNotes';

const props = defineProps({
  // From groupsOf in helpers/commentaryNotes.js
  references: { type: Array, required: true },
});
const emit = defineEmits(['resize']);

const items = computed(() => listOf(props.references));
const firstCompared = computed(() =>
  items.value.findIndex(({ quoted }) => !quoted)
);

const sourcesShown = ref(false);
async function toggleSources() {
  sourcesShown.value = !sourcesShown.value;
  await nextTick();
  emit('resize');
}
</script>

<style scoped>
abbr {
  font-style: italic;
  text-decoration: none;
}

/* Only where the tooltips cannot open */
.note-references__sources {
  display: none;
  position: relative;
  margin-left: 0.5em;
  color: var(--ink-soft);
  font-size: 1em;
  line-height: 1;
  vertical-align: -0.1em;
}

/* A larger target around the small icon */
.note-references__sources::before {
  content: '';
  position: absolute;
  inset: -0.6rem -0.5rem;
}

.note-references__sources:focus-visible {
  outline: none;
  border-radius: var(--radius-sm);
  box-shadow: var(--focus-ring);
}

@media (hover: none) {
  .note-references__sources {
    display: inline-block;
  }
}

/* Room for a finger between the lines */
@media (pointer: coarse) {
  .note-references {
    line-height: 2.2;
  }
}
</style>
