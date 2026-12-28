/*
  The hymns for Compline through the year from The Hymner (Plainsong and
  Mediaeval Music Society, London, 2nd ed., 1905), G. H. Palmer's English book
  of the hymns of the Sarum Breviary (archive.org: TheHymner). Published in
  1905, so in the public domain in the United States.

  They are nos. 107-112; helpers/officeHymns.js says which is sung when. The
  book's no. 106, for ordinary days, is "Te lucis ante terminum", for which the
  app keeps The English Hymnal's version (no. 264).

  Texts follow the book, verse for verse, with its spelling ("Jesu",
  "hallow'd") and punctuation, read from the pages themselves. The dates of the
  hymns and the names of translators are those of its indexes, which call a
  translation from several hands "Cento". leaf is where the hymn starts in the
  scan, as in data/officeHymns.js.
*/

const amen = (verse) => [...verse.slice(0, -1), `${verse.at(-1)} Amen.`];

/*
  The book's doxologies for no. 107, its "Special Doxologies" (pp. 109-110)
  being for the days they name.
*/
export const DOXOLOGIES = {
  ordinary: [
    amen([
      'All laud to God the Father be;',
      'All praise, eternal Son, to thee;',
      'All glory, as is ever meet,',
      'To God the holy Paraclete.',
    ]),
  ],
  // From Christmas to Candlemas, and on feasts of the Blessed Virgin Mary.
  virginBorn: [
    amen([
      'All honour, laud, and glory be,',
      'O Jesu, Virgin-born to thee:',
      'All glory, as is ever meet,',
      'To Father and to Paraclete.',
    ]),
  ],
  // The Epiphany and its octave.
  epiphany: [
    amen([
      'All glory, Lord, to thee we pay',
      'For thine Epiphany to-day:',
      'All glory, as is ever meet,',
      'To Father and to Paraclete.',
    ]),
  ],
  // Ascension Day till Whitsun Day.
  ascension: [
    [
      'Be thou our Joy, and thou our Guard,',
      'Who art to be our great Reward:',
      'Our glory and our boast in thee',
      'For ever and for ever be!',
    ],
    amen([
      'All glory, Lord, to thee we pay,',
      "Ascending o'er the stars to-day:",
      'All glory, as is ever meet,',
      'To Father and to Paraclete.',
    ]),
  ],
  // Whitsun Day till Trinity Sunday.
  whitsun: [
    [
      'Thou once in every holy breast',
      'Didst bid indwelling grace to rest:',
      'This day our sins, we pray, release,',
      'And in our time, O Lord, give peace.',
    ],
    amen([
      'To God the Father, God the Son,',
      'And God the Spirit, praise be done:',
      'And Christ the Lord upon us pour',
      "The Spirit's gift for evermore.",
    ]),
  ],
};

/** The last line of no. 112 on the Feast of the Holy Name. */
export const HOLY_NAME_ENDING =
  'These be thy titles, Jesu, to thee be all honour and glory. Amen.';

export const COMPLINE_HYMNS = {
  // Its doxology changes with the day: see DOXOLOGIES.
  107: {
    leaf: 122,
    latin: 'Salvator mundi, Domine',
    author: '6th or 7th cent.',
    translator: 'several hands',
    verses: [
      [
        'Thee, Saviour of the world, we pray,',
        'Who hast preserved us through the day,',
        "This night protect us by thy pow'r,",
        'And shield and save us hour by hour.',
      ],
      [
        'Be with us now, in mercy nigh,',
        'And spare thy servants when they cry;',
        'Our sins blot out, our prayers receive,',
        'Our darkness lighten, and forgive.',
      ],
      [
        "O let not sleep o'ercome the soul,",
        'Nor Satan with his spirits foul;',
        'Our flesh keep chaste, that it may be',
        'An holy temple unto thee.',
      ],
      [
        'To thee, who dost our souls renew,',
        'With heart-felt vows we humbly sue,',
        'That pure in heart, and free from stain,',
        'We from our beds may rise again.',
      ],
    ],
  },
  108: {
    leaf: 123,
    latin: 'Christe, qui Lux es et Dies',
    author: '5th or 6th cent.',
    translator: 'several hands',
    verses: [
      [
        'O Christ, that art the Light and Day,',
        "'Fore whom the darkness flees away:",
        'Thee Very Light of Light we own,',
        'Who hast thy glorious light made known.',
      ],
      [
        'All-holy Lord, to thee we bend;',
        'Thy servants through this night defend:',
        'O grant us calm repose in thee,',
        'A quiet night from perils free.',
      ],
      [
        'Let not dull sleep the soul oppress,',
        'Nor crafty foe the heart possess,',
        "Nor Satan's wiles the flesh allure,",
        'To make us in thy sight impure.',
      ],
      [
        'Let but the eyes due slumber take,',
        'The heart to thee be aye awake;',
        'And thy right hand protection be',
        'To them who love and trust in thee.',
      ],
      [
        'Look down, O Lord, our strong defence,',
        "Repress our foes' proud insolence:",
        'Preserve and govern us for good—',
        'The purchase of thy precious blood.',
      ],
      [
        'Remember us, dear Lord, we pray,',
        'Pent in this cumbering frame of clay:',
        'Thou only canst the soul defend;',
        'Be with us, Saviour, to the end.',
      ],
      ...DOXOLOGIES.ordinary,
    ],
  },
  109: {
    leaf: 124,
    latin: 'Cultor Dei memento',
    author: 'Prudentius, 4th cent.',
    translator: 'several hands',
    verses: [
      [
        'Servant of God! remember',
        "The hallow'd Font's bedewing;",
        'The Seal of Confirmation,',
        'Thine inner man renewing.',
      ],
      [
        'Take heed when, called by slumber,',
        'All chastely thou reclinest,',
        'That with the holy symbol',
        'Thy brow and breast thou signest.',
      ],
      [
        'The Cross doth chase all evil,',
        'Before it darkness flieth;',
        'That soul abideth steadfast',
        'Which on this Sign relieth.',
      ],
      [
        "Far hence! ye wand'ring phantoms",
        'Of wild unquiet dreaming;',
        'Begone! thou arch-deceiver,',
        'With thine unwearied scheming.',
      ],
      [
        'O serpent, ever subtil,',
        "Who toils unnumber'd weavest,",
        'And with thy guileful windings',
        'Our hearts of peace bereavest,',
      ],
      [
        'Avaunt! for Christ is with us,',
        'Yea, Christ is here; then vanish!',
        "This Sign—full well thou know'st it—",
        'Thy ghostly crew shall banish.',
      ],
      [
        'What though the weary body',
        'Awhile its rest be taking,',
        "The soul shall, e'en in slumber,",
        'To thoughts of Christ be waking.',
      ],
      amen([
        'Laud to the Sire eternal,',
        'To Christ, true King of heaven,',
        'And Paraclete most holy,',
        'Be now and ever given.',
      ]),
    ],
  },
  110: {
    leaf: 125,
    latin: 'Jesu Salvator seculi',
    author: '10th or 11th cent.',
    translator: 'J. M. Neale',
    verses: [
      [
        "Jesu, who brought'st redemption nigh,",
        'Word of the Father, God most high:',
        'O Light of Light, to man unknown,',
        'And watchful Guardian of thine own.',
      ],
      [
        'Thy hand Creation made and guides;',
        'Thy wisdom time from time divides:',
        "By this world's cares and toils opprest,",
        'O give our weary bodies rest.',
      ],
      [
        'That, while in frames of sin and pain',
        'A little longer we remain,',
        'Our flesh may here in such wise sleep,',
        'That watch with Christ our souls may keep.',
      ],
      [
        'O free us, while we dwell below,',
        'From insults of our ghostly foe,',
        "That he may ne'er victorious be",
        "O'er them that are redeem'd by thee.",
      ],
      [
        "We pray thee, King with glory deck'd,",
        'In this our Paschal joy, protect',
        'From all that death would fain effect,',
        "Thy ransom'd flock, thine own elect.",
      ],
      amen([
        'To thee who, dead, again dost live,',
        'All glory, Lord, thy people give:',
        'All glory, as is ever meet,',
        'To Father and to Paraclete.',
      ]),
    ],
  },
  111: {
    leaf: 126,
    latin: 'Jesu nostra redempcio',
    author: '7th or 8th cent.',
    translator: 'J. M. Neale',
    verses: [
      [
        'Jesu, Redemption all divine,',
        'Whom here we love, for whom we pine,',
        "God, working out creation's plan,",
        'And, in the latter time, made Man:',
      ],
      [
        'What love of thine was that, which led',
        'To take our woes upon thy head,',
        'And pangs and cruel death to bear,',
        "To ransom us from death's despair!",
      ],
      [
        "To thee hell's gate gave ready way,",
        'Demanding there his captive prey:',
        "And now, in pomp and victor's pride,",
        "Thou sittest at the Father's side.",
      ],
      [
        'Let very mercy force thee still',
        'To spare us, conquering all our ill;',
        'And, granting that we ask, on high',
        'With thine own face to satisfy.',
      ],
      ...DOXOLOGIES.ascension,
    ],
  },
  // A sequence in hexameters, printed as one block without verses.
  112: {
    leaf: 126,
    latin: 'Alma chorus Domini',
    author: 'Notker, 9th cent.',
    translator: 'several hands',
    verses: [
      [
        "Now let our voices rehearse our Lord's dear titles in order:",
        'Saviour, Emmanuél, Sabaóth, Adonäy, Messias,',
        'Consubstantial, the Way and the Life, the Hand, Only-begotten,',
        'Wisdom and Might, Beginning, the First-born of every creature,',
        'Alpha and O we name him, at once both the Head and the Ending,',
        'Fountain and Source of all good, our Advocate and Mediator,',
        'He is the Heifer, the Lamb, Sheep, Ram, the Worm, Serpent, and Lion,',
        'Mouth and Word of God, Light, Sun, Glory, Splendour, and Image,',
        'Blossom, Bread, Vine, Door, Rock, Mountain, and Stone of the Corner,',
        'Angel, and Spouse of his Church, the Shepherd, the Priest, and the Prophet,',
        'Mighty, Immortal, Supreme, the Lord God Omnipotent, Jesus:',
        'O may he save us, whose be the glory for ages of ages. Amen.',
      ],
    ],
  },
};
