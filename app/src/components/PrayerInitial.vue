<!--
  A letter from an old book, with a scene that suits the text beside it, and
  with a link to its page. In color, it opens a prayer and is painted, like
  the letters of the psalms (helpers/prayerInitials.js); in black and white,
  it opens a psalm, canticle or prayer, as it does in the Illustrated Book of
  Common Prayer (New York: H. W. Hewet, 1843; helpers/engravedInitials.js).
  It stands right before the text's paragraph, whose own first letter is then
  not drawn (book.css). The paragraph keeps that letter, for screen readers
  and the audio, and shows it when the picture can't be loaded.
  In some engravings the scene rises above the letter. The text then starts
  lower, so that its first line is level with the top of the letter.
-->
<template>
  <a
    v-if="!failed"
    class="prayer-initial"
    :class="{
      'prayer-initial--lines': line.indented,
      'prayer-initial--hanging': line.indented === 'hangingIndent',
      'prayer-initial--tall': size > 1.4,
      'prayer-initial--engraved': engraved,
    }"
    :href="place.link"
    :title="about"
    target="_blank"
    rel="noopener"
    ><img
      class="prayer-initial__picture"
      :style="{ '--size': size }"
      :src="picture"
      :width="initial.width"
      :height="initial.height"
      :alt="about"
      @error="failed = true"
  /></a>
  <span
    v-if="!failed && drop"
    class="prayer-initial-drop"
    :style="{ '--size': size, '--top': drop }"
  ></span>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import engravedInitials from '@/data/engravedInitials.json';
import prayerInitials from '@/data/prayerInitials.json';
import { displayState } from '@/helpers/displayPreferences';

// The books of the engravings, by their scans at the Internet Archive
const BOOKS = {
  illustratedbooko00prot: 'Illustrated Book of Common Prayer, 1843',
  // For the Magnificat, which the book of 1843 doesn't have
  prayerbookofedwa00chur: 'Prayer Book of King Edward VII, 1903',
};
// The height of a square letter's picture; the others are larger or smaller.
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
// The page that the letter comes from. The painted ones are from several
// manuscripts, and say so themselves.
const place = computed(() => {
  if (!engraved.value) return initial.value;
  const { book = 'illustratedbooko00prot', page, leaf } = initial.value;
  return {
    source: `${BOOKS[book]}, p. ${page}`,
    link: `https://archive.org/details/${book}/page/n${leaf}/mode/1up`,
  };
});
// The tooltip, and what screen readers call the link: what the letter opens
// in its book, which for a painted one is another text, and what it shows.
const about = computed(() => {
  const { letter, opens, scene } = initial.value;
  const name = opens ? `Initial ${letter} of ${opens}` : `Initial ${letter}`;
  return `${name}: ${scene}. ${place.value.source}`;
});
const size = computed(() => initial.value.height / SQUARE);
// How far down the picture the letter starts, as a part of its height
const drop = computed(() => (engraved.value && initial.value.top) || 0);
const picture = computed(() => {
  const folder = engraved.value ? 'engraved-initials' : 'painted/prayers';
  return `${import.meta.env.BASE_URL}${folder}/${props.line.initial}.webp`;
});
</script>
