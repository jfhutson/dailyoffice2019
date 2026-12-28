const SETTING_TYPE_DEFAULTS = {
  1: { category: 'Prayer', priority: 120 },
  2: { category: 'More Options', priority: 520 },
  3: { category: 'Expert', priority: 820 },
};

/*
  The tabs of the Settings page (Display, the last, is its own component):
  what a reader wants to change, not which service it is for. Within a tab,
  settings follow the order of `names`; under Prayers, that of the service.
  A setting not named here goes to the group that takes its category.
*/
export const SETTING_TABS = [
  {
    value: 'language',
    label: 'Language',
    note: 'The language and translations, and what is read aloud.',
    groups: [
      {
        key: 'language',
        label: 'Language & translation',
        categories: ['Language'],
        names: [
          'display_language',
          'language_style',
          'bible_translation',
          'psalm_translation',
          'language_style_for_our_father',
        ],
      },
      {
        key: 'audio',
        label: 'Audio',
        categories: ['Audio'],
        names: ['audio_player', 'reading_audio', 'family_reading_audio'],
      },
    ],
  },
  {
    value: 'readings',
    label: 'Readings',
    note: 'Which psalms and lessons are read, and how.',
    groups: [
      {
        key: 'psalms',
        label: 'Psalms',
        names: [
          'psalter',
          'psalm_style',
          'gloria_patri',
          'chant_mode',
          'compline_psalms',
          'psalm_argumenta',
        ],
      },
      {
        key: 'lessons',
        label: 'Lessons',
        categories: ['Readings'],
        names: [
          'reading_cycle',
          'reading_length',
          'family_readings',
          'lectionary',
          'apocrypha_readings',
          'alternative_lectionaries',
          'morning_evening_prayer_lectionary',
          'midday_prayer_lectionary',
          'midday_prayer_psalms',
          'additional_readings',
          'christian_year_office',
          'rule_of_benedict_office',
          'saints_lives_office',
          'office_hymns',
          'hymn_music',
          'compline_reading',
          'reading_headings',
        ],
      },
    ],
  },
  {
    value: 'prayers',
    label: 'Prayers',
    note: 'The rest of each service, in the order it is prayed.',
    groups: [
      {
        key: 'throughout',
        label: 'Throughout the service',
        names: ['daily_hours', 'sign_of_the_cross'],
      },
      {
        key: 'opening',
        label: 'Opening & confession',
        names: [
          'office_opening_sentence',
          'family-opening-sentence',
          'confession',
          'absolution',
          'daily_examen',
          'evening_prayer_examen_confession',
          'compline_examen_confession',
          'morning_prayer_invitatory',
        ],
      },
      {
        key: 'canticles',
        label: 'Canticles',
        names: ['canticle_rotation'],
      },
      {
        key: 'prayers',
        label: 'Creed, collects & litany',
        categories: ['Prayer', 'Litany'],
        names: [
          'morning_prayer_creed',
          'family-creed',
          'suffrages',
          'collects',
          'prayer_for_mission',
          'occasional_prayers',
          'midday_collect',
          'compline_prayers',
          'family_collect',
          'national_holidays',
          'pandemic_prayers',
          'mp_great_litany',
          'ep_great_litany',
          'great_litany_ending',
        ],
      },
      {
        key: 'closing',
        label: 'Closing prayers',
        categories: ['Conclusion'],
        names: ['general_thanksgiving', 'chrysostom', 'grace'],
      },
      {
        key: 'seasons',
        label: 'Seasons & saints',
        categories: ['Calendar'],
        names: ['sunday_holy_days', 'commemoration_info', 'o_antiphons'],
      },
      // The last group takes whatever no other does.
      { key: 'more', label: 'More options', names: [] },
    ],
  },
];

/*
  Settings that refine a choice of another setting: shown inside that
  setting's open panel, under the choice they wait for, once it is made.
*/
export const NESTED_SETTINGS = {
  evening_prayer_examen_confession: {
    within: 'daily_examen',
    when: 'evening_prayer',
  },
  compline_examen_confession: { within: 'daily_examen', when: 'compline' },
  matins_sermons_office: { within: 'additional_readings', when: 'sermons' },
  christian_year_office: { within: 'additional_readings', when: 'keble' },
  rule_of_benedict_office: { within: 'additional_readings', when: 'rule' },
  saints_lives_office: { within: 'additional_readings', when: 'lives' },
  office_hymns: { within: 'additional_readings', when: 'hymns' },
  hymn_music: { within: 'additional_readings', when: 'hymns' },
};

const GROUPS = SETTING_TABS.flatMap((tab) =>
  tab.groups.map((group) => ({ ...group, tab: tab.value }))
);

// Where a setting goes: its tab, its group, and its place in the group.
function placeSetting(name, category) {
  const group =
    GROUPS.find(({ names }) => names.includes(name)) ||
    GROUPS.find(({ categories }) => categories?.includes(category)) ||
    GROUPS.at(-1);
  const place = group.names.indexOf(name);
  return {
    tab: group.tab,
    group: group.key,
    place: place < 0 ? group.names.length : place,
  };
}

export const DAILY_OFFICE = 'Daily Office';
export const FAMILY_PRAYER = 'Family Prayer';
export const ALL_SERVICES = 'all';

// The API files these under the Daily Office, but Family Prayer reads them too.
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

/** The services a setting changes: Daily Office, Family Prayer or both. */
export function settingServices(setting) {
  if (setting.services) return setting.services;
  return SHARED_SETTINGS.includes(setting.name)
    ? [DAILY_OFFICE, FAMILY_PRAYER]
    : [setting.site_name].filter(Boolean);
}

// Settings that change only one office, shown in place of the Daily Office.
const ONE_OFFICE = { lectionary: 'Morning Prayer' };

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
  gloria_patri: {
    category: 'Readings',
    priority: 14,
    keywords: ['psalms', 'doxology', 'glory be'],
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
      'homily',
      'sermon',
      'saints',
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
  matins_sermons_office: {
    category: 'Readings',
    priority: 226,
    keywords: ['sermon', 'church fathers', 'patristic', 'matins', 'breviary'],
  },
  christian_year_office: {
    category: 'Readings',
    priority: 227,
    keywords: ['keble', 'christian year', 'poem'],
  },
  rule_of_benedict_office: {
    category: 'Readings',
    priority: 228,
    keywords: ['benedict', 'oblate', 'monastic'],
  },
  saints_lives_office: {
    category: 'Readings',
    priority: 229,
    keywords: ['saints', 'lives', 'legends', 'biography', 'matins', 'breviary'],
  },
  office_hymns: {
    category: 'Readings',
    priority: 230,
    keywords: ['hymnal', 'sing', 'sarum', 'ken', 'breviary'],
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
  evening_prayer_examen_confession: {
    category: 'Prayer',
    priority: 206,
    keywords: ['examen', 'evening prayer', 'confession'],
  },
  compline_examen_confession: {
    category: 'Prayer',
    priority: 207,
    keywords: ['examen', 'compline', 'confession'],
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
  office_opening_sentence: {
    category: 'Prayer',
    priority: 189,
    keywords: ['aelfric', 'customary', 'opening sentences', 'seasonal'],
  },
  morning_prayer_creed: {
    category: 'Prayer',
    priority: 199,
    keywords: [
      'aelfric',
      'customary',
      'apostles creed',
      'athanasian creed',
      'quicunque vult',
    ],
  },
  prayer_for_mission: {
    category: 'Prayer',
    priority: 261,
    keywords: ['aelfric', 'customary', 'mission', 'collects'],
  },
  occasional_prayers: {
    category: 'Prayer',
    priority: 262,
    keywords: [
      'aelfric',
      'customary',
      'prayer cycle',
      'two week',
      'thanksgivings',
    ],
  },
  midday_collect: {
    category: 'Prayer',
    priority: 263,
    keywords: ['aelfric', 'customary', 'midday prayer', 'noon'],
  },
  compline_psalms: {
    category: 'Readings',
    priority: 15,
    keywords: ['aelfric', 'customary', 'compline', 'night'],
  },
  compline_reading: {
    category: 'Readings',
    priority: 36,
    keywords: ['aelfric', 'customary', 'compline', 'night', 'scripture'],
  },
  compline_prayers: {
    category: 'Prayer',
    priority: 264,
    keywords: ['aelfric', 'customary', 'compline', 'night', 'collects'],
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
    note: 'Works only while Reading Audio is on as well.',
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
    note: fallback.note || '',
  };
}

export function createNormalizedApiSetting(setting, persist) {
  const metadata = resolveSettingUiMetadata(setting);
  const services = settingServices(setting);
  const familyOnly = services.length === 1 && services[0] === FAMILY_PRAYER;
  return {
    source: 'api',
    site: setting.site_name || 'global',
    persist,
    ...metadata,
    ...placeSetting(setting.name, metadata.category),
    ...setting,
    title: familyOnly ? `${setting.title} at ${FAMILY_PRAYER}` : setting.title,
    services,
    usedIn: ONE_OFFICE[setting.name] || services.join(' and '),
  };
}

/** Whether a service uses the setting, or any does (ALL_SERVICES). */
export function isUsedIn({ services }, service) {
  return service === ALL_SERVICES || services.includes(service);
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

// A row of several settings matches when any of them does.
export function matchesSettingSearch(setting, query) {
  const normalizedQuery = asTrimmedString(query)?.toLowerCase();
  if (!normalizedQuery) {
    return true;
  }
  return [setting, ...(setting.parts || [])].some((each) =>
    buildSettingSearchText(each).includes(normalizedQuery)
  );
}

/** The name of the choice the setting has now. */
export function settingLabel(setting, value) {
  const match = (setting.options || []).find((o) => o.value === value);
  return match?.summary || match?.name || '';
}

export function isSettingChanged(setting, value) {
  const first = (setting.options || [])[0];
  const standard = setting.defaultValue ?? first?.value;
  return Boolean(first) && value !== standard;
}

// Every choice from a list, by its names joined ("a-c"), or "off".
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
  additional_readings: everyChoice([
    'homilies',
    'sermons',
    'keble',
    'rule',
    'lives',
    'hymns',
  ]),
  // reading_length with family_readings (helpers/readingLengths.js).
  reading_lengths: everyChoice(['daily_office', 'family_prayer']),
  // mp_great_litany with ep_great_litany (helpers/combinedSettings.js).
  great_litany_offices: everyChoice(['morning_prayer', 'evening_prayer']),
};

// The boxes a value of the setting checks.
export function settingBoxes(settingName, value) {
  return MULTI_CHOICE_SETTINGS[settingName]?.[value] || [];
}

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
    .filter(
      ({ value: box, hidden }) => !hidden && boxesByValue[box]?.length === 1
    )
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

// How many rows a search finds: a nested setting is in its parent's row.
export function countMatchingRows(settings, query) {
  return new Set(
    settings
      .filter((setting) => matchesSettingSearch(setting, query))
      .map(({ name }) => NESTED_SETTINGS[name]?.within ?? name)
  ).size;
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
