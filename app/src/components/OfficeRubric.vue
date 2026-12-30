<template>
  <p class="rubric">
    <em v-if="linked"
      >{{ linked.before
      }}<router-link :to="OCCASIONAL_PRAYERS_PATH">{{
        linked.link
      }}</router-link
      >{{ linked.after }}</em
    >
    <em v-else>{{ line.content }}</em>
  </p>
</template>

<script setup>
/*
  A rubric. Where it allows other prayers, its words for them link to the
  Prayer Book's Occasional Prayers (helpers/occasionalPrayers.js).
*/
import { computed } from 'vue';
import {
  linkedRubric,
  OCCASIONAL_PRAYERS_PATH,
} from '@/helpers/occasionalPrayers';

const props = defineProps({ line: { type: Object, required: true } });

const linked = computed(() => linkedRubric(props.line.content));
</script>
