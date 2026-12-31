<!--
  Scripture references, each list followed by the works that have it, in
  parentheses: "Rom 13:12; cf. Is 9:2 (SPCK, 1839; Shepherd, p. 91)". After
  "cf." come the passages that the text does not quote.
-->
<template>
  <span class="note-references"
    ><template
      v-for="({ quoted, compared, credits }, index) in references"
      :key="index"
      >{{ index ? '; ' : ''
      }}<OfficeNoteVerses v-if="quoted" :references="quoted" /><template
        v-if="compared"
        >{{ quoted ? '; ' : '' }}<abbr title="compare">cf.</abbr>{{ ' '
        }}<OfficeNoteVerses :references="compared" /></template
      >{{ ' '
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
import OfficeNoteVerses from '@/components/OfficeNoteVerses.vue';
import { WORKS, workUrl } from '@/data/commentaryWorks';

defineProps({
  // From referencesOf in helpers/commentaryNotes.js
  references: { type: Array, required: true },
});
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
