<template>
  <section
    v-if="cycle"
    class="my-intercessions"
    aria-labelledby="acna-cycle-title"
  >
    <h4 id="acna-cycle-title" class="subheading">ACNA Cycle of Prayer</h4>
    <p>{{ cycle }}</p>
    <p>{{ ACNA_CYCLE_PRAYER }}</p>
  </section>
  <section
    v-if="diocese"
    class="my-intercessions"
    aria-labelledby="diocese-cycle-title"
  >
    <h4 id="diocese-cycle-title" class="subheading">
      {{ diocese.title }}
    </h4>
    <p>{{ diocese.bidding }}</p>
    <p>{{ diocese.prayer.replace(AMEN, '') }}</p>
    <p v-if="AMEN.test(diocese.prayer)"><strong>Amen.</strong></p>
  </section>
  <section
    v-if="
      part !== 'cycles' &&
      intercessions.show &&
      (due.length || !intercessions.items.length)
    "
    class="my-intercessions"
    aria-label="My intercessions"
  >
    <template v-if="due.length">
      <h4 class="subheading">My intercessions</h4>
      <ul class="my-intercessions__list">
        <li v-for="item in due" :key="item.id">
          {{ item.name }}
          <span v-if="item.note" class="my-intercessions__note">{{
            item.note
          }}</span>
        </li>
      </ul>
      <p class="rubric">
        <router-link to="/intercessions">Edit my list</router-link>
      </p>
    </template>
    <p v-else class="rubric">
      Keep a list of people and needs to pray for here.
      <router-link to="/intercessions">Start a list</router-link>
    </p>
  </section>
</template>

<script setup>
/*
  The reader's own intercessions, under the office's Intercessions,
  Thanksgivings, and Praise: those due on the office's day and chosen for
  this office, or an invitation to start a list. See helpers/intercessions.js.
  The ACNA Cycle of Prayer (helpers/acnaCycle.js) and then a diocese's
  (helpers/dioceseCycles.js) come before them when they are turned on.

  They are set as the office is: its subheadings, prayers and rubrics
  (book.css), with no box around them.

  An attribute names the section, not hidden text (.visually-hidden): in Safari,
  the book view can leave pages blank around text positioned that way.
*/
import { computed } from 'vue';

import { ACNA_CYCLE_PRAYER, acnaCycleFor } from '@/helpers/acnaCycle';
import { dioceseCycleFor } from '@/helpers/dioceseCycles';
import { dueOn, intercessions } from '@/helpers/intercessions';

// Said by all, on a line of its own, as after the office's collects.
const AMEN = /\s*Amen\.$/;

const props = defineProps({
  // The office's day: decides which weekday's names are shown.
  date: { type: Date, default: null },
  // The office (a key from OFFICES): leaves out items chosen for other offices.
  office: { type: String, default: null },
  // 'cycles' or 'list': the occasional prayers that the reader has added to
  // the office stand between them (helpers/officeIntercessions.js). Both if not
  // given.
  part: { type: String, default: null },
});

const day = computed(() => props.date || new Date());
const due = computed(() => dueOn(intercessions.items, day.value, props.office));
const cycle = computed(() =>
  props.part !== 'list' && intercessions.acnaCycle
    ? acnaCycleFor(day.value)
    : null
);
const diocese = computed(() =>
  props.part !== 'list'
    ? dioceseCycleFor(intercessions.dioceseCycle, day.value)
    : null
);
</script>

<style scoped>
.my-intercessions__list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.my-intercessions__note {
  display: block;
  padding-left: 1em;
  font-size: 0.92em;
  font-style: italic;
}
</style>
