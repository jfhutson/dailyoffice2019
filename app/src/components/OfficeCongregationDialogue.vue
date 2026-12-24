<template>
  <span :data-line-id="line.id"></span>
  <div class="row">
    <div class="column left">
      <p class="rubric">
        <em><small>People</small></em>
      </p>
    </div>
    <div class="column right">
      <p :class="{ 'drop-cap': dropCap, 'drop-cap--dialogue': dropCap }">
        <strong><SignedText :text="shown" /></strong>
      </p>
    </div>
  </div>
</template>

<script>
// @ is an alias to /src
import SignedText from '@/components/SignedText.vue';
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
  },
};
</script>
