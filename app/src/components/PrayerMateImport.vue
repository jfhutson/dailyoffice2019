<template>
  <UiDisclosure title="Bring in prayers from PrayerMate">
    <div class="stack">
      <p>
        In PrayerMate's settings, export your lists. That makes a file ending in
        .json. Choose it here, then choose the lists you want. The file is read
        on this device and not sent anywhere.
      </p>
      <div class="cluster">
        <UiButton icon="download" @click="picker.click()">
          Choose the file
        </UiButton>
        <!-- No `accept`: some phones gray out .json files when it is set. -->
        <input
          ref="picker"
          type="file"
          class="visually-hidden"
          tabindex="-1"
          aria-label="PrayerMate export file"
          @change="readFile"
        />
      </div>

      <form
        v-if="lists.length"
        class="stack prayermate-lists"
        @submit.prevent="add"
      >
        <fieldset>
          <legend>Lists to bring in</legend>
          <UiCheckbox
            v-for="list in lists"
            :key="list.key"
            v-model="chosen"
            :value="list.key"
            :disabled="!list.items.length"
          >
            {{ list.name }}
            <span class="prayermate-lists__count">{{ describe(list) }}</span>
          </UiCheckbox>
        </fieldset>
        <ul v-if="notices.length" class="prayermate-lists__notices">
          <li v-for="notice in notices" :key="notice">{{ notice }}</li>
        </ul>
        <div class="cluster">
          <UiButton
            type="submit"
            variant="primary"
            icon="plus"
            :disabled="!fresh.length"
          >
            {{ addLabel }}
          </UiButton>
          <UiButton variant="ghost" @click="reset">Cancel</UiButton>
        </div>
      </form>

      <div v-if="addedIds.length" class="cluster" role="status">
        <span>Added {{ addedIds.length }} from PrayerMate.</span>
        <UiButton size="sm" variant="ghost" icon="reset" @click="undo">
          Undo
        </UiButton>
      </div>
    </div>
  </UiDisclosure>
</template>

<script setup>
/*
  Adds prayers from a PrayerMate export to My intercessions, a list at a time.
  PrayerMate has no public API to read them from; see helpers/prayermate.js.
*/
import { computed, ref } from 'vue';

import {
  addIntercessions,
  intercessions,
  removeIntercessions,
} from '@/helpers/intercessions';
import {
  NOT_PRAYERMATE,
  decodeExport,
  parsePrayerMate,
} from '@/helpers/prayermate';
import { toast } from '@/ui/feedback';

// Exports are text; anything this big is another file chosen by mistake.
const MAX_BYTES = 25 * 1024 * 1024;

const picker = ref(null);
const lists = ref([]);
const chosen = ref([]);
const addedIds = ref([]);

const here = computed(
  () => new Set(intercessions.items.map((item) => item.id))
);
const isNew = (item) => !here.value.has(item.fields.id);
const chosenLists = computed(() =>
  lists.value.filter((list) => chosen.value.includes(list.key))
);
const fresh = computed(() =>
  chosenLists.value.flatMap((list) => list.items).filter(isNew)
);

const addLabel = computed(() => {
  if (fresh.value.length) return `Add ${fresh.value.length} to my list`;
  return chosen.value.length ? 'Already on my list' : 'Choose a list';
});

const notices = computed(() => {
  const count = (flag) => fresh.value.filter((item) => item[flag]).length;
  const rescheduled = count('rescheduled');
  const shortened = count('shortened');
  const archived = chosenLists.value.reduce((n, l) => n + l.archived, 0);
  return [
    fresh.value.length &&
      'PrayerMate shows a few prayers at a time. Here, each one appears in every office on its days. You can change that by editing it.',
    rescheduled &&
      `${rescheduled} set for certain dates or days of the month will be every day.`,
    shortened && `${shortened} too long to keep whole will be shortened.`,
    archived && `${archived} archived in PrayerMate will be left out.`,
  ].filter(Boolean);
});

function describe(list) {
  if (!list.items.length) return 'all archived';
  const added = list.items.filter((item) => !isNew(item)).length;
  return [
    list.items.length,
    added && `${added} already on my list`,
    !list.visible && 'hidden in PrayerMate',
  ]
    .filter(Boolean)
    .join(' · ');
}

function reset() {
  lists.value = [];
  chosen.value = [];
}

async function readFile(event) {
  const [file] = event.target.files;
  if (!file) return;
  reset();
  addedIds.value = [];
  try {
    if (file.size > MAX_BYTES) throw new Error(NOT_PRAYERMATE);
    const found = parsePrayerMate(decodeExport(await file.arrayBuffer()));
    if (!found.length) {
      toast.info('There are no prayers in that file.');
      return;
    }
    lists.value = found;
    chosen.value = found
      .filter((list) => list.visible && list.items.length)
      .map((list) => list.key);
  } catch (error) {
    toast.error(
      error.message === NOT_PRAYERMATE
        ? NOT_PRAYERMATE
        : "That file couldn't be read."
    );
  } finally {
    // So that choosing the same file again is noticed.
    event.target.value = '';
  }
}

function add() {
  addedIds.value = addIntercessions(fresh.value.map((item) => item.fields)).map(
    (item) => item.id
  );
  reset();
}

function undo() {
  removeIntercessions(addedIds.value);
  addedIds.value = [];
}
</script>

<style scoped>
.prayermate-lists fieldset {
  display: flex;
  flex-direction: column;
  border: 0;
  margin: 0;
  padding: 0;
}

.prayermate-lists legend {
  margin-bottom: var(--space-2);
  font-variant-caps: all-small-caps;
  letter-spacing: 0.03em;
  color: var(--ink-soft);
}

.prayermate-lists__count {
  font-size: var(--text-sm);
  color: var(--ink-faint);
}

.prayermate-lists__notices {
  margin: 0;
  padding-left: var(--space-5);
  font-size: var(--text-sm);
  color: var(--ink-soft);
}
</style>
