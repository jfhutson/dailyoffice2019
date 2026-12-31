<!--
  A commentary note's Scripture references, each linked to the passage in the
  translation of the reader's settings. The allusions stand after "cf."
-->
<template>
  <span class="note-verses"
    ><template
      v-for="({ text, citation, allusion }, index) in verses"
      :key="index"
      >{{ index ? '; ' : ''
      }}<abbr
        v-if="allusion && !verses[index - 1]?.allusion"
        class="note-verses__cf"
        title="Compare: an allusion, not a quotation"
        >cf.</abbr
      >{{ allusion && !verses[index - 1]?.allusion ? ' ' : ''
      }}<a
        v-if="citation"
        :href="passageUrl(citation, translation)"
        :title="citation"
        :aria-label="citation"
        target="_blank"
        rel="noopener noreferrer"
        >{{ text }}</a
      ><template v-else>{{ text }}</template></template
    ></span
  >
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';
import { passageUrl, splitReferences } from '@/helpers/scriptureLinks';

const props = defineProps({
  // Such as "2 Cor 1:3; 6:17-18; cf. Ps 32"
  references: { type: String, required: true },
});

const store = useStore();
const translation = computed(
  () => store.state.settings?.bible_translation || 'esv'
);
const verses = computed(() => splitReferences(props.references));
</script>

<style scoped>
.note-verses__cf {
  font-style: italic;
  text-decoration: none;
}

.note-verses a {
  text-decoration: underline;
  text-decoration-color: var(--rule-strong);
  text-decoration-thickness: 1px;
  text-underline-offset: 0.2em;
}

.note-verses a:hover {
  text-decoration-color: currentcolor;
}

.note-verses a:focus-visible {
  outline: none;
  border-radius: var(--radius-sm);
  box-shadow: var(--focus-ring);
}

/* Room for a finger between the lines */
@media (pointer: coarse) {
  .note-verses {
    line-height: 2.2;
  }
}
</style>
