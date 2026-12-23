/*
  TEST SITE ONLY. The readings from the Church Fathers and the Rule of
  St. Benedict are a server feature (site/office/additional_readings.py,
  office/migrations/0040_additional_readings.py), but the test site talks to
  the live server, which doesn't have them yet. Until it does, this adds the
  two settings in the app and, after an office loads, puts a Father's comment
  after a Gospel lesson and the day's portion of the Rule at the end of the
  office chosen, from the same data files the server reads. The office audio,
  made by the live server, has neither. Each setting's part stops once the
  server sends that setting itself.
*/
const FATHERS = 'patristic_readings';
const RULE = 'rule_of_benedict';

// As in office/migrations/0040_additional_readings.py.
const SETTINGS = [
  {
    name: FATHERS,
    title: 'Readings from the Church Fathers',
    description:
      'Follow a Gospel lesson at Morning or Evening Prayer with a short comment on it by one of the Church Fathers, from the Catena Aurea of St. Thomas Aquinas (<a href="https://ccel.org/ccel/aquinas/catena1" target="_blank" rel="noopener noreferrer">Matthew</a>, <a href="https://ccel.org/ccel/aquinas/catena2" target="_blank" rel="noopener noreferrer">Mark</a>, <a href="https://isidore.co/aquinas/english/CALuke.htm" target="_blank" rel="noopener noreferrer">Luke</a>, <a href="https://isidore.co/aquinas/english/CAJohn.htm" target="_blank" rel="noopener noreferrer">John</a>). The comments are in English.',
    priority: 225,
    keywords: [
      'patristic',
      'church fathers',
      'catena aurea',
      'commentary',
      'gospel',
    ],
    options: [
      ['Off', 'off', 'Only the appointed lessons'],
      ['On', 'on', 'A comment by a Church Father after a lesson from a Gospel'],
    ],
  },
  {
    name: RULE,
    title: 'Rule of St. Benedict',
    description:
      'Read the day\'s portion of the Rule of St. Benedict at the end of one of the offices. The whole Rule is read three times a year, by the traditional monastic calendar. The text is in English, in <a href="https://www.gutenberg.org/ebooks/50040" target="_blank" rel="noopener noreferrer">Leonard J. Doyle’s translation</a>.',
    priority: 226,
    keywords: ['benedict', 'benedictine', 'oblate', 'monastic', 'rule'],
    options: [
      ['Off', 'off', 'The Rule is not read'],
      [
        'Morning Prayer',
        'morning_prayer',
        "The day's portion at the end of Morning Prayer, nearest its traditional place, after Prime",
      ],
      [
        'Midday Prayer',
        'midday_prayer',
        "The day's portion at the end of Midday Prayer",
      ],
      [
        'Evening Prayer',
        'evening_prayer',
        "The day's portion at the end of Evening Prayer",
      ],
      ['Compline', 'compline', "The day's portion at the end of Compline"],
    ],
  },
];
// Shown right below this setting.
const AFTER = 'reading_headings';

const LESSONS = ['First Reading', 'Second Reading', 'Third Reading'];
const END_OF_CHAPTER = 999;
// The portion for February 24 in leap years; in other years it is read with
// the one before it.
const LEAP_YEAR_PORTION = 54;
const ROMAN =
  'i ii iii iv v vi vii viii ix x xi xii xiii xiv xv xvi xvii xviii xix xx xxi xxii xxiii xxiv xxv xxvi xxvii xxviii'.split(
    ' '
  );

export function serverHasSetting(available, name) {
  return (available || []).some(
    (s) => s.name === name && !s.uuid?.startsWith('test-site-')
  );
}

/*
  The available settings with these two added below Reading Headings. Call it
  after the other stand-ins, so their share link order stays as it was.
*/
export function withAdditionalReadingsSettings(available) {
  if (!Array.isArray(available)) return available;
  const settings = [...available];
  let previous = settings.findIndex((s) => s.name === AFTER && s.site === 1);
  if (previous === -1) return available;
  for (const spec of SETTINGS) {
    const existing = settings.findIndex((s) => s.name === spec.name);
    if (existing !== -1) {
      previous = existing;
      continue;
    }
    settings.splice(previous + 1, 0, {
      ...settings[previous],
      uuid: `test-site-${spec.name}`,
      name: spec.name,
      title: spec.title,
      description: spec.description,
      // Appended, so older share links still read.
      setting_string_order:
        Math.max(...settings.map((s) => s.setting_string_order || 0)) + 1,
      ui_category: 'Readings',
      ui_priority: spec.priority,
      ui_keywords: spec.keywords,
      ui_help_short: null,
      options: spec.options.map(([name, value, description], i) => ({
        uuid: `test-site-${spec.name}-${value}`,
        name,
        description,
        value,
        order: i,
        abbreviation: 'ABCDE'[i],
      })),
    });
    previous += 1;
  }
  return settings;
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
    lines: lines.map(([content, lineType, sourceUrl], index) => ({
      content,
      line_type: lineType,
      indented: false,
      preface: null,
      extra_space_before: false,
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
  if (!office || !Array.isArray(modules)) return null;
  const wantsFathers =
    settings?.[FATHERS] === 'on' && !serverHasSetting(available, FATHERS);
  const wantsRule =
    settings?.[RULE] === office && !serverHasSetting(available, RULE);
  if (!wantsFathers && !wantsRule) return null;
  try {
    let result = modules;
    if (wantsFathers) {
      const { default: comments } =
        await import('../../../site/office/data/patristic_readings.json');
      result = result.flatMap((lesson) => {
        if (!LESSONS.includes(lesson?.name)) return [lesson];
        const passage = lesson.lines?.find(
          (line) => line.line_type === 'subheading'
        )?.content;
        const comment = commentOnLesson(comments, passage, date.getFullYear());
        return comment ? [lesson, fathersModule(comment)] : [lesson];
      });
    }
    if (wantsRule) {
      const { default: portions } =
        await import('../../../site/office/data/rule_of_benedict.json');
      result = [...result, ruleModule(rulePortions(portions, date))];
    }
    return result;
  } catch {
    return null;
  }
}
