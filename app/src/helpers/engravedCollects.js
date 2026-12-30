/*
  Which engraving opens which collect, in the engraved style. Most of the
  collects of the year come down from those of the Illustrated Book of Common
  Prayer (New York, 1843), often on another day, and have the letter that opens
  them there. The rest have one from an Epistle, a Gospel or another prayer,
  chosen because its scene suits them. Collects are known by their first words,
  in contemporary and in traditional English, and not by the day. Of the
  pictures named, the first with the text's own first letter opens it.
*/
const COLLECTS = [
  // Advent to Epiphany
  [/^Almighty God, give us grace (to|that we may) cast/, ['advent-1-collect']],
  [/^Blessed Lord, who (hast )?caused all Holy/, ['advent-2-collect']],
  [/^O Lord Jesus Christ, (you sent|who at thy)/, ['advent-3-collect']],
  [/^Stir up/, ['trinity-25-collect']],
  [/^O God, (who|you) (hast )?caused? this holy night/, ['epiphany-1-collect']],
  [
    /^Almighty God, (you have|who hast) given (us )?(your|thine) only-begotten/,
    ['christmas-collect'],
  ],
  [/^Almighty God, (you have|who hast) poured upon/, ['christmas-1-collect']],
  [/^O God, who (didst )?wonderfully create/, ['epiphany-1-collect']],
  [
    /^Almighty God, (your|whose) blessed Son (didst )?fulfill/,
    ['circumcision-collect'],
  ],
  [/^O God, (who )?by the leading of a star/, ['epiphany-collect']],
  [/^Eternal Father, (who )?at the baptism/, ['st-john-baptist-gospel']],
  [
    /^Almighty God, whose Son our Savior Jesus Christ is the light/,
    ['epiphany-2-gospel'],
  ],
  [/^Give us grace, O Lord, to answer/, ['trinity-5-collect']],
  [/^O God, (you know|who knowest) (that we|us)/, ['epiphany-4-collect']],
  [/^O Lord, our heavenly Father, (we|keep)/, ['epiphany-5-collect']],
  [/^O God, the strength of all/, ['trinity-1-collect']],
  [
    /^Almighty God, (who )?through the outpouring/, // World Mission Sunday
    ['easter-1-collect'],
  ],
  [/^O God, who before the passion/, ['st-mark-collect']],

  // Lent and Holy Week
  [
    /^Almighty and everlasting God, (you hate|who hatest)/,
    ['ash-wednesday-collect'],
  ],
  [/^Almighty God, whose blessed Son was led/, ['epiphany-4-gospel']],
  [/^Almighty God, (you know|who seest) that we/, ['lent-2-collect']],
  [/^Heavenly Father, (you|who) (have|hast) made us/, ['epiphany-2-epistle']],
  [/^Gracious Father, whose blessed Son/, ['lent-4-collect']],
  [/^Almighty God, (you|who) alone (can|canst)/, ['epiphany-3-collect']],
  [
    /^Almighty and everlasting God, (in your|who, of thy) tender/,
    ['palm-sunday-collect'],
  ],
  [/^Almighty God, whose most dear Son went/, ['holy-monday-gospel']],
  [/^O Lord our God, whose blessed Son/, ['good-friday-3-collect']],
  [/^Assist us mercifully/, ['holy-tuesday-gospel']],
  [/^Almighty Father, whose (most )?dear Son/, ['purity']],
  [/^Almighty God, we beseech (you|thee) graciously/, ['good-friday-collect']],
  [/^O God, creator of heaven and earth: Grant/i, ['trinity-1-collect']],

  // Easter to Trinity Sunday
  [
    /^Almighty God, who through (your|thine) only-begotten/,
    ['pascha-nostrum'], // which is the letter of this collect
  ],
  [
    /^Grant, we (pray|beseech thee), Almighty God, that we who/,
    ['easter-even-collect'],
  ],
  [/^O God, who by the glorious resurrection/, ['easter-5-collect']],
  [/^O God, whose blessed Son (made|didst manifest)/, ['trinity-20-collect']],
  [
    /^Almighty (and everlasting )?God, (you show|who dost reveal) to/,
    ['easter-3-collect'],
  ],
  [/^Almighty God, you show those in error/, ['easter-3-collect']],
  [/^Almighty Father, who (gave|hast given)/, ['easter-1-collect']],
  [
    /^(O )?Heavenly Father, (you have|who hast) delivered/,
    ['epiphany-2-epistle', 'trinity-1-collect'],
  ],
  [
    /^Almighty and everlasting God, who in the Paschal/,
    ['easter-tuesday-collect'],
  ],
  [
    /^Almighty God, (you gave|who hast given) (your|thine) only Son to be/,
    ['easter-2-collect'],
  ],
  [/^O God, whose Son Jesus (Christ )?is the Good/, ['trinity-3-collect']],
  [
    /^(O )?Almighty God, whom truly to know/,
    ['st-thomas-collect', 'obedience'],
  ],
  [/^O God, (you have|who hast) prepared for those/, ['trinity-6-collect']],
  [
    /^Almighty God, whose only-begotten Son our Lord/,
    ['st-philip-st-james-gospel'],
  ],
  [/^Grant,? we beseech thee, Almighty God, that like/, ['ascension-collect']],
  [/^O God, the King of glory/, ['ascension-1-collect']],
  [/^Almighty God, (who )?on this day/, ['convention']],
  [/^O God, who (as at this time|on this day)/, ['whitsunday-collect']],
  [
    /^Almighty and everlasting God, (you have|who hast) given (to|unto) us/,
    ['trinity-collect'],
  ],

  // After Pentecost
  [/^O Lord, (you never fail|who never failest)/, ['trinity-2-collect']],
  [/^O Lord, we (entreat you|beseech thee) mercifully/, ['trinity-3-collect']],
  [/^O God, the protector of all/, ['trinity-4-collect']],
  [
    /^Grant, O Lord,( we beseech thee,)? that the course/,
    ['trinity-5-collect'],
  ],
  [/^O Lord, from whom all good/, ['easter-5-collect']],
  [/^Lord of all power and might/, ['trinity-7-collect']],
  [/^O God, (your|whose) never-failing providence/, ['trinity-8-collect']],
  [
    /^Grant (to )?us, (O )?Lord, we (pray|beseech thee), the spirit/,
    ['trinity-9-collect'],
  ],
  [/^Let (your|thy) merciful ears/, ['trinity-10-collect']],
  [/^O God, (you declare|who declarest)/, ['trinity-11-collect']],
  [
    /^Almighty and everlasting God, (you are|who art) always/,
    ['trinity-12-collect'],
  ],
  [/^Almighty and merciful God, (it is|of whose)/, ['trinity-13-collect']],
  [
    /^Almighty (and everlasting )?God, give (unto )?us the inc/,
    ['trinity-14-collect'],
  ],
  [
    /^Keep(, we beseech thee, O Lord, thy| your) Church/,
    ['trinity-15-collect'],
  ],
  [/^Let (your|thy) continual/, ['palm-sunday-epistle']],
  [/^O Lord, we pray (thee )?that (your|thy) grace/, ['trinity-16-collect']],
  [
    /^O Lord(,| God,) (grant your|we beseech thee, grant thy) people/,
    ['lent-1-collect'],
  ],
  [/^O God, (because|forasmuch as) without/, ['trinity-19-collect']],
  [/^O Lord, (you have|who hast) taught us/, ['charity-collect']],
  [/^O merciful Lord, grant/, ['famine']],
  [
    /^(Keep, O Lord, your|O Lord, we beseech thee to keep thy) household/,
    ['trinity-6-epistle', 'epiphany-5-collect'],
  ],
  [/^O God, our refuge and strength/, ['trinity-23-collect']],
  [/^Set us free/, ['st-stephen-epistle']],
  [
    /^Almighty and everlasting God, (you|who dost) govern/,
    ['epiphany-2-collect'],
  ],
  [/^Grant us, (O )?Lord, not to/, ['ascension-collect']],
  [
    /^O God, whose blessed Son (came into|was manifested)/,
    ['epiphany-6-collect'],
  ],
  [/^Almighty and everlasting God, whose will/, ['trinity-epistle']],

  // Holy days
  [
    /^Almighty God, (you gave|who didst give) such grace/,
    ['st-andrew-collect'],
  ],
  [/^Everliving God, (you|who didst) strengthen/, ['easter-4-epistle']],
  [/^O Glorious Lord, (your|whose) servant Stephen/i, ['ascension-1-collect']],
  [/^Shed upon (your|thy) Church/, ['st-stephen-epistle']],
  [/^Almighty God, (who )?out of the mouths/, ['st-michael-gospel']],
  [/^Almighty Father, who (didst )?inspired? Simon/, ['st-peter-epistle']],
  [/^O God, (who, )?by the preaching/, ['st-paul-collect']],
  [/^Almighty and everliving God, we humbly/, ['presentation-collect']],
  [/^Almighty God, who in(to)? the place of Judas/, ['st-matthias-gospel']],
  [/^O God, who from the (family|house) of/, ['epiphany-1-collect']],
  [
    /^(Pour your|We beseech thee, O Lord, pour thy) grace/,
    ['annunciation-collect', 'benedic-anima-mea'],
  ],
  [/^Almighty God, (who )?by the hand of Mark/, ['trinity-2-gospel']],
  [
    /^Almighty God, (you gave|who didst give) to (your|thine) apostles Phi/,
    ['st-philip-st-james-gospel'],
  ],
  [/^Almighty God, by whose grace Elizabeth/, ['annunciation-gospel']],
  [/^Grant, O God, that we may follow/, ['trinity-5-collect']],
  [
    /^Almighty God, by whose providence (your|thy) servant John/,
    ['st-john-baptist-collect'],
  ],
  [/^Almighty God, whose blessed apostles/, ['st-peter-epistle']],
  [
    /^Almighty God, whose blessed Son (did )?restored? Mary/,
    ['holy-monday-gospel'],
  ],
  [
    /^O gracious God, (your|whose) servant and apostle James/,
    ['ascension-1-collect'],
  ],
  [/^O God, who on the holy mount/, ['st-mark-collect']],
  [/^O God, (you have|who hast) taken to/, ['trinity-1-collect']],
  [
    /^Almighty and everlasting God, (you gave|who didst give) (to )?(your|thine) apostle/,
    ['st-andrew-collect'],
  ],
  [
    /^Almighty God, whose Son our Savior Jesus Christ was/,
    ['easter-tuesday-collect'],
  ],
  [/^Lord Jesus, (you called|who didst call) Matthew/, ['epiphany-4-epistle']],
  [
    /^(O )?Everlasting God, (you|who) (have|hast) ordained/i,
    ['st-john-baptist-gospel', 'st-michael-collect'],
  ],
  [
    /^Almighty God, (you called|who didst call) (your|thy) servant Luke/,
    ['st-luke-collect'],
  ],
  [
    /^Grant,( we beseech thee,)? O God, that,? (following|after) the example/,
    ['st-stephen-collect'],
  ],
  [/^Grant, O God, that as (your|thine) apostles/, ['st-james-collect']],
  [
    /^(O )?Almighty God, (you have|who hast) knit/,
    ['all-saints-epistle', 'all-saints-collect'],
  ],
  [/^Almighty God, the giver of all good gifts/, ['ordination']],
  [/^O God, (you led|who didst lead)/, ['epiphany-collect']],
  [/^Almighty God, Lord of heaven and earth/, ['fair-weather']],
  [/^Almighty God, whose Son Jesus Christ in his/, ['epiphany-2-collect']],

  // Commemorations
  [
    // A martyr
    /^(O )?Almighty God, (you gave|who didst give) (your|thy) servants? .*boldness/,
    ['holy-tuesday-gospel', 'ascension-1-collect'],
  ],
  [
    // A teacher of the faith
    /^(O )?Almighty God, (you gave|who didst give) (to )?(your|thy) servants? .*special gifts/,
    ['st-matthias-gospel', 'whitsunday-collect'],
  ],
  [
    // A missionary or evangelist
    /^Almighty and everlasting God, (you called|who didst call) (your|thy) servants? /,
    ['easter-1-collect'],
  ],
  [
    // A pastor
    /^O God, our heavenly Father, (you|who didst) raised? up/,
    ['trinity-3-collect'],
  ],
  [
    // A monastic
    /^O God, (your|whose) blessed Son became poor/,
    ['st-matthew-collect'],
  ],
  [/^Almighty God, we give (you|thee) thanks for the ministry/, ['chrysostom']],
  [
    // A reformer of the Church
    /^O God, by (your|thy) grace (your|thy) servants? /,
    ['advent-4-collect'],
  ],
  [
    // A renewer of society
    /^Almighty and everlasting God, (you|who didst) (kindled|enkindle)/,
    ['epiphany-2-collect'],
  ],
  [
    /^(O )?Almighty God, (you have|who hast) (surrounded|compassed)/,
    ['all-saints-epistle', 'all-saints-collect'],
  ],
  [
    /^(O )?Almighty God, (who )?by (your|thine) Holy (Spirit|Ghost) (you have|hast) made/,
    ['trinity-epistle', 'all-saints-collect'],
  ],

  // The collects of the week, and prayers for mission
  [/^O God our King, by the resurrection/, ['advent-3-collect']],
  [/^O God, the King eternal/i, ['advent-1-epistle']],
  [/^Heavenly Father, in (you|whom) we live/, ['17']],
  [/^Almighty God, who after the creation/, ['trinity-collect']],
  [/^O God, (you have|who hast) made of one blood/, ['epiphany-collect']],
  [
    /^Lord Jesus Christ, (you stretched|who didst stretch)/,
    ['palm-sunday-epistle'],
  ],
  [/^Lord God, whose Son our Savior/, ['trinity-17-collect']],
  [/^Lighten our darkness/, ['advent-3-epistle']],
  [/^O God, the life of all who live/, ['trinity-1-collect']],
  [/^Lord Jesus, stay with us/, ['trinity-7-collect']],
  [/^Lord Jesus Christ, by (your|thy) death/, ['palm-sunday-epistle']],
  [/^O God, the source of eternal light/, ['136']],
  [/^O God and Father of all, whom/, ['all-saints-collect']],
  [/^Keep watch, dear Lord/, ['trinity-15-collect']],
  [/^O God, (you|who dost) manifest in/, ['st-bartholomew-collect']],

  // Midday and Compline
  [/^Blessed Savior, (at|who at) this hour/, ['advent-2-collect']],
  [/^Almighty Savior, who at mid-?day/, ['st-paul-epistle']],
  [/^Father of all mercies, (you|thou)/, ['epiphany-epistle']],
  [/^Almighty God and Father, we confess/, ['confession']],
  [/^Visit this place/, ['easter-5-gospel']],
  [/^Be present, O merciful God/, ['easter-monday-gospel']],
  [/^Look down, O Lord, from/, ['epiphany-4-epistle']],
  [/^We give (you|thee) thanks, O God, for revealing/, ['easter-even-gospel']],

  // Occasional prayers that the book has too, or whose need it shows
  [/^O God of unchangeable power/, ['st-peter-collect']],
  [/^O God, the creator and preserver/i, ['conditions-of-men']],
  [/^O God, (our )?heavenly Father, (by your|who by thy) Son/, ['rain']],
  [/^O God, our heavenly Father, whose blessed Son/, ['famine']],
  [/^O God, (you forgive|who sparest) when/, ['prisoners']],
];

/** The names of the engravings that suit a collect, by its first words. */
export function collectPictures(text) {
  const words = String(text || '').trim();
  return COLLECTS.find(([opening]) => opening.test(words))?.[1] || [];
}
