<template>
  <div class="officeHTML" @error.capture="onError" v-html="content" />
</template>

<script setup>
import { computed } from 'vue';
import { useReadingInitial } from '@/helpers/readingInitial';

const props = defineProps({
  // A lesson that opens with a painted scene has its name as `initial`
  line: { type: Object, required: true },
});

// Readings arrive as HTML lines; open each with a drop cap when chosen.
const { mark, onError } = useReadingInitial();
const content = computed(() => mark(props.line.content, props.line.initial));
</script>
