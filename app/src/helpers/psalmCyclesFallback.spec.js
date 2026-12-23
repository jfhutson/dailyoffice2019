// TEST SITE ONLY (see psalmCyclesFallback.js).
import axios from 'axios';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { loadPsalmCycles, occasionsIn, resetPsalmCycles } from './psalmCycles';
import { addMissingCycles } from './psalmCyclesFallback';

vi.mock('axios', () => ({ default: { get: vi.fn() } }));

const KEYS = [
  '30',
  '60',
  'sundays',
  'daily',
  '1979',
  'rec-2005',
  '1945',
  '1928',
  'aelfric',
];
const keys = (cycles) => cycles.map(({ key }) => key);

beforeEach(resetPsalmCycles);

describe('the saved psalm cycles', () => {
  it('has every psalm in the cycles that read the whole Psalter', () => {
    const cycles = addMissingCycles([]);
    ['30', '60'].forEach((key) => {
      const cycle = cycles.find((c) => c.key === key);
      for (let number = 1; number <= 150; number += 1) {
        expect(
          occasionsIn(cycle, number).length,
          `${key}: ${number}`
        ).toBeTruthy();
      }
    });
  });

  it('stands in for a server without the feature', async () => {
    axios.get.mockRejectedValue(new Error('500'));
    expect(keys(await loadPsalmCycles())).toEqual(KEYS);
  });

  it('gives way to the cycles the server sends', async () => {
    const sent = { key: '30', name: 'From the server', psalms: {} };
    axios.get.mockResolvedValue({ data: [sent] });
    const cycles = await loadPsalmCycles();
    expect(cycles[0]).toEqual(sent);
    expect(keys(cycles)).toEqual(KEYS);
  });
});
