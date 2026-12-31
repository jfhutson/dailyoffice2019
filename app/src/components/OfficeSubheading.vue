<template>
  <BookPage
    v-if="line.book_page"
    :page="line.book_page"
    :heading="line.content"
  />
  <h4 class="subheading" :class="{ 'psalm-section': line.psalm_section }">
    {{ line.content }}
  </h4>
</template>

<script>
// @ is an alias to /src
import BookPage from '@/components/BookPage.vue';

export default {
  name: 'Office SubHeading',
  components: { BookPage },
  props: ['line'],
};
</script>
