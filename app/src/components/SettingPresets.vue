<template>
  <section class="setting-presets" aria-labelledby="setting-presets-title">
    <h2 id="setting-presets-title" class="section-title">
      Start from a preset
    </h2>
    <ul class="setting-presets__list">
      <li v-for="preset in presets" :key="preset.key">
        <button
          type="button"
          class="setting-preset"
          :class="{ 'is-in-use': preset.inUse }"
          :disabled="preset.inUse || !network.online"
          @click="apply(preset)"
        >
          <span class="setting-preset__name">
            {{ preset.name }}
            <UiTag v-if="preset.inUse">In use</UiTag>
          </span>
          <span class="setting-preset__text">{{ preset.description }}</span>
        </button>
      </li>
    </ul>
    <p class="setting-presets__note">
      {{
        network.online
          ? 'Your other settings stay as they are.'
          : 'Presets need a connection.'
      }}
    </p>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount } from 'vue';
import { useStore } from 'vuex';
import { SETTING_PRESETS, presetChanges } from '@/helpers/settingPresets';
import { network } from '@/offline';
import { dismissToast, toast } from '@/ui/feedback';

const props = defineProps({
  availableSettings: { type: Array, default: () => [] },
});
const emit = defineEmits(['changed']);

const store = useStore();
let toastId = null;

const presets = computed(() =>
  SETTING_PRESETS.map((preset) => {
    const changes = presetChanges(
      preset,
      store.state.settings || {},
      props.availableSettings
    );
    return { ...preset, changes, inUse: !Object.keys(changes).length };
  })
);

async function save(values) {
  await store.dispatch('saveSettings', {
    ...(store.state.settings || {}),
    ...values,
  });
  emit('changed');
}

async function apply({ name, changes }) {
  const before = {};
  Object.keys(changes).forEach((key) => {
    const setting = props.availableSettings.find((s) => s.name === key);
    before[key] = store.state.settings?.[key] ?? setting.options[0].value;
  });
  await save(changes);
  if (toastId) dismissToast(toastId);
  const count = Object.keys(changes).length;
  toastId = toast.success({
    title: `${name} settings applied`,
    message: `${count} ${count === 1 ? 'setting' : 'settings'} changed.`,
    undo: () => save(before),
    duration: 10000,
  });
}

// Undo redraws this page's settings, so it goes when the page does.
onBeforeUnmount(() => toastId && dismissToast(toastId));
</script>

<style scoped>
.setting-presets .section-title {
  margin-left: var(--space-1);
}

.setting-presets__list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
  gap: var(--space-3);
  margin-top: var(--space-2);
  padding: 0;
  list-style: none;
}

.setting-preset {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  width: 100%;
  height: 100%;
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--rule);
  border-radius: var(--radius-lg);
  background-color: var(--paper-raised);
  text-align: left;
  transition:
    border-color var(--duration) var(--ease),
    background-color var(--duration) var(--ease);
}

.setting-preset:hover:not(:disabled) {
  border-color: var(--rule-strong);
  background-color: var(--paper-sunken);
}

.setting-preset:focus-visible {
  outline: none;
  box-shadow: var(--focus-ring);
}

.setting-preset.is-in-use {
  border-color: var(--accent);
}

.setting-preset__name {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  color: var(--ink);
}

.setting-preset__text {
  font-size: var(--text-sm);
  line-height: 1.4;
  color: var(--ink-soft);
}

.setting-presets__note {
  margin-top: var(--space-2);
  font-size: var(--text-sm);
  font-style: italic;
  text-align: center;
  color: var(--ink-faint);
}
</style>
