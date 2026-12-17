import { describe, expect, it } from 'vitest';
import {
  buildSettingSearchText,
  createNormalizedApiSetting,
  describedForLectionary,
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

describe('describedForLectionary', () => {
  const cycle = {
    name: 'reading_cycle',
    description: 'Read through most of the Bible…',
    options: [
      { value: '1', name: 'One Year', description: 'Each year.' },
      { value: '2', name: 'Two Year', description: 'In two years.' },
    ],
  };

  it('keeps the Reading Cycle as it is with the 2019 lectionary', () => {
    expect(describedForLectionary(cycle, '2019')).toBe(cycle);
  });

  it('describes the Reading Cycle for the 1979 lectionary', () => {
    const described = describedForLectionary(cycle, '1979');
    expect(described.description).toContain('1979 lectionary');
    expect(described.options.map((o) => [o.value, o.name])).toEqual([
      ['1', 'Both Offices'],
      ['2', 'One Office'],
    ]);
    expect(cycle.options[0].name).toBe('One Year');
  });

  it('leaves other settings alone', () => {
    const other = { name: 'psalter', options: [] };
    expect(describedForLectionary(other, '1979')).toBe(other);
  });
});
