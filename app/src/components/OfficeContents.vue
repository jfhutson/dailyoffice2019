<template>
  <nav
    v-if="sections.length > 2"
    class="office-contents"
    aria-label="Sections of this office"
  >
    <p class="office-contents__title">In this office</p>
    <ol class="office-contents__list">
      <li v-for="section in sections" :key="section.id">
        <a
          :href="`#${section.id}`"
          class="office-contents__link"
          :class="{ 'is-current': section.id === currentId }"
          :aria-current="section.id === currentId ? 'location' : null"
          @click.prevent="jump(section.id)"
          >{{ section.title
          }}<span v-if="section.note" class="office-contents__note">{{
            section.note
          }}</span></a
        >
      </li>
    </ol>
  </nav>

  <!-- Below the margin's width: a quiet button that opens the same list.
       Teleported because the margin itself isn't displayed there. -->
  <Teleport v-if="sections.length > 2" to="body">
    <Transition name="contents-button">
      <button
        v-if="buttonVisible"
        type="button"
        class="contents-button"
        aria-label="In this office"
        aria-haspopup="dialog"
        @click="openSheet"
      >
        <UiIcon name="list" />
      </button>
    </Transition>
  </Teleport>
  <UiSheet v-model:open="sheetOpen" title="In this office">
    <ol ref="sheetList" class="contents-sheet">
      <li v-for="section in sections" :key="section.id">
        <a
          :href="`#${section.id}`"
          class="office-contents__link contents-sheet__link"
          :class="{ 'is-current': section.id === currentId }"
          :aria-current="section.id === currentId ? 'location' : null"
          @click.prevent="jumpFromSheet(section.id)"
          >{{ section.title
          }}<span v-if="section.note" class="office-contents__note">{{
            section.note
          }}</span></a
        >
      </li>
    </ol>
  </UiSheet>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import UiSheet from '@/ui/UiSheet.vue';

/*
  An index of the office's headings, like a ribbon in a printed book: in the
  margin on wide screens, and in a sheet behind a small button on narrower
  ones. It reads the headings from the rendered text, so it needs no
  changes to how lines are drawn. The office hymn has no heading of its own in
  the text, so it is listed as "Hymn".
*/
const props = defineProps({
  // Anything that changes when the text is re-rendered (e.g. the modules).
  source: { type: [Array, Object], default: null },
  container: { type: String, default: '#main' },
});

const sections = ref([]);
const currentId = ref('');
const sheetOpen = ref(false);
const sheetList = ref(null);
const buttonVisible = ref(true);
let observer = null;
let lastY = 0;

function slug(text, index) {
  const base = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `section-${index}-${base || 'part'}`;
}

function collect() {
  observer?.disconnect();
  const root = document.querySelector(props.container);
  if (!root) {
    sections.value = [];
    return;
  }
  const headings = [...root.querySelectorAll('h2, .office-hymn__title')];
  const list = headings.map((heading, index) => {
    if (!heading.id) heading.id = slug(heading.textContent || '', index);
    if (heading.tagName !== 'H2') {
      return { id: heading.id, title: 'Hymn', note: '' };
    }
    // A subheading directly after the heading (e.g. which feast a collect
    // belongs to) tells repeated headings apart.
    const next = heading.parentElement?.nextElementSibling?.firstElementChild;
    const note =
      next && next.tagName === 'H4' ? (next.textContent || '').trim() : '';
    return { id: heading.id, title: (heading.textContent || '').trim(), note };
  });
  const counts = {};
  list.forEach((s) => (counts[s.title] = (counts[s.title] || 0) + 1));
  sections.value = list.map((s) => ({
    ...s,
    note: counts[s.title] > 1 ? s.note : '',
  }));
  if (typeof window.IntersectionObserver === 'undefined') return;
  observer = new window.IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) currentId.value = visible[0].target.id;
    },
    { rootMargin: '-10% 0px -70% 0px' }
  );
  headings.forEach((heading) => observer.observe(heading));
}

function jump(id) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduce = window.matchMedia?.(
    '(prefers-reduced-motion: reduce)'
  )?.matches;
  target.scrollIntoView({
    behavior: reduce ? 'auto' : 'smooth',
    block: 'start',
  });
  currentId.value = id;
}

// Like the header: out of the way while reading down the page, back on any
// upward scroll.
function onScroll() {
  const y = window.scrollY || document.documentElement.scrollTop || 0;
  if (y < 80) {
    buttonVisible.value = true;
  } else if (Math.abs(y - lastY) > 6) {
    buttonVisible.value = y < lastY;
  }
  lastY = y;
}

async function openSheet() {
  // The section being read is the last whose heading is above the upper part
  // of the screen. (The observer only notices headings as they pass.)
  const line = window.innerHeight * 0.3;
  const started = sections.value.filter((section) => {
    const heading = document.getElementById(section.id);
    return heading && heading.getBoundingClientRect().top <= line;
  });
  currentId.value = started.length ? started[started.length - 1].id : '';
  sheetOpen.value = true;
  await nextTick();
  sheetList.value
    ?.querySelector('[aria-current]')
    ?.scrollIntoView({ block: 'nearest' });
}

async function jumpFromSheet(id) {
  sheetOpen.value = false;
  // The closing sheet unlocks scrolling and returns focus to the button first.
  await nextTick();
  jump(id);
  const target = document.getElementById(id);
  target?.setAttribute('tabindex', '-1');
  target?.focus({ preventScroll: true });
}

watch(
  () => props.source,
  async () => {
    await nextTick();
    collect();
  }
);

onMounted(async () => {
  window.addEventListener('scroll', onScroll, { passive: true });
  await nextTick();
  collect();
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll);
  observer?.disconnect();
});
</script>

<style scoped>
.office-contents {
  position: sticky;
  top: calc(env(safe-area-inset-top) + var(--space-6));
  max-height: calc(var(--vvh) - var(--space-8));
  overflow-y: auto;
  padding: 0 var(--space-4) var(--space-4) 0;
  scrollbar-width: thin;
}

.office-contents__title {
  margin-bottom: var(--space-2);
  font-size: var(--text-xs);
  font-variant-caps: all-small-caps;
  letter-spacing: 0.14em;
  color: var(--ink-faint);
}

.office-contents__list {
  border-left: 1px solid var(--rule);
}

.office-contents__link {
  display: block;
  margin-left: -1px;
  padding: 0.3rem 0 0.3rem var(--space-3);
  border-left: 2px solid transparent;
  font-size: var(--text-md);
  font-variant-caps: all-small-caps;
  letter-spacing: 0.08em;
  line-height: 1.25;
  color: var(--ink-faint);
  text-decoration: none;
  transition:
    color var(--duration) var(--ease),
    border-color var(--duration) var(--ease);
}

.office-contents__note {
  display: block;
  margin-top: 0.1rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--text-xs);
  font-style: italic;
  font-variant-caps: normal;
  letter-spacing: 0;
}

.office-contents__link:hover {
  color: var(--ink);
}

.office-contents__link.is-current {
  border-left-color: var(--accent);
  color: var(--ink);
}

/* Mirrors the back-to-top button in the opposite corner. */
.contents-button {
  position: fixed;
  left: calc(var(--space-4) + env(safe-area-inset-left));
  bottom: calc(
    var(--space-4) + var(--audio-bar-height, 0px) + env(safe-area-inset-bottom)
  );
  z-index: 90;
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid var(--rule);
  border-radius: 50%;
  background-color: var(--paper-overlay);
  backdrop-filter: saturate(1.2) blur(10px);
  -webkit-backdrop-filter: saturate(1.2) blur(10px);
  box-shadow: var(--shadow-sm);
  color: var(--ink-soft);
}

.contents-button:hover {
  color: var(--accent);
  border-color: var(--rule-strong);
}

.contents-button-enter-active,
.contents-button-leave-active {
  transition:
    opacity var(--duration) var(--ease),
    transform var(--duration) var(--ease);
}

.contents-button-enter-from,
.contents-button-leave-to {
  opacity: 0;
  transform: translateY(0.5rem);
}

/* The margin list takes over here (see .office-body in Office.vue). */
@media (min-width: 1200px) {
  .contents-button {
    display: none;
  }
}

.contents-sheet {
  border-left: 1px solid var(--rule);
}

/* Finger-sized rows */
.contents-sheet__link {
  padding-block: 0.7rem;
  color: var(--ink-soft);
}
</style>

<style>
/* Jumping back up the page brings the header with it; stop below it. */
#main h2,
#main .office-hymn__title {
  scroll-margin-top: calc(
    var(--header-height) + env(safe-area-inset-top) + var(--space-3)
  );
}

#main h2[tabindex='-1']:focus,
#main .office-hymn__title[tabindex='-1']:focus {
  outline: none;
}
</style>
