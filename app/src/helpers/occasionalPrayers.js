/*
  The Occasional Prayers of the Book of Common Prayer (2019), numbered 1 to
  125, for their own page (OccasionalPrayers.vue), which the office links to
  where prayers are offered for ourselves and others (MyIntercessions.vue).

  They come with the rest of the collects (`grouped_collects`, which is also
  kept for offline use), as the category with the key "occasional". That has a
  few prayers more, In the Time of Pandemic, which are not in the Prayer Book:
  they have no number, and are left out here.
*/
import { apiUrl } from '@/offline/urls';

export const OCCASIONAL_PRAYERS_PATH = '/occasional-prayers';

/** The sections of the Occasional Prayers, from the grouped collects. */
export function occasionalPrayers(categories) {
  const occasional = (Array.isArray(categories) ? categories : []).find(
    (category) => category?.key === 'occasional'
  );
  return (occasional?.subcategories || [])
    .map((section) => ({
      ...section,
      collects: (section.collects || []).filter((prayer) => prayer.number),
    }))
    .filter((section) => section.collects.length);
}

/** Fetch the sections with `http` (axios). Fails when there are none. */
export async function loadOccasionalPrayers(http, options) {
  const { data } = await http.get(apiUrl('grouped_collects'), options);
  const sections = occasionalPrayers(data);
  if (!sections.length) throw new Error('No Occasional Prayers');
  return sections;
}

/** The sections with only the prayers that have `query` in them. */
export function searchPrayers(sections, query) {
  const words = String(query || '')
    .trim()
    .toLowerCase();
  if (!words) return sections;
  return sections
    .map((section) => ({
      ...section,
      collects: section.collects.filter((prayer) =>
        [prayer.title, prayer.text, prayer.traditional_text].some((text) =>
          String(text || '')
            .toLowerCase()
            .includes(words)
        )
      ),
    }))
    .filter((section) => section.collects.length);
}
