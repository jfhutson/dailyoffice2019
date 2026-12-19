/*
  TEST SITE ONLY: not part of the drop caps pull request.

  With the drop caps change, the server marks the first line of each text
  (drop_cap: true). The test site talks to the live server, which doesn't
  have that change yet, so this finds the same openings in the app: the
  first spoken line after a heading, subheading or rubric. That covers the
  opening sentence, the confession, the versicles (the preces, the suffrages,
  "The Lord be with you"), the invitatory and canticles, the creed, the
  Lord's Prayer, the collects, the General Thanksgiving and the dismissal.
  A prayer also opens a text when it follows versicles ("Let us pray.") or
  another prayer's "Amen.", as the collects of Midday Prayer do, with no
  heading before them.

  Left to the app's own rules: psalms (an initial at each psalm, not each
  section of Psalm 119) and readings. Left plain: the Kyrie and the short bidding to
  confession ("Let us humbly confess"), as the server leaves them. An antiphon
  before a canticle (the Venite's "Our King and Savior draws near", the O
  Antiphons) gives way to the canticle's first verse.
*/

const BREAKS = ['heading', 'subheading', 'rubric'];
const SPOKEN = [
  'leader',
  'congregation',
  'leader_dialogue',
  'congregation_dialogue',
];
const SKIPPED_MODULES = ['Psalms'];
const KYRIE = /^(Lord|Christ), have mercy|^Kyrie|^Christe/i;
// The short bidding to confession; the server marks only the long one.
const PLAIN = /^Let us humbly confess/i;

const hanging = (line) => /^hanging/i.test(String(line?.indented || ''));
const DIALOGUE = ['leader_dialogue', 'congregation_dialogue'];
const AMEN = /^(Amen|Amén|阿們)[.!]?$/i;

// A prayer that starts after versicles or after another prayer's Amen.
function startsPrayer(line, last) {
  if (!last || line.line_type !== 'leader' || line.indented) return false;
  if (DIALOGUE.includes(last.line_type)) return true;
  return AMEN.test(String(last.content || '').trim());
}

function nextSpoken(lines, index) {
  return lines.slice(index + 1).find((line) => SPOKEN.includes(line.line_type));
}

/** True when no line of the office carries the server's drop_cap flag. */
export function serverMarksNoDropCaps(modules) {
  return !(modules || []).some((module) =>
    (module.lines || []).some((line) =>
      Object.prototype.hasOwnProperty.call(line, 'drop_cap')
    )
  );
}

/** Indexes of the lines that open a text, found from the lines alone. */
export function guessedDropCapLines(lines, moduleName) {
  const opening = new Set();
  if (SKIPPED_MODULES.includes(moduleName)) return opening;
  let afterBreak = true;
  let lastSpoken = null;
  (lines || []).forEach((line, index) => {
    if (BREAKS.includes(line.line_type)) {
      // A rubric inside a canticle ("The following verses may be omitted")
      // does not start a new text: the verses run straight on.
      const next = nextSpoken(lines, index);
      const runsOn =
        line.line_type === 'rubric' &&
        lastSpoken?.indented &&
        hanging(next) &&
        lastSpoken.line_type === next.line_type;
      afterBreak = afterBreak || !runsOn;
      return;
    }
    if (line.line_type === 'spacer') return;
    if (!SPOKEN.includes(line.line_type)) {
      afterBreak = false;
      return;
    }
    if (startsPrayer(line, lastSpoken)) afterBreak = true;
    lastSpoken = line;
    if (!afterBreak) return;
    afterBreak = false;
    const text = String(line.content || '').trim();
    if (KYRIE.test(text) || PLAIN.test(text)) return;
    // An antiphon: an unindented line just before the canticle's first verse
    // (never a versicle).
    if (!line.indented && !DIALOGUE.includes(line.line_type)) {
      let seen = 0;
      for (let next = index + 1; next < lines.length && seen < 2; next += 1) {
        const following = lines[next];
        if (following.line_type === 'spacer') continue;
        if (!SPOKEN.includes(following.line_type)) break;
        seen += 1;
        if (hanging(following)) {
          opening.add(next);
          return;
        }
      }
    }
    opening.add(index);
  });
  return opening;
}
