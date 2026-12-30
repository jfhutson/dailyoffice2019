/*
  The intercessions of an office, in the order they are prayed (OfficeLines.vue
  and the e-book): the rubric that invites them, the cycles of prayer, the
  occasional prayers the reader has added to the office, and the reader's own
  list (MyIntercessions.vue).

  The server puts the added prayers at the end of the collects, before that
  rubric. They are marked there when the office arrives (markSelectedPrayers),
  and moved below the rubric when it is drawn (arrangeIntercessions).
*/
import { ADDITIONAL_PRAYERS } from '@/helpers/additionalPrayersData';
import { intercessionsPlace, isLitany } from '@/helpers/intercessions';

const spoken = (lines) => lines.filter((l) => l.line_type !== 'speaker');

/**
 * An office's modules, as the server sends them, with `selected` on the lines
 * of the prayers among `uuids`. The server puts them after its own collects,
 * each under a title: a heading in Morning and Evening Prayer, a subheading in
 * the others.
 */
export function markSelectedPrayers(modules, office, uuids) {
  const count = new Set(
    (uuids || []).filter(
      (uuid) => uuid && !ADDITIONAL_PRAYERS.some((p) => p.uuid === uuid)
    )
  ).size;
  if (!count || !Array.isArray(modules)) return modules;
  const name = office === 'compline' ? 'Prayers' : 'Additional Collects';
  const title = ['morning_prayer', 'evening_prayer'].includes(office)
    ? 'heading'
    : 'subheading';
  return modules.map((module) => {
    if (module.name !== name) return module;
    const titles = module.lines
      .map((line, index) => (line.line_type === title ? index : -1))
      .filter((index) => index >= 0);
    // Fewer than were asked for: not the lines this expects.
    if (titles.length < count) return module;
    const first = titles[titles.length - count];
    const from =
      module.lines[first - 1]?.line_type === 'spacer' ? first - 1 : first;
    return {
      ...module,
      lines: module.lines.map((line, index) =>
        index >= from && line.line_type !== 'rubric'
          ? { ...line, selected: true }
          : line
      ),
    };
  });
}

const rubric = (content) => ({ line_type: 'rubric', content });

// The rubric at the Litany's own ending also opens its closing prayers, so it
// is divided, for the intercessions to stand between.
const LITANY_ENDINGS = [
  [
    /^The Officiant may add other prayers, and (?=may end the Litany)/,
    'The Officiant may add other prayers.',
    'The Officiant ',
  ],
  [
    /^El Oficiante puede agregar otras oraciones y (?=puede terminar)/,
    'El Oficiante puede agregar otras oraciones.',
    'El Oficiante ',
  ],
];

// The Litany's lines with a rubric for other prayers after the line at `line`
// (-1 for the end). The Supplication has none of its own, so it takes the words
// of the Litany's other ending.
function litanyWithRubric(lines, line) {
  const at = line === -1 ? lines.length : line + 1;
  const next = lines[at];
  const ending =
    next && LITANY_ENDINGS.find(([test]) => test.test(next.content));
  if (ending) {
    const [test, invitation, rest] = ending;
    return [
      ...lines.slice(0, at),
      rubric(invitation),
      { ...next, content: next.content.replace(test, rest) },
      ...lines.slice(at + 1),
    ];
  }
  const spanish = lines.some((l) =>
    /^La (Súplica|Gran Letanía)/.test(String(l.content).trim())
  );
  return [
    ...lines.slice(0, at),
    rubric(LITANY_ENDINGS[spanish ? 1 : 0][1]),
    ...lines.slice(at),
  ];
}

/**
 * The modules to draw, with the added prayers moved below the rubric, and
 * where the rest goes: `module`, the index of the section (-1 when the office
 * has none), and in it `cycles` and `list`, the indexes of the lines that the
 * cycles of prayer and the reader's list follow, counted without the audio's
 * speaker lines (-1 for the end of an empty section).
 */
export function arrangeIntercessions(modules) {
  const all = Array.isArray(modules) ? modules : [];
  const selected = all
    .flatMap((module) => module.lines || [])
    .filter((line) => line.selected && line.line_type !== 'spacer')
    // Set as the cycles are, under the section's heading.
    .map((line) =>
      line.line_type === 'heading' ? { ...line, line_type: 'subheading' } : line
    );
  const others = selected.length
    ? all.map((module) => ({
        ...module,
        lines: (module.lines || []).filter((line) => !line.selected),
      }))
    : all;
  const place = intercessionsPlace(others);
  if (place.module === -1) {
    return { modules: all, module: -1, cycles: -1, list: -1 };
  }
  const section = others[place.module];
  let lines = section.lines || [];
  let after = place.line;
  if (isLitany(section)) {
    // It has nothing for the audio only after its opening.
    const shown = spoken(lines);
    const before = after === -1 ? -1 : lines.indexOf(shown[after]);
    lines = litanyWithRubric(lines, before);
    after = after === -1 ? shown.length : after + 1;
  } else if (after === -1) {
    after = spoken(lines).length - 1;
  }
  const at =
    after === -1 ? lines.length : lines.indexOf(spoken(lines)[after]) + 1;
  return {
    modules: others.map((module, index) =>
      index === place.module
        ? {
            ...module,
            lines: [...lines.slice(0, at), ...selected, ...lines.slice(at)],
          }
        : module
    ),
    module: place.module,
    cycles: after,
    list: after + selected.length,
  };
}
