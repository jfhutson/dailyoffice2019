<template>
  <div class="page occasional-prayers">
    <header class="page-header">
      <p class="eyebrow">The Book of Common Prayer</p>
      <h1 class="page-title">Occasional Prayers</h1>
      <p class="page-lede">
        Prayers for the Church, the nation, those in need, and many other
        occasions, to use when prayers are offered for ourselves and others.
        Choose any to add to Morning, Midday, or Evening Prayer, or Compline.
      </p>
    </header>

    <Loading v-if="loading" />
    <UiAlert v-else-if="error" tone="error" :title="error">
      <UiButton variant="secondary" size="sm" @click="load">
        Try again
      </UiButton>
    </UiAlert>

    <template v-else>
      <section class="occasional-prayers__filters" aria-label="Search">
        <UiInput
          id="occasional-prayers-search"
          v-model="search"
          class="occasional-prayers__search"
          icon="search"
          clearable
          type="search"
          placeholder="Search by word or phrase"
          aria-label="Search the Occasional Prayers"
        />
        <UiSegmented
          v-model="traditional"
          :options="LANGUAGE_OPTIONS"
          aria-label="Language"
        />
        <AdditionalPrayersCheckbox
          v-model="additional"
          class="occasional-prayers__additional"
        />
      </section>

      <p v-if="!shown.length" class="occasional-prayers__empty">
        No prayers match your search.
      </p>
      <CollectsSubcategory
        v-for="section in shown"
        :key="section.uuid"
        :subcategory="section"
        :traditional="traditional"
        :extra-collects="extraCollects"
        :searching="Boolean(search.trim())"
        @extra-collects-changed="loadExtraCollects"
      />
    </template>
  </div>
</template>

<script setup>
/*
  The Prayer Book's Occasional Prayers, in its order and with its numbers.
  See helpers/occasionalPrayers.js.
*/
import axios from 'axios';
import { computed, onMounted, ref } from 'vue';
import { useStore } from 'vuex';

import AdditionalPrayersCheckbox from '@/components/AdditionalPrayersCheckbox.vue';
import CollectsSubcategory from '@/components/CollectsSubcategory.vue';
import Loading from '@/components/Loading.vue';
import { withAdditionalPrayers } from '@/helpers/additionalPrayers';
import {
  loadOccasionalPrayers,
  searchPrayers,
} from '@/helpers/occasionalPrayers';
import { DynamicStorage } from '@/helpers/storage';

const LANGUAGE_OPTIONS = [
  { value: false, label: 'Contemporary' },
  { value: true, label: 'Traditional' },
];

const store = useStore();
const sections = ref([]);
const loading = ref(true);
const error = ref('');
const search = ref('');
// Opens in the language of the reader's offices.
const traditional = ref(false);
// The prayers added to each office (see Collect.vue).
const extraCollects = ref({});
// The prayers from other books too (see AdditionalPrayersCheckbox.vue).
const additional = ref(false);

const shown = computed(() =>
  searchPrayers(
    additional.value ? withAdditionalPrayers(sections.value) : sections.value,
    search.value
  )
);

async function loadExtraCollects() {
  extraCollects.value =
    JSON.parse(await DynamicStorage.getItem('extraCollects')) || {};
}

async function load() {
  loading.value = true;
  error.value = '';
  try {
    sections.value = await loadOccasionalPrayers(axios);
  } catch (caught) {
    error.value = caught?.isOffline
      ? "You're offline, and these prayers aren't on this device yet."
      : "Couldn't load the Occasional Prayers. Please try again.";
  } finally {
    loading.value = false;
  }
}

onMounted(async () => {
  await store.dispatch('initializeSettings');
  traditional.value = store.state.settings?.language_style === 'traditional';
  await loadExtraCollects();
  await load();
});
</script>

<style scoped>
.occasional-prayers__filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3) var(--space-5);
  margin-bottom: var(--space-4);
}

.occasional-prayers__search {
  flex: 1 1 16rem;
  min-width: 0;
}

.occasional-prayers__additional {
  flex: 1 0 100%;
  align-items: center;
  min-height: 2.75rem;
}

.occasional-prayers__additional :deep(input) {
  margin-top: 0;
}

.occasional-prayers__empty {
  padding: var(--space-6) 0;
  text-align: center;
  font-style: italic;
  color: var(--ink-soft);
}
</style>
