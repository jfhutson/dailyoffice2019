<template>
  <ul class="psalm-occasions">
    <li v-for="(occasion, index) in occasions" :key="index">
      <span v-if="occasionLabel(occasion)" class="psalm-occasions__office"
        >{{ occasionLabel(occasion) }}:
      </span>
      <span>{{ occasion.days.join('\u00a0· ') }}</span>
    </li>
  </ul>
</template>

<script setup>
import { occasionLabel } from '@/helpers/psalmCycles';

/* The offices and days of one psalm in one cycle (helpers/psalmCycles.js). */
defineProps({
  occasions: { type: Array, required: true },
});
</script>

<style scoped>
.psalm-occasions {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  font-size: var(--text-sm);
  line-height: 1.45;
  color: var(--ink-soft);
}

.psalm-occasions__office {
  color: var(--ink);
}
</style>
