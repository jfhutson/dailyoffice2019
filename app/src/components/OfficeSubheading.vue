<template>
  <BookPage
    v-if="line.book_page"
    :page="line.book_page"
    :heading="line.content"
  />
  <PaintedTitle
    v-if="line.picture || argumentum"
    :picture="line.picture"
    :title="line.content"
    tag="h4"
    title-class="subheading"
    :followed="Boolean(argumentum)"
  >
    <PsalmArgumentum v-if="argumentum" :argumentum="argumentum" />
  </PaintedTitle>
  <PsalmSection
    v-else-if="line.psalm_section"
    :letter="line.content"
    :section="line.section"
  />
  <h4 v-else class="subheading">
    {{ line.content }}
  </h4>
</template>

<script>
// @ is an alias to /src
import BookPage from '@/components/BookPage.vue';
import PaintedTitle from '@/components/PaintedTitle.vue';
import PsalmArgumentum from '@/components/PsalmArgumentum.vue';
import PsalmSection from '@/components/PsalmSection.vue';
import { argumentumFor } from '@/helpers/psalmArgumenta';

export default {
  name: 'Office SubHeading',
  components: { BookPage, PaintedTitle, PsalmArgumentum, PsalmSection },
  props: ['line'],
  computed: {
    // Only a psalm's incipit has a number (see markIncipits).
    argumentum() {
      return this.line.psalm ? argumentumFor(this.line.psalm) : null;
    },
  },
};
</script>
