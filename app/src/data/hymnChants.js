/*
  The plainsong of the office hymns, from The English Hymnal with Tunes
  (Oxford, 1906; archive.org: theenglishhymnal00milfuoft). Published in 1906,
  so in the public domain in the United States. The book's preface says that
  its office hymn melodies are taken from the manuscripts of the Sarum
  Antiphoner.

  The book prints each melody in square notes and again, in round notes, as
  the top line of the organ part. These are its notes at the pitch of the
  organ part. lines holds one string of ABC notation (abcnotation.com) for
  each staff: a line of the verse, except in Laetabundus, where "|" divides
  two lines and "||" two verses. Every note is a letter alone, for the preface
  says that all are of equal length, and "(GA)" is one syllable. mode is the
  mode the book prints. Where the two printings differ, in the third line of
  Quem terra, the notes are the plainsong staff's: the organ part adds an F.
*/

export const HYMN_CHANTS = {
  conditorAlme: {
    mode: 'iv',
    key: 'Eb',
    lines: [
      'G E G B c c A B',
      'B c A B A G F G',
      'B A F G A G F E',
      'E G A B A G F G',
    ],
  },
  verbumSupernum: {
    mode: 'ii',
    key: 'D',
    lines: [
      'F D F A B c B B',
      'A B d d (cA) B c B',
      'B B c A (FA) G F E',
      'F D F A B c B B',
    ],
  },
  veniRedemptor: {
    mode: 'i',
    key: 'Eb',
    lines: [
      '(EF) (Fc_d) c c (cB) (Bc) B (BA)',
      'c c B (AG) F (GA) (FE) (EF)',
      'C (EF) F (FA) (AF) G F E',
      'B B A (BcB) (GF) (GA) (FE) (EF)',
    ],
  },
  christeRedemptorOmnium: {
    mode: 'i',
    key: 'D',
    lines: [
      'D E (FA) (AG) (FE) G (FED) E',
      '(DF) A (AB) B (BA) (Ad) (cBA) B',
      '(Bd) A (AG) F (ED) E (EF) F',
      'D E (FA) (AG) (FE) G (FED) E',
    ],
  },
  aSolisOrtus: {
    mode: 'iii',
    key: 'D',
    lines: [
      'E F G (AB) E (FGA) (GF) F',
      'A (Bd) d (dc) (BA) (Bc) c c',
      'B (Bde) d (dc) (BA) (BdcB) (AG) (FGAB)',
      'E F G B (BdcB) (AFGA) (GF) F',
    ],
  },
  laetabundus: {
    mode: 'v',
    key: 'E',
    lines: [
      'E (FE) (FG) E | A (Bc) B A (Bc) A (BA) B',
      'E (FE) (FG) E || E (EF) G (GF) A (AF) G',
      'G B B (GF) A (AF) G | E (FE) (FG) E',
      'E (E=D) (CB,) (B,C) E E (FE) | E (EF) G (EF) A (AF) G',
      'E (FE) (FG) E || B B c A B (AGF) G',
      'B G A (GF) (EFG) G G | A (FE) (FGE) E',
      'B B d e c A B | e d (dc) B c A (BG)',
      'B G A (GF) (EFG) G G | A (FE) (FGE) E',
      'C E F =D F E | C E F =D F E',
      'G B A (GF) E | F =D F E',
    ],
  },
  sancteDeiPretiose: {
    mode: 'i',
    key: 'F',
    lines: [
      'd d d (cB) c d d G',
      'B c A B G F G',
      'B G A B c d (cBA) G',
      'A B A G A G F',
      'D (FG) G (GF) B c c B',
      'd c (BA) (BcBA) G F G',
    ],
  },
  hostisHerodes: {
    mode: 'iii',
    key: 'D',
    lines: [
      'A (ABcdB) A (GF) E (EGF) (GA) A',
      'A (Bd) d (dc) (BA) (Bc) c c',
      'B (Bde) d (dc) (BA) (BdcB) (AG) (FGAB)',
      'E F G B (BdcB) (AFGA) (GF) F',
    ],
  },
  deusCreatorOmnium: {
    mode: 'iv',
    key: 'Eb',
    lines: [
      'A G B (cB) A (Bc) (BAG) G',
      'F (Fc) c c (cB) (ce) (cB) (Bc)',
      'c c B (cB) A B (AG) F',
      'A G B (cB) A (Bc) (BAG) G',
    ],
  },
  primoDierum: {
    mode: 'iv',
    key: 'D',
    lines: [
      'E F G A (FA) G F G',
      'E F G A (FA) G F (EFE)',
      'F D F (AB) (B=c) B A B',
      'B B B A G A G F',
    ],
  },
  lucisCreator: {
    mode: 'viii',
    key: 'C',
    lines: [
      '(GAGG) F (Ac) c G (AG) (FG) G',
      '(Gd) (ded) c (cB) A (cB) (AG) (GAG)',
      'D (DFE) (FG) (GA) (GF) G (GA) A',
      'c (cdc) A (_BA) G (AG) (FG) G',
    ],
  },
  splendorPaternae: {
    mode: 'i',
    key: 'C',
    lines: [
      'F F G A _B A G A',
      'A G c c G A _B (AG)',
      'A A G A G F E F',
      'G A G F E (FG) E D',
    ],
  },
  immenseCaeli: {
    mode: 'ii',
    key: 'D',
    lines: [
      'G G A B A A G F',
      'A F G E D G G G',
      'G G A B A A G F',
      'A F G E D G E E',
    ],
  },
  exMoreDocti: {
    mode: 'i',
    key: 'Eb',
    lines: [
      'G B (Bc) c (BA) B B c',
      'B G A B (AG) F (EG) G',
      'G B (Bc) (cB) (GF) A (GF) (FG)',
      'E (AG) (AB) (AG) E (GA) F F',
    ],
  },
  audiBenigne: {
    mode: 'ii',
    key: 'F',
    lines: [
      '(GF) G (BA) B (GA) (AG) (FG) G',
      '(BA) (Bc) (cBA) G (BA) (GA) (GF) F',
      'F G A (BA) G (BA) (Bc) c',
      '(FG) (Bc) A (BA) G (AG) (FG) G',
    ],
  },
  ecceTempus: {
    mode: 'iii',
    key: 'C',
    lines: [
      'G (AB) (BA) c (BA) G A B',
      'G B G A E F E D',
      'G B A c d (cB) A G',
      '(Ac) G A F (GA) G (FE) E',
    ],
  },
  clarumDecus: {
    mode: 'ii',
    key: 'F',
    lines: [
      '(FG) G (GB) F (GB) (BA) (GA) A',
      'c (BA) G A (BA) G (FG) G',
      '(Gc) G (Gc) B (BA) (GA) (GF) F',
      'F G A (BA) G (AG) (FG) G',
    ],
  },
  vexillaRegis: {
    mode: 'i',
    key: 'Eb',
    lines: [
      'A (B_d) d (cBA) B (BcB) A (GF)',
      'B B c (AGF) A (GA) (FE) (EF)',
      'F F A (FE) A (ABc) B (BA)',
      'A (Ac_dcB) c (AGF) A (GA) (FE) (EF)',
    ],
  },
  pangeLingua: {
    mode: 'iii',
    key: 'C',
    lines: [
      'E E E D G G (Ac) c',
      '(cd) c c c A c (BAG)',
      'G A c B A G A A',
      'A B G ^F E A (AD)',
      'G G G E G A A G',
      'A B G (AG) F D E',
    ],
  },
  auroraLucis: {
    mode: 'v',
    key: 'G',
    lines: [
      'G G A B c B A G',
      'c c c B G A c (cdcB)',
      'A B c d B c B A',
      'A B c B A B A G',
    ],
  },
  tristesErant: {
    mode: 'iv',
    key: 'D',
    lines: [
      'G (GGF) E F A B G F',
      'A B A (Bddc) A A G (AB)',
      'B B A (Bddc) (AG) B B (EGGF)',
      '(FE) D (FA) (AGB) (AG) A (GF) F',
    ],
  },
  adCenamAgni: {
    mode: 'viii',
    key: 'C',
    lines: [
      'G c (AG) (cB) (cd) c B A',
      'A (AG) (EF) G (EG) F E D',
      'E E (DC) G (GA) c c B',
      '(cd) (cB) (AG) B (ABc) A G G',
    ],
  },
  aeterneRex: {
    mode: 'viii',
    key: 'C',
    lines: [
      'G (GABcA) (GF) (AG) (ABcBAG) (AG) (FG) G',
      'G (GcB) (cd) d (cB) (AG) (Ac) c',
      'c A c G (GA) (AG) (FG) G',
      'F (AG) (Ac) (cB) (AG) (AG) (FG) G',
    ],
  },
  jamChristusAstra: {
    mode: 'i',
    key: 'C',
    lines: [
      'D D F D (DC) F G A',
      '(AG) c (cd) c (cB) A G A',
      'A A (AcBA) (GF) (ED) F (ED) (DE)',
      'C (ED) G (GAG) (FE) D C D',
    ],
  },
  adestoSanctaTrinitas: {
    mode: 'iii',
    key: 'D',
    lines: [
      '(FE) A (Bd) (ddc) (BA) B (AG) F',
      '(GGF) E (EB) B (AB) A (GF) F',
      '(EB=c) B (BA) (Bdd^c) (BA) B (AG) (AB)',
      '(BA) B (AG) A E (FGA) (GF) F',
    ],
  },
  oPaterSancte: {
    mode: 'iv',
    key: 'Eb',
    lines: [
      'A F G G G G G B c c B',
      'c _d c B B c B A F G G',
      'A F E F F A B c B B A',
      'c B A G G',
    ],
  },
  oLuxBeata: {
    mode: 'viii',
    key: 'D',
    lines: [
      '(AB) (AGFG) E F G (AB) (BA) A',
      '(AB) (AGFG) E F G (AB) (BA) A',
      '(AB) d (cd) B (AG) (AB) (AGF) F',
      '(GA) (AGFG) E F G (AB) (BA) A',
    ],
  },
  nocteSurgentes: {
    mode: 'vi',
    key: 'Bb',
    lines: [
      'G B (AG) B B G A F G B B',
      'B B B c B B B B c d c',
      'd c B c B c d B A (GB) F',
      'G F G B B',
    ],
  },
  annueChriste: {
    mode: 'i',
    key: 'C',
    lines: [
      '(DAAB) G (AB) c (BA) d c (BA) G c (BAG) A',
      'A (AcBA) G (FGF) (ED) G (AB) c (BA) G A A',
      'd (cB) (cd) (cB) A B c A B G A A',
      'A (AcBA) G (FGF) (ED) E F D E C D D',
    ],
  },
  aeternaChristiMunera: {
    mode: 'iii',
    key: 'C',
    lines: [
      'E E (ED) G (GA) c c (BA)',
      'B c A A G (ABcB) (AG) G',
      '(GA) c B A G B G (AG)',
      '(Ac) G A (GFFE) D (FGAG) (FE) E',
    ],
  },
  exsultetCaelum: {
    mode: 'viii',
    key: 'C',
    lines: [
      'G (AB) c (BA) G A F G',
      'B d c B d c (BA) G',
      'G A F G E F (ED) C',
      'G (AB) c (BA) G A F G',
    ],
  },
  sanctorumMeritis: {
    mode: 'vii',
    key: 'A',
    lines: [
      'E G A (Bc) A B',
      'E (FG) A (GFE) F E',
      'E G A (Bc) A B',
      'E (FG) A (GFE) F E',
      'A B c e d c',
      'e d c B A (GF)',
      '(GAB) F (EFD) F (EF) G (AGF) E',
    ],
  },
  isteConfessor: {
    mode: 'i',
    key: 'F',
    lines: [
      '(GB) G G F G B B G A A G',
      '(Gd_e) d d (dc) (cd) B (cd) c (Bc) (cBA) G',
      '(Gc) (BA) (GF) G F (BA) (Bc) (BA) (GF) (GA) A',
      '(GB) G G F G',
    ],
  },
  aveMarisStella: {
    mode: 'i',
    key: 'D',
    lines: [
      'E (BB) A (Bc) e (dcBA)',
      'B B (EF) A (GF) E',
      'G F A B (BB) E',
      'F A F G (FED) E',
    ],
  },
  quemTerra: {
    mode: 'ii',
    key: 'F',
    lines: [
      'G (GFEF) (DC) F (GB) (BA) G A',
      'c (cB) A (BA) G (AG) (FG) G',
      '(Gc) c (cB) c (cdc) (BA) G (GAGF)',
      '(BA) (Bc) A (BA) G (AG) (FG) G',
    ],
  },
  festumMatris: {
    mode: 'i',
    key: 'F',
    lines: [
      'F (FG) G (GF) B A G F',
      'B c d (cB) c c d',
      'B c d c (BA) (BcBA) G G',
      'G (Gc) B (BG) A G F',
      'D (FG) G (GF) B c c B',
      'd c (BA) (BcBA) G F G',
    ],
  },
  christeSanctorum: {
    mode: 'i',
    key: 'C',
    lines: [
      'A G A (GFEF) (DC) G G F G A A',
      'A c d (cBA) A _B G F G A A',
      'A G A (GFEF) (DC) G G F (GA) (AGF) F',
      '(FGAG) E (FE) D D',
    ],
  },
  rectorPotens: {
    mode: 'ii',
    key: 'C',
    lines: [
      'A G A c d c B A',
      'd d c d (cB) A G A',
      'A A B G E G A A',
      'A G A c d c B A',
    ],
  },
  teLucisFeast: {
    mode: 'viii',
    key: 'C',
    lines: [
      'A c A A B c A A',
      'A A B (cB) (AG) A G F',
      'A A G (ABcB) A A G (A_BA)',
      'A A G F A A G G',
    ],
  },
  teLucisFeria: {
    mode: 'viii',
    key: 'Bb',
    lines: [
      'G B B B B c B A',
      'G G G G A A G F',
      'A A G F D F G G',
      'B B B B G A G F',
    ],
  },
};

/*
  The chant of each hymn in data/officeHymns.js. leaf is the page where the
  book prints it, in the scan at archive.org, as its links count pages
  (".../page/n32"). The words under the notes are those of the modern tune
  (data/hymnTunes.js) unless words are given here; Laetabundus has two verses
  under each staff. laterVerses is for a hymn sung from a later verse, by the
  number of that verse. feria is the chant for days that are not Sundays or
  feasts.
*/
export const CHANTS_FOR_HYMNS = {
  1: { chant: 'conditorAlme', leaf: 32 },
  2: { chant: 'verbumSupernum', leaf: 33 },
  14: { chant: 'veniRedemptor', leaf: 55 },
  17: { chant: 'christeRedemptorOmnium', leaf: 59 },
  18: { chant: 'aSolisOrtus', leaf: 61 },
  22: {
    chant: 'laetabundus',
    leaf: 67,
    source: 'the Sarum Gradual',
    words: [
      [
        'Come re-joic-ing, Faith-ful men, with rap-ture sing-ing',
        "Mon-arch's Mon-arch, From a ho-ly maid-en spring-ing,",
      ],
      [
        'Al-le-lu-ya! An-gel of the Coun-sel here,',
        'Might-y won-der! He a sun who knows no night,',
      ],
      [
        'Sun from star, he doth ap-pear, Born of maid-en:',
        'She a star whose pal-er light Fad-eth nev-er.',
      ],
      [
        'As a star its kin-dred ray, Ma-ry doth her Child dis-play,',
        'Still un-dimmed the star shines on, And the maid-en bears a Son,',
      ],
      [
        'Like in na-ture; Leb-a-non his ce-dar tall',
        'Pure as ev-er. From the high-est, him we name',
      ],
      [
        'To the hys-sop on the wall Low-ly bend-eth;',
        'Word of God, to hu-man frame Now de-scend-eth.',
      ],
      [
        'Yet the syn-a-gogue de-nied What E-sai-as had de-scried:',
        'If her proph-ets speak in vain, Let her heed a Gen-tile strain,',
      ],
      [
        'Blind-ness fell up-on the guide, Proud, un-heed-ing.',
        'And, from mys-tic Sib-yl, gain Light and lead-ing.',
      ],
      [
        'No long-er then de-lay, Hear what the Scrip-tures say,',
        'Turn and this Child be-hold, That ver-y Son, of old',
      ],
      [
        'Why be cast a-way A race for-lorn?',
        "In God's writ fore-told, A maid hath borne.",
      ],
    ],
  },
  31: { chant: 'sancteDeiPretiose', leaf: 85 },
  38: { chant: 'hostisHerodes', leaf: 93 },
  49: { chant: 'deusCreatorOmnium', leaf: 107 },
  50: { chant: 'primoDierum', leaf: 109 },
  51: { chant: 'lucisCreator', leaf: 111 },
  52: { chant: 'splendorPaternae', leaf: 113 },
  53: { chant: 'splendorPaternae', leaf: 113 },
  54: { chant: 'splendorPaternae', leaf: 113 },
  55: { chant: 'splendorPaternae', leaf: 113 },
  56: { chant: 'splendorPaternae', leaf: 113 },
  57: { chant: 'splendorPaternae', leaf: 113 },
  58: { chant: 'immenseCaeli', leaf: 119 },
  59: { chant: 'immenseCaeli', leaf: 119 },
  60: { chant: 'immenseCaeli', leaf: 119 },
  61: { chant: 'immenseCaeli', leaf: 119 },
  62: { chant: 'immenseCaeli', leaf: 119 },
  65: { chant: 'exMoreDocti', leaf: 123 },
  66: { chant: 'audiBenigne', leaf: 125 },
  67: { chant: 'ecceTempus', leaf: 127 },
  68: { chant: 'clarumDecus', leaf: 129 },
  94: { chant: 'vexillaRegis', leaf: 161 },
  95: { chant: 'pangeLingua', leaf: 163 },
  96: { chant: 'pangeLingua', leaf: 163 },
  123: {
    chant: 'auroraLucis',
    leaf: 197,
    words: [
      'The day draws on with gold-en light,',
      'Glad songs go echo-ing through the height,',
      'The broad earth lifts an an-swering cheer,',
      'The deep makes moan with wail-ing fear.',
    ],
    laterVerses: { 4: { chant: 'tristesErant', leaf: 198 } },
  },
  124: { laterVerses: { 4: { chant: 'tristesErant', leaf: 198 } } },
  125: { chant: 'adCenamAgni', leaf: 207 },
  141: { chant: 'aeterneRex', leaf: 231 },
  142: { chant: 'aeterneRex', leaf: 231 },
  150: { chant: 'jamChristusAstra', leaf: 241 },
  151: { chant: 'veniRedemptor', leaf: 243 },
  159: { chant: 'adestoSanctaTrinitas', leaf: 257 },
  160: {
    chant: 'oPaterSancte',
    leaf: 259,
    words: [
      'Fa-ther most ho-ly, mer-ci-ful and ten-der;',
      'Je-sus our Sav-iour, with the Fa-ther reign-ing;',
      'Spir-it of mer-cy, Ad-vo-cate, De-fend-er,',
      'Light nev-er wan-ing;',
    ],
  },
  164: { chant: 'oLuxBeata', leaf: 267 },
  165: { chant: 'nocteSurgentes', leaf: 269 },
  174: { chant: 'annueChriste', leaf: 283 },
  175: { chant: 'aeternaChristiMunera', leaf: 285 },
  176: { chant: 'exsultetCaelum', leaf: 287 },
  180: { chant: 'veniRedemptor', leaf: 293 },
  181: { chant: 'exsultetCaelum', leaf: 295 },
  182: { chant: 'sanctorumMeritis', leaf: 297 },
  183: { chant: 'exsultetCaelum', leaf: 299 },
  188: { chant: 'isteConfessor', leaf: 307 },
  189: { chant: 'exsultetCaelum', leaf: 309 },
  208: { chant: 'isteConfessor', leaf: 329 },
  213: { chant: 'aveMarisStella', leaf: 341 },
  214: { chant: 'quemTerra', leaf: 343 },
  223: { chant: 'isteConfessor', leaf: 353 },
  224: { chant: 'isteConfessor', leaf: 353 },
  226: { chant: 'annueChriste', leaf: 357 },
  228: { chant: 'festumMatris', leaf: 359 },
  229: { chant: 'sancteDeiPretiose', leaf: 361 },
  230: { chant: 'sancteDeiPretiose', leaf: 361 },
  231: { chant: 'festumMatris', leaf: 365 },
  233: { chant: 'veniRedemptor', leaf: 367 },
  234: { chant: 'aeterneRex', leaf: 369 },
  241: { chant: 'festumMatris', leaf: 381 },
  242: { chant: 'christeSanctorum', leaf: 383 },
  249: { chant: 'veniRedemptor', leaf: 391 },
  261: { chant: 'rectorPotens', leaf: 410 },
  264: { chant: 'teLucisFeast', feria: 'teLucisFeria', leaf: 413 },
};
