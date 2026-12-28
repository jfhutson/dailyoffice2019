<template>
  <div
    class="setting-row"
    :class="{ 'is-open': open, 'is-nested': nested, 'is-part': part }"
    @click="followInternalLink"
  >
    <p v-if="nested" :id="`${baseId}-toggle`" class="setting-row__nested-title">
      <span v-html="setting.title" />
      <span v-if="saved" class="setting-row__saved">
        <UiIcon name="check" /> Saved
      </span>
    </p>
    <h3
      v-else-if="part"
      :id="`${baseId}-toggle`"
      class="setting-row__part-title"
    >
      {{ setting.partTitle }}
      <span v-if="saved" class="setting-row__saved">
        <UiIcon name="check" /> Saved
      </span>
    </h3>
    <button
      v-else
      :id="`${baseId}-toggle`"
      type="button"
      class="setting-row__summary"
      :aria-expanded="open ? 'true' : 'false'"
      :aria-controls="`${baseId}-panel`"
      @click="$emit('update:open', !open)"
    >
      <span class="setting-row__title">
        <span v-html="setting.title" />
        <span
          v-if="isChanged"
          class="setting-row__changed"
          title="Changed from the default"
        >
          <span class="visually-hidden">(changed from default)</span>
        </span>
      </span>
      <span class="setting-row__value">
        <UiIcon
          v-if="offlineLocked"
          name="cloud-off"
          class="setting-row__offline"
          title="Needs a connection to change"
        />
        <Transition name="setting-saved" mode="out-in">
          <span v-if="saved" key="saved" class="setting-row__saved">
            <UiIcon name="check" /> Saved
          </span>
          <span v-else key="value" v-html="currentLabel" />
        </Transition>
      </span>
      <UiIcon name="chevron-down" class="setting-row__chevron" />
    </button>

    <div
      v-if="open || nested || part"
      :id="`${baseId}-panel`"
      class="setting-row__panel"
      role="region"
      :aria-labelledby="`${baseId}-toggle`"
    >
      <div
        v-if="setting.description"
        class="setting-row__description"
        v-html="setting.description"
      />
      <p v-if="setting.helpShort" class="setting-row__help">
        {{ setting.helpShort }}
      </p>
      <p v-if="setting.note" class="setting-row__help">{{ setting.note }}</p>
      <p v-if="setting.services && !part" class="setting-row__services">
        Used in: {{ setting.usedIn || setting.services.join(' and ') }}
      </p>

      <p v-if="offline" class="setting-row__offline-note">
        <UiIcon name="cloud-off" />
        <span v-if="offlineLocked"
          >Changing this needs a connection, to download the offices it
          changes.</span
        >
        <span v-else
          >Offline, you can choose only what’s already downloaded.</span
        >
      </p>

      <slot v-if="setting.parts" name="parts" />
      <div
        v-else
        class="setting-options"
        :role="multiple ? 'group' : 'radiogroup'"
        :aria-label="plainText(setting.title)"
      >
        <template
          v-for="({ option, selected, next }, index) in choices"
          :key="option.uuid || option.value"
        >
          <label
            class="setting-option"
            :class="{
              'is-selected': selected,
              'is-multiple': multiple,
              'is-unavailable': isUnavailable(next),
            }"
          >
            <input
              :type="multiple ? 'checkbox' : 'radio'"
              class="setting-option__input"
              :name="baseId"
              :value="option.value"
              :checked="selected"
              :disabled="isUnavailable(next)"
              @change="$emit('change', next)"
            />
            <span class="setting-option__mark" aria-hidden="true" />
            <span class="setting-option__text">
              <span class="setting-option__name">
                <span v-html="option.name" />
                <span
                  v-if="index === 0 && !multiple"
                  class="setting-option__default"
                  >default</span
                >
                <span
                  v-if="offline && !isUnavailable(next) && !selected"
                  class="setting-option__default setting-option__ready"
                  >downloaded</span
                >
              </span>
              <span
                v-if="option.description"
                class="setting-option__description"
                v-html="option.description"
              />
            </span>
          </label>
          <slot v-if="selected" name="within" :option="option" />
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, useId } from 'vue';
import { useRouter } from 'vue-router';
import {
  isMultiChoice,
  isSettingChanged,
  settingChoices,
  settingLabel,
} from '@/helpers/settingsUiMetadata';

/*
  One setting on the Settings page. Closed, it shows the title and the
  current choice; open, it explains the setting and lists every option.
  The first option is the default (the store initializes settings that way).
  Nested, it is part of another setting's open panel, under the option it
  belongs to (the "within" slot): always open, under a plain title.
  A setting that takes several choices lists a checkbox for each instead.
*/
const props = defineProps({
  setting: { type: Object, required: true },
  value: { type: [String, Number, Boolean], default: null },
  open: { type: Boolean, default: false },
  nested: { type: Boolean, default: false },
  // A section of a row that shows several settings (its "parts" slot): always
  // open, under a plain title.
  part: { type: Boolean, default: false },
  saved: { type: Boolean, default: false },
  // Offline: the choices that would leave nothing downloaded to pray.
  offline: { type: Boolean, default: false },
  unavailable: { type: Array, default: () => [] },
});
defineEmits(['update:open', 'change']);

// Titles and names may have italics, for the title of a book.
const plainText = (html) => String(html || '').replace(/<[^>]*>/g, '');

const baseId = `setting-${useId()}`;
const router = useRouter();

/*
  A link in a description to a page of this app ("/midday-supplement-1979")
  opens in the app, so it keeps the site's base path and the reader's place.
*/
function followInternalLink(event) {
  const link = event.target.closest?.('a[href^="/"]');
  if (!link || link.target === '_blank' || event.metaKey || event.ctrlKey) {
    return;
  }
  event.preventDefault();
  router.push(link.getAttribute('href'));
}

const multiple = computed(() => isMultiChoice(props.setting));
const choices = computed(() => settingChoices(props.setting, props.value));

const currentLabel = computed(
  () => props.setting.summary ?? settingLabel(props.setting, props.value)
);

function isUnavailable(optionValue) {
  return (
    props.offline &&
    optionValue !== props.value &&
    props.unavailable.includes(optionValue)
  );
}

// Offline with no other choice downloaded.
const offlineLocked = computed(
  () =>
    props.offline &&
    choices.value.every(
      ({ next }) => next === props.value || props.unavailable.includes(next)
    )
);

const isChanged = computed(
  () => props.setting.changed ?? isSettingChanged(props.setting, props.value)
);
</script>

<style scoped>
.setting-row + .setting-row {
  border-top: 1px solid var(--rule);
}

.setting-row__summary {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  width: 100%;
  min-height: 3.5rem;
  padding: var(--space-3) var(--space-4);
  text-align: left;
  transition: background-color var(--duration) var(--ease);
}

.setting-row__summary:hover {
  background-color: var(--paper-sunken);
}

.setting-row__summary:focus-visible {
  outline: none;
  box-shadow: inset 0 0 0 2px var(--accent);
}

.setting-row__title {
  flex: 1 1 auto;
  min-width: 0;
  color: var(--ink);
  line-height: 1.3;
}

.setting-row__changed {
  display: inline-block;
  width: 0.4rem;
  height: 0.4rem;
  margin-left: 0.35rem;
  border-radius: 50%;
  background-color: var(--accent);
  vertical-align: 0.15em;
}

.setting-row__value {
  flex: 0 0 auto;
  min-width: 0;
  max-width: 48%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--text-sm);
  font-style: italic;
  color: var(--ink-soft);
  text-align: right;
}

.setting-row__value :deep(em) {
  font-style: normal;
}

@media (max-width: 479px) {
  .setting-row__summary {
    display: grid;
    grid-template-columns: 1fr auto;
    grid-template-areas:
      'title chevron'
      'value chevron';
    row-gap: 0.1rem;
  }

  .setting-row__title {
    grid-area: title;
  }

  .setting-row__value {
    grid-area: value;
    max-width: none;
    text-align: left;
  }

  .setting-row__chevron {
    grid-area: chevron;
  }
}

.setting-row__saved {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-style: normal;
  color: var(--tone-success);
}

.setting-row__chevron {
  flex-shrink: 0;
  color: var(--ink-faint);
  font-size: 0.9rem;
  transition: transform var(--duration) var(--ease);
}

.setting-row.is-open .setting-row__chevron {
  transform: rotate(180deg);
}

.setting-row.is-open .setting-row__summary {
  background-color: var(--paper-sunken);
}

.setting-row__panel {
  padding: var(--space-2) var(--space-4) var(--space-4);
  background-color: var(--paper-sunken);
}

/* A setting inside another's panel, under one of its options */
.setting-row.is-nested {
  margin: var(--space-1) 0 var(--space-3) var(--space-4);
  padding-left: var(--space-4);
  border-left: 1px solid var(--rule-strong);
}

.setting-row.is-nested .setting-row__panel {
  padding: 0;
}

.setting-row__nested-title {
  display: flex;
  justify-content: space-between;
  gap: var(--space-3);
  color: var(--ink);
  line-height: 1.3;
}

.setting-row__nested-title .setting-row__saved {
  font-size: var(--text-sm);
}

/* A section of a row that shows several settings */
.setting-row.is-part {
  margin-top: var(--space-4);
  padding-top: var(--space-4);
  border-top: 1px solid var(--rule);
}

.setting-row.is-part > .setting-row__panel {
  padding: 0;
}

.setting-row__part-title {
  display: flex;
  justify-content: space-between;
  gap: var(--space-3);
  font-size: var(--text-md);
  font-weight: normal;
  font-variant-caps: all-small-caps;
  letter-spacing: 0.08em;
  color: var(--ink);
}

.setting-row__part-title .setting-row__saved {
  font-size: var(--text-sm);
  font-variant-caps: normal;
  letter-spacing: normal;
}

.setting-row__description,
.setting-row__help {
  max-width: 40rem;
  font-size: var(--text-sm);
  color: var(--ink-soft);
  line-height: 1.45;
}

.setting-row__description :deep(p + p) {
  margin-top: var(--space-2);
}

.setting-row__description :deep(ul),
.setting-row__description :deep(ol) {
  margin-top: var(--space-2);
  padding-left: 1.2rem;
  list-style: disc;
}

.setting-row__help {
  margin-top: var(--space-2);
  font-style: italic;
}

.setting-row__services {
  margin-top: var(--space-2);
  font-size: var(--text-sm);
  color: var(--ink-faint);
}

/* Options */
.setting-options {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin-top: var(--space-3);
}

.setting-option {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-3);
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  background-color: var(--paper-raised);
  cursor: pointer;
  transition:
    border-color var(--duration) var(--ease),
    box-shadow var(--duration) var(--ease);
}

.setting-option:hover {
  border-color: var(--rule-strong);
}

.setting-option.is-selected {
  border-color: var(--accent);
  box-shadow: inset 0 0 0 1px var(--accent);
}

.setting-option__input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.setting-option__mark {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 1.15rem;
  height: 1.15rem;
  margin-top: 0.1rem;
  border: 1px solid var(--rule-strong);
  border-radius: 50%;
  background-color: var(--paper-raised);
}

.setting-option.is-selected .setting-option__mark {
  border-color: var(--accent);
  background-color: var(--accent);
  box-shadow: inset 0 0 0 3px var(--paper-raised);
}

.setting-option.is-multiple .setting-option__mark {
  border-radius: var(--radius-sm);
}

.setting-option.is-multiple.is-selected .setting-option__mark {
  box-shadow: none;
}

.setting-option.is-multiple.is-selected .setting-option__mark::after {
  content: '';
  width: 0.32rem;
  height: 0.6rem;
  margin-top: -0.12rem;
  border: solid var(--on-accent);
  border-width: 0 1.5px 1.5px 0;
  transform: rotate(45deg);
}

.setting-option .setting-option__input:focus-visible + .setting-option__mark {
  box-shadow: var(--focus-ring);
}

.setting-option__text {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 0;
}

.setting-option__name {
  color: var(--ink);
  line-height: 1.3;
}

.setting-option__default {
  margin-left: 0.4rem;
  font-size: var(--text-xs);
  font-variant-caps: all-small-caps;
  letter-spacing: 0.1em;
  color: var(--ink-faint);
}

.setting-option__description {
  font-size: var(--text-sm);
  color: var(--ink-soft);
  line-height: 1.4;
}

.setting-option__description :deep(p + p) {
  margin-top: var(--space-1);
}

/* Offline */
.setting-row__offline {
  margin-right: 0.35rem;
  font-size: 0.9em;
  font-style: normal;
  color: var(--ink-faint);
  vertical-align: -0.1em;
}

.setting-row__offline-note {
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  margin-top: var(--space-3);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius);
  background-color: var(--paper);
  border: 1px dashed var(--rule-strong);
  font-size: var(--text-sm);
  color: var(--ink-soft);
  line-height: 1.4;
}

.setting-row__offline-note .ui-icon {
  flex-shrink: 0;
  margin-top: 0.15em;
  color: var(--accent);
}

.setting-option.is-unavailable {
  cursor: not-allowed;
  opacity: 0.55;
  background-color: transparent;
  border-style: dashed;
}

.setting-option.is-unavailable:hover {
  border-color: var(--rule);
}

.setting-option__ready {
  color: var(--accent);
}

.setting-saved-enter-active,
.setting-saved-leave-active {
  transition: opacity 150ms var(--ease);
}

.setting-saved-enter-from,
.setting-saved-leave-to {
  opacity: 0;
}
</style>
