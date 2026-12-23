// Negative MIDI numbers are recitations. Zero divides phrases.
// Hopkins, Temple Church Choral Service Book, 2nd ed., pp. 43–47.
// Reduce to the minister and upper voice. The first exchange is on middle
// C in print, the minister an octave lower. The next three centre on G.
const ferial = {
  'pre1-leader': [-60],
  'pre1-book': [-60, 62, 62, 60],
  'pre2-leader': [64, -67, 69, -67],
  'pre2-book': [-67, 69, 67, -67],
  'pre3-leader': [-67],
  'pre3-book': [-67, 66, 67, -67, 0, 66, 67],
  'pre4-leader': [-67, 69],
  'pre4-book': [-67, 64, -62],
  'sal-leader': [-67],
  'sal-book': [-67],
  'sal-pray': [-67],
  amen: [66, 67],
};
const lord = [72, 72, 72, 72, 72, 69, 71];
const christ = Array(7).fill(72);
const merbeckeKyrie = [...lord, 0, ...christ, 0, ...lord];
const plainKyrie = [...christ, 0, ...christ, 0, ...christ];
const plain = 'Monotone in C';
const hop = 'Hopkins · 1869 print';
const historicKyrie = [
  71, 69, 67, 67, 67, 66, 67, 0, 71, 72, 71, 69, 67, 69, 71, 0, 71, 69, 67, 67,
  67, 66, 67,
];
const benedicamus = {
  'dismiss-leader': [-69, 65, 69],
  'dismiss-book': [67, 64, 62, 60],
  'easter-call': [-69, 0, -69, 65, 69],
  'call-easter': [-69, 65, 69, 0, -69],
  'easter-reply': [-67, 0, 67, 64, 62, 60],
  'reply-easter': [67, 64, 62, 60, 0, -60],
};
export const defaults = {
  preces: 'ferial',
  kyrie: 'elhb',
  sal: 'merbecke',
  dismiss: 'elhb',
  grace: 'early',
  collect: 'collect',
};
export const officeLabels = {
  suffrages: 'After Merbecke · 1550',
  preces: 'Practice · C',
  kyrie: 'Practice · C',
  dismiss: 'Practice · C',
  grace: 'Practice · C',
  collect: 'Simple rise',
  sal: 'Office · C',
};

const mer = 'Merbecke · 1550';
const historic = { ferial: hop, centred: 'Hopkins · centred on C' };
export const responseGroups = [
  ['preces', 'Opening Preces', { ...historic, plain }],
  ['sal', 'Salutation and Let us pray', { merbecke: mer, ferial: hop, plain }],
  ['kyrie', 'Kyrie', { elhb: 'Lutheran · 1912 · G', merbecke: mer, plain }],
  ['suffrages', 'Suffrages', { ...historic, plain }],
  ['hear', 'O Lord, hear our prayer', { plain }],
  ['verses', 'Other versicles and lesson responses', { plain }],
  [
    'dismiss',
    'Dismissal and Easter Alleluias',
    { elhb: '1912 reply · adapted call', plain },
  ],
  ['grace', 'The Grace', { early: 'Project setting · G', plain }],
  ['collect', 'Collect tone', { collect: 'Traditional · B♭', plain }],
  ['amen', 'Amen', { merbecke: mer, ...historic, plain }],
];
export function readResponses(saved) {
  const result = {};
  for (const [key, , choices] of responseGroups)
    if (
      typeof saved?.[key] === 'string' &&
      (Object.hasOwn(choices, saved[key]) || saved[key] === 'office')
    )
      result[key] = saved[key];
  return result;
}
export function kyrieNotes(choice, fallback) {
  if (!choice || choice === 'elhb') return historicKyrie;
  if (choice === 'merbecke') return merbeckeKyrie;
  if (choice === 'plain') return plainKyrie;
  return fallback;
}
export function groupOf(id) {
  if (/^pre[1-4]-/.test(id)) return 'preces';
  if (id === 'merbecke') return 'suffrages';
  if (id === 'pray') return 'hear';
  if (['rise', 'fall'].includes(id)) return 'verses';
  if (id.includes('easter')) return 'dismiss';
  return id.split('-')[0];
}
export function setting(row, choices) {
  const id = row.score,
    group = groupOf(id);
  const choice = choices?.[group] || defaults[group];
  if (
    !choice ||
    !responseGroups.some(
      ([key, , options]) => key === group && Object.hasOwn(options, choice)
    )
  )
    return;
  if (choice === 'elhb')
    return {
      notes: benedicamus[id],
      label: 'Benedicamus · 1912 reply with editorial call',
    };
  if (choice === 'early')
    return { notes: [-67, 71, 69, 67], label: 'Grace · G', key: 1 };
  if (choice === 'plain') return { notes: [-72], label: plain, ticks: [0] };
  if (choice === 'merbecke') {
    if (id === 'amen') return { notes: [72, 72], label: mer, ticks: [0] };
    if (id === 'sal-pray') return { notes: [-72], label: mer, ticks: [0] };
    return { notes: [69, -72], label: mer, ticks: [1] };
  }
  // Hopkins pp. 46–47. Repeated G belongs to the recitation. The
  // answer drops to E on the last syllable, or on “ri” in inheritance.
  const original =
    group === 'suffrages'
      ? row.line_type === 'leader_dialogue'
        ? [-67, 64, 66]
        : [-67, 64]
      : ferial[id];
  if (!original) return;
  // The centred version recites every exchange on the C above middle C.
  const lift = choice === 'centred' ? (id.startsWith('pre1') ? 12 : 5) : 0;
  const notes = original.map((n) => n + Math.sign(n) * lift);
  return {
    notes,
    label: historic[choice],
    key: choice === 'ferial' ? 1 : 0,
    ticks: notes.length === 1 || id === 'amen' ? [0] : undefined,
  };
}
