/*
  TEST SITE ONLY. Builds app/src/data/saintPicturesFallback.json, the saints'
  pictures for the test site, which talks to the live server (no pictures yet).

  It follows site/churchcal/saint_images.py: each commemoration's Wikidata
  items come from site/churchcal/data/saint_wikidata.json. The picture at the
  top of the item's English Wikipedia article, or else the item's own image
  (P18), or the Commons file the list chose instead, is kept only if it is
  public domain (or CC0), or CC BY / CC BY-SA with a named author to credit.
  Unlike the server, it keeps no copy and needs no approval: the test site
  shows Commons' own 800px thumbnail, so every picture can be reviewed there.

  Run from app/:  node scripts/make-saint-pictures-fallback.mjs
*/
/* global URL, URLSearchParams, fetch, setTimeout, console */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const here = (path) => fileURLToPath(new URL(path, import.meta.url));
const MAPPING = here('../../site/churchcal/data/saint_wikidata.json');
const OUTPUT = here('../src/data/saintPicturesFallback.json');
const USER_AGENT =
  'DailyOffice2019-test-site/1.0 (saint pictures list; low volume)';
const WIDTH = 800;
const PAUSE = 1000;
const BATCH = 50;

const PUBLIC_DOMAIN = new Set([
  'public domain',
  'cc0',
  'pdm',
  'no restrictions',
]);
const ATTRIBUTION = /^CC BY(-SA)? \d(\.\d)?( [a-z]{2})?$/;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function getJson(url, params) {
  const query = new URLSearchParams({ format: 'json', ...params });
  for (let attempt = 0; ; attempt++) {
    const response = await fetch(`${url}?${query}`, {
      headers: { 'User-Agent': USER_AGENT },
    });
    if (response.ok) return response.json();
    if (attempt >= 5) throw new Error(`${response.status} from ${url}`);
    // Wikimedia says how long to wait when it is asked too often.
    const wait = Number(response.headers.get('Retry-After')) * 1000;
    await sleep((wait || PAUSE * 5 * (attempt + 1)) + PAUSE);
  }
}

function plain(html) {
  return String(html ?? '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function licence(meta) {
  const name = plain(meta.LicenseShortName?.value);
  const url = plain(meta.LicenseUrl?.value);
  const copyrighted = plain(meta.Copyrighted?.value).toLowerCase();
  if (name.toLowerCase() === 'cc0') return [true, name, url];
  if (ATTRIBUTION.test(name)) return [true, name, url];
  let open =
    PUBLIC_DOMAIN.has(name.toLowerCase()) ||
    name.toUpperCase().startsWith('PD');
  if (copyrighted !== 'false') open = false;
  return [open, name, url];
}

// Commons' metadata HTML holds more than the reader should see: hidden
// Wikidata QuickStatements ("title QS:P1476,en:…"), the same title in several
// languages ("Spanish: … English: …"), and notes after the artist's name.
function visible(html) {
  return String(html ?? '')
    .replace(/<div style="display: ?none;?">[\s\S]*?<\/div>/g, ' ')
    .replace(/<span[^>]*noprint[^>]*>[\s\S]*?<\/span>/g, ' ');
}

// The English text of a value given in several languages, when there is one.
function english(html) {
  const match =
    html.match(/<(\w+)[^>]*\blang="en"[^>]*>([\s\S]*?)<\/\1>/) ||
    html.match(/<(\w+)[^>]*\blang="en-[a-z]+"[^>]*>([\s\S]*?)<\/\1>/);
  return match ? match[2] : html;
}

function shorten(text, max) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' ') > max / 2 ? cut.lastIndexOf(' ') : max).replace(/[\s,;:.–-]+$/, '')}…`;
}

function cleanTitle(html) {
  return shorten(
    plain(english(visible(html)))
      .replace(/\s+(title|label) QS:[\s\S]*$/, '')
      .replace(/\s*Alternative title(\(s\))?:[\s\S]*$/, '')
      .replace(/^([A-Z][a-z]+ ){0,2}[A-Z][a-z]+:\s+/, '')
      .replace(/^\d+\.\s+/, '')
      .trim(),
    90
  );
}

function cleanArtist(html) {
  let artist = plain(visible(html))
    .replace(/\s*Details on Google Art Project[\s\S]*$/, '')
    .replace(/^The original uploader was (.+?) at [\s\S]*$/, '$1')
    .replace(/\s*\(?(The )?original uploader[\s\S]*$/i, '')
    .replace(/^User (.+?) on [a-z-]+\.wikipedia$/, '$1')
    .replace(/\s*Public domain image\s*$/, '')
    .replace(/^https?:\/\/commons\.wikimedia\.org\/wiki\/User:(\S+)$/, '$1')
    .replace(/_/g, ' ')
    .trim();
  if (/^https?:|public domain|Gemeinfreiheit/i.test(artist)) artist = '';
  artist = artist
    .replace(
      /^The name inscribed as photographer on the photo is "([^"]+)"[\s\S]*$/,
      '$1'
    )
    .replace(/\s+\.+$/, '');
  // A long note after the name (a book, dates, more names): keep the name.
  if (artist.length > 40) artist = artist.split(/,\s|\s\(|\sAuthors of\s/)[0];
  return shorten(artist, 90);
}

function describe(meta, fileName) {
  let title = cleanTitle(meta.ObjectName?.value);
  if (!title)
    title = fileName.replace(/\.[A-Za-z0-9]+$/, '').replace(/_/g, ' ');
  let artist = cleanArtist(meta.Artist?.value);
  if (['unknown', 'unknown author', 'anonymous'].includes(artist.toLowerCase()))
    artist = '';
  return [title, artist];
}

// The server's CommemorationImage.credit.
function credit(title, artist, license) {
  const credited = [title, artist && `by ${artist}`].filter(Boolean).join(', ');
  const source = license
    ? `${license}, via Wikimedia Commons`
    : 'Wikimedia Commons';
  if (!credited) return source;
  return `${credited}${/[.…]$/.test(credited) ? '' : '.'} ${source}`;
}

const chunks = (list) =>
  Array.from({ length: Math.ceil(list.length / BATCH) }, (_, i) =>
    list.slice(i * BATCH, (i + 1) * BATCH)
  );

const entries = JSON.parse(readFileSync(MAPPING, 'utf8')).commemorations.map(
  (entry) => ({
    ...entry,
    ids: entry.wikidata_ids || (entry.wikidata_id ? [entry.wikidata_id] : []),
  })
);

// 1. Each item's English name and image, 50 items a request.
const items = {};
const allIds = [...new Set(entries.flatMap((entry) => entry.ids))];
for (const ids of chunks(allIds)) {
  const data = await getJson('https://www.wikidata.org/w/api.php', {
    action: 'wbgetentities',
    ids: ids.join('|'),
    props: 'labels|claims|sitelinks',
    languages: 'en',
    sitefilter: 'enwiki',
  });
  for (const [qid, entity] of Object.entries(data.entities || {})) {
    // Best first: preferred images, then normal ones; deprecated ones never count.
    const claims = entity.claims?.P18 || [];
    const ranked = ['preferred', 'normal'].flatMap((rank) =>
      claims
        .filter((c) => (c.rank || 'normal') === rank)
        .map((c) => c.mainsnak?.datavalue?.value)
        .filter(Boolean)
    );
    items[qid] = {
      subject: entity.labels?.en?.value || '',
      article: entity.sitelinks?.enwiki?.title || '',
      files: [...new Set(ranked)],
    };
  }
  await sleep(PAUSE);
}

// 2. The picture at the top of each English Wikipedia article comes first.
const withArticle = Object.values(items).filter((item) => item.article);
for (const some of chunks(withArticle)) {
  const data = await getJson('https://en.wikipedia.org/w/api.php', {
    action: 'query',
    titles: some.map((item) => item.article).join('|'),
    redirects: '1',
    prop: 'pageimages',
    piprop: 'name',
    pilicense: 'any',
    pilimit: String(BATCH),
  });
  const redirected = {};
  for (const { from, to } of data.query?.redirects || []) redirected[from] = to;
  const top = {};
  for (const page of Object.values(data.query?.pages || {}))
    top[page.title] = (page.pageimage || '').replace(/_/g, ' ');
  for (const item of some) {
    const name = top[redirected[item.article] || item.article];
    if (name)
      item.files = [
        name,
        ...item.files.filter((file) => file.replace(/_/g, ' ') !== name),
      ];
  }
  await sleep(PAUSE);
}

// 3. Each file's thumbnail and licence, 50 files a request.
// The files an item may show, best first: the one the list chose, or its images.
const filesFor = (entry, qid) => {
  const chosen = (entry.files?.[qid] || '').replace(/^File:/, '').trim();
  return chosen ? [chosen] : items[qid]?.files || [];
};
const files = {};
const allFiles = [
  ...new Set(
    entries.flatMap((entry) => entry.ids.flatMap((qid) => filesFor(entry, qid)))
  ),
];
for (const names of chunks(allFiles)) {
  const data = await getJson('https://commons.wikimedia.org/w/api.php', {
    action: 'query',
    titles: names.map((name) => `File:${name}`).join('|'),
    prop: 'imageinfo',
    iiprop: 'url|mime|extmetadata',
    iiurlwidth: String(WIDTH),
  });
  // Commons normalizes titles (underscores to spaces); map them back.
  const asked = {};
  for (const name of names) asked[`File:${name}`] = name;
  for (const { from, to } of data.query?.normalized || [])
    asked[to] = asked[from];
  for (const page of Object.values(data.query?.pages || {})) {
    const name = asked[page.title];
    if (name && page.imageinfo?.[0]) files[name] = page.imageinfo[0];
  }
  await sleep(PAUSE);
}

// 4. The pictures each commemoration may show, as the API would send them.
const byUuid = {};
const byName = {};
const skipped = [];
for (const entry of entries) {
  const images = [];
  for (const qid of entry.ids) {
    const candidates = filesFor(entry, qid);
    // The first file that may be shown; if none, the best one's reason.
    let found = null;
    let why = candidates.length ? '' : 'no image';
    for (const fileName of candidates) {
      const info = files[fileName];
      if (!info) {
        why ||= `Commons has no file ${fileName}`;
        continue;
      }
      const meta = info.extmetadata || {};
      const [open, license, licenseUrl] = licence(meta);
      const [title, artist] = describe(meta, fileName);
      if (!open || (ATTRIBUTION.test(license) && !artist)) {
        why ||= `${fileName} (${license || 'no licence'})`;
        continue;
      }
      found = { info, license, licenseUrl, title, artist };
      break;
    }
    if (!found) {
      skipped.push(`${entry.name} [${qid}]: ${why}`);
      continue;
    }
    const { info, license, licenseUrl, title, artist } = found;
    images.push({
      url: info.thumburl || info.url,
      subject: items[qid]?.subject || '',
      title,
      artist,
      license,
      license_url: licenseUrl,
      source_url: info.descriptionurl || '',
      credit: credit(title, artist, license),
    });
  }
  if (!images.length) continue;
  if (entry.uuid) byUuid[entry.uuid] = images;
  if (entry.name) byName[entry.name] = images;
}

writeFileSync(
  OUTPUT,
  JSON.stringify(
    {
      about:
        'TEST SITE ONLY. Made by app/scripts/make-saint-pictures-fallback.mjs from site/churchcal/data/saint_wikidata.json; not approved one by one.',
      byUuid,
      byName,
    },
    null,
    1
  ) + '\n'
);
console.log(
  `${Object.keys(byUuid).length} commemorations with pictures; ${skipped.length} pictures left out:`
);
for (const line of skipped) console.log(`  ${line}`);
