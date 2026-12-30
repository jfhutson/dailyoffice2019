/*
  TEST SITE ONLY. The italics of the prayers a reader has added to an office
  (names and pronouns to be supplied) are sent by the server as `segments`
  beside a line's plain `content` (collect_line in office/api/line.py), but the
  test site talks to the live server, which leaves them out. Until it doesn't,
  this finds them in the collects themselves, whose text has its tags.
*/
import { apiUrl } from '@/offline/urls';

/** The segments of a collect's HTML that make up `content`, or null. */
export function emphasisSegments(html, content) {
  if (!/<(em|i)\b/i.test(html || '')) return null;
  const doc = new window.DOMParser().parseFromString(html, 'text/html');
  const walker = doc.createTreeWalker(doc.body, window.NodeFilter.SHOW_TEXT);
  const pieces = [];
  let plain = '';
  while (walker.nextNode()) {
    const { data, parentElement } = walker.currentNode;
    pieces.push({
      from: plain.length,
      t: data,
      em: Boolean(parentElement.closest('em, i')),
    });
    plain += data;
  }
  const start = content ? plain.indexOf(content) : -1;
  if (start === -1) return null;
  const segments = pieces
    .map(({ from, t, em }) => ({
      t: t.slice(
        Math.max(0, start - from),
        Math.max(0, start + content.length - from)
      ),
      em,
    }))
    .filter(({ t }) => t);
  return segments.some(({ em }) => em) ? segments : null;
}

/** The modules with the italics of the added prayers, or null if none. */
export async function withCollectItalics(modules, { extraCollects, get }) {
  const uuids = new Set(Object.values(extraCollects || {}).flat());
  if (!uuids.size || !Array.isArray(modules)) return null;
  let categories;
  try {
    ({ data: categories } = await get(apiUrl('grouped_collects')));
  } catch {
    // The prayers can be read without their italics.
    return null;
  }
  const texts = (Array.isArray(categories) ? categories : [])
    .flatMap((category) => category.subcategories || [])
    .flatMap((section) => section.collects || [])
    .filter((collect) => uuids.has(collect.uuid))
    .flatMap((collect) => [collect.text, collect.traditional_text]);
  let found = false;
  const changed = modules.map((module) => ({
    ...module,
    lines: (module.lines || []).map((line) => {
      if (line.line_type !== 'leader' || line.segments) return line;
      for (const html of texts) {
        const segments = emphasisSegments(html, line.content);
        if (segments) {
          found = true;
          return { ...line, segments };
        }
      }
      return line;
    }),
  }));
  return found ? changed : null;
}
