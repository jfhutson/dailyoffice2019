<template>
  <PaintedTitle
    v-if="line.picture"
    :picture="line.picture"
    :title="line.content"
    tag="h4"
    title-class="subheading"
    :followed="Boolean(argumentum)"
  >
    <PsalmArgumentum v-if="argumentum" :argumentum="argumentum" />
  </PaintedTitle>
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
import PaintedTitle from '@/components/PaintedTitle.vue';
import PsalmArgumentum from '@/components/PsalmArgumentum.vue';
import { argumentumFor } from '@/helpers/psalmArgumenta';

export default {
  name: 'Office SubHeading',
  components: { PaintedTitle, PsalmArgumentum },
  props: ['line'],
  computed: {
    // Only a psalm's incipit has a number (see markIncipits).
    argumentum() {
      return this.line.psalm ? argumentumFor(this.line.psalm) : null;
    },
  },
};
</script>
