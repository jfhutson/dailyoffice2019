<template>
  <PrayerInitial v-if="line.initial" :line="line" />
  <span :data-line-id="line.id"></span>
  <p
    :class="[
      indentClass,
      { 'drop-cap': dropCap, 'drop-cap--woodcut': dropCap && woodcut },
    ]"
    v-bind="painted"
  >
    <sup
      v-if="line.preface"
      class="verse-number"
      :class="{ 'drop-cap-number': dropCap || line.initial }"
      >{{ line.preface }}&nbsp;</sup
    >
    <strong v-if="chant"
      ><ChantText :segments="chant" /><template v-if="asterisk"
        >&nbsp;<span class="verse-asterisk">*</span></template
      ></strong
    >
    <strong v-else
      ><slot><VerseText :content="shown" /></slot
    ></strong>
  </p>
</template>

<script>
// @ is an alias to /src
import ChantText from '@/components/ChantText.vue';
import PrayerInitial from '@/components/PrayerInitial.vue';
import VerseText from '@/components/VerseText.vue';
import { displayState } from '@/helpers/displayPreferences';
import { paintedLetter } from '@/helpers/paintedLetters';
import { shownContent } from '@/helpers/signOfTheCross';

export default {
  name: 'Office Congregation',
  components: { ChantText, PrayerInitial, VerseText },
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
    // The words, with ✠ where the sign of the cross is made, when the reader
    // has "Sign of the cross" on (helpers/signOfTheCross.js).
    shown() {
      // Before a prayer's letter, PrayerInitial draws the ✠.
      return shownContent(this.line, { opening: !this.line.initial });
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
