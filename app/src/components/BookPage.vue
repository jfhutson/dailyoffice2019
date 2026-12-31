<template>
  <div :class="inline ? 'book-page-line' : 'book-page'">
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
  The page of the printed book where a text stands, set small: at the right of
  its heading, or `inline` on a line of its own (styles/book.css). It opens that
  page of the official PDF.
*/
defineProps({
  page: { type: Number, required: true },
  heading: { type: String, required: true },
  inline: { type: Boolean, default: false },
});
</script>
