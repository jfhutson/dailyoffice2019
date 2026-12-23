<template>
  <UiDisclosure
    class="cross-places"
    title="Where to mark it"
    :meta="`${marked} of ${PLACES.length}`"
  >
    <p class="cross-places__note">
      Customs differ, and none of these is required. Those marked to start
      follow Anglo-Catholic custom.
    </p>
    <fieldset
      v-for="group in PLACE_GROUPS"
      :key="group.label"
      class="cross-places__group"
    >
      <legend class="cross-places__legend">{{ group.label }}</legend>
      <UiCheckbox
        v-for="place in group.places"
        :key="place.key"
        :model-value="isPlaceOn(place)"
        @update:model-value="(on) => setPlace(place, on)"
      >
        {{ place.label }}
        <span v-if="place.hint" class="cross-places__hint">{{
          place.hint
        }}</span>
      </UiCheckbox>
    </fieldset>
    <div class="cluster">
      <UiButton size="sm" @click="setEveryPlace">Mark all</UiButton>
      <UiButton
        size="sm"
        variant="ghost"
        icon="reset"
        @click="setSignOfTheCrossPlaces({})"
      >
        Usual places
      </UiButton>
    </div>
  </UiDisclosure>
</template>

<script setup>
import { computed } from 'vue';
import { setSignOfTheCrossPlaces } from '@/helpers/displayPreferences';
import {
  isPlaceOn,
  PLACE_GROUPS,
  PLACES,
  setEveryPlace,
  setPlace,
} from '@/helpers/signOfTheCross';

/*
  Under the "Sign of the cross" switch: a checkbox for each place the cross
  can be marked (helpers/signOfTheCross.js).
*/
const marked = computed(() => PLACES.filter(isPlaceOn).length);
</script>

<style scoped>
.cross-places__note,
.cross-places__hint {
  font-size: var(--text-sm);
  color: var(--ink-soft);
  line-height: 1.35;
}

.cross-places__hint {
  display: block;
}

.cross-places__group {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  min-width: 0;
  margin: var(--space-4) 0;
  padding: 0;
  border: 0;
}

.cross-places__legend {
  margin-bottom: var(--space-2);
  padding: 0;
  font-variant-caps: all-small-caps;
  letter-spacing: 0.1em;
  color: var(--ink-soft);
}
</style>
