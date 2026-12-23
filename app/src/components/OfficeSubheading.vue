<template>
  <div v-if="argumenta.length" class="psalm-incipit">
    <h4 class="subheading">{{ line.content }}</h4>
    <PsalmArgumenta :entries="argumenta" />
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
import PsalmArgumenta from '@/components/PsalmArgumenta.vue';
import { argumentaFor } from '@/helpers/psalmArgumenta';

export default {
  name: 'Office SubHeading',
  components: { PsalmArgumenta },
  props: ['line'],
  computed: {
    // Only a psalm's incipit has a number (see markIncipits).
    argumenta() {
      return this.line.psalm ? argumentaFor(this.line.psalm) : [];
    },
  },
};
</script>
