/*
  TEST SITE ONLY: not part of the verse numbers pull request.

  The Verse Numbers setting is added by a server migration, and the server
  removes the numbers. The test site talks to the live server, which has
  neither, so this adds the same setting to the list the app shows (Settings
  → Readings) and hides the numbers in the app instead.
*/
const NAME = 'reading_verse_numbers';

export function withVerseNumbersSetting(availableSettings) {
  if (!Array.isArray(availableSettings)) return availableSettings;
  if (availableSettings.some((setting) => setting.name === NAME)) {
    return availableSettings;
  }
  const additional = availableSettings.filter(
    (setting) => setting.site === 1 && setting.setting_type === 2
  );
  const max = (list, key) =>
    list.reduce(
      (most, setting) => Math.max(most, Number(setting[key]) || 0),
      0
    );
  return [
    ...availableSettings,
    {
      uuid: 'test-site-reading-verse-numbers',
      name: NAME,
      title: 'Verse Numbers',
      description:
        'Show or hide verse and chapter numbers in scripture readings and psalms.',
      site: 1,
      site_name: 'Daily Office',
      setting_type: 2,
      setting_type_name: 'Additional Settings',
      order: max(additional, 'order') + 1,
      setting_string_order: max(availableSettings, 'setting_string_order') + 1,
      ui_category: 'Readings',
      ui_priority: 225,
      ui_keywords: ['verse numbers', 'chapter numbers', 'verses'],
      ui_help_short: null,
      options: [
        {
          uuid: 'test-site-verse-numbers-show',
          name: 'Show',
          description: 'Show verse and chapter numbers in readings and psalms',
          value: 'show',
          order: 0,
          abbreviation: 'A',
        },
        {
          uuid: 'test-site-verse-numbers-hide',
          name: 'Hide',
          description: 'Hide verse and chapter numbers in readings and psalms',
          value: 'hide',
          order: 1,
          abbreviation: 'B',
        },
      ],
    },
  ];
}

export function applyVerseNumbers(settings) {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle(
    'hide-verse-numbers',
    settings?.[NAME] === 'hide'
  );
}
