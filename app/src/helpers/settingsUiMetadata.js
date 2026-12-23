const SETTING_TYPE_DEFAULTS = {
  1: { category: 'Prayer', priority: 120 },
  2: { category: 'More Options', priority: 520 },
  3: { category: 'Expert', priority: 820 },
};

/*
  Settings are grouped on the Settings page by category, in this order.
  Unknown categories from the API are shown after these, alphabetically.
*/
export const SETTING_CATEGORIES = [
  { key: 'Language', label: 'Language & translation' },
  { key: 'Readings', label: 'Readings & psalms' },
  { key: 'Prayer', label: 'Prayers' },
  { key: 'Calendar', label: 'Calendar & seasons' },
  { key: 'Litany', label: 'The Great Litany' },
  { key: 'Conclusion', label: 'Closing prayers' },
  { key: 'Audio', label: 'Audio' },
  { key: 'More Options', label: 'More options' },
  { key: 'Expert', label: 'Advanced' },
];

/*
  Settings that refine a choice of another setting: shown inside that
  setting's open panel, once it has the value they wait for.
*/
export const NESTED_SETTINGS = {
  aelfric_occasional_prayers: { within: 'saint_aelfric_customary', when: 'on' },
};

/*
  The API files every setting under 'Daily Office' or 'Family Prayer'
  (site_name). These it files under the Daily Office, but Family Prayer reads
  them too, so the app shows them under a heading of their own.
*/
export const ALL_SERVICES = 'All services';

const SHARED_SETTINGS = [
  'display_language',
  'language_style',
  'language_style_for_our_father',
  'bible_translation',
  'psalm_translation',
  'psalm_style',
  'reading_headings',
  'reading_audio',
  'commemoration_info',
];

// The services a setting belongs to: ALL_SERVICES, or its site_name.
export function settingSite(setting) {
  return SHARED_SETTINGS.includes(setting.name)
    ? ALL_SERVICES
    : setting.site_name;
}

export const SETTINGS_UI_FALLBACK_METADATA = {
  display_language: {
    category: 'Language',
    priority: 1,
    keywords: ['chinese', 'spanish', 'español', '中文'],
  },
  language_style: {
    category: 'Language',
    priority: 2,
    keywords: ['traditional', 'contemporary', 'thee', 'you'],
  },
  bible_translation: {
    category: 'Language',
    priority: 3,
    keywords: ['esv', 'kjv', 'rsv', 'nrsv', 'version'],
  },
  psalm_translation: {
    category: 'Language',
    priority: 4,
    keywords: ['psalter', 'coverdale', 'traditional', 'contemporary'],
    helpShort: 'Family Prayer uses it for its psalms too.',
  },
  language_style_for_our_father: {
    category: 'Language',
    priority: 5,
    keywords: ['lords prayer', 'our father', 'kyrie'],
  },
  psalm_style: {
    category: 'Readings',
    priority: 12,
    keywords: ['antiphonal', 'unison', 'half verse', 'whole verse'],
  },
  commemoration_info: {
    category: 'Calendar',
    priority: 170,
    keywords: [
      'saints',
      'biography',
      'hagiography',
      'wikipedia',
      'bios',
      'lesser feasts and fasts',
      'great cloud of witnesses',
      'for all the saints',
    ],
  },
  great_litany_ending: {
    category: 'Litany',
    priority: 295,
    keywords: ['supplication', 'short ending'],
  },
  psalter: {
    category: 'Readings',
    priority: 10,
    keywords: ['psalms', 'cycle', 'morning prayer', 'evening prayer'],
  },
  reading_cycle: {
    category: 'Readings',
    priority: 20,
    keywords: ['lectionary', 'one year', 'two year'],
  },
  reading_length: {
    category: 'Readings',
    priority: 30,
    keywords: ['abbreviated', 'full readings'],
  },
  apocrypha_readings: {
    category: 'Readings',
    priority: 35,
    keywords: ['apocrypha', 'alternate', 'deuterocanon', 'first lesson'],
  },
  alternative_lectionaries: {
    category: 'Readings',
    priority: 36,
    keywords: [
      'lectionary',
      '1979',
      'episcopal',
      'church year',
      'midday',
      'whole bible',
    ],
  },
  morning_evening_prayer_lectionary: {
    category: 'Readings',
    priority: 37,
    keywords: [
      'lectionary',
      '1979',
      '1928',
      '1945',
      'reformed episcopal',
      'psalms',
      'three readings',
      'two readings',
    ],
  },
  midday_prayer_lectionary: {
    category: 'Readings',
    priority: 38,
    keywords: ['lectionary', '1979', 'noonday', 'supplement', 'whole bible'],
  },
  midday_prayer_psalms: {
    category: 'Readings',
    priority: 38.5,
    keywords: [
      'psalms',
      'noonday',
      'aelfric',
      'customary',
      'psalm 119',
      'ascent',
    ],
  },
  additional_readings: {
    category: 'Readings',
    priority: 225,
    keywords: [
      'patristic',
      'church fathers',
      'catena aurea',
      'commentary',
      'homily',
      'gospel',
      'matins',
      'breviary',
      'keble',
      'christian year',
      'poem',
      'benedict',
      'oblate',
      'monastic',
    ],
  },
  reading_audio: {
    category: 'Audio',
    priority: 40,
    keywords: ['esv', 'scripture audio', 'player'],
    helpShort: 'Controls whether scripture content audio is included.',
  },
  canticle_rotation: {
    category: 'Prayer',
    priority: 50,
    keywords: ['canticles', 'seasonal', 'traditional'],
  },
  lectionary: {
    category: 'Calendar',
    priority: 180,
    keywords: ['sunday', 'holy day', 'eucharistic readings'],
  },
  confession: {
    category: 'Prayer',
    priority: 190,
    keywords: ['intro', 'exhortation'],
  },
  absolution: {
    category: 'Prayer',
    priority: 200,
    keywords: ['priest', 'lay', 'deacon'],
  },
  daily_examen: {
    category: 'Prayer',
    priority: 205,
    keywords: [
      'examen',
      'evening prayer',
      'compline',
      'confession',
      'examination of conscience',
    ],
  },
  morning_prayer_invitatory: {
    category: 'Prayer',
    priority: 210,
    keywords: [
      'venite',
      'jubilate',
      'pascha nostrum',
      'canticle of the martyred',
    ],
  },
  reading_headings: {
    category: 'Readings',
    priority: 220,
    keywords: ['esv headings', 'headings'],
  },
  national_holidays: {
    category: 'Calendar',
    priority: 240,
    keywords: ['us', 'canada', 'holiday collects'],
  },
  suffrages: {
    category: 'Prayer',
    priority: 250,
    keywords: ['evening prayer', 'set a', 'set b'],
  },
  collects: {
    category: 'Prayer',
    priority: 260,
    keywords: ['additional collects', 'fixed', 'rotating'],
  },
  saint_aelfric_customary: {
    category: 'Prayer',
    priority: 265,
    keywords: [
      'aelfric',
      'customary',
      'opening sentences',
      'gloria patri',
      'prayer for mission',
      'midday',
      'compline',
    ],
  },
  aelfric_occasional_prayers: {
    category: 'Prayer',
    priority: 266,
    keywords: [
      'aelfric',
      'customary',
      'occasional prayers',
      'prayer cycle',
      'two week',
    ],
  },
  pandemic_prayers: {
    category: 'Prayer',
    priority: 270,
    keywords: ['pandemic', 'special collects'],
  },
  mp_great_litany: {
    category: 'Litany',
    priority: 280,
    keywords: ['morning prayer litany', 'wednesday', 'friday', 'sunday'],
  },
  ep_great_litany: {
    category: 'Litany',
    priority: 290,
    keywords: ['evening prayer litany', 'wednesday', 'friday', 'sunday'],
  },
  general_thanksgiving: {
    category: 'Conclusion',
    priority: 300,
    keywords: ['thanksgiving'],
  },
  chrysostom: {
    category: 'Conclusion',
    priority: 310,
    keywords: ['group prayer', 'st john chrysostom'],
  },
  grace: {
    category: 'Conclusion',
    priority: 320,
    keywords: ['conclusion', 'rotating grace'],
  },
  o_antiphons: {
    category: 'Calendar',
    priority: 330,
    keywords: ['advent', 'seasonal', 'o come o come emmanuel'],
  },
  family_readings: {
    category: 'Readings',
    priority: 10,
    keywords: ['family prayer', 'brief', 'long'],
  },
  family_reading_audio: {
    category: 'Audio',
    priority: 40,
    keywords: ['family prayer audio', 'esv'],
    helpShort: 'Needs Reading Audio, under All services, to be on as well.',
  },
  family_collect: {
    category: 'Prayer',
    priority: 50,
    keywords: ['collect', 'time of day', 'day of week', 'day of year'],
  },
  'family-opening-sentence': {
    category: 'Prayer',
    priority: 190,
    keywords: ['opening sentence', 'seasonal'],
  },
  'family-creed': {
    category: 'Prayer',
    priority: 200,
    keywords: ['apostles creed'],
  },
};

function asTrimmedString(value) {
  if (typeof value !== 'string') {
    return null;
  }
  const result = value.trim();
  return result.length ? result : null;
}

function sanitizeHtml(input) {
  if (!input) {
    return '';
  }
  return String(input)
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizePriority(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function normalizeKeywords(input) {
  if (Array.isArray(input)) {
    return input
      .map((keyword) => asTrimmedString(keyword))
      .filter((keyword) => keyword !== null);
  }
  const value = asTrimmedString(input);
  if (!value) {
    return [];
  }
  return value
    .split(',')
    .map((part) => asTrimmedString(part))
    .filter((part) => part !== null);
}

function getSettingTypeDefaults(settingType) {
  return SETTING_TYPE_DEFAULTS[settingType] || SETTING_TYPE_DEFAULTS[2];
}

export function resolveSettingUiMetadata(setting) {
  const fallback = SETTINGS_UI_FALLBACK_METADATA[setting.name] || {};
  const defaults = getSettingTypeDefaults(setting.setting_type);

  const category =
    asTrimmedString(setting.ui_category) ||
    fallback.category ||
    defaults.category;

  const priority =
    normalizePriority(setting.ui_priority) ??
    fallback.priority ??
    defaults.priority;

  const keywords = Array.from(
    new Set([
      ...normalizeKeywords(fallback.keywords),
      ...normalizeKeywords(setting.ui_keywords),
    ])
  );

  const helpShort =
    asTrimmedString(setting.ui_help_short) || fallback.helpShort || '';

  return {
    category,
    priority,
    keywords,
    helpShort,
  };
}

export function createNormalizedApiSetting(setting, persist) {
  const metadata = resolveSettingUiMetadata(setting);
  return {
    source: 'api',
    site: setting.site_name || 'global',
    persist,
    ...metadata,
    ...setting,
  };
}

export function buildSettingSearchText(setting) {
  const pieces = [
    setting.title,
    setting.description,
    setting.helpShort,
    ...(setting.keywords || []),
    ...(setting.options || []).flatMap((option) => [
      option.name,
      option.description,
      option.value,
    ]),
  ];
  return sanitizeHtml(pieces.join(' ')).toLowerCase();
}

export function matchesSettingSearch(setting, query) {
  const normalizedQuery = asTrimmedString(query)?.toLowerCase();
  if (!normalizedQuery) {
    return true;
  }
  return buildSettingSearchText(setting).includes(normalizedQuery);
}

// Every choice from a list, by the name the server gives it ("a-c").
const everyChoice = (names) =>
  names
    .reduce((sets, name) => [...sets, ...sets.map((s) => [...s, name])], [[]])
    .reduce((all, set) => ({ ...all, [set.join('-') || 'off']: set }), {});

/*
  Settings shown as checkboxes, such as one for each office, rather than one
  choice from a list. The setting still holds a single value; each is listed here with the
  boxes it checks. The boxes are the options that check just one.
*/
const MULTI_CHOICE_SETTINGS = {
  daily_examen: {
    off: [],
    evening_prayer: ['evening_prayer'],
    compline: ['compline'],
    both: ['evening_prayer', 'compline'],
  },
  additional_readings: everyChoice(['fathers', 'homilies', 'keble', 'rule']),
};

export function isMultiChoice(setting) {
  return Boolean(MULTI_CHOICE_SETTINGS[setting.name]);
}

/*
  What a reader can pick in a setting: each option, whether it is selected,
  and the value the setting takes when it is picked (or, for a checkbox,
  picked or cleared).
*/
export function settingChoices(setting, value) {
  const options = setting.options || [];
  const boxesByValue = MULTI_CHOICE_SETTINGS[setting.name];
  if (!boxesByValue) {
    return options.map((option) => ({
      option,
      selected: option.value === value,
      next: option.value,
    }));
  }
  const checked = boxesByValue[value] || [];
  return options
    .filter(({ value: box }) => boxesByValue[box]?.length === 1)
    .map((option) => {
      const selected = checked.includes(option.value);
      const after = selected
        ? checked.filter((box) => box !== option.value)
        : [...checked, option.value];
      const next = Object.keys(boxesByValue).find(
        (each) =>
          boxesByValue[each].length === after.length &&
          boxesByValue[each].every((box) => after.includes(box))
      );
      return { option, selected, next };
    });
}

export function slugifyLabel(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/*
  Settings that only matter after another choice: the other lectionaries and
  the Midday psalms wait for Alternative Lectionaries. Given the reader's
  values, each says whether it is shown.
*/
const usesAlternatives = (values) => values.alternative_lectionaries === 'on';

const SETTING_CONDITIONS = {
  morning_evening_prayer_lectionary: usesAlternatives,
  midday_prayer_lectionary: usesAlternatives,
  midday_prayer_psalms: usesAlternatives,
};

export function isSettingShown(setting, values = {}) {
  const condition = SETTING_CONDITIONS[setting.name];
  return !condition || condition(values || {});
}

/*
  Choices that only matter beside another choice: each supplementary Midday
  lectionary completes one Morning and Evening Prayer lectionary (the server
  reads it only beside that one: office/midday_readings.py).
*/
const OPTION_CONDITIONS = {
  midday_prayer_lectionary: {
    'aelfric-supplement': (values) =>
      (values.morning_evening_prayer_lectionary || '2019') === '2019',
    '1979-supplement': (values) =>
      ['1979-2', '1979-3'].includes(values.morning_evening_prayer_lectionary),
  },
};

function isOptionShown(settingName, optionValue, values) {
  const condition = OPTION_CONDITIONS[settingName]?.[optionValue];
  return !condition || condition(values || {});
}

// The setting with only the choices that matter, given the reader's values.
export function withShownOptions(setting, values = {}) {
  if (!OPTION_CONDITIONS[setting.name]) return setting;
  return {
    ...setting,
    options: (setting.options || []).filter((option) =>
      isOptionShown(setting.name, option.value, values)
    ),
  };
}

// The choice in effect: the default while the one saved doesn't matter.
export function shownValue(setting, value, values = {}) {
  return isOptionShown(setting.name, value, values)
    ? value
    : setting.options?.[0]?.value;
}
