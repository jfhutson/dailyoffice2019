import { readResponses } from './responses';
import { ref } from 'vue';
// Whose parts are pointed: the 'officiant' alone, the people alone ('book'),
// both ('leader') or neither ('off').
export const role = ref('off');
try {
  const saved = window.localStorage.getItem('officeChantRole');
  if (['leader', 'book', 'officiant'].includes(saved)) role.value = saved;
} catch {
  /* Storage may be disabled. */
}
export function choose(value) {
  role.value = value;
  try {
    window.localStorage.setItem('officeChantRole', value);
  } catch {
    /* Session only. */
  }
}
const ROLES = {
  officiant: ['officiant', 'leader'],
  people: ['book', 'leader'],
};
export const hasPart = (part) => ROLES[part].includes(role.value);
export function togglePart(part) {
  const on = (each) => hasPart(each) !== (each === part);
  if (on('officiant')) choose(on('people') ? 'leader' : 'officiant');
  else choose(on('people') ? 'book' : 'off');
}
import { reactive, watch } from 'vue';
import { books, choices, psalmModes, songs } from './repertoire';
export const musicPrefs = reactive({
  book: 'mixed',
  overrides: {},
  responses: {},
  disabled: [],
  gregorian: false,
  mode: 'auto',
  singalong: true,
  commonRecitation: true,
});
try {
  const pref = JSON.parse(
    window.localStorage.getItem('office-music-v1') || '{}'
  );
  if (Array.isArray(pref.disabled))
    musicPrefs.disabled = pref.disabled.filter(
      (key) => typeof key === 'string'
    );
  musicPrefs.responses = readResponses(pref.responses);
  if (Object.hasOwn(books, pref.book)) musicPrefs.book = pref.book;
  musicPrefs.gregorian = pref.gregorian === true;
  if (psalmModes.includes(pref.mode)) musicPrefs.mode = pref.mode;
  if (pref.singalong === false) musicPrefs.singalong = false;
  if (pref.commonRecitation === false) musicPrefs.commonRecitation = false;
  for (const [id, v] of Object.entries(pref.overrides || {}))
    if (songs.some(([, key]) => key === id) && choices(id).includes(v))
      musicPrefs.overrides[id] = v;
} catch {
  /* Storage may be unavailable. */
}
watch(musicPrefs, (p) => {
  try {
    window.localStorage.setItem('office-music-v1', JSON.stringify(p));
  } catch {
    /* Storage may be unavailable. */
  }
});
