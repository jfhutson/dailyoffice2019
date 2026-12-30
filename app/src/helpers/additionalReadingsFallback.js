/*
  TEST SITE ONLY. The Additional Readings setting (the homilies and sermons of
  Matins, John Keble's poems, the Rule of St. Benedict and the lives of the
  saints), with the office each but the first is read at, is a server feature
  (site/office/additional_readings.py,
  office/migrations/0041_additional_readings.py), but the test site talks to
  the live server, which doesn't have it yet. Until it does, this adds the
  setting in the app and, after an office loads, the readings chosen, from the
  same data files the server reads. The office audio, made by the live server,
  has none of them. Once the server sends the setting itself, none of this
  runs. The office hymns, chosen in the same setting, are the app's own
  (helpers/officeHymns.js).
*/
import { advent, easter } from './lectionary1979Fallback';

const NAME = 'additional_readings';
// The setting with the office each source is read at. The homilies follow a
// Gospel lesson at any office.
const OFFICE_SETTINGS = {
  sermons: 'matins_sermons_office',
  keble: 'christian_year_office',
  rule: 'rule_of_benedict_office',
  lives: 'saints_lives_office',
};
// Shown right below this setting.
const AFTER = 'reading_headings';

const link = (url, text) =>
  `<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`;
// As in office/migrations/0041_additional_readings.py: each source's value,
// its name, its name in a list of several, and its description.
const SOURCES = [
  [
    'homilies',
    'Homilies on the Gospel',
    'Homilies',
    `After a Gospel lesson at any office, a homily by one of the Church Fathers: the one that was read with it at Matins, from the ${link('https://archive.org/details/romanbreviaryref01cathuoft', 'Roman Breviary')}, or else an excerpt from St. John Chrysostom on Matthew, St. Cyril of Alexandria on Luke or St. Augustine on John. After a lesson from Mark, it is often a homily on the same story in another Gospel`,
  ],
  [
    'sermons',
    'Sermons for the Day',
    'Sermons',
    `After the lessons of an office, the sermon or other writing of one of the Church Fathers that was read at Matins on the Sunday, holy day or commemoration kept, from the ${link('https://archive.org/details/romanbreviaryref01cathuoft', 'Roman Breviary')}, where there is one`,
  ],
  [
    'keble',
    'Poem from the <em>Christian Year</em>',
    'Poem from the <em>Christian Year</em>',
    `On Sundays and holy days, John Keble’s poem for the day kept, at the end of an office, from ${link('https://www.gutenberg.org/ebooks/4272', 'The Christian Year')}`,
  ],
  [
    'rule',
    'Rule of St. Benedict',
    'Rule of St. Benedict',
    `The day’s portion at the end of an office. The whole Rule is read three times a year, in ${link('https://www.gutenberg.org/ebooks/50040', 'Leonard J. Doyle’s translation')}`,
  ],
  [
    'lives',
    'Lives of the Saints',
    'Lives of the Saints',
    `At the end of an office, the life of the saint kept that was read at Matins, from the ${link('https://archive.org/details/romanbreviaryref01cathuoft', 'Roman Breviary')}, where there is one. Many include legends`,
  ],
];

// Every choice of this many sources, in order.
function choices(count, from = SOURCES) {
  if (count === 0) return [[]];
  return from.flatMap((source, i) =>
    choices(count - 1, from.slice(i + 1)).map((rest) => [source, ...rest])
  );
}

// Every choice, those with the last source after the others, so the letters of
// the others in share links stay as they were before it was added.
const hasLast = (chosen) => chosen.includes(SOURCES.at(-1));
const EVERY_CHOICE = [0, 1, 2, 3, 4, 5].flatMap((count) => choices(count));
EVERY_CHOICE.sort((a, b) => hasLast(a) - hasLast(b));

export const OPTIONS = [
  ['Off', 'off', 'Only the appointed lessons'],
  ...EVERY_CHOICE.slice(1).map((chosen) => [
    chosen.length === 1
      ? chosen[0][1]
      : chosen.map((source) => source[2]).join(', '),
    chosen.map((source) => source[0]).join('-'),
    chosen.length === 1 ? chosen[0][3] : '',
  ]),
];

// As in office/migrations/0042_hymns_with_additional_readings.py: hymns with
// every choice of readings, after the choices without them.
const ALL_OPTIONS = [
  ...OPTIONS,
  ...EVERY_CHOICE.map((chosen) => [
    [...chosen.map((source) => source[2]), 'Office hymns'].join(', '),
    [...chosen.map((source) => source[0]), 'hymns'].join('-'),
    chosen.length === 0
      ? 'A hymn at each office, where the Prayer Book allows one'
      : '',
  ]),
];
// Their letters in share links, as in the two migrations.
const LETTERS =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZqrstuvabcdefghijklmnopwxyz0123456789-_';
const HYMNS_OPTIONS = [
  [
    'Sarum hymns',
    'sarum',
    `The old office hymns, which change with the hour, the day, the season and the feast, from ${link('https://archive.org/details/englishhymnal00unse', 'The English Hymnal (1906)')} and ${link('https://archive.org/details/TheHymner', 'The Hymner (1905)')}`,
  ],
  [
    'Bishop Ken’s hymns',
    'ken',
    `His ${link('https://archive.org/details/amanualprayersf03kengoog', 'three hymns')} for morning, evening and midnight, the same every day. He wrote none for the middle of the day, which keeps its Sarum hymn`,
  ],
];

const LESSONS = ['First Reading', 'Second Reading', 'Third Reading'];
// The sermon comes after the last of these: before the Creed, or at Midday
// Prayer and Compline after the reading, with its rubric or hymn.
const BEFORE_SERMON = [
  ...LESSONS,
  'Second Canticle',
  'Homily on the Gospel',
  'Scripture',
];
const END_OF_CHAPTER = 999;
// The portion for February 24 in leap years; in other years it is read with
// the one before it.
const LEAP_YEAR_PORTION = 54;

export function serverHasReadings(available) {
  return (available || []).some(
    (s) => s.name === NAME && !s.uuid?.startsWith('test-site-')
  );
}

const OFFICE_NAMES = {
  morning_prayer: 'Morning Prayer',
  midday_prayer: 'Midday Prayer',
  evening_prayer: 'Evening Prayer',
  compline: 'Compline',
};
const officeOptions = (...values) =>
  values.map((value) => [OFFICE_NAMES[value], value, '']);
const ALL_OFFICES = officeOptions(
  'morning_prayer',
  'midday_prayer',
  'evening_prayer',
  'compline'
);
// As SETTINGS in the migration, with the keywords of SETTING_UI_METADATA in
// office/api/views/index.py.
export const SETTINGS = [
  {
    name: NAME,
    title: 'Additional Readings and Hymns',
    description:
      'Add hymns, and readings from outside Scripture, to the offices. Choose any of them. They are in English.',
    options: ALL_OPTIONS,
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
  {
    name: OFFICE_SETTINGS.sermons,
    title: 'Office for the sermon for the day',
    description: '',
    options: ALL_OFFICES,
    keywords: ['sermon', 'church fathers', 'patristic', 'matins', 'breviary'],
  },
  {
    name: OFFICE_SETTINGS.keble,
    title: 'Office for the poem from the <em>Christian Year</em>',
    description: '',
    options: ALL_OFFICES,
    keywords: ['keble', 'christian year', 'poem'],
  },
  {
    name: OFFICE_SETTINGS.rule,
    title: 'Office for the Rule of St. Benedict',
    description: '',
    options: [
      [
        'Morning Prayer',
        'morning_prayer',
        'Nearest its traditional place, after Prime',
      ],
      ...ALL_OFFICES.slice(1),
    ],
    keywords: ['benedict', 'oblate', 'monastic'],
  },
  {
    name: 'office_hymns',
    title: 'Which hymns',
    description: '',
    options: HYMNS_OPTIONS,
    keywords: ['hymnal', 'sing', 'sarum', 'ken', 'breviary'],
  },
  // Last, so share links made before it was added still read.
  {
    name: OFFICE_SETTINGS.lives,
    title: 'Office for the lives of the saints',
    description: '',
    options: ALL_OFFICES,
    keywords: ['saints', 'lives', 'legends', 'biography', 'matins', 'breviary'],
  },
];

/*
  The available settings with these added below Reading Headings. Call it
  after the other stand-ins, so their share link order stays as it was.
*/
export function withAdditionalReadingsSettings(available) {
  if (!Array.isArray(available)) return available;
  const after = available.findIndex((s) => s.name === AFTER && s.site === 1);
  if (after === -1 || available.some((s) => s.name === NAME)) return available;
  // Appended, so older share links still read.
  const next = Math.max(...available.map((s) => s.setting_string_order || 0));
  const added = SETTINGS.map(
    ({ name, title, description, options, keywords }, position) => ({
      ...available[after],
      uuid: `test-site-${name}`,
      name,
      title,
      description,
      setting_string_order: next + 1 + position,
      ui_category: 'Readings',
      ui_priority: 225 + position,
      ui_keywords: keywords,
      ui_help_short: null,
      options: options.map(([optionName, value, optionDescription], i) => ({
        uuid: `test-site-${name}-${value}`,
        name: optionName,
        description: optionDescription,
        value,
        order: i,
        abbreviation: LETTERS[i],
      })),
    })
  );
  return [
    ...available.slice(0, after + 1),
    ...added,
    ...available.slice(after + 1),
  ];
}

// Settings saved by earlier versions, or null if there are none: this was two
// settings, had comments of the Church Fathers, and chose the homilies' office.
// Hymns had a switch of their own, on this device (takeHymnsSwitch).
export function migratedReadingsSettings(settings, hymnsWereOn = false) {
  if (!settings) return null;
  const readings = migratedReadings(settings);
  const chosen = ((readings || settings)[NAME] || 'off').split('-');
  if (!hymnsWereOn || chosen.includes('hymns')) return readings;
  return {
    ...(readings || settings),
    [NAME]: [...chosen.filter((each) => each !== 'off'), 'hymns'].join('-'),
  };
}

/** Whether the old switch for hymns was on. It is asked, and gone, once. */
export function takeHymnsSwitch() {
  try {
    const on = window.localStorage.getItem('officeHymns') === 'true';
    window.localStorage.removeItem('officeHymns');
    return on;
  } catch {
    return false;
  }
}

function migratedReadings(settings) {
  const {
    patristic_readings: fathers,
    rule_of_benedict: rule,
    matins_homilies_office: homiliesOffice,
    ...next
  } = settings;
  const chosen = (next[NAME] || 'off').split('-');
  if (
    fathers === undefined &&
    rule === undefined &&
    homiliesOffice === undefined &&
    !chosen.includes('fathers')
  ) {
    return null;
  }
  if (chosen.includes('fathers')) {
    next[NAME] = chosen.filter((each) => each !== 'fathers').join('-') || 'off';
  }
  if (rule && rule !== 'off' && (next[NAME] || 'off') === 'off') {
    next[NAME] = 'rule';
    if (OFFICE_NAMES[rule]) next[OFFICE_SETTINGS.rule] = rule;
  }
  return next;
}

const compare = (a, b) => a[0] - b[0] || a[1] - b[1];

// As gospel_spans in office/additional_readings.py; null for other books.
export function gospelSpans(passage) {
  const match = /^(Matthew|Mark|Luke|John) (\d.*)$/.exec(
    (passage || '').trim().replaceAll('–', '-')
  );
  if (!match) return null;
  const spans = [];
  let chapter = null;
  for (const part of match[2].replaceAll(' ', '').split(/[,;()]+/)) {
    if (!part) continue;
    if (part.endsWith(':')) {
      // The chapter of verses in parentheses: "John 14:(1-7)8-17".
      chapter = Number(part.slice(0, -1));
      continue;
    }
    const span = /^(?:(\d+):)?(\d+)[a-z]?(?:-(?:(\d+):)?(\d+)[a-z]?)?$/.exec(
      part
    );
    if (!span) return null;
    const [firstChapter, first, lastChapter, last] = span
      .slice(1)
      .map((number) => (number ? Number(number) : null));
    if (firstChapter === null && chapter === null) {
      // Whole chapters: "John 20", "Matthew 5-7".
      spans.push([
        [first, 1],
        [last || first, END_OF_CHAPTER],
      ]);
      continue;
    }
    const start = firstChapter || chapter;
    chapter = lastChapter || start;
    spans.push([
      [start, first],
      [chapter, last || first],
    ]);
  }
  return { book: match[1], spans };
}

// As rule_source_url in office/additional_readings.py.
export function ruleSourceUrl(title) {
  const anchor = title.split(':')[0].toLowerCase().replace(' ', '-');
  return `https://www.gutenberg.org/cache/epub/50040/pg50040-images.html#${anchor}`;
}

// As breviary_url in office/additional_readings.py.
const breviaryUrl = ({ volume, page }) =>
  `https://archive.org/details/romanbreviaryref0${volume}cathuoft/page/n${page}`;

// As _homily_starting_in in office/additional_readings.py.
function homilyStartingIn(passage, year, homilies) {
  const lesson = gospelSpans(passage);
  if (!lesson) return null;
  const within = [];
  const starting = [];
  for (const homily of homilies) {
    if (homily.book !== lesson.book) continue;
    const parts = gospelSpans(`${homily.book} ${homily.passage}`).spans;
    const first = parts[0][0];
    const last = parts.at(-1)[1];
    if (
      lesson.spans.some(
        ([start, end]) => compare(start, first) <= 0 && compare(last, end) <= 0
      )
    ) {
      within.push(homily);
    } else if (
      lesson.spans.some(
        ([start, end]) => compare(start, first) <= 0 && compare(first, end) <= 0
      )
    ) {
      starting.push(homily);
    }
  }
  const found = within.length ? within : starting;
  if (!found.length) return null;
  const homily = found[year % found.length];
  return { ...homily, citation: `${homily.book} ${homily.passage}` };
}

// As homily_on_lesson in office/additional_readings.py, from its three files.
export function homilyOnLesson(
  { breviary, fathers, parallels },
  passage,
  year
) {
  const matins = breviary.map((homily) => ({
    ...homily,
    source: 'the Breviary',
    url: breviaryUrl(homily),
  }));
  const homily =
    homilyStartingIn(passage, year, matins) ||
    homilyStartingIn(passage, year, fathers);
  if (homily) return homily;
  const match = homilyStartingIn(passage, year, parallels);
  if (!match) return null;
  const found = [...matins, ...fathers].filter(
    (each) => `${each.book} ${each.passage}` === match.parallel
  );
  return {
    ...found[year % found.length],
    citation: `the parallel passage, ${match.parallel}`,
  };
}

const ORDINALS =
  'First Second Third Fourth Fifth Sixth Seventh Eighth Ninth Tenth Eleventh Twelfth Thirteenth Fourteenth Fifteenth Sixteenth Seventeenth Eighteenth Nineteenth Twentieth Twenty-first Twenty-second Twenty-third Twenty-fourth Twenty-fifth'.split(
    ' '
  );
// Days counted from Easter: the great days, and the Sundays that stand among
// the numbered ones.
const GREAT_DAYS = {
  '-46': 'Ash Wednesday',
  '-42': 'First Sunday in Lent',
  '-35': 'Second Sunday in Lent',
  '-28': 'Third Sunday in Lent',
  '-21': 'Fourth Sunday in Lent',
  '-14': 'Fifth Sunday in Lent',
  '-7': 'Palm Sunday',
  '-6': 'Monday before Easter',
  '-5': 'Tuesday before Easter',
  '-4': 'Wednesday before Easter',
  '-3': 'Thursday before Easter',
  '-2': 'Good Friday',
  '-1': 'Easter Eve',
  0: 'Easter Day',
  1: 'Monday in Easter Week',
  2: 'Tuesday in Easter Week',
  39: 'Ascension Day',
  49: 'Whitsunday',
  50: 'Monday in Whitsun-week',
  51: 'Tuesday in Whitsun-week',
  56: 'Trinity Sunday',
};
const SUNDAYS = {
  '-63': 'Septuagesima Sunday',
  '-56': 'Sexagesima Sunday',
  '-49': 'Quinquagesima Sunday',
  7: 'First Sunday after Easter',
  14: 'Second Sunday after Easter',
  21: 'Third Sunday after Easter',
  28: 'Fourth Sunday after Easter',
  35: 'Fifth Sunday after Easter',
  42: 'Sunday after Ascension',
};
// How the names of the feasts in our calendar start, without "The", with those
// of The Christian Year.
const HOLY_DAYS = {
  Circumcision: 'The Circumcision of Christ',
  Epiphany: 'The Epiphany',
  'Conversion of Paul': 'The Conversion of St. Paul',
  Presentation: 'The Purification',
  'Matthias the Apostle': 'St. Matthias’s Day',
  Annunciation: 'The Annunciation of the Blessed Virgin Mary',
  'Mark the Evangelist': 'St. Mark’s Day',
  'Philip and James': 'St. Philip and St. James’s Day',
  'Barnabas the Apostle': 'St. Barnabas’s Day',
  'Nativity of John the Baptist': 'St. John Baptist’s Day',
  'Peter and Paul': 'St. Peter’s Day',
  'James the Elder': 'St. James’s Day',
  'Bartholomew the Apostle': 'St. Bartholomew’s Day',
  'Matthew, Apostle': 'St. Matthew’s Day',
  'Holy Michael': 'St. Michael and All Angels',
  'Luke the Evangelist': 'St. Luke’s Day',
  'Simon and Jude': 'St. Simon and St. Jude’s Day',
  'All Saints': 'All Saints’ Day',
  'Andrew the Apostle': 'St. Andrew’s Day',
  'Thomas the Apostle': 'St. Thomas’s Day',
  'Nativity of our Lord': 'Christmas Day',
  'Stephen, Deacon': 'St. Stephen’s Day',
  'John, Apostle': 'St. John’s Day',
  'Holy Innocents': 'The Holy Innocents’ Day',
};

/*
  As christian_year_day in office/additional_readings.py: `feast` is the name
  of the observance kept, which decides between a Sunday and a holy day.
*/
export function christianYearDay(localDate, feast = '') {
  const kept = feast.toLowerCase().replace(/^the /, '');
  const holyDay = Object.keys(HOLY_DAYS).find((start) =>
    kept.startsWith(start.toLowerCase())
  );
  if (holyDay) return HOLY_DAYS[holyDay];
  const year = localDate.getFullYear();
  const month = localDate.getMonth() + 1;
  const day = localDate.getDate();
  const date = Date.UTC(year, month - 1, day);
  const daysSince = (other) => Math.round((date - other) / 86400000);
  const fromEaster = daysSince(easter(year).getTime());
  const toAdvent = -daysSince(advent(year).getTime());
  const monthDay = month * 100 + day;
  if (GREAT_DAYS[fromEaster]) return GREAT_DAYS[fromEaster];
  if (localDate.getDay() !== 0) return null;
  if (toAdvent <= 0 && monthDay < 1225) {
    return toAdvent === 0
      ? 'Advent Sunday'
      : `${ORDINALS[-toAdvent / 7]} Sunday in Advent`;
  }
  if (SUNDAYS[fromEaster]) return SUNDAYS[fromEaster];
  if (month === 12 || monthDay === 101) return 'First Sunday after Christmas';
  if (fromEaster < 0) {
    const afterEpiphany = daysSince(Date.UTC(year, 0, 6));
    return afterEpiphany < 0
      ? 'Second Sunday after Christmas'
      : `${ORDINALS[Math.floor((afterEpiphany - 1) / 7)]} Sunday after Epiphany`;
  }
  if (toAdvent === 7) return 'Sunday next before Advent';
  const afterTrinity = (fromEaster - 56) / 7;
  return afterTrinity > 25
    ? 'Sixth Sunday after Epiphany'
    : `${ORDINALS[afterTrinity - 1]} Sunday after Trinity`;
}

const MONTHS = { 8: 'August', 9: 'September', 10: 'October', 11: 'November' };
const daysAfter = (date, days) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

// As breviary_sunday in office/additional_readings.py.
export function breviarySunday(date) {
  const nearest = daysAfter(date, 3);
  const month = MONTHS[nearest.getMonth() + 1];
  if (date.getDay() !== 0 || !month) return null;
  let week = Math.floor((nearest.getDate() - 1) / 7);
  if (month === 'November' && week) {
    const today = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
    const toAdvent = advent(date.getFullYear()).getTime() - today;
    week = 5 - Math.floor(Math.round(toAdvent / 86400000) / 7);
  }
  return `${ORDINALS[week]} Sunday of ${month}`;
}

// As ORDINARY_DAY in office/additional_readings.py.
const ORDINARY_DAY =
  /^([A-Z][a-z]+day after |(Ember|Rogation|Memorial|Canada|Independence|Thanksgiving|Remembrance) Day)/;

// As _day_shown in office/additional_readings.py: `feast` is the name shown at
// the office, and `commemorations` the names listed with it.
function dayShown(localDate, feast, commemorations) {
  let date = localDate;
  let shown = feast || '';
  if (shown.startsWith('Eve of ')) {
    date = daysAfter(date, 1);
    shown = shown.replace('Eve of ', '');
  }
  let names;
  if (ORDINARY_DAY.test(shown)) {
    const month = date.toLocaleDateString('en-US', { month: 'long' });
    names = [...commemorations, shown, `${month} ${date.getDate()}`];
  } else if (shown.includes('Sunday after Pentecost') && breviarySunday(date)) {
    names = [breviarySunday(date)];
  } else {
    // "The Fourth Sunday of Epiphany, or Septuagesima"
    names = shown.split(', or ');
  }
  return { date, names: names.map((name) => name.replace(/^The /, '')) };
}

// As _reading_for in office/additional_readings.py.
export function readingFor(readings, localDate, feast, commemorations = []) {
  const { date, names } = dayShown(localDate, feast, commemorations);
  const found = readings.filter(({ days }) =>
    names.some((name) => days.some((day) => name.startsWith(day)))
  );
  return found.length ? found[date.getFullYear() % found.length] : null;
}

// As _common_sermon in office/additional_readings.py.
export function commonSermon(common, localDate, feast, commemorations = []) {
  const { date, names } = dayShown(localDate, feast, commemorations);
  const year = date.getFullYear();
  for (const shown of names) {
    for (const [kind, saints] of Object.entries(common.saints)) {
      const starts = Object.keys(saints);
      const position = starts.findIndex((start) => shown.startsWith(start));
      if (position === -1) continue;
      const today = Date.UTC(year, date.getMonth(), date.getDate());
      const fromEaster = Math.round(
        (today - easter(year).getTime()) / 86400000
      );
      const eastertide = fromEaster >= 0 && fromEaster < 56;
      const found = common.sermons.filter(
        (sermon) =>
          sermon.classes.includes(kind) &&
          (sermon.eastertide ?? eastertide) === eastertide
      );
      const sermon = found[(year + position) % found.length];
      return {
        ...sermon,
        paragraphs: sermon.paragraphs.map((text) =>
          text.replace(/\bN\./g, saints[starts[position]] || '')
        ),
      };
    }
  }
  return null;
}

// As rule_of_benedict_for in office/additional_readings.py.
export function rulePortions(portions, date) {
  const year = date.getFullYear();
  const today = Date.UTC(year, date.getMonth(), date.getDate());
  const daysSince = (month, day) =>
    Math.round((today - Date.UTC(year, month - 1, day)) / 86400000);
  for (const [month, day] of [
    [9, 1],
    [5, 2],
  ]) {
    const index = daysSince(month, day);
    if (index >= 0) return [portions[index]];
  }
  const index = daysSince(1, 1);
  const leapYear = new Date(Date.UTC(year, 1, 29)).getUTCMonth() === 1;
  if (leapYear || index < LEAP_YEAR_PORTION - 1) return [portions[index]];
  if (index === LEAP_YEAR_PORTION - 1) {
    return portions.slice(index, index + 2);
  }
  return [portions[index + 1]];
}

// Lines as the server sends them.
function module(name, lines) {
  const safeName = name.toLowerCase().replace(/[^a-z]/g, '');
  return {
    name,
    lines: lines.map(([content, lineType, sourceUrl, layout], index) => ({
      content,
      line_type: lineType,
      indented: layout?.indented || false,
      preface: null,
      extra_space_before: layout?.extra_space_before || false,
      audio_heading_content: null,
      silence_before: null,
      silence_after: null,
      ...(sourceUrl && { source_url: sourceUrl }),
      id: `${safeName}_${index}_test-site`,
    })),
  };
}

// The paragraphs of a long reading, with a space between them. `start` is how
// many paragraphs of the reading came before these.
function paragraphLines(paragraphs, start = 0) {
  return paragraphs.map((text, index) => [
    text,
    'reader',
    null,
    { extra_space_before: start + index > 0 },
  ]);
}

export function homilyModule(homily) {
  return module('Homily on the Gospel', [
    [`A Homily of ${homily.father}`, 'subheading'],
    [`A homily of ${homily.father}.`, 'speaker'],
    ...paragraphLines(homily.paragraphs),
    [`On ${homily.citation}, from ${homily.source}`, 'citation', homily.url],
  ]);
}

export function sermonModule(sermon) {
  const [title, spoken] =
    sermon.kind === 'sermon'
      ? ['A Sermon of', 'A sermon of']
      : ['A Reading from', 'A reading from'];
  let note = null;
  if (sermon.octave) {
    note = `for the Octave of ${sermon.octave}, the eight days for which the feast was kept`;
  } else if (sermon.for) {
    note = `the same for ${sermon.for}`;
  }
  return module('Sermon for the Day', [
    [`${title} ${sermon.father}`, 'heading'],
    ...(note ? [[`This ${sermon.kind} is ${note}.`, 'rubric']] : []),
    [`${spoken} ${sermon.father}.`, 'speaker'],
    ...paragraphLines(sermon.paragraphs),
    [
      `For ${sermon.occasion}, from the Breviary`,
      'citation',
      breviaryUrl(sermon),
    ],
  ]);
}

export function lifeModule(life) {
  return module('Life of the Saint', [
    [life.title, 'heading'],
    [`${life.title}.`, 'speaker'],
    ...paragraphLines(life.paragraphs),
    ['From the Breviary', 'citation', breviaryUrl(life)],
  ]);
}

export function poemModule(poem) {
  return module('Poem from the Christian Year', [
    ['Poem from the <em>Christian Year</em>', 'heading'],
    [poem.day, 'subheading'],
    [poem.epigraph, 'reader'],
    ...poem.stanzas.flatMap((stanza) =>
      stanza.map((verse, index) => [
        verse.trim(),
        'reader',
        null,
        {
          indented: verse.startsWith(' ') && 'indent',
          extra_space_before: index === 0,
        },
      ])
    ),
    [
      'John Keble, The Christian Year',
      'citation',
      `https://ccel.org/ccel/keble/year/year.${poem.page}.html`,
    ],
  ]);
}

export function ruleModule(portions) {
  const lines = [['The Rule of St. Benedict', 'heading']];
  let title = null;
  let index = 0;
  const addSource = () =>
    lines.push([
      'Translated by Leonard J. Doyle',
      'citation',
      ruleSourceUrl(title),
    ]);
  for (const portion of portions) {
    if (portion.title !== title) {
      if (title) addSource();
      title = portion.title;
      lines.push([title, 'subheading']);
    }
    lines.push(...paragraphLines(portion.paragraphs, index));
    index += portion.paragraphs.length;
  }
  addSource();
  return module('The Rule of St. Benedict', lines);
}

/*
  The office's modules with the readings the reader chose, where the server
  can't add them; otherwise null. Call it after the lectionary stand-ins,
  which may change the lessons. The texts are downloaded only when wanted; if
  that fails, the office is shown without them.
*/
export async function withAdditionalReadings(
  modules,
  { office, date, settings, available, calendarDay }
) {
  if (!office || !Array.isArray(modules) || serverHasReadings(available)) {
    return null;
  }
  const chosen = (settings?.[NAME] || 'off').split('-');
  // As readings_at in office/additional_readings.py.
  const wants = (source) =>
    chosen.includes(source) &&
    (!OFFICE_SETTINGS[source] ||
      (settings[OFFICE_SETTINGS[source]] || 'morning_prayer') === office);
  // The observance kept, by the reader's choice where the day has two.
  const poemDay =
    wants('keble') &&
    christianYearDay(date, calendarDay?.commemorations?.[0]?.name);
  if (
    !['homilies', 'sermons', 'rule', 'lives'].some((source) => wants(source)) &&
    !poemDay
  ) {
    return null;
  }
  // The feast at the head of the page (see CalendarCard.vue).
  const evening = ['evening_prayer', 'compline'].includes(office);
  const day = calendarDay || {};
  const listed = evening ? day.evening_commemorations : day.commemorations;
  const forTheDay = (readings, find = readingFor) =>
    find(
      readings,
      date,
      evening ? day.primary_evening_feast : day.primary_feast,
      (listed || []).map(({ name }) => name)
    );
  try {
    let result = modules;
    if (wants('homilies')) {
      const [breviary, fathers, parallels] = (
        await Promise.all([
          import('../../../site/office/data/matins_homilies.json'),
          import('../../../site/office/data/homilies_of_the_fathers.json'),
          import('../../../site/office/data/gospel_parallels.json'),
        ])
      ).map((file) => file.default);
      const homilies = { breviary, fathers, parallels };
      result = result.flatMap((lesson) => {
        if (!LESSONS.includes(lesson?.name)) return [lesson];
        const passage = lesson.lines?.find(
          (line) => line.line_type === 'subheading'
        )?.content;
        const homily = homilyOnLesson(homilies, passage, date.getFullYear());
        return homily ? [lesson, homilyModule(homily)] : [lesson];
      });
    }
    if (wants('sermons')) {
      const { default: sermons } =
        await import('../../../site/office/data/matins_sermons.json');
      const { default: common } =
        await import('../../../site/office/data/common_sermons.json');
      const sermon = forTheDay(sermons) || forTheDay(common, commonSermon);
      if (sermon) {
        // Not findLastIndex, which iPhones lack before iOS 15.4.
        const place =
          Math.max(
            ...result.map(({ name }, index) =>
              BEFORE_SERMON.includes(name) ? index + 1 : 0
            )
          ) || result.length;
        result = [
          ...result.slice(0, place),
          sermonModule(sermon),
          ...result.slice(place),
        ];
      }
    }
    if (wants('lives')) {
      const { default: lives } =
        await import('../../../site/office/data/saints_lives.json');
      const life = forTheDay(lives);
      if (life) result = [...result, lifeModule(life)];
    }
    if (wants('rule')) {
      const { default: portions } =
        await import('../../../site/office/data/rule_of_benedict.json');
      result = [...result, ruleModule(rulePortions(portions, date))];
    }
    if (poemDay) {
      const { default: poems } =
        await import('../../../site/office/data/christian_year.json');
      result = [...result, poemModule(poems.find((p) => p.day === poemDay))];
    }
    return result;
  } catch {
    return null;
  }
}
