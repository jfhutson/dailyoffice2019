/*
  TEST SITE ONLY. The Saint Aelfric Customary is a server feature
  (site/office/aelfric_customary.py, with AelfricCanticleTable in
  office/canticles.py), but the test site talks to the live server, which
  doesn't have it yet. Until it does, this adds the settings in the app (the
  Saint Aelfric Customary switch, the Occasional Prayer Cycle switch that
  shows once it is on (SettingsPanel.vue), and a "Saint Aelfric Customary"
  choice under Canticle Rotation, Morning Prayer Invitatory and Great Litany
  Ending), and reshapes each office after it loads:

  - The texts the server keeps in code (opening sentences, invitatory
    antiphons, the Midday and Compline collects, Compline's printed readings)
    come from aelfricCustomaryData.json, exported from those server classes,
    and so do the Athanasian Creed and the Canticle of the Martyred, which the
    live server doesn't have.
  - The canticles are the live server's REC 2011 rotation, asked for again,
    with the Customary's two differences; the Litany is asked for again with
    the ending the Customary appoints.
  - The Prayers for Mission and the Occasional Prayers come from the live
    collects API, and the Compline readings the Customary adds from its Bible
    API in the reader's translation.
  - Compline's psalms are the four the server already sends, with the day's
    kept (and their chant).

  Texts are in English, as the server's are; the office audio, made by the
  live server, doesn't follow the Customary. Once the server sends the
  setting itself, none of this runs.
*/
import data from './aelfricCustomaryData.json';
import { dayUrl, officeUrl } from '@/offline/urls';
import { bibleSources, easter, line } from './lectionary1979Fallback';
import { CUSTOMARY, sourced } from './readingSources';

const CHOICE = 'aelfric';
const linkTo = (page) =>
  `<a href="https://saint-aelfric-customary.org/${page}/" target="_blank" rel="noopener noreferrer">Saint Aelfric Customary</a>`;
const LINK = linkTo('table-of-contents');

// As office/migrations/0041_saint_aelfric_settings.py. The first two stand
// where the two settings they replace did in share links.
const SETTINGS = [
  {
    name: 'office_opening_sentence',
    title: 'Opening Sentence at Morning & Evening Prayer',
    category: 'Prayer',
    priority: 189,
    keywords: ['opening sentences', 'seasonal'],
    description:
      'Choose the sentence of Scripture that begins Morning and Evening Prayer.',
    first: [
      'Prayer Book',
      'prayer_book',
      'By the season, and by the day of the week outside the seasons',
    ],
    page: 'table-of-contents',
    customary:
      'the season’s sentence on Sundays and holy days, and one by the day of the week on other days',
  },
  {
    name: 'occasional_prayers',
    title: 'Occasional Prayers',
    category: 'Prayer',
    priority: 262,
    keywords: ['prayer cycle', 'two week', 'thanksgivings'],
    description:
      'Add some of the Prayer Book’s Occasional Prayers after the collects at Morning and Evening Prayer.',
    first: ['Off', 'off', 'No added prayers'],
    page: 'table-of-contents',
    customary:
      'a few at each office, going through them all in two weeks; none at Morning Prayer on Wednesday and Friday, the days of the Great Litany',
  },
  {
    name: 'morning_prayer_creed',
    title: 'Creed at Morning Prayer',
    category: 'Prayer',
    priority: 199,
    keywords: ['apostles creed', 'athanasian creed', 'quicunque vult'],
    description: 'Choose the creed said after the lessons at Morning Prayer.',
    first: ['Apostles’ Creed', 'apostles', 'Every day'],
    page: 'customary-morning-prayer',
    customary:
      'the Athanasian Creed in place of the Apostles’ Creed on thirteen feasts, among them Christmas Day, Easter Day and Trinity Sunday',
  },
  {
    name: 'prayer_for_mission',
    title: 'Prayer for Mission',
    category: 'Prayer',
    priority: 261,
    keywords: ['mission', 'collects'],
    description:
      'Choose which of the three Prayers for Mission is said at Morning and Evening Prayer.',
    first: ['Rotating', 'rotating', 'Each in turn, a different one every day'],
    page: 'table-of-contents',
    customary: 'each on its own days of the week',
  },
  {
    name: 'midday_collect',
    title: 'Midday Prayer Collects',
    category: 'Prayer',
    priority: 263,
    keywords: ['midday prayer', 'noon'],
    description: 'Choose the collects said at Midday Prayer.',
    first: [
      'Two collects',
      'prayer_book',
      'The first and one of the others in turn, with their own on some feasts',
    ],
    page: 'customary-midday-prayer',
    customary: 'one collect, by the day of the week',
  },
  {
    name: 'compline_psalms',
    title: 'Compline Psalms',
    category: 'Readings',
    priority: 15,
    keywords: ['compline', 'night'],
    description: 'Choose the psalms said at Compline.',
    first: ['All four', 'all', 'Psalms 4, 31:1-6, 91 and 134 every night'],
    page: 'customary-compline',
    customary: 'all four on Sunday, and two of them on each other night',
  },
  {
    name: 'compline_reading',
    title: 'Compline Reading',
    category: 'Readings',
    priority: 36,
    keywords: ['compline', 'night', 'scripture'],
    description: 'Choose the short reading at Compline.',
    first: [
      'Prayer Book',
      'prayer_book',
      'The four readings printed in Compline, by the day of the week',
    ],
    page: 'customary-compline',
    customary: 'a reading for each weekday, and on Sunday one for the season',
  },
  {
    name: 'compline_prayers',
    title: 'Compline Collects',
    category: 'Prayer',
    priority: 264,
    keywords: ['compline', 'night', 'collects'],
    description: 'Choose the collects said at Compline.',
    first: [
      'Three collects',
      'prayer_book',
      'Three each night, by the day of the week',
    ],
    page: 'customary-compline',
    customary:
      'two each night: the collect of the day, and one of the two prayers that follow the collects',
  },
];
const CHOICES = {
  canticle_rotation: `The Seasonal Rotation as the ${LINK} keeps it: the Te Deum on Sundays, feasts, Christmastide and Maundy Thursday, and the Nunc dimittis at Evening Prayer except on weekdays of Advent, Lent, Epiphany and after Trinity`,
  morning_prayer_invitatory: `As the ${LINK} directs: the Venite, with its last verses in Advent and Lent, on Ember Days and on Fridays, the Jubilate when Psalm 95 is appointed, the Pascha nostrum in Easter Week, and the Canticle of the Martyred on the holy days of martyrs`,
  great_litany_ending: `As the ${LINK} directs: the Supplication on Fridays, and on other days but Wednesday in Advent, Lent, and on Ember and Rogation Days`,
};
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function serverHasCustomary(available) {
  return (available || []).some(
    (s) => s.name === SETTINGS[0].name && !s.uuid?.startsWith('test-site-')
  );
}

// The available settings with these below Additional Collects.
function withSettings(available, added) {
  const settings = available.filter(
    (s) => !added.some(({ name }) => s.uuid === `test-site-${name}`)
  );
  const index = settings.findIndex((s) => s.name === 'collects');
  if (index < 0) return settings;
  const after = settings[index];
  const stringOrder = Math.max(
    ...settings.map((s) => s.setting_string_order || 0)
  );
  return settings.toSpliced(
    index + 1,
    0,
    ...added.map((setting, position) => ({
      ...after,
      uuid: `test-site-${setting.name}`,
      name: setting.name,
      title: setting.title,
      description: setting.description,
      order: (after.order ?? 0) + 0.5 + position / 100,
      // Appended, so older share links still read.
      setting_string_order: stringOrder + 1 + position,
      ui_category: setting.category,
      ui_priority: setting.priority,
      ui_keywords: ['aelfric', 'customary', ...setting.keywords],
      ui_help_short: null,
      options: [
        setting.first,
        [
          'Saint Aelfric Customary',
          CHOICE,
          `From the ${linkTo(setting.page)}: ${setting.customary}`,
        ],
      ].map(([name, value, description], i) => ({
        uuid: `test-site-${setting.name}-${value}`,
        name,
        description,
        value,
        order: i,
        abbreviation: LETTERS[i],
      })),
    }))
  );
}

/*
  The available settings with the Customary as the last choice of the three
  that cover part of it, and the first two of its own.
*/
export function withCustomarySettings(available) {
  if (!Array.isArray(available) || serverHasCustomary(available))
    return available;
  const settings = available.map((s) => {
    if (!CHOICES[s.name]) return s;
    const options = s.options.filter((o) => o.value !== CHOICE);
    const used = new Set(options.map((o) => o.abbreviation));
    return {
      ...s,
      options: [
        ...options,
        {
          uuid: `test-site-${s.name}-${CHOICE}`,
          name: 'Saint Aelfric Customary',
          description: CHOICES[s.name],
          value: CHOICE,
          order: options.length,
          abbreviation: [...LETTERS].find((letter) => !used.has(letter)),
        },
      ],
    };
  });
  return withSettings(settings, SETTINGS.slice(0, 2));
}

// The others. Call it after every other stand-in, so their share link order
// stays as it was.
export function withMoreCustomarySettings(available) {
  if (!Array.isArray(available) || serverHasCustomary(available))
    return available;
  return withSettings(available, SETTINGS.slice(2));
}

// Settings saved while one switch, and another inside it, held all of these.
export function migratedCustomarySettings(settings) {
  if (!settings) return null;
  const {
    saint_aelfric_customary: customary,
    aelfric_occasional_prayers: occasional,
    ...next
  } = settings;
  if (customary === undefined && occasional === undefined) return null;
  if (customary === 'on') {
    for (const { name } of SETTINGS) {
      if (name !== 'occasional_prayers' || occasional === 'on')
        next[name] = CHOICE;
    }
  }
  return next;
}

// The calendar -------------------------------------------------------------

const FEAST_RANKS = new Set([
  'PRINCIPAL_FEAST',
  'HOLY_DAY',
  'PRECENDENCE_OVER_SUNDAY',
  'OTHER_MAJOR_FEAST',
  'FEAST_OF_OUR_LORD',
]);
const OBSERVANCE_RANKS = new Set(['PRIVILEGED_OBSERVANCE', 'MAJOR_FAST']);
const ADVENT = new Set(['Advent', 'Advent Season']);
const CHRISTMAS = new Set(['Christmastide', 'Christmas Season']);
const EPIPHANY = new Set(['Epiphanytide', 'Epiphany Season']);
const LENT = new Set(['Lent', 'Lenten Season', 'Holy Week']);
const EASTER = new Set(['Eastertide', 'Easter Season']);
const EASTER_FEASTS = new Set(['The Day of Pentecost', 'Trinity Sunday']);

const DAY = 86400000;
const utc = (y, m, d) => new Date(Date.UTC(y, m - 1, d));
const days = (a, b) => Math.round((a - b) / DAY);

/*
  The calendar day as the server's CalendarDate: the API's calendar_day (and,
  on the eve of a feast, the season of the next day, which the evening takes).
  weekday is Python's: Monday 0 to Sunday 6.
*/
export function calendarDate(calendarDay, nextSeason = null) {
  const [y, m, d] = calendarDay.date.split('-').map(Number);
  const date = utc(y, m, d);
  const all = calendarDay.commemorations || [];
  const evening = calendarDay.evening_commemorations?.length
    ? calendarDay.evening_commemorations
    : all;
  const season = calendarDay.season?.name || '';
  return {
    date,
    weekday: (date.getUTCDay() + 6) % 7,
    season,
    eveningSeason: nextSeason || season,
    primary: all[0] || { name: '', rank: null },
    primaryEvening: evening[0] || all[0] || { name: '', rank: null },
    all,
  };
}

// Whether the evening keeps the eve of the next day's feast, so takes its season.
export function keepsEve(calendarDay) {
  const names = new Set((calendarDay.commemorations || []).map((c) => c.name));
  return (calendarDay.evening_commemorations || []).some(
    (c) => !names.has(c.name)
  );
}

const rankName = (c) => c?.rank?.name || '';
const primary = (cal, evening) => (evening ? cal.primaryEvening : cal.primary);
const ranks = (cal) => new Set(cal.all.map(rankName).filter(Boolean));
const isFeast = (cal, evening = false) =>
  FEAST_RANKS.has(rankName(primary(cal, evening)));
const isSundayOrHolyDay = (cal, evening = false) =>
  cal.weekday === 6 ||
  FEAST_RANKS.has(rankName(primary(cal, evening))) ||
  OBSERVANCE_RANKS.has(rankName(primary(cal, evening)));
const isEmberOrRogation = (cal) =>
  ranks(cal).has('EMBER_DAY') || ranks(cal).has('ROGATION_DAY');
const inWhitsunWeek = (cal) =>
  cal.all.some((c) => c.name.includes('Day of Pentecost'));
function isAscension(cal, evening = false) {
  const name = primary(cal, evening).name;
  return (
    name.startsWith('Ascension Day') ||
    name.startsWith('The Sunday after the Ascension')
  );
}

// Proper 1 is the week of the Sunday from May 8 to 14, Proper 29 of November 20 to 26.
export function proper(date) {
  const sunday = new Date(date.getTime() - date.getUTCDay() * DAY);
  const weeks = Math.floor(
    days(sunday, utc(sunday.getUTCFullYear(), 5, 8)) / 7
  );
  return Math.min(Math.max(weeks + 1, 1), 29);
}

// 1 to 5: the week of Lent (Ash Wednesday to the first Saturday counts as the first).
export function lentWeek(date) {
  const weeks = Math.ceil(days(easter(date.getUTCFullYear()), date) / 7);
  return Math.max(1, 7 - weeks);
}

// The rules: aelfric_customary.py ------------------------------------------

const MP_WEEKDAY = {
  0: 'PHILIPPIANS 1:2',
  5: 'PHILIPPIANS 1:2',
  1: 'PSALM 19:14',
  3: 'PSALM 19:14',
};
const EP_WEEKDAY = {
  0: 'JOHN 8:12',
  5: 'JOHN 8:12',
  1: 'PSALM 141:2',
  3: 'PSALM 141:2',
};

export function mpSentence(cal) {
  const name = cal.primary.name;
  const season = cal.season;
  if (name.includes('Thanksgiving Day')) return 'PROVERBS 3:9-10';
  if (season === 'Holy Week') return 'LAMENTATIONS 1:12';
  if (inWhitsunWeek(cal)) return 'ACTS 1:8';
  if (isEmberOrRogation(cal)) return 'MARK 8:34';
  if (isAscension(cal)) return 'HEBREWS 4:14, 16';
  if (!isSundayOrHolyDay(cal)) return MP_WEEKDAY[cal.weekday] || 'PSALM 122:1';
  if (name === 'Trinity Sunday') return 'REVELATION 4:8';
  if (ADVENT.has(season)) return 'ISAIAH 40:3';
  if (CHRISTMAS.has(season)) return 'LUKE 2:10-11';
  if (EPIPHANY.has(season)) return 'MALACHI 1:11';
  if (LENT.has(season))
    return lentWeek(cal.date) <= 3 ? 'MATTHEW 3:2' : 'PSALM 51:9';
  if (EASTER.has(season)) return 'COLOSSIANS 3:1';
  const number = proper(cal.date);
  if (number <= 8) return 'ISAIAH 57:15';
  if (number <= 15) return 'PSALM 43:3';
  if (number <= 22) return 'JOHN 4:23';
  return 'HABAKKUK 2:20';
}

export function epSentence(cal) {
  const name = cal.primaryEvening.name;
  const season = cal.eveningSeason;
  if (name.includes('Thanksgiving Day')) return 'PROVERBS 3:19-20';
  if (season === 'Holy Week') return 'ISAIAH 53:6';
  if (inWhitsunWeek(cal)) return 'REVELATION 22:17';
  if (isEmberOrRogation(cal)) return 'DANIEL 9:9';
  if (isAscension(cal, true)) return 'HEBREWS 9:24';
  if (!isSundayOrHolyDay(cal, true))
    return EP_WEEKDAY[cal.weekday] || 'PSALM 26:8';
  if (name === 'Trinity Sunday') return 'ISAIAH 6:3';
  if (ADVENT.has(season)) return 'MARK 13:35-36';
  if (CHRISTMAS.has(season)) return 'REVELATION 21:3';
  if (EPIPHANY.has(season)) return 'ISAIAH 60:3';
  if (LENT.has(season))
    return lentWeek(cal.date) <= 3 ? '1 JOHN 1:8-9' : 'PSALM 51:3';
  if (EASTER.has(season)) return '1 CORINTHIANS 15:57';
  return proper(cal.date) <= 16 ? 'PSALM 96:9' : 'PSALM 16:8-9';
}

const MP_MISSION = { 0: 0, 1: 0, 2: 1, 3: 1, 4: 2, 5: 2, 6: 2 };
const EP_MISSION = { 6: 0, 0: 0, 1: 1, 2: 1, 3: 1, 4: 2, 5: 2 };
const MIDDAY_COLLECT = { 6: 0, 4: 0, 0: 1, 2: 1, 1: 2, 3: 2, 5: 3 };

const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
// The Occasional Prayers by Python weekday: [Week I, Week II].
const MP_OCCASIONAL = {
  6: [
    [83, ...range(93, 96)],
    [97, ...range(101, 104)],
  ],
  0: [range(1, 5), range(6, 10)],
  1: [range(28, 33), [27, ...range(34, 39)]],
  2: [[], []],
  3: [range(57, 60), range(61, 64)],
  4: [[], []],
  5: [range(21, 26), range(75, 79)],
};
const EP_OCCASIONAL = {
  6: [
    [...range(89, 92), 105, 114],
    [...range(98, 100), 107, 108, 115],
  ],
  0: [range(11, 15), range(16, 20)],
  1: [range(40, 43), range(44, 47)],
  2: [range(52, 56), range(48, 51)],
  3: [[116, ...range(122, 125)], range(117, 121)],
  4: [range(65, 69), range(70, 74)],
  5: [
    [...range(80, 82), ...range(110, 112)],
    [...range(85, 88), 109, 113],
  ],
};

export function adventSunday(year) {
  const christmas = utc(year, 12, 25);
  return new Date(
    christmas.getTime() - ((christmas.getUTCDay() || 7) + 21) * DAY
  );
}

export function weekOfCycle(date) {
  let start = adventSunday(date.getUTCFullYear());
  if (date < start) start = adventSunday(date.getUTCFullYear() - 1);
  return Math.floor(days(date, start) / 7) % 2;
}

export function occasionalPrayers(office, date) {
  const table = office === 'morning_prayer' ? MP_OCCASIONAL : EP_OCCASIONAL;
  return table[(date.getUTCDay() + 6) % 7][weekOfCycle(date)];
}

export function litanyWithSupplication(cal) {
  if (cal.weekday === 4) return true;
  if (cal.weekday === 2) return false;
  return (
    ADVENT.has(cal.season) || LENT.has(cal.season) || isEmberOrRogation(cal)
  );
}

export function fullVenite(cal) {
  if (ADVENT.has(cal.season) || LENT.has(cal.season)) return true;
  if (ranks(cal).has('EMBER_DAY')) return true;
  return (
    cal.weekday === 4 &&
    !CHRISTMAS.has(cal.season) &&
    !EASTER.has(cal.season) &&
    !isFeast(cal)
  );
}

const NOT_SAINTS = ['Holy Cross', 'Circumcision', 'Holy Name', 'Thanksgiving'];

// The Customary's own antiphon, on Sundays and holy days; null on other days, which keep the usual one.
export function antiphon(cal) {
  const name = cal.primary.name;
  const season = cal.season;
  if (
    ['Presentation', 'Annunciation', 'Visitation', 'The Virgin Mary'].some(
      (word) => name.includes(word)
    )
  )
    return 'incarnation';
  if (name.includes('Nativity of John the Baptist')) return 'advent';
  if (name.includes('Day of Pentecost')) return 'pentecost';
  if (name === 'Trinity Sunday' || name.startsWith('Michael')) return 'trinity';
  if (name.startsWith('Easter Day')) return 'easter_day';
  if (isAscension(cal)) return 'ascension_day';
  if (name.includes('Transfiguration')) return 'transfiguration';
  if (!isSundayOrHolyDay(cal)) return null;
  if (
    ['HOLY_DAY', 'OTHER_MAJOR_FEAST'].includes(rankName(cal.primary)) &&
    !NOT_SAINTS.some((word) => name.includes(word))
  )
    return 'saints';
  if (ADVENT.has(season)) return 'advent';
  if (CHRISTMAS.has(season)) return 'christmas';
  if (EPIPHANY.has(season)) return 'epiphany';
  if (LENT.has(season)) return 'lent';
  if (EASTER.has(season)) return 'easter';
  const number = proper(cal.date);
  if (number <= 10) return 'earth';
  if (number <= 20) return 'worship';
  return 'mercy';
}

// Whether Morning Prayer's principal commemoration is a feast whose name matches.
const primaryFeastMatches = (cal, patterns) =>
  isFeast(cal) && patterns.some((pattern) => pattern.test(cal.primary.name));

// ATHANASIAN_FEASTS: the Athanasian Creed in place of the Apostles' Creed.
const ATHANASIAN_FEASTS = [
  /Christmas Day/,
  /^The Epiphany/,
  /\bMatthias\b/,
  /Easter Day/,
  /^Ascension Day/,
  /Day of Pentecost/,
  /Trinity Sunday/,
  /Nativity of (Saint )?John the Baptist/,
  /\bJames the (Elder|Apostle)/,
  /\bBartholomew\b/,
  /\bMatthew, Apostle/,
  /\bSimon and (Saint )?Jude\b/,
  /\bAndrew the Apostle/,
];
export const athanasianCreed = (cal) =>
  primaryFeastMatches(cal, ATHANASIAN_FEASTS);

// MARTYRS_FEASTS: the holy days of martyrs, with the Canticle of the Martyred.
const MARTYRS_FEASTS = [
  /\bStephen, Deacon and Martyr/,
  /\bHoly Innocents\b/,
  /\bMatthias\b/,
  /\bMark the Evangelist/,
  /\bPhilip and (Saint )?James\b/,
  /\bBarnabas\b/,
  /\bPeter and (Saint )?Paul\b/,
  /\bJames the (Elder|Apostle)/,
  /\bBartholomew\b/,
  /\bMatthew, Apostle/,
  /\bJames of Jerusalem/,
  /\bSimon and (Saint )?Jude\b/,
  /\bAndrew the Apostle/,
  /\bThomas the Apostle/,
];
export const martyrsFeast = (cal) => primaryFeastMatches(cal, MARTYRS_FEASTS);

// MPInvitatory.martyrs_canticle: not in Easter Week.
export const martyrsCanticle = (cal) =>
  !/Easter Day|Easter Week/.test(cal.primary.name) && martyrsFeast(cal);

// AelfricCanticleTable (office/canticles.py): where it differs from REC 2011.
export const teDeumInstead = (cal) => cal.primary.name === 'Maundy Thursday';

export function nuncDimittisInstead(cal) {
  const rank = cal.primaryEvening?.rank;
  if (
    rank &&
    [1, 3].includes(rank.precedence) &&
    rank.name !== 'PRIVILEGED_OBSERVANCE'
  )
    return true;
  const untilEaster = days(easter(cal.date.getUTCFullYear()), cal.date);
  if (untilEaster >= 1 && untilEaster <= 3) return true;
  if (inWhitsunWeek(cal)) return true;
  return (
    ![5, 6].includes(cal.weekday) &&
    ['Christmastide', 'Eastertide'].includes(cal.season)
  );
}

const COMPLINE_PSALMS = {
  6: ['4', '31:1-6', '91', '134'],
  0: ['91', '134'],
  1: ['31:1-6', '91'],
  2: ['31:1-6', '134'],
  3: ['4', '31:1-6'],
  4: ['4', '91'],
  5: ['4', '134'],
};
const COMPLINE_COLLECTS = {
  6: [0, 5],
  0: [1, 5],
  1: [1, 6],
  2: [2, 6],
  3: [2, 6],
  4: [3, 5],
  5: [4, 5],
};
const WEEKDAY_READINGS = {
  0: '1 Thessalonians 5:9-10',
  1: 'peter',
  2: 'Ephesians 4:26-27',
  3: '1 Thessalonians 5:23',
  4: 'jeremiah',
  5: 'Matthew 6:31-34',
};
const TRIM_AFTER = {
  'Isaiah 30:15': [
    'strength',
    'fortaleza',
    'fuerza',
    '安穩',
    '安稳',
    '信賴',
    '信赖',
  ],
};

export function sundayReading(cal) {
  const season = cal.eveningSeason;
  const preLent = new Date(
    easter(cal.date.getUTCFullYear()).getTime() - 63 * DAY
  );
  if (EPIPHANY.has(season) && cal.date >= preLent) return 'matthew';
  if (ADVENT.has(season) || CHRISTMAS.has(season) || EPIPHANY.has(season))
    return '2 Corinthians 4:6';
  if (LENT.has(season)) return 'matthew';
  if (EASTER.has(season) || EASTER_FEASTS.has(cal.primary.name))
    return 'hebrews';
  const monthDay = (cal.date.getUTCMonth() + 1) * 100 + cal.date.getUTCDate();
  return monthDay <= 827 ? 'Isaiah 26:3-4' : 'Isaiah 30:15';
}

export const complineReading = (cal) =>
  cal.weekday === 6 ? sundayReading(cal) : WEEKDAY_READINGS[cal.weekday];

// Text ---------------------------------------------------------------------

const CJK = '\u3000-\u303f\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uff00-\uffef';

export function ending(text) {
  let out = text.trimEnd().replace(/[,;:\uff0c\uff1b\uff1a]+$/, '');
  if (!/[.!?\u3002\uff01\uff1f][\u201d\u2019"'\u300d\u300f)]*$/.test(out)) {
    out += new RegExp(`[${CJK}]$`).test(out) ? '\u3002' : '.';
  }
  for (const [open, close] of [
    ['\u201c', '\u201d'],
    ['\u00ab', '\u00bb'],
    ['\u300c', '\u300d'],
  ]) {
    if (out.split(open).length > out.split(close).length) out += close;
  }
  return out;
}

const DROPPED =
  'h1, h2, h3, h4, h5, h6, sup, .versenum, .verse-num, .verse-number, .chapternum, .chapter-num, .chapter-number, .footnote, .footnotes, .crossreference, .crossrefs';

// A passage as one plain paragraph (aelfric_customary.plain_text).
export function plainText(html) {
  if (!html || html.trim() === '-') return '';
  const doc = new window.DOMParser().parseFromString(
    `<div>${html}</div>`,
    'text/html'
  );
  const root = doc.body.firstElementChild;
  root.querySelectorAll(DROPPED).forEach((tag) => tag.remove());
  // BeautifulSoup's get_text(" "): every piece of text, joined with spaces.
  const pieces = [];
  const walker = doc.createTreeWalker(root, 4);
  while (walker.nextNode()) pieces.push(walker.currentNode.nodeValue);
  let text = pieces.join(' ').replace(/\s+/g, ' ').trim();
  text = text.replace(/\s+([,.;:!?\u2019\u201d)\]])/g, '$1');
  text = text.replace(/([\u2018\u201c([])\s+/g, '$1');
  text = text.replace(new RegExp(`([${CJK}]) (?=[${CJK}])`, 'g'), '$1');
  return text ? ending(text) : '';
}

export function trimmed(passage, text) {
  for (const word of TRIM_AFTER[passage] || []) {
    const match = new RegExp(
      `${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[^\\p{L}\\p{N}_\\s]*`,
      'u'
    ).exec(text);
    if (match) return ending(text.slice(0, match.index + match[0].length));
  }
  return text;
}

const stripped = (html) => {
  const doc = new window.DOMParser().parseFromString(html || '', 'text/html');
  return (doc.body.textContent || '').replace(' Amen.', '').trim();
};

// Lines --------------------------------------------------------------------

const type = (l) => String(l?.line_type || '').trim();

// A module's lines split at its last spacer: the psalms, and the Gloria after them.
function psalmsAndGloria(lines) {
  const at = lines.map(type).lastIndexOf('spacer');
  if (at < 1) return null;
  return [lines.slice(0, at), lines.slice(at)];
}

const traditional = (settings) => settings.language_style === 'traditional';

function sentenceLines(lines, sentence, settings) {
  const text = traditional(settings) ? sentence.traditional : sentence.sentence;
  const heading = lines.find((l) => type(l) === 'heading');
  return [
    ...(heading ? [heading] : []),
    line(text, 'leader'),
    line(sentence.citation, 'citation'),
  ];
}

// After the line "Let us pray." and the spacer that follows it.
function upToCollects(lines) {
  const at = lines.findIndex((l) => l.content === 'Let us pray.');
  if (at < 0) return null;
  return lines.slice(0, at + 1);
}

function middayLines(lines, cal, settings) {
  const before = upToCollects(lines);
  if (!before) return lines;
  const collect = data.middayCollects[MIDDAY_COLLECT[cal.weekday]];
  return [
    ...before,
    line('', 'spacer'),
    line(collect[traditional(settings) ? 1 : 0].trim(), 'leader'),
    line('Amen.', 'congregation'),
  ];
}

function complinePrayerLines(lines, cal, settings) {
  const before = upToCollects(lines);
  if (!before) return lines;
  return [
    ...before,
    ...COMPLINE_COLLECTS[cal.weekday].flatMap((index) => {
      const [title, contemporary, old] = data.complineCollects[index];
      return [
        line('', 'spacer'),
        line(title, 'subheading'),
        line((traditional(settings) ? old : contemporary).trim(), 'leader'),
        line('Amen.', 'congregation'),
      ];
    }),
    // The prayers the reader has added (helpers/officeIntercessions.js).
    ...lines.filter((l) => l.selected),
  ];
}

// The day's psalms out of the four the server sends.
function complinePsalmLines(lines, cal) {
  const split = psalmsAndGloria(lines);
  if (!split) return lines;
  const [psalms, gloria] = split;
  const starts = psalms
    .map((l, i) =>
      type(l) === 'heading' && /^Psalm /.test(l.content) ? i : -1
    )
    .filter((i) => i >= 0);
  if (starts.length !== 4) return lines;
  const wanted = new Set(COMPLINE_PSALMS[cal.weekday]);
  const kept = starts
    .map((start, i) => psalms.slice(start, starts[i + 1]))
    .filter((psalm) => wanted.has(psalm[0].content.replace(/^Psalm /, '')))
    .flat();
  return [...psalms.slice(0, starts[0]), ...kept, ...gloria];
}

async function complineScriptureLines(lines, cal, settings, apiUrl) {
  const reading = complineReading(cal);
  const heading =
    lines.find((l) => type(l) === 'heading') || line('The Reading', 'heading');
  const dialogue = lines.filter((l) => type(l).endsWith('_dialogue'));
  const printed = data.complineReadings[reading];
  let sentence = printed?.sentence;
  let citation = printed?.citation || reading.toUpperCase();
  if (!printed) {
    for (const source of bibleSources(settings.bible_translation)) {
      try {
        const response = await window.fetch(
          `${apiUrl}api/v1/bible/${encodeURIComponent(reading)}/${source}`
        );
        if (!response.ok) continue;
        const json = await response.json();
        const text = plainText(json.html);
        if (text) {
          sentence = trimmed(reading, text);
          break;
        }
      } catch {
        // The next translation.
      }
    }
  }
  if (!sentence) {
    return [
      heading,
      line(citation, 'citation'),
      line('The text of this reading could not be loaded.', 'rubric'),
    ];
  }
  return [
    heading,
    line(sentence, 'leader'),
    line(citation, 'citation'),
    ...(dialogue.length
      ? dialogue
      : [
          line('The Word of the Lord', 'leader_dialogue'),
          line('Thanks be to God.', 'congregation_dialogue'),
        ]),
  ];
}

let collectsRequest = null;
function liveCollects(apiUrl) {
  if (!collectsRequest) {
    collectsRequest = window
      .fetch(`${apiUrl}api/v1/collects`)
      .then((response) => {
        if (!response.ok) throw new Error(`collects ${response.status}`);
        return response.json();
      });
    collectsRequest.catch(() => {
      collectsRequest = null;
    });
  }
  return collectsRequest;
}

const OFFICE_TAG = {
  morning_prayer: 'morning_prayer',
  evening_prayer: 'evening_prayer',
};

async function additionalCollectLines(lines, office, cal, settings, apiUrl) {
  const mission = settings.prayer_for_mission === CHOICE;
  const occasional = settings.occasional_prayers === CHOICE;
  if (!mission && !occasional) return lines;
  let collects;
  try {
    collects = await liveCollects(apiUrl);
  } catch {
    return lines;
  }
  const text = (collect) =>
    stripped(
      traditional(settings) && collect.traditional_text
        ? collect.traditional_text
        : collect.text
    );
  const out = [...lines];
  const missionAt = out.findIndex(
    (l) => type(l) === 'heading' && l.content === 'A Prayer for Mission'
  );
  if (mission && missionAt >= 0) {
    const inBookOrder = collects
      .filter(
        (c) =>
          c.title === 'A Prayer for Mission' &&
          (c.tags || []).some((tag) => tag.key === OFFICE_TAG[office])
      )
      .sort((a, b) => a.order - b.order);
    const table = office === 'morning_prayer' ? MP_MISSION : EP_MISSION;
    const chosen = inBookOrder[table[cal.weekday]];
    if (chosen && type(out[missionAt + 1]) === 'leader') {
      out[missionAt + 1] = { ...out[missionAt + 1], content: text(chosen) };
    }
  }
  if (!occasional) return out;
  const numbers = occasionalPrayers(office, cal.date);
  const byNumber = new Map(
    collects.filter((c) => c.number).map((c) => [c.number, c])
  );
  const prayers = numbers
    .map((number) => byNumber.get(number))
    .filter(Boolean)
    .flatMap((c) => [
      line(c.title, 'heading'),
      line(text(c), 'leader'),
      line('Amen.', 'congregation'),
    ]);
  if (!prayers.length) return out;
  // After the Prayer for Mission, or (on Litany days) after the day's collects.
  const amens = out
    .map((l, i) =>
      type(l) === 'congregation' && l.content === 'Amen.' ? i : -1
    )
    .filter((i) => i >= 0);
  let at;
  if (missionAt >= 0) at = amens.find((i) => i > missionAt);
  else at = amens[settings.collects === 'fixed' ? 1 : 0];
  if (at === undefined) return out;
  return [...out.slice(0, at + 1), ...prayers, ...out.slice(at + 1)];
}

const VENITE_RUBRIC = /^The following verses may be omitted/;

// Lines exported from the server (aelfricCustomaryData.json), shaped as the API sends them.
const exported = (lines) =>
  lines.map((l) =>
    line(l.content, l.line_type, {
      indented: l.indented,
      extra_space_before: !!l.extra_space_before,
    })
  );

function invitatoryLines(lines, cal, settings) {
  if (martyrsCanticle(cal)) {
    const style = traditional(settings) ? 'traditional' : 'contemporary';
    return exported(data.canticleMartyred[style]);
  }
  const heading = lines[0]?.content || '';
  if (!/^Venite|^Jubilate/i.test(heading)) return lines;
  const head = lines.slice(0, 3);
  const hasAntiphon = type(lines[3]) === 'leader';
  const firstAntiphon = hasAntiphon ? lines.slice(3, 5) : [];
  let body = hasAntiphon ? lines.slice(5, -2) : lines.slice(3);
  const lent = LENT.has(cal.season);
  if (/^Venite/i.test(heading) && !lent) {
    const rubric = body.findIndex(
      (l) => type(l) === 'rubric' && VENITE_RUBRIC.test(l.content)
    );
    if (fullVenite(cal)) {
      // As venite_lent.csv: the whole psalm, without the rubric (or, traditional, its citation is "Psalm 95").
      body = body
        .filter((_, i) => i !== rubric)
        .flatMap((l) => {
          if (type(l) !== 'citation') return [l];
          return traditional(settings) ? [{ ...l, content: 'Psalm 95' }] : [];
        });
    } else if (rubric >= 0) {
      body = [...body.slice(0, rubric), line('Psalm 95:1-7', 'citation')];
    }
  }
  const key = antiphon(cal);
  if (!key) return [...head, ...firstAntiphon, ...body, ...firstAntiphon];
  const words = data.antiphons[key];
  const old = traditional(settings);
  const antiphonLines = [
    {
      ...(firstAntiphon[0] || line('', 'leader')),
      content: words[old ? 'first_line_traditional' : 'first_line'],
    },
    {
      ...(firstAntiphon[1] || line('', 'congregation')),
      content: words[old ? 'second_line_traditional' : 'second_line'],
    },
  ];
  return [...head, ...antiphonLines, ...body, ...antiphonLines];
}

// The Te Deum, from the live canticles API, shaped like the server's canticle modules.
async function teDeumLines(template, settings, apiUrl) {
  const response = await window.fetch(`${apiUrl}api/v1/canticles`);
  if (!response.ok) throw new Error(`canticles ${response.status}`);
  const { canticles } = await response.json();
  const teDeum = canticles.find((c) => c.slug === 'te-deum');
  const body =
    teDeum?.texts?.[traditional(settings) ? 'traditional' : 'contemporary'];
  if (!body) throw new Error('no Te Deum');
  const headingAt = template.findIndex((l) => type(l) === 'heading');
  const rubric = template.find((l) => type(l) === 'rubric');
  return [
    ...template.slice(0, headingAt),
    { ...template[headingAt], content: 'TE DEUM LAUDAMUS' },
    line('We Praise You, O God', 'subheading'),
    ...(rubric ? [rubric] : []),
    ...body.map((l) =>
      line(l.content, l.line_type, {
        indented: l.indented,
        extra_space_before: l.extra_space_before,
      })
    ),
  ];
}

async function refetch(ctx, overrides) {
  const url = officeUrl({
    serviceType: 'office',
    office: ctx.office,
    date: ctx.date,
    settings: { ...ctx.settings, ...overrides },
  });
  const response = await window.fetch(url);
  if (!response.ok) throw new Error(`office ${response.status}`);
  const json = await response.json();
  return Object.fromEntries(json.modules.map((m) => [m.name, m]));
}

async function nextDaySeason(ctx) {
  const next = new Date(ctx.date.getTime());
  next.setDate(next.getDate() + 1);
  const response = await window.fetch(dayUrl(next));
  if (!response.ok) return null;
  return (await response.json())?.season?.name || null;
}

const OFFICES = [
  'morning_prayer',
  'evening_prayer',
  'midday_prayer',
  'compline',
];

/*
  The office's modules as the server would make them with the Customary's
  settings, or null when there is nothing to change.
*/
export async function withAelfricCustomary(modules, ctx) {
  const { office, settings = {}, available, calendarDay, apiUrl } = ctx || {};
  if (!Array.isArray(modules) || !calendarDay || !OFFICES.includes(office))
    return null;
  if (serverHasCustomary(available)) return null;
  const chose = (name) => settings[name] === CHOICE;
  const on = SETTINGS.some(({ name }) => chose(name));
  const daily = ['morning_prayer', 'evening_prayer'].includes(office);
  const canticles = daily && settings.canticle_rotation === CHOICE;
  const invitatory =
    office === 'morning_prayer' &&
    settings.morning_prayer_invitatory === CHOICE;
  const litany =
    daily &&
    settings.great_litany_ending === CHOICE &&
    modules.some((m) => m.name === 'Great Litany');
  if (!on && !canticles && !invitatory && !litany) return null;

  const evening = office === 'evening_prayer' || office === 'compline';
  const cal = calendarDate(
    calendarDay,
    on && evening && keepsEve(calendarDay)
      ? await nextDaySeason(ctx).catch(() => null)
      : null
  );
  const changed = {};

  if (canticles) {
    try {
      const rec = await refetch(ctx, { canticle_rotation: '2011' });
      for (const name of ['First Canticle', 'Second Canticle']) {
        if (rec[name]) changed[name] = rec[name].lines;
      }
      const own = Object.fromEntries(modules.map((m) => [m.name, m.lines]));
      if (
        office === 'morning_prayer' &&
        teDeumInstead(cal) &&
        changed['First Canticle']
      ) {
        changed['First Canticle'] = await teDeumLines(
          changed['First Canticle'],
          settings,
          apiUrl
        );
      }
      // The server sent the Prayer Book's own canticles (it doesn't know the choice): the Nunc dimittis.
      if (
        office === 'evening_prayer' &&
        nuncDimittisInstead(cal) &&
        own['Second Canticle']
      ) {
        changed['Second Canticle'] = own['Second Canticle'];
      }
    } catch {
      // Keep the canticles the server sent.
    }
  }
  if (litany) {
    try {
      const ending = litanyWithSupplication(cal) ? 'supplication' : 'litany';
      const other = await refetch(ctx, { great_litany_ending: ending });
      if (other['Great Litany'])
        changed['Great Litany'] = other['Great Litany'].lines;
    } catch {
      // Keep the Litany the server sent.
    }
  }

  const out = [];
  for (const module of modules) {
    let lines = changed[module.name] || module.lines;
    if (invitatory && module.name === 'Invitatory') {
      lines = invitatoryLines(lines, cal, settings);
    }
    if (on) {
      if (
        daily &&
        module.name === 'Opening Sentence' &&
        chose('office_opening_sentence')
      ) {
        const key =
          office === 'morning_prayer' ? mpSentence(cal) : epSentence(cal);
        const table =
          office === 'morning_prayer' ? data.mpSentences : data.epSentences;
        if (table[key]) lines = sentenceLines(lines, table[key], settings);
      } else if (
        office === 'morning_prayer' &&
        module.name === "The Apostle's Creed" &&
        chose('morning_prayer_creed') &&
        athanasianCreed(cal)
      ) {
        lines = exported(data.athanasianCreed);
      } else if (daily && module.name === 'Additional Collects') {
        lines = await additionalCollectLines(
          lines,
          office,
          cal,
          settings,
          apiUrl
        );
      } else if (
        office === 'midday_prayer' &&
        module.name === 'Prayers' &&
        chose('midday_collect')
      ) {
        lines = middayLines(lines, cal, settings);
      } else if (
        office === 'compline' &&
        module.name === 'Psalms' &&
        chose('compline_psalms')
      ) {
        lines = sourced(complinePsalmLines(lines, cal), CUSTOMARY);
      } else if (
        office === 'compline' &&
        module.name === 'Scripture' &&
        chose('compline_reading')
      ) {
        lines = sourced(
          await complineScriptureLines(lines, cal, settings, apiUrl),
          CUSTOMARY
        );
      } else if (
        office === 'compline' &&
        module.name === 'Prayers' &&
        chose('compline_prayers')
      ) {
        lines = complinePrayerLines(lines, cal, settings);
      }
    }
    out.push(lines === module.lines ? module : { ...module, lines });
  }
  return out;
}
