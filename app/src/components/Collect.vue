<template>
  <UiDisclosure
    class="collect"
    :open="isOpen"
    :meta="chosenSummary"
    @update:open="onToggle"
  >
    <template #title>
      <span class="collect__title">
        <span v-if="collect.number" class="collect__number">{{
          collect.number
        }}</span>
        <span>{{ collect.title }}</span>
      </span>
    </template>

    <!-- Rendered only while open: hundreds of collects stay light. -->
    <template v-if="isOpen">
      <div class="book collect__text">
        <OfficeLines v-if="annotated" :modules="modules" commentary />
        <div v-else v-html="html" />
        <h5 v-if="collect.attribution">
          <a
            v-if="collect.attribution_url"
            :href="collect.attribution_url"
            target="_blank"
            rel="noopener noreferrer"
            >{{ collect.attribution }}</a
          >
          <template v-else>{{ collect.attribution }}</template>
        </h5>
        <BookPage
          v-if="bookPage"
          :page="bookPage"
          :heading="collect.title"
          inline
        />
      </div>
      <p v-if="collect.contemporary_note && !traditional" class="collect__note">
        {{ collect.contemporary_note }}
      </p>

      <fieldset class="collect__offices">
        <legend class="collect__offices-label">
          Add this prayer near the end of
        </legend>
        <div class="collect__office-options">
          <UiCheckbox
            v-for="office in OFFICES"
            :key="office"
            v-model="checkList"
            :value="office"
            :label="office"
            @change="handleCheckChange"
          />
        </div>
      </fieldset>
    </template>
  </UiDisclosure>
</template>

<script setup>
import { computed, ref, watch, watchEffect } from 'vue';
import BookPage from '@/components/BookPage.vue';
import OfficeLines from '@/components/OfficeLines.vue';
import { occasionalPrayerPage } from '@/helpers/bookPages';
import {
  loadCommentaryNotes,
  notesForModules,
} from '@/helpers/commentaryNotes';
import { displayState } from '@/helpers/displayPreferences';
import { DynamicStorage } from '@/helpers/storage';
import { toast } from '@/ui/feedback';
import { requestSync } from '@/offline';

/*
  One collect in the library. Choosing offices stores the collect's uuid in
  DynamicStorage 'extraCollects', a JSON object of office name -> [uuid].
*/
const OFFICES = [
  'Morning Prayer',
  'Midday Prayer',
  'Evening Prayer',
  'Compline',
];

const props = defineProps({
  collect: { type: Object, required: true },
  traditional: { type: Boolean, default: false },
  extraCollects: { type: Object, default: () => ({}) },
  open: { type: Boolean, default: false },
});
const emit = defineEmits(['extraCollectsChanged', 'update:open']);

function officesFor(extraCollects) {
  return OFFICES.filter(
    (office) =>
      Object.prototype.hasOwnProperty.call(extraCollects || {}, office) &&
      extraCollects[office].includes(props.collect.uuid)
  );
}

const isOpen = ref(props.open);
watch(
  () => props.open,
  (value) => {
    isOpen.value = value;
  }
);

function onToggle(value) {
  if (value === isOpen.value) return;
  isOpen.value = value;
  emit('update:open', value);
}

const html = computed(() =>
  props.traditional ? props.collect.traditional_text : props.collect.text
);

// With commentary notes on, a collect that has one is drawn as in the office.
const modules = computed(() => {
  const { body } = new window.DOMParser().parseFromString(
    html.value,
    'text/html'
  );
  const text = body.textContent.replace(/\s+/g, ' ').trim();
  const [, prayer, amen] = /^(.*?)\s*(Amen\.)?$/.exec(text);
  const lines = [{ line_type: 'leader', content: prayer }];
  if (amen) lines.push({ line_type: 'congregation', content: amen });
  return [{ name: 'Collect', lines }];
});
watchEffect(() => {
  if (isOpen.value && displayState.commentaryNotes) loadCommentaryNotes();
});
const annotated = computed(
  () =>
    isOpen.value &&
    displayState.commentaryNotes &&
    Object.keys(notesForModules(modules.value)[0]).length > 0
);

// Where an occasional prayer stands in the printed Prayer Book
const bookPage = computed(() =>
  occasionalPrayerPage(props.collect.title, props.collect.text)
);

const checkList = ref(officesFor(props.extraCollects));

watch(
  () => props.extraCollects,
  (value) => {
    checkList.value = officesFor(value);
  }
);

const chosenSummary = computed(() =>
  checkList.value.map((office) => office.replace(' Prayer', '')).join(', ')
);

async function handleCheckChange() {
  const defaultDict = {};
  OFFICES.forEach((office) => {
    defaultDict[office] = [];
  });
  const extraCollects =
    JSON.parse(await DynamicStorage.getItem('extraCollects')) || defaultDict;
  OFFICES.forEach((office) => {
    if (!extraCollects[office]) extraCollects[office] = [];
    if (
      checkList.value.includes(office) &&
      !extraCollects[office].includes(props.collect.uuid)
    ) {
      extraCollects[office].push(props.collect.uuid);
    } else if (
      !checkList.value.includes(office) &&
      extraCollects[office].includes(props.collect.uuid)
    ) {
      extraCollects[office].splice(
        extraCollects[office].indexOf(props.collect.uuid),
        1
      );
    }
  });
  await DynamicStorage.setItem('extraCollects', JSON.stringify(extraCollects));
  // Offline downloads include the extra collects: download them again.
  requestSync('settings');
  emit('extraCollectsChanged');
  toast.success({
    title: 'Saved',
    message: 'Your prayer settings have been updated.',
  });
}
</script>

<style scoped>
.collect :deep(.ui-disclosure__summary) {
  min-height: 2.75rem;
  padding-block: var(--space-2);
}

.collect__title {
  display: flex;
  font-size: var(--text-md);
  align-items: baseline;
  gap: var(--space-3);
  line-height: 1.3;
}

.collect__number {
  flex: 0 0 1.75rem;
  text-align: right;
  font-variant-numeric: oldstyle-nums tabular-nums;
  color: var(--accent);
}

/* The prayer itself, in the reader's chosen size and face. */
.collect__text {
  max-width: none;
  margin: var(--space-2) 0 0;
  padding: 0;
  overflow-wrap: break-word;
}

.collect__note {
  margin-top: var(--space-2);
  font-size: var(--text-sm);
  font-style: italic;
  color: var(--ink-soft);
}

.collect__offices {
  margin-top: var(--space-4);
  padding-top: var(--space-3);
  border-top: 1px solid var(--rule);
}

.collect__offices-label {
  padding: 0;
  font-size: var(--text-sm);
  font-variant-caps: all-small-caps;
  letter-spacing: 0.1em;
  color: var(--ink-faint);
}

.collect__office-options {
  display: flex;
  flex-wrap: wrap;
  column-gap: var(--space-5);
}

.collect__office-options :deep(.ui-check) {
  align-items: center;
  min-height: 2.75rem;
  font-size: var(--text-sm);
}

.collect__office-options :deep(.ui-check input) {
  margin-top: 0;
}
</style>
