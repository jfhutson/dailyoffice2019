<template>
  <div v-if="argumentum" class="psalm-incipit">
    <h4 class="subheading">{{ line.content }}</h4>
    <PsalmArgumentum :argumentum="argumentum" />
  </div>
  <h4
    v-else
    class="subheading"
    :class="{ 'psalm-section': line.psalm_section }"
  >
    {{ line.content }}
  </h4>
</template>

<script>
// @ is an alias to /src
import PsalmArgumentum from '@/components/PsalmArgumentum.vue';
import { argumentumFor } from '@/helpers/psalmArgumenta';

export default {
  name: 'Office SubHeading',
  components: { PsalmArgumentum },
  props: ['line'],
  computed: {
    // Only a psalm's incipit has a number (see markIncipits).
    argumentum() {
      return this.line.psalm ? argumentumFor(this.line.psalm) : null;
    },
  },
};
</script>
