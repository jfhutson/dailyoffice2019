import { describe, expect, it } from 'vitest';
import {
  buildSettingSearchText,
  createNormalizedApiSetting,
  isSettingShown,
  matchesSettingSearch,
  resolveSettingUiMetadata,
} from '../../src/helpers/settingsUiMetadata';

describe('settingsUiMetadata', () => {
  it('uses fallback metadata when API metadata is missing', () => {
    const metadata = resolveSettingUiMetadata({
      name: 'reading_audio',
      setting_type: 1,
    });

    expect(metadata.category).toBe('Audio');
    expect(metadata.priority).toBe(40);
    expect(metadata.keywords).toContain('scripture audio');
    expect(metadata.helpShort).toContain('scripture content audio');
  });

  it('prefers API metadata when present', () => {
    const metadata = resolveSettingUiMetadata({
      name: 'reading_audio',
      setting_type: 1,
      ui_category: 'Custom Category',
      ui_priority: 3,
      ui_keywords: ['custom keyword'],
      ui_help_short: 'Custom helper',
    });

    expect(metadata.category).toBe('Custom Category');
    expect(metadata.priority).toBe(3);
    expect(metadata.keywords).toContain('custom keyword');
    expect(metadata.helpShort).toBe('Custom helper');
  });

  it('builds normalized settings with source/site metadata and persist handler', () => {
    const setting = createNormalizedApiSetting(
      {
        name: 'psalter',
        site_name: 'Daily Office',
        setting_type: 1,
        title: 'Psalter Cycle',
        options: [],
      },
      () => Promise.resolve()
    );

    expect(setting.source).toBe('api');
    expect(setting.site).toBe('Daily Office');
    expect(setting.category).toBe('Readings');
    expect(typeof setting.persist).toBe('function');
  });

  it('matches search against descriptions, options, and keywords', () => {
    const normalized = createNormalizedApiSetting(
      {
        name: 'reading_length',
        site_name: 'Daily Office',
        setting_type: 1,
        title: 'Reading Length',
        description: '<p>Use full or abbreviated readings.</p>',
        options: [
          {
            name: 'Abbreviated',
            description: 'Suggested abbreviations when available',
            value: 'abbreviated',
          },
        ],
      },
      () => Promise.resolve()
    );

    expect(buildSettingSearchText(normalized)).toContain('abbreviated');
    expect(matchesSettingSearch(normalized, 'abbreviated')).toBe(true);
    expect(matchesSettingSearch(normalized, 'full readings')).toBe(true);
    expect(matchesSettingSearch(normalized, 'canticles')).toBe(false);
  });
});

it('places alternate Apocrypha readings in Readings and supports discovery', () => {
  const setting = createNormalizedApiSetting(
    {
      name: 'apocrypha_readings',
      setting_type: 1,
      title: 'Apocrypha Readings',
      options: [
        { name: 'As appointed', value: 'appointed' },
        { name: 'Use alternate readings', value: 'alternate' },
      ],
    },
    () => Promise.resolve()
  );
  expect(setting.category).toBe('Readings');
  expect(setting.priority).toBe(35);
  expect(matchesSettingSearch(setting, 'deuterocanon')).toBe(true);
  expect(matchesSettingSearch(setting, 'alternate')).toBe(true);
});

describe('isSettingShown', () => {
  const setting = (name) => ({ name });

  it('shows the lectionary for each office only with Alternative Lectionaries on', () => {
    for (const name of [
      'morning_prayer_lectionary',
      'midday_prayer_lectionary',
      'midday_prayer_psalms',
      'evening_prayer_lectionary',
    ]) {
      expect(
        isSettingShown(setting(name), { alternative_lectionaries: 'off' })
      ).toBe(false);
      expect(
        isSettingShown(setting(name), { alternative_lectionaries: 'on' })
      ).toBe(true);
    }
  });

  it('shows the 1979 psalms only when an office reads the 1979 lectionary', () => {
    const psalms = setting('lectionary_1979_psalms');
    const on = { alternative_lectionaries: 'on' };
    expect(isSettingShown(psalms, on)).toBe(false);
    expect(
      isSettingShown(psalms, { ...on, morning_prayer_lectionary: '2019' })
    ).toBe(false);
    expect(
      isSettingShown(psalms, { ...on, evening_prayer_lectionary: '1979-3' })
    ).toBe(true);
    expect(
      isSettingShown(psalms, {
        alternative_lectionaries: 'off',
        morning_prayer_lectionary: '1979-2',
      })
    ).toBe(false);
  });

  it('shows the older lectionaries’ psalms only when an office reads one', () => {
    const psalms = setting('historic_lectionary_psalms');
    const on = { alternative_lectionaries: 'on' };
    expect(isSettingShown(psalms, on)).toBe(false);
    expect(
      isSettingShown(psalms, { ...on, morning_prayer_lectionary: '1979-2' })
    ).toBe(false);
    for (const value of ['rec-2005', '1945', '1928']) {
      expect(
        isSettingShown(psalms, { ...on, evening_prayer_lectionary: value })
      ).toBe(true);
    }
    expect(
      isSettingShown(psalms, {
        alternative_lectionaries: 'off',
        morning_prayer_lectionary: '1945',
      })
    ).toBe(false);
  });

  it('shows every other setting', () => {
    expect(isSettingShown(setting('psalter'), {})).toBe(true);
    expect(isSettingShown(setting('alternative_lectionaries'))).toBe(true);
  });
});
