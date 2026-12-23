<template>
  <UiSheet
    v-if="available"
    :open="panels.reminders"
    side="auto"
    title="Prayer reminders"
    eyebrow="This device"
    subtitle="A notification when it’s time to pray"
    @update:open="(value) => (panels.reminders = value)"
  >
    <UiAlert
      v-if="blocked"
      tone="warning"
      title="Notifications are off for The Daily Office"
      class="reminders-alert"
    >
      To be reminded, allow notifications in your phone’s settings, then come
      back here.
    </UiAlert>

    <section class="sheet-block">
      <h3 class="sheet-block__title">Every day</h3>
      <div v-for="item in REMINDERS" :key="item.name" class="reminder">
        <UiIcon :name="item.icon" class="reminder__icon" />
        <div class="reminder__copy">
          <p class="reminder__label">{{ item[state.serviceType].title }}</p>
          <input
            v-if="state.choices[item.name].on"
            type="time"
            class="ui-control reminder__time"
            :value="state.choices[item.name].time"
            :aria-label="`Time for ${item[state.serviceType].title}`"
            @change="(event) => changeTime(item.name, event)"
          />
        </div>
        <UiSwitch
          :model-value="state.choices[item.name].on"
          :label="`Remind me to pray ${item[state.serviceType].title}`"
          @update:model-value="(on) => toggle(item.name, on)"
        />
      </div>
    </section>

    <section v-if="anyOn && state.allowed && !state.exact" class="sheet-block">
      <h3 class="sheet-block__title">On time</h3>
      <p class="sheet-block__text">
        To save battery, Android may show these up to an hour late. Allow
        “Alarms &amp; reminders” to get them at the minute you chose.
      </p>
      <div class="sheet-block__actions">
        <UiButton size="sm" @click="exactTimes">Allow exact times</UiButton>
      </div>
    </section>
  </UiSheet>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { panels } from '@/helpers/panels';
import {
  REMINDERS,
  activeReminders,
  allowExactTimes,
  refreshReminders,
  reminderState as state,
  remindersAvailable,
  setReminderOn,
  setReminderTime,
} from '@/helpers/reminders';
import { toast } from '@/ui/feedback';

const available = remindersAvailable();
const refused = ref(false);
const anyOn = computed(() => activeReminders().length > 0);
// Before the first reminder the phone hasn't been asked, so say nothing.
const blocked = computed(
  () => !state.allowed && (refused.value || anyOn.value)
);

watch(
  () => panels.reminders,
  (open) => {
    if (!open) return;
    refused.value = false;
    attempt(refreshReminders);
  }
);

async function attempt(action) {
  try {
    return await action();
  } catch {
    toast.error('Your reminders couldn’t be set. Please try again.');
    return null;
  }
}

async function toggle(name, on) {
  const done = await attempt(() => setReminderOn(name, on));
  refused.value = done === false;
}

async function changeTime(name, event) {
  await attempt(() => setReminderTime(name, event.target.value));
  // A cleared field goes back to the time that is set.
  event.target.value = state.choices[name].time;
}

function exactTimes() {
  attempt(allowExactTimes);
}
</script>

<style scoped>
.reminders-alert {
  margin-bottom: var(--space-4);
}

.reminder {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-height: 3.5rem;
}

.reminder__icon {
  flex-shrink: 0;
  color: var(--accent);
}

/* The time goes under the name where they don't fit side by side. */
.reminder__copy {
  display: flex;
  flex: 1;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-1) var(--space-3);
  min-width: 0;
  padding: var(--space-1) 0;
}

.reminder__label {
  font-size: var(--text-md);
  line-height: 1.25;
  color: var(--ink);
}

.reminder__time {
  flex-shrink: 0;
  width: auto;
  padding-inline: var(--space-2);
}
</style>
