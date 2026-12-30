<template>
  <div ref="root">
    <div v-for="(module, moduleIndex) in shownModules" :key="module.name">
      <div
        v-for="(line, index) in module.lines"
        :key="`${index}-${line.content}`"
        :class="{
          'beside-initial': line.beside === 'text',
          'beside-initial-gloria': line.beside === 'gloria',
        }"
      >
        <OfficeHeading v-if="line.line_type === 'heading'" :line="line" />
        <OfficeSubheading v-if="line.line_type === 'subheading'" :line="line" />
        <OfficeCitation v-if="line.line_type === 'citation'" :line="line" />
        <OfficeHTML
          v-if="line.line_type === 'html' || line.line_type === 'audio'"
          :line="line"
        />
        <OfficeLeader
          v-if="line.line_type === 'leader' || line.line_type === 'reader'"
          :line="line"
          :drop-cap="module.dropCaps.has(index)"
          :woodcut="module.woodcuts.has(index)"
        />
        <OfficeLeaderDialogue
          v-if="line.line_type === 'leader_dialogue'"
          :line="line"
          :drop-cap="module.dropCaps.has(index)"
        />
        <OfficeCongregation
          v-if="line.line_type === 'congregation'"
          :line="line"
          :drop-cap="module.dropCaps.has(index)"
          :woodcut="module.woodcuts.has(index)"
        />
        <OfficeCongregationDialogue
          v-if="line.line_type === 'congregation_dialogue'"
          :line="line"
          :drop-cap="module.dropCaps.has(index)"
        />
        <OfficeRubric v-if="line.line_type === 'rubric'" :line="line" />
        <OfficeSpacer v-if="line.line_type === 'spacer'" />
        <MyIntercessions
          v-if="
            intercessionsDate &&
            moduleIndex === intercessionsAt &&
            index === intercessionsLine
          "
          :date="intercessionsDate"
          :office="intercessionsOffice"
        />
      </div>
      <MyIntercessions
        v-if="
          intercessionsDate &&
          moduleIndex === intercessionsAt &&
          intercessionsLine === -1
        "
        :date="intercessionsDate"
        :office="intercessionsOffice"
      />
    </div>
  </div>
</template>

<script setup>
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  onUpdated,
  ref,
} from 'vue';
import OfficeCitation from '@/components/OfficeCitation.vue';
import OfficeCongregation from '@/components/OfficeCongregation.vue';
import OfficeCongregationDialogue from '@/components/OfficeCongregationDialogue.vue';
import OfficeHTML from '@/components/OfficeHTML.vue';
import OfficeHeading from '@/components/OfficeHeading.vue';
import MyIntercessions from '@/components/MyIntercessions.vue';
import OfficeLeader from '@/components/OfficeLeader.vue';
import OfficeLeaderDialogue from '@/components/OfficeLeaderDialogue.vue';
import OfficeRubric from '@/components/OfficeRubric.vue';
import OfficeSpacer from '@/components/OfficeSpacer.vue';
import OfficeSubheading from '@/components/OfficeSubheading.vue';
import { displayState } from '@/helpers/displayPreferences';
import {
  keepRoomBesideInitials,
  officeDropCapLines,
  officeWoodcutLines,
  withoutPaintedOpenings,
} from '@/helpers/dropCap';
import { markEngravedInitials } from '@/helpers/engravedInitials';
import { markPaintedTitles } from '@/helpers/paintedInitials';
import { markPrayerInitials } from '@/helpers/prayerInitials';

/*
  The lines of an office, drawn with the book styles. Used by the office
  page and by the book reader.
*/
const props = defineProps({
  modules: { type: Array, default: () => [] },
  // The office's day. When given, the reader's own intercessions are shown
  // after the office's intercessions (see helpers/intercessions.js).
  intercessionsDate: { type: Date, default: null },
  // The office, as a key from OFFICES in helpers/intercessions.js, so each
  // item shows only in the offices chosen for it.
  intercessionsOffice: { type: String, default: null },
});

// Where the reader's intercessions go: in Intercessions, Thanksgivings, and
// Praise (Morning and Evening Prayer), right after "The Officiant may invite
// the People to offer intercessions and thanksgivings"; at the end of the
// Intercessions of Family Prayer; and after the Great Litany when it is said
// in their place, but before the Prayer of St. John Chrysostom and the Grace
// that may end it. Midday Prayer and Compline have no such section; there the
// list goes after the collects, where the Prayer Book allows free
// intercessions, that is at the end of the section before the Nunc Dimittis
// (Compline) or the Dismissal (Midday Prayer).

// Module names, which stay the same in every language.
const INTERCESSIONS_MODULE = 'Intercessions, Thanksgivings, and Praise';
const LITANY_MODULE = 'Great Litany';
const AFTER_COLLECTS_BEFORE = ['Nunc Dimittis', 'Conclusion'];
// Family Prayer's modules have no names of their own: its section is found by
// its heading, in each language (site/office/api/translations.py).
const INTERCESSION_HEADINGS = [
  'Intercessions, Thanksgivings, and Praise',
  'Intercessions',
  'Intercesiones',
  '代禱',
];
const LITANY_HEADINGS = ['The Great Litany', 'The Supplication'];
// The rubrics that open the closing prayers of the Litany and Supplication,
// in English and Spanish (there is no Chinese text; the English is used).
const LITANY_ENDING =
  /^The Officiant may add other prayers, and may end the Litany|^The Supplication may end here|^El Oficiante puede agregar otras oraciones|^La Súplica puede terminar aquí/;

function headingOf(module) {
  const heading = (module?.lines || []).find(
    (line) => line.line_type === 'heading'
  );
  return heading ? String(heading.content).trim() : '';
}

const isIntercessions = (module) =>
  module?.name === INTERCESSIONS_MODULE ||
  INTERCESSION_HEADINGS.includes(headingOf(module));
const isLitany = (module) =>
  module?.name === LITANY_MODULE || LITANY_HEADINGS.includes(headingOf(module));

const intercessionsAt = computed(() => {
  const at = props.modules.findIndex(isIntercessions);
  if (at !== -1) return at;
  // Not findLastIndex, which iPhones lack before iOS 15.4.
  const litany = props.modules.map(isLitany).lastIndexOf(true);
  if (litany !== -1) return litany;
  for (const name of AFTER_COLLECTS_BEFORE) {
    const next = props.modules.findIndex((module) => module?.name === name);
    if (next > 0) return next - 1;
  }
  return -1;
});

// The line it follows within that section (counted as drawn, without the
// audio's speaker lines), or -1 for the end of the section.
const intercessionsLine = computed(() => {
  const module = props.modules[intercessionsAt.value];
  if (!module) return -1;
  const lines = (module.lines || []).filter(
    (line) => line.line_type !== 'speaker'
  );
  const rubricAt = (test) =>
    lines.findIndex(
      (line) => line.line_type === 'rubric' && test(String(line.content).trim())
    );
  // The section's first rubric invites the People to offer intercessions.
  if (isIntercessions(module)) return rubricAt(() => true);
  const ending = rubricAt((content) => LITANY_ENDING.test(content));
  return ending > 0 ? ending - 1 : -1;
});

const NO_DROP_CAPS = new Set();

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
    const spoken = module.lines.filter((l) => l.line_type !== 'speaker');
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
            officeDropCapLines(lines),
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

// Lines beside an initial make room for it (see helpers/dropCap.js).
const root = ref(null);
let initials = null;
onMounted(() => {
  initials = keepRoomBesideInitials(root.value);
});
onUpdated(() => nextTick(() => initials?.arrange()));
onBeforeUnmount(() => initials?.stop());
</script>
