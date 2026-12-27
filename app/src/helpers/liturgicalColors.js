function plainText(html) {
  return String(html || '')
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

/** The colors in the API's order, the usual one first, each named once. */
export function uniqueColors(colors) {
  if (!Array.isArray(colors)) return [];
  const names = colors.map((color) => plainText(color)).filter(Boolean);
  return [...new Set(names)];
}

/*
  Every color that may be used on a day. The API gives a day one color, that of
  its chief feast; the alternates are only in that feast's own record. When the
  record is missing or disagrees, the day keeps its one color.
*/
export function colorsForFeast(feast, color, commemorations) {
  const name = plainText(feast);
  const record = (Array.isArray(commemorations) ? commemorations : []).find(
    (commemoration) => plainText(commemoration?.name) === name
  );
  const colors = uniqueColors(record?.colors);
  return colors[0] === plainText(color) ? colors : uniqueColors([color]);
}

/** "purple", "purple or red", "black, purple, or red" */
export function describeColors(colors) {
  const names = uniqueColors(colors);
  if (names.length < 3) return names.join(' or ');
  return `${names.slice(0, -1).join(', ')}, or ${names[names.length - 1]}`;
}
