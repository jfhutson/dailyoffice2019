/*
  Which painted initial opens which prayer. The pictures come from the psalter
  that has those of the psalms, and from a few manuscripts like it
  (scripts/make-prayer-initials.py). There they open other texts, in Latin:
  each was chosen for its scene, among those with the prayer's first letter.
*/
import initials from '@/data/prayerInitials.json';
import { displayState } from '@/helpers/displayPreferences';
import { markLessonInitials } from '@/helpers/lessonInitials';

// Each picture's name in prayerInitials.json, and how its prayer begins in
// contemporary and traditional English. A prayer in another language, whose
// first letter is not the picture's, has a letter from the painted alphabet.
const PRAYERS = {
  exhortation: /^Dearly beloved, the Scripture/,
  confession: /^Almighty and most merciful Father/,
  'compline-confession': /^Almighty God and Father, we confess to/,
  absolution: /^Almighty God, the Father of our Lord Jesus Christ/,
  pardon: /^Grant(, we beseech thee, merciful Lord,)? to (your|thy) faithful/,
  creed: /^I believe in God/,
  'our-father': /^Our Father/,
  peace: /^O God, (who art )?the author of peace/,
  grace: /^O Lord, our heavenly Father, almighty/i,
  'holy-desires': /^O God, (the source of|from whom) all holy desires/,
  perils: /^Lighten our darkness/,
  clergy: /^Almighty and everlasting God, who alone work/,
  thanksgiving: /^Almighty God, Father of all mercies/,
  chrysostom: /^Almighty God, (you have|who hast) given us grace/,
  'the-grace': /^The grace of our Lord Jesus Christ/,
  litany: /^O God the Father, Creator of heaven/,
  rest: /^Almighty God, who after the creation of the world rested/,
  presence: /^Lord Jesus, stay with us, for evening is at hand/,
  watch: /^Keep watch, dear Lord/,
};

/** The name of the picture that opens a prayer, by its words, or null. */
export function prayerPicture(text) {
  const words = String(text || '').trim();
  const name = Object.keys(PRAYERS).find((key) => PRAYERS[key].test(words));
  return name || null;
}

/**
 * Name the picture for each prayer or lesson that opens among an office module's lines,
 * as `initial`. `dropCaps`, the indexes of the lines that open with an
 * initial, comes back without them, so that a prayer has only the one. In the
 * other styles the module comes back as it was.
 */
export function markPrayerInitials({ lines, dropCaps, ...module }) {
  if (displayState.initialStyle !== 'color') {
    return { ...module, lines, dropCaps };
  }
  const others = new Set(dropCaps);
  const marked = lines.map((line, index) => {
    const spoken = ['leader', 'congregation'].includes(line.line_type);
    const initial =
      spoken && dropCaps.has(index) ? prayerPicture(line.content) : null;
    if (!initials[initial]) return line;
    others.delete(index);
    return { ...line, initial };
  });
  return { ...module, lines: markLessonInitials(marked), dropCaps: others };
}
