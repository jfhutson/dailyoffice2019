import { beforeAll, it, expect } from 'vitest';
import { prepare } from './music';
import { loadLexicon, underlay, phrase } from './localSinger';
import { psalmModes } from './repertoire';

beforeAll(loadLexicon);
function pair(a, b, name = 'Preces') {
  return prepare(
    [
      {
        name,
        lines: [
          { line_type: 'heading', content: name },
          { line_type: 'leader_dialogue', content: a },
          { line_type: 'congregation_dialogue', content: b },
        ],
      },
    ],
    'leader'
  )[0]
    .lines.slice(1)
    .map((l) => l.localLines[0]);
}
it('starts the opening cadence on claim, and the next pair on God, speed and haste', () => {
  const [, answer] = pair(
    'O Lord, open our lips;',
    'And our mouth shall proclaim your praise.'
  );
  expect([...underlay(answer).emphasis]).toEqual([5]);
  expect(underlay(answer).groups.slice(-3)).toEqual([[62], [62], [60]]);
  const [lead, people] = pair(
    'O God, make speed to save us;',
    'O Lord, make haste to help us.'
  );
  expect([...underlay(lead).emphasis]).toEqual([1, 3]);
  expect([...underlay(people).emphasis]).toEqual([3]);
  expect(underlay(lead).groups.flat()).toEqual([64, 67, 67, 69, 67, 67, 67]);
});
it.each([
  'And grant us your salvation.',
  'And bless your inheritance.',
  'And defend us by your mighty power.',
  'Let not the needy, O Lord, be forgotten.',
])('keeps each cadence syllable on its own pitch in %s', (s) => {
  const [, line] = pair('O Lord, show your mercy upon us;', s, 'Suffrages');
  const { groups, emphasis } = underlay(line);
  expect(groups.slice(-2)).toEqual([[69], [71]]);
  expect([...emphasis]).toEqual([groups.length - 2]);
});
it('follows the Venite underline and does not move a cue when the preceding text varies', () => {
  const line = {
    text: 'O come, let us sing unto the Lord',
    notes: [-67, 72, 71, 71, 69],
    anchors: [
      { at: 20, group: [72], accent: true },
      { at: 22, group: [71] },
      { at: 25, group: [71] },
      { at: 29, group: [69] },
    ],
  };
  expect(underlay(line).groups.slice(-4)).toEqual([[72], [71], [71], [69]]);
  const alt = {
    ...line,
    text: 'O come, let us sing unto the Lord forever',
    notes: [-67, 72, 71, 71, 69],
  };
  expect(underlay(alt).groups[5]).toEqual([72]);
});
it('makes a slur continuous and follows its printed start', () => {
  const line = {
    text: 'O Lord',
    notes: [-67, [69, 67]],
    anchors: [{ at: 2, group: [69, 67], accent: true }],
  };
  const events = phrase(line.text, line.notes, 0, line);
  const i = events.findIndex((e) => e.continues);
  expect(events[i].midi).toBe(57);
  expect(events[i + 1]).toMatchObject({
    midi: 55,
    joined: true,
    c: events[i].c,
  });
});
it('recognizes the reshaped intonation and Gloria cadence in any key', async () => {
  const { alignDetailed } = await import('./alignment');
  for (const t of [0, 5, -7]) {
    const up = (notes) =>
      notes.map((n) => (n ? Math.sign(n) * (Math.abs(n) + t) : 0));
    expect(alignDetailed(up([64, -67, 69, -67]), 7).groups.flat()).toEqual(
      [64, 67, 67, 69, 67, 67, 67].map((n) => n + t)
    );
    expect(
      alignDetailed(up([-67, 66, 67, -67, 66, 67]), 10).groups.flat()
    ).toEqual([67, 67, 66, 67, 67, 67, 67, 67, 66, 67].map((n) => n + t));
  }
});
it('sings a slur once when the voice counts more syllables than the pointing', () => {
  const verses = ['desire', 'wicked', 'forgotten', 'dominion', 'power'];
  for (const mode of psalmModes) {
    const lines = verses.flatMap((word, i) => [
      {
        line_type: 'leader',
        preface: i + 1,
        content: `You know my ${word}; *`,
      },
      { line_type: 'leader', content: `consider, O Lord, my ${word}.` },
    ]);
    const rows = prepare([{ name: 'Psalms', lines }], 'book', {
      gregorian: true,
      mode,
    })[0].lines;
    const changes = (pitches) =>
      pitches.map(Math.abs).filter((p, i, all) => p !== all[i - 1]);
    for (const line of rows.flatMap((row) => row.localLines || []))
      expect(
        changes(underlay(line).groups.flat()),
        `${mode} ${line.text}`
      ).toEqual(changes(line.notes.flat()));
  }
});
it('starts a collect’s cadence inside a long word', () => {
  const content =
    'O God, you give us the hope of immortality: Hear us; through Jesus Christ our Lord.';
  const [line] = prepare(
    [
      {
        name: 'Additional Collects',
        lines: [
          { line_type: 'leader', content },
          { line_type: 'congregation', content: 'Amen.' },
        ],
      },
    ],
    'leader'
  )[0].lines;
  const { text, anchors } = line.localLines[0];
  expect(text.slice(anchors[0].at)).toBe('mortality:');
});
