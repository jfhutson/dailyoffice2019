/*
  E-books
  =======
  Makes an EPUB of a season of the church year (Advent, Christmastide,
  Epiphanytide, Lent and Holy Week, Eastertide, the Season after Pentecost),
  with the reader's own settings, for an e-reader such as a Kindle (Send to
  Kindle takes EPUB). The app downloads each office from the API as the office
  page does, sets its lines as XHTML much as OfficeLines.vue draws them, and
  zips the book with fflate.

  The seasons come from the calendar API (a day's season.name), a month at a
  time, so their dates are the calendar's own. Holy Week goes with Lent.

  A day of the four daily offices comes to roughly 100–150 KB of text, so
  even the Season after Pentecost (up to about 28 weeks) of all four makes a
  book of several MB: well within Send to Kindle's limits (50 MB by email or
  the app, 200 MB on the web).

  Each office of each day is its own file, so no file is too large for an
  e-reader, and the contents list goes month, then day, then office. The
  Occasional Prayers come last, linked from every office.
*/
import {
  OPENING_MARKS,
  markDropCap,
  officeDropCapLines,
  officeWoodcutLines,
  withoutPaintedOpenings,
} from '@/helpers/dropCap';
import {
  initialSize,
  markPaintedTitles,
  paintedInitial,
} from '@/helpers/paintedInitials';
import { CROSS, lineWithCross, markCrossLines } from '@/helpers/signOfTheCross';
import {
  guessedDropCapLines,
  serverMarksNoDropCaps,
} from '@/helpers/dropCapFallback';
import DOMPurify from 'dompurify';
import { strToU8, zipSync } from 'fflate';
import { officeUrl } from '@/offline/urls';
import { saintPortraits } from '@/helpers/saintPortrait';
import { readingFaceCss } from '@/helpers/ebookFonts';
import { dueOn, intercessionsPlace } from '@/helpers/intercessions';

const XHTML = 'http://www.w3.org/1999/xhtml';
const XML_NS = 'http://www.w3.org/XML/1998/namespace';
const EPUB_NS = 'http://www.idpf.org/2007/ops';

export const OFFICE_CHOICES = [
  {
    key: 'office/morning_prayer',
    serviceType: 'office',
    office: 'morning_prayer',
    label: 'Morning Prayer',
    group: 'Daily Office',
  },
  {
    key: 'office/midday_prayer',
    serviceType: 'office',
    office: 'midday_prayer',
    label: 'Midday Prayer',
    group: 'Daily Office',
  },
  {
    key: 'office/evening_prayer',
    serviceType: 'office',
    office: 'evening_prayer',
    label: 'Evening Prayer',
    group: 'Daily Office',
  },
  {
    key: 'office/compline',
    serviceType: 'office',
    office: 'compline',
    label: 'Compline',
    group: 'Daily Office',
  },
  {
    key: 'family/morning_prayer',
    serviceType: 'family',
    office: 'morning_prayer',
    label: 'Family Prayer in the Morning',
    group: 'Family Prayer',
  },
  {
    key: 'family/midday_prayer',
    serviceType: 'family',
    office: 'midday_prayer',
    label: 'Family Prayer at Midday',
    group: 'Family Prayer',
  },
  {
    key: 'family/early_evening_prayer',
    serviceType: 'family',
    office: 'early_evening_prayer',
    label: 'Family Prayer in the Early Evening',
    group: 'Family Prayer',
  },
  {
    key: 'family/close_of_day_prayer',
    serviceType: 'family',
    office: 'close_of_day_prayer',
    label: 'Family Prayer at the Close of Day',
    group: 'Family Prayer',
  },
];

const EVENING_OFFICES = [
  'evening_prayer',
  'compline',
  'early_evening_prayer',
  'close_of_day_prayer',
];

// The Prayer Book's Occasional Prayers, at the back of the book.
const OCCASIONAL_PRAYERS = 'Occasional Prayers';
const OCCASIONAL_PRAYERS_FILE = 'occasional-prayers.xhtml';

const LANGUAGE_CODES = {
  english: 'en',
  spanish: 'es',
  'chinese-simplified': 'zh-Hans',
  'chinese-traditional': 'zh-Hant',
};

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/* ---------------------------------------------------------------- dates */

// The calendar's season names, as the e-book names them.
const SEASON_TITLES = {
  Advent: 'Advent',
  Christmastide: 'Christmastide',
  Epiphanytide: 'Epiphanytide',
  Lent: 'Lent and Holy Week',
  'Holy Week': 'Lent and Holy Week',
  Eastertide: 'Eastertide',
  'Season After Pentecost': 'the Season after Pentecost',
};

function seasonKey(name) {
  // Holy Week ends Lent: one book.
  return name === 'Holy Week' ? 'Lent' : name;
}

function parseIsoDate(value) {
  const [year, month, day] = String(value).split('-').map(Number);
  return new Date(year, month - 1, day);
}

/*
  Group calendar days (the calendar API's { date, season: { name } }) into
  seasons, in date order. Each season has its days, first and last dates, a
  title ("Advent 2026", "Christmastide 2026–27") and a key.
*/
export function seasonsFromDays(calendarDays) {
  const days = [...(calendarDays || [])]
    .filter((day) => day?.date && day.season?.name)
    .sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const seasons = [];
  for (const day of days) {
    const date = parseIsoDate(day.date);
    const key = seasonKey(day.season.name);
    let season = seasons[seasons.length - 1];
    const previous = season?.days[season.days.length - 1];
    const consecutive =
      previous && date.getTime() - previous.getTime() < 36 * 3600 * 1000;
    if (!season || season.key !== key || !consecutive) {
      season = { key, name: day.season.name, days: [] };
      seasons.push(season);
    }
    season.days.push(date);
  }
  return seasons.map((season) => {
    const first = season.days[0];
    const last = season.days[season.days.length - 1];
    const years =
      first.getFullYear() === last.getFullYear()
        ? `${first.getFullYear()}`
        : `${first.getFullYear()}–${String(last.getFullYear()).slice(2)}`;
    const name = SEASON_TITLES[season.key] || season.key;
    return {
      ...season,
      first,
      last,
      id: `${season.key}-${isoDate(first)}`,
      title: `${name.charAt(0).toUpperCase()}${name.slice(1)} ${years}`,
    };
  });
}

function addMonths({ year, month }, count) {
  const index = year * 12 + (month - 1) + count;
  return { year: Math.floor(index / 12), month: (index % 12) + 1 };
}

/*
  The season today is in, and the ones after it: `count` in all, each
  complete. Fetches calendar months (fetchMonth(year, month) → days) back to
  the start of the current season and on until enough seasons have ended.
*/
export async function loadSeasons({
  fetchMonth,
  today = new Date(),
  count = 4,
  maxBack = 8,
  maxAhead = 14,
}) {
  const todayIso = isoDate(today);
  const thisMonth = { year: today.getFullYear(), month: today.getMonth() + 1 };
  const days = [];
  let earliest = thisMonth;
  let latest = thisMonth;
  days.push(...(await fetchMonth(thisMonth.year, thisMonth.month)));

  const current = (seasons) =>
    seasons.findIndex((season) =>
      season.days.some((date) => isoDate(date) === todayIso)
    );

  // Back to the day before the current season began.
  for (let back = 0; back < maxBack; back += 1) {
    const seasons = seasonsFromDays(days);
    if (current(seasons) > 0) break;
    earliest = addMonths(earliest, -1);
    days.push(...(await fetchMonth(earliest.year, earliest.month)));
  }
  // On until `count` seasons from today's have ended (the next one began).
  for (let ahead = 0; ahead < maxAhead; ahead += 1) {
    const seasons = seasonsFromDays(days);
    const index = current(seasons);
    if (index >= 0 && seasons.length - 1 - index >= count) break;
    latest = addMonths(latest, 1);
    days.push(...(await fetchMonth(latest.year, latest.month)));
  }
  const seasons = seasonsFromDays(days);
  const index = current(seasons);
  if (index < 0) return [];
  // The last season listed may not have ended yet in what was fetched.
  return seasons.slice(index, Math.min(index + count, seasons.length - 1));
}

/** "November 29 – December 24, 2026" */
export function seasonDates(season) {
  const short = { month: 'long', day: 'numeric' };
  const first = season.first.toLocaleDateString('en-US', short);
  const last = season.last.toLocaleDateString('en-US', {
    ...short,
    year: 'numeric',
  });
  const firstYear =
    season.first.getFullYear() === season.last.getFullYear()
      ? ''
      : `, ${season.first.getFullYear()}`;
  return `${first}${firstYear} – ${last}`;
}

function longDate(date) {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function isoDate(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/* ------------------------------------------------------------- download */

/** The offices to download for these days and choices, in book order. */
export function planBook(days, choiceKeys) {
  const chosen = OFFICE_CHOICES.filter((c) => choiceKeys.includes(c.key));
  // The first office of each day opens it with the day's saints.
  return days.flatMap((date) =>
    chosen.map((choice, index) => ({
      ...choice,
      date,
      firstOfDay: index === 0,
    }))
  );
}

/*
  The observances at the head of a day, as the office title shows them: each
  with its pictures (saintPortrait.js) and its one-sentence life. A day
  whose observances have neither has none.
*/
export function dayCommemorations(item, data) {
  const card = data?.calendar_day || {};
  const evening = EVENING_OFFICES.includes(item.office);
  const list = (evening && card.evening_commemorations) || card.commemorations;
  return (Array.isArray(list) ? list : [])
    .map((commemoration) => ({
      commemoration,
      portraits: saintPortraits(commemoration),
      life: String(commemoration?.ai_one_sentence || '').trim(),
    }))
    .filter(({ portraits, life }) => portraits.length || life);
}

/*
  Fetch the pictures of the day's observances with `load(url)` (see
  ebookPictures.js): a map from each picture's URL to what the book embeds.
  Pictures that fail are left out.
*/
async function dayPictures(item, data, load) {
  const urls = dayCommemorations(item, data).flatMap(({ portraits }) =>
    portraits.map((portrait) => portrait.url)
  );
  const pictures = new Map();
  await Promise.all(
    urls.map(async (url) => {
      const picture = await load(url).catch(() => null);
      if (picture) pictures.set(url, picture);
    })
  );
  return pictures;
}

// The Latin title that a painted initial opens, on a line marked by
// markPaintedTitles: { picture, title, initial }, or null.
function paintedTitle(line) {
  const { picture, title } = line.section || {
    picture: line.picture,
    title: line.content,
  };
  const initial = paintedInitial(picture, title);
  return initial && { picture, title, initial };
}

/*
  Fetch the painted initials of an office's psalms and canticles with
  `load(name)`: a map from each one's name to what the book embeds. Those that
  fail are left out, and their texts open with a woodcut.
*/
async function officeInitials(modules, load) {
  const names = new Set(
    (modules || [])
      .flatMap((module) => markPaintedTitles(spokenLines(module)))
      .map((line) => paintedTitle(line)?.picture)
      .filter(Boolean)
  );
  const pictures = new Map();
  await Promise.all(
    [...names].map(async (name) => {
      const picture = await load(name).catch(() => null);
      if (picture) pictures.set(name, picture);
    })
  );
  return pictures;
}

// Speaker lines are for the audio only.
function spokenLines(module) {
  return (module.lines || []).filter(
    (line) => String(line.line_type || '').trim() !== 'speaker'
  );
}

function wait(ms, signal) {
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(resolve, ms);
    signal?.addEventListener('abort', () => {
      window.clearTimeout(timer);
      reject(new window.DOMException('Cancelled', 'AbortError'));
    });
  });
}

/*
  Download every office in the plan, a few at a time, retrying a failed one
  twice. If it still fails, there is no book, so no more are downloaded.
  `render(item, data)` turns each answer into what the book keeps, so a
  season's worth of API answers is never all in memory at once. An
  optional `transform(item, data)` may first change an answer (and return
  it, or a promise of it), as the office page does after it loads. With
  `pictures(url)` (see ebookPictures.js), the first office of each day also
  gets the day's saints' pictures, as `dayPictures`. With `initials(name)`,
  each office gets its psalms' and canticles' painted initials, as `initials`.
*/
export async function downloadOffices({
  plan,
  http,
  settings,
  extraCollects,
  alternates = [],
  render,
  transform = null,
  pictures = null,
  initials = null,
  onProgress = () => {},
  signal,
  concurrency = 4,
}) {
  const results = new Array(plan.length);
  let next = 0;
  let done = 0;
  let failed = false;

  async function fetchOne(item) {
    const url = officeUrl({
      serviceType: item.serviceType,
      office: item.office,
      date: item.date,
      settings,
      extraCollects,
      alternates,
    });
    for (let attempt = 0; ; attempt += 1) {
      try {
        const response = await http.get(url, { signal });
        return response.data;
      } catch (error) {
        if (signal?.aborted || failed || attempt >= 2) throw error;
        await wait(1000 * (attempt + 1), signal);
      }
    }
  }

  async function worker() {
    while (next < plan.length && !failed) {
      if (signal?.aborted) {
        throw new window.DOMException('Cancelled', 'AbortError');
      }
      const index = next;
      next += 1;
      const item = plan[index];
      let data;
      try {
        data = await fetchOne(item);
        if (transform) data = await transform(item, data);
        if (pictures && item.firstOfDay) {
          data = {
            ...data,
            dayPictures: await dayPictures(item, data, pictures),
          };
        }
        if (initials) {
          data = {
            ...data,
            initials: await officeInitials(data?.modules, initials),
          };
        }
      } catch (error) {
        if (signal?.aborted) throw error;
        failed = true;
        const failure = new Error(
          `Couldn't download ${item.label} for ${longDate(item.date)}.`
        );
        failure.cause = error;
        throw failure;
      }
      if (failed) return;
      results[index] = render(item, data);
      done += 1;
      onProgress(done, plan.length);
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(concurrency, plan.length) }, worker)
  );
  return results;
}

/* ---------------------------------------------------------------- XHTML */

function newDocument(title, lang, stylesheet = '../style.css') {
  const doc = document.implementation.createDocument(XHTML, 'html', null);
  const html = doc.documentElement;
  html.setAttributeNS('http://www.w3.org/2000/xmlns/', 'xmlns:epub', EPUB_NS);
  html.setAttribute('lang', lang);
  html.setAttributeNS(XML_NS, 'xml:lang', lang);
  const head = doc.createElementNS(XHTML, 'head');
  const meta = doc.createElementNS(XHTML, 'meta');
  meta.setAttribute('charset', 'utf-8');
  const titleEl = doc.createElementNS(XHTML, 'title');
  titleEl.textContent = title;
  const css = doc.createElementNS(XHTML, 'link');
  css.setAttribute('rel', 'stylesheet');
  css.setAttribute('type', 'text/css');
  css.setAttribute('href', stylesheet);
  head.append(meta, titleEl, css);
  const body = doc.createElementNS(XHTML, 'body');
  html.append(head, body);
  return { doc, body };
}

/*
  The psalter prints LORD as "Lᴏʀᴅ" with Unicode small-capital letters. Many
  e-reader fonts lack those phonetic characters, or set them at the wrong size
  and height, so the book prints them as capitals in a smaller size instead.
*/
const SMALL_CAPITALS = 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡʏᴢ';
const CAPITALS = 'ABCDEFGHIJKLMNOPQRSTUVWYZ';
const SMALL_CAPITAL_RUN = new RegExp(`[${SMALL_CAPITALS}]+`, 'g');

function smallCapitalsToCapitals(run) {
  return Array.from(run, (c) => CAPITALS[SMALL_CAPITALS.indexOf(c)]).join('');
}

function setSmallCapitals(doc, root) {
  const walker = doc.createTreeWalker(root, 4 /* NodeFilter.SHOW_TEXT */);
  const nodes = [];
  while (walker.nextNode()) {
    SMALL_CAPITAL_RUN.lastIndex = 0;
    if (SMALL_CAPITAL_RUN.test(walker.currentNode.data)) {
      nodes.push(walker.currentNode);
    }
  }
  for (const node of nodes) {
    const parts = node.data.split(new RegExp(`([${SMALL_CAPITALS}]+)`));
    const replacement = doc.createDocumentFragment();
    parts.forEach((part, i) => {
      if (!part) return;
      if (i % 2) {
        replacement.append(
          el(doc, 'span', {
            className: 'sc',
            text: smallCapitalsToCapitals(part),
          })
        );
      } else {
        replacement.append(doc.createTextNode(part));
      }
    });
    node.replaceWith(replacement);
  }
}

function serialize(doc) {
  const body = doc.getElementsByTagNameNS(XHTML, 'body')[0];
  if (body) setSmallCapitals(doc, body);
  return (
    '<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n' +
    new window.XMLSerializer().serializeToString(doc)
  );
}

function el(doc, name, { className, text } = {}) {
  const node = doc.createElementNS(XHTML, name);
  if (className) node.setAttribute('class', className);
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

// As OfficeLeader.vue: "trust; *" is set "trust;&nbsp;*".
function verseText(content) {
  return String(content || '')
    .replace(' *', '*')
    .replace('*', ' *');
}

// The asterisk is not said, so it has a class of its own, for red rubrics.
function verseNodes(doc, content) {
  const text = verseText(content);
  const at = text.indexOf('*');
  if (at === -1) return signedText(doc, text);
  return [
    ...signedText(doc, text.slice(0, at)),
    el(doc, 'span', { className: 'verse-asterisk', text: '*' }),
    ...signedText(doc, text.slice(at + 1)),
  ];
}

const INDENTS = {
  hangingIndent: 'hanging-indent',
  'hanging-indent': 'hanging-indent',
  hangingIdent: 'hanging-indent',
  indent: 'indent',
};

function lineClasses(line, base) {
  return [
    base,
    INDENTS[String(line.indented || '').trim()],
    line.extra_space_before ? 'space-before' : null,
  ]
    .filter(Boolean)
    .join(' ');
}

/*
  Reading and other HTML from the API, made safe and well-formed: no audio
  players, scripts, styles or data- attributes, and only elements an
  e-reader understands. A link keeps only its words: some NABRE readings link
  to notes and passages that aren't in the book, which makes it invalid.
*/
function appendHtml(
  doc,
  parent,
  html,
  { dropCaps = false, verseNumbers = true } = {}
) {
  const clean = DOMPurify.sanitize(
    String(dropCaps ? markDropCap(html) : html || ''),
    {
      FORBID_TAGS: ['a', 'iframe', 'script', 'style', 'audio', 'video', 'form'],
      FORBID_ATTR: ['style', 'id'],
      ALLOW_DATA_ATTR: false,
    }
  );
  if (!clean.trim()) return;
  const parsed = new window.DOMParser().parseFromString(
    `<!DOCTYPE html><html><body>${clean}</body></html>`,
    'text/html'
  );
  const wrapper = el(doc, 'div', { className: 'html' });
  for (const node of Array.from(parsed.body.childNodes)) {
    wrapper.append(doc.importNode(node, true));
  }
  // Empty spans that only marked audio positions.
  wrapper.querySelectorAll('span').forEach((span) => {
    if (!span.childNodes.length && !span.attributes.length) span.remove();
  });
  if (!verseNumbers) {
    wrapper
      .querySelectorAll(`${VERSE_MARKERS}, sup:not([class])`)
      .forEach((marker) => marker.remove());
  }
  wrapper.querySelectorAll('.drop-cap').forEach((p) => setInitial(doc, p));
  parent.append(wrapper);
}

// Verse and chapter numbers in reading markup (Bible Gateway, ESV, Oremus,
// and the bare <sup> of some KJV readings), left out when the reader has
// turned verse numbers off (Display).
const VERSE_MARKERS = '.versenum, .chapternum, .verse-num, .vnumVis';

/*
  Drop caps (the Display option): the e-book sets the initial as its own
  span, floated, since e-readers handle ::first-letter and initial-letter
  unevenly. A verse or chapter number before it is left out, as in the app.
  So is a quotation mark, as printed books often do: the initial floats to
  the margin, which would leave the mark after it ("G“od").
  A psalm's initial (drop-cap--woodcut) is a woodcut one.
*/
export function setInitial(doc, p) {
  p.querySelectorAll('.drop-cap-number, .drop-cap-quote').forEach((hidden) =>
    hidden.remove()
  );
  const walker = doc.createTreeWalker(p, 4 /* NodeFilter.SHOW_TEXT */);
  let cross = null;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (node.parentElement?.closest('.who, sup')) continue;
    // A sign of the cross before the first word stands before the initial
    // (floated beside it in a paragraph, as in the app's book.css).
    if (node.parentElement?.closest('.cross')) {
      cross = node.parentElement.closest('.cross');
      continue;
    }
    if (cross && !/\bversicle\b/.test(p.getAttribute('class') || '')) {
      cross.setAttribute('class', 'cross leading');
      node.data = node.data.replace(/^\s+/, '');
    }
    node.data = node.data.replace(OPENING_MARKS, '');
    const at = node.data.search(/[\p{L}\p{N}]/u);
    if (at === -1) continue;
    const rest = node.splitText(at);
    rest.splitText(1);
    const woodcut = /\bdrop-cap--woodcut\b/.test(p.getAttribute('class') || '');
    const initial = el(doc, 'span', {
      className: woodcut ? 'initial woodcut' : 'initial',
      text: rest.data,
    });
    rest.replaceWith(initial);
    // Before a woodcut, the cross and the initial float as one, the cross
    // raised to the block's middle: as two floats side by side, e-readers
    // set the block lower than the first line.
    if (woodcut && cross?.getAttribute('class') === 'cross leading') {
      const set = el(doc, 'span', { className: 'initial-set' });
      initial.replaceWith(set);
      set.append(cross, initial);
    }
    return true;
  }
  return false;
}

/*
  The day's name comes from the API as a little HTML ("Thursday after the
  Third Sunday in Advent <em>(O Adonai / O Lord of Might)</em>"). The page
  keeps its italics; the contents and the file titles take the words alone.
*/
const FEAST_TAGS = ['em', 'i', 'strong', 'b', 'sup', 'sub', 'small', 'br'];

function feastMarkup(html) {
  return DOMPurify.sanitize(String(html || ''), {
    ALLOWED_TAGS: FEAST_TAGS,
    ALLOWED_ATTR: [],
  });
}

export function feastText(html) {
  const parsed = new window.DOMParser().parseFromString(
    `<!DOCTYPE html><html><body>${feastMarkup(html)}</body></html>`,
    'text/html'
  );
  return parsed.body.textContent.replace(/\s+/g, ' ').trim();
}

function appendFeast(doc, parent, html) {
  const parsed = new window.DOMParser().parseFromString(
    `<!DOCTYPE html><html><body>${feastMarkup(html)}</body></html>`,
    'text/html'
  );
  const p = el(doc, 'p', { className: 'feast' });
  for (const node of Array.from(parsed.body.childNodes)) {
    p.append(doc.importNode(node, true));
  }
  parent.append(p);
}

/*
  Append an office's lines to `body`, as OfficeLines.vue draws them. Returns
  the painted initials used, for the book to embed.
*/
export function appendLines(
  doc,
  body,
  modules,
  {
    dropCaps = false,
    verseNumbers = true,
    signOfTheCross = false,
    // The reader's own intercessions due in this office (see
    // helpers/intercessions.js), set where the office page shows them.
    myIntercessions = [],
    // Link to the Occasional Prayers at the back of the book, above them.
    occasionalPrayers = false,
    // The painted initials fetched (officeInitials), with drop caps on.
    initials = new Map(),
  } = {}
) {
  const place =
    occasionalPrayers || myIntercessions.length
      ? intercessionsPlace(modules)
      : { module: -1, line: -1 };
  const appendIntercessions = () => {
    if (occasionalPrayers) appendOccasionalPrayersLink(doc, body);
    if (myIntercessions.length) {
      appendMyIntercessions(doc, body, myIntercessions);
    }
  };
  const shown = (modules || []).map((module) => {
    const spoken = markCrossLines(spokenLines(module), module.name);
    const lines = dropCaps ? withPaintedTitles(spoken, initials) : spoken;
    return {
      name: module.name,
      lines,
      openings: dropCaps
        ? withoutPaintedOpenings(openingLines(lines, module, modules), lines)
        : null,
    };
  });
  // The openings that take a woodcut initial, as in the app.
  const woodcuts = dropCaps ? officeWoodcutLines(shown) : [];
  const used = new Set();
  // Where the lines go: the page, or the block beside a painted initial.
  let into = body;
  shown.forEach(({ lines, openings: opening }, at) => {
    lines.forEach((line, index) => {
      const painted = line.beside === 'text' ? paintedTitle(line) : null;
      if (painted) {
        const picture = initials.get(painted.picture);
        used.add(picture);
        into = appendPainted(doc, body, painted, picture, line.line_type);
      } else if (line.beside !== 'text') {
        into = body;
      }
      const start = into.childNodes.length;
      const type = String(line.line_type || 'congregation').trim();
      // The Display option "Sign of the cross" (helpers/signOfTheCross.js).
      const content = signOfTheCross
        ? (lineWithCross(line) ?? line.content)
        : line.content;
      switch (type) {
        case 'speaker':
        case 'audio':
          break;
        case 'heading':
          if (!painted) into.append(el(doc, 'h2', { text: content }));
          break;
        case 'subheading':
          if (painted && !line.section) break;
          into.append(
            el(doc, 'h3', {
              className: line.psalm_section ? 'psalm-section' : undefined,
              text: content,
            })
          );
          break;
        case 'citation': {
          const p = el(doc, 'p', { className: 'citation' });
          if (line.source_url) {
            const link = el(doc, 'a', { text: content });
            link.setAttribute('href', line.source_url);
            p.append(link);
          } else {
            p.textContent = content;
          }
          into.append(p);
          break;
        }
        case 'rubric':
          into.append(el(doc, 'p', { className: 'rubric', text: content }));
          break;
        case 'spacer':
          into.append(el(doc, 'div', { className: 'spacer' }));
          break;
        case 'html':
          appendHtml(doc, into, content, { dropCaps, verseNumbers });
          break;
        case 'leader_dialogue':
        case 'congregation_dialogue': {
          const people = type === 'congregation_dialogue';
          const p = el(doc, 'p', {
            className: people ? 'versicle response' : 'versicle',
          });
          p.append(
            el(doc, 'span', {
              className: 'who',
              text: people ? 'People' : 'Officiant',
            }),
            ' '
          );
          const words = el(doc, people ? 'strong' : 'span');
          words.append(...signedText(doc, content));
          p.append(words);
          into.append(p);
          break;
        }
        default: {
          // leader, reader, congregation
          const people = type === 'congregation';
          const p = el(doc, 'p', {
            className: lineClasses(line, people ? 'congregation' : 'leader'),
          });
          if (line.preface && verseNumbers) {
            p.append(
              el(doc, 'sup', { className: 'versenum', text: line.preface }),
              ' '
            );
          }
          const words = verseNodes(doc, content);
          if (people) {
            const strong = el(doc, 'strong');
            strong.append(...words);
            p.append(strong);
          } else {
            p.append(...words);
          }
          into.append(p);
        }
      }
      if (opening?.has(index)) {
        markOpening(doc, into, start, woodcuts[at].has(index));
      }
      if (at === place.module && index === place.line) {
        appendIntercessions();
      }
    });
    if (at === place.module && place.line === -1) {
      appendIntercessions();
    }
  });
  keepWoodcutsWithText(doc, body);
  body.querySelectorAll('div.painted').forEach((block) => {
    keepPaintedWithText(doc, block);
    // What follows the text stands below the picture.
    block.nextElementSibling?.classList.add('after-painted');
  });
  return [...used];
}

// markPaintedTitles, for the initials that were fetched. Without its picture
// a text opens with a woodcut, so its lines are left as they are.
function withPaintedTitles(lines, initials) {
  let fetched = false;
  return markPaintedTitles(lines).map((line, index) => {
    const painted = paintedTitle(line);
    if (painted) fetched = initials.has(painted.picture);
    return fetched ? line : lines[index];
  });
}

// A square initial's height, in em: a title and about three lines of text.
const PAINTED_EM = 6.5;

/*
  The block for a psalm or canticle that a painted initial opens: the picture,
  floated, and the rest of the Latin title. The text is added to it.
*/
function appendPainted(doc, body, { title, initial }, picture, type) {
  const canticle = type === 'heading';
  const block = el(doc, 'div', {
    className: canticle ? 'painted painted-canticle' : 'painted',
  });
  const { letter, scene, folio, width, height } = initial;
  const em = initialSize(initial) * PAINTED_EM;
  const frame = el(doc, 'div', { className: 'painted-initial' });
  frame.setAttribute('style', `width: ${((em * width) / height).toFixed(2)}em`);
  const img = el(doc, 'img');
  img.setAttribute('src', `../${picture.href}`);
  img.setAttribute('alt', letter);
  img.setAttribute('title', `${scene}. Lewis Psalter, fol. ${folio}`);
  frame.append(img);
  const words = el(doc, canticle ? 'h2' : 'h3', { text: title.slice(1) });
  block.append(frame, words);
  block.setAttribute('data-lines', Math.ceil(em / LINE_EM));
  body.append(block);
  return block;
}

/*
  A painted initial is kept on one page with the text beside it, for the
  reason that a woodcut is: enough lines to reach the picture's foot, on the
  guess that a line there holds BESIDE_CHARS letters.
*/
const LINE_EM = 1.55;
const BESIDE_CHARS = 36;

function keepPaintedWithText(doc, block) {
  let room = Number(block.getAttribute('data-lines'));
  block.removeAttribute('data-lines');
  const keep = el(doc, 'div', { className: 'painted-keep' });
  while (block.firstChild && room > 0) {
    const node = block.firstChild;
    if (!node.classList.contains('painted-initial')) {
      room -= Math.ceil(node.textContent.trim().length / BESIDE_CHARS);
    }
    keep.append(node);
  }
  block.prepend(keep);
}

// The offices and the Occasional Prayers are in the same folder.
function appendOccasionalPrayersLink(doc, body) {
  const p = el(doc, 'p', { className: 'occasional-prayers-link' });
  const link = el(doc, 'a', { text: OCCASIONAL_PRAYERS });
  link.setAttribute('href', OCCASIONAL_PRAYERS_FILE);
  p.append(link);
  body.append(p);
}

// The reader's own intercessions, as MyIntercessions.vue shows them.
function appendMyIntercessions(doc, body, items) {
  const section = el(doc, 'section', { className: 'my-intercessions' });
  section.append(el(doc, 'h3', { text: 'My intercessions' }));
  const list = el(doc, 'ul');
  for (const item of items) {
    const li = el(doc, 'li');
    li.append(el(doc, 'span', { className: 'name', text: item.name }));
    if (item.note) {
      li.append(el(doc, 'span', { className: 'note', text: item.note }));
    }
    list.append(li);
  }
  section.append(list);
  body.append(section);
}

/*
  A woodcut initial floats three lines deep. Near the foot of a page an
  e-reader moves a float that does not fit to the next page and leaves the
  text where it was, so the initial lands below the words it opens. A short
  opening (a psalm verse) is kept on one page with the lines that follow it,
  enough to run beside the initial; a long one (a reading's paragraph) keeps
  its own first three lines together (orphans, in the style sheet).
*/
const WOODCUT_KEEP_CHARS = 160;

function keepWoodcutsWithText(doc, root) {
  root.querySelectorAll('p.drop-cap--woodcut').forEach((p) => {
    if (p.parentElement?.classList.contains('woodcut-keep')) return;
    let length = p.textContent.trim().length;
    const kept = [];
    for (
      let next = p.nextElementSibling;
      next && length < WOODCUT_KEEP_CHARS && kept.length < 3;
      next = next.nextElementSibling
    ) {
      if (next.nodeName.toLowerCase() !== 'p') break;
      if (/\bdrop-cap\b/.test(next.getAttribute('class') || '')) break;
      kept.push(next);
      length += next.textContent.trim().length;
    }
    if (!kept.length) return;
    const keep = el(doc, 'div', { className: 'woodcut-keep' });
    p.replaceWith(keep);
    keep.append(p, ...kept);
  });
}

// Text as nodes, with each ✠ in its own span, red, as SignedText.vue sets it.
function signedText(doc, text) {
  return String(text ?? '')
    .split(CROSS)
    .flatMap((part, index) => [
      ...(index ? [el(doc, 'span', { className: 'cross', text: CROSS })] : []),
      ...(part ? [doc.createTextNode(part)] : []),
    ]);
}

// The lines of a module that open a text, as in the app (helpers/dropCap.js).
function openingLines(lines, module, modules) {
  const opening = officeDropCapLines(lines, module, modules);
  // TEST SITE ONLY (helpers/dropCapFallback.js).
  if (!serverMarksNoDropCaps(modules)) return opening;
  return new Set([...opening, ...guessedDropCapLines(lines, module?.name)]);
}

function markOpening(doc, body, start, woodcut = false) {
  const p = Array.from(body.childNodes)
    .slice(start)
    .find((node) => node.nodeName?.toLowerCase() === 'p');
  if (!p) return;
  // A psalm's opening verse number gives way to the initial.
  p.querySelectorAll(':scope > sup').forEach((sup) => sup.remove());
  const classes = woodcut ? 'drop-cap drop-cap--woodcut' : 'drop-cap';
  p.setAttribute('class', `${p.getAttribute('class') || ''} ${classes}`.trim());
  setInitial(doc, p);
}

/** One office of one day, as an XHTML file of the book. */
export function officePage(
  item,
  data,
  lang = 'en',
  {
    dropCaps = false,
    verseNumbers = true,
    signOfTheCross = false,
    // The reader's list (helpers/intercessions.js), or none: each page shows
    // the items due on its day and chosen for its office.
    intercessions = null,
    // Whether the book ends with the Occasional Prayers, to link to them.
    occasionalPrayers = false,
  } = {}
) {
  const card = data?.calendar_day || {};
  const evening = EVENING_OFFICES.includes(item.office);
  const feastHtml =
    (evening && card.primary_evening_feast) || card.primary_feast || '';
  const feast = feastText(feastHtml);
  const title = `${item.label}, ${longDate(item.date)}`;
  const { doc, body } = newDocument(title, lang);
  const header = el(doc, 'header', { className: 'office-title' });
  const h1 = el(doc, 'h1', { text: item.label });
  h1.setAttribute('id', 'top');
  header.append(
    h1,
    el(doc, 'p', { className: 'date', text: longDate(item.date) })
  );
  if (feast) appendFeast(doc, header, feastHtml);
  // Where a feast was transferred from, or may be.
  const observances =
    (evening && card.evening_commemorations) || card.commemorations || [];
  const note = observances.find((c) => c.name === feastHtml)?.observance_note;
  if (note) header.append(el(doc, 'p', { className: 'note', text: note }));
  body.append(header);
  const images = item.firstOfDay
    ? appendDaySaints(doc, body, item, data, feast)
    : [];
  const initials = appendLines(doc, body, data?.modules, {
    dropCaps,
    initials: data?.initials,
    verseNumbers,
    signOfTheCross,
    myIntercessions: intercessions
      ? dueOn(intercessions, item.date, item.key)
      : [],
    occasionalPrayers,
  });
  return {
    id: `${isoDate(item.date)}-${item.serviceType}-${item.office}`.replace(
      /_/g,
      '-'
    ),
    href: `text/${isoDate(item.date)}-${item.serviceType}-${item.office}.xhtml`,
    title: item.label,
    date: item.date,
    feast,
    images: [...images, ...initials],
    xhtml: serialize(doc),
  };
}

/*
  The head of a day: each observance's pictures (those fetched), with their
  credits, its name (unless it is the day's feast, already named above) and
  its one-sentence life, as the office title shows them in the app. Returns
  the pictures used, for the book to embed.
*/
function appendDaySaints(doc, body, item, data, feast) {
  const saints = dayCommemorations(item, data);
  if (!saints.length) return [];
  const pictures = data?.dayPictures || new Map();
  const used = [];
  const section = el(doc, 'section', { className: 'day-saints' });
  for (const { commemoration, portraits, life } of saints) {
    const shown = portraits.filter((portrait) => pictures.has(portrait.url));
    const name = feastText(commemoration.name);
    if (!shown.length && !life) continue;
    const saint = el(doc, 'div', { className: 'saint' });
    if (shown.length) {
      const figures = el(doc, 'div', {
        className: shown.length > 1 ? 'saint-pictures group' : 'saint-pictures',
      });
      for (const portrait of shown) {
        const picture = pictures.get(portrait.url);
        if (!used.includes(picture)) used.push(picture);
        const figure = el(doc, 'figure');
        const img = el(doc, 'img');
        img.setAttribute('src', `../${picture.href}`);
        img.setAttribute('alt', portrait.alt || name);
        const caption = el(doc, 'figcaption');
        if (shown.length > 1 && portrait.subject) {
          caption.append(
            el(doc, 'span', { className: 'subject', text: portrait.subject })
          );
        }
        caption.append(portrait.credit);
        figure.append(img, caption);
        figures.append(figure);
      }
      saint.append(figures);
    }
    if (name && name.toLowerCase() !== feast.toLowerCase()) {
      saint.append(el(doc, 'p', { className: 'saint-name', text: name }));
      const note = commemoration.observance_note;
      if (note)
        saint.append(el(doc, 'p', { className: 'saint-note', text: note }));
    }
    if (life)
      saint.append(el(doc, 'p', { className: 'saint-life', text: life }));
    section.append(saint);
  }
  if (section.childNodes.length) body.append(section);
  return used;
}

/*
  The Occasional Prayers (`sections`, from helpers/occasionalPrayers.js), as
  the last page of the book: a list of the sections, then each with its
  prayers, numbered as in the Prayer Book.
*/
export function occasionalPrayersPage(
  sections,
  lang = 'en',
  { traditional = false } = {}
) {
  const { doc, body } = newDocument(OCCASIONAL_PRAYERS, lang);
  const header = el(doc, 'header', { className: 'office-title' });
  header.append(el(doc, 'h1', { text: OCCASIONAL_PRAYERS }));
  const list = el(doc, 'ul', { className: 'prayer-sections' });
  body.append(header, list);
  const links = sections.map((section, index) => {
    const id = `section-${index + 1}`;
    const item = el(doc, 'li');
    const link = el(doc, 'a', { text: section.name });
    link.setAttribute('href', `#${id}`);
    item.append(link);
    list.append(item);

    const part = el(doc, 'section');
    part.setAttribute('id', id);
    part.append(el(doc, 'h2', { text: section.name }));
    for (const prayer of section.collects) {
      part.append(el(doc, 'h3', { text: `${prayer.number}. ${prayer.title}` }));
      appendHtml(
        doc,
        part,
        (traditional && prayer.traditional_text) || prayer.text
      );
      if (prayer.attribution) {
        part.append(
          el(doc, 'p', { className: 'attribution', text: prayer.attribution })
        );
      }
    }
    body.append(part);
    return {
      title: section.name,
      href: `text/${OCCASIONAL_PRAYERS_FILE}#${id}`,
    };
  });
  return {
    id: 'occasional-prayers',
    href: `text/${OCCASIONAL_PRAYERS_FILE}`,
    title: OCCASIONAL_PRAYERS,
    sections: links,
    xhtml: serialize(doc),
  };
}

/* ---------------------------------------------------------------- EPUB */

/*
  Junicode's Lombardic capitals and its cross (SIL Open Font License), embedded
  only when the book has drop caps or the sign of the cross. A TrueType file,
  since Kindle (Send to Kindle) drops WOFF fonts, and its own fonts lack ✠.
*/
const INITIALS_FONT_FACE = `/* Lombardic capitals and cross from Junicode by Peter S. Baker, SIL Open Font License 1.1 (https://openfontlicense.org). */
@font-face { font-family: 'Junicode Lombardic'; src: url(fonts/JunicodeLombardic.ttf) format('truetype'); }
span.initial, span.cross { font-family: 'Junicode Lombardic', serif; }
`;

// The woodcut initials that open the psalms (public domain), embedded only
// when the book has drop caps. Each is a block from the baseline to the cap
// height: three lines tall, beside a psalm's first verse, where the Lombardic
// initials are two, as in the app.
const WOODCUT_FONT_FACE = `/* Woodcut initials traced from Henry Shaw, Alphabets, Numerals & Devices of the Middle Ages (1843). Public domain. */
@font-face { font-family: 'Shaw Woodcut'; src: url(fonts/ShawWoodcut.ttf) format('truetype'); }
span.initial.woodcut { font-family: 'Shaw Woodcut', 'Junicode Lombardic', serif; font-size: 5.9em; line-height: 0.6; margin: 0.175em 0.15em 0 0; }
/* A cross and woodcut that float as one (setInitial): the set takes the
   woodcut's margins (in its own em), and the cross stands on the block's
   middle line, raised by position, not vertical-align (Kindle). */
span.initial-set { float: left; line-height: 0; margin: 1.03em 0.885em 0 0; }
span.initial-set span.initial.woodcut { float: none; margin: 0; }
p.drop-cap span.initial-set span.cross.leading { float: none; margin: 0 0.25em 0 0; line-height: 0; position: relative; top: -1.7em; }
/* The woodcut stays on the page with the words beside it (keepWoodcutsWithText). */
div.woodcut-keep { page-break-inside: avoid; break-inside: avoid; }
p.drop-cap--woodcut { orphans: 3; }
`;

const STYLE = `
@charset "utf-8";
body { font-family: serif; line-height: 1.55; margin: 0 0.5em; }
h1, h2, h3 { font-weight: normal; text-align: center; page-break-after: avoid; }
h1 { font-size: 1.5em; margin: 1em 0 0.2em; font-variant: small-caps; letter-spacing: 0.08em; }
h2 { font-size: 1.05em; margin: 1.6em 0 0.4em; font-variant: small-caps; letter-spacing: 0.1em; }
h3 { font-size: 1em; margin: 0.6em 0 0.4em; font-style: italic; }
h3.psalm-section { font-style: normal; font-variant: small-caps; }
.office-title { margin-bottom: 1.2em; }
.office-title .date, .office-title .feast { text-align: center; margin: 0; }
.office-title .feast { font-style: italic; }
.office-title .feast em, .office-title .feast i { font-style: normal; }
.office-title .note { font-size: 0.85em; font-style: italic; text-align: center; margin: 0.2em 1em 0; }
p { margin: 0; text-indent: 0; }
.html p { margin: 0 0 0.8em; }
.html p + p { margin-top: 0.15em; }
p.rubric { font-style: italic; font-size: 0.85em; margin: 0.6em 0; }
p.citation { text-align: right; font-variant: small-caps; margin: 0.3em 0 0.6em; }
p.hanging-indent { margin-left: 1.2em; text-indent: -1.2em; }
p.indent { margin-left: 1.2em; }
p.space-before { margin-top: 0.7em; }
p.versicle { margin-left: 5em; text-indent: -5em; }
p.versicle .who { display: inline-block; width: 5em; text-indent: 0; font-style: italic; font-size: 0.85em; }
/* Raised by position, not vertical-align, which spreads the line on Kindle. */
sup, .versenum, .verse-num { font-size: 0.6em; vertical-align: baseline; position: relative; top: -0.6em; line-height: 0; }
.spacer { height: 0.8em; }
.small-caps, .divine-name { font-variant: small-caps; }
span.sc { font-size: 0.78em; }
.html h3 { font-style: italic; }
.title-page { text-align: center; margin-top: 3em; }
.title-page h1 { font-size: 2em; }
.title-page p { margin: 0.6em 0; }
.title-page .note { font-size: 0.85em; font-style: italic; margin-top: 2em; }
nav ol { list-style-type: none; padding-left: 1em; }
p.drop-cap { text-indent: 0; margin-left: 0; }
/* A versicle that opens its set keeps its hanging indent, so a wrapped line
   stays under the words, not under the speaker. */
p.versicle.drop-cap { margin-left: 5em; text-indent: -5em; }
p.drop-cap::first-line { font-variant: small-caps; }
span.initial { float: left; font-size: 2.6em; line-height: 0.82; margin: 0.06em 0.1em 0 0; color: #a3201d; font-weight: normal; font-style: normal; }
/* The initial that opens the preces is raised: it stands on the line and rises
   above it (line-height 0), so a one-line versicle keeps its response close. */
p.versicle span.initial { float: none; font-size: 2em; line-height: 0; margin: 0 0.04em 0 0; }
/* A versicle that opens the preces sets its words in small capitals, but
   not its speaker: on Kindle, ::first-line and the initials' font reach the
   "Officiant" label and garble it. */
p.versicle.drop-cap::first-line { font-variant: normal; }
p.versicle.drop-cap span, p.versicle.drop-cap strong { font-variant: small-caps; }
p.versicle span.who { font-family: serif; font-variant: normal; font-weight: normal; }
.drop-cap-number { display: none; }
span.cross { color: #a3201d; font-weight: normal; font-style: normal; font-variant: normal; }
/* A cross before an initial is centered on the initial's height. */
p.drop-cap span.cross.leading { float: left; margin: 0.3em 0.25em 0 0; }
/* A psalm or canticle beside its painted initial. The picture's right margin
   is a gap and the lines' hanging indent (1.2em), which a float would
   otherwise swallow: a verse's first line hangs back into the margin. */
.painted, .after-painted { clear: left; }
.painted { margin-top: 0.4em; }
.painted-canticle { margin-top: 1.6em; }
.painted-keep { page-break-inside: avoid; break-inside: avoid; }
.painted-initial { float: left; max-width: 45%; margin: 0.3em 1.8em 0 0; line-height: 0; }
.painted-initial img { width: 100%; height: auto; }
.painted h2, .painted h3 { text-align: left; margin: 0 0 0.2em 1.2em; text-indent: -1.2em; }
/* Beside the picture every line starts at the same place. */
.painted-keep p { margin-left: 1.2em; text-indent: -1.2em; }
.painted-keep p.indent { text-indent: 0; }
.painted-keep p.rubric { margin-left: 1.41em; text-indent: -1.41em; }
.day-saints { margin: 0 0 1.4em; padding-bottom: 0.8em; border-bottom: 1px solid #999; }
.day-saints .saint { margin: 0 0 1em; text-align: center; page-break-inside: avoid; }
.saint-pictures { text-align: center; }
.saint-pictures figure { display: inline-block; margin: 0 0.4em 0.4em; max-width: 95%; vertical-align: top; }
.saint-pictures.group figure { max-width: 45%; }
.saint-pictures img { max-width: 100%; max-height: 14em; }
.saint-pictures.group img { max-height: 10em; }
.saint-pictures figcaption { font-size: 0.65em; line-height: 1.3; color: #555; }
.saint-pictures figcaption .subject { display: block; font-variant: small-caps; }
p.saint-name { font-variant: small-caps; letter-spacing: 0.05em; margin: 0.2em 0 0; }
p.saint-note { font-size: 0.85em; margin: 0.2em 1em 0; }
p.saint-life { font-size: 0.9em; font-style: italic; margin: 0.2em 1em 0; }
.my-intercessions { margin: 0.8em 0 1em; padding: 0.5em 0.8em; border: 1px solid #999; page-break-inside: avoid; }
.my-intercessions h3 { margin: 0 0 0.3em; text-align: left; font-style: normal; font-variant: small-caps; letter-spacing: 0.04em; color: #a3201d; }
.my-intercessions ul { list-style-type: none; margin: 0; padding: 0; }
.my-intercessions li { margin: 0 0 0.3em; }
.my-intercessions .name { font-weight: bold; }
.my-intercessions .note { display: block; font-size: 0.92em; font-style: italic; }
p.occasional-prayers-link { margin: 0.6em 0; }
.prayer-sections { list-style-type: none; margin: 0 0 1.5em; padding: 0; }
.prayer-sections li { margin: 0 0 0.4em; }
p.attribution { text-align: right; font-variant: small-caps; margin: 0 0 0.6em; }
`;

/*
  Red rubrics (a Display option), set upright, with everything else that is
  not said: headings, psalm incipits, citations, verse numbers and the
  asterisk in a psalm verse, as in the app's book.css. The name of the office
  (h1) stays black.
*/
const RED_RUBRICS = `/* Red rubrics */
p.rubric, p.rubric em, p.versicle .who { font-style: normal; }
h2, h3, p.citation, p.rubric, p.versicle .who, .verse-asterisk,
sup, .versenum, .chapternum, .verse-num, .vnumVis { color: #a3201d; }
`;

/* The Display option "Initials", in black and white: the woodcuts and capitals
   in the color of the text. The app's engravings aren't in the book. */
const BLACK_INITIALS = `/* Black initials */
span.initial { color: inherit; }
`;

function escapeXml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function uuid() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

function titlePage({ title, subtitle, offices, note, lang }) {
  const { doc, body } = newDocument(title, lang, 'style.css');
  const section = el(doc, 'section', { className: 'title-page' });
  section.setAttributeNS(EPUB_NS, 'epub:type', 'titlepage');
  section.append(
    el(doc, 'h1', { text: title }),
    el(doc, 'p', { text: subtitle }),
    el(doc, 'p', { text: offices.join(' · ') }),
    el(doc, 'p', { className: 'note', text: note })
  );
  const contents = el(doc, 'p', { className: 'contents-link' });
  const link = el(doc, 'a', { text: 'Contents' });
  link.setAttribute('href', 'nav.xhtml');
  contents.append(link);
  section.append(contents);
  body.append(section);
  return serialize(doc);
}

// Pages grouped month → day → office, for the contents.
function groupPages(pages) {
  const months = [];
  for (const page of pages) {
    const monthName = `${MONTHS[page.date.getMonth()]} ${page.date.getFullYear()}`;
    let month = months[months.length - 1];
    if (!month || month.name !== monthName) {
      month = { name: monthName, days: [] };
      months.push(month);
    }
    const key = isoDate(page.date);
    let day = month.days[month.days.length - 1];
    if (!day || day.key !== key) {
      // The day's own name (the morning's feast), as in the calendar.
      const dayName = longDate(page.date);
      day = {
        key,
        name: page.feast ? `${dayName}: ${page.feast}` : dayName,
        pages: [],
      };
      month.days.push(day);
    }
    day.pages.push(page);
  }
  return months;
}

// `backMatter` is what follows the offices (occasionalPrayersPage).
function navDocument(title, pages, lang, backMatter) {
  const months = groupPages(pages);
  const items = months
    .map(
      (month) =>
        `<li><a href="${month.days[0].pages[0].href}">${escapeXml(month.name)}</a><ol>` +
        month.days
          .map(
            (day) =>
              `<li><a href="${day.pages[0].href}">${escapeXml(day.name)}</a><ol>` +
              day.pages
                .map(
                  (page) =>
                    `<li><a href="${page.href}">${escapeXml(page.title)}</a></li>`
                )
                .join('') +
              '</ol></li>'
          )
          .join('') +
        '</ol></li>'
    )
    .join('');
  const backItems = backMatter
    .map(
      (page) =>
        `<li><a href="${page.href}">${escapeXml(page.title)}</a><ol>` +
        page.sections
          .map(
            (section) =>
              `<li><a href="${section.href}">${escapeXml(section.title)}</a></li>`
          )
          .join('') +
        '</ol></li>'
    )
    .join('');
  return (
    '<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n' +
    `<html xmlns="${XHTML}" xmlns:epub="${EPUB_NS}" lang="${lang}" xml:lang="${lang}">` +
    `<head><meta charset="utf-8"/><title>${escapeXml(title)}</title>` +
    '<link rel="stylesheet" type="text/css" href="style.css"/></head><body>' +
    `<nav epub:type="toc" id="toc"><h1>Contents</h1><ol>${items}${backItems}</ol></nav>` +
    '</body></html>'
  );
}

function ncxDocument(id, title, pages, backMatter) {
  const months = groupPages(pages);
  // Each page has one play order, in reading order; a month and a day point
  // to their first page and share its number, as the NCX format requires.
  const targets = [
    ...pages,
    ...backMatter.flatMap((page) => [page, ...page.sections]),
  ];
  const orders = new Map(targets.map(({ href }, index) => [href, index + 1]));
  let count = 0;
  const point = (label, src, children = '') => {
    count += 1;
    return (
      `<navPoint id="np-${count}" playOrder="${orders.get(src)}">` +
      `<navLabel><text>${escapeXml(label)}</text></navLabel>` +
      `<content src="${src}"/>${children}</navPoint>`
    );
  };
  const navMap = months
    .map((month) =>
      point(
        month.name,
        month.days[0].pages[0].href,
        month.days
          .map((day) =>
            point(
              day.name,
              day.pages[0].href,
              day.pages.map((page) => point(page.title, page.href)).join('')
            )
          )
          .join('')
      )
    )
    .join('');
  const backPoints = backMatter
    .map((page) =>
      point(
        page.title,
        page.href,
        page.sections
          .map((section) => point(section.title, section.href))
          .join('')
      )
    )
    .join('');
  return (
    '<?xml version="1.0" encoding="utf-8"?>\n' +
    '<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">' +
    `<head><meta name="dtb:uid" content="urn:uuid:${id}"/>` +
    '<meta name="dtb:depth" content="3"/>' +
    '<meta name="dtb:totalPageCount" content="0"/>' +
    '<meta name="dtb:maxPageNumber" content="0"/></head>' +
    `<docTitle><text>${escapeXml(title)}</text></docTitle>` +
    `<navMap>${navMap}${backPoints}</navMap></ncx>`
  );
}

function opfDocument({
  id,
  title,
  lang,
  pages,
  modified,
  font = false,
  woodcut = false,
  cover = false,
  images = [],
  readingFonts = [],
}) {
  const manifest = [
    ...(cover
      ? [
          '<item id="cover-image" href="cover.jpg" media-type="image/jpeg" properties="cover-image"/>',
          '<item id="cover" href="cover.xhtml" media-type="application/xhtml+xml"/>',
        ]
      : []),
    ...readingFonts.map(
      (font, index) =>
        `<item id="font-reading-${index + 1}" href="${font.href}" media-type="${font.mediaType}"/>`
    ),
    ...(font
      ? [
          '<item id="font-initials" href="fonts/JunicodeLombardic.ttf" media-type="font/ttf"/>',
        ]
      : []),
    ...(woodcut
      ? [
          '<item id="font-woodcut" href="fonts/ShawWoodcut.ttf" media-type="font/ttf"/>',
        ]
      : []),
    ...images.map(
      (image, index) =>
        `<item id="image-${index + 1}" href="${image.href}" media-type="${image.mediaType}"/>`
    ),
    '<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>',
    '<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>',
    '<item id="style" href="style.css" media-type="text/css"/>',
    '<item id="title-page" href="title.xhtml" media-type="application/xhtml+xml"/>',
    ...pages.map(
      (page) =>
        `<item id="p-${page.id}" href="${page.href}" media-type="application/xhtml+xml"/>`
    ),
  ].join('');
  const spine = [
    ...(cover ? ['<itemref idref="cover"/>'] : []),
    '<itemref idref="title-page"/>',
    '<itemref idref="nav" linear="no"/>',
    ...pages.map((page) => `<itemref idref="p-${page.id}"/>`),
  ].join('');
  return (
    '<?xml version="1.0" encoding="utf-8"?>\n' +
    '<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="book-id">' +
    '<metadata xmlns:dc="http://purl.org/dc/elements/1.1/">' +
    `<dc:identifier id="book-id">urn:uuid:${id}</dc:identifier>` +
    `<dc:title>${escapeXml(title)}</dc:title>` +
    `<dc:language>${lang}</dc:language>` +
    '<dc:creator>The Daily Office (dailyoffice2019.com)</dc:creator>' +
    '<dc:publisher>dailyoffice2019.com</dc:publisher>' +
    '<dc:source>The Book of Common Prayer (2019)</dc:source>' +
    `<meta property="dcterms:modified">${modified}</meta>` +
    // For EPUB 2 readers and Kindle, which look for the cover here.
    (cover ? '<meta name="cover" content="cover-image"/>' : '') +
    '</metadata>' +
    `<manifest>${manifest}</manifest>` +
    `<spine toc="ncx">${spine}</spine>` +
    (cover
      ? '<guide><reference type="cover" title="Cover" href="cover.xhtml"/></guide>'
      : '') +
    '</package>'
  );
}

// The cover image alone on the first page, filling it.
function coverPage(title, lang) {
  return (
    '<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n' +
    `<html xmlns="${XHTML}" xmlns:epub="${EPUB_NS}" lang="${lang}" xml:lang="${lang}">` +
    `<head><meta charset="utf-8"/><title>${escapeXml(title)}</title>` +
    '<style>html, body { margin: 0; padding: 0; height: 100%; text-align: center; } img { height: 100%; max-width: 100%; object-fit: contain; }</style></head>' +
    '<body><section epub:type="cover">' +
    `<img src="cover.jpg" alt="${escapeXml(title)}"/>` +
    '</section></body></html>'
  );
}

const CONTAINER =
  '<?xml version="1.0" encoding="utf-8"?>\n' +
  '<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">' +
  '<rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles>' +
  '</container>';

/**
  Package the pages as an EPUB 3 book (with an NCX for older readers).
  Returns the file's bytes.
*/
export function buildEpub({
  title,
  subtitle,
  offices,
  note,
  pages,
  // Pages after the offices (occasionalPrayersPage), if any.
  backMatter = [],
  language = 'english',
  now = new Date(),
  // The Lombardic capitals and cross (a TrueType file's bytes) for drop caps
  // and the sign of the cross, if used.
  initialsFont = null,
  // The woodcut initials (a TrueType file's bytes) that open the psalms.
  woodcutFont = null,
  // The cover (a JPEG file's bytes; see ebookCover.js), if there is one.
  cover = null,
  // The reader's typeface (see loadReadingFace in ebookFonts.js), if any.
  readingFace = null,
  // All that is not said in red, when the reader has red rubrics.
  redRubrics = false,
  // Whether the initials are black, not red.
  blackInitials = false,
}) {
  const lang = LANGUAGE_CODES[language] || 'en';
  const id = uuid();
  const modified = now.toISOString().replace(/\.\d{3}Z$/, 'Z');
  // The day's pictures, each once, however many pages show it.
  const images = [
    ...new Map(
      pages
        .flatMap((page) => page.images || [])
        .map((image) => [image.href, image])
    ).values(),
  ];
  const files = {
    // First and uncompressed, as the EPUB specification requires.
    mimetype: [strToU8('application/epub+zip'), { level: 0 }],
    'META-INF/container.xml': strToU8(CONTAINER),
    'OEBPS/content.opf': strToU8(
      opfDocument({
        id,
        title,
        lang,
        pages: [...pages, ...backMatter],
        modified,
        font: !!initialsFont,
        woodcut: !!woodcutFont,
        cover: !!cover,
        images,
        readingFonts: readingFace?.fonts || [],
      })
    ),
    'OEBPS/nav.xhtml': strToU8(navDocument(title, pages, lang, backMatter)),
    'OEBPS/toc.ncx': strToU8(ncxDocument(id, title, pages, backMatter)),
    'OEBPS/style.css': strToU8(
      (initialsFont ? INITIALS_FONT_FACE : '') +
        STYLE +
        readingFaceCss(readingFace) +
        (redRubrics ? RED_RUBRICS : '') +
        (blackInitials ? BLACK_INITIALS : '') +
        (woodcutFont ? WOODCUT_FONT_FACE : '')
    ),
    'OEBPS/title.xhtml': strToU8(
      titlePage({ title, subtitle, offices, note, lang })
    ),
  };
  for (const page of [...pages, ...backMatter]) {
    files[`OEBPS/${page.href}`] = strToU8(page.xhtml);
  }
  for (const image of images) {
    // Already compressed.
    files[`OEBPS/${image.href}`] = [image.bytes, { level: 0 }];
  }
  if (initialsFont) {
    files['OEBPS/fonts/JunicodeLombardic.ttf'] = initialsFont;
  }
  if (woodcutFont) {
    files['OEBPS/fonts/ShawWoodcut.ttf'] = woodcutFont;
  }
  if (cover) {
    // Already compressed.
    files['OEBPS/cover.jpg'] = [cover, { level: 0 }];
    files['OEBPS/cover.xhtml'] = strToU8(coverPage(title, lang));
  }
  for (const font of readingFace?.fonts || []) {
    files[`OEBPS/${font.href}`] = font.bytes;
  }
  return zipSync(files, { level: 9 });
}

/** "Daily Office - Advent 2026.epub" */
export function ebookFileName(season) {
  return `Daily Office - ${season.title.replace('–', '-')}.epub`;
}
