<!--
  A psalm's or canticle's Latin title, opened by a painted initial: a letter
  from the Lewis Psalter (Paris, about 1220-1245) or another manuscript, with
  a small scene inside it, that links to its page. A title without such a
  picture has a letter among flowers. The letters belong to the Latin words, so
  they stand here and not at the English text. In the other styles of initials,
  when the picture can't be loaded, or with the Initials setting off, the title
  stands alone (see helpers/paintedInitials.js).
-->
<template>
  <div
    v-if="initial"
    class="painted-title"
    :class="{
      'painted-title--followed': followed,
      'painted-title--low': top * size > 0.35 && top * size <= 0.75,
      'painted-title--lowest': top * size > 0.75,
    }"
    :style="{
      '--size': size,
      '--aspect': initial.width / initial.height,
      '--top': top,
    }"
  >
    <a
      class="painted-title__link"
      :style="{ shapeOutside: shape, '--edge': edge }"
      :href="place.link"
      :title="about"
      target="_blank"
      rel="noopener"
      ><img
        class="painted-title__initial"
        :src="address"
        :width="initial.width"
        :height="initial.height"
        :alt="about"
        @error="failed = true"
    /></a>
    <div class="painted-title__words">
      <component :is="tag" class="painted-title__latin" :class="titleClass">
        <span lang="la" class="visually-hidden">{{ title }}</span>
        <!-- Drawn by CSS, so that the title's text is here only once: the
             office's contents and the book view read it from the page. -->
        <span aria-hidden="true" :data-rest="title.slice(1)"></span>
        <!-- What follows the title on its line: the argumentum. A heading
             has it after, so that it isn't part of the heading. -->
        <slot v-if="tag === 'p'" />
      </component>
      <slot v-if="tag !== 'p'" />
    </div>
  </div>
  <p v-else-if="tag === 'p'" :class="titleClass">{{ title }} <slot /></p>
  <div v-else-if="followed" class="psalm-incipit">
    <component :is="tag" :class="titleClass">{{ title }}</component>
    <slot />
  </div>
  <component :is="tag" v-else :class="titleClass">{{ title }}</component>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { displayState } from '@/helpers/displayPreferences';
import { initialEdge, initialShape, initialTop } from '@/helpers/initialShapes';
import {
  initialPlace,
  initialSize,
  paintedInitial,
} from '@/helpers/paintedInitials';

const props = defineProps({
  // The picture's name in psalmInitials.json: "130", "te-deum"
  picture: { type: String, default: null },
  title: { type: String, required: true },
  // The title's own element and class
  tag: { type: String, default: 'p' },
  titleClass: { type: String, default: null },
  // Whether the slot has something to say after the title: with that much
  // text the words run round the initial.
  followed: { type: Boolean, default: false },
});

const failed = ref(false);
watch(
  () => props.picture,
  () => {
    failed.value = false;
  }
);

const initial = computed(() =>
  displayState.dropCaps && !failed.value
    ? paintedInitial(props.picture, props.title)
    : null
);
const place = computed(() => initialPlace(initial.value));
// The tooltip, and what screen readers call the link: the library's name for
// the letter (the scribe's J is an I), what it shows, and where it is.
const about = computed(() => {
  const { letter, scene, about: own } = initial.value;
  if (own) return `${own}. ${place.value.source}`;
  const name = `Historiated initial ${letter === 'J' ? 'I' : letter}`;
  return `${name}: ${scene}. ${place.value.source}`;
});
const size = computed(() => initialSize(initial.value));
// Where the text stands beside the picture, it comes in under a letter with a
// tail. (A letter among flowers has its own file, and is square.)
const shape = computed(() =>
  initial.value.file ? null : initialShape('psalms', props.picture)
);
// The title is level with a letter that has a stem above it.
const top = computed(() =>
  initial.value.file ? 0 : initialTop(props.picture)
);
// And there, what stands before the letter hangs in the margin.
const edge = computed(() =>
  initial.value.file ? 0 : initialEdge('psalms', props.picture, initial.value)
);
const address = computed(
  () =>
    import.meta.env.BASE_URL +
    (initial.value.file || `painted/psalms/${props.picture}.webp`)
);
</script>

<style scoped>
.painted-title {
  /* In the book view it has to fit on the page (--most, BookReader.vue), and
     on a phone it leaves the words about half of the screen. */
  --initial-height: min(
    var(--size) * clamp(6rem, 30vw, 9.25rem),
    var(--most, 100rem),
    52vw / var(--aspect)
  );
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
  margin-top: var(--space-3);
  text-align: start;
}

.painted-title__link {
  flex: none;
  border-radius: var(--radius-sm);
}

.painted-title__link:focus-visible {
  outline: none;
  box-shadow: var(--focus-ring);
}

.painted-title__initial {
  display: block;
  width: auto;
  height: var(--initial-height);
  border-radius: var(--radius-sm);
}

.painted-title__words {
  min-width: 0;
  max-width: 18rem;
}

.painted-title__latin {
  margin: 0;
  font-size: var(--text-lg);
}

[data-rest]::before {
  content: attr(data-rest);
}

/* With an argumentum: the title alone stands beside its initial, and the
   argumentum has the line under them, centered too. */
.painted-title--followed {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto fit-content(18rem) minmax(0, 1fr);
  gap: var(--space-2) 0;
}

.painted-title--followed .painted-title__link {
  grid-column: 2;
  margin-inline-end: var(--space-3);
}

.painted-title--followed .painted-title__words,
.painted-title--followed p.painted-title__latin {
  display: contents;
}

.painted-title--followed :is(h1, h2, h4, [data-rest]) {
  grid-column: 3;
}

.painted-title--followed :deep(.argumentum) {
  grid-column: 1 / -1;
  font-size: 0.86em;
  text-align: center;
}

/* The bar parts it from a title on the same line. */
.painted-title--followed :deep(.argumentum__bar) {
  display: none;
}
</style>
