<!--
  A letter from an old book, with a scene that suits the text beside it, and
  with a link to its page. In color, it opens a prayer and is painted, like
  the letters of the psalms (helpers/prayerInitials.js); in the engraved style,
  it opens a psalm, canticle or prayer, as it does in the Illustrated Book of
  Common Prayer (New York: H. W. Hewet, 1843; helpers/engravedInitials.js).
  It stands right before the text's paragraph, whose own first letter is then
  not drawn (book.css). The paragraph keeps that letter, for screen readers
  and the audio, and shows it when the picture can't be loaded.
  In some engravings the scene rises above the letter, and so does the stem of a
  painted K. The text then starts lower, so that its first line is level with the
  top of the letter. A painted letter's stem rises beside a heading and rubric, if
  there are any, and the text starts only as much lower as is left (book.css).
-->
<template>
  <!-- The sign of the cross before the prayer's first word -->
  <span
    v-if="opensWithCross(line)"
    class="sign-of-the-cross prayer-initial-cross"
    :style="drop ? { '--size': initial.size, '--top': drop } : null"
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
      'prayer-initial--tall': initial.size > 1.4,
      'prayer-initial--long': initial.size > 2.7,
      'prayer-initial--low': !engraved && drop * initial.size > 0.25,
      'prayer-initial--engraved': engraved,
    }"
    :style="{ ...measures, shapeOutside: shape, '--edge': edge }"
    :href="initial.link"
    :title="initial.about"
    target="_blank"
    rel="noopener"
    ><img
      class="prayer-initial__picture"
      :src="picture"
      :width="initial.width"
      :height="initial.height"
      :alt="initial.about"
      @error="failed = true"
  /></a>
  <span
    v-if="!failed && drop"
    class="prayer-initial-drop"
    :style="measures"
  ></span>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { displayState } from '@/helpers/displayPreferences';
import { CROSS, opensWithCross } from '@/helpers/signOfTheCross';
import { initialFolder, textInitial } from '@/helpers/initialPictures';
import { initialEdge, initialShape } from '@/helpers/initialShapes';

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
// The text comes in under a letter with a tail. The engravings are square.
const folder = computed(() => initialFolder(props.line.initial));
const shape = computed(() =>
  engraved.value ? null : initialShape(folder.value, props.line.initial)
);
// What stands before the letter, such as its tail, hangs in the margin.
const edge = computed(() =>
  engraved.value
    ? 0
    : initialEdge(folder.value, props.line.initial, initial.value)
);
const picture = computed(
  () => `${import.meta.env.BASE_URL}${initial.value.file}`
);
// How far down the picture the letter starts, as a part of its height
const drop = computed(() => initial.value.top);
const measures = computed(() => ({
  '--size': initial.value.size,
  '--aspect': initial.value.width / initial.value.height,
  '--top': drop.value,
}));
</script>
