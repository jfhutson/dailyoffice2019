<template>
  <span :data-line-id="line.id"></span>
  <div class="row">
    <div class="column left">
      <p class="rubric">
        <em><small>People</small></em>
      </p>
    </div>
    <div class="column right">
      <p
        :class="{ 'drop-cap': dropCap, 'drop-cap--dialogue': dropCap }"
        v-bind="painted"
      >
        <strong
          ><slot><SignedText :text="shown" /></slot
        ></strong>
      </p>
    </div>
  </div>
</template>

<script>
// @ is an alias to /src
import SignedText from '@/components/SignedText.vue';
import { paintedLetter } from '@/helpers/paintedLetters';
import { shownContent } from '@/helpers/signOfTheCross';

export default {
  name: 'Office Leader Dialogue',
  components: { SignedText },
  // dropCap: this response opens a set of versicles (see OfficeLines.vue).
  props: ['line', 'dropCap'],
  computed: {
    // With ✠ where the sign of the cross is made, when the reader wants it.
    shown() {
      return shownContent(this.line);
    },
    // A painted first letter, in color
    painted() {
      return this.dropCap ? paintedLetter(this.line.content) : null;
    },
  },
};
</script>
