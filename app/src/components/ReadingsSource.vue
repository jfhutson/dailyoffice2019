<template>
  <div v-if="lectionary || day" class="readings-lectionary">
    <div v-if="lectionary">{{ lectionary }}</div>
    <div v-if="day">{{ day }}</div>
    <div
      v-for="other in others"
      :key="other"
      class="readings-lectionary__other"
    >
      {{ other }}
    </div>
  </div>
</template>

<script setup>
// Where a service's readings come from (serviceSource in
// helpers/readingSources.js), at the head of the Readings page and its book.
defineProps({
  lectionary: { type: String, default: '' },
  day: { type: String, default: '' },
  others: { type: Array, default: () => [] },
});
</script>

<style scoped>
.readings-lectionary {
  margin-bottom: 0.4em;
  color: var(--ink-soft);
  font-size: 0.9em;
  text-align: center;
  text-wrap: balance;
}

.readings-lectionary__other {
  font-size: 0.9em;
  font-style: italic;
}
</style>
