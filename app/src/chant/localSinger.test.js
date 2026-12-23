import { beforeAll, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import {
  loadLexicon,
  phrase,
  render,
  sampleRate,
  sing,
  underlay,
} from './localSinger';
import { prepare } from './music';
import { tunes } from './player';

beforeAll(loadLexicon);

it('sings one note per Kyrie vowel and changes pitch without changing duration', () => {
  const notes = tunes.kyrie.slice(0, 7);
  const line = 'Lord, have mercy upon us.';
  const sound = render(phrase(line, notes));
  expect(sound.every(Number.isFinite)).toBe(true);
  expect(sound.some((x) => Math.abs(x) > 0.05)).toBe(true);
  const shifted = render(phrase(line, notes, -5));
  expect(shifted.length).toBe(sound.length);
  expect(shifted[4000]).not.toEqual(sound[4000]);
});
it('streams two half-verses at a time and stops on cancellation', () => {
  const nodes = [];
  let active = true;
  const ctx = {
    currentTime: 1,
    createBuffer: (_, n) => ({ duration: n / sampleRate, copyToChannel() {} }),
    createBufferSource: () => ({ connect() {}, start() {} }),
  };
  sing(
    ctx,
    Array(9).fill({ text: 'O Lord', notes: [-65, 62] }),
    0,
    nodes,
    () => active,
    () => {}
  );
  expect(nodes.length).toBe(2);
  const second = nodes[1];
  nodes[0].onended();
  expect(nodes[0]).toBe(second);
  expect(nodes.length).toBe(2);
  active = false;
  second.onended();
  expect(nodes[0]).toBe(second);
});
it('keeps the last half and stops before the Gloria', () => {
  const lines = [
    { preface: 1, content: 'O God, *' },
    { content: 'my heart is fixed.' },
    { content: 'Glory be to the Father' },
  ].map((l) => ({ ...l, line_type: 'leader' }));
  const module = { name: 'Psalms', lines };
  expect(
    prepare([module], 'leader')[0].lines[0].localLines.map((l) => l.notes)
  ).toEqual([
    [-65, 67],
    [-65, 62],
  ]);
  expect(
    prepare([module], 'leader', { gregorian: true })[0].lines[0].localLines
  ).toBeDefined();
});
it('maps each sung syllable back to its word for singalong highlighting', () => {
  const line = { text: 'Praise the Lord.', notes: [-67, 72, 71] };
  const events = phrase(line.text, line.notes, 0, line);
  const words = [];
  for (const event of events)
    if (event.vowel && !event.joined && event.word)
      words.push(line.text.slice(event.word.start, event.word.end));
  expect(words).toEqual(['Praise', 'the', 'Lord']);
  expect(events[0].at).toBe(0);
  expect(events.every((event) => Number.isFinite(event.at))).toBe(true);
});
it.runIf(process.env.PSALMS)(
  'covers all psalm half verses in both translations',
  () => {
    const data = JSON.parse(readFileSync(process.env.PSALMS));
    expect(data.length).toBe(150);
    for (const ps of data)
      for (const row of ps.verses)
        for (const [field, s] of Object.entries(row)) {
          if (field.includes('half') && s?.trim())
            phrase(s, [-65, field.startsWith('first') ? 67 : 62]);
        }
  }
);
it.runIf(process.env.OFFICE_DIR)(
  'sings every staff of the real offices exactly as drawn',
  () => {
    const changes = (pitches) =>
      pitches.map(Math.abs).filter((p, i, all) => p && p !== all[i - 1]);
    for (const file of readdirSync(process.env.OFFICE_DIR)) {
      const { modules } = JSON.parse(
        readFileSync(process.env.OFFICE_DIR + '/' + file, 'utf8')
      );
      for (const options of [{}, { gregorian: true }])
        for (const line of prepare(modules, 'leader', options)
          .flatMap((module) => module.lines)
          .flatMap((row) => row.localLines || []))
          expect(
            changes(underlay(line).groups.flat()),
            file + ': ' + line.text
          ).toEqual(changes(line.notes.flat()));
    }
  }
);
