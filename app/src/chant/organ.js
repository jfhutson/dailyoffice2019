// A gentle, sustained church organ (soft 8-foot diapason/flute) built from
// local Web Audio oscillators. No samples or external service are needed.
// The strength of each harmonic, from the first (index 0 is unused).
const HARMONICS = [0, 0.55, 0.22, 0.075, 0.055, 0, 0.02];
const PEAK = 0.22;
const ATTACK = 0.06;
const RELEASE = 0.16;
const EPSILON = 1e-6;

export function loadOrgan() {
  return Promise.resolve();
}

// Join consecutive sounding notes of the same pitch into one held note.
// A rest, breath or phrase break leaves a gap, so those notes stay separate.
export function mergeOrganNotes(notes, tolerance = EPSILON) {
  const merged = [];
  for (const note of notes) {
    if (!note || !(note.end > note.start)) continue;
    const last = merged.at(-1);
    if (
      last &&
      last.midi === note.midi &&
      Math.abs(note.start - last.end) <= tolerance
    ) {
      last.end = Math.max(last.end, note.end);
    } else {
      merged.push({ ...note });
    }
  }
  return merged;
}

// One waveform holds every harmonic, so a note needs a single oscillator.
const waves = new WeakMap();
function organWave(context) {
  if (!waves.has(context))
    waves.set(
      context,
      context.createPeriodicWave(
        new Float32Array(HARMONICS.length),
        new Float32Array(HARMONICS),
        { disableNormalization: true }
      )
    );
  return waves.get(context);
}

// Schedule one sustained organ note from `at` for `duration` seconds.
export function strike(context, output, midi, at, duration) {
  const frequency = 440 * 2 ** ((midi - 69) / 12);
  const noteEnd = at + Math.max(0.04, duration);
  const attackEnd = Math.min(at + ATTACK, noteEnd);
  const gain = context.createGain();
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(PEAK, attackEnd);
  gain.gain.setValueAtTime(PEAK, Math.max(attackEnd, noteEnd));
  gain.gain.exponentialRampToValueAtTime(0.0001, noteEnd + RELEASE);
  gain.connect(output);

  const osc = context.createOscillator();
  osc.setPeriodicWave(organWave(context));
  osc.frequency.setValueAtTime(frequency, at);
  osc.connect(gain);
  osc.start(at);
  osc.stop(noteEnd + RELEASE + 0.02);
  let stopped = false;
  // The loudness the envelope above has reached at a given time.
  const levelAt = (time) => {
    if (time < attackEnd) return (PEAK * (time - at)) / (attackEnd - at);
    if (time < noteEnd) return PEAK;
    return PEAK * (0.0001 / PEAK) ** Math.min(1, (time - noteEnd) / RELEASE);
  };
  return {
    get onended() {
      return osc.onended;
    },
    set onended(handler) {
      osc.onended = handler;
    },
    stop(when = context.currentTime) {
      if (stopped) return;
      stopped = true;
      // A note that has not begun yet is cancelled completely.
      if (when < at) {
        try {
          osc.stop(at);
        } catch {
          // Already stopped or ended.
        }
        return;
      }
      try {
        // Cancelling alone would jump back to the last value set: a click.
        gain.gain.cancelScheduledValues(when);
        gain.gain.setValueAtTime(levelAt(when), when);
        gain.gain.setTargetAtTime(0.0001, when, 0.012);
      } catch {
        // Some older Web Audio implementations lack these methods.
      }
      try {
        osc.stop(when + 0.05);
      } catch {
        // Already stopped or ended.
      }
    },
  };
}
