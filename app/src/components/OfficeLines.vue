<template>
  <div v-for="(module, moduleIndex) in modules" :key="module.name">
    <div
      v-for="(line, index) in module.lines.filter(
        (l) => l.line_type !== 'speaker'
      )"
      :key="`${index}-${line.content}`"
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
      />
      <OfficeLeaderDialogue
        v-if="line.line_type === 'leader_dialogue'"
        :line="line"
      />
      <OfficeCongregation
        v-if="line.line_type === 'congregation'"
        :line="line"
      />
      <OfficeCongregationDialogue
        v-if="line.line_type === 'congregation_dialogue'"
        :line="line"
      />
      <OfficeRubric v-if="line.line_type === 'rubric'" :line="line" />
      <OfficeSpacer v-if="line.line_type === 'spacer'" />
      <OfficeHymn
        v-if="hymn && moduleIndex === hymnAt && index === hymnLine"
        :hymn="hymn"
        :rubric="hymnPlaceFor.rubric"
      />
    </div>
    <OfficeHymn
      v-if="hymn && moduleIndex === hymnAt && hymnLine === -1"
      :hymn="hymn"
      :rubric="hymnPlaceFor.rubric"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue';
import OfficeCitation from '@/components/OfficeCitation.vue';
import OfficeCongregation from '@/components/OfficeCongregation.vue';
import OfficeCongregationDialogue from '@/components/OfficeCongregationDialogue.vue';
import OfficeHTML from '@/components/OfficeHTML.vue';
import OfficeHeading from '@/components/OfficeHeading.vue';
import OfficeHymn from '@/components/OfficeHymn.vue';
import OfficeLeader from '@/components/OfficeLeader.vue';
import OfficeLeaderDialogue from '@/components/OfficeLeaderDialogue.vue';
import OfficeRubric from '@/components/OfficeRubric.vue';
import OfficeSpacer from '@/components/OfficeSpacer.vue';
import OfficeSubheading from '@/components/OfficeSubheading.vue';
import { hymnPlace, officeHymnFor, officeHymns } from '@/helpers/officeHymns';

/*
  The lines of an office, drawn with the book styles. Used by the office
  page and by the book reader.
*/
const props = defineProps({
  modules: { type: Array, default: () => [] },
  // The office, its day, and the feast the calendar names for it ({ office,
  // date, feast }), for the office hymn when the reader has turned hymns on.
  // Left out where there is no office hymn.
  hymnFor: { type: Object, default: null },
});

const moduleHeaded = (heading) =>
  props.modules.findIndex((module) => headingOf(module) === heading);

const hymnPlaceFor = computed(() => {
  const place = (props.hymnFor && hymnPlace(props.hymnFor.office)) || {};
  return place.without && moduleHeaded(place.after) < 0 ? place.without : place;
});

const hymn = computed(() =>
  officeHymns.show && props.hymnFor
    ? officeHymnFor(
        props.hymnFor.office,
        props.hymnFor.date,
        props.hymnFor.feast
      )
    : null
);

function headingOf(module) {
  const heading = (module?.lines || []).find(
    (line) => line.line_type === 'heading'
  );
  return heading ? String(heading.content).trim() : '';
}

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
</script>
