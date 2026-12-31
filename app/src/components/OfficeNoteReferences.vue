<!--
  Scripture references, each list followed by the works that have it, in
  parentheses: "Rom 13:12 (SPCK, 1839; Shepherd, p. 91); cf. Is 9:2 (SPCK, 1839)".
  After "cf." come all the passages that the text does not quote.
-->
<template>
  <span class="note-references"
    ><template v-for="({ verses, credits }, index) in references" :key="index"
      >{{ index ? '; ' : ''
      }}<template v-if="index === firstCompared"
        ><abbr title="compare">cf.</abbr>{{ ' ' }}</template
      ><OfficeNoteVerses :references="verses" />{{ ' '
      }}<span class="note-credits"
        >(<template
          v-for="({ work, place, leaf, url }, position) in credits"
          :key="position"
          >{{ position ? '; ' : ''
          }}<a
            :href="url || workUrl(work, leaf)"
            target="_blank"
            rel="noopener noreferrer"
            :class="{ 'note-credits__short': WORKS[work].short }"
            :title="WORKS[work].name"
            >{{ WORKS[work].short || WORKS[work].name }}</a
          >{{ place ? `, ${place}` : '' }}</template
        >)</span
      ></template
    ></span
  >
</template>

<script setup>
import { computed } from 'vue';

import OfficeNoteVerses from '@/components/OfficeNoteVerses.vue';
import { WORKS, workUrl } from '@/data/commentaryWorks';

const props = defineProps({
  // From referencesOf in helpers/commentaryNotes.js
  references: { type: Array, required: true },
});

const firstCompared = computed(() =>
  props.references.findIndex(({ quoted }) => !quoted)
);
</script>

<style scoped>
abbr {
  font-style: italic;
  text-decoration: none;
}

.note-credits {
  font-size: var(--text-xs);
  font-style: normal;
}

.note-credits a {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

/* A short name stays in one piece at the end of a list. */
.note-credits .note-credits__short {
  white-space: nowrap;
}
</style>
