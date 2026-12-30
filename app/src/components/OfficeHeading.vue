<template>
  <h2 v-if="line.source">
    <ReadingSource :title="line.content" :source="line.source" />
  </h2>
  <h2 v-else>{{ line.content }}</h2>
</template>

<script>
// @ is an alias to /src
import ReadingSource from '@/components/ReadingSource.vue';

export default {
  name: 'Office Heading',
  components: { ReadingSource },
  props: ['line'],
};
</script>
