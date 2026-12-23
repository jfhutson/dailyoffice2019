/*
  TEST SITE ONLY. When each psalm is prayed is a server feature
  (api/v1/psalms/cycles/, site/office/psalm_cycles.py), but the test site talks
  to the live server, which doesn't have it yet. Until it does, this stands in
  with a saved answer. A cycle the server sends is used in place of the saved
  one, so this gives way cycle by cycle.

  src/data/psalmCyclesFallback.json is the answer of a server running this
  branch. To make it again, save http://127.0.0.1:8000/api/v1/psalms/cycles/
  there.
*/
import saved from '@/data/psalmCyclesFallback.json';

export function addMissingCycles(cycles) {
  const sent = new Set(cycles.map(({ key }) => key));
  return [...cycles, ...saved.filter(({ key }) => !sent.has(key))];
}
