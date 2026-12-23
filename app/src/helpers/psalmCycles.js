import axios from 'axios';
import { addMissingCycles } from '@/helpers/psalmCyclesFallback';

/*
  When each psalm is prayed
  =========================
  One request (api/v1/psalms/cycles/) holds, for every cycle of psalms the
  offices use, the days and offices each psalm is appointed for:

    [{ key, name, description,
       psalms: { "119": [{ verses: "1-32", office: "Evening Prayer",
                           days: ["Day 24"] }] } }]

  It is kept for offline use like the psalter, and held in memory here so
  moving between psalms does not ask for it again.
*/

let pending = null;

export async function loadPsalmCycles() {
  if (!pending) {
    pending = axios
      .get(`${import.meta.env.VITE_API_URL}api/v1/psalms/cycles/`)
      .then((response) => (Array.isArray(response.data) ? response.data : []))
      .then(addMissingCycles) // TEST SITE ONLY
      .catch((error) => {
        // TEST SITE ONLY (helpers/psalmCyclesFallback.js).
        const standIns = addMissingCycles([]);
        if (standIns.length) return standIns;
        pending = null;
        throw error;
      });
  }
  return pending;
}

// For tests.
export function resetPsalmCycles() {
  pending = null;
}

// Where a psalm falls in one cycle; empty when the cycle doesn't have it.
export function occasionsIn(cycle, number) {
  return cycle?.psalms?.[number] || [];
}

// The cycles that have the psalm, each with its occasions.
export function cyclesOf(cycles, number) {
  return cycles
    .map((cycle) => ({ ...cycle, occasions: occasionsIn(cycle, number) }))
    .filter((cycle) => cycle.occasions.length);
}

// "Evening Prayer, verses 1–32"; empty for a whole psalm of no one office.
export function occasionLabel({ office, verses }) {
  const range = verses.replace(/-/g, '–');
  if (!range) return office;
  return office ? `${office}, verses ${range}` : `Verses ${range}`;
}
