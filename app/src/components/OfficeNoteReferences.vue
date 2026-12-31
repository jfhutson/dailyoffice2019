<!--
  Scripture references, each list followed by the works that have it, in
  parentheses: "Ps 51:15; cf. Rom 13:12 (SPCK, 1839; Shepherd, p. 91)".
-->
<template>
  <span class="note-references"
    ><template v-for="({ verses, credits }, index) in references" :key="index"
      >{{ index ? '; ' : '' }}<OfficeNoteVerses :references="verses" />{{ ' '
      }}<span v-if="credits" class="note-credits"
        >(<template
          v-for="({ work, place, leaf, unit }, position) in credits"
          :key="position"
          >{{ position ? '; ' : ''
          }}<a
            :href="unit ? unitUrl(unit) : workUrl(work, leaf)"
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
import OfficeNoteVerses from '@/components/OfficeNoteVerses.vue';
import { WORKS, workUrl } from '@/data/commentaryWorks';
import { unitUrl } from '@/helpers/commentaryNotes';

defineProps({
  // Lists of { verses, credits }, from src/data/commentaryNotes.js
  references: { type: Array, required: true },
});
</script>

<style scoped>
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
