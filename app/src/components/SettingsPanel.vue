<template>
  <div class="settings-panel">
    <p v-if="!groups.length && showEmpty" class="settings-empty">
      No settings match your search.
    </p>
    <section
      v-for="group in groups"
      :key="group.key"
      class="settings-group"
      :aria-labelledby="`settings-group-${group.key}`"
    >
      <h2 :id="`settings-group-${group.key}`" class="section-title">
        {{ group.label }}
      </h2>
      <div class="settings-group__list surface">
        <SettingRow
          v-for="setting in group.settings"
          :key="setting.uuid || setting.name"
          :setting="setting"
          :value="shownSettingValue(setting)"
          :open="isOpen(setting)"
          :saved="savedSettingName === setting.name"
          :offline="offlineEditing && !setting.save"
          :unavailable="offlineUnavailable[setting.name] || []"
          @update:open="(open) => toggleOpen(setting.name, open)"
          @change="(value) => onSettingChange(setting, value)"
        >
          <SettingRow
            v-for="inner in nestedSettings(setting)"
            :key="inner.uuid || inner.name"
            nested
            :setting="inner"
            :value="getActiveSettingValue(inner)"
            :saved="savedSettingName === inner.name"
            :offline="offlineEditing"
            :unavailable="offlineUnavailable[inner.name] || []"
            @change="(value) => onSettingChange(inner, value)"
          />
        </SettingRow>
      </div>
    </section>
  </div>
</template>

<script>
import SettingRow from '@/components/SettingRow.vue';
import { DEVICE_SETTINGS } from '@/helpers/deviceSettings';
import {
  NESTED_SETTINGS,
  SETTING_CATEGORIES,
  createNormalizedApiSetting,
  isSettingShown,
  matchesSettingSearch,
  settingSite,
  shownValue,
  withShownOptions,
} from '@/helpers/settingsUiMetadata';
import { toast } from '@/ui/feedback';
import { DynamicStorage } from '@/helpers/storage';
import { canPrayOfflineWith, network } from '@/offline';
import { keptAlternates } from '@/helpers/feastChoice';

export default {
  name: 'SettingsPanel',
  components: {
    SettingRow,
  },
  props: {
    availableSettings: {
      type: Array,
      default: () => [],
    },
    site: {
      type: String,
      required: true,
    },
    searchQuery: {
      type: String,
      default: '',
    },
    // Off when the page shows other results (Display) for the search.
    showEmpty: {
      type: Boolean,
      default: true,
    },
    // A local copy of the settings to edit instead of the reader's own: the
    // panel then reads these and emits update:values, and never saves.
    values: {
      type: Object,
      default: null,
    },
  },
  emits: ['update:values'],
  data() {
    return {
      savedSettingName: '',
      savedSettingTimeoutId: null,
      openSettingName: '',
      saveRequestVersionBySetting: {},
      localActiveSettingValues: {},
      // Offline: per setting, the choices with nothing downloaded for them.
      offlineUnavailable: {},
    };
  },
  computed: {
    // Editing the reader's own settings without a connection.
    offlineEditing() {
      return !network.online && !this.values;
    },
    normalizedSettings() {
      // Those kept on this device are the reader's own, not part of a copy.
      const deviceSettings = this.values ? [] : DEVICE_SETTINGS;
      return [...(this.availableSettings || []), ...deviceSettings]
        .filter((setting) => settingSite(setting) === this.site)
        .map((setting) =>
          createNormalizedApiSetting(
            setting,
            setting.save ??
              ((value) => this.persistSettingChange(setting.name, value))
          )
        );
    },
    // The value of every setting as chosen now, for the settings that only
    // show after another choice (isSettingShown).
    activeValues() {
      return Object.fromEntries(
        this.normalizedSettings.map((setting) => [
          setting.name,
          this.getActiveSettingValue(setting),
        ])
      );
    },
    filteredSettings() {
      // A nested setting is found by way of the setting it belongs to.
      return this.normalizedSettings
        .map((setting) => withShownOptions(setting, this.activeValues))
        .filter(
          (setting) =>
            !NESTED_SETTINGS[setting.name] &&
            isSettingShown(setting, this.activeValues) &&
            [setting, ...this.settingsWithin(setting)].some((each) =>
              matchesSettingSearch(each, this.searchQuery)
            )
        );
    },
    // Settings grouped by category, in the order the Settings page shows
    // them. Core (setting_type 1) settings lead within each group, then the
    // order set in the admin.
    groups() {
      const byCategory = new Map();
      for (const setting of this.filteredSettings) {
        if (!byCategory.has(setting.category)) {
          byCategory.set(setting.category, []);
        }
        byCategory.get(setting.category).push(setting);
      }
      const known = SETTING_CATEGORIES.map((c) => c.key);
      const unknown = [...byCategory.keys()]
        .filter((key) => !known.includes(key))
        .sort();
      return [...known, ...unknown]
        .filter((key) => byCategory.has(key))
        .map((key) => ({
          key,
          label: SETTING_CATEGORIES.find((c) => c.key === key)?.label || key,
          settings: byCategory
            .get(key)
            .slice()
            .sort(
              (a, b) =>
                (a.setting_type === 1 ? 0 : 1) -
                  (b.setting_type === 1 ? 0 : 1) ||
                (a.order ?? a.priority) - (b.order ?? b.priority)
            ),
        }));
    },
  },
  watch: {
    offlineEditing: {
      immediate: true,
      handler(offline) {
        if (offline) this.measureOfflineChoices();
        else this.offlineUnavailable = {};
      },
    },
  },
  beforeUnmount() {
    if (this.savedSettingTimeoutId) {
      window.clearTimeout(this.savedSettingTimeoutId);
      this.savedSettingTimeoutId = null;
    }
  },
  methods: {
    settingsWithin(setting) {
      return this.normalizedSettings.filter(
        ({ name }) => NESTED_SETTINGS[name]?.within === setting.name
      );
    },
    // Those shown in the setting's open panel, given its current choice.
    nestedSettings(setting) {
      const value = this.getActiveSettingValue(setting);
      return this.settingsWithin(setting).filter(
        ({ name }) => NESTED_SETTINGS[name].when === value
      );
    },
    // While searching, a handful of matches open themselves so the options
    // are visible without another tap.
    isOpen(setting) {
      if (this.openSettingName === setting.name) return true;
      return (
        Boolean(this.searchQuery.trim()) &&
        this.filteredSettings.length <= 3 &&
        this.openSettingName !== `!${setting.name}`
      );
    },
    toggleOpen(settingName, open) {
      if (!open && this.searchQuery.trim()) {
        this.openSettingName = `!${settingName}`;
        return;
      }
      this.openSettingName = open ? settingName : '';
    },
    // Which choices would still have today's office downloaded. Every other
    // choice waits for a connection.
    async measureOfflineChoices() {
      // A newer measure (after another save) wins.
      const run = (this.offlineMeasureRun = (this.offlineMeasureRun || 0) + 1);
      const current = { ...(this.$store.state.settings || {}) };
      const apiSettings = this.normalizedSettings.filter(({ save }) => !save);
      let extraCollects;
      try {
        extraCollects = JSON.parse(
          (await DynamicStorage.getItem('extraCollects')) || 'null'
        );
      } catch {
        extraCollects = null;
      }
      // Until measured, nothing but the current choices (the last measure
      // was for other settings).
      const locked = {};
      for (const setting of apiSettings) {
        locked[setting.name] = (setting.options || [])
          .map((option) => option.value)
          .filter((value) => value !== current[setting.name]);
      }
      this.offlineUnavailable = locked;
      const alternates = await keptAlternates();
      const result = {};
      for (const setting of apiSettings) {
        const unavailable = [];
        for (const option of setting.options || []) {
          if (option.value === current[setting.name]) continue;
          const ok = await canPrayOfflineWith(
            { ...current, [setting.name]: option.value },
            extraCollects,
            alternates
          );
          if (!ok) unavailable.push(option.value);
        }
        result[setting.name] = unavailable;
      }
      if (run !== this.offlineMeasureRun || !this.offlineEditing) return;
      this.offlineUnavailable = result;
    },
    async persistSettingChange(settingName, value) {
      const currentSettings = this.$store.state.settings || {};
      const updatedSettings = {
        ...currentSettings,
        [settingName]: value,
      };
      await this.$store.dispatch('saveSettings', updatedSettings);
    },
    getActiveSettingValue(setting) {
      if (this.values) {
        return this.values[setting.name] ?? setting.options?.[0]?.value;
      }
      // Kept on this device, and changed elsewhere too (the Display panel).
      if (setting.save) return setting.active;
      if (
        Object.prototype.hasOwnProperty.call(
          this.localActiveSettingValues,
          setting.name
        )
      ) {
        return this.localActiveSettingValues[setting.name];
      }
      const storeValue = this.$store.state.settings?.[setting.name];
      if (storeValue !== undefined && storeValue !== null) {
        return storeValue;
      }
      return setting.active;
    },
    shownSettingValue(setting) {
      return shownValue(
        setting,
        this.getActiveSettingValue(setting),
        this.activeValues
      );
    },
    setActiveSettingValue(settingName, value) {
      this.localActiveSettingValues = {
        ...this.localActiveSettingValues,
        [settingName]: value,
      };
    },
    syncAvailableSettingActive(settingName, value) {
      const target = (this.availableSettings || []).find(
        (setting) => setting.name === settingName
      );
      if (target) {
        target.active = value;
      }
    },
    onSettingChange(setting, value) {
      if (
        this.offlineEditing &&
        (this.offlineUnavailable[setting.name] || []).includes(value)
      ) {
        return;
      }
      if (this.values) {
        this.$emit('update:values', { ...this.values, [setting.name]: value });
        return;
      }
      const previousValue = this.getActiveSettingValue(setting);
      this.setActiveSettingValue(setting.name, value);
      this.syncAvailableSettingActive(setting.name, value);
      const requestVersion =
        (this.saveRequestVersionBySetting[setting.name] || 0) + 1;
      this.saveRequestVersionBySetting = {
        ...this.saveRequestVersionBySetting,
        [setting.name]: requestVersion,
      };

      setting
        .persist(value)
        .then(() => {
          if (
            this.saveRequestVersionBySetting[setting.name] !== requestVersion
          ) {
            return;
          }
          this.markSaved(setting.name);
          this.trackSettingChange(setting);
          if (this.offlineEditing) this.measureOfflineChoices();
        })
        .catch(() => {
          if (
            this.saveRequestVersionBySetting[setting.name] !== requestVersion
          ) {
            return;
          }
          this.setActiveSettingValue(setting.name, previousValue);
          this.syncAvailableSettingActive(setting.name, previousValue);
          toast.error({
            title: 'That setting didn’t save',
            message: 'Please try again.',
          });
        });
    },
    markSaved(settingName) {
      this.savedSettingName = settingName;
      if (this.savedSettingTimeoutId) {
        window.clearTimeout(this.savedSettingTimeoutId);
      }
      this.savedSettingTimeoutId = window.setTimeout(() => {
        if (this.savedSettingName === settingName) {
          this.savedSettingName = '';
        }
      }, 1600);
    },
    trackSettingChange(setting) {
      if (!this.$gtag?.event) {
        return;
      }
      this.$gtag.event('settings_setting_changed', {
        site: this.site,
        setting_name: setting.name,
        setting_type: setting.setting_type,
      });
    },
  },
};
</script>

<style scoped>
.settings-panel {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.settings-group .section-title {
  margin: 0 0 var(--space-2) var(--space-1);
}

.settings-group__list {
  overflow: hidden;
}

.settings-empty {
  padding: var(--space-6) 0;
  text-align: center;
  font-style: italic;
  color: var(--ink-faint);
}
</style>
