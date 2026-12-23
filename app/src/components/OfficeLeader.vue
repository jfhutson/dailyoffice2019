<template>
  <span :data-line-id="line.id"></span>
  <p
    v-if="!line.extra_space_before"
    :class="[
      indentClass,
      { 'drop-cap': dropCap, 'drop-cap--woodcut': dropCap && woodcut },
    ]"
  >
    <sup
      v-if="line.preface"
      class="verse-number"
      :class="{ 'drop-cap-number': dropCap }"
      >{{ line.preface }}&nbsp;</sup
    >
    <template v-if="chant"
      ><ChantText :segments="chant" /><template v-if="asterisk"
        >&nbsp;<span class="verse-asterisk">*</span></template
      ></template
    >
    <VerseText v-else :content="shown" />
  </p>
  <p
    v-if="line.extra_space_before"
    class="extra-space-before"
    :class="[
      indentClass,
      { 'drop-cap': dropCap, 'drop-cap--woodcut': dropCap && woodcut },
    ]"
  >
    <sup
      v-if="line.preface"
      class="verse-number"
      :class="{ 'drop-cap-number': dropCap }"
      >{{ line.preface }}</sup
    >{{ ' ' }}<VerseText :content="shown" />
  </p>
</template>

<script>
// @ is an alias to /src
import ChantText from '@/components/ChantText.vue';
import VerseText from '@/components/VerseText.vue';
import { displayState } from '@/helpers/displayPreferences';
import { shownContent } from '@/helpers/signOfTheCross';

export default {
  name: 'Office Leader',
  components: { ChantText, VerseText },
  // dropCap: this line opens a psalm, canticle, prayer… (see OfficeLines.vue);
  // woodcut: it opens a psalm, with a woodcut initial.
  props: ['line', 'dropCap', 'woodcut'],
  computed: {
    // Psalm lines carry plainsong pointing when the verse has been pointed.
    chant() {
      return displayState.chantMode && this.line.chant ? this.line.chant : null;
    },
    // The words, with ✠ where the sign of the cross is made, when the reader
    // has "Sign of the cross" on (helpers/signOfTheCross.js).
    shown() {
      return shownContent(this.line);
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
