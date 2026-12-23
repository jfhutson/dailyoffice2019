<template>
  <div class="page">
    <header class="page-header">
      <p class="eyebrow">Test site only</p>
      <h1 class="page-title">The Saints’ Pictures</h1>
      <p class="page-lede">
        Every picture, in the order of the calendar, at the size the offices
        show it on this screen and at your text size. Choose a picture to open
        the saint’s own page.
      </p>
    </header>

    <div class="gallery__controls">
      <UiSegmented
        v-model="place"
        :options="PLACES"
        aria-label="Where the picture is shown"
      />
      <UiInput
        v-model="search"
        type="search"
        placeholder="Search by name"
        aria-label="Search by name"
      />
    </div>
    <p class="gallery__count" role="status">
      {{ shown.length }} of {{ entries.length }} feasts and commemorations
    </p>
    <UiAlert v-if="failed.length" class="gallery__failed">
      Not loaded, so the offices would leave them out: {{ failed.join('; ') }}.
      Reload the page to try again.
    </UiAlert>

    <ol class="gallery" @error.capture="noteFailure">
      <li
        v-for="entry in shown"
        :key="`${place}-${entry.uuid}`"
        :data-name="entry.name"
      >
        <CalendarCard
          v-if="place === 'feast'"
          :card="{
            primary_feast: entry.name,
            primary_color: 'white',
            commemorations: [entry],
          }"
        />
        <!-- The office title's own type size and width for this list. -->
        <div v-else class="gallery__beside">
          <Commemoration :commemoration="entry" />
        </div>
      </li>
    </ol>
  </div>
</template>

<script setup>
/*
  TEST SITE ONLY: all the saints' pictures on one page, drawn by the same
  components as the offices, to check how each one looks. It lists the test
  site's own pictures (data/saintPicturesFallback.json).
*/
import { computed, ref, watch } from 'vue';

import CalendarCard from '@/components/CalendarCard.vue';
import Commemoration from '@/components/Commemoration.vue';
import data from '@/data/saintPicturesFallback.json';

const PLACES = [
  { value: 'feast', label: 'As the day’s feast' },
  { value: 'beside', label: 'Beside a short life' },
];

// The two lists are written together, so they are in the same order.
const names = Object.keys(data.byName);
const entries = Object.entries(data.byUuid).map(([uuid, images], index) => ({
  uuid,
  name: names[index],
  images,
  colors: ['white'],
  ai_one_sentence:
    'The saint’s life in one sentence goes here, about as long as this one, to show how the words wrap beside the picture.',
}));

const place = ref('feast');
const search = ref('');
const failed = ref([]);

const shown = computed(() => {
  const wanted = search.value.trim().toLowerCase();
  return entries.filter(({ name }) => name.toLowerCase().includes(wanted));
});

function noteFailure(event) {
  const name = event.target.closest?.('[data-name]')?.dataset.name;
  if (name && !failed.value.includes(name)) failed.value.push(name);
}

// Each picture is asked for again in the other place.
watch(place, () => {
  failed.value = [];
});
</script>

<style scoped>
.gallery__controls {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-3);
}

.gallery__count {
  margin: var(--space-3) 0 0;
  text-align: center;
  font-size: var(--text-sm);
  color: var(--ink-soft);
}

.gallery__failed {
  margin-top: var(--space-3);
}

.gallery {
  margin: var(--space-5) 0 0;
  padding: 0;
  list-style: none;
}

.gallery > li {
  padding: var(--space-5) 0;
  border-top: 1px solid var(--rule);
}

.gallery__beside {
  max-width: 32em;
  margin: 0 auto;
  font-size: max(15px, calc(var(--main-font-size) * 0.75));
}

@media (max-width: 559px) {
  .gallery__beside {
    font-size: max(15px, calc(var(--main-font-size) * 0.68));
  }
}
</style>
