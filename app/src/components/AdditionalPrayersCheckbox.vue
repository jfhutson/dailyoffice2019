<template>
  <UiCheckbox
    :model-value="modelValue"
    label="Additional Occasional Prayers"
    @update:model-value="change"
  />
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
