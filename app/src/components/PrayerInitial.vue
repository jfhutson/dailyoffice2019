<!--
  The letter that opens a prayer in the Book of Common Prayer that Owen Jones
  decorated (London: John Murray, 1845), beside the same prayer here (see
  helpers/prayerInitials.js), with a link to its page. It stands right before
  the prayer's paragraph, whose own first letter is then not drawn (book.css).
  The paragraph keeps that letter, for screen readers and the audio, and shows
  it when the picture can't be loaded.
-->
<template>
  <!-- The sign of the cross before the prayer's first word -->
  <span
    v-if="opensWithCross(line)"
    class="sign-of-the-cross prayer-initial-cross"
    role="img"
    aria-label="sign of the cross"
    >{{ CROSS }}</span
  >
  <a
    v-if="!failed"
    class="prayer-initial"
    :class="{
      'prayer-initial--lines': line.indented,
      'prayer-initial--tall': initial.size,
    }"
    :href="`${SCAN}/page/n${initial.leaf}/mode/1up`"
    :title="about"
    target="_blank"
    rel="noopener"
    ><img
      class="prayer-initial__picture"
      :style="{ '--size': size }"
      :src="source"
      :width="initial.width"
      :height="initial.height"
      :alt="about"
      @error="failed = true"
  /></a>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import initials from '@/data/prayerInitials.json';
import { CROSS, opensWithCross } from '@/helpers/signOfTheCross';

const SCAN = 'https://archive.org/details/bookofcommonpray00chur_1';
// The height of a square letter's picture. The others keep the size that they
// have beside it in the book, but for the Creed's I: its size is what makes it
// reach, as there, to "the living and the dead".
const SQUARE = 320;

const props = defineProps({
  // The prayer's first line, with the picture's name as `initial`
  line: { type: Object, required: true },
});

const failed = ref(false);
watch(
  () => props.line.initial,
  () => {
    failed.value = false;
  }
);

const initial = computed(() => initials[props.line.initial]);
// The tooltip, and what screen readers call the link
const about = computed(() => {
  const { letter, opens, page } = initial.value;
  return `Initial ${letter} of ${opens}. Owen Jones’s Prayer Book, 1845, p. ${page}`;
});
const size = computed(
  () => initial.value.size || initial.value.height / SQUARE
);
const source = computed(
  () => `${import.meta.env.BASE_URL}prayer-initials/${props.line.initial}.webp`
);
</script>
