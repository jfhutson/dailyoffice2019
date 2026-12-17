<template>
  <div class="row">
    <div class="column left">
      <p class="rubric">
        <em><small>Officiant</small></em>
      </p>
    </div>
    <div class="column right">
      <span :data-line-id="line.id"></span>
      <p :class="{ 'drop-cap': dropCap, 'drop-cap--dialogue': dropCap }">
        <SignedText :text="line.content" />
      </p>
    </div>
  </div>
</template>

<script>
// @ is an alias to /src
import SignedText from '@/components/SignedText.vue';

export default {
  name: 'Office Leader Dialogue',
  components: { SignedText },
  // dropCap: this versicle opens the preces, suffrages… (see OfficeLines.vue).
  props: ['line', 'dropCap'],
};
</script>
