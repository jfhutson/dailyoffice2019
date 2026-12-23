/*
  Modern tunes for the office hymns, from The English Hymnal with Tunes
  (Oxford, 1906; archive.org: theenglishhymnal00milfuoft). Published in 1906,
  so in the public domain in the United States. "Modern tune" is the book's
  own name for the metrical tune it gives beside each plainsong melody.

  Only the melody is given, read note by note from the page. lines holds one
  string of ABC notation (abcnotation.com) for each line of a verse, in units
  of a half note: "F" is a half note, "F/" a quarter, "F2" a whole note, "F4"
  a breve. A slur, "(F/G/)", is one syllable. tempo is the book's metronome
  mark, in half notes a minute.
*/

export const HYMN_TUNES = {
  alfreton: {
    name: 'Alfreton',
    source: 'Supplement to the New Version, 1708',
    number: 263,
    key: 'G',
    meter: '4/2',
    tempo: 72,
    lines: [
      'G2 | B c A B | G A !fermata!F',
      'A | B ^c d A | B (A/G/) !fermata!F',
      'A | d B c B | A G !fermata!F',
      'A | B c d G | G3/2 F/ !fermata!G',
    ],
  },
  illsley: {
    name: 'Illsley',
    source: 'J. Bishop, c. 1665–1737',
    number: 58,
    key: 'F',
    meter: '4/2',
    tempo: 56,
    lines: [
      'F | F C (F/G/) A | (B/A/) G !fermata!F',
      'F | F C (F/G/) (A/=B/) | c =B !fermata!c',
      'c | B A d3/2 c/ | B A !fermata!G',
      'G | (A/G/) F c G | A G !fermata!F',
    ],
  },
  teLucis: {
    name: 'Te lucis ante terminum',
    source: 'Proper melody from Andernach Gesangbuch, 1608',
    number: 264,
    key: 'Eb',
    meter: '4/2',
    tempo: 69,
    lines: [
      'B2 | c2 G2 | A G F F | E4',
      'G2 A B | c3/2 c/ B3/2 A/ | B4',
      'G2 B c | B G A A | G4',
      'F2 G A | B G F F | E4',
    ],
  },
  wareham: {
    name: 'Wareham',
    source: 'W. Knapp, 1698(?)–1768',
    number: 52,
    key: 'A',
    meter: '3/2',
    tempo: 63,
    lines: [
      'A | (AG) F | E2 A | (BA) G | A2',
      'B | (cB) A | (GA) B | (AG) F | E2',
      'E | (FE) (F/G/) | A2 G | A2 B | c2',
      '(B/c/) | (dc) B | (AG) A | (BA) G | A2',
    ],
  },
};

/*
  The tune of each hymn, by its number in the book, and its first verse
  divided into syllables to print under the notes: "-" divides a word, and
  "=" is a hyphen the verse itself has.
*/
export const TUNES_FOR_HYMNS = {
  52: {
    tune: 'wareham',
    words: [
      "O splen-dour of God's glo-ry bright,",
      'O thou that bring-est light from light,',
      "O Light of light, light's liv-ing spring,",
      'O Day, all days il-lu-min-ing,',
    ],
  },
  53: {
    tune: 'wareham',
    words: [
      'The wing-ed her-ald of the day',
      "Pro-claims the morn's ap-proach-ing ray:",
      'And Christ the Lord our souls ex-cites,',
      'And so to end-less life in-vites.',
    ],
  },
  54: {
    tune: 'wareham',
    words: [
      'Ye clouds and dark-ness, hosts of night,',
      'That breed con-fu-sion and af-fright,',
      "Be-gone! o'er-head the dawn shines clear,",
      'The light breaks in and Christ is here.',
    ],
  },
  55: {
    tune: 'wareham',
    words: [
      'Lo! gold-en light re-kin-dles day:',
      'Let pal-ing dark-ness steal a-way,',
      "Which all too long o'er-whelmed our gaze",
      'And led our steps by wind-ing ways.',
    ],
  },
  56: {
    tune: 'wareham',
    words: [
      'E-ter-nal Glo-ry of the sky,',
      'Blest hope of frail hu-man-i-ty,',
      "The Fa-ther's sole=be-got-ten One,",
      "Yet born a spot-less Vir-gin's Son!",
    ],
  },
  57: {
    tune: 'wareham',
    words: [
      'The dawn is sprink-ling in the east',
      'Its gold-en shower, as day flows in;',
      'Fast mount the point-ed shafts of light:',
      'Fare-well to dark-ness and to sin!',
    ],
  },
  58: {
    tune: 'illsley',
    words: [
      'O bound-less Wis-dom, God most high,',
      'O Mak-er of the earth and sky,',
      "Who bid'st the part-ed wa-ters flow",
      'In heaven a-bove, on earth be-low:',
    ],
  },
  59: {
    tune: 'illsley',
    words: [
      "Earth's might-y Mak-er, whose com-mand",
      'Raised from the sea the sol-id land,',
      'And drove each bil-lowy heap a-way,',
      'And bade the earth stand firm for ay:',
    ],
  },
  60: {
    tune: 'illsley',
    words: [
      'Most ho-ly Lord and God of heaven,',
      'Who to the glow-ing sky hast given',
      'The fires that in the east are born',
      'With grad-ual splen-dours of the morn;',
    ],
  },
  61: {
    tune: 'illsley',
    words: [
      'Al-might-y God, who from the flood',
      'Didst bring to light a two-fold brood;',
      'Part in the fir-ma-ment to fly,',
      "And part in o-cean's depths to lie;",
    ],
  },
  62: {
    tune: 'illsley',
    words: [
      'Mak-er of man, who from thy throne',
      'Dost or-der all things, God a-lone;',
      'By whose de-cree the teem-ing earth',
      'To rep-tile and to beast gave birth:',
    ],
  },
  164: {
    tune: 'illsley',
    words: [
      'O Trin-i-ty of bless-ed light,',
      'O U-ni-ty of prince-ly might,',
      'The fier-y sun now goes his way;',
      'Shed thou with-in our hearts thy ray.',
    ],
  },
  261: {
    tune: 'alfreton',
    words: [
      'O God of truth, O Lord of might,',
      'Who or-derest time and change a-right,',
      "And send'st the ear-ly morn-ing ray,",
      "And light'st the glow of per-fect day:",
    ],
  },
  264: {
    tune: 'teLucis',
    words: [
      'Be-fore the end-ing of the day,',
      'Cre-a-tor of the world, we pray',
      'That with thy wont-ed fa-vour thou',
      'Wouldst be our Guard and Keep-er now.',
    ],
  },
};
