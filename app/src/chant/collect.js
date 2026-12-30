// Relative metrum and flex, B flat at the head of the three-line stave.
// Phrase boundaries and syllable placement are editorial for 2019 prose.
export function collectTone(row, units) {
  const text = row.content;
  let stop = text.indexOf(':');
  const close =
    [
      ...text.matchAll(
        /[,;.]\s+(?=through\b|by (?:the |your )?merits|who (?:live|reign)|for (?:the |your |our )|all (?:this|these)|in (?:the |his |your )name|and all for|this we ask)/gi
      ),
    ].at(-1)?.index ?? text.lastIndexOf(';');
  // If there is no colon, use the first sufficiently long clause.
  if (stop < 0) {
    const boundary = [...text.matchAll(/[,;]\s+/g)].find(
      (m) => m.index >= 24 && m.index < (close > 0 ? close : text.length) - 15
    );
    if (boundary) stop = boundary.index;
  }
  const cuts = [];
  if (stop > 0 && (close < 0 || stop < close)) cuts.push([stop + 1, 'metrum']);
  if (close > 0) cuts.push([close + 1, 'flex']);
  const last = cuts.at(-1)?.[0] || 0;
  const spirit = /Holy Spirit,\s+(?:one God|now|for)/i.exec(text.slice(last));
  if (spirit) cuts.push([last + spirit.index + 12, 'metrum']);
  cuts.push([text.length, 'end']);
  const halves = [],
    lines = [],
    marks = [];
  let start = 0;
  for (const [end, type] of cuts) {
    const segment = text.slice(start, end);
    const words = units([{ content: segment }]);
    if (!words.length) continue;
    const tail = words.at(-1).weak ? 2 : 1;
    const n = type === 'metrum' ? tail + 2 : type === 'flex' ? tail : 0;
    const cadence =
      n && words.length > n
        ? type === 'metrum'
          ? [69, 67, ...Array(tail).fill(70)]
          : Array(tail).fill(69)
        : [];
    // Keep an anchor for each syllable, but only engrave a pitch change.
    // The flex starts on the reciting note, already shown by the block.
    const notes = [-70];
    const anchors = cadence.map((pitch, i) => {
      if (pitch !== Math.abs(notes.at(-1))) notes.push(pitch);
      return {
        at: words[words.length - cadence.length + i].start,
        group: [pitch],
        source: notes.length - 1,
        accent: i === 0,
      };
    });
    const cue = words[cadence.length ? words.length - cadence.length : 0];
    marks.push({
      start: start + cue.start,
      end: start + cue.end,
      accent: !!cadence.length,
      recite: !cadence.length,
    });
    halves.push(
      notes.map((m, i) => ({
        recite: i === 0,
        cue: i === 1,
        notes: [
          { step: { 70: 6, 69: 5, 67: 4 }[Math.abs(m)], midi: Math.abs(m) },
        ],
      }))
    );
    lines.push({
      text: segment,
      notes,
      anchors,
      rowSpans: [
        {
          id: row.id,
          localStart: 0,
          localEnd: segment.length,
          rowStart: start,
          rowEnd: end,
        },
      ],
    });
    start = end;
  }
  if (!lines.length) return;
  Object.assign(row, {
    sung: true,
    score: 'collect',
    marks,
    localLines: lines,
    formula: {
      name: 'Collect · traditional tone',
      key: -1,
      halves,
      response: true,
    },
  });
}
