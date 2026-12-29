<template>
  <div class="additional-prayers">
    <UiCheckbox
      :model-value="modelValue"
      label="Additional Occasional Prayers"
      @update:model-value="change"
    />
    <span
      class="additional-prayers__about"
      @mouseenter="noteOpen = true"
      @mouseleave="noteOpen = false"
      @keydown.esc="noteOpen = false"
    >
      <button
        type="button"
        class="additional-prayers__button"
        aria-label="About the Additional Occasional Prayers"
        :aria-describedby="noteId"
        @focus="noteOpen = true"
        @blur="noteOpen = false"
        @click="noteOpen = true"
      >
        <UiIcon name="info" />
      </button>
      <span
        v-show="noteOpen"
        :id="noteId"
        role="tooltip"
        class="additional-prayers__note"
      >
        These prayers do not come from the 2019 Book of Common Prayer. They are
        from the 1662 Prayer Book and other books; each prayer names its source.
        Claude lightly edited them for the contemporary versions.
      </span>
    </span>
  </div>
</template>

<script setup>
/* Turns the Additional Prayers on and off (helpers/additionalPrayers.js). */
import { onMounted, ref, useId } from 'vue';

import {
  setShowsAdditionalPrayers,
  showsAdditionalPrayers,
} from '@/helpers/additionalPrayers';

defineProps({ modelValue: { type: Boolean, default: false } });
const emit = defineEmits(['update:modelValue']);

const noteId = useId();
const noteOpen = ref(false);

async function change(show) {
  emit('update:modelValue', show);
  await setShowsAdditionalPrayers(show);
}

onMounted(async () => {
  emit('update:modelValue', await showsAdditionalPrayers());
});
</script>

<style scoped>
.additional-prayers {
  position: relative;
  display: flex;
  align-items: center;
}

.additional-prayers__button {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  color: var(--ink-soft);
}

/* As wide as the checkbox and its button, so it stays on a small screen. */
.additional-prayers__note {
  position: absolute;
  z-index: 10;
  top: 100%;
  left: 0;
  width: 100%;
  max-width: 20rem;
  padding: var(--space-3);
  border: 1px solid var(--rule-strong);
  border-radius: var(--radius);
  background: var(--paper-raised);
  box-shadow: var(--shadow);
  font-size: var(--text-sm);
  line-height: 1.4;
  color: var(--ink);
}
</style>
