/*
  Additional Prayers
  ==================
  A second selection of occasional prayers, from other books
  (additionalPrayersData.js), off unless the reader turns it on. When on, each
  prayer is listed in its section of the Occasional Prayers, with its source and
  without a number, and can be added to the offices like any other. It stands
  after the Prayer Book's own, or in a long section within a subcategory
  (prayerSubcategories.js).

  The server doesn't have these prayers and passes over their uuids, so the ones
  chosen for an office are put into it here, after the server's own.
*/
import { ADDITIONAL_PRAYERS } from '@/helpers/additionalPrayersData';
import { inSubcategories } from '@/helpers/prayerSubcategories';
import { DynamicStorage } from '@/helpers/storage';

export const STORAGE_KEY = 'additionalPrayers';

export async function showsAdditionalPrayers() {
  const stored = await DynamicStorage.getItem(STORAGE_KEY);
  return stored === 'true' || stored === true;
}

export async function setShowsAdditionalPrayers(show) {
  await DynamicStorage.setItem(STORAGE_KEY, show ? 'true' : 'false');
}

/** A prayer as the API gives its collects. */
function asCollect({ uuid, title, source, url, paragraphs, contemporary }) {
  const html = (texts) =>
    `<p>${texts.join('</p><p>')} <strong>Amen.</strong></p>`;
  return {
    uuid,
    number: null,
    title,
    text: html(contemporary || paragraphs),
    traditional_text: html(paragraphs),
    attribution: source,
    attribution_url: url,
    // Shown below the contemporary text.
    contemporary_note: contemporary
      ? 'Lightly edited by Claude for contemporary English.'
      : 'A contemporary version of this prayer is not available.',
  };
}

/** The sections of the Occasional Prayers with the additional ones in them. */
export function withAdditionalPrayers(sections) {
  return sections.map((section) => ({
    ...section,
    collects: inSubcategories(section.name, [
      ...section.collects,
      ...ADDITIONAL_PRAYERS.filter(
        (prayer) => prayer.section === section.name
      ).map(asCollect),
    ]),
  }));
}

// The officiant's line, with its italics beside the plain words, as the server
// gives its own (collect_line in office/api/line.py).
function leaderLine(text) {
  const line = { line_type: 'leader', content: text.replace(/<\/?em>/g, '') };
  const segments = text
    .split(/<em>(.*?)<\/em>/s)
    .map((t, index) => ({ t, em: index % 2 === 1 }))
    .filter(({ t }) => t);
  return segments.some(({ em }) => em) ? { ...line, segments } : line;
}

// Where the server puts the prayers a reader has added: with the collects
// (Morning and Evening Prayer), or else at the end of the prayers.
const PLACES = ['Additional Collects', 'Prayers'];

/**
 * An office's modules with the additional prayers among `uuids` in them, in
 * the office's `languageStyle` ('traditional' or 'contemporary').
 */
export function addPrayersToOffice(modules, office, uuids, languageStyle) {
  const prayers = (Array.isArray(uuids) ? uuids : [])
    .map((uuid) => ADDITIONAL_PRAYERS.find((prayer) => prayer.uuid === uuid))
    .filter(Boolean);
  const names = (modules || []).map((module) => module.name);
  const place = PLACES.find((name) => names.includes(name));
  if (!prayers.length || !place) return modules;

  const withHeadings = ['morning_prayer', 'evening_prayer'].includes(office);
  const lines = prayers.flatMap((prayer) => [
    ...(withHeadings
      ? [{ line_type: 'heading', content: prayer.title }]
      : [
          { line_type: 'spacer', content: '' },
          { line_type: 'subheading', content: prayer.title },
        ]),
    ...(
      (languageStyle !== 'traditional' && prayer.contemporary) ||
      prayer.paragraphs
    ).map(leaderLine),
    { line_type: 'congregation', content: 'Amen.' },
  ]);
  // helpers/officeIntercessions.js moves them to the intercessions.
  const added = lines.map((line) => ({ ...line, selected: true }));
  const at = names.lastIndexOf(place);
  return modules.map((module, index) =>
    index === at ? { ...module, lines: [...module.lines, ...added] } : module
  );
}
