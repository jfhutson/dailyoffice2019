/*
  TEST SITE ONLY. The 1979 Daily Office Lectionary is a server feature
  (site/office/lectionary_1979.py), but the test site talks to the live server,
  which doesn't have it yet. Until it does, this adds the settings in the app
  and swaps the psalms and lessons of Morning and Evening Prayer after the
  office loads, with Bible text from bible-api.com (World English Bible, or
  the King James Version when that is chosen), and the supplementary readings
  of Midday Prayer. bible-api.com has no Apocrypha, so those readings show
  their citation only. Holy days follow the BCP 2019 calendar sent with the
  office, with its precedence and transfers. Once the server sends the
  setting itself, none of this runs.
*/
import data from '../../../site/office/data/lectionary_1979.json';
import middayData from '../../../site/office/data/midday_1979.json';

const DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];
const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
const CHRISTMAS = 'Christmas Day and Following';
const EPIPHANY = 'The Epiphany and Following';
const BOOKS = {
  Gen: 'Genesis',
  Exod: 'Exodus',
  Lev: 'Leviticus',
  Num: 'Numbers',
  Deut: 'Deuteronomy',
  Josh: 'Joshua',
  Judg: 'Judges',
  Ruth: 'Ruth',
  '1 Sam': 'I Samuel',
  '2 Sam': 'II Samuel',
  '1 Kgs': 'I Kings',
  '1 Kings': 'I Kings',
  '2 Kgs': 'II Kings',
  '1 Chr': 'I Chronicles',
  '2 Chr': 'II Chronicles',
  Ezra: 'Ezra',
  Neh: 'Nehemiah',
  Esth: 'Esther',
  Job: 'Job',
  Prov: 'Proverbs',
  Eccles: 'Ecclesiastes',
  Song: 'Song of Songs',
  Isa: 'Isaiah',
  Jer: 'Jeremiah',
  Lam: 'Lamentations',
  Ezek: 'Ezekiel',
  Dan: 'Daniel',
  Hos: 'Hosea',
  Joel: 'Joel',
  Amos: 'Amos',
  Obad: 'Obadiah',
  Jonah: 'Jonah',
  Mic: 'Micah',
  Nah: 'Nahum',
  Hab: 'Habakkuk',
  Zeph: 'Zephaniah',
  Hag: 'Haggai',
  Zech: 'Zechariah',
  Mal: 'Malachi',
  Jdt: 'Judith',
  Wis: 'Wisdom',
  Sir: 'Sirach',
  Bar: 'Baruch',
  Baruch: 'Baruch',
  '1 Macc': 'I Maccabees',
  '2 Macc': 'II Maccabees',
  '2 Esd': 'II Esdras',
  Matt: 'Matthew',
  Mark: 'Mark',
  Luke: 'Luke',
  John: 'John',
  Acts: 'Acts',
  Rom: 'Romans',
  '1 Cor': 'I Corinthians',
  '2 Cor': 'II Corinthians',
  Gal: 'Galatians',
  Eph: 'Ephesians',
  Phil: 'Philippians',
  Col: 'Colossians',
  '1 Thess': 'I Thessalonians',
  '2 Thess': 'II Thessalonians',
  '1 Tim': 'I Timothy',
  '2 Tim': 'II Timothy',
  Titus: 'Titus',
  Phlm: 'Philemon',
  Heb: 'Hebrews',
  Jas: 'James',
  James: 'James',
  '1 Pet': 'I Peter',
  '2 Pet': 'II Peter',
  '1 John': 'I John',
  '2 John': 'II John',
  '3 John': 'III John',
  Jude: 'Jude',
  Rev: 'Revelation',
};
const ONE_CHAPTER = new Set([
  'Obadiah',
  'Philemon',
  'II John',
  'III John',
  'Jude',
]);
const APOCRYPHA = new Set([
  'Tobit',
  'Judith',
  'Additions to Esther',
  'Wisdom',
  'Sirach',
  'Baruch',
  'Letter of Jeremiah',
  'Prayer of Azariah',
  'Susanna',
  'Bel and the Dragon',
  'I Maccabees',
  'II Maccabees',
  'I Esdras',
  'II Esdras',
  'Prayer of Manasseh',
]);

const day = (y, m, d) => new Date(Date.UTC(y, m - 1, d));
const addDays = (date, n) => new Date(date.getTime() + n * 86400000);
const diffDays = (a, b) => Math.round((a - b) / 86400000);
const label = (date) => `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}`;
const same = (a, b) => a.getTime() === b.getTime();

function easter(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d =
    (19 * a +
      b -
      Math.floor(b / 4) -
      Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) +
      15) %
    30;
  const e = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - d - (c % 4)) % 7;
  const f = d + e - 7 * Math.floor((a + 11 * d + 22 * e) / 451) + 114;
  return day(year, Math.floor(f / 31), (f % 31) + 1);
}

function advent(year) {
  const christmas = day(year, 12, 25);
  const back = christmas.getUTCDay() || 7;
  return addDays(christmas, -back - 21);
}

export function yearNumber(date) {
  const y = date.getUTCFullYear();
  const churchYear = date >= advent(y) ? y + 1 : y;
  return churchYear % 2 ? 1 : 2;
}

function proper(sunday) {
  const anchor = day(sunday.getUTCFullYear(), 5, 11);
  return Math.max(
    1,
    Math.min(29, Math.round(diffDays(sunday, anchor) / 7) + 1)
  );
}

export function temporalKeys(date) {
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth() + 1;
  const d = date.getUTCDate();
  const name = DAY_NAMES[date.getUTCDay()];
  const md = m * 100 + d;
  const first = advent(y);
  if (date >= first && md < 1224) {
    return [
      [`Week of ${Math.floor(diffDays(date, first) / 7) + 1} Advent`, name],
      null,
    ];
  }
  if (md === 1224) return [['Week of 4 Advent', 'Dec 24'], null];
  if (md >= 1225 || md <= 105) {
    const dated = [CHRISTMAS, label(date)];
    if (date.getUTCDay() === 0 && md !== 1225 && md !== 101) {
      const title =
        m === 12
          ? 'The First Sunday after Christmas'
          : 'The Second Sunday after Christmas';
      const evening = md === 1231 || md === 105 ? dated : null;
      return [[CHRISTMAS, 'Sunday', title], evening];
    }
    return [dated, null];
  }
  const e = easter(y);
  const ash = addDays(e, -46);
  const pentecost = addDays(e, 49);
  const trinity = addDays(pentecost, 7);
  const sunday = addDays(date, -date.getUTCDay());
  const jan7 = day(y, 1, 7);
  const firstEpiphany = addDays(jan7, (7 - jan7.getUTCDay()) % 7);
  if (date < firstEpiphany) {
    const dated = [EPIPHANY, label(date)];
    if (same(date, addDays(firstEpiphany, -1)) && d !== 6) {
      return [dated, [EPIPHANY, 'Saturday']];
    }
    return [dated, null];
  }
  if (date < ash) {
    if (same(sunday, addDays(ash, -3))) {
      return [['Week of Last Epiphany', name], null];
    }
    const n = Math.floor(diffDays(sunday, firstEpiphany) / 7) + 1;
    return [[`Week of ${n} Epiphany`, name], null];
  }
  if (date < addDays(ash, 4))
    return [['Ash Wednesday and Following', name], null];
  if (date < addDays(e, -7)) {
    const n = Math.floor((diffDays(sunday, ash) + 3) / 7);
    return [[`Week of ${n} Lent`, name], null];
  }
  if (date < e) return [['Holy Week', name], null];
  if (date < addDays(e, 7)) return [['Easter Week', name], null];
  if (date < pentecost) {
    const n = Math.floor(diffDays(sunday, e) / 7) + 1;
    return [[`Week of ${n} Easter`, name], null];
  }
  if (same(date, pentecost)) return [['Pentecost', 'Sunday'], null];
  if (same(date, trinity)) return [[null, 'Sunday'], null];
  const key = [`Proper ${proper(sunday)}`, name];
  if (same(date, addDays(trinity, -1))) return [key, [null, 'Saturday']];
  return [key, null];
}

function find(number, key) {
  const table = number === 1 ? data.year_one : data.year_two;
  const [week, dayName, title] = key;
  return (
    table.find(
      (e) =>
        (e.week ?? null) === week &&
        e.day === dayName &&
        (!title || e.title === title)
    ) || null
  );
}

// The holy-day entry for a feast's date ("Nov 30"), not its eve.
function holyDayOn(dayLabel) {
  return (
    data.holy_days.find(
      (e) => e.day === dayLabel && !e.title.startsWith('Eve of')
    ) || null
  );
}

function holyDay(date) {
  return holyDayOn(label(date));
}

// The evening-only entry for the eve of the feast on that date, if any.
function eveOf(dayLabel) {
  const [month, date] = dayLabel.split(' ');
  const feast = day(2001, MONTHS.indexOf(month) + 1, Number(date));
  const eve = label(addDays(feast, -1));
  return (
    data.holy_days.find((e) => e.day === eve && e.title.startsWith('Eve of')) ||
    null
  );
}

/*
  The BCP 2019 calendar decides which holy day is kept, and when, whichever
  lectionary is chosen: as on the server (Office._feast_1979), a 1979 holy
  day is kept only when it is the calendar's primary commemoration, so its
  precedence and transfers apply. The office response names its feasts but
  doesn't date them, so they are matched by their 2019 names.
*/
export const FEASTS_2019 = {
  'confession of peter the apostle': 'Jan 18',
  'conversion of paul the apostle': 'Jan 25',
  'the presentation of our lord jesus christ in the temple (candlemas)':
    'Feb 2',
  'matthias the apostle': 'Feb 24',
  'joseph, husband of the virgin mary and guardian of jesus': 'Mar 19',
  'the annunciation of our lord jesus christ to the virgin mary': 'Mar 25',
  'mark the evangelist': 'Apr 25',
  'philip and james, apostles': 'May 1',
  'the visitation of the virgin mary to elizabeth and zechariah': 'May 31',
  'barnabas the apostle': 'Jun 11',
  'the nativity of john the baptist': 'Jun 24',
  'peter and paul, apostles': 'Jun 29',
  'mary magdalene': 'Jul 22',
  'james the elder, apostle': 'Jul 25',
  'the transfiguration of our lord jesus christ': 'Aug 6',
  'the virgin mary, mother of our lord jesus christ': 'Aug 15',
  'bartholomew the apostle': 'Aug 24',
  'holy cross day': 'Sep 14',
  'matthew, apostle and evangelist': 'Sep 21',
  'holy michael and all angels': 'Sep 29',
  'luke the evangelist and companion of paul': 'Oct 18',
  'james of jerusalem, bishop and martyr, brother of our lord': 'Oct 23',
  'simon and jude, apostles': 'Oct 28',
  "all saints' day": 'Nov 1',
  'andrew the apostle': 'Nov 30',
  'thomas the apostle': 'Dec 21',
  'stephen, deacon and martyr': 'Dec 26',
  'john, apostle and evangelist': 'Dec 27',
  'the holy innocents': 'Dec 28',
};

function feast1979(commemoration) {
  if (!commemoration?.name) return null;
  const name = commemoration.name
    .replace(/<[^>]*>/g, '')
    .replace(/^Eve of\s+/i, '')
    .replace(/\u2019/g, "'")
    .trim()
    .toLowerCase();
  if (name.includes('thanksgiving day')) return 'thanksgiving';
  return FEASTS_2019[name] || null;
}

/*
  The 1979 holy day kept today and the one whose eve is kept this evening,
  from the office response's calendar_day (the BCP 2019 calendar).
*/
export function feastsFromCalendar(calendarDay) {
  return {
    feast: feast1979(calendarDay?.commemorations?.[0]),
    eveningFeast: feast1979(calendarDay?.evening_commemorations?.[0]),
  };
}

function split(lessons) {
  if (lessons.morning || lessons.evening) {
    return [lessons.morning || null, lessons.evening || null];
  }
  return [null, null];
}

function threeReadings(number, lessons, other, office, once) {
  const gospel = lessons.gospel || lessons.third;
  if (once) return [lessons.first, lessons.second, gospel].filter(Boolean);
  if (office === 'mp') {
    const second = number === 1 || !gospel ? lessons.second : gospel;
    return [lessons.first, second].filter(Boolean);
  }
  let otherFirst = null;
  if (other) {
    const [morning] = split(other.lessons);
    otherFirst = (morning || other.lessons).first;
  }
  const last = number === 1 || !lessons.second ? gospel : lessons.second;
  return [otherFirst, last].filter(Boolean);
}

function fromEntry(number, entry, other, office, once) {
  const when = office === 'mp' ? 'morning' : 'evening';
  const [morning, evening] = split(entry.lessons);
  let explicit = office === 'mp' ? morning : evening;
  if (!morning && !evening && !entry.psalms.morning) explicit = entry.lessons;
  let lessons;
  if (explicit && office === 'mp' && explicit.second && explicit.gospel) {
    lessons = threeReadings(number, explicit, other, office, once);
  } else if (explicit) {
    lessons = ['first', 'second', 'gospel']
      .map((k) => explicit[k])
      .filter(Boolean);
  } else if (morning || evening) {
    lessons = threeReadings(number, morning || evening, other, office, once);
  } else {
    lessons = threeReadings(number, entry.lessons, other, office, once);
  }
  return {
    title: entry.title || '',
    psalms: entry.psalms[when] || [],
    lessons,
  };
}

/*
  feast and eveningFeast ("Nov 30", or "thanksgiving") come from the BCP 2019
  calendar (feastsFromCalendar), as on the server.
*/
export function appointed(
  date,
  office,
  once = false,
  { feast = null, eveningFeast = null } = {}
) {
  const number = yearNumber(date);
  const otherNumber = number === 1 ? 2 : 1;
  if (
    office === 'ep' &&
    eveningFeast &&
    eveningFeast !== feast &&
    eveningFeast !== 'thanksgiving'
  ) {
    const eve = eveOf(eveningFeast);
    if (eve) return fromEntry(number, eve, null, office, once);
  }
  if (feast) {
    const entry =
      feast === 'thanksgiving'
        ? data.holy_days.find((e) => e.title === 'Thanksgiving Day')
        : holyDayOn(feast);
    if (entry) return fromEntry(number, entry, null, office, once);
  }
  const [morningKey, eveningKey] = temporalKeys(date);
  if (office === 'ep' && eveningKey) {
    const entry = find(number, eveningKey);
    if (entry && (entry.lessons.evening || !entry.lessons.morning)) {
      return fromEntry(number, entry, null, office, once);
    }
  }
  const entry = find(number, morningKey) || holyDay(date);
  return fromEntry(number, entry, find(otherNumber, morningKey), office, once);
}

// Citations ---------------------------------------------------------------

function pieces(body, oneChapter) {
  const text = body
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/--/g, '-')
    .replace(/(\d)[ab]\b/g, '$1');
  const tokens = text.match(/\d+|[:\-,;()]/g) || [];
  const out = [];
  let pos = 0;
  let depth = 0;
  let chapter = oneChapter ? 1 : null;
  const peek = (o = 0) => tokens[pos + o];
  const isNum = (t) => t !== undefined && /^\d+$/.test(t);
  while (pos < tokens.length) {
    const token = tokens[pos];
    if (token === '(') depth += 1;
    if (token === ')') depth -= 1;
    if (!isNum(token)) {
      pos += 1;
      continue;
    }
    const number = Number(token);
    pos += 1;
    let verse;
    if (peek() === ':') {
      if (peek(1) === '(') {
        chapter = number;
        pos += 1;
        continue;
      }
      chapter = number;
      verse = Number(peek(1));
      pos += 2;
    } else if (chapter === null) {
      chapter = number;
      verse = null;
    } else {
      verse = number;
    }
    const start = [chapter, verse];
    let end = start;
    if (peek() === '-' && isNum(peek(1))) {
      const second = Number(peek(1));
      pos += 2;
      if (peek() === ':') {
        end = [second, Number(peek(1))];
        chapter = second;
        pos += 2;
      } else if (verse === null) {
        end = [second, null];
        chapter = second;
      } else {
        end = [chapter, second];
      }
    }
    out.push({ start, end, optional: depth > 0 });
  }
  return out;
}

const later = (a, b) =>
  a[0] > b[0] || (a[0] === b[0] && a[1] >= b[1]) ? a : b;

function merge(ranges) {
  const merged = [];
  for (const r of ranges) {
    const last = merged[merged.length - 1];
    if (
      last &&
      last.end[1] !== null &&
      r.start[1] !== null &&
      r.start[0] === last.end[0] &&
      r.start[1] <= last.end[1] + 1
    ) {
      last.end = later(last.end, r.end);
    } else {
      merged.push({ start: r.start, end: r.end });
    }
  }
  return merged;
}

export function passage(citation, abbreviated = false) {
  const match = citation.trim().match(/^(\d\s)?([A-Za-z]+)\s*(.*)$/);
  const book = BOOKS[(match[1] || '') + match[2]];
  const one = ONE_CHAPTER.has(book);
  const all = pieces(match[3], one);
  const kept = all.filter((p) => !(abbreviated && p.optional));
  const ranges = merge(kept.length ? kept : all);
  let chapter = null;
  const parts = ranges.map(({ start, end }, i) => {
    let text;
    if (start[1] === null) {
      text = same2(start, end) ? `${start[0]}` : `${start[0]}-${end[0]}`;
    } else if (one) {
      text = same2(start, end) ? `${start[1]}` : `${start[1]}-${end[1]}`;
    } else {
      text =
        start[0] === chapter && i > 0
          ? `${start[1]}`
          : `${start[0]}:${start[1]}`;
      if (!same2(start, end)) {
        text += end[0] === start[0] ? `-${end[1]}` : `-${end[0]}:${end[1]}`;
      }
    }
    chapter = end[0];
    return text;
  });
  return `${book} ${parts.join(', ')}`;
}

function same2(a, b) {
  return a[0] === b[0] && a[1] === b[1];
}

export function psalmList(citations) {
  const required = citations.filter((c) => !c.trim().startsWith('['));
  return (required.length ? required : citations).map((c) => {
    const text = c
      .trim()
      .replace(/[[\]]/g, '')
      .replace(/\u2013/g, '-');
    if (!text.includes(':')) return { number: Number(text) };
    const [number, verses] = text.split(':');
    const nums = verses.match(/\d+/g).map(Number);
    return {
      number: Number(number),
      from: Math.min(...nums),
      to: Math.max(...nums),
    };
  });
}

// The app -----------------------------------------------------------------

export function serverHasLectionary(available) {
  return (available || []).some(
    (s) =>
      s.name === 'daily_office_lectionary' && !s.uuid?.startsWith('test-site-')
  );
}

export function withLectionarySettings(available) {
  if (!Array.isArray(available) || serverHasLectionary(available)) {
    return available;
  }
  const settings = available.map((s) => ({ ...s }));
  const psalter = settings.find((s) => s.name === 'psalter');
  if (!psalter) return available;
  psalter.description =
    'During Morning and Evening Prayer, pray through all the Psalms either every <strong>60 days</strong> (fewer psalms per day) or once every <strong>30 days</strong> (more psalms per day), or pray the psalms appointed for each day in the <strong>Daily Office Lectionary of the 1979 Book of Common Prayer</strong>.';
  psalter.options = [
    ...psalter.options.map((option) =>
      ['60', '30'].includes(option.value)
        ? {
            ...option,
            description: `Pray through the psalms once every ${option.value} days, as appointed in the 2019 Book of Common Prayer`,
          }
        : option
    ),
    {
      uuid: 'test-site-psalter-1979',
      name: '1979 Lectionary',
      description:
        'Pray the psalms appointed for the day in the Daily Office Lectionary of the 1979 Book of Common Prayer',
      value: '1979',
      order: psalter.options.length,
      abbreviation: 'C',
    },
  ];
  settings.push({
    ...psalter,
    uuid: 'test-site-daily-office-lectionary',
    name: 'daily_office_lectionary',
    title: 'Daily Office Lectionary',
    description: 'The readings for Morning and Evening Prayer.',
    // Directly below the Psalter Cycle.
    order: (psalter.order ?? 0) + 0.5,
    setting_string_order:
      Math.max(...settings.map((s) => s.setting_string_order || 0)) + 1,
    ui_category: 'Readings',
    ui_priority: 15,
    ui_keywords: ['lectionary', '1979', 'episcopal', 'two year', 'church year'],
    ui_help_short: null,
    options: [
      {
        uuid: 'test-site-lectionary-2019',
        name: 'The Daily Office Lectionary of the 2019 Book of Common Prayer',
        description: 'Covers the vast majority of the Bible in two years',
        value: '2019',
        order: 0,
        abbreviation: 'A',
      },
      {
        uuid: 'test-site-lectionary-1979',
        name: 'The two-year Daily Office Lectionary of the 1979 Book of Common Prayer',
        description:
          'Follows the weeks of the church year, with Midday readings that complete the Bible',
        value: '1979',
        order: 1,
        abbreviation: 'B',
      },
    ],
  });
  return settings;
}

const line = (content, line_type, extra = {}) => ({
  content,
  line_type,
  indented: false,
  preface: null,
  ...extra,
});

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function bibleText(passageText, kjv) {
  const query = passageText
    .replace(/^(Obadiah|Philemon|II John|III John|Jude) (\d)/, '$1 1:$2')
    .replace(/^Song of Songs /, 'Song of Solomon ')
    .replace(/^III /, '3 ')
    .replace(/^II /, '2 ')
    .replace(/^I /, '1 ');
  const url = `https://bible-api.com/${encodeURIComponent(query)}${
    kjv ? '?translation=kjv' : ''
  }`;
  const response = await window.fetch(url);
  if (!response.ok) throw new Error(`bible-api.com ${response.status}`);
  const json = await response.json();
  let html = '<p>';
  let chapter = null;
  for (const v of json.verses) {
    const number =
      v.chapter !== chapter && chapter !== null
        ? `${v.chapter}:${v.verse}`
        : `${v.verse}`;
    chapter = v.chapter;
    html += `<sup class="verse-number">${number}</sup>${escapeHtml(
      v.text.trim()
    )} `;
  }
  return `${html.trim()}</p>`;
}

// How the server announces each book (office/utils.py books).
const ANNOUNCED = {
  Acts: ['the Acts of the Apostles', false],
  'Additions to Esther': ['the Book of Esther', false],
  'Bel and the Dragon': ['Bel and the Dragon', false],
  'I Chronicles': ['the First Book of Chronicles', false],
  'I Esdras': ['the First Book of Esdras', false],
  'II Maccabees': ['the Second Book of the Maccabees', false],
  'Letter of Jeremiah': ['the Letter of Jeremiah', true],
  'Prayer of Azariah': ['Prayer of Azariah', true],
  'Prayer of Manasseh': ['Prayer of Manasseh', true],
  'Song of Songs': ['the Song of Songs', false],
  Tobit: ['the Book of Tobit', false],
  Amos: ['the Prophet Amos', false],
  Baruch: ['the Book of Baruch the Prophet', false],
  Colossians: ['the Epistle of St. Paul to the Colossians', false],
  Daniel: ['the Prophet Daniel', false],
  Deuteronomy: ['the Book of Deuteronomy', false],
  Ecclesiastes: ['the Book of Ecclesiastes', false],
  Ephesians: ['the Epistle of St. Paul to the Ephesians', false],
  Esther: ['the Book of Esther', false],
  Exodus: ['the Book of Exodus', false],
  Ezekiel: ['the Prophet Ezekiel', false],
  Ezra: ['the Book of Ezra', false],
  Galatians: ['the Epistle of St. Paul to the Galatians', false],
  Genesis: ['the Book of Genesis', false],
  Habakkuk: ['the Prophet Habakkuk', false],
  Haggai: ['the Prophet Haggai', false],
  Hebrews: ['the Epistle to the Hebrews', false],
  Hosea: ['the Prophet Hosea', false],
  'I Corinthians': ["St. Paul's First Epistle to the Corinthians", false],
  'I John': ['the First Epistle of St. John', false],
  'I Kings': ['the First Book of Kings', false],
  'I Maccabees': ['the First Book of the Maccabees', false],
  'I Peter': ['the First Epistle of St. Peter', false],
  'I Samuel': ['the First Book of Samuel', false],
  'I Thessalonians': ["St. Paul's First Epistle to the Thessalonians", false],
  'I Timothy': ["St. Paul's First Epistle to St. Timothy", false],
  'II Chronicles': ['the Second Book of Chronicles', false],
  'II Corinthians': ["St. Paul's Second Epistle to the Corinthians", false],
  'II Esdras': ['the Second Book of Esdras', false],
  'II John': ['the Second Epistle of St. John', true],
  'II Kings': ['the Second Book of Kings', false],
  'II Peter': ['the Second Epistle of St. Peter', false],
  'II Samuel': ['the Second Book of Samuel', false],
  'II Thessalonians': ["St. Paul's Second Epistle to the Thessalonians", false],
  'II Timothy': ["St. Paul's Second Epistle to St. Timothy", false],
  'III John': ['the Third Epistle of St. John', true],
  Isaiah: ['the Prophet Isaiah', false],
  James: ['the Epistle of St. James', false],
  Jeremiah: ['the Book of Jeremiah', false],
  Job: ['the Book of Job', false],
  Joel: ['the Prophet Joel', false],
  John: ['the Gospel of our Lord Jesus Christ according to St. John', false],
  Jonah: ['the Prophet Jonah', false],
  Joshua: ['the Book of Joshua', false],
  Jude: ['the Epistle of St. Jude', true],
  Judges: ['the Book of Judges', false],
  Judith: ['the Book of Judith', false],
  Lamentations: ['the Lamentations of Jeremiah', false],
  Leviticus: ['the Book of Leviticus', false],
  Luke: ['the Gospel of our Lord Jesus Christ according to St. Luke', false],
  Malachi: ['the Prophet Malachi', false],
  Mark: ['the Gospel of our Lord Jesus Christ according to St. Mark', false],
  Matthew: [
    'the Gospel of our Lord Jesus Christ according to St. Matthew',
    false,
  ],
  Micah: ['the Prophet Micah', false],
  Nahum: ['the Prophet Nahum', false],
  Nehemiah: ['the Book of Nehemiah', false],
  Numbers: ['the Book of Numbers', false],
  Obadiah: ['the Prophet Obadiah', true],
  Philemon: ["St. Paul's Epistle to Philemon", true],
  Philippians: ['the Epistle of St. Paul to the Philippians', false],
  Proverbs: ['Proverbs', false],
  Revelation: ['the Revelation of Our Lord Jesus Christ to St. John', false],
  Romans: ["St. Paul's Epistle to the Romans", false],
  Ruth: ['the Book of Ruth', false],
  Sirach: ['Ecclesiasticus, the Wisdom of Jesus Son of Sirach', false],
  Titus: ["St. Paul's Epistle to St. Titus", false],
  Wisdom: ['the Wisdom of Solomon', false],
  Zechariah: ['the Prophet Zechariah', false],
  Zephaniah: ['the Prophet Zephaniah', false],
};

const ONES = [
  '',
  'first',
  'second',
  'third',
  'fourth',
  'fifth',
  'sixth',
  'seventh',
  'eighth',
  'ninth',
  'tenth',
  'eleventh',
  'twelfth',
  'thirteenth',
  'fourteenth',
  'fifteenth',
  'sixteenth',
  'seventeenth',
  'eighteenth',
  'nineteenth',
];
const CARDINAL = [
  '',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
];
const TENS = [
  '',
  '',
  'twenty',
  'thirty',
  'forty',
  'fifty',
  'sixty',
  'seventy',
  'eighty',
  'ninety',
];
const TENTHS = [
  '',
  '',
  'twentieth',
  'thirtieth',
  'fortieth',
  'fiftieth',
  'sixtieth',
  'seventieth',
  'eightieth',
  'ninetieth',
];

// num2words(n, ordinal=True), as the server says chapter and verse numbers.
function ordinal(n) {
  if (n >= 100) {
    const rest = n % 100;
    const hundreds = `${CARDINAL[Math.floor(n / 100)]} hundred`;
    return rest ? `${hundreds} and ${ordinal(rest)}` : `${hundreds}th`;
  }
  if (n < 20) return ONES[n];
  const tens = Math.floor(n / 10);
  const one = n % 10;
  return one ? `${TENS[tens]}-${ONES[one]}` : TENTHS[tens];
}

// passage_to_citation (office/utils.py) for an English office.
export function announcement(passageText) {
  const [, book, chapter, verse] = passageText.match(
    /^((?:I{1,3} )?[A-Za-z ]+?)\s+(\d+)(?::(\d+))?/
  );
  if (book === 'Susanna') {
    return 'The Book of Daniel, beginning with thirteenth chapter, the first verse, the Story of Susanna';
  }
  const [name, oneChapter] = ANNOUNCED[book] || [book, false];
  if (oneChapter) {
    return `A reading from ${name}, beginning with the ${ordinal(Number(chapter))} verse`;
  }
  return `A reading from ${name}, beginning with the ${ordinal(Number(chapter))} chapter, the ${ordinal(Number(verse || 1))} verse`;
}

async function passageLines(text, settings) {
  const book = text.replace(/\s+\d.*$/, '');
  const apocrypha = APOCRYPHA.has(book);
  const kjv = settings.bible_translation === 'kjv';
  if (apocrypha) {
    // bible-api.com has no Apocrypha: the server shows its text.
    return [
      line(text, 'subheading'),
      line(announcement(text), 'reader'),
      line('The text of this reading is not yet available here.', 'rubric'),
    ];
  }
  let body;
  try {
    body = line(await bibleText(text, kjv), 'html');
  } catch {
    body = line('The text of this reading could not be loaded.', 'rubric');
  }
  return [
    line(text, 'subheading'),
    line(announcement(text), 'reader'),
    line('', 'spacer'),
    body,
    line('', 'spacer'),
    line(
      apocrypha ? 'Here ends the Reading.' : 'The Word of the Lord.',
      'reader'
    ),
    ...(apocrypha ? [] : [line('Thanks be to God.', 'congregation')]),
  ];
}

async function readingLines(citation, settings) {
  return passageLines(
    passage(citation, settings.reading_length === 'abbreviated'),
    settings
  );
}

const MIDDAY = new Map(
  [
    [1, 'year_one'],
    [2, 'year_two'],
  ].flatMap(([number, key]) =>
    middayData[key].map((entry) => [
      `${number}|${entry.week}|${entry.day}`,
      entry.passages,
    ])
  )
);

/*
  The supplementary Midday passages for the day (office/lectionary_1979.py
  midday), or none: Sundays and the weeks some years skip have none.
*/
export function middayPassages(date) {
  const [key] = temporalKeys(date);
  return MIDDAY.get(`${yearNumber(date)}|${key[0]}|${key[1]}`) || [];
}

async function withMidday1979(modules, date, settings) {
  if (settings.daily_office_lectionary !== '1979') return null;
  const passages = middayPassages(isoDate(date));
  const module = modules.find((m) => m.name === 'Scripture');
  if (!passages.length || !module) return null;
  const lines = [line('The Reading', 'heading')];
  for (const text of passages)
    lines.push(...(await passageLines(text, settings)));
  lines.push(line('A meditation, silent or spoken, may follow.', 'rubric'));
  return modules.map((m) => (m === module ? { ...m, lines } : m));
}

const psalmCache = new Map();
async function psalm(number, apiUrl) {
  if (!psalmCache.has(number)) {
    psalmCache.set(
      number,
      window.fetch(`${apiUrl}api/v1/psalms/${number}/`).then((r) => r.json())
    );
  }
  return psalmCache.get(number);
}

async function psalmLines(citations, settings, apiUrl) {
  const traditional = settings.psalm_translation === 'traditional';
  const lines = [];
  for (const { number, from, to } of citations) {
    const data = await psalm(number, apiUrl);
    const verses = data.verses.filter(
      (v) => !from || (v.number >= from && v.number <= to)
    );
    lines.push(
      line(`Psalm ${number}${from ? `:${from}-${to}` : ''}`, 'heading'),
      line(data.latin_title, 'subheading')
    );
    for (const v of verses) {
      if (v.section_heading) {
        lines.push(
          line(v.section_heading, 'subheading', { psalm_section: true })
        );
      }
      const first = traditional ? v.first_half_tle : v.first_half;
      const second = traditional ? v.second_half_tle : v.second_half;
      lines.push(
        line(`${first} *`, 'leader', {
          indented: 'hangingIndent',
          preface: v.number,
        }),
        line(second, 'leader', { indented: 'indent' })
      );
    }
  }
  return lines;
}

function isoDate(date) {
  return day(date.getFullYear(), date.getMonth() + 1, date.getDate());
}

/*
  The modules with the 1979 psalms and lessons, or null when nothing changes.
*/
export async function withLectionary1979(
  modules,
  { office, date, settings, apiUrl, available, calendarDay }
) {
  if (serverHasLectionary(available)) return null;
  if (office === 'midday_prayer' && Array.isArray(modules)) {
    return withMidday1979(modules, date, settings);
  }
  const which = { morning_prayer: 'mp', evening_prayer: 'ep' }[office];
  if (!which || !Array.isArray(modules)) return null;
  const readings = settings.daily_office_lectionary === '1979';
  const psalms = settings.psalter === '1979';
  if (!readings && !psalms) return null;
  const once = settings.reading_cycle === '2';
  const appointedDay = appointed(
    isoDate(date),
    which,
    once,
    feastsFromCalendar(calendarDay)
  );
  const replaced = modules.map((m) => ({ ...m }));
  if (readings) {
    // Sundays and holy days keep the Mass readings when those are chosen
    // (the server sends a Third Lesson only then).
    const massDay =
      settings.lectionary === 'mass-readings' &&
      replaced.some((m) => m.name === 'Third Reading' && m.lines?.length);
    for (const [index, name] of [
      [0, 'First Reading'],
      [1, 'Second Reading'],
    ]) {
      const module = replaced.find((m) => m.name === name);
      if (!module || massDay) continue;
      const citation = appointedDay.lessons[index];
      if (!citation) continue;
      module.lines = [
        module.lines[0],
        ...(await readingLines(citation, settings)),
      ];
    }
    // With the Two Year cycle the Office said once has all three readings.
    const third = appointedDay.lessons[2];
    if (third && !massDay) {
      const lines = [
        line('The Third Lesson', 'heading'),
        ...(await readingLines(third, settings)),
      ];
      const existing = replaced.find((m) => m.name === 'Third Reading');
      if (existing) {
        existing.lines = lines;
      } else {
        const after = replaced.findIndex((m) => m.name === 'Second Canticle');
        replaced.splice(after + 1, 0, { name: 'Third Reading', lines });
      }
    }
  }
  if (psalms) {
    const module = replaced.find((m) => m.name === 'Psalms');
    if (module) {
      let citations = appointedDay.psalms;
      if (which === 'mp' && citations[0] === '95')
        citations = citations.slice(1);
      const list = psalmList(citations);
      const gloria = module.lines.findIndex((l) =>
        /^Glory be to the Father/.test(l.content || '')
      );
      const tail = gloria > 0 ? module.lines.slice(gloria - 1) : [];
      module.lines = [
        line(
          list.length > 1 ? 'The Psalms Appointed' : 'The Psalm Appointed',
          'heading'
        ),
        line('1979 Daily Office Lectionary', 'subheading'),
        ...(await psalmLines(list, settings, apiUrl)),
        ...tail,
      ];
    }
  }
  return replaced;
}
