<template>
  <figure
    v-show="drawn"
    class="hymn-tune"
    :class="{ 'hymn-tune--chant': tune.isChant }"
  >
    <div
      ref="staff"
      class="hymn-tune__staff"
      role="img"
      :aria-label="`${tune.isChant ? 'The plainsong chant' : `The tune ${tune.name}`}, with the words under the notes`"
    />
    <figcaption class="hymn-tune__caption">
      <span v-if="tune.isChant" class="hymn-tune__source">
        Chant: mode {{ tune.mode }}, from {{ tune.source }};
        <a :href="tunePageUrl(tune)" target="_blank" rel="noopener noreferrer"
          >no. {{ tune.number }}</a
        >.
      </span>
      <span v-else class="hymn-tune__source">
        Tune: <span class="hymn-tune__name">{{ tune.name }}</span
        >. {{ tune.source }};
        <a :href="tunePageUrl(tune)" target="_blank" rel="noopener noreferrer"
          >no. {{ tune.number }}</a
        >{{ tune.note ? `. ${tune.note}` : '.' }}
      </span>
      <UiButton
        :icon="playing ? 'pause' : 'play'"
        size="sm"
        @click="playing ? player.stop() : play()"
      >
        {{
          playing ? 'Stop' : tune.isChant ? 'Play the chant' : 'Play the tune'
        }}
      </UiButton>
    </figcaption>
  </figure>
</template>

<script setup>
/*
  The music of an office hymn, its plainsong or its modern tune: the melody
  with the first verse under it, and a button to hear it on the psalms' organ
  voice. abcjs draws the staff; it is loaded only when a hymn with a tune is
  shown. If it can't be loaded, the hymn is left as words alone.
*/
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { createChantPlayer } from '@/helpers/chantPlayer';
import {
  chantTimeline,
  heardNotes,
  tuneAbc,
  tunePageUrl,
  tuneTimeline,
} from '@/helpers/hymnTunes';
import { toast } from '@/ui/feedback';

const props = defineProps({
  // From hymnChantFor() or hymnTuneFor() in helpers/hymnTunes.js.
  tune: { type: Object, required: true },
});

const staff = ref(null);
const drawn = ref(false);
const playing = ref(false);
let timeline = null;
let noteElements = [];
let heard = [];
let lit = [];

function light(index) {
  lit.forEach((element) => element.classList.remove('is-sung'));
  lit = noteElements.filter((_, i) => heard[i] === index);
  lit.forEach((element) => element.classList.add('is-sung'));
}

const player = createChantPlayer({
  onPosition: (note) => light(note ? note.index : -1),
  onEnd: () => {
    playing.value = false;
  },
});

onMounted(async () => {
  try {
    const { default: abcjs } = await import('abcjs');
    if (!staff.value) return;
    const [visual] = abcjs.renderAbc(staff.value, tuneAbc(props.tune), {
      add_classes: true,
      responsive: 'resize',
      staffwidth: 460,
      // Room between the notes of a long syllable in a chant.
      minPadding: props.tune.isChant ? 3 : 0,
      paddingtop: 0,
      paddingbottom: 0,
      paddingleft: 0,
      paddingright: 0,
      format: { vocalfont: '"Adobe Caslon Pro", serif 14' },
    });
    timeline = props.tune.isChant
      ? chantTimeline(visual.setUpAudio(), props.tune.lines)
      : tuneTimeline(visual.setUpAudio(), props.tune.tempo);
    noteElements = [...staff.value.querySelectorAll('.abcjs-note')];
    heard = heardNotes(props.tune.lines);
    drawn.value = true;
  } catch {
    // The words are still there to sing or say.
  }
});

onBeforeUnmount(() => player.stop());

async function play() {
  playing.value = true;
  if (!(await player.play(timeline))) {
    playing.value = false;
    toast('This device can’t play the music.');
  }
}
</script>

<style scoped>
.hymn-tune {
  /* Keep the staff and its button on one page of the book view. */
  break-inside: avoid;
  max-width: 34rem;
  margin: var(--space-3) auto var(--space-4);
  color: var(--ink);
}

.hymn-tune__staff :deep(.is-sung) {
  color: var(--accent);
  fill: var(--accent);
}

/* Plainsong is in notes without stems. */
.hymn-tune--chant .hymn-tune__staff :deep(.abcjs-stem) {
  display: none;
}

.hymn-tune__caption {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2) var(--space-3);
  margin-top: var(--space-2);
}

.hymn-tune__source {
  flex: 1 1 12rem;
  font-size: 0.8em;
  font-style: italic;
  color: var(--ink-soft);
}

.hymn-tune__name {
  font-style: normal;
}
</style>
