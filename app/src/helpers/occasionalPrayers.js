/*
  The Occasional Prayers of the Book of Common Prayer (2019), numbered 1 to
  125, for their own page (OccasionalPrayers.vue), which the office links to
  from the rubrics that allow other prayers (OfficeRubric.vue).

  They come with the rest of the collects (`grouped_collects`, which is also
  kept for offline use), as the category with the key "occasional". That has a
  few prayers more, In the Time of Pandemic, which are not in the Prayer Book:
  they have no number, and are left out here.
*/
import { isLitany } from '@/helpers/intercessions';
import { apiUrl } from '@/offline/urls';

export const OCCASIONAL_PRAYERS_PATH = '/occasional-prayers';

/*
  The rubrics that allow prayers of one's own choosing, in each language
  (site/office/api/translations.py), as [what comes before, the words to link]:
  in the Daily Office, after the collects of Midday Prayer and Compline, in
  Family Prayer, and at the end of the Great Litany.
*/
const RUBRICS = [
  /^(The Officiant may invite the People to offer )(intercessions and thanksgivings)/,
  /^(El Oficiante puede invitar al Pueblo a ofrecer )(intercesiones y acciones de gracias)/,
  /^(主禮可邀請會眾)(代禱及感恩)/,
  /^(Silence may be kept, and )(other intercessions and thanksgivings)/,
  /^(Se puede guardar silencio, y se pueden ofrecer )(otras intercesiones y acciones de gracias)/,
  /^(可靜默片刻，亦可獻上)(其他代禱及感恩)/,
  /^()(Prayers)(?= may be offered for ourselves)/,
  /^(Se pueden ofrecer )(oraciones)(?= por nosotros)/,
  /^(可為自己和他人)(祈禱)/,
  /^(The Officiant may add )(other prayers)/,
  /^(El Oficiante puede agregar )(otras oraciones)/,
];

/**
 * A rubric's words as { before, link, after }, where `link` are those that
 * lead to the Occasional Prayers; null for any other rubric.
 */
export function linkedRubric(content) {
  const text = String(content ?? '').trim();
  for (const rubric of RUBRICS) {
    const match = rubric.exec(text);
    if (match) {
      const [whole, before, link] = match;
      return { before, link, after: text.slice(whole.length) };
    }
  }
  return null;
}

/**
 * The rubric to set at `place` (intercessionsPlace) among an office's modules
 * when the Litany there ends with the Supplication, whose own rubrics say
 * nothing of other prayers; otherwise null. Its words are from the Litany's
 * other ending: "The Officiant may add other prayers, and may end the Litany".
 */
export function otherPrayersRubric(modules, place) {
  const module = modules?.[place.module];
  if (!module || !isLitany(module)) return null;
  const lines = module.lines || [];
  if (lines.some((l) => l.line_type === 'rubric' && linkedRubric(l.content))) {
    return null;
  }
  const spanish = lines.some((l) =>
    /^La (Súplica|Gran Letanía)/.test(String(l.content).trim())
  );
  return {
    line_type: 'rubric',
    content: spanish
      ? 'El Oficiante puede agregar otras oraciones.'
      : 'The Officiant may add other prayers.',
  };
}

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
