import { mergeOrganNotes, strike } from './organ';
// Sounding pitches. Canticle formulas sound in the key they are written in.
// The short responses are written in C major (no key signature). Negative
// values mark a recitation. The sample illustrates pitch, not the free
// rhythm of sung speech.
import { shallowRef } from 'vue';
import { pattern, pitches } from './repertoire';
import { musicPrefs } from './settings';
const song = (id) => pitches(pattern(id, musicPrefs));
const pre = [
  [[-72], [-72, 74, 71, 72]],
  [
    [72, -72, 74, -72],
    [-72, 69, 71, -72],
  ],
  [[-72], [-72, 74, 76, -72, 0, 71, 72]],
  [
    [-72, 74],
    [-72, 71, -72],
  ],
];
const kyrie = [72, 74, 76, 74, 72, 71, 72];
export const tunes = {
  merbecke: [-72, 69, 71],
  rise: [-65, 67],
  fall: [-65, 62],
  'easter-call': [-72, 0, -72, 69, 71],
  'easter-reply': [-72, 0, 72, 74, 71, 72],
  'call-easter': [-72, 69, 71, 0, -72],
  'reply-easter': [72, 74, 71, 72, 0, -72],
  simple: [-65, 67, 0, -65, 62],

  father: [-69],
  unison: [-72],
  amen: [-72],
  pray: [69, 67, 69],
  'sal-pray': [-72],
  'grace-leader': [-72, 76, 74, 72],
  grace: [-72, 76, 74, 72],
  kyrie: [...kyrie, 0, 74, 76, 77, 76, 74, 72, 74, 0, ...kyrie],
};
function pair(id, [call, answer]) {
  tunes[id + '-book'] = answer;
  tunes[id + '-leader'] = call;
}
// Canticle formulas follow the common reciting note setting.
for (const id of ['mag', 'nunc', 'phos', 'champneys', 'venite'])
  Object.defineProperty(tunes, id, { enumerable: true, get: () => song(id) });
pre.forEach((notes, i) => pair('pre' + (i + 1), notes));

pair('hear', [
  [-69, 67, 69],
  [-69, 67, 69],
]);
pair('sal', [[69, -72], [-72]]);
pair('dismiss', [
  [-72, 69, 71],
  [72, 74, 71, 72],
]);
import { loadLexicon, phrase, render, sampleRate, sing } from './localSinger';
import { targetFor } from './noteMap';
export function normaliseInstrument(value) {
  return value === 'local' ? 'local' : 'organ';
}
export const instrument = shallowRef('organ');
try {
  const saved = window.localStorage.getItem('chantInstrument');
  instrument.value = normaliseInstrument(saved);
} catch {
  /* Storage may be unavailable. */
}
export function changeInstrument(value) {
  if (!['local', 'organ'].includes(value)) return;
  stop();
  const next = normaliseInstrument(value);
  instrument.value = next;
  try {
    window.localStorage.setItem('chantInstrument', next);
  } catch {
    /* Storage may be unavailable. */
  }
}
let generation = 0;
import { transpose } from './pitch';
import { watch } from 'vue';
watch(transpose, stop, { flush: 'sync' });
export const playing = shallowRef(null);
// The displayed word currently sounding: { id, start, end } in line content.
export const activeWord = shallowRef(null);
// The staff note currently sounding: { owner, group, note }.
export const activeNote = shallowRef(null);
let context,
  nodes = [],
  cueFrame = 0,
  restTimer = 0;
function clearHighlight() {
  if (cueFrame) globalThis.cancelAnimationFrame(cueFrame);
  cueFrame = 0;
  activeWord.value = null;
  activeNote.value = null;
}
// A running audio context keeps the sound hardware awake, so let it sleep once
// the last note has faded. preview() wakes it.
function finish() {
  playing.value = null;
  clearHighlight();
  globalThis.clearTimeout(restTimer);
  if (context)
    restTimer = globalThis.setTimeout(() => context.suspend?.(), 500);
}
export function stop() {
  generation++;
  finish();
  for (const osc of nodes) {
    osc.onended = null;
    osc.stop();
  }
  nodes = [];
}
function mapWord(line, word) {
  for (const span of line.rowSpans || []) {
    if (!span.id || word.end <= span.localStart || word.start >= span.localEnd)
      continue;
    const from = Math.max(word.start, span.localStart);
    const to = Math.min(word.end, span.localEnd);
    if (to <= from) continue;
    return {
      id: span.id,
      start: span.rowStart + from - span.localStart,
      end: span.rowStart + to - span.localStart,
    };
  }
  return null;
}
// Turn the words and their underlay into organ notes and word cues, using
// the same phrase timing as the on-device voice. Notes of equal sounding
// pitch are merged across syllable boundaries; real pauses stay silent.
export function buildPlan(lines, offset, pad) {
  const cues = [],
    noteCues = [],
    raw = [];
  let time = 0;
  const count = lines.length;
  for (const [index, line] of lines.entries()) {
    const events = phrase(line.text, line.notes, offset, line);
    let total = 0;
    const vowels = [];
    const noteStart = noteCues.length;
    for (const event of events) {
      const at = time + event.at;
      if (event.vowel) {
        vowels.push({ at, midi: event.midi });
        const noteTarget = targetFor(event.source, line.noteMap);
        if (noteTarget) noteCues.push({ time: at, target: noteTarget });
        if (!event.joined && event.word) {
          const target = mapWord(line, event.word);
          if (target) cues.push({ time: at, ...target });
        }
      }
      total += event.size;
    }
    const lineEnd = time + total / sampleRate;
    // Hold the sounding pitch across the whole phrase: consonants before the
    // first vowel take its pitch, and pitch changes happen at vowel onsets
    // (including a second pitch inside a slur).
    if (vowels.length) {
      let start = time,
        midi = vowels[0].midi;
      for (const vowel of vowels.slice(1)) {
        if (vowel.midi !== midi) {
          raw.push({ midi, start, end: vowel.at });
          start = vowel.at;
          midi = vowel.midi;
        }
      }
      raw.push({ midi, start, end: lineEnd });
    }
    if (noteCues.length > noteStart)
      noteCues.push({ time: lineEnd, target: null });
    time =
      lineEnd + pad / sampleRate + (index % 2 || count === 3 ? 0.32 : 0.11);
  }
  return { cues, notes: mergeOrganNotes(raw), noteCues, end: time };
}
function startCues(cues, end, token, base, noteCues = [], owner = null) {
  clearHighlight();
  if (!cues.length && !noteCues.length) return;
  let index = -1,
    noteIndex = -1;
  const stopAt = base + end;
  const tick = () => {
    if (token !== generation) return;
    const now = context.currentTime;
    if (now > stopAt) {
      activeWord.value = null;
      activeNote.value = null;
      cueFrame = 0;
      return;
    }
    while (index + 1 < cues.length && base + cues[index + 1].time <= now)
      index++;
    if (index >= 0) {
      const cue = cues[index],
        current = activeWord.value;
      if (
        !current ||
        current.id !== cue.id ||
        current.start !== cue.start ||
        current.end !== cue.end
      )
        activeWord.value = { id: cue.id, start: cue.start, end: cue.end };
    }
    while (
      noteIndex + 1 < noteCues.length &&
      base + noteCues[noteIndex + 1].time <= now
    )
      noteIndex++;
    if (noteIndex >= 0) {
      const target = noteCues[noteIndex].target,
        current = activeNote.value;
      if (!target) {
        if (current) activeNote.value = null;
      } else if (
        !current ||
        current.owner !== owner ||
        current.group !== target.group ||
        current.note !== target.note
      ) {
        activeNote.value = {
          owner,
          group: target.group,
          note: target.note,
        };
      }
    }
    cueFrame = globalThis.requestAnimationFrame(tick);
  };
  cueFrame = globalThis.requestAnimationFrame(tick);
}
// Play the notes in order, creating only a few ahead of the one sounding: a
// long canticle has over a hundred.
const NOTES_AHEAD = 8;
function playNotes(notes, token) {
  let next = 0;
  const schedule = () => {
    if (next >= notes.length) return;
    const index = next++;
    const { midi, start, end } = notes[index];
    const node = strike(context, context.destination, midi, start, end - start);
    nodes.push(node);
    node.onended = () => {
      if (token !== generation) return;
      nodes.splice(nodes.indexOf(node), 1);
      if (index < notes.length - 1) return schedule();
      finish();
    };
  };
  for (let i = 0; i < NOTES_AHEAD; i++) schedule();
}
export async function preview(id, owner, melody = tunes[id], localLines) {
  const wasPlaying = playing.value === owner;
  stop();
  if (wasPlaying) return;
  const token = generation;
  playing.value = owner;
  try {
    globalThis.clearTimeout(restTimer);
    context ||= new (window.AudioContext || window.webkitAudioContext)();
    // Start the audio within the tap itself, as Safari requires.
    const resumed = context.resume();
    // Without the pronunciations, play the melody alone.
    const pointed =
      localLines?.length &&
      (await loadLexicon().then(
        () => true,
        () => false
      ));
    await resumed;
    if (token !== generation) return;
    const offset = transpose.value;
    if (pointed) {
      if (instrument.value === 'local') {
        // Making the first line's sound can take a while on a slow device. Do
        // it before choosing when to start, so the highlighting keeps time.
        const [line] = localLines;
        const first = render(phrase(line.text, line.notes, offset, line));
        await new Promise((resolve) => globalThis.setTimeout(resolve));
        if (token !== generation) return;
        const base = context.currentTime + 0.07;
        const plan = buildPlan(localLines, offset + 12, 1600);
        startCues(plan.cues, plan.end, token, base, plan.noteCues, owner);
        sing(
          context,
          localLines,
          offset,
          nodes,
          () => token === generation,
          () => {
            if (token === generation) finish();
          },
          base,
          first
        );
        return;
      }
      // Organ: follow the pointed syllables, holding repeated pitches.
      const plan = buildPlan(localLines, offset + 12, 0);
      const sounding = plan.notes.filter((note) => note.midi);
      if (sounding.length) {
        const base = context.currentTime + 0.06;
        playNotes(
          sounding.map(({ midi, start, end }) => ({
            midi: Math.abs(midi),
            start: base + start,
            end: base + end,
          })),
          token
        );
        startCues(plan.cues, plan.end, token, base, plan.noteCues, owner);
        return;
      }
    }
    // Fallback for a melody without syllable data: play its notes in order.
    const notes = melody.map((n) => Math.sign(n) * (Math.abs(n) + offset));
    const base = context.currentTime + 0.08;
    let t = base;
    const raw = [];
    notes.forEach((note, i) => {
      if (!note) {
        t += 0.28;
        return;
      }
      const length = note < 0 ? 1.05 : !notes[i + 1] ? 0.72 : 0.42;
      raw.push({ midi: Math.abs(note), start: t, end: t + length });
      t += length;
    });
    const merged = mergeOrganNotes(raw);
    if (merged.length) playNotes(merged, token);
    else finish();
  } catch (e) {
    if (token !== generation) return;
    stop();
    throw e;
  }
}
