/*
  The sign of the cross (✠)
  =========================
  Where it is customary to sign oneself with the cross, the offices can mark
  the place with ✠, as many breviaries and office books do. The marks show
  only when the reader turns on "Sign of the cross"; under that switch the
  reader chooses the places (PLACES, below). They apply wherever these texts
  are said: the Daily Office, Family Prayer, and the book view.

  Custom differs, so the places are generous: each is a use someone teaches,
  not a rule. Those on to start keep to Anglo-Catholic custom, which largely
  follows the Sarum and Roman offices. The sources, by the names used below:

  - Roman: the 1960 Roman Breviary's general rubrics, nos. 263-265, and the
    General Instruction of the Liturgy of the Hours, no. 266
  - St. Bernard: the St. Bernard Breviary
  - Alford: Fr. Nicholas Alford, "The Daily Office" (ROCOR Western Rite,
    2016), following the English Use
  - Manual: "Manual of Catholic Worship" (Morehouse, 1934), pp. 10-11
  - Kemper: the Liturgical Customary of the Bishop Kemper School for Ministry
  - Advent: the Liturgical Customary of the Church of the Advent, Boston
  - Compass: Anglican Compass, "The Sign of the Cross"
  - Lang: Paul H. D. Lang, "Ceremony and Celebration" (Lutheran), p. 66
  - Matins: "The Office of Matins: Rite and Ceremony" (The Liturgiologist,
    on the Lutheran Service Book, 2019)
  - Orthodox: OrthodoxWiki, "Sign of the Cross"

  The rules match the English texts. Only the words on the page change: the
  office audio and its word highlighting are unaffected.
*/
import {
  displayState,
  setSignOfTheCrossPlaces,
} from '@/helpers/displayPreferences';

export const CROSS = '✠';

// Only text that is said: not headings, rubrics, citations or readings.
const SPOKEN_LINE_TYPES = [
  'leader',
  'congregation',
  'leader_dialogue',
  'congregation_dialogue',
  'reader',
];

/*
  The places, in the groups the reader sees. Each has:
  - `rules`: the mark goes before the start of the match. A line takes one
    mark, from the first place that is on and matches.
  - `byPlace`: found by where the line stands (markCrossLines), not by its
    words alone. Without `rules`, the mark goes before the first word.
  - `usual`: on until the reader turns it off.
*/
export const PLACE_GROUPS = [
  {
    label: 'Opening',
    places: [
      {
        // St. Bernard. Not Compline's, which opens with a versicle.
        key: 'opening_sentence',
        label: 'The opening sentence of Scripture',
        usual: true,
        byPlace: true,
      },
      {
        // Roman, Alford, Kemper, Matins. St. Bernard sets it before "open".
        key: 'open_lips',
        label: '“O Lord, open our lips”',
        hint: 'A small cross on the lips.',
        usual: true,
        rules: [/(?<=^O Lord, )open (?:thou )?our lips/],
      },
      {
        // Roman, Alford, Kemper.
        key: 'make_speed',
        label: '“O God, make speed to save us”, where it opens the office',
        hint: 'Midday Prayer, Compline and Family Prayer.',
        usual: true,
        rules: [/^O God, make speed to save us/],
      },
      {
        // Roman, Alford, Matins; Kemper at Evening Prayer. Not St. Bernard.
        key: 'make_speed_preces',
        label: '“O God, make speed to save us”, after “open our lips”',
        hint: 'Morning and Evening Prayer.',
        byPlace: true,
      },
    ],
  },
  {
    label: 'Confession',
    places: [
      {
        // Roman (Compline), Manual, Compass, Lang.
        key: 'absolution',
        label: 'The absolution',
        usual: true,
        rules: [
          /^The Almighty and merciful Lord grant you absolution/,
          /He (?:pardons and absolves|pardoneth and absolveth)/,
          /^May almighty God grant us forgiveness/,
        ],
      },
      {
        // Compass ("the prayer for absolution/forgiveness"). By place, since
        // its words are also a Sunday collect.
        key: 'lay_absolution',
        label: 'The prayer for pardon, when no priest is present',
        byPlace: true,
        rules: [/pardon and peace/],
      },
    ],
  },
  {
    label: 'Psalms, lessons and canticles',
    places: [
      {
        // Alford: many sign themselves here, though bowing is customary.
        key: 'gloria_patri',
        label: '“Glory be to the Father…”',
        hint: 'After psalms, canticles and versicles. Many bow instead.',
        rules: [/^Glory be to the Father, and to the Son/],
      },
      {
        // Manual, Compass, Lang, all of the Gospel at the Eucharist.
        key: 'gospel',
        label: 'The announcement of a Gospel reading',
        hint: 'Small crosses on the forehead, lips and breast.',
        rules: [/^(?:A reading from the|The Holy) Gospel/i],
      },
      {
        // Roman, Alford, Kemper.
        key: 'gospel_canticles',
        label: 'The Benedictus, Magnificat and Nunc dimittis',
        usual: true,
        rules: [
          /^Blessed be the Lord,? (?:the )?God of Israel/,
          /^My soul (?:magnifies|doth magnify) the Lord/,
          /^Lord, now (?:let your servant|lettest thou thy servant)/,
        ],
      },
      {
        // Matins.
        key: 'te_deum',
        label: 'The Te Deum',
        rules: [/^We praise (?:you|thee), O God/],
      },
      {
        // Kemper.
        key: 'canticles',
        label: 'Every canticle after the lessons',
        byPlace: true,
      },
    ],
  },
  {
    label: 'Creed and prayers',
    places: [
      {
        // St. Bernard, Kemper, Compass.
        key: 'creed_body',
        label: 'The Creed: “the resurrection of the body”',
        usual: true,
        rules: [/(?<=^the resurrection )of the body/],
      },
      {
        // Manual, Alford, Advent, Lang.
        key: 'creed_life',
        label: 'The Creed: “and the life everlasting”',
        rules: [/(?<=^and )the life everlasting/],
      },
      {
        // Manual, Alford, Advent.
        key: 'lords_prayer',
        label: 'The Lord’s Prayer: “deliver us from evil”',
        rules: [/(?<=^(?:and|but) )deliver us from evil/],
      },
      {
        // Manual and Advent, at "Rest eternal"; not in the Roman books.
        key: 'departed',
        label: 'The prayer for the faithful departed',
        hint: 'In the Great Litany.',
        rules: [/(?<=the faithful departed )eternal life and peace/],
      },
      {
        // Advent, at the Angelus, whose collect Midday Prayer has.
        key: 'cross_and_passion',
        label: '“By his Cross and passion”',
        hint: 'A collect at Midday Prayer, and the Great Litany.',
        rules: [/by (?:his|thy|your) cross and passion/i],
      },
      {
        // Orthodox: wherever the three Persons are named.
        key: 'trinity',
        label: 'Other places that name the Trinity',
        hint: 'The Phos hilaron, some canticles, and the Great Litany.',
        // Not Compline's blessing, a place of its own.
        rules: [
          /(?<!merciful Lord, )(?:the )?Father, (?:the )?Son,? and (?:the )?Holy (?:Spirit|Ghost)/,
          /^O holy, blessed,? and glorious Trinity/,
        ],
      },
    ],
  },
  {
    label: 'Compline',
    places: [
      {
        // Lang: the beginning of all services.
        key: 'peaceful_night',
        label: '“The Lord Almighty grant us a peaceful night”',
        rules: [/^The Lord Almighty grant us a peaceful night/],
      },
      {
        // Roman, Advent.
        key: 'our_help',
        label: '“Our help is in the Name of the Lord”',
        usual: true,
        rules: [/^Our help is in the Name of the Lord/],
      },
      {
        // Roman, Kemper.
        key: 'compline_blessing',
        label: 'The closing blessing',
        hint: 'Also at Family Prayer’s Close of Day.',
        usual: true,
        rules: [
          /^The almighty and merciful Lord, Father, Son, and Holy Spirit, bless us/,
        ],
      },
    ],
  },
  {
    label: 'Closing',
    places: [
      {
        // Lang: the end of all services. The breviaries sign a later versicle
        // ("Divinum auxilium"), which these offices do not have.
        key: 'bless_the_lord',
        label: '“Let us bless the Lord”',
        rules: [/^(?:Alleluia, alleluia\. )?Let us bless the Lord\./],
      },
      {
        // Kemper, Matins.
        key: 'grace',
        label: 'The Grace, or the sentence said in its place',
        rules: [
          /^The grace of our Lord Jesus Christ, and the love of God/,
          /^May the God of hope fill us/,
          /^Glory to God whose power, working in us/,
        ],
      },
    ],
  },
];

export const PLACES = PLACE_GROUPS.flatMap(({ places }) => places);
const PLACE_BY_KEY = Object.fromEntries(PLACES.map((p) => [p.key, p]));

/** Whether the reader has this place marked (the usual ones are, to start). */
export function isPlaceOn(place) {
  return displayState.signOfTheCrossPlaces[place.key] ?? Boolean(place.usual);
}

/** Mark, or stop marking, one place. */
export function setPlace(place, on) {
  return setSignOfTheCrossPlaces({
    ...displayState.signOfTheCrossPlaces,
    [place.key]: Boolean(on),
  });
}

/** Mark every place. */
export function setEveryPlace() {
  return setSignOfTheCrossPlaces(
    Object.fromEntries(PLACES.map(({ key }) => [key, true]))
  );
}

const insertAt = (text, index) =>
  `${text.slice(0, index)}${CROSS} ${text.slice(index)}`;

// `text` marked where the place's rules find it, or null.
function markedAt(place, text) {
  for (const rule of place.rules || []) {
    const match = rule.exec(text);
    if (match) return insertAt(text, match.index);
  }
  return null;
}

/** `text` with ✠ at the place its words call for, or null if it has none. */
export function withCross(text) {
  if (typeof text !== 'string' || text.includes(CROSS)) return null;
  for (const place of PLACES) {
    if (place.byPlace || !isPlaceOn(place)) continue;
    const marked = markedAt(place, text);
    if (marked) return marked;
  }
  return null;
}

// Modules whose words change, or are used elsewhere too, so their places are
// found by the module's name. Compline's "Opening Sentence" opens with a
// versicle, a dialogue line, so it is not marked as a sentence.
const OPENING_SENTENCE = 'Opening Sentence';
const CONFESSION = 'Confession of Sin';
const CANTICLES = ['First Canticle', 'Second Canticle', 'Nunc Dimittis'];
const SENTENCE_LINE_TYPES = ['leader', 'reader', 'congregation'];
const MAKE_SPEED = /^O God, make speed to save us/;
const LAY_ABSOLUTION = /^Grant\b.* pardon and peace/;

const typeOf = (line) => String(line?.line_type || '').trim();
const wordsOf = (line) => String(line?.content ?? '').trim();
const spoken = (line) =>
  SPOKEN_LINE_TYPES.includes(typeOf(line)) && Boolean(wordsOf(line));

// Where a canticle's own words begin: after its antiphon, if it has one (the
// same line opens and closes the canticle).
function canticleStart(lines) {
  const said = lines.flatMap((line, index) => (spoken(line) ? [index] : []));
  const antiphon =
    said.length > 1 && wordsOf(lines[said[0]]) === wordsOf(lines[said.at(-1)]);
  return antiphon ? said[1] : said[0];
}

/**
  `lines` of the module named `moduleName`, with `cross_place` (a place's key)
  on copies of the lines whose mark depends on where they stand rather than on
  their words alone.
*/
export function markCrossLines(lines, moduleName) {
  if (!Array.isArray(lines)) return lines;
  const first = lines.findIndex(spoken);
  if (first === -1) return lines;
  const canticle = CANTICLES.includes(moduleName) ? canticleStart(lines) : -1;
  const placeOf = (line, index) => {
    if (
      index === first &&
      moduleName === OPENING_SENTENCE &&
      SENTENCE_LINE_TYPES.includes(typeOf(line))
    ) {
      return 'opening_sentence';
    }
    if (index > first && spoken(line) && MAKE_SPEED.test(wordsOf(line))) {
      return 'make_speed_preces';
    }
    if (
      moduleName === CONFESSION &&
      spoken(line) &&
      LAY_ABSOLUTION.test(wordsOf(line))
    ) {
      return 'lay_absolution';
    }
    return index === canticle ? 'canticles' : null;
  };
  return lines.map((line, index) => {
    const place = placeOf(line, index);
    return place ? { ...line, cross_place: place } : line;
  });
}

/** A spoken line's words with ✠ where it belongs (null if it has none). */
export function lineWithCross(line) {
  const content = line?.content ?? '';
  if (!spoken(line) || typeof content !== 'string') return null;
  if (content.includes(CROSS)) return null;
  const place = PLACE_BY_KEY[line.cross_place];
  if (!place) return withCross(content);
  if (isPlaceOn(place)) {
    return place.rules ? markedAt(place, content) : insertAt(content, 0);
  }
  // A canticle may still be marked for its words, as the Magnificat is.
  return place.key === 'canticles' ? withCross(content) : null;
}

/** A line's words as shown: with ✠ where it belongs, when the reader wants it. */
export function shownContent(line) {
  const content = line?.content ?? '';
  if (!displayState.signOfTheCross) return content;
  return lineWithCross(line) ?? content;
}
