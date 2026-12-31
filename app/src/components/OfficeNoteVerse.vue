<!--
  One of a commentary note's Scripture references, linked to the passage in the
  translation of the reader's settings, with a tooltip of the works that have
  it. The tooltip stays while the pointer or the focus is in it, for its links.
-->
<template>
  <span
    ref="root"
    class="note-verse"
    @pointerenter="enter"
    @pointerleave="leave"
    @focusin="focus"
    @focusout="blur"
    @keydown.esc="hide"
    ><a
      v-if="citation"
      class="note-verse__link"
      :href="passageUrl(citation, translation)"
      :aria-label="citation"
      :aria-describedby="shown ? id : undefined"
      target="_blank"
      rel="noopener noreferrer"
      >{{ text }}</a
    ><span
      v-else
      class="note-verse__link"
      tabindex="0"
      :aria-describedby="shown ? id : undefined"
      >{{ text }}</span
    ><span
      v-if="shown"
      :id="id"
      ref="tip"
      class="note-verse__tip"
      :style="{ left: `${place.left}px`, top: `${place.top}px` }"
      ><span class="note-verse__box"
        ><OfficeNoteCredits :credits="credits" /></span></span
  ></span>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, reactive, ref, useId } from 'vue';
import { useStore } from 'vuex';
import OfficeNoteCredits from '@/components/OfficeNoteCredits.vue';
import { passageUrl } from '@/helpers/scriptureLinks';

const props = defineProps({
  // As the list has it, such as "6:17-18" after another passage of the book
  text: { type: String, required: true },
  // In full; the sites with the passages lack some books
  citation: { type: String, default: null },
  // None for a passage that is not from one of the works
  credits: { type: Array, required: true },
});

const store = useStore();
const translation = computed(
  () => store.state.settings?.bible_translation || 'esv'
);

const id = useId();
const root = ref(null);
const tip = ref(null);
const shown = ref(false);
const place = reactive({ left: 0, top: 0 });

async function show() {
  if (!props.credits.length) return;
  shown.value = true;
  await nextTick();
  if (!tip.value) return;
  // Under the end of the reference, or above it at the foot of the window, and
  // no farther right than the note
  const lines = root.value.firstElementChild.getClientRects();
  const link = lines[lines.length - 1];
  const note = tip.value.offsetParent?.getBoundingClientRect();
  if (!link || !note) return;
  const { offsetWidth: width, offsetHeight: height } = tip.value;
  const above = link.bottom + height > window.innerHeight && link.top > height;
  place.left = Math.max(0, Math.min(link.left, note.right - width) - note.left);
  place.top = (above ? link.top - height : link.bottom) - note.top;
}

// A short wait, so that a pointer on its way elsewhere opens nothing
let timer = null;
function enter({ pointerType }) {
  if (pointerType === 'touch') return;
  window.clearTimeout(timer);
  timer = window.setTimeout(show, 150);
}
function hide() {
  window.clearTimeout(timer);
  shown.value = false;
}
function leave() {
  if (!root.value.contains(document.activeElement)) hide();
  else window.clearTimeout(timer);
}
function focus({ target }) {
  if (target.matches(':focus-visible')) show();
}
function blur({ relatedTarget }) {
  if (!root.value.contains(relatedTarget)) hide();
}
onBeforeUnmount(() => window.clearTimeout(timer));
</script>

<style scoped>
.note-verse__link {
  text-decoration: underline;
  text-decoration-color: var(--rule-strong);
  text-decoration-thickness: 1px;
  text-underline-offset: 0.2em;
}

.note-verse__link:hover {
  text-decoration-color: currentcolor;
}

.note-verse__link:focus-visible {
  outline: none;
  border-radius: var(--radius-sm);
  box-shadow: var(--focus-ring);
}

/* The padding joins the box to the reference, for the pointer on its way. */
.note-verse__tip {
  position: absolute;
  z-index: 10;
  width: max-content;
  max-width: min(100%, 22rem);
  padding: 0.2rem 0;
}

.note-verse__box {
  display: block;
  padding: var(--space-1) var(--space-2);
  border: 1px solid var(--rule-strong);
  border-radius: var(--radius-sm);
  background-color: var(--paper-raised);
  box-shadow: var(--shadow);
  color: var(--ink);
  line-height: 1.4;
}
</style>
