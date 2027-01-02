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
  markDropCap,
  officeDropCapLines,
  officeWoodcutLines,
} from '@/helpers/dropCap';
import { markEngravedInitials } from '@/helpers/engravedInitials';
import { textInitial } from '@/helpers/initialPictures';
import {
  initialPlace,
  initialSize,
  markPaintedTitles,
  paintedInitial,
} from '@/helpers/paintedInitials';
import { bySubcategory } from '@/helpers/prayerSubcategories';
import { CROSS, lineWithCross, markCrossLines } from '@/helpers/signOfTheCross';
import {
  guessedDropCapLines,
  serverMarksNoDropCaps,
} from '@/helpers/dropCapFallback';
import { OPENING_MARKS } from '@/helpers/openingMarks';
import { letterFile, paintedLetterFiles } from '@/helpers/paintedLetters';
import { markPrayerInitials, prayerTurn } from '@/helpers/prayerInitials';
import {
  argumentumFor,
  markIncipits,
  smallCapsParts,
} from '@/helpers/psalmArgumenta';
import DOMPurify from 'dompurify';
import { strToU8, zipSync } from 'fflate';
import { officeUrl } from '@/offline/urls';
import { saintPortraits } from '@/helpers/saintPortrait';
import { readingFaceCss } from '@/helpers/ebookFonts';
import { ACNA_CYCLE_PRAYER, acnaCycleFor } from '@/helpers/acnaCycle';
import { dioceseCycleFor } from '@/helpers/dioceseCycles';
import { dueOn } from '@/helpers/intercessions';
import { linkedRubric } from '@/helpers/occasionalPrayers';
import { arrangeIntercessions } from '@/helpers/officeIntercessions';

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
  gets the day's saints' pictures, as `dayPictures`. With `initials(file)`,
  each office gets the pictures that open its texts, as `initials`: painted, or
  with `blackInitials` engraved.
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
  blackInitials = false,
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
            initials: await officeInitials(
              data?.modules,
              initials,
              blackInitials,
              prayerTurn(item.office, item.date)
            ),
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
const SMALL_CAPITAL_RUN = new RegExp(`([${SMALL_CAPITALS}]+)`);

function smallCapitalsToCapitals(run) {
  return Array.from(run, (c) => CAPITALS[SMALL_CAPITALS.indexOf(c)]).join('');
}

// Put what `run` (one group) matches in the text of `root` into spans.
function wrapRuns(doc, root, run, className, change = (text) => text) {
  const walker = doc.createTreeWalker(root, 4 /* NodeFilter.SHOW_TEXT */);
  const nodes = [];
  while (walker.nextNode()) {
    if (run.test(walker.currentNode.data)) nodes.push(walker.currentNode);
  }
  for (const node of nodes) {
    const parts = node.data.split(run).map((part, i) => {
      if (!part) return '';
      return i % 2
        ? el(doc, 'span', { className, text: change(part) })
        : doc.createTextNode(part);
    });
    node.replaceWith(...parts.filter(Boolean));
  }
}

/*
  Titles and citations are all in small capitals (STYLE). The website sets their
  figures in the old style, as low as the small capitals. Kindle's own fonts
  can't, so the figures are smaller instead.
*/
const TITLES = 'h1, h2, h3.psalm-section, p.citation';
const FIGURES = /(\d[\d:,.–-]*)/;

function serialize(doc) {
  const body = doc.getElementsByTagNameNS(XHTML, 'body')[0];
  if (body) {
    wrapRuns(doc, body, SMALL_CAPITAL_RUN, 'sc', smallCapitalsToCapitals);
    body
      .querySelectorAll(TITLES)
      .forEach((title) => wrapRuns(doc, title, FIGURES, 'figures'));
  }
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

// A heading may have the title of a book in it, in italics.
function headingNode(doc, content) {
  const heading = el(doc, 'h2');
  String(content || '')
    .split(/<em>(.*?)<\/em>/)
    .forEach((text, index) => {
      if (text) heading.append(index % 2 ? el(doc, 'em', { text }) : text);
    });
  return heading;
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
  {
    dropCaps = false,
    woodcuts = true,
    verseNumbers = true,
    letters,
    // The lesson's picture by its name, if `parent` is the block that has it
    picture = null,
  } = {}
) {
  const clean = DOMPurify.sanitize(
    String(dropCaps ? markDropCap(html, woodcuts, picture) : html || ''),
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
  // The block has the picture already.
  wrapper.querySelector('.prayer-initial__picture')?.remove();
  wrapper
    .querySelectorAll('.drop-cap, .drop-cap--pictured')
    .forEach((p) => setInitial(doc, p, letters));
  if (!picture) {
    parent.append(wrapper);
    return;
  }
  parent.append(...textOf(wrapper));
  // The passage's heading goes above the picture.
  const first = parent.querySelector('.drop-cap--pictured');
  const headings = [...parent.querySelectorAll('h1, h2, h3, h4, h5, h6')];
  parent.before(
    ...headings.filter(
      (heading) =>
        first &&
        heading.compareDocumentPosition(first) &
          window.Node.DOCUMENT_POSITION_FOLLOWING
    )
  );
}

// What a reading's boxes hold: beside a picture, its paragraphs must be on their
// own, to part them where the picture ends (keepPicturesWithText).
function textOf(box) {
  while (box.children.length === 1 && box.firstElementChild.matches('div')) {
    box.firstElementChild.replaceWith(...box.firstElementChild.childNodes);
  }
  return box.childNodes;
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
  A psalm's initial (drop-cap--woodcut) is a woodcut one. Where a picture
  stands for the letter (drop-cap--pictured), the letter itself is left out:
  it is the picture's alternative text.
  In color the initial is a letter of the painted alphabet, a small picture:
  `letters(letter, woodcut)` gives the one that the book embeds, among flowers
  for a woodcut's place, or null for a letter from a typeface.
*/
export function setInitial(doc, p, letters = () => null) {
  const opensWith = (kind) =>
    new RegExp(`\\bdrop-cap--${kind}\\b`).test(p.getAttribute('class') || '');
  p.querySelectorAll('.drop-cap-number, .drop-cap-quote').forEach((hidden) =>
    hidden.remove()
  );
  const walker = doc.createTreeWalker(p, 4 /* NodeFilter.SHOW_TEXT */);
  let cross = null;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (node.parentElement?.closest('.who, sup')) continue;
    // A sign of the cross before the first word stands before the initial.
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
    if (opensWith('pictured')) {
      rest.remove();
      return true;
    }
    const woodcut = opensWith('woodcut');
    const painted = letters(rest.data, woodcut);
    // Outside its paragraph, except in a versicle or after a cross: Kindle has
    // no ::first-line in a paragraph with a picture.
    const crossed = cross?.getAttribute('class') === 'cross leading';
    const outside = painted && !crossed && !p.matches('.versicle');
    const className = [
      painted ? 'painted-letter' : 'initial',
      ...(woodcut ? ['woodcut'] : []),
    ].join(' ');
    // The picture itself floats, not a box around it (see appendPictured).
    const initial = outside
      ? el(doc, 'img', { className })
      : el(doc, 'span', { className, text: painted ? undefined : rest.data });
    if (painted) {
      const img = outside ? initial : el(doc, 'img');
      img.setAttribute('src', `../${painted.href}`);
      img.setAttribute('alt', rest.data);
      if (!outside) initial.append(img);
    }
    if (outside) {
      p.before(initial);
      rest.remove();
    } else {
      rest.replaceWith(initial);
    }
    // After a cross, a Lombardic capital is raised, as in the preces: Kindle
    // leaves wide gaps around two floats side by side.
    // So is a painted letter, whichever its size.
    if (crossed && painted) {
      initial.setAttribute('class', 'painted-letter raised');
    } else if (crossed && !woodcut) {
      initial.setAttribute('class', 'initial raised');
    } else if (crossed) {
      // Before a woodcut the cross floats alone, halfway down it. In one float
      // with the woodcut, or in the paragraph, it moves that down on Kindle.
      const before = el(doc, 'div', { className: 'initial-cross' });
      before.append(cross);
      p.before(before);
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

// Speaker lines are for the audio only. Those that take the sign of the cross
// are marked (helpers/signOfTheCross.js), and so are the psalms' incipits
// (helpers/psalmArgumenta.js).
function spokenLines(module) {
  return markIncipits(
    markCrossLines(
      (module.lines || []).filter(
        (line) => String(line.line_type || '').trim() !== 'speaker'
      ),
      module.name
    )
  );
}

// A psalm's argumentum, as PsalmArgumentum.vue sets it, on a line of its own
// under the incipit: Kindle can't run a heading on into a paragraph.
function argumentumNode(doc, { text, source, url }) {
  const p = el(doc, 'p', { className: 'argumentum' });
  const words = el(doc, 'em');
  for (const part of smallCapsParts(text)) {
    words.append(
      part.smallCaps
        ? el(doc, 'span', { className: 'small-caps', text: part.text })
        : part.text
    );
  }
  const link = el(doc, 'a', { text: source });
  link.setAttribute('href', url);
  p.append(words, ' (', link, ')');
  return p;
}

// The lines of a module that open a text, as in the app (helpers/dropCap.js).
function openingLines(lines, module, modules) {
  const opening = officeDropCapLines(lines, module, modules);
  // TEST SITE ONLY (helpers/dropCapFallback.js).
  if (!serverMarksNoDropCaps(modules)) return opening;
  return new Set([...opening, ...guessedDropCapLines(lines, module?.name)]);
}

/*
  The picture that a line brings, or null: it stands for the first letter of
  the text there, or for that of the Latin `title` (markPaintedTitles).
*/
function linePicture(line, black) {
  if (line.initial) return withoutStem(textInitial(line.initial, black));
  const { picture, title } = line.section || {
    picture: line.picture,
    title: line.content,
  };
  const initial = paintedInitial(picture, title);
  if (!initial) return null;
  const { letter, width, height, scene, file, about, body } = initial;
  return withoutStem({
    letter,
    width,
    height,
    title,
    file: file || `painted/psalms/${picture}.webp`,
    size: initialSize(initial),
    about: `${about || scene}. ${initialPlace(initial).source}`,
    body,
  });
}

/*
  A letter with a stem or flourish that runs far up or down the page, without it.
  E-readers can't set text beside a picture that tall (TALLEST_EM), so all of it
  would have to be too small to see. ebookPictures.js cuts the part that the file's
  address names.
*/
function withoutStem(picture) {
  if (!picture.body) return picture;
  const [from, to, left] = picture.body;
  const part = to - from;
  return {
    ...picture,
    file: `${picture.file}#${picture.body}`,
    width: picture.width * (1 - left),
    height: picture.height * part,
    size: picture.size * part,
    top: 0,
  };
}

// markPaintedTitles, for the pictures that the book has. A title without its
// picture stays as it was, and its text opens with a letter.
function withPaintedTitles(lines, has) {
  let painted = false;
  return markPaintedTitles(lines).map((line, index) => {
    const picture = linePicture(line);
    if (picture) painted = has(picture.file);
    return painted ? line : lines[index];
  });
}

/*
  Mark the lines beside a picture that opens a text at its first words, as
  markPaintedTitles does under a title: the text's own, up to the next text,
  title or rubric. Of the Great Litany that is the first petition.
*/
function withTextBeside(lines, openings) {
  let after = -1; // how many lines after the picture, or -1 for no picture
  return lines.map((line, index) => {
    if (line.initial) {
      after = 0;
    } else if (after >= 0) {
      const goesOn =
        ['leader', 'reader', 'congregation'].includes(line.line_type) &&
        !openings.has(index) &&
        !(line.extra_space_before && after > 0);
      after = goesOn ? after + 1 : -1;
    }
    return after >= 0 ? { ...line, beside: 'text' } : line;
  });
}

/*
  The initials of an office (the Display option), as OfficeLines.vue has them.
  Each module comes back with its lines and, by their indexes, the `pictures`
  that open some of its texts, the `openings`, where another text starts with a
  letter from a typeface, and the `woodcuts`, the openings that take a woodcut
  and not a Lombardic capital (none in the engraved style). In color the pictures are painted, and stand at
  a psalm's or canticle's Latin title or at a prayer's first words. In the
  engraved style (`black`) they are engravings, and stand at the first words of all of these.
  `has(file)` says whether the book has a picture; a text without its picture
  opens with a letter. `turn` (prayerTurn) chooses among a prayer's pictures.
*/
function markInitials(modules, black, turn, has = () => true) {
  const shown = (modules || []).map((module) => {
    const spoken = spokenLines(module);
    const lines = black ? spoken : withPaintedTitles(spoken, has);
    const openings = openingLines(lines, module, modules);
    // Beside a title's picture the text has no initial of its own.
    lines.forEach((line, index) => {
      if (line.beside === 'text') openings.delete(index);
    });
    return { name: module.name, lines, openings };
  });
  const woodcuts = officeWoodcutLines(shown);
  const markPictures = black ? markEngravedInitials : markPrayerInitials;
  return shown.map(({ lines, openings }, at) => {
    const marked = withTextBeside(
      markPictures({ lines, dropCaps: openings }, turn).lines.map(
        (line, index) =>
          line.initial && has(linePicture(line, black).file)
            ? line
            : lines[index]
      ),
      openings
    );
    const pictures = marked.map((line) =>
      line.beside === 'text' ? linePicture(line, black) : null
    );
    pictures.forEach((picture, index) => {
      if (picture) openings.delete(index);
    });
    return {
      lines: marked,
      pictures,
      openings,
      woodcuts: black ? new Set() : woodcuts[at],
    };
  });
}

/*
  Fetch the pictures that open an office's texts, with `load(file)`: a map from
  each one's file to what the book embeds, without those that fail.
*/
async function officeInitials(modules, load, black, turn) {
  const files = new Set([
    ...markInitials(modules, black, turn)
      .flatMap(({ pictures }) => pictures)
      .filter(Boolean)
      .map(({ file }) => file),
    // The painted alphabet, for all the other texts. The loader fetches each
    // letter once for the whole book.
    ...(black ? [] : paintedLetterFiles()),
  ]);
  const fetched = new Map();
  await Promise.all(
    [...files].map(async (file) => {
      const image = await load(file).catch(() => null);
      if (image) fetched.set(file, image);
    })
  );
  return fetched;
}

/*
  Append an office's lines to `body`, as OfficeLines.vue draws them. Returns
  the pictures used, for the book to embed.
*/
export function appendLines(
  doc,
  body,
  modules,
  {
    dropCaps = false,
    // With drop caps: whether they are the black ones, and the pictures that
    // were fetched (officeInitials).
    blackInitials = false,
    initials = new Map(),
    // Which of a prayer's pictures to use (prayerTurn)
    initialsTurn = null,
    verseNumbers = true,
    signOfTheCross = false,
    // Whether each psalm has its argumentum (the setting "Psalm Argumenta")
    argumenta = false,
    // The reader's own intercessions due in this office (see
    // helpers/intercessions.js), set where the office page shows them.
    myIntercessions = [],
    // Link the rubrics that allow other prayers to the Occasional Prayers at
    // the back of the book.
    occasionalPrayers = false,
    // The cycles of prayer to pray above the list (cyclesFor).
    cycles = [],
  } = {}
) {
  const place = arrangeIntercessions(modules);
  const appendIntercessions = (at, index) => {
    if (at !== place.module) return;
    if (index === place.cycles) {
      cycles.forEach((cycle) => appendCycle(doc, body, cycle));
    }
    if (index === place.list && myIntercessions.length) {
      appendMyIntercessions(doc, body, myIntercessions);
    }
  };
  const shown = dropCaps
    ? markInitials(place.modules, blackInitials, initialsTurn, (file) =>
        initials.has(file)
      )
    : place.modules.map((module) => ({ lines: spokenLines(module) }));
  const used = new Set();
  const letters = (letter, woodcut) => {
    const image = initials.get(letterFile(letter, woodcut)) || null;
    if (image) used.add(image);
    return image;
  };
  // Where the lines go: the page, or the block beside a picture.
  let into = body;
  shown.forEach(({ lines, pictures, openings, woodcuts }, at) => {
    lines.forEach((line, index) => {
      const picture = pictures?.[index];
      const type = String(line.line_type || 'congregation').trim();
      if (picture) {
        const image = initials.get(picture.file);
        used.add(image);
        let parent = body;
        if (type === 'html') {
          parent = el(doc, 'div', { className: 'html' });
          body.append(parent);
        }
        into = appendPictured(doc, parent, picture, image, line);
      } else if (line.beside !== 'text') {
        into = body;
      }
      const titled = Boolean(picture?.title);
      const start = into.childNodes.length;
      // The Display option "Sign of the cross" (helpers/signOfTheCross.js).
      const content = signOfTheCross
        ? (lineWithCross(line) ?? line.content)
        : line.content;
      switch (type) {
        case 'speaker':
        case 'audio':
          break;
        case 'heading':
          if (!titled) into.append(headingNode(doc, content));
          break;
        case 'subheading': {
          if (!titled || line.section) {
            into.append(
              el(doc, 'h3', {
                className: line.psalm_section ? 'psalm-section' : undefined,
                text: content,
              })
            );
          }
          const argumentum = line.psalm && argumentumFor(line.psalm, argumenta);
          if (argumentum) into.append(argumentumNode(doc, argumentum));
          break;
        }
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
          into.append(rubricNode(doc, content, occasionalPrayers));
          break;
        case 'spacer':
          into.append(el(doc, 'div', { className: 'spacer' }));
          break;
        case 'html':
          appendHtml(doc, into, content, {
            dropCaps,
            woodcuts: !blackInitials,
            verseNumbers,
            letters,
            picture: picture && line.initial,
          });
          break;
        case 'leader_dialogue':
        case 'congregation_dialogue': {
          const people = type === 'congregation_dialogue';
          const p = el(doc, 'p', {
            className: people ? 'versicle response' : 'versicle',
          });
          const who = el(doc, 'span', { className: 'who' });
          who.append(
            el(doc, 'span', {
              className: 'label',
              text: people ? 'People' : 'Officiant',
            })
          );
          p.append(who, ' ');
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
      if (picture && type === 'html') {
        // appendHtml has marked it.
      } else if (picture && !titled) {
        markOpening(doc, into, start, 'pictured');
        lowerText(into, picture);
      } else if (openings?.has(index)) {
        const kind = woodcuts.has(index) ? 'woodcut' : null;
        markOpening(doc, into, start, kind, letters);
      }
      appendIntercessions(at, index);
    });
    appendIntercessions(at, -1);
  });
  keepLettersWithText(doc, body);
  keepPicturesWithText(doc, body);
  return [...used];
}

// A rubric, with its words for other prayers linked as OfficeRubric.vue has
// them. The offices and the Occasional Prayers are in the same folder.
function rubricNode(doc, content, occasionalPrayers) {
  const linked = occasionalPrayers ? linkedRubric(content) : null;
  if (!linked) return el(doc, 'p', { className: 'rubric', text: content });
  const p = el(doc, 'p', { className: 'rubric' });
  const link = el(doc, 'a', { text: linked.link });
  link.setAttribute('href', OCCASIONAL_PRAYERS_FILE);
  p.append(linked.before, link, linked.after);
  return p;
}

/*
  The cycles of prayer turned on in the reader's `intercessions`, for `date`, in
  the order of MyIntercessions.vue: the ACNA's, then a diocese's. A day that a
  cycle doesn't cover goes without it.
*/
function cyclesFor({ acnaCycle, dioceseCycle }, date) {
  const bidding = acnaCycle ? acnaCycleFor(date) : null;
  return [
    bidding && {
      title: 'ACNA Cycle of Prayer',
      bidding,
      prayer: ACNA_CYCLE_PRAYER,
    },
    dioceseCycleFor(dioceseCycle, date),
  ].filter(Boolean);
}

function appendCycle(doc, body, { title, bidding, prayer }) {
  const section = el(doc, 'section', { className: 'my-intercessions' });
  // The title stays on one page with the bidding.
  const start = el(doc, 'div', { className: 'start' });
  start.append(el(doc, 'h3', { text: title }), el(doc, 'p', { text: bidding }));
  section.append(start, ...prayerNodes(doc, prayer));
  body.append(section);
}

// A prayer, its Amen said by all, on a line of its own, as after a collect.
function prayerNodes(doc, prayer) {
  const amen = /\s*\bAmen\.?$/;
  const words = prayer.replace(amen, '');
  const nodes = words ? [el(doc, 'p', { text: words })] : [];
  if (amen.test(prayer)) {
    const p = el(doc, 'p', { className: 'congregation' });
    p.append(el(doc, 'strong', { text: 'Amen.' }));
    nodes.push(p);
  }
  return nodes;
}

// The reader's own intercessions, set as the collects are, as
// MyIntercessions.vue shows them.
function appendMyIntercessions(doc, body, items) {
  const section = el(doc, 'section', { className: 'my-intercessions' });
  section.append(el(doc, 'h2', { text: 'My intercessions' }));
  for (const { name, note } of items) {
    section.append(el(doc, 'h3', { text: name }));
    if (note) section.append(...prayerNodes(doc, note));
  }
  body.append(section);
}

// The height of a square picture, in em, and that of the tallest. WebKit moves
// a picture that does not fit to the next page before it measures its block,
// and counts the space that it skipped. With a picture taller than about half a
// page the block then seems longer than a page, and WebKit parts the picture
// from its words.
const PICTURE_EM = 6.5;
const TALLEST_EM = 8.4;
const pictureEm = ({ size }) => Math.min(size * PICTURE_EM, TALLEST_EM);

/*
  The block for a text that a picture opens: the picture, floated, and the rest
  of the Latin title if it stands there. The lines of the text are added to it.
  The <img> itself floats: some Kindles and Kindle apps set a floated box with a
  picture in it alone, centered, with the text below. Kindle Previewer does not.
*/
function appendPictured(doc, body, picture, image, line) {
  const { letter, title, about, top = 0, width, height } = picture;
  const em = pictureEm(picture);
  const canticle = Boolean(title) && line.line_type === 'heading';
  const block = el(doc, 'div', {
    className: [
      'pictured',
      ...(title || line.indented ? ['pictured-verses'] : []),
      ...(canticle ? ['pictured-canticle'] : []),
    ].join(' '),
  });
  const img = el(doc, 'img', { className: 'picture-initial' });
  img.setAttribute('style', `width: ${((em * width) / height).toFixed(2)}em`);
  img.setAttribute('src', `../${image.href}`);
  img.setAttribute('alt', letter);
  img.setAttribute('title', about);
  block.append(img);
  if (title) {
    block.append(el(doc, canticle ? 'h2' : 'h3', { text: title.slice(1) }));
  }
  // The text beside it starts at the letter's top (lowerText).
  block.setAttribute('data-em', em * (1 - top));
  body.append(block);
  return block;
}

/*
  In some engravings the scene rises above the letter. The text then starts
  lower, so that its first line is level with the top of the letter, as on the
  pages (.prayer-initial-drop in book.css). The space is padding on the text's
  own paragraph, since e-readers may drop an empty block.
*/
function lowerText(block, picture) {
  if (!picture.top) return;
  const em = pictureEm(picture);
  const pad = (node, by) =>
    node?.setAttribute('style', `padding-top: ${by.toFixed(2)}em`);
  pad(block.querySelector('.drop-cap--pictured'), picture.top * em);
  // A cross before it stands halfway down the letter (2.8em beside a square
  // picture, whose middle is at 3.25em).
  const middle = ((1 + picture.top) / 2) * em;
  pad(block.querySelector('.cross.leading'), middle - 0.45);
}

/*
  An initial more than two lines deep floats beside its text. Near the foot of a
  page an e-reader moves a float that does not fit to the next page and leaves
  the text where it was, so the initial lands below the words it opens. So the
  initial is kept on one page with enough of its lines to reach its foot, and
  with the headings above it, in a block that does not break. The block ends
  below the initial, even if a line there holds more than BESIDE_CHARS letters
  and the lines turn out too few.
*/
const LINE_EM = 1.55;
const BESIDE_CHARS = 60;
// About half a page
const LONG_LESSON = 700;

const ABOVE_OPENING =
  'h2, h3, p.argumentum, p.rubric, img.painted-letter, div.initial-cross';

const linesOf = (node) =>
  Math.ceil(node.textContent.trim().length / BESIDE_CHARS);

// The block for `first`, put in its place, with its painted letter and the
// headings and rubrics right above it. What else it is to hold is appended to it.
function openingBlock(doc, first) {
  const opening = el(doc, 'div', { className: 'opening' });
  first.replaceWith(opening);
  opening.append(first);
  while (opening.previousElementSibling?.matches(ABOVE_OPENING)) {
    opening.prepend(opening.previousElementSibling);
  }
  return opening;
}

const openingFoot = (doc) => el(doc, 'div', { className: 'opening-foot' });

// A second, shorter block inside this one for narrow screens is no help: WebKit
// misplaces the pictures in it while they load.
function keepPicturesWithText(doc, root) {
  root.querySelectorAll('div.pictured').forEach((block) => {
    let room = Math.ceil(block.getAttribute('data-em') / LINE_EM);
    block.removeAttribute('data-em');
    const [, ...lines] = block.children;
    // A long paragraph keeps its own first lines together instead.
    const [first] = lines;
    if (first?.matches('.html *') && first.textContent.length > LONG_LESSON) {
      first.setAttribute('style', `orphans: ${room + 1}`);
      block.replaceWith(...block.children);
      return;
    }
    const beside = lines.findIndex((node) => {
      room -= linesOf(node);
      return room <= 0;
    });
    // The rest of the text follows the block.
    if (beside !== -1) block.after(...lines.slice(beside + 1));
    block.append(openingFoot(doc));
    openingBlock(doc, block);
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

// A woodcut is three lines tall and a little more, a small painted letter two,
// and one more, as the first line of a Gloria may count for two (linesOf). A long
// paragraph keeps its own first lines together instead (orphans, in the style
// sheet).
const WOODCUT_LINES = 4;
const PAINTED_LINES = 3;
const LONG_PARAGRAPH = 300;

function keepLettersWithText(doc, root) {
  const opened = 'p.drop-cap--woodcut, img.painted-letter + p';
  root.querySelectorAll(opened).forEach((p) => {
    if (p.textContent.trim().length > LONG_PARAGRAPH) return;
    const opening = openingBlock(doc, p);
    const woodcut = p.matches('.drop-cap--woodcut');
    let room = (woodcut ? WOODCUT_LINES : PAINTED_LINES) - linesOf(p);
    while (room > 0) {
      const next = opening.nextElementSibling;
      if (
        !next?.matches('p:not(.drop-cap):not(.versicle-opening):not(.rubric)')
      )
        break;
      room -= linesOf(next);
      opening.append(next);
    }
    opening.append(openingFoot(doc));
  });
}

/*
  Kindle sets the speaker of a versicle and its words as two boxes side by side.
  When the words take more than one line it lines up the tops of the boxes, so
  a raised initial, which makes the first line of words taller, would leave
  "Officiant" above them. A blank from the initials' font (not from the
  reader's, whose height is unknown) makes the first line of the speaker's box
  as tall. Elsewhere it changes nothing.
*/
function levelSpeaker(doc, p) {
  const painted = p.querySelector('.painted-letter');
  p.querySelector('.who').append(
    el(doc, 'span', {
      className: painted ? 'level painted' : 'level',
      text: '\u00a0',
    })
  );
}

// Set the initial of the text that starts at node `start` of `parent`: of the
// `kind` 'woodcut' or 'pictured', or else a Lombardic one.
function markOpening(doc, parent, start, kind = null, letters = undefined) {
  const p = Array.from(parent.childNodes)
    .slice(start)
    .find((node) => node.nodeName?.toLowerCase() === 'p');
  if (!p) return;
  // A psalm's opening verse number, and the space after it, give way to the
  // initial.
  p.querySelectorAll(':scope > sup').forEach((sup) => {
    sup.nextSibling?.remove();
    sup.remove();
  });
  const versicle = p.matches('.versicle');
  const classes = [
    versicle ? 'versicle-opening' : 'drop-cap',
    ...(kind ? [`drop-cap--${kind}`] : []),
  ];
  p.setAttribute(
    'class',
    [p.getAttribute('class'), ...classes].filter(Boolean).join(' ')
  );
  setInitial(doc, p, letters);
  if (versicle) levelSpeaker(doc, p);
  // A cross before the first word stands before its picture, as in the app.
  const cross = kind === 'pictured' && p.querySelector('.cross.leading');
  if (cross) parent.prepend(cross);
}

/** One office of one day, as an XHTML file of the book. */
export function officePage(
  item,
  data,
  lang = 'en',
  {
    dropCaps = false,
    blackInitials = false,
    verseNumbers = true,
    signOfTheCross = false,
    argumenta = false,
    // The reader's list (helpers/intercessions.js), or none: each page shows
    // the items due on its day and chosen for its office.
    intercessions = null,
    // Whether the book ends with the Occasional Prayers, to link to them.
    occasionalPrayers = false,
    // The cycles of prayer that are on: { acnaCycle, dioceseCycle }, as in the
    // reader's list.
    cycles = {},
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
    blackInitials,
    initials: data?.initials,
    initialsTurn: prayerTurn(item.office, item.date),
    verseNumbers,
    signOfTheCross,
    argumenta,
    myIntercessions: intercessions
      ? dueOn(intercessions, item.date, item.key)
      : [],
    occasionalPrayers,
    cycles: cyclesFor(cycles, item.date),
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
  prayers, numbered as in the Prayer Book, and in subcategories where it has
  them (helpers/prayerSubcategories.js).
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
    const groups = bySubcategory(section.collects);
    const divided = groups.some((group) => group.name);
    const sublist = el(doc, 'ul');
    if (divided) item.append(sublist);
    groups.forEach((group, place) => {
      if (group.name) {
        const groupId = `${id}-${place + 1}`;
        const heading = el(doc, 'h3', {
          className: 'prayer-group',
          text: group.name,
        });
        heading.setAttribute('id', groupId);
        part.append(heading);
        const groupLink = el(doc, 'a', { text: group.name });
        groupLink.setAttribute('href', `#${groupId}`);
        const groupItem = el(doc, 'li');
        groupItem.append(groupLink);
        sublist.append(groupItem);
      }
      for (const prayer of group.collects) {
        // The Additional Prayers have no number (helpers/additionalPrayers.js).
        const number = prayer.number ? `${prayer.number}. ` : '';
        part.append(
          el(doc, divided ? 'h4' : 'h3', { text: `${number}${prayer.title}` })
        );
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
        if (prayer.contemporary_note && !traditional) {
          part.append(
            el(doc, 'p', {
              className: 'edited',
              text: prayer.contemporary_note,
            })
          );
        }
      }
    });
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
/* A cross before a woodcut, at its middle (setInitial). */
.initial-cross { float: left; margin: 0 0.2em 0 0; padding-top: 1.4em; }
.drop-cap--woodcut { orphans: 4; }
`;

const STYLE = `
@charset "utf-8";
body { font-family: serif; line-height: 1.55; margin: 0 0.5em; text-align: left; }
h1, h2, h3, h4 { font-weight: normal; text-align: center; page-break-after: avoid; }
/* All in small capitals: Kindle has no all-small-caps. */
h1, h2, h3.psalm-section, p.citation { font-variant: small-caps; text-transform: lowercase; }
h1 { font-size: 1.6em; margin: 1em 0 0.2em; letter-spacing: 0.08em; }
h2 { font-size: 1.15em; margin: 1.5em 0 0.4em; letter-spacing: 0.12em; }
h3, h4 { font-size: 1em; margin: 0.6em 0 0.4em; font-style: italic; }
h3.psalm-section { font-size: 1.1em; font-style: normal; letter-spacing: 0.12em; }
span.figures { font-size: 0.8em; }
.office-title { margin-bottom: 1.2em; }
.office-title .date, .office-title .feast { text-align: center; margin: 0; }
.office-title .feast { font-style: italic; }
.office-title .feast em, .office-title .feast i { font-style: normal; }
.office-title .note { font-size: 0.85em; font-style: italic; text-align: center; margin: 0.2em 1em 0; }
p { margin: 0; text-indent: 0; }
.html p { margin: 0 0 0.8em; }
.html p + p { margin-top: 0.15em; }
.html .opening { margin-bottom: 0.8em; }
p.rubric { font-style: italic; font-size: 0.85em; margin: 0.6em 0; }
p.argumentum { font-size: 0.85em; text-align: center; margin: 0 0 0.6em; page-break-before: avoid; page-break-after: avoid; }
p.argumentum a { color: inherit; }
p.citation { text-align: right; letter-spacing: 0.08em; margin: 0.3em 0 0.6em; }
p.hanging-indent { margin-left: 1.2em; text-indent: -1.2em; }
p.indent { margin-left: 1.2em; }
p.space-before { margin-top: 0.7em; }
p.versicle { margin-left: 5em; text-indent: -5em; }
/* The box has the size of the words, and only the speaker in it is smaller:
   Kindle would set a smaller box higher than the words (levelSpeaker). */
p.versicle .who { display: inline-block; width: 5em; text-indent: 0; font-style: italic; }
p.versicle .label { font-size: 0.85em; }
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
p.drop-cap::first-line { font-variant: small-caps; letter-spacing: 0.04em; }
/* A versicle that opens its set is no .drop-cap: on Kindle, ::first-line would
   reach its speaker too, and take the color from it. */
p.versicle-opening > span, p.versicle-opening > strong { font-variant: small-caps; letter-spacing: 0.04em; }
p.versicle-opening > span.who { font-variant: normal; letter-spacing: 0; }
span.initial { float: left; font-size: 2.6em; line-height: 0.82; margin: 0.06em 0.1em 0 0; color: #a3201d; font-weight: normal; font-style: normal; }
/* The initial that opens the preces is raised: it stands on the line and rises
   above it (line-height 0), so a one-line versicle keeps its response close. */
p.versicle span.initial, span.initial.raised { float: none; font-size: 2em; line-height: 0; margin: 0 0.04em 0 0; }
/* In color the initials are small pictures, with some room around their frames.
   As with the larger ones, the space above is padding. */
img.painted-letter { float: left; width: 2.4em; height: auto; margin: 0 0.25em 0 0; padding-top: 0.2em; }
img.painted-letter.woodcut { width: 4.4em; }
/* As many lines as stand beside it: with more, a letter that fits at the foot of
   a page would stay there without its words. */
img.painted-letter.woodcut + p { orphans: 3; }
/* After a cross they are raised, as in the preces (setInitial). */
p.versicle span.painted-letter, span.painted-letter.raised { margin: 0 0.2em 0 0; line-height: 0; }
p.versicle span.painted-letter img, span.painted-letter.raised img { width: 2.2em; vertical-align: baseline; }
/* As tall on Kindle as a raised initial, or a painted one (levelSpeaker). */
span.level { font-family: 'Junicode Lombardic', serif; font-size: 2.3em; line-height: 0; }
span.level.painted { font-size: 2.5em; }
.drop-cap-number { display: none; }
span.cross { color: #a3201d; font-weight: normal; font-style: normal; font-variant: normal; }
/* A cross before an initial, which is raised after it (setInitial). */
span.cross.leading { margin: 0 0.15em 0 0; }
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
.my-intercessions .start { page-break-inside: avoid; }
.prayer-sections { list-style-type: none; margin: 0 0 1.5em; padding: 0; }
.prayer-sections li { margin: 0 0 0.4em; }
.prayer-sections ul { list-style-type: none; margin: 0.3em 0 0.6em; padding: 0 0 0 1.5em; font-size: 0.9em; }
h3.prayer-group { font-size: 1.1em; margin: 1.6em 0 0.6em; font-style: normal; }
p.attribution { text-align: right; font-variant: small-caps; margin: 0 0 0.6em; }
p.edited { font-size: 0.8em; font-style: italic; margin: 0 0 0.6em; }
/* The lines beside an initial stay with it: these are the Lombardic two. */
.drop-cap { orphans: 2; }
/* A woodcut or picture on one page with its headings and the text beside it
   (openingBlock). Margins don't collapse past its foot, so its lines have
   theirs above them only. */
.opening { clear: left; page-break-inside: avoid; break-inside: avoid; }
.opening-foot { clear: left; }
.opening p { margin-bottom: 0; }
.opening p.rubric { margin-bottom: 0.4em; }
/* Beside a woodcut the lines start where the first one does. */
.opening p.hanging-indent { margin-left: 0; text-indent: 0; }
/* The space above the picture is padding: Kindle moves a float that has a top
   margin, however small, down a whole line. */
.picture-initial { float: left; max-width: 45%; height: auto; margin: 0 0.6em 0 0; padding-top: 0.3em; }
/* Beside verses the picture's right margin is a gap and the lines' hanging
   indent (1.2em), which a float would otherwise swallow: a verse's first line
   hangs back into it. */
.pictured { margin-top: 0.4em; }
/* A cross before a picture stands at its middle. */
.pictured > span.cross.leading { float: left; margin: 0 0.25em 0 0; padding-top: 2.8em; }
.pictured-canticle { margin-top: 1.6em; }
.pictured-verses .picture-initial { margin-right: 1.8em; }
.pictured-verses p, .pictured-verses p.hanging-indent { margin-left: 1.2em; text-indent: -1.2em; }
.pictured-verses p.indent { text-indent: 0; }
.pictured-verses p.rubric { margin-left: 1.41em; text-indent: -1.41em; }
/* Under the title and level with it, whose letters are larger. */
.pictured p.argumentum { text-align: left; margin: 0 0 0.4em 1.41em; text-indent: -1.41em; }
.pictured h2, .pictured h3 { text-align: left; margin: 0 0 0.2em 1.2em; text-indent: -1.2em; }
.html .pictured h3 { text-align: center; margin: 1em 0 0.4em; text-indent: 0; }
`;

/*
  Red rubrics (a Display option), set upright, with everything else that is
  not said: headings, psalm incipits, citations, verse numbers and the
  asterisk in a psalm verse, as in the app's book.css. The name of the office
  (h1) stays black.
*/
const RED_RUBRICS = `/* Red rubrics */
p.rubric, p.rubric em, p.argumentum em, p.versicle .who { font-style: normal; }
h2, h3, h4, p.citation, p.argumentum, p.rubric, p.versicle .who, .verse-asterisk,
sup, .versenum, .chapternum, .verse-num, .vnumVis { color: #a3201d; }
`;

/* The Display option "Initials", engraved: the capitals in the color of the
   text. */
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
  // The pictures, each once, however many pages show it.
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
