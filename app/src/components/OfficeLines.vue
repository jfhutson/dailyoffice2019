<template>
  <div ref="root">
    <!-- What the reader has added to the office, at its place in either view -->
    <component
      :is="ChantedLines"
      v-if="ChantedLines && role !== 'off'"
      :modules="chantModules"
    >
      <template #after-line="{ module: moduleIndex, line: index }">
        <MyIntercessions
          v-if="intercessionsFollow(moduleIndex, index)"
          :date="intercessionsDate"
          :office="intercessionsOffice"
          :rubric="intercessionsRubric"
        />
        <OfficeHymn
          v-if="hymnFollows(moduleIndex, index)"
          :hymn="hymn"
          :rubric="hymnPlaceFor.rubric"
        />
      </template>
    </component>
    <template v-else>
      <div v-for="(module, moduleIndex) in shownModules" :key="module.name">
        <div
          v-for="(line, index) in module.lines"
          :key="`${index}-${line.content}`"
          :class="{
            'beside-initial': line.beside === 'text',
            'beside-initial-gloria': line.beside === 'gloria',
          }"
        >
          <OfficeLine
            :line="line"
            :drop-cap="module.dropCaps.has(index)"
            :woodcut="module.woodcuts.has(index)"
          />
          <MyIntercessions
            v-if="intercessionsFollow(moduleIndex, index)"
            :date="intercessionsDate"
            :office="intercessionsOffice"
            :rubric="intercessionsRubric"
          />
          <OfficeHymn
            v-if="hymnFollows(moduleIndex, index)"
            :hymn="hymn"
            :rubric="hymnPlaceFor.rubric"
          />
        </div>
        <MyIntercessions
          v-if="intercessionsFollow(moduleIndex, -1)"
          :date="intercessionsDate"
          :office="intercessionsOffice"
          :rubric="intercessionsRubric"
        />
        <OfficeHymn
          v-if="hymnFollows(moduleIndex, -1)"
          :hymn="hymn"
          :rubric="hymnPlaceFor.rubric"
        />
      </div>
    </template>
  </div>
</template>

<script setup>
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onErrorCaptured,
  onMounted,
  onUpdated,
  ref,
  shallowRef,
  watch,
} from 'vue';
import MyIntercessions from '@/components/MyIntercessions.vue';
import OfficeHymn from '@/components/OfficeHymn.vue';
import OfficeLine from '@/components/OfficeLine.vue';
import { role } from '@/chant/settings';
import { toast } from '@/ui/feedback';
import { notifyOnce } from '@/helpers/errorReporting';
import { displayState } from '@/helpers/displayPreferences';
import { intercessionsPlace } from '@/helpers/intercessions';
import { otherPrayersRubric } from '@/helpers/occasionalPrayers';
import {
  keepRoomBesideInitials,
  officeDropCapLines,
  officeWoodcutLines,
  withoutPaintedOpenings,
} from '@/helpers/dropCap';
import { markEngravedInitials } from '@/helpers/engravedInitials';
import { markCrossLines } from '@/helpers/signOfTheCross';
import { markPaintedTitles } from '@/helpers/paintedInitials';
import { markPrayerInitials } from '@/helpers/prayerInitials';
import { markIncipits } from '@/helpers/psalmArgumenta';
import {
  guessedDropCapLines,
  serverMarksNoDropCaps,
} from '@/helpers/dropCapFallback';
import { hymnPlace, officeHymnFor } from '@/helpers/officeHymns';

// Loads only when the reader turns chant on. Until it is ready, and if it
// can't be loaded or drawn, the ordinary office stays on the page.
const ChantedLines = shallowRef(null);
function chantFailed() {
  ChantedLines.value = null;
  toast.error({
    title: 'Chant could not be shown',
    message: 'Here is the office without it. Please try again later.',
  });
}
watch(
  role,
  async (chosen) => {
    if (chosen === 'off' || ChantedLines.value) return;
    try {
      const { default: component } = await import('@/chant/ChantedLines.vue');
      ChantedLines.value = component;
    } catch {
      chantFailed();
    }
  },
  { immediate: true }
);
onErrorCaptured((error) => {
  if (!ChantedLines.value || role.value === 'off') return;
  notifyOnce('chant-render', error, {}, { context: 'Chant' });
  chantFailed();
  return false;
});

/*
  The lines of an office, drawn with the book styles. Used by the office
  page and by the book reader.
*/
const props = defineProps({
  modules: { type: Array, default: () => [] },
  // The office's day. When given, the reader's own intercessions are shown
  // after the office's intercessions (see helpers/intercessions.js).
  intercessionsDate: { type: Date, default: null },
  // For a hymn, when the reader has chosen hymns: the office, its day, the
  // feast the calendar names for it, and which hymns ({ office, date, feast,
  // hymns }).
  hymnFor: { type: Object, default: null },
  // The office, as a key from OFFICES in helpers/intercessions.js, so each
  // item shows only in the offices chosen for it.
  intercessionsOffice: { type: String, default: null },
  // Whether the readings' headings tell where they come from, on hover or a
  // tap. Not in the book view, where a tap turns the page.
  readingSources: { type: Boolean, default: false },
});

// Where the reader's intercessions go (see intercessionsPlace).
const intercessionsWhere = computed(() => intercessionsPlace(props.modules));
const intercessionsAt = computed(() => intercessionsWhere.value.module);
const intercessionsLine = computed(() => intercessionsWhere.value.line);
const intercessionsRubric = computed(() =>
  otherPrayersRubric(props.modules, intercessionsWhere.value)
);

const moduleHeaded = (heading) =>
  props.modules.findIndex((module) => headingOf(module) === heading);

const hymnPlaceFor = computed(() => {
  const place = (props.hymnFor && hymnPlace(props.hymnFor.office)) || {};
  return place.without && moduleHeaded(place.after) < 0 ? place.without : place;
});

const hymn = computed(() =>
  props.hymnFor
    ? officeHymnFor(
        props.hymnFor.office,
        props.hymnFor.date,
        props.hymnFor.feast,
        props.hymnFor.hymns
      )
    : null
);

function headingOf(module) {
  const heading = (module?.lines || []).find(
    (line) => line.line_type === 'heading'
  );
  return heading ? String(heading.content).trim() : '';
}

const NO_DROP_CAPS = new Set();

// TEST SITE ONLY (see helpers/dropCapFallback.js): where the server sends no
// drop-cap marks, find the openings in the app.
const guessDropCaps = computed(() => serverMarksNoDropCaps(props.modules));
function withGuesses(opening, lines, name) {
  if (!guessDropCaps.value) return opening;
  return new Set([...opening, ...guessedDropCapLines(lines, name)]);
}

// Speaker lines are for the audio only. With initials on, each psalm,
// canticle, prayer and set of versicles opens with one (see
// helpers/dropCap.js): a woodcut initial for each psalm, reading, canticle,
// creed, confession and run of prayers, a Lombardic one for the rest. In
// color, painted letters take their places, and psalms, canticles and some
// prayers open with a painted scene. In black and white, engravings open all
// of these. With woodcuts, no text has a picture.
const shownModules = computed(() => {
  const style = displayState.initialStyle;
  const markPictures =
    style === 'black' ? markEngravedInitials : markPrayerInitials;
  const shown = props.modules.map((module) => {
    const spoken = markIncipits(
      markCrossLines(
        module.lines
          .filter((l) => l.line_type !== 'speaker')
          .map((l) =>
            l.source && !props.readingSources ? { ...l, source: null } : l
          ),
        module.name
      )
    );
    const lines =
      displayState.dropCaps && style === 'color'
        ? markPaintedTitles(spoken)
        : spoken;
    return {
      name: module.name,
      title: module.title,
      lines,
      dropCaps: displayState.dropCaps
        ? withoutPaintedOpenings(
            withGuesses(officeDropCapLines(lines), lines, module.name),
            lines,
            module.painted
          )
        : NO_DROP_CAPS,
    };
  });
  const woodcuts = officeWoodcutLines(
    shown.map(({ name, lines, dropCaps }) => ({
      name,
      lines,
      openings: dropCaps,
    }))
  );
  return shown.map((module, index) => ({
    ...markPictures(module),
    woodcuts: displayState.dropCaps ? woodcuts[index] : NO_DROP_CAPS,
  }));
});

// The office hymn goes in the section where the Prayer Book allows a hymn:
// right after its rubric where the office text has one ("A hymn or anthem
// may be sung"), otherwise at the end of the section. Without that section
// it ends the one before the Great Litany.
const hymnAt = computed(() => {
  const { after, before, inModule } = hymnPlaceFor.value;
  if (inModule) return props.modules.findIndex(({ name }) => name === inModule);
  if (before) return moduleHeaded(before) - 1;
  return after ? moduleHeaded(after) : -1;
});

const hymnLine = computed(() => {
  const module = props.modules[hymnAt.value];
  const rubric = hymnPlaceFor.value.afterRubric;
  if (!module || !rubric) return -1;
  return (module.lines || [])
    .filter((line) => line.line_type !== 'speaker')
    .findIndex(
      (line) =>
        line.line_type === 'rubric' &&
        String(line.content).trim().startsWith(rubric)
    );
});

// Whether the reader's intercessions, or the hymn, come after this line (-1
// for the end of the section).
const intercessionsFollow = (module, line) =>
  Boolean(props.intercessionsDate) &&
  module === intercessionsAt.value &&
  line === intercessionsLine.value;
const hymnFollows = (module, line) =>
  Boolean(hymn.value) && module === hymnAt.value && line === hymnLine.value;

// For chant, each line carries its place and its initial, since the chant
// view regroups the lines around their staves.
const chantModules = computed(() =>
  shownModules.value.map(({ name, lines, dropCaps, woodcuts }) => ({
    name,
    lines: lines.map((line, index) => ({
      ...line,
      place: index,
      dropCap: dropCaps.has(index),
      woodcut: woodcuts.has(index),
    })),
  }))
);

// Lines beside an initial make room for it (see helpers/dropCap.js).
const root = ref(null);
let initials = null;
onMounted(() => {
  initials = keepRoomBesideInitials(root.value);
});
onUpdated(() => nextTick(() => initials?.arrange()));
onBeforeUnmount(() => initials?.stop());
</script>
