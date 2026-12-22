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
    keywords: ['saints', 'biography', 'hagiography', 'wikipedia', 'bios'],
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
  morning_prayer_lectionary: {
    category: 'Readings',
    priority: 37,
    keywords: [
      'lectionary',
      '1979',
      '1928',
      '1945',
      'reformed episcopal',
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
  evening_prayer_lectionary: {
    category: 'Readings',
    priority: 39,
    keywords: [
      'lectionary',
      '1979',
      '1928',
      '1945',
      'reformed episcopal',
      'three readings',
      'two readings',
    ],
  },
  lectionary_1979_psalms: {
    category: 'Readings',
    priority: 40,
    keywords: ['psalms', '1979', 'psalter'],
  },
  historic_lectionary_psalms: {
    category: 'Readings',
    priority: 40.5,
    keywords: ['psalms', '1928', '1945', 'reformed episcopal', 'proper psalms'],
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
    helpShort: 'Controls whether scripture content audio is included.',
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

export function slugifyLabel(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/*
  Settings that only matter after another choice: the lectionary for each
  office and the Midday psalms wait for Alternative Lectionaries, the 1979
  psalms for an office that reads the 1979 lectionary, and the older
  lectionaries' psalms for an office that reads one of them. Given the
  reader's values, each says whether it is shown.
*/
const usesLectionary1979 = (values) =>
  ['morning_prayer_lectionary', 'evening_prayer_lectionary'].some((name) =>
    String(values[name] || '').startsWith('1979')
  );

const HISTORIC_LECTIONARIES = ['rec-2005', '1945', '1928'];

const usesHistoricLectionary = (values) =>
  ['morning_prayer_lectionary', 'evening_prayer_lectionary'].some((name) =>
    HISTORIC_LECTIONARIES.includes(String(values[name] || ''))
  );

const SETTING_CONDITIONS = {
  morning_prayer_lectionary: (values) =>
    values.alternative_lectionaries === 'on',
  midday_prayer_lectionary: (values) =>
    values.alternative_lectionaries === 'on',
  midday_prayer_psalms: (values) => values.alternative_lectionaries === 'on',
  evening_prayer_lectionary: (values) =>
    values.alternative_lectionaries === 'on',
  lectionary_1979_psalms: (values) =>
    values.alternative_lectionaries === 'on' && usesLectionary1979(values),
  historic_lectionary_psalms: (values) =>
    values.alternative_lectionaries === 'on' && usesHistoricLectionary(values),
};

export function isSettingShown(setting, values = {}) {
  const condition = SETTING_CONDITIONS[setting.name];
  return !condition || condition(values || {});
}
