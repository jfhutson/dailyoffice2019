/*
  TEST SITE ONLY. The Eucharistic lectionary at Morning Prayer alone, and its
  Holy Days choice, are server features (uses_mass_readings in
  site/office/api/views/index.py), but the test site talks to the live server,
  which has neither yet. Until it does, this adds the choice to the setting and
  asks the live server for the lectionary that the choice means for one office
  on one day. The answer is the same once the server has the feature.
*/
const NAME = 'lectionary';
const STANDARD = 'daily-office-readings';
const ALL = 'mass-readings';
export const HOLY_DAYS = 'mass-readings-holy-days';

// As site/office/migrations/0040_principal_liturgy_lectionary.py.
const DESCRIPTION =
  'When Morning Prayer is the principal liturgy on a Sunday or Holy Day, the prayer book instructs you to replace the psalms and lessons of the Daily Office with those of the three-year cycle of Sunday and Holy Day readings. On which days do you want to do so? This is generally done only in churches and not when using the Daily Office as a personal devotion at home. Evening Prayer always keeps its own psalms and lessons.';
const OPTIONS = [
  [
    'Standard',
    STANDARD,
    'A',
    'The psalms and lessons of the Daily Office every day',
  ],
  [
    'Holy Days',
    HOLY_DAYS,
    'C',
    'The Eucharistic psalm and lessons on holy days and the days of lesser saints, but those of the Daily Office on every Sunday',
  ],
  [
    'Holy Days & Sundays',
    ALL,
    'B',
    'The Eucharistic psalm and lessons on holy days, the days of lesser saints and Sundays',
  ],
];

export function withPrincipalLiturgyOption(available) {
  if (!Array.isArray(available)) return available;
  return available.map((setting) => {
    if (
      setting.name !== NAME ||
      setting.options.some(({ value }) => value === HOLY_DAYS)
    )
      return setting;
    return {
      ...setting,
      description: DESCRIPTION,
      ui_keywords: [
        ...(setting.ui_keywords || []),
        'morning prayer',
        'principal liturgy',
        'psalms',
      ],
      options: OPTIONS.map(([name, value, abbreviation, description], i) => ({
        uuid: `test-site-${NAME}-${value}`,
        ...setting.options.find((option) => option.value === value),
        name,
        description,
        order: i,
        value,
        abbreviation,
      })),
    };
  });
}

// The settings with the lectionary this office of the Daily Office has that day.
export function withLectionaryOf(settings, office, date) {
  const chosen = settings?.[NAME];
  if (![HOLY_DAYS, ALL].includes(chosen)) return settings;
  if (office === 'evening_prayer') return { ...settings, [NAME]: STANDARD };
  if (office !== 'morning_prayer' || chosen === ALL) return settings;
  return { ...settings, [NAME]: date.getDay() === 0 ? STANDARD : ALL };
}

/*
  Whether an office has the Eucharist's psalm and lessons, which no other
  lectionary replaces. (The server sends a Third Lesson only then;
  eucharistAtMorningPrayerFallback.js marks its own.)
*/
export function hasEucharistLessons(modules, settings) {
  return (
    settings?.[NAME] === ALL &&
    modules.some(
      (m) => m.eucharist || (m.name === 'Third Reading' && m.lines?.length > 0)
    )
  );
}
