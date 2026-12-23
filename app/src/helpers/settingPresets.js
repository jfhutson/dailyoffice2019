/*
  Presets for the Daily Office settings
  =====================================
  Named groups of choices to start from. A preset changes only the settings it
  names, and only to options the server offers, so the rest stay as they are.
*/
export const SETTING_PRESETS = [
  {
    key: 'traditional',
    name: 'Traditional',
    description:
      'Traditional language, the King James Version, the psalms in thirty days, and the forms of the classic Prayer Books.',
    values: {
      language_style: 'traditional',
      language_style_for_our_father: 'traditional',
      psalm_translation: 'traditional',
      bible_translation: 'kjv',
      psalter: '30',
      canticle_rotation: 'default',
      morning_prayer_invitatory: 'invitatory_traditional',
      suffrages: 'traditional',
      collects: 'fixed',
      grace: 'traditional',
      mp_great_litany: 'mp_litany_w_f_s',
    },
  },
  {
    key: 'shorter',
    name: 'Shorter',
    description:
      'The psalms in sixty days, abbreviated readings over two years, the short confession, and no Great Litany.',
    values: {
      psalter: '60',
      reading_cycle: '2',
      reading_length: 'abbreviated',
      confession: 'short',
      mp_great_litany: 'mp_litany_off',
      ep_great_litany: 'ep_litany_off',
    },
  },
  {
    key: 'variety',
    name: 'More variety',
    description:
      'Canticles, invitatory, suffrages, collects, and the closing Grace that change with the day and season.',
    values: {
      canticle_rotation: '1979',
      morning_prayer_invitatory: 'invitatory_rotating',
      suffrages: 'rotating',
      collects: 'rotating',
      grace: 'rotating',
    },
  },
];

// What the preset would change in these settings.
export function presetChanges(preset, settings, availableSettings) {
  const changes = {};
  (availableSettings || []).forEach(({ name, options = [] }) => {
    const value = preset.values[name];
    if (!options.some((option) => option.value === value)) return;
    // A Bible in the reader's own language stays.
    if (
      name === 'bible_translation' &&
      (settings.display_language ?? 'english') !== 'english'
    ) {
      return;
    }
    if ((settings[name] ?? options[0].value) !== value) changes[name] = value;
  });
  return changes;
}
