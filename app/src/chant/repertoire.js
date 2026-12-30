// Each group is one syllable. The first pitch of a half is its recitation.
// ! marks a departure or accent, ? an optional pitch, n a natural.
export const songs = [
  ['Venite', 'venite'],
  ['Jubilate', 'jubilate'],
  ['Pascha nostrum', 'paschanostrum'],
  ['Phos hilaron', 'phoshilaron'],
  ['Te Deum laudamus', 'tedeum'],
  ['Benedictus es, Domine', 'benedictusesdomine'],
  ['Benedictus', 'benedictus'],
  ['Magnificat', 'magnificat'],
  ['Nunc dimittis', 'nuncdimittis'],
  ['Magna et mirabilia', 'magnaetmirabilia'],
  ['Surge, illuminare', 'surgeilluminare'],
  ['Kyrie Pantokrator', 'kyriepantokrator'],
  ['Quaerite Dominum', 'quaeritedominum'],
  ['Cantemus Domino', 'cantemusdomino'],
  ['Dignus es', 'dignuses'],
  ['Cantate Domino', 'cantatedomino'],
  ['Ecce, Deus', 'eccedeus'],
  ['Deus misereatur', 'deusmisereatur'],
  ['Benedicite, omnia opera Domini', 'benedicite'],
  ['Gloria in excelsis', 'gloriainexcelsis'],
];
export const books = { mixed: 'Historic settings', plainsong: 'Plainsong' };
// Cadences from the Gregorian models in site/psalter/chant/tones.py
// (_TONE_SOURCES, without intonations). Optional returns accommodate speech.
export const catalog = {
  venite: ['1916 · C6 Goodson', 0, 'G !c B A', 'A !d c c B c'],
  mag: ['1916 · C30 Elvey', -2, 'B !d c B', 'G !A B B A B'],
  nunc: ['1916 · C54 Anonymous', -1, 'F !A B c', 'B !G F F E F'],
  champneys: ['1916 · C26 Champneys', 1, 'B !G c A', 'd !c A G F G'],
  phos: ['1917 · Sebaste · Stainer adapted', -3, 'G !A B G', 'c !B E G F F'],
  // Soprano lines read from the 1940 and 1916 hymnal scans; see the app README.
  te: ['1940 · 613A Monk', -2, 'B !D E F', 'G !A B B A B'],
  ben: ['1940 · 640 Novello', -4, 'A !c B A', 'A !F d c B A'],
  turton: ['1940 · 623 Turton', 1, 'B !A F G', 'E !F G A A G'],
  humphreys: ['1916 · C65 Humphreys', 0, 'c !c c B', 'B !c c c B c'],
  jones: ['1916 · C58 Jones', 2, 'A !G F E', 'B !c d F E D'],
  'I.g': ['Tone I.g', -1, 'A !B ?A !G A', 'A !G F !GA ?G G'],
  'II.D': ['Tone II.D', 1, 'G !A ?G G', 'G !F !D ?E E'],
  'III.b': ['Tone III.b', 0, 'c !d ?c !BA c', 'c !A !c ?c B'],
  'IV.g': ['Tone IV.g', 0, 'A !G A !B ?A A', 'A !A ?G G'],
  'V.a': ['Tone V.a', 0, 'c !d ?c c', 'c !d ?B !c ?A A'],
  'VI.F': ['Tone VI.F', -1, 'A !B ?A !G A', 'A !F GA !G ?F F'],
  'VII.b': ['Tone VII.b', 1, 'A !c ?B !A ?B B', 'A !B ?A !G ?G F'],
  'VIII.G': ['Tone VIII.G', 0, 'c !d ?c c', 'c !B c !A ?G G'],
};
export const psalmModes = Object.keys(catalog).filter((k) => k.includes('.'));
export function cycleTone(number) {
  return psalmModes[(number - 1) % psalmModes.length] || psalmModes[0];
}
export const preferred = {
  venite: 'venite',
  jubilate: 'champneys',
  magnificat: 'mag',
  nuncdimittis: 'nunc',
  phoshilaron: 'phos',
  tedeum: 'te',
  benedictus: 'ben',
  benedictusesdomine: 'turton',
  paschanostrum: 'humphreys',
  deusmisereatur: 'jones',
};
// Editorial choices for each song, not attributions to modern editions.
const defaults = {
  venite: 'II.D',
  jubilate: 'VII.b',
  paschanostrum: 'I.g',
  phoshilaron: 'VI.F',
  tedeum: 'VIII.G',
  benedictusesdomine: 'VIII.G',
  benedictus: 'VII.b',
  magnificat: 'VIII.G',
  nuncdimittis: 'IV.g',
  magnaetmirabilia: 'I.g',
  surgeilluminare: 'V.a',
  kyriepantokrator: 'III.b',
  quaeritedominum: 'II.D',
  cantemusdomino: 'I.g',
  dignuses: 'VIII.G',
  cantatedomino: 'VI.F',
  eccedeus: 'III.b',
  deusmisereatur: 'IV.g',
  benedicite: 'IV.g',
  gloriainexcelsis: 'V.a',
};
export function choices(id) {
  return preferred[id] ? [preferred[id], defaults[id]] : [defaults[id]];
}
export function selection(id, options = {}) {
  const pick = options.overrides?.[id];
  return choices(id).includes(pick)
    ? pick
    : options.book === 'plainsong'
      ? defaults[id]
      : choices(id)[0];
}
// Each chant formula as printed, in the key it is written in.
const SCALE = [0, 2, 4, 5, 7, 9, 11];
// The pitch a note's letter takes under a key signature.
function spelled(step, key) {
  const degree = ((step % 7) + 7) % 7,
    letter = 'CDEFGAB'[degree];
  const delta =
    key > 0
      ? Number('FCGDAEB'.slice(0, key).includes(letter))
      : -Number('BEADGCF'.slice(0, -key).includes(letter));
  return 60 + 12 * Math.floor(step / 7) + SCALE[degree] + delta;
}
export function written(id) {
  const [name, key, a, b] = catalog[id];
  const half = (s) =>
    s.split(' ').map((t, i) => ({
      recite: i === 0,
      cue: t.includes('!'),
      optional: t.includes('?'),
      natural: t.includes('n'),
      sharp: t.includes('#'),
      notes: [...t.replace(/[!?n#]/g, '')].map((letter) => {
        const step = 'CDEFGABcd'.indexOf(letter);
        const midi = t.includes('#')
          ? spelled(step, 0) + 1
          : t.includes('n')
            ? spelled(step, 0)
            : spelled(step, key);
        return { step, midi };
      }),
    }));
  return { name, key, halves: [half(a), half(b)] };
}
// With the common reciting note on (the default), every chant is sung with
// its first recitation on C, the pitch of the C response settings. Each moves by
// whole scale steps, so it keeps its shape and is spelled in the key that puts
// that recitation on C. A chant that would then climb above F at the top of
// the staff recites on the C an octave lower. Turned off, each chant keeps its
// printed key.
export const RECITE = 72;
export const HIGHEST = 77;
export function pattern(id, options = {}) {
  const score = written(id);
  if (options.commonRecitation === false) return score;
  const first = score.halves[0][0].notes[0];
  let shift = RECITE - first.midi,
    lift = 7 - first.step;
  const top = Math.max(
    ...score.halves.flat().flatMap((g) => g.notes.map((n) => n.midi))
  );
  if (top + shift > HIGHEST) {
    shift -= 12;
    lift -= 7;
  }
  let key = (((score.key + 7 * shift) % 12) + 12) % 12;
  if (key > 1) key -= 12;
  const halves = score.halves.map((half) =>
    half.map((group) => {
      const notes = group.notes.map((n) => ({
        step: n.step + lift,
        midi: n.midi + shift,
      }));
      const off = notes.map((n) => n.midi - spelled(n.step, key));
      return {
        ...group,
        natural: notes.some((n, i) => off[i] && n.midi === spelled(n.step, 0)),
        sharp: notes.some(
          (n, i) => off[i] && n.midi === spelled(n.step, 0) + 1
        ),
        notes,
      };
    })
  );
  return { name: score.name, key, halves };
}
export function pitches(score) {
  return score.halves.flatMap((h, i) => [
    ...(i ? [0] : []),
    ...h
      .filter((g) => !g.optional)
      .flatMap((g) => g.notes.map((n) => (g.recite ? -n.midi : n.midi))),
  ]);
}
