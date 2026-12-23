<template>
  <SignedText :text="words" /><template v-if="asterisk"
    >&nbsp;<span class="verse-asterisk">*</span></template
  ><SignedText v-if="rest" :text="rest" />
</template>

<script setup>
/*
  The words of an office line. The asterisk that marks the pause in a psalm
  verse is not said, so it has a class of its own, for red rubrics (see
  book.css). It stays on the line of the word before it.
  SignedText draws a ✠ in the words.
*/
import { computed } from 'vue';
import SignedText from '@/components/SignedText.vue';

const props = defineProps({ content: { type: String, default: '' } });

const at = computed(() => props.content.indexOf('*'));
const asterisk = computed(() => at.value >= 0);
const words = computed(() =>
  asterisk.value
    ? props.content.slice(0, at.value).replace(/ $/, '')
    : props.content
);
const rest = computed(() =>
  asterisk.value ? props.content.slice(at.value + 1) : ''
);
</script>
