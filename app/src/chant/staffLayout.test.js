import { expect, it } from 'vitest';
import { tunes } from './player';
import { pattern, catalog, pitches } from './repertoire';
import { staffLayout, staffWidth, responseScore } from './staffLayout';
it('preserves pitches, recitations and bar lines', () => {
  for (const [id, notes] of Object.entries(tunes)) {
    if (['kyrie', 'repeat'].includes(id)) continue;
    const score = responseScore(id, notes, id);
    expect(pitches(score)).toEqual(notes);
    expect(score.key).toBe(0);
    const { groups, bars } = staffLayout(score);
    expect(bars).toHaveLength(notes.filter((n) => !n).length);
    for (const g of groups) expect(g.notes[0].step).toBeGreaterThanOrEqual(-1);
  }
});
it('shortens the staff without enlarging notes', () => {
  const render = (id) => staffLayout(responseScore(id, tunes[id], id));
  const layouts = ['pre1-leader', 'pre4-leader', 'grace', 'pre3-book'].map(
    render
  );
  expect(layouts.map((l) => l.width)).toEqual([135, 181, 273, 403]);
  for (const l of layouts) {
    expect(l.groups[0].notes[0].y).toBe(41);
    expect((parseFloat(staffWidth(l.width)) * 40) / l.width).toBeCloseTo(1.6);
  }
  expect(
    render('simple')
      .groups.filter((g) => g.cue)
      .map((g) => g.notes[0].midi)
  ).toEqual([67, 62]);
});
it('keeps grouped notes clear of bars and aligned with cues', () => {
  for (const key of Object.keys(catalog)) {
    const { width, groups, bars } = staffLayout(pattern(key));
    for (const g of groups) {
      const first = g.notes[0],
        last = g.notes.at(-1);
      expect((first.x + last.x) / 2).toEqual(g.x);
      expect(first.x).toBeGreaterThan(48);
      expect(last.x).toBeLessThan(width - 12);
      for (const bar of bars)
        expect(first.x > bar + 10 || last.x < bar - 10).toBe(true);
    }
  }
});
