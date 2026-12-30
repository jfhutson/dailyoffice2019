<!-- The source of a quotation, in parentheses, with a link to it. -->
<template>
  <span class="note-work"
    >(<a :href="url" target="_blank" rel="noopener noreferrer">{{
      WORKS[work].name
    }}</a
    >)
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
