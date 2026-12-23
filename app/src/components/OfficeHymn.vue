<template>
  <section class="office-hymn" :aria-label="`Hymn: ${firstLine}`">
    <p v-if="rubric" class="rubric">
      <em>{{ rubric }}</em>
    </p>
    <h3 class="office-hymn__title">{{ firstLine }}</h3>
    <p class="office-hymn__source">
      <span class="office-hymn__latin">{{ hymn.latin }}</span>
    </p>
    <HymnTune v-if="tune" :key="`${tune.lines} ${tune.words}`" :tune="tune" />
    <p
      v-for="(verse, index) in hymn.verses"
      :key="index"
      class="office-hymn__verse"
    >
      <sup class="office-hymn__number">{{
        hymn.verseNumbers?.[index] ?? index + 1
      }}</sup>
      <template v-for="(line, lineIndex) in verse" :key="lineIndex"
        ><br v-if="lineIndex" />{{ line }}</template
      >
    </p>
    <p class="office-hymn__credit">
      {{ hymn.author }}; tr. {{ hymn.translator }}.
      <a :href="hymnPageUrl(hymn)" target="_blank" rel="noopener noreferrer"
        >The English Hymnal (1906), no. {{ hymn.number }}</a
      >{{ part }}.
    </p>
  </section>
</template>

<script setup>
/*
  An office hymn from The English Hymnal (1906), set as the hymn book sets
  it: its chant or tune, as the reader chooses, then numbered verses, a line
  to each line of the hymn. See helpers/officeHymns.js for when it is shown.
*/
import { computed } from 'vue';
import HymnTune from '@/components/HymnTune.vue';
import { hymnChantFor, hymnTuneFor } from '@/helpers/hymnTunes';
import { hymnPageUrl, officeHymns } from '@/helpers/officeHymns';

const props = defineProps({
  hymn: { type: Object, required: true },
  // The Prayer Book's rubric, where the office text does not already have it.
  rubric: { type: String, default: null },
});

// "Creator of the stars of night," → "Creator of the stars of night"
const firstLine = computed(() =>
  String(props.hymn.verses?.[0]?.[0] || '').replace(/[,;:.!?]+$/, '')
);

const tune = computed(() => {
  const { number, verseNumbers, feria } = props.hymn;
  const verse = verseNumbers?.[0];
  return officeHymns.music === 'tune'
    ? hymnTuneFor(number, verse)
    : hymnChantFor(number, { verse, feria });
});

// Where the book appoints only some of the hymn: ", part 2", or its verses.
const part = computed(() => {
  const { part: name, verseNumbers } = props.hymn;
  if (name) return `, part ${name}`;
  if (!verseNumbers) return '';
  const last = verseNumbers.at(-1);
  return `, verses ${verseNumbers.slice(0, -1).join(', ')}, and ${last}`;
});
</script>

<style scoped>
.office-hymn {
  margin: var(--space-4) 0 var(--space-5);
}

.office-hymn .office-hymn__title {
  margin: var(--space-3) 0 0;
  padding: 0;
  text-align: center;
  font-size: 1em;
  font-weight: normal;
  font-variant-caps: all-small-caps;
  letter-spacing: 0.06em;
}

.office-hymn__source {
  margin: 0 0 var(--space-3);
  text-align: center;
  font-size: 0.85em;
  color: var(--ink-soft);
}

/* On the title itself: the book's paragraphs are set upright. */
.office-hymn__latin {
  font-style: italic;
}

.office-hymn__verse {
  margin: 0 0 0.8em 1.6em;
  text-indent: -1.6em;
  padding-left: 0;
}

.office-hymn__number {
  display: inline-block;
  width: 1.6em;
  text-indent: 0;
  vertical-align: baseline;
  font-size: 0.8em;
  color: var(--ink-soft);
}

.office-hymn__credit {
  margin: var(--space-2) 0 0;
  font-size: 0.8em;
  font-style: italic;
  color: var(--ink-soft);
}
</style>
