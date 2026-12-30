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
      class="verse-number"
      :class="{ 'drop-cap-number': dropCap || line.initial }"
      >{{ line.preface }}&nbsp;</sup
    >
    <template v-if="chant"
      ><ChantText :segments="chant" /><template v-if="asterisk"
        >&nbsp;<span class="verse-asterisk">*</span></template
      ></template
    >
    <slot v-else
      ><template v-if="segments"
        ><template
          v-for="(segment, index) in segments"
          :key="`${index}-${segment.t}`"
          ><em v-if="segment.em"><SignedText :text="segment.t" /></em
          ><SignedText v-else :text="segment.t" /></template
      ></template>
      <VerseText v-else :content="shown"
    /></slot>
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
      class="verse-number"
      :class="{ 'drop-cap-number': dropCap || line.initial }"
      >{{ line.preface }}</sup
    >{{ ' ' }}<slot><VerseText :content="shown" /></slot>
  </p>
</template>

<script>
// @ is an alias to /src
import ChantText from '@/components/ChantText.vue';
import PrayerInitial from '@/components/PrayerInitial.vue';
import SignedText from '@/components/SignedText.vue';
import VerseText from '@/components/VerseText.vue';
import { displayState } from '@/helpers/displayPreferences';
import { paintedLetter } from '@/helpers/paintedLetters';
import { CROSS, shownContent } from '@/helpers/signOfTheCross';

export default {
  name: 'Office Leader',
  components: { ChantText, PrayerInitial, SignedText, VerseText },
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
    // A collect's words with its italics, and with the ✠ if it has one.
    segments() {
      const { segments, content } = this.line;
      if (!segments || this.shown === content) return segments;
      let at = this.shown.indexOf(CROSS);
      return segments.map(({ t, em }) => {
        const here = at >= 0 && at < t.length;
        const text = here ? `${t.slice(0, at)}${CROSS} ${t.slice(at)}` : t;
        at = here ? -1 : at - t.length;
        return { t: text, em };
      });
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
