/*
  TEST SITE ONLY. The Additional Readings setting (the Church Fathers, the
  homilies of Matins, John Keble's poems and the Rule of St. Benedict), with
  the office each is read at, is a
  server feature (site/office/additional_readings.py,
  office/migrations/0041_additional_readings.py), but the test site talks to
  the live server, which doesn't have it yet. Until it does, this adds the
  setting in the app and, after an office loads, the readings chosen, from the
  same data files the server reads. The office audio, made by the live server,
  has none of them. Once the server sends the setting itself, none of this
  runs.
*/
import { advent, easter } from './lectionary1979Fallback';

const NAME = 'additional_readings';
// The setting with the office each source is read at. The comments of the
// Fathers follow a Gospel lesson at any office.
const OFFICE_SETTINGS = {
  homilies: 'matins_homilies_office',
  keble: 'christian_year_office',
  rule: 'rule_of_benedict_office',
};
// Shown right below this setting.
const AFTER = 'reading_headings';

const link = (url, text) =>
  `<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`;
const CATENA = [
  ['https://ccel.org/ccel/aquinas/catena1', 'Matthew'],
  ['https://ccel.org/ccel/aquinas/catena2', 'Mark'],
  ['https://isidore.co/aquinas/english/CALuke.htm', 'Luke'],
  ['https://isidore.co/aquinas/english/CAJohn.htm', 'John'],
]
  .map(([url, book]) => link(url, book))
  .join(', ');
// As in office/migrations/0041_additional_readings.py: each source's value,
// its name, its name in a list of several, and its description.
const SOURCES = [
  [
    'fathers',
    'Church Fathers on the Gospels',
    'Church Fathers',
    `After a Gospel lesson at any office, a short comment on it by one of the Church Fathers, from the Catena Aurea of St. Thomas Aquinas (${CATENA})`,
  ],
  [
    'homilies',
    'Homilies from Matins',
    'Homilies',
    `After a Gospel lesson, the homily by one of the Church Fathers that was read with it at Matins, from the ${link('https://archive.org/details/romanbreviaryref01cathuoft', 'Roman Breviary')}, where there is one`,
  ],
  [
    'keble',
    'Poems by John Keble',
    'Poems by John Keble',
    `On Sundays and holy days, the poem for the day at the end of an office, from ${link('https://www.gutenberg.org/ebooks/4272', 'The Christian Year')}`,
  ],
  [
    'rule',
    'Rule of St. Benedict',
    'Rule of St. Benedict',
    `The day’s portion at the end of an office. The whole Rule is read three times a year, in ${link('https://www.gutenberg.org/ebooks/50040', 'Leonard J. Doyle’s translation')}`,
  ],
];

// Every choice of this many sources, in order.
function choices(count, from = SOURCES) {
  if (count === 0) return [[]];
  return from.flatMap((source, i) =>
    choices(count - 1, from.slice(i + 1)).map((rest) => [source, ...rest])
  );
}

export const OPTIONS = [
  ['Off', 'off', 'Only the appointed lessons'],
  ...[1, 2, 3, 4].flatMap((count) =>
    choices(count).map((chosen) => [
      count === 1 ? chosen[0][1] : chosen.map((source) => source[2]).join(', '),
      chosen.map((source) => source[0]).join('-'),
      count === 1 ? chosen[0][3] : '',
    ])
  ),
];

const LESSONS = ['First Reading', 'Second Reading', 'Third Reading'];
const END_OF_CHAPTER = 999;
// The portion for February 24 in leap years; in other years it is read with
// the one before it.
const LEAP_YEAR_PORTION = 54;
const ROMAN =
  'i ii iii iv v vi vii viii ix x xi xii xiii xiv xv xvi xvii xviii xix xx xxi xxii xxiii xxiv xxv xxvi xxvii xxviii'.split(
    ' '
  );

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
  both: 'Morning and Evening Prayer',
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
    title: 'Additional Readings',
    description:
      'Add readings from outside Scripture to the offices. Choose any of them. They are in English.',
    options: OPTIONS,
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
  {
    name: OFFICE_SETTINGS.homilies,
    title: 'Office for the homilies',
    description:
      'A homily is read when this office has a Gospel lesson with one.',
    options: officeOptions('morning_prayer', 'evening_prayer', 'both'),
    keywords: ['homily', 'matins', 'breviary'],
  },
  {
    name: OFFICE_SETTINGS.keble,
    title: 'Office for the poems by John Keble',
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
        abbreviation: 'ABCDEFGHIJKLMNOP'[i],
      })),
    })
  );
  return [
    ...available.slice(0, after + 1),
    ...added,
    ...available.slice(after + 1),
  ];
}

// Settings saved when this was two settings, or null if there are none.
export function migratedReadingsSettings(settings) {
  if (!settings) return null;
  const { patristic_readings: fathers, rule_of_benedict: rule } = settings;
  if (fathers === undefined && rule === undefined) return null;
  const next = { ...settings };
  delete next.patristic_readings;
  delete next.rule_of_benedict;
  const chosen = [
    fathers === 'on' && 'fathers',
    rule && rule !== 'off' && 'rule',
  ].filter(Boolean);
  if (chosen.length && (next[NAME] || 'off') === 'off') {
    next[NAME] = chosen.join('-');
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

// As gospel_source_url in office/additional_readings.py.
export function gospelSourceUrl(book, chapter) {
  const part = {
    Matthew: 'catena1/catena1.ii',
    Mark: 'catena2/catena2.iii',
  }[book];
  return part
    ? `https://ccel.org/ccel/aquinas/${part}.${ROMAN[chapter - 1]}.html`
    : `https://isidore.co/aquinas/english/CA${book}.htm#${chapter}`;
}

// As rule_source_url in office/additional_readings.py.
export function ruleSourceUrl(title) {
  const anchor = title.split(':')[0].toLowerCase().replace(' ', '-');
  return `https://www.gutenberg.org/cache/epub/50040/pg50040-images.html#${anchor}`;
}

// As comment_on_lesson in office/additional_readings.py.
export function commentOnLesson(comments, passage, year) {
  const lesson = gospelSpans(passage);
  if (!lesson) return null;
  const within = [];
  const overlapping = [];
  for (const comment of comments) {
    if (comment.book !== lesson.book) continue;
    const [first, last] = comment.verses.map((v) => [comment.chapter, v]);
    if (
      lesson.spans.some(
        ([start, end]) => compare(start, first) <= 0 && compare(last, end) <= 0
      )
    ) {
      within.push(comment);
    } else if (
      lesson.spans.some(
        ([start, end]) => compare(first, end) <= 0 && compare(start, last) <= 0
      )
    ) {
      overlapping.push(comment);
    }
  }
  const choices = within.length ? within : overlapping;
  if (!choices.length) return null;
  const comment = choices[year % choices.length];
  const [first, last] = comment.verses;
  const verses = first === last ? first : `${first}-${last}`;
  return {
    ...comment,
    citation: `${comment.book} ${comment.chapter}:${verses}`,
  };
}

// As homily_on_lesson in office/additional_readings.py.
export function homilyOnLesson(homilies, passage, year) {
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
  return {
    ...homily,
    citation: `${homily.book} ${homily.passage}`,
    source_url: `https://archive.org/details/romanbreviaryref0${homily.volume}cathuoft/page/n${homily.page}`,
  };
}

const ORDINALS =
  'First Second Third Fourth Fifth Sixth Seventh Eighth Ninth Tenth Eleventh Twelfth Thirteenth Fourteenth Fifteenth Sixteenth Seventeenth Eighteenth Nineteenth Twentieth Twenty-first Twenty-second Twenty-third Twenty-fourth Twenty-fifth'.split(
    ' '
  );
// Days counted from Easter which take the place of a holy day, Sundays which
// give place to one, and holy days by month and day.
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
const HOLY_DAYS = {
  101: 'The Circumcision of Christ',
  106: 'The Epiphany',
  125: 'The Conversion of St. Paul',
  202: 'The Purification',
  224: 'St. Matthias’s Day',
  325: 'The Annunciation of the Blessed Virgin Mary',
  425: 'St. Mark’s Day',
  501: 'St. Philip and St. James’s Day',
  611: 'St. Barnabas’s Day',
  624: 'St. John Baptist’s Day',
  629: 'St. Peter’s Day',
  725: 'St. James’s Day',
  824: 'St. Bartholomew’s Day',
  921: 'St. Matthew’s Day',
  929: 'St. Michael and All Angels',
  1018: 'St. Luke’s Day',
  1028: 'St. Simon and St. Jude’s Day',
  1101: 'All Saints’ Day',
  1130: 'St. Andrew’s Day',
  1221: 'St. Thomas’s Day',
  1225: 'Christmas Day',
  1226: 'St. Stephen’s Day',
  1227: 'St. John’s Day',
  1228: 'The Holy Innocents’ Day',
};

// As christian_year_day in office/additional_readings.py.
export function christianYearDay(localDate) {
  const year = localDate.getFullYear();
  const month = localDate.getMonth() + 1;
  const day = localDate.getDate();
  const date = Date.UTC(year, month - 1, day);
  const daysSince = (other) => Math.round((date - other) / 86400000);
  const fromEaster = daysSince(easter(year).getTime());
  const toAdvent = -daysSince(advent(year).getTime());
  const sunday = localDate.getDay() === 0;
  const monthDay = month * 100 + day;
  if (GREAT_DAYS[fromEaster]) return GREAT_DAYS[fromEaster];
  if (sunday && toAdvent <= 0 && monthDay < 1225) {
    return toAdvent === 0
      ? 'Advent Sunday'
      : `${ORDINALS[-toAdvent / 7]} Sunday in Advent`;
  }
  if (HOLY_DAYS[monthDay]) return HOLY_DAYS[monthDay];
  if (!sunday) return null;
  if (SUNDAYS[fromEaster]) return SUNDAYS[fromEaster];
  if (month === 12) return 'First Sunday after Christmas';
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

export function fathersModule(comment) {
  return module('Reading from the Fathers', [
    [`A Reading from ${comment.father}`, 'subheading'],
    [`A reading from ${comment.father}.`, 'speaker'],
    [comment.text, 'reader'],
    [
      `On ${comment.citation}, from the Catena Aurea`,
      'citation',
      gospelSourceUrl(comment.book, comment.chapter),
    ],
  ]);
}

export function homilyModule(homily) {
  return module('Homily on the Gospel', [
    [`A Homily of ${homily.father}`, 'subheading'],
    [`A homily of ${homily.father}.`, 'speaker'],
    ...homily.paragraphs.map((text) => [text, 'reader']),
    [`On ${homily.citation}, from the Breviary`, 'citation', homily.source_url],
  ]);
}

export function poemModule(poem) {
  return module('Poems by John Keble', [
    ['Poems by John Keble', 'heading'],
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
    lines.push(...portion.paragraphs.map((text) => [text, 'reader']));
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
  { office, date, settings, available }
) {
  if (!office || !Array.isArray(modules) || serverHasReadings(available)) {
    return null;
  }
  const chosen = (settings?.[NAME] || 'off').split('-');
  // As readings_at in office/additional_readings.py.
  const wants = (source) =>
    chosen.includes(source) &&
    (!OFFICE_SETTINGS[source] ||
      [office, 'both'].includes(
        settings[OFFICE_SETTINGS[source]] || 'morning_prayer'
      ));
  const poemDay = wants('keble') && christianYearDay(date);
  if (!wants('fathers') && !wants('homilies') && !wants('rule') && !poemDay) {
    return null;
  }
  try {
    let result = modules;
    if (wants('fathers') || wants('homilies')) {
      const comments = wants('fathers')
        ? (await import('../../../site/office/data/patristic_readings.json'))
            .default
        : [];
      const homilies = wants('homilies')
        ? (await import('../../../site/office/data/matins_homilies.json'))
            .default
        : [];
      result = result.flatMap((lesson) => {
        if (!LESSONS.includes(lesson?.name)) return [lesson];
        const passage = lesson.lines?.find(
          (line) => line.line_type === 'subheading'
        )?.content;
        const comment = commentOnLesson(comments, passage, date.getFullYear());
        const homily = homilyOnLesson(homilies, passage, date.getFullYear());
        return [
          lesson,
          ...(comment ? [fathersModule(comment)] : []),
          ...(homily ? [homilyModule(homily)] : []),
        ];
      });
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
