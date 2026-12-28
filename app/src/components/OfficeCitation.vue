<template>
  <h5>
    <a
      v-if="line.source_url"
      :href="line.source_url"
      target="_blank"
      rel="noopener noreferrer"
      >{{ line.content }}</a
    ><template v-else>{{ line.content }}</template>
  </h5>
</template>

<script>
// @ is an alias to /src

export default {
  name: 'Office Citation',
  components: {},
  props: ['line'],
};
</script>
