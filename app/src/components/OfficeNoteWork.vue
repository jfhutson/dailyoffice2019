<!-- The source of a quotation, in parentheses, with a link to it. -->
<template>
  <span class="note-work"
    >(<a
      :href="url"
      target="_blank"
      rel="noopener noreferrer"
      :title="short ? WORKS[work].name : null"
      >{{ (short && WORKS[work].short) || WORKS[work].name }}</a
    >{{ place ? `, ${place}` : '' }})
  </span>
</template>

<script setup>
import { computed } from 'vue';
import { WORKS } from '@/data/commentaryWorks';

const props = defineProps({
  // A key of WORKS
  work: { type: String, required: true },
  // The page of its scan, as the Internet Archive counts them
  leaf: { type: Number, default: null },
  // Where in the work, such as "p. 124"
  place: { type: String, default: null },
  // Its short name, where there is little room
  short: { type: Boolean, default: false },
});
const url = computed(
  () => WORKS[props.work].url + (props.leaf ? `/page/n${props.leaf}` : '')
);
</script>

<style scoped>
.note-work {
  font-size: var(--text-xs);
  font-style: normal;
}

.note-work a {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 0.15em;
}
</style>
