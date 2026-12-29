<template>
  <div class="additional-prayers">
    <div>
      <p class="additional-prayers__label">Additional Prayers</p>
      <p class="additional-prayers__hint">
        Traditional prayers from other books, for more particular occasions,
        added to the Occasional Prayers.
      </p>
    </div>
    <UiSwitch
      :model-value="modelValue"
      label="Additional Prayers"
      @update:model-value="change"
    />
  </div>
</template>

<script setup>
/* Turns the Additional Prayers on and off (helpers/additionalPrayers.js). */
import { onMounted } from 'vue';

import {
  setShowsAdditionalPrayers,
  showsAdditionalPrayers,
} from '@/helpers/additionalPrayers';

defineProps({ modelValue: { type: Boolean, default: false } });
const emit = defineEmits(['update:modelValue']);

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
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}

.additional-prayers__label {
  font-size: var(--text-md);
}

.additional-prayers__hint {
  font-size: var(--text-sm);
  color: var(--ink-soft);
}
</style>
