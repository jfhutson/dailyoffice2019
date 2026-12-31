/*
  Which painted initials open which prayer. The prayers said every day have
  several, which take turns (prayerTurn). The pictures come from the psalter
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

// The other pictures of the prayers that are said every day. Some are those of
// lessons. All have the prayer's first letter.
const OTHERS = {
  confession: ['expulsion', 'humbled-king'],
  'compline-confession': ['humbled-king', 'expulsion'],
  absolution: ['thomas', 'empty-tomb', 'tears'],
  pardon: ['christ-crucified', 'magdalene'],
  creed: ['limbo', 'risen-christ', 'lion'],
  'our-father': ['not-my-will', 'communion', 'raised-hands'],
  perils: ['at-the-altar', 'before-the-cross'],
  thanksgiving: ['psaltery', 'three-marys', 'crucifixion'],
  chrysostom: ['young-christ', 'among-angels'],
  'the-grace': ['two-angels', 'apostles', 'pilate'],
  presence: ['emmaus', 'teaching', 'the-way'],
  watch: ['trumpet-angel', 'charity'],
};

/** All the pictures of a prayer, by the name of its first (prayerPicture). */
export const prayerPictures = (name) => [name, ...(OTHERS[name] || [])];

// Where an office comes in its day's turns. Those that share most of their
// prayers stand next to each other, so that they have different pictures.
const PLACES = {
  morning_prayer: 0,
  evening_prayer: 1,
  early_evening_prayer: 1,
  midday_prayer: 2,
  compline: 3,
  close_of_day_prayer: 3,
};
const DAY = 24 * 60 * 60 * 1000;

/**
 * Whose turn it is among a prayer's pictures at an office: the number of the
 * day, and the office's place in it. The page, the book view and the e-book
 * have the same pictures for an office, whenever it is opened.
 */
export function prayerTurn(office, date) {
  if (!date) return null;
  const midnight = Date.UTC(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );
  return { day: Math.round(midnight / DAY), place: PLACES[office] || 0 };
}

// A number from 0 up to 1 that looks random but is always the same for a text
// (FNV-1a, with the bits mixed once more).
function chance(text) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i += 1) {
    hash = Math.imul(hash ^ text.charCodeAt(i), 0x01000193);
  }
  hash = Math.imul(hash ^ (hash >>> 15), 0x2c1b3c6d);
  hash = Math.imul(hash ^ (hash >>> 12), 0x297a2d39);
  return ((hash ^ (hash >>> 15)) >>> 0) / 2 ** 32;
}

// The numbers below `count`, shuffled for one round of a prayer's pictures.
function shuffled(name, round, count) {
  const order = Array.from({ length: count }, (_, index) => index);
  for (let i = count - 1; i > 0; i -= 1) {
    const other = Math.floor(chance(`${name} ${round} ${i}`) * (i + 1));
    [order[i], order[other]] = [order[other], order[i]];
  }
  return order;
}

/**
 * The picture whose turn it is. In a random order, each is shown once before
 * any comes again, and none on two days running at the same office. Without a
 * turn (a page with no day), the prayer's first picture.
 */
export function pictureInTurn(name, turn) {
  const pictures = prayerPictures(name);
  const count = pictures.length;
  if (!turn || count < 2) return name;
  const round = Math.floor(turn.day / count);
  const order = shuffled(name, round, count);
  // Three or more: the swap leaves the last one, which the next round looks at.
  if (order[0] === shuffled(name, round - 1, count)[count - 1]) {
    [order[0], order[1]] = [order[1], order[0]];
  }
  return pictures[(order[turn.day - round * count] + turn.place) % count];
}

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
 * other styles the module comes back as it was. `turn` (prayerTurn) chooses
 * among a prayer's pictures.
 */
export function markPrayerInitials({ lines, dropCaps, ...module }, turn) {
  if (displayState.initialStyle !== 'color') {
    return { ...module, lines, dropCaps };
  }
  const others = new Set(dropCaps);
  const marked = lines.map((line, index) => {
    const spoken = ['leader', 'congregation'].includes(line.line_type);
    const prayer =
      spoken && dropCaps.has(index) ? prayerPicture(line.content) : null;
    if (!initials[prayer]) return line;
    others.delete(index);
    return { ...line, initial: pictureInTurn(prayer, turn) };
  });
  return { ...module, lines: markLessonInitials(marked), dropCaps: others };
}
