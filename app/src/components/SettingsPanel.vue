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
          <template #within="{ option }">
            <SettingRow
              v-for="inner in nestedSettings(setting, option)"
              :key="inner.uuid || inner.name"
              nested
              :setting="inner"
              :value="getActiveSettingValue(inner)"
              :saved="savedSettingName === inner.name"
              :offline="offlineEditing && !inner.save"
              :unavailable="offlineUnavailable[inner.name] || []"
              @change="(value) => onSettingChange(inner, value)"
            />
            <SignOfTheCrossPlaces
              v-if="
                setting.name === 'sign_of_the_cross' && option.value === 'on'
              "
            />
          </template>
          <template #parts>
            <SettingRow
              v-for="each in setting.parts.filter(({ hidden }) => !hidden)"
              :key="each.name"
              part
              :setting="each"
              :value="getActiveSettingValue(each)"
              :saved="savedSettingName === each.name"
              :offline="offlineEditing && !each.save"
              :unavailable="offlineUnavailable[each.name] || []"
              @change="(value) => onSettingChange(each, value)"
            />
          </template>
        </SettingRow>
      </div>
    </section>
  </div>
</template>

<script>
import SettingRow from '@/components/SettingRow.vue';
import SignOfTheCrossPlaces from '@/components/SignOfTheCrossPlaces.vue';
import { DEVICE_SETTINGS } from '@/helpers/deviceSettings';
import {
  ALL_SERVICES,
  NESTED_SETTINGS,
  SETTING_TABS,
  createNormalizedApiSetting,
  isSettingShown,
  isUsedIn,
  matchesSettingSearch,
  shownValue,
  withShownOptions,
} from '@/helpers/settingsUiMetadata';
import {
  withCombinedSettings,
  withGreatLitany,
} from '@/helpers/combinedSettings';
import { withReadingLengths } from '@/helpers/readingLengths';
import { toast } from '@/ui/feedback';
import { DynamicStorage } from '@/helpers/storage';
import { canPrayOfflineWith, network } from '@/offline';
import { keptAlternates } from '@/helpers/feastChoice';

export default {
  name: 'SettingsPanel',
  components: {
    SettingRow,
    SignOfTheCrossPlaces,
  },
  props: {
    availableSettings: {
      type: Array,
      default: () => [],
    },
    // One of SETTING_TABS, by its value.
    tab: {
      type: String,
      required: true,
    },
    // Only the settings this service uses, its own and those it shares.
    service: {
      type: String,
      default: ALL_SERVICES,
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
      const settings = [...(this.availableSettings || []), ...deviceSettings]
        .map((setting) =>
          createNormalizedApiSetting(
            setting,
            setting.save ??
              ((value) => this.persistSettings({ [setting.name]: value }))
          )
        )
        .filter((setting) => setting.tab === this.tab);
      const joined = withGreatLitany(settings, {
        values: this.values || this.$store.state.settings,
        save: (changes) => this.persistSettings(changes),
      });
      if (this.values) return joined;
      return withReadingLengths(joined, {
        values: this.$store.state.settings,
        save: (changes) => this.persistSettings(changes),
        service: this.service,
      });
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
      return withCombinedSettings(
        this.normalizedSettings
          .map((setting) => withShownOptions(setting, this.activeValues))
          .filter(
            (setting) =>
              !NESTED_SETTINGS[setting.name] &&
              isUsedIn(setting, this.service) &&
              isSettingShown(setting, this.activeValues)
          ),
        this.getActiveSettingValue
      ).filter((setting) =>
        [setting, ...this.settingsWithin(setting)].some((each) =>
          matchesSettingSearch(each, this.searchQuery)
        )
      );
    },
    // The tab's groups that have settings to show, each in its own order;
    // settings without a place there follow, in the order set in the admin.
    groups() {
      return SETTING_TABS.find(({ value }) => value === this.tab)
        .groups.map(({ key, label }) => ({
          key,
          label,
          settings: this.filteredSettings
            .filter((setting) => setting.group === key)
            .sort(
              (a, b) =>
                a.place - b.place ||
                (a.order ?? a.priority) - (b.order ?? b.priority)
            ),
        }))
        .filter(({ settings }) => settings.length);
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
    // Those that refine this option of the setting.
    nestedSettings(setting, option) {
      return this.settingsWithin(setting).filter(
        ({ name }) => NESTED_SETTINGS[name].when === option.value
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
          .filter((value) => value !== this.getActiveSettingValue(setting));
      }
      this.offlineUnavailable = locked;
      const alternates = await keptAlternates();
      const result = {};
      for (const setting of apiSettings) {
        const unavailable = [];
        for (const option of setting.options || []) {
          if (option.value === this.getActiveSettingValue(setting)) continue;
          const changes = setting.joins?.(option.value) ?? {
            [setting.name]: option.value,
          };
          const ok = await canPrayOfflineWith(
            { ...current, ...changes },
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
    async persistSettings(changes) {
      const currentSettings = this.$store.state.settings || {};
      await this.$store.dispatch('saveSettings', {
        ...currentSettings,
        ...changes,
      });
    },
    getActiveSettingValue(setting) {
      // Made of other settings, and worked out from them.
      if (setting.joins) return setting.active;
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
        this.$emit('update:values', {
          ...this.values,
          ...(setting.joins?.(value) ?? { [setting.name]: value }),
        });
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
        site: setting.services.join(', '),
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
