<template>
  <h2 v-html="line.content" />
</template>

<script>
// @ is an alias to /src

export default {
  name: 'Office Heading',
  components: {},
  props: ['line'],
};
</script>
