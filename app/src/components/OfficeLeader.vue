<template>
  <PrayerInitial v-if="line.initial" :line="line" />
  <span :data-line-id="line.id"></span>
  <p
    v-if="!line.extra_space_before"
    :class="[
      indentClass,
      { 'drop-cap': dropCap, 'drop-cap--woodcut': dropCap && woodcut },
    ]"
    v-bind="painted"
  >
    <sup
      v-if="line.preface"
      :class="{ 'drop-cap-number': dropCap || line.initial }"
      >{{ line.preface }}&nbsp;</sup
    >
    <template v-if="chant"
      ><ChantText :segments="chant" /><template v-if="asterisk"
        >&nbsp;*</template
      ></template
    >
    <template v-else>{{
      line.content.replace(' *', '*').replace('*', '&nbsp;*')
    }}</template>
  </p>
  <p
    v-if="line.extra_space_before"
    class="extra-space-before"
    :class="[
      indentClass,
      { 'drop-cap': dropCap, 'drop-cap--woodcut': dropCap && woodcut },
    ]"
    v-bind="painted"
  >
    <sup
      v-if="line.preface"
      :class="{ 'drop-cap-number': dropCap || line.initial }"
      >{{ line.preface }}</sup
    >
    {{ line.content.replace(' *', '*').replace('*', '&nbsp;*') }}
  </p>
</template>

<script>
// @ is an alias to /src
import ChantText from '@/components/ChantText.vue';
import PrayerInitial from '@/components/PrayerInitial.vue';
import { displayState } from '@/helpers/displayPreferences';
import { paintedLetter } from '@/helpers/paintedLetters';

export default {
  name: 'Office Leader',
  components: { ChantText, PrayerInitial },
  // dropCap: this line opens a psalm, canticle, prayer… (see OfficeLines.vue);
  // woodcut: it opens a psalm, with a woodcut initial.
  props: ['line', 'dropCap', 'woodcut'],
  computed: {
    // A painted first letter, in color
    painted() {
      return this.dropCap ? paintedLetter(this.line.content) : null;
    },
    // Psalm lines carry plainsong pointing when the verse has been pointed.
    chant() {
      return displayState.chantMode && this.line.chant ? this.line.chant : null;
    },
    asterisk() {
      return this.line.content.includes('*');
    },
    indentClass() {
      if (!this.line.indented) {
        return '';
      }
      return this.line.indented;
    },
  },
};
</script>

<style>
.extra-space-before {
  margin-top: 0.7em;
}
</style>
