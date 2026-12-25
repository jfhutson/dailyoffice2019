<!--
  A letter from an old Book of Common Prayer, beside the text that it opens
  there, with a link to its page. In color, it opens a prayer in the book that
  Owen Jones decorated (London: John Murray, 1845; helpers/prayerInitials.js);
  in black and white, a psalm, canticle or prayer in the Illustrated Book of
  Common Prayer (New York: H. W. Hewet, 1843; helpers/engravedInitials.js).
  It stands right before the text's paragraph, whose own first letter is then
  not drawn (book.css). The paragraph keeps that letter, for screen readers
  and the audio, and shows it when the picture can't be loaded.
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
      'prayer-initial--hanging': line.indented === 'hangingIndent',
      'prayer-initial--tall': size > 1.4,
      'prayer-initial--engraved': engraved,
    }"
    :href="`https://archive.org/details/${book}/page/n${initial.leaf}/mode/1up`"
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
import engravedInitials from '@/data/engravedInitials.json';
import prayerInitials from '@/data/prayerInitials.json';
import { displayState } from '@/helpers/displayPreferences';
import { CROSS, opensWithCross } from '@/helpers/signOfTheCross';

// The books, by their scans at the Internet Archive
const BOOKS = {
  bookofcommonpray00chur_1: 'Owen Jones’s Prayer Book, 1845',
  illustratedbooko00prot: 'Illustrated Book of Common Prayer, 1843',
  // For the Magnificat, which the book of 1843 doesn't have
  prayerbookofedwa00chur: 'Prayer Book of King Edward VII, 1903',
};
// The height of a square letter's picture. The others keep the size that they
// have beside it in the book, but for Owen Jones's I of the Creed: its size is
// what makes it reach, as there, to "the living and the dead".
const SQUARE = 320;

const props = defineProps({
  // The text's first line, with the picture's name as `initial`
  line: { type: Object, required: true },
});

const engraved = computed(() => displayState.initialStyle === 'black');

const failed = ref(false);
watch([() => props.line.initial, engraved], () => {
  failed.value = false;
});

const initial = computed(
  () => (engraved.value ? engravedInitials : prayerInitials)[props.line.initial]
);
const book = computed(
  () =>
    initial.value.book ||
    (engraved.value ? 'illustratedbooko00prot' : 'bookofcommonpray00chur_1')
);
// The tooltip, and what screen readers call the link
const about = computed(() => {
  const { letter, opens, scene, page } = initial.value;
  const shows = scene ? `: ${scene}` : '';
  return `Initial ${letter} of ${opens}${shows}. ${BOOKS[book.value]}, p. ${page}`;
});
const size = computed(
  () => initial.value.size || initial.value.height / SQUARE
);
const source = computed(() => {
  const folder = engraved.value ? 'engraved-initials' : 'prayer-initials';
  return `${import.meta.env.BASE_URL}${folder}/${props.line.initial}.webp`;
});
</script>
