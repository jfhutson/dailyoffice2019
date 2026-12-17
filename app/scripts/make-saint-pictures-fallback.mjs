/*
  TEST SITE ONLY. Builds app/src/data/saintPicturesFallback.json, the saints'
  pictures for the test site, which talks to the live server (no pictures yet).

  It follows site/churchcal/saint_images.py: each commemoration's Wikidata
  items come from site/churchcal/data/saint_wikidata.json; each item's image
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
    if (attempt >= 3) throw new Error(`${response.status} from ${url}`);
    await sleep(PAUSE * 5 * (attempt + 1));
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

function describe(meta, fileName) {
  let title = plain(meta.ObjectName?.value);
  if (!title)
    title = fileName.replace(/\.[A-Za-z0-9]+$/, '').replace(/_/g, ' ');
  let artist = plain(meta.Artist?.value);
  if (['unknown', 'unknown author', 'anonymous'].includes(artist.toLowerCase()))
    artist = '';
  return [title.slice(0, 500), artist.slice(0, 500)];
}

// The server's CommemorationImage.credit.
function credit(title, artist, license) {
  const credited = [title, artist && `by ${artist}`].filter(Boolean).join(', ');
  const source = license
    ? `${license}, via Wikimedia Commons`
    : 'Wikimedia Commons';
  return credited ? `${credited}. ${source}` : source;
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
    props: 'labels|claims',
    languages: 'en',
  });
  for (const [qid, entity] of Object.entries(data.entities || {})) {
    const claim = (entity.claims?.P18 || []).find(
      (c) => c.rank !== 'deprecated' && c.mainsnak?.datavalue?.value
    );
    items[qid] = {
      subject: entity.labels?.en?.value || '',
      file: claim?.mainsnak.datavalue.value || null,
    };
  }
  await sleep(PAUSE);
}

// 2. Each file's thumbnail and licence, 50 files a request.
const fileFor = (entry, qid) =>
  (entry.files?.[qid] || '').replace(/^File:/, '').trim() || items[qid]?.file;
const files = {};
const allFiles = [
  ...new Set(
    entries.flatMap((entry) => entry.ids.map((qid) => fileFor(entry, qid)))
  ),
].filter(Boolean);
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

// 3. The pictures each commemoration may show, as the API would send them.
const byUuid = {};
const byName = {};
const skipped = [];
for (const entry of entries) {
  const images = [];
  for (const qid of entry.ids) {
    const fileName = fileFor(entry, qid);
    const info = fileName && files[fileName];
    const why = !fileName
      ? 'no image (P18)'
      : !info
        ? `Commons has no file ${fileName}`
        : '';
    if (why) {
      skipped.push(`${entry.name} [${qid}]: ${why}`);
      continue;
    }
    const meta = info.extmetadata || {};
    const [open, license, licenseUrl] = licence(meta);
    const [title, artist] = describe(meta, fileName);
    if (!open || (ATTRIBUTION.test(license) && !artist)) {
      skipped.push(
        `${entry.name} [${qid}]: ${fileName} (${license || 'no licence'})`
      );
      continue;
    }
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
