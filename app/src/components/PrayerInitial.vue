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
      'prayer-initial--tall': initial.size > 1.4,
      'prayer-initial--engraved': engraved,
    }"
    :href="initial.link"
    :title="initial.about"
    target="_blank"
    rel="noopener"
    ><img
      class="prayer-initial__picture"
      :style="{ '--size': initial.size }"
      :src="picture"
      :width="initial.width"
      :height="initial.height"
      :alt="initial.about"
      @error="failed = true"
  /></a>
  <span
    v-if="!failed && drop"
    class="prayer-initial-drop"
    :style="{ '--size': initial.size, '--top': drop }"
  ></span>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { displayState } from '@/helpers/displayPreferences';
import { textInitial } from '@/helpers/initialPictures';

const props = defineProps({
  // The text's first line, with the picture's name as `initial`
  line: { type: Object, required: true },
});

const engraved = computed(() => displayState.initialStyle === 'black');

const failed = ref(false);
watch([() => props.line.initial, engraved], () => {
  failed.value = false;
});

const initial = computed(() => textInitial(props.line.initial, engraved.value));
const picture = computed(
  () => `${import.meta.env.BASE_URL}${initial.value.file}`
);
// How far down the picture the letter starts, as a part of its height
const drop = computed(() => initial.value.top);
</script>
