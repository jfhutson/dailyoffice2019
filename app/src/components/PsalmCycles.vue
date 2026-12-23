<template>
  <UiDisclosure
    v-if="appointed.length"
    title="When this psalm is prayed"
    :meta="monthDays"
    meta-tone="neutral"
    class="psalm-cycles"
  >
    <section
      v-for="cycle in appointed"
      :key="cycle.key"
      class="psalm-cycles__cycle"
    >
      <h2 class="psalm-cycles__name">{{ cycle.name }}</h2>
      <p class="psalm-cycles__about">{{ cycle.description }}</p>
      <PsalmOccasions :occasions="cycle.occasions" />
    </section>
  </UiDisclosure>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import PsalmOccasions from '@/components/PsalmOccasions.vue';
import { cyclesOf, loadPsalmCycles } from '@/helpers/psalmCycles';

/*
  Where one psalm falls in each cycle of psalms the offices use. The psalm is
  the page, so without the cycles (offline, say) this is simply not shown.
*/
const props = defineProps({
  number: { type: Number, required: true },
});

const cycles = ref([]);
const appointed = computed(() => cyclesOf(cycles.value, props.number));

// The closed row shows the days of the month: "Day 1", "Days 27, 31" or
// "Days 24–26".
const monthDays = computed(() => {
  const month = appointed.value.find((cycle) => cycle.key === '30');
  const named = (month?.occasions || []).flatMap(({ days }) => days);
  const days = [...new Set(named)].map((day) =>
    Number(day.replace('Day ', ''))
  );
  if (!days.length) return '';
  if (days.length === 1) return `Day ${days[0]}`;
  const last = days[days.length - 1];
  return last - days[0] === days.length - 1
    ? `Days ${days[0]}–${last}`
    : `Days ${days.join(', ')}`;
});

onMounted(async () => {
  try {
    cycles.value = await loadPsalmCycles();
  } catch {
    cycles.value = [];
  }
});
</script>

<style scoped>
/* Its bottom rule lies on the top rule of the navigation below. */
.psalm-cycles {
  width: min(calc(100% - 2 * var(--gutter)), var(--content-width));
  margin: 0 auto -1px;
  border-top: 1px solid var(--rule);
}

.psalm-cycles__cycle + .psalm-cycles__cycle {
  margin-top: var(--space-4);
}

.psalm-cycles__name {
  font-variant-caps: all-small-caps;
  letter-spacing: var(--tracking-caps);
  color: var(--accent);
}

.psalm-cycles__about {
  margin-bottom: var(--space-2);
  font-size: var(--text-sm);
  font-style: italic;
  color: var(--ink-faint);
}
</style>
