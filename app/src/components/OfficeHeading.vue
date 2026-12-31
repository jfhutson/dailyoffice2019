<template>
  <BookPage
    v-if="line.book_page"
    :page="line.book_page"
    :heading="line.content"
  />
  <h2>{{ line.content }}</h2>
</template>

<script>
// @ is an alias to /src
import BookPage from '@/components/BookPage.vue';

export default {
  name: 'Office Heading',
  components: { BookPage },
  props: ['line'],
};
</script>
