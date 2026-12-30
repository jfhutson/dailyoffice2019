<!--
  A heading that tells where its reading comes from (or a line at the head of
  the Readings page that tells the rule for it): on hover, on keyboard
  focus, and on a tap (see helpers/readingSources.js). Goes inside the heading.
-->
<template>
  <span ref="root" class="reading-source">
    <button
      type="button"
      class="reading-source__title"
      :aria-describedby="open ? id : null"
      :aria-expanded="open ? 'true' : 'false'"
      @pointerenter="onHover($event, true)"
      @pointerleave="onHover($event, false)"
      @pointerdown="pointer = $event.pointerType"
      @focus="onFocus"
      @blur="open = false"
      @keydown="pointer = ''"
      @keydown.esc="open = false"
      @click="open = pointer === 'mouse' || !open"
      v-html="title"
    />
    <span v-if="open" :id="id" role="tooltip" class="reading-source__tip">{{
      source
    }}</span>
  </span>
</template>

<script setup>
import { onBeforeUnmount, ref, useId, watch } from 'vue';

defineProps({
  // The heading's own content, which can have italics
  title: { type: String, required: true },
  source: { type: String, required: true },
});

const id = useId();
const root = ref(null);
const open = ref(false);
// What was last used on the title: a mouse has the tooltip open already.
const pointer = ref('');

function onHover(event, over) {
  if (event.pointerType === 'mouse') open.value = over;
}

function onFocus(event) {
  if (event.target.matches(':focus-visible')) open.value = true;
}

// A tap elsewhere closes it: on iOS a tapped button has no focus to lose.
function onOutside(event) {
  if (!root.value?.contains(event.target)) open.value = false;
}
watch(open, (isOpen) => {
  if (isOpen) document.addEventListener('pointerdown', onOutside);
  else document.removeEventListener('pointerdown', onOutside);
});
onBeforeUnmount(() => document.removeEventListener('pointerdown', onOutside));
</script>

<style scoped>
.reading-source {
  position: relative;
  display: inline-block;
}

.reading-source__title {
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  letter-spacing: inherit;
  text-transform: inherit;
  text-decoration: underline dotted var(--rule-strong) 1px;
  text-underline-offset: 0.3em;
  cursor: help;
}

.reading-source__title:focus-visible {
  outline: none;
  border-radius: var(--radius-sm);
  box-shadow: var(--focus-ring);
}

.reading-source__tip {
  position: absolute;
  top: calc(100% + 0.4rem);
  left: 50%;
  z-index: 5;
  width: max-content;
  max-width: min(20rem, 80vw);
  padding: 0.35rem 0.6rem;
  border: 1px solid var(--rule);
  border-radius: var(--radius-sm);
  background-color: var(--paper-raised);
  box-shadow: var(--shadow);
  color: var(--ink-soft);
  font-size: var(--text-xs);
  font-style: normal;
  font-variant-caps: normal;
  font-weight: 400;
  letter-spacing: normal;
  line-height: var(--leading-ui);
  text-align: center;
  text-transform: none;
  text-wrap: balance;
  white-space: pre-line;
  transform: translateX(-50%);
  pointer-events: none;
}

@media print {
  .reading-source__title {
    text-decoration: none;
  }

  .reading-source__tip {
    display: none;
  }
}
</style>
