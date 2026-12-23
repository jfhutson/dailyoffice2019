/*
  Modern tunes for the office hymns, from The English Hymnal with Tunes
  (Oxford, 1906; archive.org: theenglishhymnal00milfuoft). Published in 1906,
  so in the public domain in the United States. "Modern tune" is the book's
  own name for the metrical tune it gives beside each plainsong melody.

  Only the melody is given, read note by note from the page. lines holds one
  string of ABC notation (abcnotation.com) for each line of a verse, in units
  of a half note: "F" is a half note, "F/" a quarter, "F2" a whole note, "F4"
  a breve. A slur, "(F/G/)", is one syllable. tempo is the book's metronome
  mark, in half notes a minute. leaf is the tune's page in the scan at
  archive.org, as its links count pages (".../page/n34").

  "[M:3/4]" changes the time in the middle of a tune, "(3:2:2A=B/" is a
  triplet of a half note and a quarter, and "B2- | B" is one tied note.
*/

export const HYMN_TUNES = {
  adestoSanctaTrinitas: {
    name: 'Adesto sancta Trinitas',
    source: 'Chartres church melody',
    number: 159,
    leaf: 258,
    key: 'G',
    meter: '3/4',
    // The page has a half note = 144, twice the speed of the like tunes around
    // it: a slip for a quarter note.
    tempo: 72,
    lines: [
      'G/ | G D/ | G G/ | A A/ | G',
      'G/ | c c/ | B B/ | A G/ | d',
      'd/ | d A/ | c B/ | A G/ | D',
      'G/ | A B/ | G c/ | B A/ | G',
    ],
  },
  aeternaChristi: {
    name: 'Aeterna Christi munera',
    source: 'Rouen church melody',
    number: 151,
    leaf: 244,
    key: 'G',
    meter: '3/4',
    tempo: 72,
    lines: [
      'd/ | (c/B/) A/ | (B/G/) A/ | (B/A3/4) G/4 | G',
      'B/ | d d/ | B G/ | (c/B/) A/ | A',
      'A/ | B G/ | E A/ | (G/F/) E/ | D',
      'd/ | (A/B/) G/ | (c/B/) A/ | (B/A3/4) G/4 | G',
    ],
  },
  alfreton: {
    name: 'Alfreton',
    source: 'Supplement to the New Version, 1708',
    number: 263,
    leaf: 412,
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
  andernach: {
    name: 'Andernach',
    source: 'Andernach Gesangbuch, 1608',
    number: 50,
    leaf: 110,
    key: 'G',
    meter: '4/2',
    tempo: 78,
    lines: [
      'G2 | G G F D | E2 F2 | !fermata!G2',
      'B2 | A2 c2 | B A G A | !fermata!B3',
      'G | A G A B | G A G2',
      'B2 | d3 c | [M:3/1] B G B2 A2 | G2',
    ],
  },
  angelsSong: {
    name: 'Angels’ Song (Song 34)',
    source: 'Original version of the melody by O. Gibbons, 1583–1625',
    number: 259,
    leaf: 408,
    key: 'F',
    meter: '4/4',
    tempo: 55,
    lines: [
      'F F/ F/ | G A | B/ G/ !fermata!c',
      '[M:3/4] F/ A/ B/ | c G/ | c =B/ | c3/2',
      'A/ B/ c/ | d c/ | B A/ | G3/2',
      'c/ B/ A/ | G F/ | A/ G | F3/2',
    ],
  },
  babylonsStreams: {
    name: 'Babylon’s Streams',
    source: 'T. Campion, 1575–1619',
    number: 67,
    leaf: 128,
    key: 'Em',
    meter: '2/2',
    tempo: 69,
    lines: [
      'E | G A | B2- | B B | A G | F3',
      'F | G A | B3/2 B/ | A A | G3',
      'B | d B | A F | G A | B3/2',
      'B/ | B3/2 B/ | B (A/G/) | F F | E3',
    ],
  },
  cannons: {
    name: 'Cannons',
    source: 'G. F. Handel, 1685–1759',
    number: 66,
    leaf: 126,
    key: 'Fm',
    meter: '4/4',
    tempo: 46,
    lines: [
      'F/ C3/8 =E/8 F/ G/ | A3/4 B/4 G',
      'A/ E3/8 G/8 A/ B/ | c3/4 d/4 !fermata!B/',
      'c/ | d3/4 c/4 B3/4 A/4 | G/ F/ !fermata!=E/',
      'G/ | c/ F/ (B/4c/4) (A/4G/4) | G3/4 F/4 !fermata!F',
    ],
  },
  christeDuBeistand: {
    name: 'Christe du Beistand',
    source: 'M. A. von Löwenstern, 1594–1648',
    number: 160,
    leaf: 260,
    key: 'Dm',
    meter: '4/2',
    tempo: 42,
    lines: [
      'D D/ E/ F E | (3:2:2A=B/ (3:2:2cd/ B A',
      'c =B/ A/ G G | (3:2:2AG/ (3:2:2FF/ (F/E/) !fermata!F',
      'E E/ F/ G E | (3:2:2Ac/ (3:2:2=BA/ (A/^G/) !fermata!A',
      '^F G/ G/ (G/F/) G | E D/ D/ (D/^C/) !fermata!D',
    ],
  },
  christeSanctorum: {
    name: 'Christe sanctorum',
    source: 'Melody from La Feillée, Méthode du plain-chant, 1782',
    number: 165,
    leaf: 270,
    key: 'Eb',
    meter: '4/4',
    tempo: 48,
    lines: [
      'B G/ A/ | (G/F/) E | G3/4 A/4 B/ B/ | c B',
      'B c/ d/ | e B | e3/4 d/4 c/ d/ | c B',
      'e B/ c/ | (B/A/) G | A3/4 G/4 A/ B/ | (A/G/) F',
      'B E/ A/ | (G F) | E2',
    ],
  },
  deusTuorumMilitum: {
    name: 'Deus tuorum militum',
    source: 'Grenoble church melody',
    number: 141,
    leaf: 232,
    key: 'C',
    meter: '3/4',
    tempo: 72,
    lines: [
      'C/ | E G/ | c G/ | (F/E/) D/ | C',
      'c/ | e c/ | (A/B/) c/ | G ^F/ | G',
      'G/ | A B/ | c G/ | (F/E/) D/ | E',
      'G/ | (A/B/) c/ | (G/F/) E/ | D C/ | C',
    ],
  },
  erhaltUns: {
    name: 'Erhalt’ uns, Herr',
    source: 'M. Luther, 1483–1546, adapted by J. S. Bach',
    number: 68,
    leaf: 130,
    key: 'Fm',
    meter: '4/2',
    tempo: 46,
    lines: [
      '(F/G/) | A (G/F/) =E (F/G/) | A G !fermata!F',
      'A | B B c A | B B !fermata!c',
      'c | d (c/d/) (e/d/) c | (B/A/) B !fermata!A',
      'c | A B A G | F =E !fermata!F',
    ],
  },
  illsley: {
    name: 'Illsley',
    source: 'J. Bishop, c. 1665–1737',
    number: 58,
    leaf: 119,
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
  jesuCorona: {
    name: 'Jesu corona',
    source: 'Rouen church melody',
    number: 65,
    leaf: 124,
    key: 'Dm',
    meter: '3/4',
    tempo: 72,
    lines: [
      'D/ | F G/ | (A/G/) A/ | F E/ | D',
      'd/ | c d/ | (e/d/) c/ | =B A/ | A',
      'A/ | B G/ | (E/F/) G/ | (A/G3/4) F/4 | F',
      'c/ | (A/G/) E/ | (F/G/) A/ | (F/E3/4) D/4 | D',
    ],
  },
  lucisCreator: {
    name: 'Lucis Creator',
    source: 'Angers church melody',
    number: 51,
    leaf: 112,
    key: 'Em',
    meter: '3/4',
    tempo: 72,
    lines: [
      'E/ | E G/ | E D/ | G A/ | B',
      'A/ | d e/ | (d/^c/) B/ | A B/ | B',
      'E/ | (B/c/) B/ | A F/ | (G/F/) E/ | F',
      'D/ | (A/B/) A/ | G F/ | E D/ | E3/2',
    ],
  },
  monteCassino: {
    name: 'Monte Cassino',
    source: 'Italian hymn melody',
    number: 150,
    leaf: 242,
    key: 'G',
    meter: '2/2',
    tempo: 72,
    lines: [
      'G D/ D/ | G A | B3/2 A/ | !fermata!G',
      'd | A3/2 B/ | c B | A3/2 G/ | G2',
      'G G/ G/ | F G | E3/2 D/ | !fermata!D',
      'd | A3/2 B/ | c B | A3/2 G/ | G2',
    ],
  },
  puerNobis: {
    name: 'Puer nobis nascitur',
    source: 'Composed or adapted by M. Praetorius, 1571–1621',
    number: 14,
    leaf: 56,
    key: 'D',
    meter: '3/4',
    tempo: 72,
    lines: [
      'D/ | D E/ | F G/ | F E/ | D',
      'D/ | A A/ | (A/B/) c/ | d d/ | d',
      'A/ | d d/ | c A/ | B B/ | A',
      'G/ | A F/ | E F/ | D C/ | !fermata!D',
    ],
  },
  rexGloriose: {
    name: 'Rex gloriose',
    source: 'French church melody',
    number: 125,
    leaf: 208,
    key: 'Dm',
    meter: '3/4',
    tempo: 72,
    lines: [
      'D/ | A G/ | (F/E/) D/ | A =B/ | c',
      'A/ | d c/ | (B/A/) G/ | (A/G3/4) F/4 | F',
      'A/ | c c/ | d A/ | (G/F/) G/ | A',
      'F/ | (B/A/) G/ | (A/G/) F/ | E D/ | D',
    ],
  },
  solemnisHaec: {
    name: 'Solemnis haec festivitas',
    source: 'Angers church melody',
    number: 123,
    leaf: 199,
    key: 'Eb',
    meter: '3/4',
    tempo: 75,
    lines: [
      'E/ | G A/ | B B/ | (c/B/) A/ | B',
      'B/ | c d/ | e B/ | G A/ | B',
      'G/ | B A/ | F G/ | A/ G/ F/ | G',
      'B/ | E F/ | (G/E/) A/ | G F/ | !fermata!E',
    ],
    note: 'The book also has melodies of their own for verses 2 to 7, but allows this one for the whole hymn.',
  },
  stGregory: {
    name: 'St. Gregory (Zeuch meinen Geist)',
    source: 'From König’s Choralbuch, 1738, slightly altered',
    number: 49,
    leaf: 108,
    key: 'Eb',
    meter: '4/2',
    tempo: 50,
    lines: [
      'B | G B c e | B A !fermata!G',
      'B | E G A G | F E !fermata!F',
      'B | G B c e | B A !fermata!G',
      'B | E G A G | F F !fermata!E',
    ],
  },
  stThomas: {
    name: 'St. Thomas',
    source: 'Melody from S. Webbe’s Motetts or Antiphons, 1792',
    number: 31,
    leaf: 86,
    key: 'D',
    meter: '4/2',
    tempo: 66,
    lines: [
      'D E F D | E F G F',
      'B A G F | E E D2',
      'd c d A | B A G F',
      'B c d c | B B A2',
      'A A F D | E F G F',
      'A F B (A/G/) | F E D2',
    ],
  },
  stVenantius: {
    name: 'St. Venantius',
    source: 'Rouen church melody',
    number: 18,
    leaf: 62,
    key: 'F',
    meter: '3/4',
    tempo: 72,
    lines: [
      'F/ | (A/c/) B/ | (A/G/) A/ | F G/ | A',
      'c/ | (d/c/) B/ | (A/B/) c/ | (c/B/) A/ | G',
      'G/ | (B/A/) G/ | (F/D/) E/ | (F/E3/4) D/4 | C',
      'G/ | (A/F/) B/ | (A/G/) F/ | E F/ | F',
    ],
  },
  teLucis: {
    name: 'Te lucis ante terminum',
    source: 'Proper melody from Andernach Gesangbuch, 1608',
    number: 264,
    leaf: 414,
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
  verbumSupernum: {
    name: 'Verbum supernum',
    source: 'Mechlin melody, from the Antiphonarium Romanum',
    number: 2,
    leaf: 34,
    key: 'C',
    meter: 'none',
    tempo: 80,
    lines: [
      'G | (A G) A | (c B) A | (G E) F | !fermata!G2',
      'G B c | (d c) B G A | !fermata!c2',
      'A | c B c G | (A G) F | !fermata!G2',
      'G | (A G) A | (c B) A | (G E3/2) F/ | !fermata!G2',
    ],
    note: 'It is in free rhythm: the bars are only a guide.',
  },
  vomHimmelHoch: {
    name: 'Vom Himmel hoch',
    source: 'Melody by M. Luther, 1483–1546, adapted by J. S. Bach',
    number: 17,
    leaf: 60,
    key: 'C',
    meter: '4/2',
    tempo: 46,
    lines: [
      'c | B A B G | A B !fermata!c',
      'c | c G G (E/F/) | G F !fermata!E',
      'E | A A (G/A/) B | (c/B/) A !fermata!G',
      'c | B A G (A/G/) | (F/E/) D !fermata!C',
    ],
  },
  wareham: {
    name: 'Wareham',
    source: 'W. Knapp, 1698(?)–1768',
    number: 52,
    leaf: 113,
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
  "=" is a hyphen the verse itself has. The tune of 160 sings its last line
  twice.
*/
export const TUNES_FOR_HYMNS = {
  1: {
    tune: 'angelsSong',
    words: [
      'Cre-a-tor of the stars of night,',
      "Thy peo-ple's ev-er-last-ing light,",
      'Je-su, Re-deem-er, save us all,',
      'And hear thy ser-vants when they call.',
    ],
  },
  2: {
    tune: 'verbumSupernum',
    words: [
      'High Word of God, who once didst come,',
      'Leav-ing thy Fa-ther and thy home,',
      'To suc-cour by thy birth our kind,',
      'When, towards thine ad-vent, time de-clined,',
    ],
  },
  14: {
    tune: 'puerNobis',
    words: [
      'Come, thou Re-deem-er of the earth,',
      'And man-i-fest thy vir-gin=birth:',
      'Let ev-ery age a-dor-ing fall;',
      'Such birth be-fits the God of all.',
    ],
  },
  17: {
    tune: 'vomHimmelHoch',
    words: [
      "Je-su, the Fa-ther's on-ly Son,",
      'Whose death for all re-demp-tion won;',
      'Be-fore the worlds, of God most high',
      'Be-got-ten all in-ef-fa-bly:',
    ],
  },
  18: {
    tune: 'stVenantius',
    words: [
      'From east to west, from shore to shore,',
      'Let ev-ery heart a-wake and sing',
      'The ho-ly Child whom Ma-ry bore,',
      'The Christ, the ev-er-last-ing King.',
    ],
  },
  38: {
    tune: 'stVenantius',
    words: [
      'Why, im-pious Her-od, shouldst thou fear',
      'Be-cause the Christ is come so near?',
      'He who doth heaven-ly king-doms grant',
      'Thine earth-ly realm can nev-er want.',
    ],
  },
  49: {
    tune: 'stGregory',
    words: [
      'Cre-a-tor of the earth and sky,',
      'Rul-ing the fir-ma-ment on high,',
      'Cloth-ing the day with robes of light,',
      'Bless-ing with gra-cious sleep the night,',
    ],
  },
  50: {
    tune: 'andernach',
    words: [
      'This day the first of days was made,',
      'When God in light the world ar-rayed;',
      'Or when his Word a-rose a-gain,',
      'And, con-quering death, gave life to men.',
    ],
  },
  51: {
    tune: 'lucisCreator',
    words: [
      'O blest Cre-a-tor of the light,',
      "Who mak'st the day with ra-diance bright,",
      "And o'er the form-ing world didst call",
      'The light from cha-os first of all;',
    ],
  },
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
  65: {
    tune: 'jesuCorona',
    words: [
      'The fast, as taught by ho-ly lore,',
      'We keep in sol-emn course once more:',
      'The fast to all men known, and bound',
      'In for-ty days of year-ly round.',
    ],
  },
  66: {
    tune: 'cannons',
    words: [
      'O kind Cre-a-tor, bow thine ear',
      'To mark the cry, to know the tear',
      'Be-fore thy throne of mer-cy spent',
      'In this thy ho-ly fast of Lent.',
    ],
  },
  67: {
    tune: 'babylonsStreams',
    words: [
      'Now is the heal-ing time de-creed',
      'For sins of heart, of word or deed,',
      'When we in hum-ble fear re-cord',
      'The wrong that we have done the Lord;',
    ],
  },
  68: {
    tune: 'erhaltUns',
    words: [
      'The glo-ry of these for-ty days',
      'We cel-e-brate with songs of praise;',
      'For Christ, by whom all things were made,',
      'Him-self has fast-ed and has prayed.',
    ],
  },
  94: {
    tune: 'andernach',
    words: [
      'The roy-al ban-ners for-ward go;',
      'The Cross shines forth in mys-tic glow;',
      'Where he in flesh, our flesh who made,',
      'Our sen-tence bore, our ran-som paid:',
    ],
  },
  95: {
    tune: 'stThomas',
    words: [
      'Sing, my tongue, the glo-rious bat-tle,',
      'Sing the end-ing of the fray;',
      'Now a-bove the Cross, the tro-phy,',
      'Sound the loud tri-um-phant lay:',
      "Tell how Christ, the world's Re-deem-er,",
      'As a Vic-tim won the day.',
    ],
  },
  123: {
    tune: 'solemnisHaec',
    words: [
      'The day draws on with gold-en light,',
      'Glad songs go echo-ing through the height,',
      'The broad earth lifts an an-swer-ing cheer,',
      'The deep makes moan with wail-ing fear.',
    ],
  },
  125: {
    tune: 'rexGloriose',
    words: [
      "The Lamb's high ban-quet we a-wait",
      'In snow=white robes of roy-al state;',
      "And now, the Red Sea's chan-nel past,",
      'To Christ, our Prince, we sing at last.',
    ],
  },
  141: {
    tune: 'deusTuorumMilitum',
    words: [
      'E-ter-nal Mon-arch, King most high,',
      'Whose Blood hath brought re-demp-tion nigh,',
      'By whom the death of Death was wrought,',
      "And con-quering Gra-ce's bat-tle fought:",
    ],
  },
  142: {
    tune: 'deusTuorumMilitum',
    words: [
      'O Christ, our joy, to whom is given',
      "A throne o'er all the thrones of heaven,",
      'In thee, whose hand all things o-bey,',
      "The world's vain pleas-ures pass a-way.",
    ],
  },
  150: {
    tune: 'monteCassino',
    words: [
      'When Christ our Lord had passed once more',
      'In-to the heaven he left be-fore,',
      'He sent a Com-fort-er be-low',
      "The Fa-ther's prom-ise to be-stow.",
    ],
  },
  151: {
    tune: 'aeternaChristi',
    words: [
      'Re-joice! the year up-on its way',
      'Has brought a-gain that bless-ed day,',
      'When on the cho-sen of the Lord',
      'The Ho-ly Spir-it was out-poured.',
    ],
  },
  159: {
    tune: 'adestoSanctaTrinitas',
    words: [
      'Be pres-ent, Ho-ly Trin-i-ty,',
      'Like splen-dour, and one De-i-ty:',
      'Of things a-bove, and things be-low,',
      'Be-gin-ning, that no end shall know.',
    ],
  },
  160: {
    tune: 'christeDuBeistand',
    words: [
      'Fa-ther most ho-ly, mer-ci-ful and ten-der;',
      'Je-sus our Sav-iour, with the Fa-ther reign-ing;',
      'Spir-it of mer-cy, Ad-vo-cate, De-fend-er,',
      'Light nev-er wan-ing, Light nev-er wan-ing;',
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
  165: {
    tune: 'christeSanctorum',
    words: [
      'Fa-ther, we praise thee, now the night is o-ver,',
      'Ac-tive and watch-ful, stand we all be-fore thee;',
      'Sing-ing we of-fer prayer and med-i-ta-tion:',
      'Thus we a-dore thee.',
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
