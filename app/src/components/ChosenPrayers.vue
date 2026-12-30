<template>
  <section aria-labelledby="chosen-prayers-title">
    <h2 id="chosen-prayers-title" class="section-title">
      From the Collects page
      <span v-if="count" class="chosen-prayers__count">{{ count }}</span>
    </h2>
    <p class="chosen-prayers__about">
      <template v-if="chosen.size">
        These come before the intercessions you type, in the offices you chose
        for each. Open one to read it or to change its offices.
      </template>
      <template v-else>
        You haven't added any prayers to the offices yet. Those you choose come
        before the intercessions you type.
      </template>
      {{ ' ' }}
      <router-link to="/collects">Choose prayers</router-link>
    </p>

    <Loading v-if="loading" />
    <UiAlert v-else-if="error" tone="error" :title="error">
      <UiButton variant="secondary" size="sm" @click="load">
        Try again
      </UiButton>
    </UiAlert>
    <Collect
      v-for="prayer in prayers"
      v-else
      :key="prayer.uuid"
      :collect="prayer"
      :traditional="traditional"
      :extra-collects="extraCollects"
      @extra-collects-changed="readChosen"
    />
  </section>
</template>

<script setup>
/*
  The prayers that the reader has added to the offices on the Collects or
  Occasional Prayers page (Collect.vue), for the My intercessions page.
*/
import axios from 'axios';
import { computed, onMounted, ref, watch } from 'vue';
import { useStore } from 'vuex';

import Collect from '@/components/Collect.vue';
import Loading from '@/components/Loading.vue';
import { account } from '@/helpers/account';
import { withAdditionalPrayers } from '@/helpers/additionalPrayers';
import { DynamicStorage } from '@/helpers/storage';
import { apiUrl } from '@/offline/urls';

const store = useStore();
const loading = ref(false);
const error = ref('');
// In the language of the reader's offices.
const traditional = ref(false);
const extraCollects = ref({});
// Set only by load, so that a prayer taken out of its last office stays here,
// to be put back, until the page is opened again.
const prayers = ref([]);

const chosen = computed(
  () => new Set(Object.values(extraCollects.value).flat())
);
const count = computed(
  () => prayers.value.filter((prayer) => chosen.value.has(prayer.uuid)).length
);

async function readChosen() {
  try {
    extraCollects.value =
      JSON.parse(await DynamicStorage.getItem('extraCollects')) || {};
  } catch {
    extraCollects.value = {};
  }
}

// Every collect once, in the order of the Collects page.
function allCollects(categories) {
  const collects = categories.flatMap((category) =>
    (category.key === 'occasional'
      ? withAdditionalPrayers(category.subcategories)
      : category.subcategories
    ).flatMap((subcategory) => subcategory.collects)
  );
  return [...new Map(collects.map((c) => [c.uuid, c])).values()];
}

async function load() {
  error.value = '';
  await readChosen();
  if (!chosen.value.size) {
    prayers.value = [];
    return;
  }
  loading.value = true;
  try {
    const { data } = await axios.get(apiUrl('grouped_collects'));
    prayers.value = allCollects(data).filter((c) => chosen.value.has(c.uuid));
  } catch (caught) {
    error.value = caught?.isOffline
      ? "You're offline, and these prayers aren't on this device yet."
      : "Couldn't load these prayers. Please try again.";
  } finally {
    loading.value = false;
  }
}

// Chosen on another device.
watch(() => account.arrivals, load);

onMounted(async () => {
  await store.dispatch('initializeSettings');
  traditional.value = store.state.settings?.language_style === 'traditional';
  await load();
});
</script>

<style scoped>
.chosen-prayers__count {
  font-variant-numeric: tabular-nums;
  color: var(--ink-faint);
  font-size: 0.85em;
}

.chosen-prayers__about {
  color: var(--ink-soft);
}

.chosen-prayers__about a {
  color: var(--accent);
}
</style>
