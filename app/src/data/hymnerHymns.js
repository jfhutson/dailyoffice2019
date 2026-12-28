/*
  Hymns from The Hymner (Plainsong and Mediaeval Music Society, London, 2nd
  ed., 1905), G. H. Palmer's English book of the hymns of the Sarum Breviary
  (archive.org: TheHymner). Published in 1905, so in the public domain in the
  United States. It marks each hymn with its hour: M. (Mattins), L. (Lauds),
  E. (Evensong), or one of the lesser hours.

  Only the hymns that data/officeHymns.js does not have are here;
  helpers/officeHymns.js says which is sung when.

  Texts follow the book, verse for verse, with its spelling ("Jesu",
  "hallow'd") and punctuation, read from the pages themselves. The dates of the
  hymns and the names of translators are those of its indexes, which call a
  translation from several hands "Cento". leaf is where the hymn starts in the
  scan, as in data/officeHymns.js.

  A hymn with a doxology is printed here without its last verse, which changes
  with the season: doxology names its ordinary one in DOXOLOGIES.
*/

const amen = (verse) => [...verse.slice(0, -1), `${verse.at(-1)} Amen.`];

/*
  The two doxologies of ordinary days, and the "Special Doxologies" (pp.
  109-110) for the days they name.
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
  father: [
    amen([
      'O Father, that we ask be done,',
      'Through Jesus Christ, thine only Son:',
      'Who, with the holy Ghost and thee,',
      'Shall live and reign eternally.',
    ]),
  ],
  // From Christmas to Candlemas, and on feasts of the Blessed Virgin Mary.
  virginBorn: [
    amen([
      'All honour, laud, and glory be,',
      'O Jesu, Virgin-born, to thee:',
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
  // Low Sunday till Ascension Day.
  easter: [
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

export const HYMNER_HYMNS = {
  3: {
    leaf: 11,
    latin: 'Vox clara ecce intonat',
    author: '5th or 6th cent.',
    translator: 'several hands',
    verses: [
      [
        'Hark to the voice whose thrilling tone',
        'Bids shadows of the night begone!',
        'Vain dreams of earth, and visions, fly!',
        'Christ in his might shines forth on high.',
      ],
      [
        'Now let the sluggard soul arise,',
        "Which stain'd by sin and wounded lies:",
        'All breath of ill dispelling far,',
        'Riseth anew the Morning Star.',
      ],
      [
        "From heav'n the Lamb is sent below,",
        'Freely to pay the debt we owe:',
        'For this his loving mercy shewn',
        'With tearful joy our thanks we own.',
      ],
      [
        'That when he shall again appear,',
        'And trembling earth is girt with fear,',
        'He may to scourge our sins forbear,',
        'And shield us with his kindly care.',
      ],
      [
        'To God the Father, God the Son,',
        'And God the Spirit, Three in One,',
        'Laud, honour, might, and glory be',
        'From age to age eternally. Amen.',
      ],
    ],
  },
  9: {
    leaf: 17,
    latin: 'A Patre Unigenitus',
    author: '10th or 11th cent.',
    translator: 'J. M. Neale',
    verses: [
      [
        "Sent down by God to this world's frame",
        'The Only Son through Mary came:',
        "And hallow'd by his Cross the wave,",
        'To give new life, and man to save.',
      ],
      [
        "From highest heav'n he came on earth;",
        'He took the form of man at birth:',
        "Redeem'd by death the world he made,",
        'And gives us joys that cannot fade.',
      ],
      [
        'Glide on, thou glorious Sun, and bring',
        'The gift of healing on thy wing:',
        'The clearness of thy light dispense',
        "To all thy people's ev'ry sense.",
      ],
      [
        'Abide with us, O Lord, to-day,',
        'Chase night and all its shades away:',
        "The stains of ev'ry sin remove,",
        'And give us healing of thy love.',
      ],
      [
        'We, knowing thou didst come of yore,',
        'Believe thou shalt return once more:',
        'The glorious flock of thine elect',
        'With thy defending shield protect.',
      ],
      [
        'All glory, Lord, to thee we pay',
        'For thine Epiphany to-day:',
        'All glory, as is ever meet,',
        'To Father and to Paraclete. Amen.',
      ],
    ],
  },
  12: {
    leaf: 20,
    latin: 'Eterne rerum Conditor',
    author: 'St. Ambrose, 4th cent.',
    translator: 'W. J. Copeland',
    doxology: 'ordinary',
    verses: [
      [
        'Maker of all, eternal King,',
        'Who day and night about dost bring:',
        'Who, weary mortals to relieve,',
        'Dost in their times the seasons give:',
      ],
      [
        'Now the shrill cock proclaims the day,',
        "And calls the sun's awak'ning ray—",
        "The wand'ring pilgrim's guiding light,",
        'That marks the watches night by night.',
      ],
      [
        "Rous'd at the note, the morning star",
        "Heav'n's dusky veil uplifts afar:",
        "Night's vagrant bands no longer roam,",
        'But from their dark ways hie them home.',
      ],
      [
        "The encouraged sailor's fears are o'er,",
        'The foaming billows rage no more:',
        "Lo! e'en the very Church's Rock",
        'Melts at the crowing of the cock.',
      ],
      [
        'O let us then like men arise;',
        'The cock rebukes our slumbering eyes,',
        'Bestirs who still in sleep would lie,',
        'And shames who would their Lord deny.',
      ],
      [
        'New hope his clarion-note awakes,',
        'Sickness the feeble frame forsakes,',
        'The robber sheathes his lawless sword,',
        'Faith to the fallen is restored.',
      ],
      [
        'Look on us, Jesu, when we fall,',
        'And with that look our souls recall:',
        'If thou but look, our sins are gone,',
        'And with due tears our pardon won.',
      ],
      [
        'Shed through our hearts thy piercing ray,',
        "Our souls' dull slumber drive away:",
        'Thy Name be first on every tongue,',
        'To thee our earliest praises sung.',
      ],
    ],
  },
  14: {
    leaf: 23,
    latin: 'Somno refectis artubus',
    author: 'St. Ambrose, 4th cent.',
    translator: 'J. M. Neale',
    doxology: 'father',
    verses: [
      [
        "Our limbs refresh'd with slumber now,",
        "And sloth cast off, in pray'r we bow:",
        'And while we sing thy praises dear,',
        'O Father, be thou present here.',
      ],
      [
        'To thee our earliest morning song,',
        "To thee our hearts' full pow'rs belong:",
        'And thou, O holy One, prevent',
        'Each following action and intent.',
      ],
      [
        'As shades at morning flee away,',
        'And night before the star of day:',
        'So each transgression of the night',
        'Be purged by thee, celestial Light!',
      ],
      [
        'Cut off, we pray thee, each offence,',
        "And ev'ry lust of thought and sense:",
        'That by their lips who thee adore',
        "Thou may'st be prais'd for evermore.",
      ],
    ],
  },
  17: {
    leaf: 26,
    latin: 'Consors Paterni Luminis',
    author: 'St. Ambrose, 4th cent.',
    translator: 'J. W. Chadwick and J. D. Chambers',
    doxology: 'father',
    verses: [
      [
        'O Light of Light, O Dayspring bright,',
        "Co-equal in thy Father's light:",
        "Assist us, as with pray'r and psalm",
        'Thy servants break the twilight calm.',
      ],
      [
        'All darkness from our minds dispel,',
        'And turn to flight the hosts of hell:',
        'Bid sleepfulness our eyelids fly,',
        "Lest overwhelm'd in sloth we lie.",
      ],
      [
        'Jesu! thy pardon kind and free',
        'Bestow on us who trust in thee:',
        'And as thy praises we declare,',
        "O with acceptance hear our pray'r.",
      ],
    ],
  },
  20: {
    leaf: 28,
    latin: 'Rerum Creator optime',
    author: 'Ascribed to St. Gregory the Great, 6th cent.',
    translator: 'several hands',
    doxology: 'father',
    verses: [
      [
        'Maker of all things, God of love,',
        'Our Ruler, hear us from above!',
        'From harmful slumber set us free,',
        "Lest steep'd in sloth thy servants be.",
      ],
      [
        'To thee, O holy Christ, we pray,',
        'Our sins, though great, to purge away:',
        'The chains of night that held our eyes',
        'We break, and to confession rise.',
      ],
      [
        'To thee we raise our hearts, our hands,',
        'Obedient to thine old commands,',
        "Erst by the Prophet's mouth decreed,",
        'And taught by Paul in very deed.',
      ],
      [
        'Thine eye our evil acts hath known,',
        'To thee our secret sins we own,',
        'To thee we pour our suppliant cry,',
        'O pardon our iniquity.',
      ],
    ],
  },
  23: {
    leaf: 31,
    latin: 'Nox atra rerum contegit',
    author: 'Ascribed to St. Gregory the Great, 6th cent.',
    translator: 'J. W. Chadwick',
    doxology: 'father',
    verses: [
      [
        'The dusky veil of night hath laid',
        'The varied hues of earth in shade:',
        'Before thee, righteous Judge of all,',
        'We contrite in confession fall.',
      ],
      [
        'Take far away our load of sin,',
        'Our soilèd minds make clean within:',
        'Thy sovran grace, O Christ, impart,',
        'From all offence to guard our heart.',
      ],
      [
        'For lo! our mind is dull and cold,',
        "Envenom'd by sin's baneful hold:",
        'Fain would it now the darkness flee,',
        'And seek, Redeemer, unto thee.',
      ],
      [
        'Far from it drive the shades of night,',
        'Its inmost darkness put to flight;',
        'Till in the daylight of the Blest',
        'It joys to find itself at rest.',
      ],
    ],
  },
  26: {
    leaf: 34,
    latin: 'Tu Trinitatis Unitas',
    author: 'Ascribed to St. Gregory the Great, 6th cent.',
    translator: 'J. W. Chadwick and G. H. Palmer',
    doxology: 'father',
    verses: [
      [
        'O Three in One, and One in Three,',
        'Who rulest all things mightily:',
        'Bow down to hear the songs of praise',
        'Which, freed from bonds of sleep, we raise.',
      ],
      [
        'While lingers yet the peace of night,',
        'We rouse us from our slumbers light:',
        "That might of instant pray'r may win",
        'Thy healing balm for wounds of sin.',
      ],
      [
        'If, by the wiles of Satan caught,',
        "This night-time we have sinn'd in aught,",
        "That sin thy glorious pow'r to-day,",
        "From heav'n descending, cleanse away.",
      ],
      [
        'Let naught impure our bodies stain,',
        'No laggard sloth our souls detain,',
        'No taint of sin our spirits know,',
        'To chill or quench their inward glow.',
      ],
      [
        'Wherefore, Redeemer, grant that we',
        "Fulfill'd with thine own Light may be:",
        'That, in our course, from day to day,',
        'By no misdeed we fall away.',
      ],
    ],
  },
  29: {
    leaf: 37,
    latin: 'Summe Deus clemencie',
    author: '7th or 8th cent.',
    translator: 'J. W. Chadwick and J. D. Chambers',
    doxology: 'father',
    verses: [
      [
        'O God of mercy passing thought,',
        "Who hast the world contriv'd and wrought:",
        'In Power, Essential Unity,',
        'In Person, Blessed Trinity.',
      ],
      [
        'Do thou in love accept these lays',
        'Of mingled penitence and praise:',
        'That we, with hearts without alloy,',
        'Thyself may perfectly enjoy.',
      ],
      [
        'Our reins and hearts in pity heal,',
        'And with thy chastening fires anneal:',
        'Gird thou our loins, each passion quell,',
        'And every harmful lust expel.',
      ],
      [
        'That we, who now the hours of night',
        'With songs united put to flight,',
        'What gifts the blessed land can give,',
        'May all abundantly receive.',
      ],
    ],
  },
  32: {
    leaf: 40,
    latin: 'Summi Largitor premii',
    author: 'Ascribed to St. Gregory the Great, 6th cent.',
    translator: 'J. W. Doran',
    verses: [
      [
        'Thou only hope of all below,',
        'Who dost the full reward bestow:',
        'Regard thy servants one and all,',
        'Who unto thee devoutly call.',
      ],
      [
        'Our guilty conscience tells that we',
        'Have grievously offended thee:',
        'We pray thee, cleanse it by thy grace,',
        'And every stain of sin efface.',
      ],
      [
        'If thou wilt not, who shall condone?',
        "Send pardon, for 'tis thine alone:",
        "And grant, O Lord, our pray'rs may be",
        "By clean hearts offer'd unto thee.",
      ],
      [
        'Thus may our fast thy favour gain,',
        'Who didst this Lenten-tide ordain:',
        'That meetly we the mystick fare',
        'Of Paschal Sacraments may share.',
      ],
      [
        'This grant us, Blessed Trinity,',
        'Supreme and wondrous Deity:',
        'Who, through all ages glorified,',
        'Dost still one God unchanged abide. Amen.',
      ],
    ],
  },
  36: {
    leaf: 42,
    latin: 'Jesu quadragenarie',
    author: '9th or 10th cent.',
    translator: 'J. M. Neale',
    verses: [
      [
        'Jesu, the Law and Pattern, whence',
        'Our forty days of abstinence;',
        'Who souls to save, that else had died,',
        'This sacred fast hast ratified:',
      ],
      [
        'That so to Paradise once more,',
        "Might abstinence preserv'd restore",
        'Them that had lost its fields of light,',
        'Through crafty wiles of appetite.',
      ],
      [
        'Be present now, be present here,',
        "And mark thy Church's falling tear:",
        'And own the grief that fills her eyes',
        'In mourning her iniquities.',
      ],
      [
        'O by thy grace be pardon won',
        'For sins that former years have done:',
        'And let thy mercy guard us still',
        'From crimes that threaten future ill.',
      ],
      [
        'That by the fast we offer here,',
        'Our annual sacrifice sincere,',
        'To Paschal gladness at the end,',
        'Set free from guilt, our souls may tend.',
      ],
      [
        'May this, O Father, through the Son,',
        "For thy blest Spirit's sake be done:",
        'Adored through all eternity,',
        'In Nature One, in Person Three. Amen.',
      ],
    ],
  },
  47: {
    leaf: 53,
    latin: 'Impleta gaudent viscera',
    author: 'Ascribed to St. Ambrose, 4th cent.',
    translator: 'G. H. Palmer and J. W. Doran',
    verses: [
      [
        "With joy the Apostles' breasts are fired,",
        'By God the holy Ghost inspired:',
        'And straight, in divers kinds of speech,',
        'The wondrous works of God they preach.',
      ],
      [
        'To men of every race they speak,',
        'Alike Barbarian, Roman, Greek:',
        'From the same lips, with awe and fear,',
        'All men their native accents hear.',
      ],
      [
        "But Juda's sons, e'en faithless yet,",
        'With mad infuriate rage beset,',
        "To mock Christ's followers combine,",
        'As drunken all with new-made wine.',
      ],
      [
        'When lo! with signs and mighty deeds,',
        'Stands Peter in the midst, and pleads;',
        'Confounding their malignant lie',
        "By Joel's ancient prophecy.",
      ],
      [
        'Thou once in every holy breast',
        'Didst bid indwelling grace to rest:',
        'This day our sins, we pray, release,',
        'And in our time, O Lord, give peace.',
      ],
      [
        'To God the Father, God the Son,',
        'And God the Spirit, praise be done:',
        'And Christ the Lord upon us pour',
        "The Spirit's gift for evermore. Amen.",
      ],
    ],
  },
  56: {
    leaf: 61,
    latin: 'Ecce jam noctis',
    author: 'St. Gregory the Great, 6th cent.',
    translator: 'M. J. Blacker',
    verses: [
      [
        'Lo! the dim shadows of the night are waning;',
        'Lightsome and blushing, dawn of day returneth;',
        'Fervent in spirit, to the mighty Father',
        'Pray we devoutly.',
      ],
      [
        'So shall our Maker, of his great compassion,',
        'Banish all sickness, kindly health bestowing;',
        "And may he grant us, of a Father's goodness,",
        'Mansions in heaven.',
      ],
      [
        'This he vouchsafe us, God for ever blessed,',
        'Father eternal, Son, and holy Spirit,',
        'Whose is the glory, which through all creation',
        'Ever resoundeth. Amen.',
      ],
    ],
  },
  73: {
    leaf: 80,
    latin: 'O gloriosa femina',
    author: 'Ascribed to Venantius Fortunatus, 6th cent.',
    translator: 'J. W. Doran and M. J. Blacker',
    verses: [
      [
        'O glorious Lady! throned on high',
        'Above the star-illumined sky;',
        "Thereto ordain'd, thy bosom lent",
        'To thy Creator nourishment.',
      ],
      [
        'Through thy sweet Offspring we receive',
        'The bliss once lost through hapless Eve;',
        "And heav'n to mortals open lies",
        'Now thou art Portal of the skies.',
      ],
      [
        "Thou art the Door of heav'n's high King,",
        "Light's Gateway fair and glistering;",
        'Life through a Virgin is restored;',
        "Ye ransom'd nations, praise the Lord!",
      ],
      [
        'All honour, laud, and glory be,',
        'O Jesu, Virgin-born, to thee:',
        'All glory as is ever meet,',
        'To Father and to Paraclete. Amen.',
      ],
    ],
  },
  81: {
    leaf: 91,
    latin: 'O nimis felix',
    author: 'Paulus Diaconus, 8th cent.',
    translator: 'M. J. Blacker and G. H. Palmer',
    verses: [
      [
        'O more than blessed, merit high attaining,',
        'Pure as the snow-drift, innocent of evil,',
        'Child of the desert, mightiest of martyrs,',
        'Greatest of prophets.',
      ],
      [
        'Thirty-fold increase some with glory crowneth;',
        'Sixty-fold fruitage prize for others winneth;',
        'Hundred-fold measure, thrice repeated, decks thee,',
        'Blest one, for guerdon.',
      ],
      [
        'O may the virtue of thine intercession,',
        'All stony hardness from our hearts expelling,',
        'Smooth the rough places, and the crooked straighten',
        'Here in the desert.',
      ],
      [
        'Thus may our gracious Maker and Redeemer,',
        "Seeking a station for his hallow'd footsteps,",
        'Find, when he cometh, temples undefilèd,',
        'Meet to receive him.',
      ],
      [
        'Now as the Angels celebrate thy praises,',
        'Godhead essential, Trinity co-equal;',
        "Spare thy redeem'd ones, as they bow before thee,",
        'Pardon imploring. Amen.',
      ],
    ],
  },
  86: {
    leaf: 97,
    latin: 'Estimavit hortolanum',
    author: '14th cent.',
    translator: 'J. M. Neale',
    verses: [
      [
        'As the gardener him addressing,',
        'Well and rightly she believed:',
        'He, the Sower, gave his blessing',
        'To the seed her heart received;',
        'Not at first his form confessing,',
        'Soon his voice her soul perceived.',
      ],
      [
        'She beheld, as yet not knowing,',
        'In the mystical disguise,',
        'Christ, who in her breast was sowing',
        'Deep and heavenly mysteries;',
        'Till his voice, her name bestowing,',
        'Bade her hear and recognise.',
      ],
      [
        'She to Jesus Jesus weepeth,—',
        'Of her Lord removed complains;',
        'Jesus in her breast she keepeth;',
        'Jesus seeks, yet still retains:',
        'He that soweth, he that reapeth',
        'All her heart, unknown remains.',
      ],
      [
        'Why, kind Jesu, why thus hiding,',
        "When thyself thou would'st reveal?",
        "Why, in Mary's breast abiding,",
        'From her love thyself conceal?',
        'Why, true Light in her residing,',
        'Can she not its radiance feel?',
      ],
      [
        'Oh, how strangely thou eludest',
        'Souls that on thee have believed;',
        "But eluding, ne'er deludest,",
        'Nor deceiving, nor deceived:',
        'But including, still excludest,',
        'Fully known, yet not perceived.',
      ],
      [
        'Laud to thee, and praise for ever,',
        'Life, hope, light of every soul!',
        'Through thy merits may we never',
        "Be inscribed in death's dark roll,",
        "But with Mary's true endeavour",
        'All our sins, like her, condole. Amen.',
      ],
    ],
  },
  91: {
    leaf: 102,
    latin: 'O Sator rerum',
    author: '9th or 10th cent.',
    translator: 'M. J. Blacker',
    verses: [
      [
        "Author of all things, Christ, the world's Redeemer,",
        "Monarch of Monarchs, judgement's dread Awarder,",
        'Now to our praises, as to our petitions,',
        'Graciously hearken.',
      ],
      [
        'While the night fleeteth, we our votive anthems',
        'Frame to thine honour; grant that they may please thee;',
        'And as we hymn thee, Source of Light eternal,',
        'Ever refresh us.',
      ],
      [
        'Sunlike thy visage shone with rays of splendour,',
        "Brightly thy raiment gleam'd with snowy whiteness,",
        'When mid the Prophets, Moses and Elias,',
        'Thou wast transfigured.',
      ],
      [
        'Then did the Father own thee Sole-begotten;',
        'Thou art the glory of the holy Angels;',
        "Thee, the Way, Virtue, Life, the world's Salvation,",
        'Ever confess we.',
      ],
      [
        'Glory and power be to thee, Creator,',
        'Who alone all things rulest and controllest,',
        'Throned in thy kingdom, Monarch everlasting,',
        'Trinal and Onely. Amen.',
      ],
    ],
  },
  101: {
    leaf: 116,
    latin: 'Jam lucis orto sidere',
    author: '5th or 6th cent.',
    translator: 'J. M. Neale',
    doxology: 'ordinary',
    verses: [
      [
        'Now that the daylight fills the sky,',
        'We lift our hearts to God on high,',
        'That he, in all we do or say,',
        'Would keep us free from harm to-day:',
      ],
      [
        'Would guard our hearts and tongues from strife;',
        "From anger's din would hide our life;",
        'From all ill sights would turn our eyes;',
        'Would close our ears from vanities:',
      ],
      [
        'Would keep our inmost conscience pure;',
        'Our souls from folly would secure;',
        'Would bid us check the pride of sense',
        'With due and holy abstinence.',
      ],
      [
        'So we, when this new day is gone,',
        'And night in turn is drawing on,',
        "With conscience by the world unstain'd",
        "Shall praise his Name for victory gain'd.",
      ],
    ],
  },
  102: {
    leaf: 118,
    latin: 'Nunc sancte nobis Spiritus',
    author: 'Ascribed to St. Ambrose, 4th cent.',
    translator: 'J. M. Neale',
    doxology: 'father',
    verses: [
      [
        'Come, holy Ghost, with God the Son,',
        'And God the Father, ever one:',
        'Shed forth thy grace within our breast,',
        'And dwell with us, a ready guest.',
      ],
      [
        'By every power, by heart and tongue,',
        'By act and deed, thy praise be sung:',
        'Inflame with perfect love each sense,',
        "That others' souls may kindle thence.",
      ],
    ],
  },
  103: {
    leaf: 119,
    latin: 'Veni, Creator Spiritus',
    author: '8th cent.',
    translator: 'several hands',
    verses: [
      [
        'Come holy Ghost, Creator blest,',
        'Vouchsafe within our souls to rest:',
        "Come with thy grace and heav'nly aid,",
        'And fill the hearts which thou hast made.',
      ],
      [
        'Thou whom the Paraclete we call,',
        "The gift of God supreme o'er all;",
        'The Living Fountain, Fire, and Love,',
        'And ghostly Unction from above.',
      ],
      [
        'Thou dost a sevenfold gift impart;',
        "Finger of God's Right Hand thou art;",
        'Sure Promise of the Father, thou',
        'Our lips with utterance dost endow.',
      ],
      [
        'Vouchsafe with light each sense to fire,',
        'And every heart with love inspire:',
        'The weakness of our mortal state',
        'With deathless might invigorate.',
      ],
      [
        'Drive far away our ghostly foe,',
        'And thine abiding peace bestow;',
        'So thou be our preventing Guide,',
        'No evil can our steps betide.',
      ],
      [
        'Through thee may we the Father own;',
        'Through thee to us the Son be known;',
        'Thyself, of Both, the Spirit blest,',
        'Be thou in every age confest.',
      ],
      [
        'To God the Father, God the Son,',
        'And God the Spirit praise be done:',
        'And Christ the Lord upon us pour',
        "The Spirit's gift for evermore. Amen.",
      ],
    ],
  },
  105: {
    leaf: 120,
    latin: 'Rerum Deus tenax vigor',
    author: 'Ascribed to St. Ambrose, 4th cent.',
    translator: 'J. M. Neale',
    doxology: 'father',
    verses: [
      [
        "O God, Creation's secret force,",
        "Thyself unmoved, all motion's source,",
        "Who from the morn till evening's ray,",
        "Through all its changes guid'st the day:",
      ],
      [
        'Grant us, when this short life is past,',
        'The glorious evening that shall last;',
        "That, by a holy death attain'd,",
        "Eternal glory may be gain'd.",
      ],
    ],
  },
  107: {
    leaf: 122,
    latin: 'Salvator mundi, Domine',
    doxology: 'ordinary',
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
      ...DOXOLOGIES.easter,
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
