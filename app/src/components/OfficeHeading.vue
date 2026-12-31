<template>
  <BookPage
    v-if="line.book_page"
    :page="line.book_page"
    :heading="line.content"
  />
  <PaintedTitle
    v-if="line.picture"
    :picture="line.picture"
    :title="line.content"
    tag="h2"
  />
  <h2 v-else-if="line.source">
    <ReadingSource :title="line.content" :source="line.source" />
  </h2>
  <h2 v-else v-html="line.content" />
</template>

<script>
// @ is an alias to /src
import BookPage from '@/components/BookPage.vue';
import PaintedTitle from '@/components/PaintedTitle.vue';
import ReadingSource from '@/components/ReadingSource.vue';

export default {
  name: 'Office Heading',
  components: { BookPage, PaintedTitle, ReadingSource },
  props: ['line'],
};
</script>
