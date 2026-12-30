<template>
  <div v-for="(module, moduleIndex) in shownModules" :key="module.name">
    <div
      v-for="(line, index) in module.lines"
      :key="`${index}-${line.content}`"
    >
      <OfficeNote
        v-if="notes[moduleIndex]?.[index]"
        :key="notes[moduleIndex][index].id"
        :note="notes[moduleIndex][index]"
      />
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
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import OfficeCitation from '@/components/OfficeCitation.vue';
import OfficeCongregation from '@/components/OfficeCongregation.vue';
import OfficeCongregationDialogue from '@/components/OfficeCongregationDialogue.vue';
import OfficeHTML from '@/components/OfficeHTML.vue';
import OfficeHeading from '@/components/OfficeHeading.vue';
import OfficeLeader from '@/components/OfficeLeader.vue';
import OfficeLeaderDialogue from '@/components/OfficeLeaderDialogue.vue';
import OfficeNote from '@/components/OfficeNote.vue';
import OfficeRubric from '@/components/OfficeRubric.vue';
import OfficeSpacer from '@/components/OfficeSpacer.vue';
import OfficeSubheading from '@/components/OfficeSubheading.vue';
import { notesForModules } from '@/helpers/commentaryNotes';
import { displayState } from '@/helpers/displayPreferences';

/*
  The lines of an office, drawn with the book styles. Used by the office
  page and by the book reader.
*/
const props = defineProps({
  modules: { type: Array, default: () => [] },
  // Whether commentary notes may show, when the reader has turned them on.
  // Not in the book view, where a tap turns the page.
  commentary: { type: Boolean, default: false },
});

// Speaker lines are for the audio only.
const shownModules = computed(() =>
  props.modules.map((module) => ({
    name: module.name,
    lines: module.lines.filter((l) => l.line_type !== 'speaker'),
  }))
);

const notes = computed(() =>
  props.commentary && displayState.commentaryNotes
    ? notesForModules(shownModules.value)
    : []
);
</script>
