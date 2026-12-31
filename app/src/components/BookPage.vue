<template>
  <div class="book-page">
    <a
      :href="bookPageUrl(page)"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="`${heading}: page ${page} of the Book of Common Prayer 2019 (PDF)`"
      :title="`Page ${page} of the Book of Common Prayer (2019)`"
      >p.&nbsp;{{ page }}</a
    >
  </div>
</template>

<script setup>
import { bookPageUrl } from '@/helpers/bookPages';

/*
  The page of the printed book where a heading's text stands, set small at the
  right of the heading (.book-page in styles/book.css). It opens that page of the official PDF.
*/
defineProps({
  page: { type: Number, required: true },
  heading: { type: String, required: true },
});
</script>
