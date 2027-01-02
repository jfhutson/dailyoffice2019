/*
  Commentary notes on the collects of the day, in the form that
  commentaryNotes.js explains: COLLECT_NOTES are those of the 1662 Prayer Book,
  LATER_COLLECT_NOTES those that came with a later one.
*/
const SPCK = { work: 'references' };

export const COLLECT_NOTES = [
  {
    id: 'collect-the-first-sunday-of-advent',
    title: 'The First Sunday of Advent',
    opens: ['almighty god give us grace'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        quote:
          'Those for the first two Sundays in Advent were composed in 1549, and it is noticeable that they were formed from the Epistles of the Sundays',
        work: 'procter',
        leaf: 552,
      },
    ],
    phrases: [
      {
        after: ['armor of light'],
        references: [
          {
            verses: 'Rom 13:12',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book p. 90' },
              { work: 'hatchett', place: 'p. 165' },
              {
                work: 'lexorandi',
                place: 'AI-generated, matched by wording',
                unit: 'US1928.collect-advent-1',
              },
            ],
          },
          {
            verses: 'Eph 5:11',
            credits: [SPCK, { work: 'bailey1', place: 'p. 121', leaf: 158 }],
          },
          {
            verses:
              'cf. Ps 138:3; John 3:19-21; 15:5; Phil 2:13; Col 3:9-10; 1 John 1:6-7; Is 9:2; 2 Cor 4:6; James 4:6; 2 Pet 1:19',
            credits: [SPCK],
          },
          {
            verses: 'cf. Eph 6:13-17',
            credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 90-91' }],
          },
        ],
      },
      {
        after: ['in great humility'],
        references: [
          {
            verses:
              'cf. Matt 21:5; Luke 1:78-79; John 8:12; 12:46; 2 Cor 6:2; Phil 2:5-7; Ps 39:12; Mal 4:2; 1 Pet 1:17',
            credits: [SPCK],
          },
          {
            verses: 'cf. Luke 19:44',
            credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 90-91' }],
          },
        ],
      },
      {
        after: ['and the dead'],
        references: [
          { verses: 'Acts 10:42', credits: [SPCK] },
          {
            verses: '1 Pet 4:5',
            credits: [SPCK, { work: 'bailey1', place: 'p. 122', leaf: 159 }],
          },
          {
            verses:
              'cf. Matt 25:31-32; John 5:28-29; 2 Thess 1:7; Ps 45:3; Matt 19:28; Mark 14:62',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['the life immortal'],
        references: [
          {
            verses:
              'cf. John 11:23-26; 1 Cor 15:53-54; 1 Thess 4:16-17; Rev 1:18; Matt 25:46; Rom 2:7; Rev 20:6',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['and for ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Rom 6:9-10; 1 Cor 15:20, 22; Heb 1:8; Rev 17:14; 19:16; Acts 5:31; Col 3:3-4; 2 Tim 2:11-12',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-advent-1'],
    further: [
      { work: 'goulburn1', leaf: 108 },
      { work: 'james', leaf: 12 },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-advent-collects/#h-the-first-sunday-in-advent',
      },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-first-sunday-of-advent',
      },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2018/12/03/the-advent-collect-a-breakdown/',
      },
    ],
  },
  {
    id: 'collect-the-second-sunday-in-advent',
    title: 'The Second Sunday in Advent',
    opens: ['blessed lord who caused all', 'blessed lord who hast caused'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        quote:
          'Those for the first two Sundays in Advent were composed in 1549, and it is noticeable that they were formed from the Epistles of the Sundays',
        work: 'procter',
        leaf: 552,
      },
    ],
    phrases: [
      {
        after: ['for our learning'],
        references: [
          {
            verses: 'Rom 15:4',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 123', leaf: 160 },
              { work: 'hatchett', place: 'p. 195' },
            ],
          },
          {
            verses:
              'cf. 2 Sam 23:2; Mark 12:36; Luke 11:27-28; 1 Cor 10:11; 2 Tim 3:16; 2 Kings 22:13; 1 John 1:4; 2:1',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['to hear them', 'wise hear them'],
        references: [
          {
            verses:
              'cf. Luke 8:18; James 1:21; Eccles 5:1; Zech 7:12; Acts 13:7',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['hear them read'],
        references: [
          {
            verses: 'cf. John 5:39; 1 Tim 4:13; 1 Thess 5:27; Rev 1:3',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['them read mark'],
        references: [
          {
            verses: 'cf. Deut 32:46-47; Acts 17:11; Jer 23:18; 35:13',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['read mark learn'],
        references: [
          {
            verses: 'cf. Ps 119:73; 1 Pet 2:2; 2 Pet 3:18; Deut 31:12',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['inwardly digest them'],
        references: [
          {
            verses: 'cf. Josh 1:8; Heb 2:1; Ps 1:2; 119:15, 48',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          { verses: 'Rom 15:4, 13', credits: [SPCK] },
          {
            verses:
              'cf. Ps 119:81; Luke 8:15; John 20:31; Heb 6:18-20; 10:36; 1 Pet 1:3-4; Rev 1:3; 3:3, 11; Rom 5:5-6; Heb 11:13',
            credits: [SPCK],
          },
          {
            verses: 'cf. Col 1:27',
            credits: [{ work: 'shepherd', place: 'on Prayer Book p. 92' }],
          },
        ],
      },
    ],
    units: ['US1928.collect-advent-2'],
    further: [
      { work: 'goulburn1', leaf: 133 },
      { work: 'james', leaf: 17 },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-advent-collects/#h-the-second-sunday-in-advent',
      },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-proper-28-the-sunday-closest-to-november-16',
      },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2018/12/12/the-scripture-collect/',
      },
    ],
  },
  {
    id: 'collect-the-third-sunday-in-advent',
    title: 'The Third Sunday in Advent',
    opens: ['o lord jesus christ you sent', 'o lord jesus christ who at'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect was written in 1661, to take the place of a translation of a Latin one.',
        quotes: [
          {
            text: 'a new Collect was written in 1661 to supplant the translation of the meagre Latin Collect which had till then occupied the position.',
            work: 'procter',
            leaf: 552,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['for our salvation'],
        references: [
          {
            verses: 'Mal 3:1; Mark 1:2-3; cf. Luke 1:76; Is 40:3; Matt 11:7-8',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['of your mysteries', 'of thy mysteries'],
        references: [
          {
            verses: '1 Cor 4:1',
            credits: [SPCK, { work: 'bailey1', place: 'p. 125', leaf: 162 }],
          },
          {
            verses: 'cf. 2 Cor 6:4; 1 Pet 4:10; 1 Cor 2:7; Eph 6:19',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['of the just'],
        references: [
          {
            verses: 'Luke 1:17',
            credits: [
              SPCK,
              {
                work: 'lexorandi',
                place: 'AI-generated, matched by wording',
                unit: 'US1928.collect-advent-3',
              },
            ],
          },
          {
            verses:
              'cf. Job 28:28; Mal 4:5-6; Luke 12:42; Acts 26:17-18; Is 58:1; Phil 4:5',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['and for ever', 'world without end'],
        references: [
          {
            verses:
              'cf. 1 Cor 4:5; 2 Cor 5:9-10; Eph 1:6; 1 Tim 6:13-14; Heb 3:14; 10:23, 37; 13:17',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-advent-3'],
    further: [
      { work: 'goulburn1', leaf: 144 },
      { work: 'james', leaf: 21 },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-advent-collects/#h-the-third-sunday-in-advent',
      },
    ],
  },
  {
    id: 'collect-the-fourth-sunday-in-advent',
    title: 'The Fourth Sunday in Advent',
    opens: ['stir up your power o', 'stir up thy power o'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect is expanded from one in the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century.',
        quotes: [
          {
            text: 'The Collect is an expansion of one in the Sacr. of Gelasius',
            work: 'daniel',
            leaf: 215,
          },
          {
            text: 'The second stage is that of the ‘Gelasian Sacramentary’ … it represents the Roman Liturgy as current in Gaul, and modified by Gallican influence at the beginning of the eighth century.',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman1', leaf: 457, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 84,
        text: 'Stir up thy might, we beseech thee, O Lord, and come; and succour us with great power; that by the help of thy grace, the indulgence of thy mercy may accelerate what our sins impede.',
      },
    ],
    quotes: [
      {
        work: 'procter',
        leaf: 552,
        text: 'only one was left of the series of Collects beginning ‘Excita’ which were characteristic of Advent in the Latin Books, namely at the Fourth Sunday',
      },
    ],
    phrases: [
      {
        after: ['come among us', 'might succor us'],
        references: [
          {
            verses: 'cf. Ps 22:19; Is 40:29; 51:9; 2 Cor 6:2; Eph 1:19; 6:10',
            credits: [SPCK],
          },
          {
            verses: 'cf. Ps 80:2',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 94-95' },
              { work: 'hatchett', place: 'p. 167' },
            ],
          },
        ],
      },
      {
        after: ['set before us'],
        references: [
          {
            verses: 'Heb 12:1',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 94-95' },
              { work: 'hatchett', place: 'p. 167' },
              { work: 'bailey1', place: 'p. 127', leaf: 164 },
            ],
          },
          {
            verses: 'cf. Ps 31:10; 119:32; Is 38:14; Rom 7:5, 22; Is 59:2',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['and deliver us'],
        references: [
          {
            verses:
              'Ps 44:26; cf. Ps 31:2; 40:13, 17; 70:1; 2 Cor 12:9; Ps 130:8',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['and for ever', 'world without end'],
        references: [
          {
            verses: 'cf. Is 53:4-6, 12; Rom 3:24-26; 1 John 2:1-2; James 5:11',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-advent-4'],
    further: [
      { work: 'goulburn1', leaf: 157 },
      { work: 'james', leaf: 25 },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-advent-collects/#h-the-fourth-sunday-in-advent',
      },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-third-sunday-of-advent-2',
      },
    ],
  },
  {
    id: 'collect-the-nativity-of-our-lord',
    title: 'The Nativity of our Lord',
    opens: [
      'almighty god you have given your',
      'almighty god who hast given us thine',
    ],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect was newly composed for the Prayer Book. The Epistle and Gospel that go with it come from the old Mass of the day.',
        quotes: [
          {
            text: 'thus only the Epistle and Gospel of the High Mass, with a newly composed Collect, which were used at the second or principal Communion, are retained in the present service.',
            work: 'procter',
            leaf: 554,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['nature upon him'],
        references: [
          { verses: '1 John 4:9, 14', credits: [SPCK] },
          {
            verses: 'John 3:16',
            credits: [SPCK, { work: 'bailey1', place: 'p. 127', leaf: 164 }],
          },
          {
            verses: 'cf. John 1:14; 1 Tim 3:16; Heb 2:16; Rom 8:3',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['a pure virgin'],
        references: [
          {
            verses: 'cf. Is 7:14; Matt 1:22-25; Luke 1:26-27; Gal 4:4',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['grant that we', 'we being regenerate'],
        references: [
          {
            verses:
              'cf. John 3:3-5; Rom 6:3-4; 2 Cor 4:11; 5:17; Gal 6:15; Col 2:11-12; 3:9-10',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['adoption and grace'],
        references: [
          { verses: 'cf. John 1:12-13; Gal 4:4-6; 3:26', credits: [SPCK] },
          {
            verses: 'cf. Rom 8:15',
            credits: [SPCK, { work: 'bailey1', place: 'p. 128', leaf: 165 }],
          },
        ],
      },
      {
        after: ['and for ever', 'world without end'],
        references: [
          {
            verses: 'Tit 3:5',
            credits: [SPCK, { work: 'bailey1', place: 'p. 129', leaf: 166 }],
          },
          {
            verses:
              'cf. Is 40:31; Rom 12:2; Eph 4:23; 1 Pet 1:22; 2 Cor 5:5; Eph 2:18; Rev 19:4-5, 16',
            credits: [SPCK],
          },
          {
            verses: 'cf. 2 Cor 4:16',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book p. 96' },
              { work: 'hatchett', place: 'pp. 168-169' },
            ],
          },
          {
            verses: 'cf. Eph 3:16',
            credits: [{ work: 'hatchett', place: 'p. 169' }],
          },
        ],
      },
    ],
    units: ['US1928.collect-christmas-1', 'US1928.collect-christmas-day'],
    further: [
      { work: 'goulburn1', leaf: 164 },
      { work: 'james', leaf: 28 },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-christmas-collects/#h-christmas-day',
      },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-nativity-of-our-lord-jesus-christ-3',
      },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2018/12/29/christmas-day-versus-sunday/',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/the-nativity-of-our-lord-jesus-christ-an-anglican-perspective/#the-bcp-collect-and-proper-preface',
      },
    ],
  },
  {
    id: 'collect-saint-john-the-evangelists-day',
    title: 'Saint John the Evangelist’s Day',
    opens: ['shed upon your church o', 'shed upon thy church we'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'The earliest book in which the Latin of this collect is found is the Leonine Sacramentary, the earliest Roman book of the priest’s prayers, known from one damaged copy of the seventh century.',
        quotes: [
          { text: 'Leon. 476', work: 'brightman1', leaf: 475 },
          {
            text: 'a reference to the earliest document where they occur: thus … Leon. = Sacramentarium Leonianum',
            work: 'brightman1',
            leaf: 16,
          },
          {
            text: 'The Roman Sacramentary is extant in three principal stages: the earliest is that of the ‘Leonine Sacramentary,’ contained in a unique and mutilated MS. of the seventh century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman1', leaf: 475, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 97,
        text: 'Mercifully illustrate thy Church, O Lord; that, enlightened by the doctrines of thy blessed Apostle and Evangelist John, she may arrive at gifts everlasting.',
      },
    ],
    phrases: [
      {
        after: ['of your light', 'of thy light'],
        references: [
          {
            verses: 'cf. John 1:4; 8:12; 1 John 1:5; Ps 43:3; Luke 2:32',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['and evangelist john'],
        references: [
          {
            verses:
              'cf. Luke 6:13-14; John 21:24; 2 Cor 4:6; Eph 5:8; 1 John 1:1, 3; Rev 1:1-2; 14:6; 1 Tim 3:15',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              '1 John 1:6-7; Rev 21:10, 23-24; cf. Ps 36:9; Is 60:1, 19; John 12:35; Rom 6:22-23; Col 1:12; 1 Pet 1:9; 2:9',
            credits: [SPCK],
          },
        ],
      },
    ],
    further: [
      { work: 'goulburn1', leaf: 180 },
      { work: 'james', leaf: 36 },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/saint-john-apostle-and-evangelist-an-anglican-perspective/#the-bcp-2019-collect-and-christmas-preface',
      },
    ],
  },
  {
    id: 'collect-the-innocents-day',
    title: 'The Innocents’ Day',
    opens: ['almighty god out of the', 'almighty god who out of'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'The earliest book in which the Latin of this collect is found is the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century.',
        quotes: [
          { text: 'Gel. i 8', work: 'brightman1', leaf: 479 },
          {
            text: 'a reference to the earliest document where they occur: thus … Gel. = Sacramentarium Gelasianum',
            work: 'brightman1',
            leaf: 16,
          },
          {
            text: 'The second stage is that of the ‘Gelasian Sacramentary’ … it represents the Roman Liturgy as current in Gaul, and modified by Gallican influence at the beginning of the eighth century.',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman1', leaf: 479, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 99,
        text: 'O God, whose praise the martyred Innocents confessed on this day not by speaking, but by dying: mortify in us all the evils of vices; that our life also may confess by actions thy faith which our tongue proclaims.',
      },
    ],
    phrases: [
      {
        after: ['in our weakness'],
        references: [
          {
            verses: 'Ps 8:2',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 102-103' },
            ],
          },
          { verses: 'Matt 21:15-16', credits: [SPCK] },
          { verses: 'cf. Matt 3:9; Rom 9:25-26', credits: [SPCK] },
        ],
      },
      {
        after: ['evil within us', 'vices in us'],
        references: [
          {
            verses:
              'cf. Matt 18:3; Rom 6:6, 11-12; 8:13; 1 Cor 9:27; Deut 30:6',
            credits: [SPCK],
          },
          {
            verses: 'cf. Col 3:5',
            credits: [SPCK, { work: 'bailey1', place: 'p. 132', leaf: 169 }],
          },
        ],
      },
      {
        after: ['by your grace', 'by thy grace'],
        references: [
          {
            verses:
              'cf. 2 Cor 12:9; Eph 3:13-16; Phil 4:13; 2 Tim 2:1; Ps 27:14; Is 41:10',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['even unto death'],
        references: [
          {
            verses:
              'cf. Ps 37:38; Phil 2:14-15; 2 Tim 4:7; Heb 12:4; Rev 3:11; 12:11; 14:4-5; Prov 20:7; Acts 7:59; 1 Cor 15:58',
            credits: [SPCK],
          },
          {
            verses: 'cf. Rev 2:10',
            credits: [SPCK, { work: 'bailey1', place: 'p. 133', leaf: 170 }],
          },
        ],
      },
      {
        after: ['world without end'],
        references: [
          {
            verses:
              'cf. John 21:18-19; 1 Cor 6:20; Phil 1:20; 1 Pet 2:11-12; 4:14',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-holy-innocents'],
    further: [
      { work: 'goulburn1', leaf: 188 },
      { work: 'james', leaf: 42 },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/the-holy-innocents-an-anglican-perspective/#the-bcp-2019-collect-and-preface',
      },
    ],
  },
  {
    id: 'collect-the-epiphany',
    title: 'The Epiphany',
    opens: ['o god by the leading', 'o god who by the leading'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century.',
        quotes: [
          {
            text: 'The Collect is taken from the Sacramentary of Gregory.',
            work: 'daniel',
            leaf: 225,
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman1', leaf: 493, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 112,
        text: 'O God, who didst this day reveal thy only-begotten Son to the gentiles by the guidance of a star: grant in thy mercy that we who already know thee by faith, may be brought to contemplate the beauty of thy Majesty.',
      },
    ],
    quotes: [
      {
        work: 'procter',
        leaf: 557,
        text: 'the design of the feast … is to show our gratitude to God for admitting the Gentiles to those religious privileges, which had been confined to the Jews.',
      },
    ],
    phrases: [
      {
        after: ['of the earth', 'to the gentiles'],
        references: [
          {
            verses: 'cf. Is 60:3; Matt 2:1-2, 7-11; Luke 2:30-32; 2 Pet 1:19',
            credits: [SPCK],
          },
          {
            verses: 'cf. 1 Tim 3:16',
            credits: [SPCK, { work: 'bailey1', place: 'p. 136', leaf: 173 }],
          },
        ],
      },
      {
        after: ['to your presence', 'now by faith'],
        references: [
          {
            verses:
              'cf. Hab 2:4; John 14:7-11; 16:27-30; 17:3; 2 Cor 4:6; Gal 2:20; Eph 5:8; 1 John 2:13',
            credits: [SPCK],
          },
          {
            verses: 'cf. 2 Cor 5:7',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 107-108' },
              { work: 'bailey1', place: 'p. 136', leaf: 173 },
              { work: 'hatchett', place: 'p. 170' },
            ],
          },
        ],
      },
      {
        after: ['and for ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Matt 25:21; 1 Cor 13:12; 1 John 3:2; Rev 22:3-4; Matt 19:28; John 14:3; Rev 7:15',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-epiphany'],
    further: [
      { work: 'goulburn1', leaf: 205 },
      { work: 'james', leaf: 58 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-epiphany-the-manifestation-of-our-lord-jesus-christ-to-the-gentiles-january-6',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/the-epiphany-of-our-lord-jesus-christ-an-anglican-perspective/#the-bcp-2019-collect-preface-and-propers',
      },
    ],
  },
  {
    id: 'collect-the-second-sunday-after-the-epiphany',
    title: 'The Second Sunday after the Epiphany',
    opens: [
      'almighty and everlasting god you govern all things both',
      'almighty and everlasting god who dost govern all things in heaven and earth mercifully hear the',
    ],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century. It is evidently based on the Gospel for the day.',
        quotes: [
          {
            text: 'The Collect is taken from the Sacramentary of Gregory, and is evidently based on the Gospel.',
            work: 'daniel',
            leaf: 226,
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman1', leaf: 501, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 119,
        text: 'Almighty and eternal God, who governest all things in heaven and on earth: mercifully hear the supplications of thy people, and grant thy peace in our days.',
      },
    ],
    phrases: [
      {
        after: ['and on earth', 'heaven and earth'],
        references: [
          {
            verses:
              'cf. Ps 22:28; 103:19; Dan 4:17; Acts 17:24-25; Gen 17:1; Ps 24:1; 75:7; 90:2; Is 63:16',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['of your people', 'of thy people'],
        references: [
          {
            verses: 'cf. 2 Chron 6:21, 35; Ps 4:1; 141:2; 55:1',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Ps 122:6; 147:14; Prov 16:7; Rom 5:1; 15:13; Phil 4:6-7; 2 Thess 3:16; Gen 28:15; Ex 34:24',
            credits: [SPCK],
          },
          {
            verses: 'cf. John 14:27',
            credits: [SPCK, { work: 'bailey1', place: 'p. 139', leaf: 176 }],
          },
        ],
      },
    ],
    units: ['US1928.collect-epiphany-2'],
    further: [
      { work: 'goulburn1', leaf: 217 },
      { work: 'james', leaf: 67 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-fourth-sunday-after-the-epiphany',
      },
    ],
  },
  {
    id: 'collect-the-fourth-sunday-after-the-epiphany',
    title: 'The Fourth Sunday after the Epiphany',
    opens: ['o god you know that', 'o god who knowest us'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect is expanded from one in the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century.',
        quotes: [
          {
            text: 'The Collect is an expansion of one in the Sacramentary of Gregory.',
            work: 'daniel',
            leaf: 227,
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman1', leaf: 509, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 126,
        text: 'O God, who knowest that amidst so many dangers we cannot subsist, through human frailty: grant us safety of mind and body, that we may surmount those things, by thy grace, which we suffer for our sins.',
      },
    ],
    phrases: [
      {
        after: ['many grave dangers', 'and great dangers'],
        references: [
          {
            verses:
              'cf. Mic 7:2, 7; Luke 22:31-32; Phil 2:15; 1 Pet 5:8; 2 Pet 2:1-2; 3:17; 1 John 5:19; Ps 139:2; Jer 12:3',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['always stand upright'],
        references: [
          {
            verses:
              'cf. Ps 103:15-16; Matt 8:25-26; 26:41, 69-70; Mark 14:29-30, 66-72; Gal 5:17; Gen 12:12-13; 26:7; Ps 106:33',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end', 'christ our lord'],
        references: [
          {
            verses:
              'cf. Deut 33:25; Ps 34:17-19; 94:17-18, 22; Is 40:29, 31; Matt 14:29, 31; 1 Cor 10:13; 2 Cor 12:9; Eph 6:10-11; Col 1:11; 2 Tim 4:17-18; 2 Pet 2:9; 2 Kings 6:15-17; Ps 17:5; 86:16; 2 Cor 11:23-33; Phil 4:13; James 1:12',
            credits: [SPCK],
          },
        ],
      },
    ],
    further: [
      { work: 'goulburn1', leaf: 231 },
      { work: 'james', leaf: 75 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2019/02/05/pairing-a-collect-a-hymn/',
      },
    ],
  },
  {
    id: 'collect-the-fifth-sunday-after-the-epiphany',
    title: 'The Fifth Sunday after the Epiphany',
    opens: ['o lord our heavenly father keep', 'o lord our heavenly father we'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century.',
        quotes: [
          {
            text: 'The Collect is taken from the Sacramentary of Gregory.',
            work: 'daniel',
            leaf: 228,
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman1', leaf: 515, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 127,
        text: 'Preserve, we beseech thee, O Lord, thy family, by continued mercy: that relying solely on the hope of heavenly grace, it may be always defended by thy protection.',
      },
    ],
    phrases: [
      {
        after: ['your true religion', 'thy true religion'],
        references: [
          {
            verses:
              'cf. Ps 119:117, 128; Is 27:3; 30:21; Ezek 36:27; Matt 13:25; Luke 22:31-32; Eph 2:19; 5:25; Phil 1:6; Heb 3:14; 13:9',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['your heavenly grace', 'thy heavenly grace'],
        references: [
          {
            verses:
              'cf. 2 Kings 18:21; Ps 16:8-9; 17:7; 25:5; 62:5; 138:8; Prov 3:5; Song 8:5; Lam 3:24-26; Joel 3:16; 1 Tim 4:10; 1 Pet 5:7',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['and for ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Prov 18:10; Is 26:1, 4; 63:1; John 17:15; 1 John 4:4; Ps 68:35; 121:8; Is 33:16; 40:29',
            credits: [SPCK],
          },
        ],
      },
    ],
    further: [
      { work: 'goulburn1', leaf: 238 },
      { work: 'james', leaf: 78 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2019/02/13/the-collects-for-epiphany-v/',
      },
    ],
  },
  {
    id: 'collect-the-sixth-sunday-after-the-epiphany',
    title: 'The Sixth Sunday after the Epiphany',
    opens: [
      'o god whose blessed son came',
      'o god whose blessed son was manifested',
    ],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect was appointed in 1661, and is entirely new.',
        quotes: [
          {
            text: 'Our present Collect, Epistle, and Gospel were appointed in 1661. They do not follow the old lines but are entirely new',
            work: 'procter',
            leaf: 559,
          },
        ],
      },
    ],
    quotes: [
      {
        work: 'procter',
        leaf: 559,
        text: 'they are designed to refer more particularly to the manifestation of Christ’s glory at His second coming, because they are more commonly read on the second Sunday before Advent, than on the sixth Sunday after the Epiphany.',
      },
    ],
    phrases: [
      {
        after: ['of the devil'],
        references: [
          {
            verses: '1 John 3:8',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 144', leaf: 181 },
              { work: 'hatchett', place: 'p. 195' },
            ],
          },
          {
            verses:
              'cf. Dan 9:24; Luke 10:17-18; John 12:31; Gen 3:15; 2 Thess 2:8',
            credits: [SPCK],
          },
          {
            verses: 'cf. Heb 2:14',
            credits: [SPCK, { work: 'bailey1', place: 'p. 144', leaf: 181 }],
          },
        ],
      },
      {
        after: ['children of god', 'sons of god'],
        references: [
          {
            verses: 'John 1:12-13; cf. Gal 4:4-6; Eph 2:13; 1 John 3:10',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['of eternal life'],
        references: [
          {
            verses: 'Tit 3:3-4, 7; cf. Acts 26:18; Rom 8:17; 1 Pet 1:3-4',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['he is pure'],
        references: [
          {
            verses: '1 John 3:3',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 145', leaf: 182 },
              { work: 'hatchett', place: 'p. 195' },
            ],
          },
          {
            verses: 'cf. 2 Cor 7:1; 1 Pet 1:14-16; Matt 5:8; Phil 2:5; Tit 1:2',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['and glorious kingdom'],
        references: [
          {
            verses: '1 John 3:2',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 145', leaf: 182 },
              { work: 'hatchett', place: 'p. 195' },
            ],
          },
          {
            verses: 'Matt 24:30',
            credits: [SPCK, { work: 'bailey1', place: 'p. 145', leaf: 182 }],
          },
          {
            verses:
              'Phil 3:21; cf. Matt 25:31; 1 Cor 15:49; Col 3:4; Mark 14:16; Phil 2:5-6; 1 Thess 4:16',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses: 'cf. Ps 29:10; Heb 1:8; Rev 4:8; 19:6; Ps 11:4; 24:8, 10',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-epiphany-6'],
    further: [
      { work: 'goulburn1', leaf: 245 },
      { work: 'james', leaf: 82 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2018/11/15/the-last-epiphany/',
      },
    ],
  },
  {
    id: 'collect-the-sunday-called-quinquagesima',
    title: 'The Sunday called Quinquagesima',
    opens: ['o lord you have taught', 'o lord who hast taught'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect was newly written in 1549. It is based on the Epistle for the day.',
        quotes: [
          {
            text: 'the collect for Quinquagesima is a new composition based upon the Epistle and dating from 1549.',
            work: 'procter',
            leaf: 560,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['are worth nothing', 'are nothing worth'],
        references: [
          {
            verses: 'cf. 1 Cor 13:1-3, 13',
            credits: [SPCK, { work: 'hatchett', place: 'p. 172' }],
          },
          {
            verses: 'cf. Matt 22:37-40; 1 Tim 1:5; 1 John 3:17-18; 4:20; 5:3',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['gift of charity'],
        references: [
          {
            verses:
              'cf. Acts 10:45; Rom 15:5; 1 Cor 12:13, 31; 14:1; 2 Cor 13:14; Gal 5:22-23; 1 Thess 3:12; 2 Thess 3:5; Rom 12:9; 13:10',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['of all virtues'],
        references: [
          {
            verses: 'Eph 4:3',
            credits: [SPCK, { work: 'bailey1', place: 'p. 149', leaf: 186 }],
          },
          {
            verses: 'cf. Gal 5:14; 2 Tim 1:7; 1 Pet 4:8; Matt 5:44-45; 7:12',
            credits: [SPCK],
          },
          {
            verses: 'cf. Col 3:14',
            credits: [SPCK, { work: 'bailey1', place: 'p. 149', leaf: 186 }],
          },
        ],
      },
      {
        after: ['dead before you', 'dead before thee'],
        references: [
          {
            verses:
              'cf. 1 Tim 5:6; James 2:15-16, 26; 1 John 4:8; Rev 3:1; Matt 5:46-47',
            credits: [SPCK],
          },
          {
            verses: 'cf. 1 John 3:14',
            credits: [SPCK, { work: 'bailey1', place: 'p. 149', leaf: 186 }],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          { verses: 'cf. John 15:9, 12; 17:20-21; Rom 8:32', credits: [SPCK] },
        ],
      },
    ],
    units: ['US1928.collect-quinquagesima'],
    further: [
      { work: 'goulburn1', leaf: 267 },
      { work: 'james', leaf: 94 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-seventh-sunday-after-the-epiphany',
      },
    ],
  },
  {
    id: 'collect-the-first-day-of-lent',
    title: 'The First day of Lent',
    opens: [
      'almighty and everlasting god you hate',
      'almighty and everlasting god who hatest',
    ],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        quote:
          'a new Collect was provided in 1549, based to some extent upon the old prayer for blessing the ashes.',
        work: 'procter',
        leaf: 560,
      },
    ],
    phrases: [
      {
        after: ['you have made', 'thou hast made'],
        references: [
          {
            verses: 'Wisd 11:23-26',
            credits: [{ work: 'blunt1871', place: 'p. 91', leaf: 238 }],
          },
          {
            verses: 'cf. Ps 145:9; Lam 3:33; Ezek 33:11; Matt 5:45; Gen 1:31',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['who are penitent', 'that are penitent'],
        references: [
          {
            verses:
              'cf. Ex 34:6-7; Is 55:7; Jer 31:33-34; Ezek 18:30; Joel 2:12-13; Luke 24:46-47; Acts 3:19, 26; Heb 10:16-17; Ps 86:5; Jer 3:12-15, 22',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['and contrite hearts'],
        references: [
          {
            verses: 'Ps 51:10, 17',
            credits: [SPCK, { work: 'hatchett', place: 'p. 173' }],
          },
          {
            verses: 'cf. Is 66:2; Luke 18:13; Is 57:15; Eph 2:10; 4:24',
            credits: [SPCK],
          },
          {
            verses: 'cf. Ezek 36:26',
            credits: [SPCK, { work: 'bailey1', place: 'p. 151', leaf: 188 }],
          },
        ],
      },
      {
        after: ['lamenting our sins'],
        references: [
          {
            verses:
              'cf. 2 Sam 24:17; Lam 5:16-17; Dan 9:8; 2 Cor 7:10-11; Rev 3:17-18; 2 Sam 12:13',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['acknowledging our wretchedness'],
        references: [
          {
            verses:
              'cf. Ezra 9:6; Job 40:4; 42:5-6; Ps 38:8, 10; Lam 3:22; Rom 7:24; Ps 38:1-8; Ezek 16',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Num 14:19; Ps 130:4, 7; Jer 31:34; Mic 7:18-19; 2 Cor 1:3; 5:18; Eph 1:7; Heb 10:14; Ps 5:4; Jer 50:20; James 5:11',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-ash-wednesday'],
    further: [
      { work: 'goulburn1', leaf: 275 },
      { work: 'james', leaf: 99 },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-lent-collects/#h-ash-wednesday',
      },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-ash-wednesday',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/ash-wednesday-an-anglican-perspective/#the-bcp-2019-collect',
      },
    ],
  },
  {
    id: 'collect-the-second-sunday-in-lent',
    title: 'The Second Sunday in Lent',
    opens: ['almighty god you know that', 'almighty god who seest that'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century. The phrases “in ourselves” and “which may assault and hurt the soul” are not from there.',
        quotes: [
          {
            text: 'The Collect is taken, with the exception of two clauses (‘in ourselves’ and ‘which may assault and hurt the soul’), from the Sacramentary of Gregory.',
            work: 'daniel',
            leaf: 237,
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman1', leaf: 543, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 178,
        text: 'O God, who beholdest us destitute of every virtue, preserve us interiorly and exteriorly, that we may be defended from all adversities in body, and be purified from all evil thoughts in mind.',
      },
    ],
    phrases: [
      {
        after: ['to help ourselves'],
        references: [
          {
            verses:
              'cf. 2 Chron 20:12; Ps 22:29; 146:3; Hos 13:9; John 15:5; 2 Cor 3:5; Ex 14:10',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['in our souls'],
        references: [
          {
            verses:
              'cf. Ps 17:8; 32:7; Is 54:17; John 17:11; Rom 8:31; 1 Thess 5:23; 1 Pet 1:4-5; 1 Chron 18:6, 13; Ps 84:11',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Ps 19:7, 14; 59:1; 91:3-7; 121:7; 139:23-24; Prov 15:26; Eph 6:11; 1 Thess 3:13',
            credits: [SPCK],
          },
          {
            verses: 'cf. Mark 7:21-23',
            credits: [SPCK, { work: 'bailey1', place: 'p. 155', leaf: 192 }],
          },
        ],
      },
    ],
    units: ['US1928.collect-lent-2'],
    further: [
      { work: 'goulburn1', leaf: 293 },
      { work: 'james', leaf: 108 },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-lent-collects/#h-the-second-sunday-in-lent',
      },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-third-sunday-in-lent',
      },
    ],
  },
  {
    id: 'collect-the-fourth-sunday-in-lent',
    title: 'The Fourth Sunday in Lent',
    opens: ['almighty god you have not', 'almighty god who hast not'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect is in the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century.',
        quotes: [
          {
            text: 'The Collect is found in the Sacramentary of Gregory.',
            work: 'daniel',
            leaf: 238,
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman1', leaf: 551, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 222,
        text: 'Grant, we beseech thee, O Almighty God, that we who are afflicted for our deeds as we deserve, may be relieved by the comfort of thy grace.',
      },
    ],
    phrases: [
      {
        after: ['to be punished'],
        references: [
          {
            verses:
              'Ezra 9:13-14; cf. Neh 9:33; Ps 107:17; 119:137; Lam 3:39; Mic 7:9; 1 Chron 21:17; Dan 9:5-8',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Ps 116:5-6; Is 40:1-2; 57:17-18; Hos 13:9; Joel 2:13-14; Jonah 3:8-10; 2 Sam 24:16; Ps 25:22; 39:10; 60:11; 119:76',
            credits: [SPCK],
          },
        ],
      },
    ],
    further: [
      { work: 'goulburn1', leaf: 307 },
      { work: 'james', leaf: 118 },
    ],
  },
  {
    id: 'collect-the-fifth-sunday-in-lent',
    title: 'The Fifth Sunday in Lent',
    opens: ['almighty god look mercifully upon'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century.',
        quotes: [
          {
            text: 'The Collect is taken from the Sacramentary of Gregory.',
            work: 'daniel',
            leaf: 239,
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman1', leaf: 555, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 245,
        text: 'We beseech thee, Almighty God, mercifully look upon thy family: that by thy bounty, it may be governed in body, and, by thy preservation, be kept in mind.',
      },
    ],
    phrases: [
      {
        after: ['upon your people', 'upon thy people'],
        references: [
          {
            verses:
              'cf. Deut 9:27; Ps 100:3; 103:13; 106:4; 143:2; Is 66:2; 1 Pet 2:9-10; Ps 25:18; 95:7; 119:41',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['and for ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Ps 33:12; 52:1; 106:44-45; 116:5; Is 32:17-18; Jer 7:23; Ezek 34:15, 22-23; 1 Tim 4:10; 2 Tim 4:18; Ps 23; 32:8; 48:14; John 10:28-29',
            credits: [SPCK],
          },
          {
            verses: 'cf. 1 Thess 5:23',
            credits: [SPCK, { work: 'bailey1', place: 'p. 158', leaf: 195 }],
          },
        ],
      },
    ],
    units: ['US1928.collect-passion-sunday'],
    further: [
      { work: 'goulburn1', leaf: 314 },
      { work: 'james', leaf: 122 },
    ],
  },
  {
    id: 'collect-the-sunday-next-before-easter',
    title: 'The Sunday next before Easter',
    opens: [
      'almighty and everlasting god in',
      'almighty and everlasting god who of thy tender',
    ],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'The earliest book in which the Latin of this collect is found is the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century.',
        quotes: [
          { text: 'Greg. 51', work: 'brightman1', leaf: 559 },
          {
            text: 'a reference to the earliest document where they occur: thus … Greg. = Sacramentarium Gregorianum',
            work: 'brightman1',
            leaf: 16,
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman1', leaf: 559, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 276,
        text: 'O Almighty and eternal God, who wouldst have our Saviour take flesh, and undergo the cross, for man to imitate the example of his humility, grant, we beseech thee, that we may both deserve the instruction of his patience, and the fellowship of his resurrection.',
      },
    ],
    phrases: [
      {
        after: ['savior jesus christ'],
        references: [
          {
            verses:
              'cf. John 3:16-17; Rom 5:8; 8:32; James 5:11; 1 John 4:9-10, 19; Is 49:15-16',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['himself our nature', 'him our nature'],
        references: [
          {
            verses: 'cf. Phil 2:5, 7',
            credits: [SPCK, { work: 'hatchett', place: 'p. 176' }],
          },
          {
            verses: 'cf. John 1:14; 1 Tim 3:16; Heb 2:14, 16; Gal 4:4',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['upon the cross'],
        references: [
          {
            verses: 'cf. John 19:16-18, 30; Heb 2:9; Matt 20:18-19; Luke 12:50',
            credits: [SPCK],
          },
          {
            verses: 'cf. Phil 2:8',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 159', leaf: 196 },
              { work: 'hatchett', place: 'p. 176' },
            ],
          },
        ],
      },
      {
        after: ['his great humility'],
        references: [
          {
            verses:
              'cf. Matt 11:29; John 13:13-15; Phil 2:4-5; 1 Pet 2:21; Eph 5:1-2; 1 Pet 5:5',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Is 53:7; Mic 7:9; Rom 8:16-17; 1 Cor 15:21-23; 2 Cor 1:7; Phil 3:8, 10; 2 Tim 2:11-12; Heb 12:1-3; 1 Pet 2:23; Matt 26:67-68; Rom 6:4-5',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-palm-sunday'],
    further: [
      { work: 'goulburn1', leaf: 321 },
      { work: 'james', leaf: 126 },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-holy-week-collects/#h-collect-for-palm-sunday',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/palm-sunday-an-anglican-perspective/#the-bcp-2019-collect-and-proper-preface',
      },
    ],
  },
  {
    id: 'collect-good-friday',
    title: 'Good Friday',
    opens: ['almighty god we beseech you', 'almighty god we beseech thee'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century.',
        quotes: [
          {
            text: 'There are three Collects for Good Friday. The first is from the Sacramentary of Gregory',
            work: 'daniel',
            leaf: 245,
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman1', leaf: 613, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 306,
        text: 'Look down, we beseech thee, O Lord, upon this thy family, for which our Lord Jesus Christ did not hesitate to be delivered up to the hands of the wicked, and to undergo the torments of the cross.',
      },
    ],
    quotes: [
      {
        work: 'procter',
        leaf: 564,
        text: 'the provision of three special collects keeps a slight trace of the old solemn prayers of the day',
      },
    ],
    phrases: [
      {
        after: ['this your family', 'this thy family'],
        references: [
          {
            verses:
              'cf. Luke 12:32; Gal 3:26; Eph 2:19; 3:14-15; Num 6:25; Ps 11:7',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['upon the cross'],
        references: [
          {
            verses:
              'cf. Ps 40:9-10; Is 53:6; Matt 26:46; Mark 14:18, 44-46; John 3:14-15; 13:26-27; Rom 5:6; Eph 5:25; Matt 27:26; Acts 2:21-23',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Ps 29:9; Phil 2:8-11; 1 Tim 1:17; Heb 1:8; Rev 1:18; 19:6; Ps 93:1-2; 99:1-2',
            credits: [SPCK],
          },
        ],
      },
    ],
    further: [
      { work: 'goulburn1', leaf: 330 },
      { work: 'james', leaf: 150 },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/behold-this-thy-family-cranmers-good-friday-collects/#h-the-first-good-friday-collect',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/good-friday-an-anglican-perspective/#the-bcp-2019-collect',
      },
    ],
  },
  {
    id: 'collect-good-friday-28',
    title: 'Good Friday',
    opens: [
      'let us pray for all bishops',
      'let us pray likewise for all bishops',
    ],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century.',
        quotes: [
          {
            text: 'There are three Collects for Good Friday. The first is from the Sacramentary of Gregory; the second is from that of Gelasius',
            work: 'daniel',
            leaf: 245,
          },
          {
            text: 'The second stage is that of the ‘Gelasian Sacramentary’ … it represents the Roman Liturgy as current in Gaul, and modified by Gallican influence at the beginning of the eighth century.',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman1', leaf: 617, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 330,
        text: 'O Almighty and eternal God, by whose Spirit the whole body of the Church is sanctified and governed, graciously hear our supplications for all orders of it; that by the gift of thy grace all degrees may serve thee faithfully.',
      },
    ],
    phrases: [
      {
        after: ['governed and sanctified'],
        references: [
          {
            verses:
              'cf. John 14:16-17; Acts 13:2, 4; 15:28; Rom 15:16; 1 Cor 6:11; 10:17; 12:12-13; Eph 2:19-22; 1 Pet 1:2; Eph 5:21-22; Heb 2:11',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['savior jesus christ', 'saviour jesus christ'],
        references: [
          {
            verses:
              '1 Tim 2:1; cf. Rom 12:5-8; Eph 4:1-7; 6:18; Col 3:23-24; Tit 2:10; James 5:16; 1 Cor 7:20-24; Phil 1:9-11; 1 Thess 2:11-12',
            credits: [SPCK],
          },
        ],
      },
    ],
    further: [
      { work: 'goulburn1', leaf: 338 },
      { work: 'james', leaf: 150 },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/behold-this-thy-family-cranmers-good-friday-collects/#h-the-second-good-friday-collect',
      },
    ],
  },
  {
    id: 'collect-good-friday-30',
    title: 'Good Friday',
    opens: ['merciful god you desire not', 'merciful god who desireth not'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect is related to the solemn prayers of the early church’s service for the day.',
        quotes: [
          {
            text: 'The third collect is allied to the following collects with their respective biddings …, which occur among the solemn prayers of the primitive service',
            work: 'procter',
            leaf: 564,
          },
        ],
      },
    ],
    quotes: [
      {
        work: 'procter',
        leaf: 564,
        text: 'the Collects contain expressions of boundless charity, praying that the effects of His death may be as universal as the design of it',
      },
    ],
    phrases: [
      {
        after: ['merciful god'],
        references: [
          {
            verses:
              'cf. Ps 100:3; 145:9; Matt 5:45; John 3:16; Rev 4:11; 2 Chron 30:9; Ps 86:15',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['who pardons iniquity'],
        references: [
          { verses: 'Ezek 18:23, 30', credits: [SPCK] },
          {
            verses:
              'cf. Deut 4:29; Hos 11:8; 2 Pet 3:9; Luke 15:7, 10; 1 Tim 2:4',
            credits: [SPCK],
          },
          {
            verses: 'cf. Ezek 33:11',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 156-157' },
            ],
          },
        ],
      },
      {
        after: ['upon the unrepentant', 'on the unrepentant'],
        references: [
          {
            verses:
              'Rom 11:20, 23, 26, 32; cf. Ps 102:15; Is 7:9; 25:6-7; 27:12-13; 66:18-23; Jer 2:13; 6:10; Mark 16:15; John 10:26; 12:32; Rom 10:1; 2 Cor 4:3-4',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['lord jesus christ'],
        references: [
          {
            verses:
              'cf. Ps 95:8; Is 5:24; 29:18; 66:2; Jer 4:22; 8:9; Hos 4:6; Hab 2:14; Mark 6:52; 2 Cor 3:15-16; 2 Tim 2:24-26; Mal 1:7; Acts 28:26-28; Rom 10:3',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['world without end'],
        references: [
          {
            verses:
              'John 10:11, 14-16; cf. Is 56:8; Jer 31:10; Matt 6:10; Luke 15:6; Rom 9:27; 11:5, 12; Eph 2:18; 1 Pet 2:25; Is 56:4-8; Jer 3:12, 22; Hos 14:4-8; Rev 19:16',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-good-friday-3'],
    further: [
      { work: 'goulburn1', leaf: 345 },
      { work: 'james', leaf: 157 },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/behold-this-thy-family-cranmers-good-friday-collects/#h-the-third-good-friday-collect',
      },
    ],
  },
  {
    id: 'collect-easter-even',
    title: 'Easter-Even',
    opens: ['grant lord that we who', 'grant o lord that as'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        quote:
          'The Collect first appeared in the Scottish Book, and after much alteration was inserted here in 1661.',
        work: 'procter',
        leaf: 566,
      },
    ],
    quotes: [
      {
        work: 'procter',
        leaf: 566,
        text: 'It is kept holy in memory of Christ’s resting in the grave, and of His descent into hell.',
      },
    ],
    phrases: [
      {
        after: ['buried with him'],
        references: [
          { verses: 'Rom 6:3-12', credits: [SPCK] },
          {
            verses: 'Col 2:12',
            credits: [
              { work: 'shepherd', place: 'on Prayer Book pp. 161-162' },
            ],
          },
          {
            verses:
              'cf. Gal 6:9; Col 1:21-23; 3:3, 5, 9; Tit 2:11-14; Gal 5:24; Eph 4:22',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['our joyful resurrection'],
        references: [
          {
            verses:
              'Ps 9:13; cf. Gen 3:19; Rom 6:23; 1 Cor 15:21-22, 42-44; Col 2:20; 1 Thess 4:14; Heb 9:27; Ps 17:15; John 11:23-24',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['christ our lord'],
        references: [
          {
            verses:
              '1 Cor 15:3-4, 55, 57; cf. John 6:39-40, 44; Rom 4:25; 14:9; Is 53:10-12; 1 Pet 1:19-22; Rev 1:18',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-easter-even'],
    further: [
      { work: 'goulburn1', leaf: 359 },
      { work: 'james', leaf: 166 },
    ],
  },
  {
    id: 'collect-easter-day',
    title: 'Easter-Day',
    opens: ['almighty god who through your', 'almighty god who through thine'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect is expanded from one in the old Sacramentaries, books of the priest’s prayers.',
        quotes: [
          {
            text: 'The Collect is an expansion of one contained in the old Sacramentaries.',
            work: 'daniel',
            leaf: 253,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman1', leaf: 641, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 373,
        text: 'O God, who this day didst open to us the approach to eternity by thy only Son victorious over death; prosper our vows by thy grace, which thou dost anticipate by thy inspiration.',
      },
    ],
    phrases: [
      {
        after: ['of everlasting life'],
        references: [
          {
            verses:
              'cf. John 5:26; 11:25; Acts 2:24; 1 Cor 15:23, 26, 54, 57; 2 Tim 1:10; Heb 2:14-15; 1 Pet 1:3',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-easter-day'],
    further: [
      { work: 'goulburn1', leaf: 373 },
      { work: 'james', leaf: 171 },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-easter-week-collects/#h-collects-for-easter-day',
      },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/meditation-on-the-collect-for-easter-sunday',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/easter-day-an-anglican-perspective/#the-bcp-2019-collects-and-proper-preface',
      },
    ],
  },
  {
    id: 'collect-the-first-sunday-after-easter',
    title: 'The First Sunday after Easter',
    opens: ['almighty father who gave your', 'almighty father who hast given'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect dates from 1549, and does not come from the Latin services.',
        quotes: [
          {
            text: 'The only deviations from the Latin services are in the Collects of the first and second Sundays, which come from 1549.',
            work: 'procter',
            leaf: 571,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['for our justification'],
        references: [
          { verses: 'Rom 4:24-25; 1 Cor 15:3-4', credits: [SPCK] },
          {
            verses: 'cf. John 3:16',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 170-171' },
              { work: 'hatchett', place: 'p. 181' },
              { work: 'bailey1', place: 'p. 170', leaf: 207 },
            ],
          },
          {
            verses:
              'cf. Rom 6:10; 8:32; 2 Cor 5:21; 1 Pet 2:24; Mark 12:6; Rom 5:10',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['and for ever', 'world without end'],
        references: [
          {
            verses: '1 Cor 5:7-8',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 170-171' },
              { work: 'hatchett', place: 'p. 181' },
              { work: 'bailey1', place: 'p. 170', leaf: 207 },
            ],
          },
          {
            verses:
              'cf. Ps 19:12; 139:23-24; Eph 4:31-32; James 1:21; 1 Pet 2:1-2; 1 John 3:2-3; 2 Cor 6:4, 6; Heb 12:1; 1 Pet 1:21-22',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-easter-1'],
    further: [
      { work: 'goulburn1', leaf: 381 },
      { work: 'james', leaf: 185 },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-easter-week-collects/#h-collect-for-easter-friday',
      },
    ],
  },
  {
    id: 'collect-the-second-sunday-after-easter',
    title: 'The Second Sunday after Easter',
    opens: [
      'almighty god you gave your only',
      'almighty god who hast given thine',
    ],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect dates from 1549, and does not come from the Latin services.',
        quotes: [
          {
            text: 'The only deviations from the Latin services are in the Collects of the first and second Sundays, which come from 1549.',
            work: 'procter',
            leaf: 571,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['sacrifice for sin'],
        references: [
          {
            verses:
              'cf. Is 53:6, 8, 10; John 3:16; 1 Cor 5:7; Gal 3:13; Heb 9:26; Dan 9:24; 1 John 4:9',
            credits: [SPCK],
          },
          {
            verses: 'cf. 2 Cor 5:21',
            credits: [SPCK, { work: 'bailey1', place: 'p. 171', leaf: 208 }],
          },
        ],
      },
      {
        after: ['of godly living', 'of godly life'],
        references: [
          {
            verses:
              'cf. Matt 11:29; John 8:12, 46; 17:19; Eph 5:1-2; 1 Pet 2:21, 23',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['his inestimable benefits', 'his inestimable benefit'],
        references: [
          {
            verses:
              'cf. Ps 40:5; 103:2; 2 Cor 9:15; Phil 4:4; Col 1:12-14; 1 Pet 2:9',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses: 'cf. John 13:15; Heb 12:1-2; 1 John 2:2-6; Acts 10:38',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-easter-2'],
    further: [
      { work: 'goulburn1', leaf: 388 },
      { work: 'james', leaf: 190 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-proper-15-the-sunday-closest-to-august-17',
      },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2019/05/06/the-collect-for-easter-iii/',
      },
    ],
  },
  {
    id: 'collect-the-third-sunday-after-easter',
    title: 'The Third Sunday after Easter',
    opens: [
      'almighty god you show those',
      'almighty and everlasting god who dost reveal',
    ],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'The earliest book in which the Latin of this collect is found is the Leonine Sacramentary, the earliest Roman book of the priest’s prayers, known from one damaged copy of the seventh century.',
        quotes: [
          { text: 'Leon. 301', work: 'brightman1', leaf: 667 },
          {
            text: 'a reference to the earliest document where they occur: thus … Leon. = Sacramentarium Leonianum',
            work: 'brightman1',
            leaf: 16,
          },
          {
            text: 'The Roman Sacramentary is extant in three principal stages: the earliest is that of the ‘Leonine Sacramentary,’ contained in a unique and mutilated MS. of the seventh century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman1', leaf: 667, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 396,
        text: 'O God, who dost shew to those that go astray the light of thy truth, that they may return to the way of justice; grant to all who are numbered in the profession of Christianity, to reject those things which are inimical to this name and to pursue those which are becoming.',
      },
    ],
    phrases: [
      {
        after: ['path of righteousness'],
        references: [
          {
            verses:
              'cf. Ps 107:4-7; 119:105; Is 29:24; 30:21; John 3:19-21; 4:19-24; 12:46; Eph 5:8, 13-15; 1 Pet 2:25; Ezek 34:11-30; Luke 2:32',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['by their faith'],
        references: [
          {
            verses:
              'cf. Gal 3:27; Col 2:6; 2 Tim 2:19; 1 Pet 2:11; 3:10-11; 2 Pet 2:20-21; 1 John 1:3, 6; Luke 3:10-14; Eph 5:3-4',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['and for ever', 'world without end'],
        references: [
          {
            verses:
              'cf. John 12:26; Eph 4:1; Phil 1:27; 3:17-21; Col 1:9-10; 1 Thess 2:11-12; Tit 2:10; 2 Pet 1:5-8; Rom 6:4; 7:6; Phil 4:9',
            credits: [SPCK],
          },
        ],
      },
    ],
    further: [
      { work: 'goulburn1', leaf: 396 },
      { work: 'james', leaf: 196 },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-easter-week-collects/#h-collect-for-easter-thursday',
      },
    ],
  },
  {
    id: 'collect-the-fourth-sunday-after-easter',
    title: 'The Fourth Sunday after Easter',
    opens: ['almighty god you alone can', 'almighty god who alone canst'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century.',
        quotes: [
          {
            text: 'The Collect is from the Sacramentary of Gelasius.',
            work: 'daniel',
            leaf: 256,
          },
          {
            text: 'The second stage is that of the ‘Gelasian Sacramentary’ … it represents the Roman Liturgy as current in Gaul, and modified by Gallican influence at the beginning of the eighth century.',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman1', leaf: 671, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 398,
        text: 'O God who makest the minds of the faithful to be of one will, grant to thy people to love what thou commandest, to desire what thou promisest; that among the changes of this world, our hearts may be fixed on that place, where true joys reside.',
      },
    ],
    phrases: [
      {
        after: ['affections of sinners', 'of sinful men'],
        references: [
          {
            verses:
              'cf. Gen 31:22-42; 50:18, 20; Job 11:12; Ps 76:10; 119:133; Eccles 8:11; 9:3; Is 26:10; Jer 10:23; Acts 4:27-28; Phil 2:13; 2 Kings 19:28; Is 10:5-7, 12',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['what you promise', 'thou dost promise'],
        references: [
          {
            verses:
              'cf. Deut 12:32; Ps 111:5; 119:4-5, 20, 40, 47, 97, 123, 131; Ezek 36:37; Phil 1:9-11, 23; 3:14; 2 Pet 3:11-13; 1:3-4',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['and for ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Ps 16:11; 73; Eccles 1:4-8; 1 Cor 7:31; 2 Cor 4:18; Phil 4:11-13; Col 3:2; Heb 6:18-20; 11:10, 26; 12:15; 1 Pet 1:24; 1 John 2:17; Gen 41:14, 41-44; Luke 21:34-36',
            credits: [SPCK],
          },
          {
            verses: 'cf. Matt 6:21',
            credits: [SPCK, { work: 'bailey1', place: 'p. 175', leaf: 212 }],
          },
        ],
      },
    ],
    units: ['US1928.collect-easter-4'],
    further: [
      { work: 'goulburn1', leaf: 407 },
      { work: 'james', leaf: 201 },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-lent-collects/#h-the-fifth-sunday-in-lent',
      },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-fifth-sunday-in-lent',
      },
    ],
  },
  {
    id: 'collect-the-fifth-sunday-after-easter',
    title: 'The Fifth Sunday after Easter',
    opens: ['o lord from whom all'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century.',
        quotes: [
          {
            text: 'The Collect is from the Sacramentary of Gelasius.',
            work: 'daniel',
            leaf: 257,
          },
          {
            text: 'The second stage is that of the ‘Gelasian Sacramentary’ … it represents the Roman Liturgy as current in Gaul, and modified by Gallican influence at the beginning of the eighth century.',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman1', leaf: 675, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 400,
        text: 'O God from whom all good things proceed, grant to thy supplicants that, by thy inspiration we may think those things that are right, and by thy direction perform them.',
      },
    ],
    phrases: [
      {
        after: ['all good proceeds', 'things do come'],
        references: [
          {
            verses: 'cf. 1 Chron 29:14',
            credits: [SPCK, { work: 'bailey1', place: 'p. 176', leaf: 213 }],
          },
          {
            verses:
              'cf. Ps 36:9; John 3:27; 1 Cor 4:7; James 1:17; Rom 11:36; 1 Cor 12:6; Col 1:16-17',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['that are good', 'that be good'],
        references: [
          {
            verses:
              'cf. Gen 8:21; Ps 119:113; 139:23-24; 143:10; Mark 13:11; Luke 11:13; John 15:5; Rom 7:18; 2 Cor 4:6; Jud 13:8; Neh 1:11; Ps 59:10; John 8:29; 2 Cor 3:5; 1 Pet 1:22',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Ps 25:9-10; 73:23-24; 119:10, 32, 88; 143:10-11; Matt 7:21; Phil 1:6; James 1:22; 1 Kings 8:57-58; Ps 23:3; Is 48:17',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-rogation-sunday'],
    further: [
      { work: 'goulburn1', leaf: 415 },
      { work: 'james', leaf: 207 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-proper-5-the-sunday-closest-to-june-8',
      },
    ],
  },
  {
    id: 'collect-the-ascension-day',
    title: 'The Ascension-Day',
    opens: [
      'almighty god whose onlybegotten son',
      'grant we beseech thee almighty god that like',
    ],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect is in the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century.',
        quotes: [
          {
            text: 'The Collect is found in the Sacramentary of Gregory',
            work: 'daniel',
            leaf: 259,
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman1', leaf: 679, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 416,
        text: 'Grant, we beseech thee, Almighty God, that we who believe that the only-begotten Son, our Redeemer, ascended this day into heaven, may ourselves also in mind dwell in heavenly things.',
      },
    ],
    phrases: [
      {
        after: ['ascended into heaven', 'into the heavens'],
        references: [
          {
            verses:
              'cf. Ps 68:18; John 17:24; Eph 4:10; 1 Tim 3:16; 1 Cor 15:23, 25-28; Heb 6:20',
            credits: [SPCK],
          },
          {
            verses: 'cf. Mark 16:19; Acts 1:9',
            credits: [SPCK, { work: 'bailey1', place: 'p. 177', leaf: 214 }],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses: 'cf. Col 3:1-2',
            credits: [SPCK, { work: 'hatchett', place: 'p. 183' }],
          },
          {
            verses:
              'cf. Ps 73:24; Matt 6:20-21; John 15:9; 2 Cor 5:6-8; Eph 2:4-6, 19; Phil 1:23; 3:20; Col 3:3-4; 1 Thess 4:16-17; Tit 2:13; Heb 6:19-20; 1 Pet 1:7-9; 1 John 1:3; Rev 7:15',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-ascension-day'],
    further: [
      { work: 'goulburn1', leaf: 422 },
      { work: 'james', leaf: 212 },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/ascension-day-an-anglican-perspective/#the-bcp-2019-collect-and-proper-preface',
      },
    ],
  },
  {
    id: 'collect-sunday-after-ascension-day',
    title: 'Sunday after Ascension-Day',
    opens: ['o god the king of glory'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect was composed in 1549. It was taken from an anthem that had been sung at Evensong on Ascension Day.',
        quotes: [
          {
            text: 'A new Collect was composed in 1549 for the Sunday after Ascension Day, taken from an Anthem which had been sung at Evensong on Ascension Day',
            work: 'procter',
            leaf: 573,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['kingdom in heaven'],
        references: [
          {
            verses: 'Ps 24:7-10',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book p. 179' },
              { work: 'bailey1', place: 'p. 179', leaf: 216 },
            ],
          },
          {
            verses:
              'cf. Ps 47:5-8; 99:1; Acts 5:31; Phil 2:9-11; 1 Chron 29:1; Heb 12:2',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['leave us comfortless', 'us not comfortless'],
        references: [
          {
            verses:
              'John 14:16-18; cf. Ps 27:9; Matt 28:20; Ps 38:21; Jer 32:40; Heb 13:5',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['in glory everlasting', 'world without end'],
        references: [
          {
            verses:
              'cf. Ps 4:6; 17:15; 73:24; John 14:3; Rom 15:13; 1 Thess 1:5-6; Heb 6:19-20; 1 Pet 1:3; 3:22; Luke 24:49; John 16:7, 13; Rev 1:18; 5:13',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-sunday-after-ascension'],
    further: [
      { work: 'goulburn1', leaf: 429 },
      { work: 'james', leaf: 216 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-seventh-sunday-of-easter-the-sunday-after-the-ascension',
      },
    ],
  },
  {
    id: 'collect-whit-sunday',
    title: 'Whit-Sunday',
    opens: ['o god who on this', 'o god who as at'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century.',
        quotes: [
          {
            text: 'The Collect is from the Sacramentary of Gregory',
            work: 'daniel',
            leaf: 263,
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman1', leaf: 687, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 423,
        text: 'O God, who on this day didst instruct the hearts of the faithful by the light of the Holy Spirit, grant that we may be truly wise in the same spirit, and ever rejoice in his consolation.',
      },
    ],
    phrases: [
      {
        after: ['your holy spirit', 'thy holy spirit'],
        references: [
          {
            verses:
              'cf. Joel 2:28; Mark 13:11; Acts 2:1-6; 4:31; 1 Cor 2:10, 12; Ps 94:10; 1 Cor 2:13',
            credits: [SPCK],
          },
          {
            verses: 'cf. John 14:26',
            credits: [SPCK, { work: 'bailey1', place: 'p. 180', leaf: 217 }],
          },
        ],
      },
      {
        after: ['in all things'],
        references: [
          {
            verses: '1 Cor 12:8',
            credits: [{ work: 'bailey1', place: 'p. 181', leaf: 218 }],
          },
          {
            verses:
              'cf. Job 34:32; Ps 32:8; Prov 2:6-7; Eph 1:15-19; Phil 1:9-10; Col 1:9; 2 Tim 2:7; 1 John 4:1; 5:20; Eccles 8:5-6; John 7:24; 2 Cor 1:22',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Ps 51:11-12; 94:19; Is 54:13; Rom 14:17; Gal 5:22; Phil 2:1-2; 4:4; Ps 10:16; 1 Pet 4:14; 1 John 5:7; Rev 1:18; 19:16',
            credits: [SPCK],
          },
          {
            verses: 'cf. Acts 9:31',
            credits: [SPCK, { work: 'bailey1', place: 'p. 182', leaf: 219 }],
          },
        ],
      },
    ],
    units: ['US1928.collect-whitsunday'],
    further: [
      { work: 'goulburn1', leaf: 437 },
      { work: 'james', leaf: 220 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/06/02/the-first-collect-for-pentecost/',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/the-day-of-pentecost-an-anglican-perspective/#the-bcp-2019-collects',
      },
    ],
  },
  {
    id: 'collect-trinity-sunday',
    title: 'Trinity-Sunday',
    opens: [
      'almighty and everlasting god you have',
      'almighty and everlasting god who hast',
    ],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century.',
        quotes: [
          {
            text: 'The Collect is from the Sacramentary of Gregory',
            work: 'daniel',
            leaf: 266,
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 9, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 442,
        text: 'O Almighty and eternal God, who hast granted thy servants to acknowledge the glory of the eternal Trinity in the confession of the true faith, and to adore the unity in the power of thy majesty; we beseech thee, that by firmness in the same faith, we may be ever protected from all adversities.',
      },
    ],
    phrases: [
      {
        after: ['world without end'],
        references: [
          {
            verses:
              'cf. Ps 94:12-13; Matt 6:13; 2 Thess 3:3; 1 Pet 5:8-9; Jude 25; 1 Sam 10:19; Ps 5:11; 121:8',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['a true faith'],
        references: [
          {
            verses: 'cf. Rom 10:10; 2 Tim 2:25; Matt 16:16-17; Luke 22:32',
            credits: [SPCK],
          },
          {
            verses: 'cf. Tit 1:1',
            credits: [SPCK, { work: 'bailey1', place: 'p. 182', leaf: 219 }],
          },
        ],
      },
      {
        after: ['the eternal trinity'],
        references: [
          {
            verses:
              'cf. Is 6:3; 48:15-16; Matt 3:16-17; 28:19; 2 Cor 13:14; Eph 2:18; Rev 4:8; 1 John 5:7',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['worship the unity'],
        references: [
          {
            verses:
              'cf. Deut 6:4; 1 Kings 8:59-60; 2 Kings 19:15; Is 44:6; Mark 9:24; Rev 11:16-17; Ps 99:9; John 10:30; 1 Cor 8:4',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['in this faith'],
        references: [
          {
            verses:
              'cf. Col 2:6-7; 1 Tim 6:11-14; Heb 10:23; 1 Pet 5:10; 2 Pet 3:17; Jude 21; Ps 17:5; 1 Cor 15:58',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-trinity-sunday'],
    further: [
      { work: 'goulburn2', leaf: 12 },
      { work: 'james', leaf: 235 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-first-sunday-after-pentecost-trinity-sunday',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/trinity-sunday-an-anglican-perspective/#the-bcp-2019-collect',
      },
    ],
  },
  {
    id: 'collect-the-first-sunday-after-trinity',
    title: 'The First Sunday after Trinity',
    opens: ['o god the strength of all'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century.',
        quotes: [
          {
            text: 'The Collect is from the Sacramentary of Gelasius.',
            work: 'daniel',
            leaf: 267,
          },
          {
            text: 'The second stage is that of the ‘Gelasian Sacramentary’ … it represents the Roman Liturgy as current in Gaul, and modified by Gallican influence at the beginning of the eighth century.',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 15, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 442,
        text: 'O God, the strength of them that hope in thee, favourably give ear to our supplications, and since without thee mortal infirmity can do nothing, grant the help of thy grace, that in fulfilling thy commandments, we may please thee both in will and action.',
      },
    ],
    phrases: [
      {
        after: ['trust in you', 'trust in thee'],
        references: [
          {
            verses: 'Ps 5:11; 9:10',
            credits: [SPCK, { work: 'bailey1', place: 'p. 184', leaf: 221 }],
          },
          { verses: 'Ps 34:1, 22', credits: [SPCK] },
          {
            verses:
              'cf. Ps 27:1; 46:1-2; 84:5; 138:3; 140:7; Jer 16:19; 2 Cor 12:9',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['accept our prayers'],
        references: [
          {
            verses:
              'cf. Neh 1:6; Ps 4:1; 17:7; 19:14; 56:1; 57:1; 86:3; 88:2; 102:1-2; 119:77, 132; John 9:31',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['thing without you', 'thing without thee'],
        references: [
          {
            verses: 'cf. Matt 26:41; Rom 7:18, 21; 8:3-4; 2 Cor 3:5; Gal 5:17',
            credits: [SPCK],
          },
          {
            verses: 'cf. John 15:5',
            credits: [SPCK, { work: 'bailey1', place: 'p. 185', leaf: 222 }],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          { verses: 'Phil 2:13', credits: [SPCK] },
          {
            verses:
              'cf. Ps 71:5; 119:32, 58, 88, 117, 173; Phil 4:13; Col 1:10; Heb 13:20-21; Prov 3:34; 1 Cor 15:10',
            credits: [SPCK],
          },
          {
            verses: 'cf. Heb 4:16; 1 John 3:22',
            credits: [SPCK, { work: 'bailey1', place: 'p. 185', leaf: 222 }],
          },
        ],
      },
    ],
    units: ['US1928.collect-trinity-1'],
    further: [
      { work: 'goulburn2', leaf: 19 },
      { work: 'james', leaf: 242 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-sixth-sunday-after-the-epiphany',
      },
    ],
  },
  {
    id: 'collect-the-second-sunday-after-trinity',
    title: 'The Second Sunday after Trinity',
    opens: ['o lord you never fail', 'o lord who never failest'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect is adapted from the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century. It took the place of a more literal translation in 1661.',
        quotes: [
          {
            text: 'The Collect is adapted from the Sacramentary of Gelasius, and was substituted for the more literal translation which had preceded it in 1661.',
            work: 'daniel',
            leaf: 268,
          },
          {
            text: 'The second stage is that of the ‘Gelasian Sacramentary’ … it represents the Roman Liturgy as current in Gaul, and modified by Gallican influence at the beginning of the eighth century.',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 19, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 449,
        text: 'Grant, O Lord, that we may have a perpetual fear and love of thy holy name, for thou never ceasest to direct and govern by thy grace, those whom thou instructest in the solidity of thy love.',
      },
    ],
    phrases: [
      {
        after: ['love and fear', 'steadfast fear and love'],
        references: [
          {
            verses:
              'cf. Deut 30:6; Ps 37:23, 28; 73:1-2, 23-24; 92:13-14; 115:9-11; 124:8; 146:5; Is 43:1-3; 46:3-4; John 13:1; 14:16, 18; 17:11; Phil 1:6; Heb 13:5',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['protection and providence', 'thy good providence'],
        references: [
          {
            verses:
              'cf. Gen 48:15-16; Ps 3:5; 17:8; 33:18; 91:4; 121:7; 145:20; Matt 10:29-31; Ps 34:6-10; Matt 6:25-34',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Deut 5:29; 2 Chron 15:2; Job 28:28; Ps 31:23; 34:9, 11; 76:11; 80:17-18; 99:3; Matt 22:37; John 15:9; Rom 13:10; Ps 86:11; Prov 28:14',
            credits: [SPCK],
          },
          {
            verses: 'cf. Deut 10:12; Ps 111:9',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 187', leaf: 224 },
              { work: 'blunt1871', place: 'p. 116', leaf: 263 },
            ],
          },
        ],
      },
    ],
    units: ['US1928.collect-trinity-2'],
    further: [
      { work: 'goulburn2', leaf: 26 },
      { work: 'james', leaf: 246 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-proper-7-the-sunday-closest-to-june-22',
      },
    ],
  },
  {
    id: 'collect-the-third-sunday-after-trinity',
    title: 'The Third Sunday after Trinity',
    opens: ['o lord we entreat you', 'o lord we beseech thee mercifully'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect is expanded from one in the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century.',
        quotes: [
          {
            text: 'The Collect is an expansion of one in the Sacramentary of Gregory.',
            work: 'daniel',
            leaf: 269,
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 23, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 228,
        text: 'Mercifully hear our prayer, O Lord, we beseech thee; and to those to whom thou givest a mind to pray, grant the help of thy protection.',
      },
    ],
    phrases: [
      {
        after: ['to hear us'],
        references: [
          {
            verses: 'cf. Ps 4:1; 30:10; 86:5; 143:7; 119:108',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['desire to pray'],
        references: [
          {
            verses:
              'cf. Ps 66:19-20; 86:7; Zech 12:10; Luke 11:1; Acts 9:11; Rom 8:26; 1 Cor 14:15; Ezek 39:29; Phil 4:6',
            credits: [SPCK],
          },
          {
            verses: 'cf. Rom 10:1',
            credits: [SPCK, { work: 'bailey1', place: 'p. 188', leaf: 225 }],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. 2 Chron 14:11-12; Ps 59:16-17; 62:5-6; 145:19; Acts 18:10; 1 Cor 10:13; 2 Cor 1:3-4; 12:8-9; 2 Thess 2:16-17; 2 Tim 4:16-17; Ps 28:7-8; 31:7; 86:7; Is 51:12',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-trinity-3'],
    further: [
      { work: 'goulburn2', leaf: 33 },
      { work: 'james', leaf: 250 },
    ],
  },
  {
    id: 'collect-the-fourth-sunday-after-trinity',
    title: 'The Fourth Sunday after Trinity',
    opens: ['o god the protector of'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century.',
        quotes: [
          {
            text: 'The Collect is from the Sacramentary of Gregory.',
            work: 'daniel',
            leaf: 270,
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 27, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 452,
        text: 'O God, the protector of those who hope in thee, without whom nothing is valid, nothing is holy, multiply thy mercy upon us, that under thy rule and guidance, we may so pass through the goods of time, as not to forfeit those of eternity.',
      },
    ],
    phrases: [
      {
        after: ['trust in you', 'trust in thee'],
        references: [
          {
            verses:
              'cf. Ps 37:39-40; 68:35; Prov 29:25; 30:5; Ps 32:10; Is 46:3-4',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['nothing is holy'],
        references: [
          {
            verses:
              'cf. 2 Chron 20:12; Ps 52:7; Is 26:4; 40:29-31; 45:24; Hos 14:8; Hab 3:19; John 6:44; 15:4-5; 1 Cor 6:11; 2 Cor 3:5; 1 Tim 4:4-5; 1 Sam 2:2',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['us your mercy', 'us thy mercy'],
        references: [
          {
            verses:
              'cf. Ex 34:6-7; Ps 69:13, 16; 84:5-7; 119:41, 124; Lam 3:31-32; Matt 13:12; Jude 2; Num 14:19; Ps 138:8',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ruler and guide'],
        references: [
          {
            verses:
              'cf. Ps 32:8; 48:14; Is 26:13; 43:2; 48:17; Ps 72; 96:10; Is 30:21',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Gen 28:20-21; 1 Sam 1:17; Ps 73:24; Prov 30:7-9; Eccles 9:10; Matt 16:26; 1 Cor 7:29, 31; 2 Cor 4:16-18; Heb 11:8-10, 24-26; 2 Pet 3:11-14; Ps 119:9; John 17:15-24',
            credits: [SPCK],
          },
        ],
      },
    ],
    further: [
      { work: 'goulburn2', leaf: 40 },
      { work: 'james', leaf: 255 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-proper-12-the-sunday-closest-to-july-27',
      },
    ],
  },
  {
    id: 'collect-the-fifth-sunday-after-trinity',
    title: 'The Fifth Sunday after Trinity',
    opens: ['grant o lord that the', 'grant o lord we beseech'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect is in the Leonine Sacramentary, the earliest Roman book of the priest’s prayers, known from one damaged copy of the seventh century.',
        quotes: [
          {
            text: 'The Collect is found in the Sacramentaries of Leo and Gregory.',
            work: 'daniel',
            leaf: 270,
          },
          {
            text: 'The Roman Sacramentary is extant in three principal stages: the earliest is that of the ‘Leonine Sacramentary,’ contained in a unique and mutilated MS. of the seventh century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 29, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 454,
        text: 'Grant, we beseech thee, O Lord, that the course of the world by thy direction may in our regard be peaceful; and that thy church may rejoice in tranquil devotion.',
      },
    ],
    phrases: [
      {
        after: ['by your providence', 'by thy governance'],
        references: [
          {
            verses:
              'cf. Ex 34:23-24; 2 Chron 17:9-10; Ps 46:9; 65:7; 72:7; 122:6-7; Prov 16:7; Is 2:4; Ps 147:14; Prov 21:1; Is 26:12; 32:18',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Is 27:2-3; 32:17-18; 51:3; 65:18-19; 66:10, 12; Ezek 34:25; Luke 1:68, 74-75; Acts 9:31; Ps 85:6; 1 Tim 2:2',
            credits: [SPCK],
          },
        ],
      },
    ],
    further: [
      { work: 'goulburn2', leaf: 47 },
      { work: 'james', leaf: 261 },
    ],
  },
  {
    id: 'collect-the-seventh-sunday-after-trinity',
    title: 'The Seventh Sunday after Trinity',
    opens: ['lord of all power and might'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century.',
        quotes: [
          {
            text: 'The Collect is from the Sacramentary of Gelasius',
            work: 'daniel',
            leaf: 272,
          },
          {
            text: 'The second stage is that of the ‘Gelasian Sacramentary’ … it represents the Roman Liturgy as current in Gaul, and modified by Gallican influence at the beginning of the eighth century.',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 37, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 459,
        text: 'O God of hosts, to whom belongeth all that is best, infuse into our breasts the love of thy name, and grant within us an increase of devotion, that thou mayest nourish what is good, and by the pursuit of piety preserve what thou hast nourished.',
      },
    ],
    phrases: [
      {
        after: ['power and might'],
        references: [
          { verses: '1 Chron 29:12', credits: [SPCK] },
          {
            verses: '2 Chron 20:6',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 195', leaf: 232 },
              { work: 'blunt1871', place: 'p. 119', leaf: 266 },
            ],
          },
          {
            verses:
              'cf. Ps 62:11; 93:4; Matt 6:13; 28:18; Ps 135:6; Dan 4:32; Rev 15:3',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['all good things'],
        references: [
          {
            verses:
              'cf. 1 Chron 29:14; Ps 84:11; 103:5; Eccles 2:26; John 1:3; Rom 11:36; Hos 14:8; Gal 5:22-23; Eph 5:9; Phil 2:13',
            credits: [SPCK],
          },
          {
            verses: 'cf. Matt 7:11',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 195', leaf: 232 },
              { work: 'blunt1871', place: 'p. 119', leaf: 266 },
            ],
          },
          {
            verses: 'cf. James 1:17',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 198-199' },
              { work: 'bailey1', place: 'p. 195', leaf: 232 },
              { work: 'hatchett', place: 'p. 191' },
            ],
          },
        ],
      },
      {
        after: ['of your name', 'of thy name'],
        references: [
          {
            verses: 'Ps 5:11',
            credits: [SPCK, { work: 'bailey1', place: 'p. 196', leaf: 233 }],
          },
          {
            verses:
              'cf. Deut 6:5; Is 26:8; Jer 31:33; 32:39; Ezek 11:19-20; John 17:26; Rom 8:28; 2 Thess 3:5; 1 John 4:7, 16; Ps 86:11; Rev 2:3-4',
            credits: [SPCK],
          },
          {
            verses: 'cf. Rom 5:5',
            credits: [SPCK, { work: 'bailey1', place: 'p. 196', leaf: 233 }],
          },
        ],
      },
      {
        after: ['us true religion'],
        references: [
          {
            verses:
              'cf. Luke 17:5; 2 Cor 9:10; Phil 3:12; Col 2:19; 1 Thess 4:1; Heb 6:1; James 1:26-27; 1 Pet 2:2; 2 Pet 3:18; Phil 1:11',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['with all goodness'],
        references: [
          {
            verses:
              'cf. Ps 28:9; 92:13-14; Jer 31:14; Eph 5:29; 1 Tim 4:6; John 1:16; 15:1-8',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Gen 50:20; Josh 21:45; 1 Kings 8:56; 2 Kings 19:25-34; Ps 103:19; 119:91; 135:5-6; Prov 16:33; Dan 4:35',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-trinity-7'],
    further: [
      { work: 'goulburn2', leaf: 61 },
      { work: 'james', leaf: 271 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-proper-17-the-sunday-closest-to-august-31',
      },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2019/06/26/collect-for-proper-7/',
      },
    ],
  },
  {
    id: 'collect-the-eighth-sunday-after-trinity',
    title: 'The Eighth Sunday after Trinity',
    opens: [
      'o god your neverfailing providence',
      'o god whose neverfailing providence',
    ],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century.',
        quotes: [
          {
            text: 'The Collect is from the Sacramentary of Gelasius.',
            work: 'daniel',
            leaf: 272,
          },
          {
            text: 'The second stage is that of the ‘Gelasian Sacramentary’ … it represents the Roman Liturgy as current in Gaul, and modified by Gallican influence at the beginning of the eighth century.',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 41, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 461,
        text: 'O God, whose providence is not deceived in its appointments, we humbly beseech thee to remove from us all that is hurtful, and grant all that will prove profitable.',
      },
    ],
    phrases: [
      {
        after: ['and on earth', 'heaven and earth'],
        references: [
          {
            verses:
              'cf. Gen 50:20; Josh 21:45; 1 Kings 8:56; 2 Kings 19:25-34; Ps 103:19; 119:91; 135:5-6; Prov 16:33; Dan 4:35',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['all hurtful things'],
        references: [
          {
            verses:
              'cf. Deut 7:15; Ps 91:9-10; Prov 30:8-9; Matt 6:13; Acts 18:10; 2 Thess 3:3; Gen 20:6; Ps 64:2-7; 141:9',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Deut 8:11, 16; Ps 84:11; 85:12; Jer 32:40-41; Acts 20:20-21; Phil 4:19; 1 Tim 4:8; Ps 119:71; Heb 12:6-11; James 1:17',
            credits: [SPCK],
          },
        ],
      },
    ],
    further: [
      { work: 'goulburn2', leaf: 68 },
      { work: 'james', leaf: 275 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2019/07/01/collect-for-proper-8/',
      },
    ],
  },
  {
    id: 'collect-the-ninth-sunday-after-trinity',
    title: 'The Ninth Sunday after Trinity',
    opens: ['grant us o lord we', 'grant to us lord we'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Leonine Sacramentary, the earliest Roman book of the priest’s prayers, known from one damaged copy of the seventh century.',
        quotes: [
          {
            text: 'The Collect is from the Sacramentary of Leo.',
            work: 'daniel',
            leaf: 273,
          },
          {
            text: 'The Roman Sacramentary is extant in three principal stages: the earliest is that of the ‘Leonine Sacramentary,’ contained in a unique and mutilated MS. of the seventh century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 43, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 463,
        text: 'Grant us, in thy mercy, we beseech thee, O Lord, at all times the spirit of thinking and doing what is right; that we who cannot exist without thee, may be able to live according to thee.',
      },
    ],
    phrases: [
      {
        after: ['that are right'],
        references: [
          {
            verses:
              'cf. Ps 19:14; Is 55:7; Luke 11:13; 16:8; Phil 1:9-11; 1 Thess 4:1; 2 Tim 2:7; Is 59:21; Ezek 36:27',
            credits: [SPCK],
          },
          {
            verses: 'cf. Phil 4:8',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 199', leaf: 236 },
              { work: 'hatchett', place: 'p. 190' },
            ],
          },
        ],
      },
      {
        after: ['apart from you', 'good without thee'],
        references: [
          {
            verses: 'cf. John 15:5',
            credits: [SPCK, { work: 'bailey1', place: 'p. 200', leaf: 237 }],
          },
          {
            verses: 'cf. Rom 7:18; 8:8-9; 2 Cor 3:5; Phil 2:13; Zech 4:6',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Ps 119:80; 143:10; Gal 2:20; Col 1:9-10; 4:12; Heb 13:20-21; 1 Pet 4:1-2, 6; Heb 12:14; 1 Thess 4:3; 1 Pet 1:15-16',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-trinity-9'],
    further: [
      { work: 'goulburn2', leaf: 75 },
      { work: 'james', leaf: 280 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-proper-14-the-sunday-closest-to-august-10',
      },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2019/07/02/pairing-a-collect-with-a-hymn/',
      },
    ],
  },
  {
    id: 'collect-the-tenth-sunday-after-trinity',
    title: 'The Tenth Sunday after Trinity',
    opens: ['let your merciful ears o', 'let thy merciful ears o'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'The earliest book in which the Latin of this collect is found is the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century.',
        quotes: [
          { text: 'Gel. iii 5', work: 'brightman2', leaf: 47 },
          {
            text: 'a reference to the earliest document where they occur: thus … Gel. = Sacramentarium Gelasianum',
            work: 'brightman1',
            leaf: 16,
          },
          {
            text: 'The second stage is that of the ‘Gelasian Sacramentary’ … it represents the Roman Liturgy as current in Gaul, and modified by Gallican influence at the beginning of the eighth century.',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 47, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 466,
        text: 'Let the ears of thy mercy, O Lord, be open to the prayers of thy suppliants; and that thou mayest grant what thy petitioners desire, make them ask those things which are pleasing to thee.',
      },
    ],
    phrases: [
      {
        after: ['your humble servants', 'thy humble servants'],
        references: [
          { verses: 'Ps 34:15', credits: [SPCK] },
          {
            verses: 'Neh 1:11',
            credits: [SPCK, { work: 'bailey1', place: 'p. 201', leaf: 238 }],
          },
          {
            verses: '1 Pet 3:12',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 201', leaf: 238 },
              { work: 'blunt1871', place: 'p. 120', leaf: 267 },
            ],
          },
          {
            verses:
              'cf. 2 Chron 7:14; Ps 5:1-2; 10:17; 27:7; 88:2; 130:2; James 4:6; Ps 4:1, 3; 102:17; Zech 13:9',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. 1 Kings 3:9-10; 18:36-38; 1 Chron 4:10; 2 Chron 1:11-12; Ps 66:18-19; Prov 15:8, 29; Acts 4:24-31; James 4:3; Is 55:6-7; Jer 29:10-14; 50:4-5; John 11:42',
            credits: [SPCK],
          },
          {
            verses: 'cf. 1 John 5:14',
            credits: [SPCK, { work: 'bailey1', place: 'p. 202', leaf: 239 }],
          },
        ],
      },
    ],
    units: ['US1928.collect-trinity-10'],
    further: [
      { work: 'goulburn2', leaf: 81 },
      { work: 'james', leaf: 284 },
    ],
  },
  {
    id: 'collect-the-eleventh-sunday-after-trinity',
    title: 'The Eleventh Sunday after Trinity',
    opens: ['o god you declare your', 'o god who declarest thine'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century.',
        quotes: [
          {
            text: 'The Collect is from the Sacramentary of Gelasius.',
            work: 'daniel',
            leaf: 274,
          },
          {
            text: 'The second stage is that of the ‘Gelasian Sacramentary’ … it represents the Roman Liturgy as current in Gaul, and modified by Gallican influence at the beginning of the eighth century.',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 51, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 468,
        text: 'O God, who dost particularly manifest thy omnipotence by sparing and shewing mercy, multiply thy mercy towards us; that running to the possession of what thou hast promised, thou mayest make us partakers of heavenly goods.',
      },
    ],
    phrases: [
      {
        after: ['mercy and pity'],
        references: [
          {
            verses:
              'cf. Gen 19:18-19; Ex 8:8-13; Ps 57:10; 106:7-8; Is 63:7, 9; Matt 28:18-19; John 17:1-2; Rom 1:16; Eph 1:18-19; 1 Tim 2:4; 2 Pet 3:9; James 2:13',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['of your grace', 'of thy grace'],
        references: [
          {
            verses: 'cf. Ps 25:1, 4-5; 119:117, 173; Heb 4:16',
            credits: [SPCK],
          },
          {
            verses: 'cf. Eph 4:7',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 203', leaf: 240 },
              { work: 'blunt1871', place: 'p. 121', leaf: 268 },
            ],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          { verses: 'Ps 119:1, 32, 37', credits: [SPCK] },
          {
            verses:
              'cf. Song 1:4; Matt 25:34-36; Rom 6:22; 1 Cor 9:24; 2 Cor 7:1; 1 Pet 1:4-5; 2 Pet 3:13-14; 1 John 2:25; Ps 139:24; 1 Cor 2:9; Col 3:3',
            credits: [SPCK],
          },
          {
            verses: 'cf. Matt 6:20',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 203', leaf: 240 },
              { work: 'blunt1871', place: 'p. 121', leaf: 268 },
            ],
          },
        ],
      },
    ],
    units: ['US1928.collect-trinity-11'],
    further: [
      { work: 'goulburn2', leaf: 88 },
      { work: 'james', leaf: 288 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-proper-21-the-sunday-closest-to-september-28',
      },
    ],
  },
  {
    id: 'collect-the-twelfth-sunday-after-trinity',
    title: 'The Twelfth Sunday after Trinity',
    opens: [
      'almighty and everlasting god you are',
      'almighty and everlasting god who art',
    ],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'The earliest book in which the Latin of this collect is found is the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century.',
        quotes: [
          { text: 'Gel. iii 7', work: 'brightman2', leaf: 55 },
          {
            text: 'a reference to the earliest document where they occur: thus … Gel. = Sacramentarium Gelasianum',
            work: 'brightman1',
            leaf: 16,
          },
          {
            text: 'The second stage is that of the ‘Gelasian Sacramentary’ … it represents the Roman Liturgy as current in Gaul, and modified by Gallican influence at the beginning of the eighth century.',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 55, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 470,
        text: 'O Almighty and everlasting God, who, by the abundance of thy mercy, dost exceed the desires and deserts of thy suppliants; pour forth thy mercy upon us, that thou mayest forgive what our conscience fears, and grant what our prayer does not presume to ask.',
      },
    ],
    phrases: [
      {
        after: ['we to pray'],
        references: [
          {
            verses:
              'cf. 2 Kings 19:4-6, 14-34; Ps 10:17; Is 65:24; Dan 9:23; 10:12; Is 26:16; Jer 33:3; 1 Pet 3:12',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['desire or deserve'],
        references: [
          {
            verses:
              'cf. 2 Sam 12:13; 1 Kings 3:11-13; 2 Kings 20:5-6; Ps 21:4; 32:5; Luke 15:20-22; 2 Chron 1:11-12; 33:12-13',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['of your mercy', 'of thy mercy'],
        references: [
          {
            verses:
              'cf. Gen 19:19-20; Ex 34:6-7; Ps 86:5, 15; 119:132; Lam 3:31-32; Rom 5:17; Jer 33:6',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['conscience is afraid'],
        references: [
          {
            verses:
              'cf. Ex 32:32; Num 14:19; Ezra 9:6; Job 40:4; Ps 19:12; 40:12; 79:8; 119:120; 130:3-4; 143:2; Dan 9:19; 1 John 3:20; Gen 50:15-17; Luke 7:47',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Gen 18:27; 32:10; Ps 84:11; Luke 1:53; John 16:23; Acts 5:31; Phil 4:19; Col 1:19; Is 64:6',
            credits: [SPCK],
          },
          {
            verses: 'cf. Matt 7:11',
            credits: [SPCK, { work: 'bailey1', place: 'p. 206', leaf: 243 }],
          },
        ],
      },
    ],
    units: ['US1928.collect-trinity-12'],
    further: [
      { work: 'goulburn2', leaf: 100 },
      { work: 'james', leaf: 292 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-proper-22-the-sunday-closest-to-october-5',
      },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/07/27/proper-12-a-collect-that-could-be-a-sermon/',
      },
    ],
  },
  {
    id: 'collect-the-thirteenth-sunday-after-trinity',
    title: 'The Thirteenth Sunday after Trinity',
    opens: ['almighty and merciful god it', 'almighty and merciful god of'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Leonine Sacramentary, the earliest Roman book of the priest’s prayers, known from one damaged copy of the seventh century.',
        quotes: [
          {
            text: 'The Collect is from the Sacramentary of Leo.',
            work: 'daniel',
            leaf: 275,
          },
          {
            text: 'The Roman Sacramentary is extant in three principal stages: the earliest is that of the ‘Leonine Sacramentary,’ contained in a unique and mutilated MS. of the seventh century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 57, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 473,
        text: 'O almighty and merciful God, from whose gift it comes that thou art worthily and laudably served by thy faithful; grant us we beseech thee, to run without offence to the attainment of thy promises.',
      },
    ],
    phrases: [
      {
        after: ['and laudable service'],
        references: [
          {
            verses:
              'cf. Prov 16:1; Matt 25:21; Rom 2:5-7; 6:22; 1 Cor 4:7; 15:10; Eph 5:9; Ps 110:3; 116:5',
            credits: [SPCK],
          },
          {
            verses: 'cf. James 1:17',
            credits: [SPCK, { work: 'bailey1', place: 'p. 206', leaf: 243 }],
          },
        ],
      },
      {
        after: ['and for ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Matt 24:13; John 12:25-26; 1 Cor 15:58; Col 3:23-24; 2 Tim 4:7-8; Heb 6:11-12; 12:28; Rev 2:10; 3:21; Is 33:15-16; John 4:23-24',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-trinity-13'],
    further: [
      { work: 'goulburn2', leaf: 107 },
      { work: 'james', leaf: 296 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-proper-26-the-sunday-closest-to-november-2',
      },
    ],
  },
  {
    id: 'collect-the-fourteenth-sunday-after-trinity',
    title: 'The Fourteenth Sunday after Trinity',
    opens: ['almighty god give us the', 'almighty and everlasting god give'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Leonine Sacramentary, the earliest Roman book of the priest’s prayers, known from one damaged copy of the seventh century.',
        quotes: [
          {
            text: 'The Collect is from the Sacramentary of Leo',
            work: 'daniel',
            leaf: 277,
          },
          {
            text: 'The Roman Sacramentary is extant in three principal stages: the earliest is that of the ‘Leonine Sacramentary,’ contained in a unique and mutilated MS. of the seventh century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 63, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 475,
        text: 'O almighty and eternal God, grant to us an increase of faith, hope, and charity; and that we may deserve to obtain what thou promisest, make us love what thou commandest.',
      },
    ],
    phrases: [
      {
        after: ['faith hope and love', 'faith hope and charity'],
        references: [
          { verses: '1 Cor 13', credits: [SPCK] },
          {
            verses: 'Luke 17:5',
            credits: [SPCK, { work: 'blunt1871', place: 'p. 122', leaf: 269 }],
          },
          {
            verses:
              'cf. Mark 9:24; Rom 15:13; 1 Cor 12:8-9; Phil 1:9; Heb 6:11; 2 Pet 1:5, 7; 2 Cor 10:15; 1 Thess 3:12; 2 Thess 1:3; Heb 10:24; 1 Pet 1:21; Jude 2',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Job 23:12; Ps 119:4-5, 72, 97, 127, 133, 165; Matt 22:37, 39; John 14:15-16, 21, 23; 2 Cor 1:20; Jude 21; Rev 22:14; 3:18',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-trinity-14'],
    further: [
      { work: 'goulburn2', leaf: 115 },
      { work: 'james', leaf: 301 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-proper-25-the-sunday-closest-to-october-26',
      },
    ],
  },
  {
    id: 'collect-the-fifteenth-sunday-after-trinity',
    title: 'The Fifteenth Sunday after Trinity',
    opens: ['keep your church o lord', 'keep we beseech thee o'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century.',
        quotes: [
          {
            text: 'The Collect is from the Sacramentary of Gelasius.',
            work: 'daniel',
            leaf: 278,
          },
          {
            text: 'The second stage is that of the ‘Gelasian Sacramentary’ … it represents the Roman Liturgy as current in Gaul, and modified by Gallican influence at the beginning of the eighth century.',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 65, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 478,
        text: 'Preserve thy Church, we beseech thee, O Lord, with perpetual mercy: and since without thee mortal man goes astray, may he be ever withheld by thy grace from what is hurtful, and directed to what is profitable.',
      },
    ],
    phrases: [
      {
        after: ['your perpetual mercy', 'thy perpetual mercy'],
        references: [
          {
            verses:
              'cf. Is 27:3; 54:10; Jer 32:38-40; Matt 16:18; John 17:11, 20; Zech 2:5',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['us to fall', 'cannot but fall'],
        references: [
          {
            verses:
              'cf. Jer 10:23; Matt 26:41; Job 4:19; Acts 15:36-39; Gal 2:11-13',
            credits: [SPCK],
          },
          {
            verses: 'cf. 1 Cor 10:12',
            credits: [SPCK, { work: 'bailey1', place: 'p. 209', leaf: 246 }],
          },
        ],
      },
      {
        after: ['all things hurtful'],
        references: [
          {
            verses:
              'cf. Ps 17:5; 37:23; 119:117; Prov 30:8; Is 11:9; 41:10; Matt 6:13; 2 Thess 3:3; Ps 73:23; Jude 24',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Deut 8:11, 16; Ps 5:8; 73:24; 85:7; Is 48:17; 49:10; Ps 119:67, 71; Rom 8:28',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-trinity-15'],
    further: [
      { work: 'goulburn2', leaf: 122 },
      { work: 'james', leaf: 305 },
    ],
  },
  {
    id: 'collect-the-sixteenth-sunday-after-trinity',
    title: 'The Sixteenth Sunday after Trinity',
    opens: ['let your continual mercy o', 'let thy continual pity o'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century.',
        quotes: [
          {
            text: 'The Collect is from the Sacramentary of Gelasius.',
            work: 'daniel',
            leaf: 278,
          },
          {
            text: 'The second stage is that of the ‘Gelasian Sacramentary’ … it represents the Roman Liturgy as current in Gaul, and modified by Gallican influence at the beginning of the eighth century.',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 69, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 480,
        text: 'May continued mercy purify and defend thy Church, O Lord; and since without thee it cannot remain safe, may it ever be governed by thy bounty.',
      },
    ],
    phrases: [
      {
        after: ['defend your church', 'defend thy church'],
        references: [
          {
            verses:
              'cf. Deut 32:43; Ps 5:11; 25:6; 89:18; 103:13; Joel 2:18; Zech 2:5; 13:1, 9; Mal 3:2-3; John 17:17; Is 27:3',
            credits: [SPCK],
          },
          {
            verses: 'cf. Eph 5:25-27',
            credits: [SPCK, { work: 'bailey1', place: 'p. 211', leaf: 248 }],
          },
        ],
      },
      {
        after: ['without your help', 'without thy succor'],
        references: [
          {
            verses:
              'cf. Ps 4:8; 33:16-19; 37:39; 127:1; Prov 1:33; 21:31; Jer 23:6; Ezek 34:25; Eph 2:8; Ps 119:117',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Ps 40:11; 51:18; 94:14; 97:10; 124:8; 125:2; Jer 31:14; Ezek 34:15, 22; Hos 13:9; Eph 3:14-16; 1 Thess 5:23; Heb 13:5-6; Ex 33:19; Ps 121',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-trinity-16'],
    further: [
      { work: 'goulburn2', leaf: 134 },
      { work: 'james', leaf: 309 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-proper-13-the-sunday-closest-to-august-3',
      },
    ],
  },
  {
    id: 'collect-the-seventeenth-sunday-after-trinity',
    title: 'The Seventeenth Sunday after Trinity',
    opens: ['o lord we pray that', 'o lord we pray thee'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century.',
        quotes: [
          {
            text: 'The Collect is from the Sacramentary of Gregory.',
            work: 'daniel',
            leaf: 279,
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 73, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 482,
        text: 'May thy grace, O Lord, ever precede and follow us; and make us ever intent upon good works.',
      },
    ],
    phrases: [
      {
        after: ['follow after us', 'and follow us'],
        references: [
          {
            verses:
              'cf. Ps 21:3; 32:8; 77:20; 121:8; Prov 16:3; Song 1:4; Is 40:31; Jer 31:28; John 10:3-4; Phil 2:13; 1 Pet 5:10',
            credits: [SPCK],
          },
          {
            verses: 'cf. Ps 23:6; 59:10',
            credits: [SPCK, { work: 'bailey1', place: 'p. 213', leaf: 250 }],
          },
        ],
      },
      {
        after: ['and for ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Matt 5:16; John 15:4-5; 1 Cor 15:58; Gal 6:9; Eph 2:10; Col 1:9-10; Tit 3:8; Phil 3:13-14; Tit 2:10',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-trinity-17'],
    further: [
      { work: 'goulburn2', leaf: 141 },
      { work: 'james', leaf: 312 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-proper-23-the-sunday-closest-to-october-12',
      },
    ],
  },
  {
    id: 'collect-the-eighteenth-sunday-after-trinity',
    title: 'The Eighteenth Sunday after Trinity',
    opens: ['o lord god grant your', 'o lord we beseech thee grant'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect is adapted from one in the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century.',
        quotes: [
          {
            text: 'The Collect is adapted from one in the Sacramentary of Gelasius.',
            work: 'daniel',
            leaf: 279,
          },
          {
            text: 'The second stage is that of the ‘Gelasian Sacramentary’ … it represents the Roman Liturgy as current in Gaul, and modified by Gallican influence at the beginning of the eighth century.',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 77, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 485,
        text: 'Grant to thy people, we beseech thee, O Lord, to avoid the contagion of the devil, and with a pure mind to seek thee, the only God.',
      },
    ],
    phrases: [
      {
        after: ['and the devil'],
        references: [
          {
            verses:
              'cf. Is 59:19; Matt 6:13; John 17:15; Rom 6:12; 1 Cor 10:13; Gal 1:3-4; 5:16-17, 24; James 4:7-8; 1 John 2:16; 5:4; Ps 119:128; Matt 19:22; Rom 13:14; Eph 4:27; 2 Tim 4:10',
            credits: [SPCK],
          },
          {
            verses: 'cf. Eph 6:11-13',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 214', leaf: 251 },
              { work: 'blunt1871', place: 'p. 124', leaf: 271 },
            ],
          },
        ],
      },
      {
        after: ['and for ever', 'world without end'],
        references: [
          { verses: '1 Pet 1:15-16, 22', credits: [SPCK] },
          {
            verses:
              'cf. 1 Kings 18:21; Ps 51:10; 66:18-19; Is 46:9; Matt 4:10; John 12:26; Rom 6:19; Eph 4:22-24; 5:1-2, 10; 1 Tim 3:9; 2 Tim 1:3; Is 44:6; 2 Cor 6:6',
            credits: [SPCK],
          },
          {
            verses: 'cf. Matt 5:8',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 215', leaf: 252 },
              { work: 'blunt1871', place: 'p. 124', leaf: 271 },
            ],
          },
        ],
      },
    ],
    units: ['US1928.collect-trinity-18'],
    further: [
      { work: 'goulburn2', leaf: 149 },
      { work: 'james', leaf: 316 },
    ],
  },
  {
    id: 'collect-the-nineteenth-sunday-after-trinity',
    title: 'The Nineteenth Sunday after Trinity',
    opens: ['o god because without you', 'o god forasmuch as without'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century.',
        quotes: [
          {
            text: 'The Collect is from the Sacramentary of Gelasius.',
            work: 'daniel',
            leaf: 280,
          },
          {
            text: 'The second stage is that of the ‘Gelasian Sacramentary’ … it represents the Roman Liturgy as current in Gaul, and modified by Gallican influence at the beginning of the eighth century.',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 79, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 499,
        text: 'We beseech thee, O Lord, that the work of thy mercy may direct our hearts; for, without thy grace, we cannot be pleasing to thee.',
      },
    ],
    phrases: [
      {
        after: ['to please you', 'to please thee'],
        references: [
          {
            verses:
              'cf. John 8:29; 15:5; Rom 8:8-11, 16-17; 1 Cor 2:14; Eph 4:17-19; 1 Thess 4:1; Josh 24:19',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['and for ever', 'world without end'],
        references: [
          {
            verses:
              'cf. 1 Kings 8:57-58; Ps 25:8-9; 43:3; 119:133; 143:10; Is 26:13; Jer 10:23; 1 Thess 5:23; Heb 13:20-21',
            credits: [SPCK],
          },
          {
            verses: 'cf. 2 Thess 3:5',
            credits: [SPCK, { work: 'bailey1', place: 'p. 216', leaf: 253 }],
          },
        ],
      },
    ],
    units: ['US1928.collect-trinity-19'],
    further: [
      { work: 'goulburn2', leaf: 156 },
      { work: 'james', leaf: 320 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-proper-19-the-sunday-closest-to-september-14',
      },
    ],
  },
  {
    id: 'collect-the-twenty-second-sunday-after-trinity',
    title: 'The Twenty-second Sunday after Trinity',
    opens: ['keep o lord your household', 'o lord we beseech thee to'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century.',
        quotes: [
          {
            text: 'The Collect is from the Sacramentary of Gregory.',
            work: 'daniel',
            leaf: 283,
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 91, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 505,
        text: 'Preserve, we beseech thee, O Lord, thy family, by continued mercy; that by thy protection they may be free from all adversity, and in good works devoted to thy name.',
      },
    ],
    phrases: [
      {
        after: ['in continual godliness'],
        references: [
          {
            verses:
              'cf. Ps 119:117; 121:5-8; 145:20; Matt 13:25; 1 Cor 1:7-8; Gal 3:26; Eph 2:19; Phil 1:3-6; Col 1:18; 2 Thess 3:3; Ps 127:1',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['from all adversities'],
        references: [
          {
            verses:
              'cf. Ps 29:11; 31:20; 81:13-14; 125:2; Is 32:18; 27:3; 37:33-35',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['and for ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Ezek 36:27; John 15:8; Phil 1:9-11; Tit 2:11-14; Heb 10:24; 12:28; 2 Chron 29:11; Ps 22:30; 84:11; Zeph 3:9; Matt 5:14-16',
            credits: [SPCK],
          },
        ],
      },
    ],
    further: [
      { work: 'goulburn2', leaf: 177 },
      { work: 'james', leaf: 329 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-proper-6-the-sunday-closest-to-june-15',
      },
    ],
  },
  {
    id: 'collect-the-twenty-third-sunday-after-trinity',
    title: 'The Twenty-third Sunday after Trinity',
    opens: ['o god our refuge and'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century.',
        quotes: [
          {
            text: 'The Collect is from the Sacramentary of Gregory.',
            work: 'daniel',
            leaf: 284,
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 95, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 508,
        text: 'O God, our refuge and strength: thou who art the author of mercy, attend to the pious prayers of thy Church, and grant that what we ask in faith we may effectually obtain.',
      },
    ],
    phrases: [
      {
        after: ['refuge and strength'],
        references: [
          { verses: 'Ps 46:1, 11', credits: [SPCK] },
          {
            verses:
              'cf. Ps 27:1; 48:3; 59:16; 62:7-8; 73:26; 84:5, 7; 91:2; 94:22; Is 4:6; 25:4; 26:4; 45:24; Heb 6:18',
            credits: [SPCK],
          },
          {
            verses: 'cf. Jer 16:19',
            credits: [SPCK, { work: 'bailey1', place: 'p. 222', leaf: 259 }],
          },
        ],
      },
      {
        after: ['of all godliness'],
        references: [
          {
            verses:
              'cf. Is 26:12; Ezek 36:25-27; John 15:5; Rom 8:26; 1 Cor 1:30; Eph 2:1; Phil 2:13; 1 Pet 1:23; 2 Pet 1:3; Phil 1:6',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['of your church', 'of thy church'],
        references: [
          {
            verses:
              'Neh 1:6, 11; cf. Ps 74:2; Is 65:24; Jer 29:12-14; Dan 9:20-23; 1 Kings 8:28-30; Mark 11:24',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['we ask faithfully'],
        references: [
          {
            verses:
              'cf. Ps 17:1; 66:18-19; Prov 15:8, 29; Matt 6:5; 15:7-8; 21:22; Luke 18:10-14; James 1:5-6; 4:3; 5:15',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['and for ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Ps 6:9; 145:18-19; Prov 10:24; Matt 7:11; Luke 7:1-10; Acts 10; 12:5-17; Eph 3:20-21; Phil 4:19; James 5:16; Matt 15:22-28; Col 2:3',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-trinity-23'],
    further: [
      { work: 'goulburn2', leaf: 184 },
      { work: 'james', leaf: 333 },
    ],
  },
  {
    id: 'collect-the-twenty-fifth-sunday-after-trinity',
    title: 'The Twenty-fifth Sunday after Trinity',
    opens: ['stir up o lord the', 'stir up we beseech thee'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century.',
        quotes: [
          {
            text: 'The Collect is from the Sacramentary of Gregory.',
            work: 'daniel',
            leaf: 285,
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 101, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 513,
        text: 'Stir up the wills of thy faithful, O Lord, we beseech thee; that more earnestly seeking after the fruit of good works, they may receive more abundant helps from thy mercy.',
      },
    ],
    phrases: [
      {
        after: ['your faithful people', 'thy faithful people'],
        references: [
          {
            verses: 'cf. Ps 110:3; 119:88; Hag 1:14; 2 Cor 3:5; Ezra 1:1',
            credits: [SPCK],
          },
          {
            verses: 'cf. 2 Pet 1:13',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 226', leaf: 263 },
              { work: 'blunt1871', place: 'p. 128', leaf: 275 },
            ],
          },
        ],
      },
      {
        after: ['of good works'],
        references: [
          {
            verses:
              'cf. 1 Kings 8:57-58; 1 Chron 29:9, 14, 17; John 15:8; Eph 2:10; Phil 2:13; 4:17; Col 1:9-10; 1 Tim 6:17-19; Tit 2:13-14',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Gen 15:1; Ps 19:9, 11; 58:11; 84:11; 130:7; Matt 25:14-30, 34-36; Luke 6:35; John 15:5; Rom 6:23; 8:28, 32; 1 Cor 3:8; 15:58; 2 Cor 9:6; Gal 6:9; 2 Tim 4:7-8; Heb 11:24-26; 1 John 5:11; 1 Chron 29:23, 25; Heb 10:34-35',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-sunday-next-before-advent'],
    further: [
      { work: 'goulburn2', leaf: 198 },
      { work: 'james', leaf: 344 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2018/11/20/stir-up-o-lord/',
      },
    ],
  },
  {
    id: 'collect-the-sixth-sunday-after-trinity',
    title: 'The Sixth Sunday after Trinity',
    opens: ['o god you have prepared', 'o god who hast prepared'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century. It is based on the Epistle for the day.',
        quotes: [
          {
            text: 'The Collect is from the Sacramentary of Gelasius, and is based upon the Epistle.',
            work: 'daniel',
            leaf: 271,
          },
          {
            text: 'The second stage is that of the ‘Gelasian Sacramentary’ … it represents the Roman Liturgy as current in Gaul, and modified by Gallican influence at the beginning of the eighth century.',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 33, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 456,
        text: 'O God, who hast prepared invisible goods for them that love thee, infuse into our hearts the affection of thy love, that loving thee in all things, and above all, we may obtain thy promises, which surpass every desire.',
      },
    ],
    phrases: [
      {
        after: ['surpass our understanding', 'pass mans understanding'],
        references: [
          {
            verses: '1 Cor 2:9',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book p. 197' },
              { work: 'hatchett', place: 'p. 182' },
            ],
          },
          {
            verses:
              'cf. Ps 31:19; John 14:2; 2 Tim 4:8; James 1:12; Matt 25:34; James 2:5',
            credits: [SPCK],
          },
          {
            verses: 'cf. Is 64:4',
            credits: [{ work: 'shepherd', place: 'on Prayer Book p. 197' }],
          },
        ],
      },
      {
        after: ['love towards you', 'love towards thee'],
        references: [
          {
            verses: 'cf. Deut 30:6; 2 Thess 3:5; Jer 31:3; Hos 11:4',
            credits: [SPCK],
          },
          {
            verses: 'cf. Rom 5:5',
            credits: [SPCK, { work: 'bailey1', place: 'p. 194', leaf: 231 }],
          },
          {
            verses: 'cf. 1 John 4:19',
            credits: [{ work: 'hatchett', place: 'p. 182' }],
          },
        ],
      },
      {
        after: ['above all things'],
        references: [
          {
            verses:
              'cf. Ps 71:4; 73:25; Matt 10:37-38; 22:37; 1 John 2:15; 5:3; Ps 119:20; Rom 8:35; 2 Cor 5:14',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'reigneth with thee'],
        references: [
          {
            verses:
              'cf. Ps 17:15; 145:19; Eph 3:20-21; Heb 6:12; 2 Pet 1:3-4; 1 John 3:2; 2 Cor 1:20; 1 Pet 1:4-5',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-trinity-6'],
    further: [
      { work: 'goulburn2', leaf: 54 },
      { work: 'james', leaf: 266 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-sixth-sunday-of-easter',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/rogation-sunday-an-anglican-perspective/#the-bcp-2019-collect',
      },
    ],
  },
  {
    id: 'collect-the-twentieth-sunday-after-trinity',
    title: 'The Twentieth Sunday after Trinity',
    opens: ['almighty and merciful god in', 'almighty and most merciful god'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect is expanded from one in the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century.',
        quotes: [
          {
            text: 'The Collect is expanded from one in the Sacramentary of Gelasius.',
            work: 'daniel',
            leaf: 281,
          },
          {
            text: 'The second stage is that of the ‘Gelasian Sacramentary’ … it represents the Roman Liturgy as current in Gaul, and modified by Gallican influence at the beginning of the eighth century.',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 83, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 501,
        text: 'O almighty and merciful God, graciously defend us from all that is hurtful, that free in mind and body, we may with ready minds perform all that belongs to thy service.',
      },
    ],
    phrases: [
      {
        after: ['may hurt us'],
        references: [
          {
            verses:
              'cf. 1 Chron 4:10; Ps 16:1; 25:6; 31:19; 36:7; 91:10; 121:7; 145:11, 17; Is 54:17; Mic 7:18; 2 Thess 3:3; Ps 52:1; 57:10',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['mind and body', 'body and soul'],
        references: [
          {
            verses:
              'cf. Gen 22:1; 2 Chron 30:8; Ps 40:6-8; 110:3; Prov 23:26; Rom 6:13; 1 Cor 6:20; 9:27; Heb 11:8, 17; Ex 4:1, 10-14; 1 Sam 3:9-10',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['and for ever', 'world without end'],
        references: [
          {
            verses:
              'cf. 1 Chron 28:9; Ps 119:10, 32, 47; Jer 15:16; John 4:34; Acts 9:6; Rom 12:8; 2 Cor 9:7; Col 3:17, 23; 4:12',
            credits: [SPCK],
          },
        ],
      },
    ],
    further: [
      { work: 'goulburn2', leaf: 163 },
      { work: 'james', leaf: 323 },
    ],
  },
  {
    id: 'collect-the-twenty-first-sunday-after-trinity',
    title: 'The Twenty-first Sunday after Trinity',
    opens: [
      'o merciful lord grant to',
      'grant to your faithful people pardon',
      'grant to thy faithful people',
    ],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century.',
        quotes: [
          {
            text: 'The Collect is from the Sacramentary of Gelasius.',
            work: 'daniel',
            leaf: 282,
          },
          {
            text: 'The second stage is that of the ‘Gelasian Sacramentary’ … it represents the Roman Liturgy as current in Gaul, and modified by Gallican influence at the beginning of the eighth century.',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 87, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 503,
        text: 'Be appeased, O Lord, we beseech thee, and grant to thy faithful pardon and peace; that they may both be cleansed from all their offences, and serve thee with secure mind.',
      },
    ],
    phrases: [
      {
        after: ['pardon and peace'],
        references: [
          {
            verses:
              'cf. 2 Chron 30:18-19; Neh 9:17; Ps 85:8; 103:8; Is 43:25; 57:19; Jer 33:8; John 14:27; Rom 5:1; Phil 4:7; Col 1:1-2; 2 Thess 2:16-17; Ps 6:4; 116:4',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['all our sins'],
        references: [
          {
            verses: '1 John 1:7',
            credits: [SPCK, { work: 'bailey1', place: 'p. 219', leaf: 256 }],
          },
          {
            verses: 'cf. Zech 13:1; Heb 9:13-14; 1 Cor 6:11; Rev 7:14',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['and for ever', 'in faithful obedience', 'a quiet mind'],
        references: [
          {
            verses:
              'cf. Is 26:3; 32:17; 54:7-13; Matt 11:28; Luke 1:74-75; Acts 9:31; Heb 10:16-17, 19-22',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-trinity-21'],
    further: [
      { work: 'goulburn2', leaf: 170 },
      { work: 'james', leaf: 326 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2018/10/02/grant-thy-faithful-people-pardon-and-peace/',
      },
    ],
  },
  {
    id: 'collect-saint-andrews-day',
    title: 'Saint Andrew’s Day',
    opens: ['almighty god you gave such', 'almighty god who didst give such'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        quote:
          'The Collect for S. Andrew’s Day, composed in 1549, referred to the sufferings of his death: this was changed in 1552 for an entirely new Collect, making mention of his ready obedience to the calling of Christ.',
        work: 'procter',
        leaf: 578,
      },
    ],
    phrases: [
      {
        after: ['brother with him'],
        references: [
          {
            verses:
              'cf. Matt 4:18-20; Mark 1:16-18; John 1:35-40; 6:44; 17:6, 13',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['your holy word', 'thy holy word'],
        references: [
          {
            verses:
              'cf. Prov 9; Matt 16:24; 19:17; 22:1-14; Luke 14:33; John 14:1; Rom 1:5-6; 10:8, 18; 2 Cor 6:17; 7:1; 1 John 3:23',
            credits: [SPCK],
          },
        ],
      },
    ],
    further: [
      { work: 'goulburn2', leaf: 212 },
      { work: 'james', leaf: 350 },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/saint-andrew-the-apostle-an-anglican-perspective/#grace-to-follow-without-delay',
      },
    ],
  },
  {
    id: 'collect-saint-thomas-the-apostle',
    title: 'Saint Thomas the Apostle',
    opens: [
      'everliving god you strengthened your',
      'everliving god who didst strengthen',
    ],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        quote: 'The Collect for S. Thomas’ Day dates from 1549',
        work: 'procter',
        leaf: 578,
      },
    ],
    phrases: [
      {
        after: ['your sons resurrection', 'thy sons resurrection'],
        references: [
          {
            verses: 'cf. John 20:24-31',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 228-229' },
              { work: 'bailey1', place: 'p. 229', leaf: 266 },
            ],
          },
          {
            verses: 'cf. Rom 8:28; Phil 1:12; Heb 11:6; John 10:37-38; 11:42',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['our lord and our god'],
        references: [
          {
            verses: 'John 20:28',
            credits: [{ work: 'hatchett', place: 'p. 196' }],
          },
        ],
      },
      {
        after: ['in your sight', 'in thy sight'],
        references: [
          {
            verses:
              'cf. Matt 8:5-13, 25-26; 14:29-33; 15:22-28; Mark 9:24; 11:22; John 6:69; 1 Pet 1:7-8; 2:6; 1 John 4:15',
            credits: [SPCK],
          },
          {
            verses: 'cf. John 3:18',
            credits: [SPCK, { work: 'bailey1', place: 'p. 230', leaf: 267 }],
          },
        ],
      },
    ],
    units: ['US1928.collect-st-thomas'],
    further: [
      { work: 'goulburn2', leaf: 221 },
      { work: 'james', leaf: 357 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2018/12/21/faith-never-found-wanting/',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/saint-thomas-the-apostle-an-anglican-perspective/#the-bcp-collect-and-preface',
      },
    ],
  },
  {
    id: 'collect-the-conversion-of-saint-paul',
    title: 'The Conversion of Saint Paul',
    opens: ['o god by the preaching', 'o god who by the preaching'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect is expanded from one in the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century.',
        quotes: [
          {
            text: 'The Collect is expanded from one in the Sacramentary of Gregory.',
            work: 'daniel',
            leaf: 291,
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 113, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 550,
        text: 'O God, who didst teach the whole world by the preaching of blessed Paul the apostle; grant us, we beseech thee, that we who this day celebrate his conversion, may advance towards thee by his example.',
      },
    ],
    phrases: [
      {
        after: ['throughout the world'],
        references: [
          {
            verses:
              'cf. Ps 119:130; Acts 9:11, 15; 13:9-10; 26:20; Rom 1:14-15; 15:15-16, 19; 1 Tim 1:12; Eph 5:8',
            credits: [SPCK],
          },
          {
            verses: 'cf. 2 Cor 4:6',
            credits: [SPCK, { work: 'bailey1', place: 'p. 231', leaf: 268 }],
          },
          {
            verses: 'cf. Col 1:5-6',
            credits: [SPCK, { work: 'blunt1871', place: 'p. 131', leaf: 278 }],
          },
        ],
      },
      {
        after: ['conversion in remembrance'],
        references: [
          {
            verses:
              'cf. Ps 77:14; Acts 9:1-31; 26:9-19; 1 Tim 1:13, 16; Joel 1:2-3; 2 Pet 3:1',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['and for ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Acts 20:20-21, 27; Gal 1:21-24; Phil 1:25-27; Col 2:6; 1 Thess 1:9; 4:1-2; 5:18; Heb 12:14; 13:7-8; Ps 138:2',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-conversion-of-st-paul'],
    further: [
      { work: 'goulburn2', leaf: 228 },
      { work: 'james', leaf: 364 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2019/01/25/praying-in-light-of-st-pauls-conversion/',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/the-conversion-of-saint-paul-an-anglican-perspective/#the-bcp-2019-collect-and-preface',
      },
    ],
  },
  {
    id: 'collect-the-presentation-of-christ-in-the-temple',
    title: 'The Presentation of Christ in the Temple',
    opens: ['almighty and everliving god we humbly'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century.',
        quotes: [
          {
            text: 'The Collect is from the Sacramentary of Gregory.',
            work: 'daniel',
            leaf: 291,
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 119, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 566,
        text: 'O Almighty and everlasting God, we suppliantly beseech thy Majesty; that as thy only-begotten Son was this day presented in the temple in the substance of our flesh, so thou wouldst grant us to be presented to thee with purified souls.',
      },
    ],
    phrases: [
      {
        after: ['of our flesh'],
        references: [
          {
            verses:
              'cf. Ps 93:1; 102:24-27; Hag 2:7, 9; Mal 3:1; Gal 4:4; Heb 1:1-3; Jude 25; Rev 4:8-10',
            credits: [SPCK],
          },
          {
            verses: 'cf. Luke 2:22-30',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 233', leaf: 270 },
              { work: 'blunt1871', place: 'p. 131', leaf: 278 },
            ],
          },
        ],
      },
      {
        after: ['and for ever', 'world without end'],
        references: [
          {
            verses: 'Ps 51:10',
            credits: [SPCK, { work: 'bailey1', place: 'p. 234', leaf: 271 }],
          },
          {
            verses: 'cf. Ps 24:3-4',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 233', leaf: 270 },
              { work: 'blunt1871', place: 'p. 131', leaf: 278 },
            ],
          },
          {
            verses: 'cf. Prov 20:9',
            credits: [SPCK, { work: 'bailey1', place: 'p. 234', leaf: 271 }],
          },
          {
            verses: 'cf. Matt 5:8',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 234', leaf: 271 },
              { work: 'blunt1871', place: 'p. 131', leaf: 278 },
            ],
          },
          {
            verses: 'cf. Eph 5:25, 27',
            credits: [SPCK, { work: 'hatchett', place: 'p. 199' }],
          },
          {
            verses: 'cf. Col 1:21-22',
            credits: [SPCK, { work: 'hatchett', place: 'p. 199' }],
          },
          {
            verses: 'cf. Jude 24-25',
            credits: [SPCK, { work: 'hatchett', place: 'p. 199' }],
          },
          {
            verses: 'cf. John 3:1-8; 17:17; Heb 2:11-13; Rev 1:5-6; 3:5',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-purification'],
    further: [
      { work: 'goulburn2', leaf: 236 },
      { work: 'james', leaf: 371 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-presentation-of-our-lord-jesus-christ-in-the-temple-february-2',
      },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2019/02/02/the-presentation-purification-candlemas/',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/the-presentation-of-christ-in-the-temple-an-anglican-perspective/#the-bcp-2019-collect-and-preface',
      },
    ],
  },
  {
    id: 'collect-saint-matthias-day',
    title: 'Saint Matthias’ Day',
    opens: ['almighty god who in the', 'almighty god who into the'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        quote: 'the Collect of S. Matthias’ Day which was written in 1549',
        work: 'procter',
        leaf: 578,
      },
    ],
    phrases: [
      {
        after: ['among the twelve', 'the twelve apostles'],
        references: [
          {
            verses:
              'cf. Ps 109; Matt 17:22; 27:3-5; Luke 6:13-16; John 13:2; Acts 1:20-26',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['from false apostles'],
        references: [
          {
            verses:
              '2 Cor 11:13-15; cf. Jer 12:10; John 17:11-12, 20; Acts 20:29-30; 2 Pet 2:1-3; 1 John 4:1; 2 Tim 3:2-5; Jude 4-13',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['and for ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Jer 3:15; 23:3-4; John 10:1-16; 1 Cor 4:1-2; 2 Cor 4:1-2; Eph 4:11-12; Tit 1:5; 2:1, 7-8; Heb 3:1-2; 5:4-5',
            credits: [SPCK],
          },
        ],
      },
    ],
    further: [
      { work: 'goulburn2', leaf: 245 },
      { work: 'james', leaf: 377 },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/saint-matthias-the-apostle-an-anglican-perspective/#the-bcp-2019-collect-and-preface',
      },
    ],
  },
  {
    id: 'collect-the-annunciation-of-the-blessed-virgin-mary',
    title: 'The Annunciation of the Blessed Virgin Mary',
    opens: [
      'pour your grace into our',
      'we beseech thee o lord pour thy grace into our hearts that as we have known the incarnation of thy son jesus christ by',
      'we beseech thee o lord pour thy grace into our hearts that as we have known the incarnation of thy son jesus christ announced by the message',
    ],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'The earliest book in which the Latin of this collect is found is the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century.',
        quotes: [
          { text: 'Greg. 26', work: 'brightman2', leaf: 127 },
          {
            text: 'a reference to the earliest document where they occur: thus … Greg. = Sacramentarium Gregorianum',
            work: 'brightman1',
            leaf: 16,
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 127, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 67,
        text: 'Pour forth, we beseech thee, O Lord, thy grace into our hearts; that we, to whom the incarnation of Christ thy Son was made known by the message of an angel, may, by his passion and cross, be brought to the glory of his resurrection.',
      },
    ],
    phrases: [
      {
        after: ['hearts o lord', 'into our hearts'],
        references: [
          {
            verses:
              'cf. Ps 79:9; Zech 12:10; Rom 8:26; 1 Cor 1:4; 2 Cor 6:1; Eph 3:19',
            credits: [SPCK],
          },
          {
            verses: 'cf. Heb 13:9',
            credits: [SPCK, { work: 'blunt1871', place: 'p. 133', leaf: 280 }],
          },
        ],
      },
      {
        after: ['the virgin mary', 'of an angel'],
        references: [
          {
            verses:
              'cf. Matt 1:18, 20-21; Rom 1:3-4; Gal 4:4; 1 John 5:20; Luke 1:28-33',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['and for ever', 'world without end', 'christ our lord'],
        references: [
          {
            verses:
              'cf. John 17:24; Rom 4:24-25; 6:5; 11:36; 1 Cor 15:20; 2 Cor 4:14; Phil 2:8-9; 3:8-11, 20-21; Heb 2:9-10; 1 Pet 1:13',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-annunciation'],
    further: [
      { work: 'goulburn2', leaf: 253 },
      { work: 'james', leaf: 384 },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/the-annunciation-of-our-lord-jesus-christ-an-anglican-perspective/#the-bcp-2019-collect-and-preface',
      },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/illumine-the-world-a-commentary-on-the-midday-collects/#h-collect-4-the-incarnation-of-christ',
      },
    ],
  },
  {
    id: 'collect-saint-marks-day',
    title: 'Saint Mark’s Day',
    opens: ['almighty god by the hand', 'almighty god who by the hand'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect is derived from the Latin.',
        quotes: [
          {
            text: 'that of the Conversion of S. Paul is derived from the Latin: and then follow a series with a similar origin comprising those for the Purification, Annunciation, and S. Mark’s Day',
            work: 'procter',
            leaf: 578,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['for his witness', 'for this witness'],
        references: [
          {
            verses: 'cf. Eph 4:11-12; 2 Tim 4:11; 1 Pet 1:12; Heb 13:9',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          { verses: 'Eph 4:14-15', credits: [SPCK] },
          {
            verses: '2 Pet 1:12',
            credits: [SPCK, { work: 'bailey1', place: 'p. 239', leaf: 276 }],
          },
          {
            verses:
              'cf. Acts 16:4-5; Rom 16:25-27; Col 2:6-7; 2 Tim 4:3-4; Tit 1:14; 1 Pet 5:10; 1 John 4:1; 2 John 1-2; 3 John 3-4',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-st-mark'],
    further: [
      { work: 'goulburn2', leaf: 260 },
      { work: 'james', leaf: 389 },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/saint-mark-the-evangelist-an-anglican-perspective/#the-bcp-2019-collect-and-proper-preface',
      },
    ],
  },
  {
    id: 'collect-saint-philip-and-saint-jamess-day',
    title: 'Saint Philip and Saint James’s Day',
    opens: ['almighty god whom truly to', 'o almighty god whom truly'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This is one of a series of collects for saints’ days that were written at the Reformation.',
        quotes: [
          {
            text: 'a series of Reformation Collects for the festivals of SS. Philip and James …, of S. Barnabas …, of S. John Baptist …, of S. Peter and of S. James',
            work: 'procter',
            leaf: 578,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['is everlasting life'],
        references: [
          {
            verses:
              'cf. Job 22:21; 1 Chron 28:9; Ps 9:10; Jer 31:33-34; John 8:19, 54-55',
            credits: [SPCK],
          },
          {
            verses: 'cf. John 17:3',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 240', leaf: 277 },
              { work: 'blunt1871', place: 'p. 135', leaf: 282 },
            ],
          },
        ],
      },
      {
        after: ['and the life'],
        references: [
          {
            verses:
              'John 14:6-9; cf. John 11:21; Eph 2:18; 2 Tim 1:12; Tit 1:16; Heb 10:19-22; 1 John 2:3-5; 5:20; John 8:45-46; 18:37-38; Phil 3:8-10',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses: 'Matt 7:14',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 241', leaf: 278 },
              { work: 'blunt1871', place: 'p. 135', leaf: 282 },
            ],
          },
          {
            verses:
              'cf. Ps 17:5; 119:37; John 13:17; Acts 2:42; Rom 6:23; 1 Cor 15:58; Col 2:6-7; Heb 3:14; 6:11-12; 10:23, 38-39; 2 Pet 1:11; 1 John 2:6; Gen 5:24; Ps 71:16',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-st-philip-and-st-james'],
    further: [
      { work: 'goulburn2', leaf: 267 },
      { work: 'james', leaf: 396 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-fifth-sunday-of-easter',
      },
    ],
  },
  {
    id: 'collect-saint-john-baptists-day',
    title: 'Saint John Baptist’s Day',
    opens: ['almighty god by whose providence'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This is one of a series of collects for saints’ days that were written at the Reformation.',
        quotes: [
          {
            text: 'a series of Reformation Collects for the festivals of SS. Philip and James …, of S. Barnabas …, of S. John Baptist …, of S. Peter and of S. James',
            work: 'procter',
            leaf: 578,
          },
        ],
      },
    ],
    quotes: [
      {
        work: 'procter',
        leaf: 578,
        text: 'It is the only nativity, besides those of Jesus Christ Himself and His Blessed Mother, that is kept by the Church. The reason for this difference appears to be, that the birth of the Baptist was foretold by an angel, and brought to pass after an uncommon manner.',
      },
    ],
    phrases: [
      {
        after: ['was wonderfully born'],
        references: [
          {
            verses:
              'cf. Ps 113:9; Mal 4:5; Matt 11:11, 14; Luke 1:5-13, 35-37, 57-63; 18:27',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['by preaching repentance', 'preaching of repentance'],
        references: [
          {
            verses:
              'Matt 3:1-3, 8; Luke 3:2-3; cf. Luke 1:76-77; John 1:6, 23; Acts 13:23-25; 19:4',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['and holy life'],
        references: [
          {
            verses:
              'cf. Ps 119:35; Mark 1:4; 6:20; John 1:7, 29; 5:35; Heb 6:11-12; Matt 3:4',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['may truly repent'],
        references: [
          {
            verses:
              'cf. Matt 21:28-32; Luke 3:7-14; Acts 17:30; 2 Cor 7:10; Is 1:16-17; 1 Thess 1:9',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['boldly rebuke vice'],
        references: [
          {
            verses:
              'cf. Lev 19:17; Matt 3:7; 14:3-4; Eph 5:11; 1 Tim 5:20; Prov 28:1; Tit 2:15',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Matt 11:2-3; 14:6, 8, 10; Luke 6:22-23; John 5:33; 2 Tim 1:8; Heb 10:36; James 1:3-4; 1 Pet 3:17; 4:19; 2 Chron 24:20-21; Phil 1:29; 2 Tim 2:12',
            credits: [SPCK],
          },
          {
            verses: 'cf. 1 Pet 2:20',
            credits: [SPCK, { work: 'bailey1', place: 'p. 247', leaf: 284 }],
          },
        ],
      },
    ],
    units: ['US1928.collect-st-john-baptist'],
    further: [
      { work: 'goulburn2', leaf: 284 },
      { work: 'james', leaf: 406 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/06/24/the-collect-for-st-johns-nativity/',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/the-nativity-of-saint-john-the-baptist-an-anglican-perspective/#the-bcp-2019-collect',
      },
    ],
  },
  {
    id: 'collect-saint-peters-day',
    title: 'Saint Peter’s Day',
    opens: ['almighty god who by your', 'almighty god who by thy son'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This is one of a series of collects for saints’ days that were written at the Reformation.',
        quotes: [
          {
            text: 'a series of Reformation Collects for the festivals of SS. Philip and James …, of S. Barnabas …, of S. John Baptist …, of S. Peter and of S. James',
            work: 'procter',
            leaf: 578,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['your holy apostles', 'many excellent gifts'],
        references: [
          {
            verses:
              'cf. Gen 43:14; Matt 4:18-20; Mark 3:14-16; Luke 6:13-14; John 1:16; 3:27; Acts 2:14, 40-41; 3:6; 4:7-10, 13; 5:12, 15; Rom 8:32; 2 Cor 4:6-7; Gal 2:8; James 1:17; 2 Pet 1:1, 3',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['feed your flock', 'feed thy flock'],
        references: [
          {
            verses: 'cf. John 21:15-17',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 244-245' },
            ],
          },
          { verses: 'cf. Matt 16:18-19', credits: [SPCK] },
        ],
      },
      {
        after: ['preach thy word', 'preach your word'],
        references: [
          {
            verses:
              'cf. Acts 4:29; 20:28; Col 1:27-28; 2 Tim 2:7, 15; 4:2; 1 Cor 1:17, 23; Eph 3:8',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['obediently follow the same', 'obediently follow them'],
        references: [
          {
            verses:
              'cf. 1 Thess 1:5-10; 2:13-14; Heb 2:1-3; 13:7, 17; Ezek 33:31; Mark 4:24',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['world without end'],
        references: [
          { verses: '1 Pet 5:2-4, 10', credits: [SPCK] },
          {
            verses: 'James 1:12',
            credits: [SPCK, { work: 'bailey1', place: 'p. 250', leaf: 287 }],
          },
          {
            verses:
              'cf. Dan 12:3; 1 Thess 2:12; 2 Tim 4:7-8; Rev 2:10; Col 3:24',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-st-peter'],
    further: [
      { work: 'goulburn2', leaf: 306 },
      { work: 'james', leaf: 415 },
    ],
  },
  {
    id: 'collect-saint-bartholomew-the-apostle',
    title: 'Saint Bartholomew the Apostle',
    opens: [
      'almighty and everlasting god you gave',
      'almighty and everlasting god who didst give',
    ],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'The earliest book in which the Latin of this collect is found is the Leonine Sacramentary, the earliest Roman book of the priest’s prayers, known from one damaged copy of the seventh century.',
        quotes: [
          { text: 'Leon. 474', work: 'brightman2', leaf: 167 },
          {
            text: 'a reference to the earliest document where they occur: thus … Leon. = Sacramentarium Leonianum',
            work: 'brightman1',
            leaf: 16,
          },
          {
            text: 'The Roman Sacramentary is extant in three principal stages: the earliest is that of the ‘Leonine Sacramentary,’ contained in a unique and mutilated MS. of the seventh century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 167, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 705,
        text: 'Almighty, everlasting God, who hast granted us a venerable and holy joy on this day in the festival of thy blessed apostle Bartholomew; grant to thy Church, we beseech thee, both to love what he believed, and to preach what he taught.',
      },
    ],
    phrases: [
      {
        after: ['preach your word', 'preach thy word'],
        references: [
          {
            verses: 'cf. Prov 16:1; Matt 10:2-7, 19-20; Mark 6:12; 1 Cor 9:16',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Job 23:12; Ps 119:20, 47, 97; Eph 3:8-10, 20-21; 5:25-26; 2 Thess 2:10; James 1:21; 1 Thess 1:5',
            credits: [SPCK],
          },
          {
            verses: 'cf. 1 Cor 15:10-11; 1 Thess 2:13',
            credits: [SPCK, { work: 'bailey1', place: 'p. 252', leaf: 289 }],
          },
        ],
      },
    ],
    units: ['US1928.collect-st-bartholomew'],
    further: [
      { work: 'goulburn2', leaf: 331 },
      { work: 'james', leaf: 426 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2019/08/24/generic-or-specific-saints-day-collects/',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/saint-bartholomew-the-apostle-an-anglican-perspective/#the-bcp-2019-collect',
      },
    ],
  },
  {
    id: 'collect-saint-matthew-the-apostle',
    title: 'Saint Matthew the Apostle',
    opens: ['lord jesus you called matthew', 'lord jesus who didst call'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'The Prayer Book gave this day a new collect.',
        quotes: [
          {
            text: 'the days of S. Matthew, S. Luke and SS. Simon and Jude have a new Collect as well as a new Epistle',
            work: 'procter',
            leaf: 579,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['apostle and evangelist'],
        references: [
          {
            verses:
              'Matt 9:9; Mark 2:14; Luke 5:27-29; cf. Matt 10:2-7; 2 Tim 4:5',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['love of riches'],
        references: [
          {
            verses:
              'cf. Ps 62:10; Luke 18:22-24; 19:1-19; 1 Tim 6:8-11; Heb 13:5; Matt 6:19-22; Phil 3:8',
            credits: [SPCK],
          },
          {
            verses: 'cf. Luke 12:15',
            credits: [SPCK, { work: 'bailey1', place: 'p. 253', leaf: 290 }],
          },
        ],
      },
      {
        after: ['and for ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Ps 119:36; Matt 8:19-20; 16:24, 26; Luke 14:33; 18:28-30; John 10:27; 12:26; 2 Cor 8:9; 1 John 2:6; Phil 2:5',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-st-matthew'],
    further: [
      { work: 'goulburn2', leaf: 339 },
      { work: 'james', leaf: 432 },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/saint-matthew-apostle-and-evangelist-an-anglican-perspective/#the-bcp-2019-collect',
      },
    ],
  },
  {
    id: 'collect-saint-michael-and-all-angels',
    title: 'Saint Michael and all Angels',
    opens: ['everlasting god you have ordained', 'o everlasting god who hast'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect comes from the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century.',
        quotes: [
          {
            text: 'The Collect is from the Sacramentary of Gregory.',
            work: 'daniel',
            leaf: 303,
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'brightman2', leaf: 173, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 607,
        text: 'O God, who with wonderful order dost direct the ministry of angels and men, mercifully grant that our life on earth may be protected by those who ever minister before thee in heaven.',
      },
    ],
    phrases: [
      {
        after: ['angels and mortals', 'a wonderful order'],
        references: [
          {
            verses:
              'cf. Neh 9:6; Ps 8:3-6; 68:17, 24-29; 89:5; 90:2; 103:20-21; 104:4; 111:4; 119:91; 145:10; 148:2, 11-13; Is 25:1; 1 Cor 12:28; Col 1:16; Jude 9; Rev 7:11; 12:7; Dan 2:21; Rom 11:33; Eph 4:11-14',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ever and ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Gen 19:1, 15; 28:12; 32:1-2; Ps 34:7; 91:11-12; Is 6:1-3; Dan 6:22; Matt 6:10; 18:10; Mark 8:38; Luke 1:19; 2:9, 13-14; Acts 12:7; 27:23-24; Heb 1:14; Rev 4:8; 5:11-12',
            credits: [SPCK],
          },
        ],
      },
    ],
    further: [
      { work: 'goulburn2', leaf: 349 },
      { work: 'james', leaf: 438 },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/holy-michael-and-all-angels-an-anglican-perspective/#the-bcp-2019-collect',
      },
    ],
  },
  {
    id: 'collect-saint-luke-the-evangelist',
    title: 'Saint Luke the Evangelist',
    opens: [
      'almighty god you called your servant',
      'almighty god who didst call',
    ],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'The Prayer Book gave this day a new collect.',
        quotes: [
          {
            text: 'the days of S. Matthew, S. Luke and SS. Simon and Jude have a new Collect as well as a new Epistle',
            work: 'procter',
            leaf: 579,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['of the soul'],
        references: [
          {
            verses:
              '2 Cor 8:18; Col 4:14; cf. Matt 9:11-12; Luke 1:1-3; 10:1; Acts 1:1-2; Rom 10:15; 2 Tim 4:11; Philem 23-24; Heb 5:4',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['and for ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Ps 103:2-3; Is 53:5; Jer 8:22; 17:14; Mic 2:7; Mal 4:2; Matt 8:17; 9:5-6; Acts 4:9-12; 1 Tim 4:6; 6:3-4; Heb 13:9; Rev 22:1-2; Ezek 47:12; John 12:40',
            credits: [SPCK],
          },
        ],
      },
    ],
    further: [
      { work: 'goulburn2', leaf: 360 },
      { work: 'james', leaf: 446 },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/saint-luke-evangelist-and-companion-of-paul-an-anglican-perspective/#wholesome-medicine-for-diseased-souls',
      },
    ],
  },
  {
    id: 'collect-saint-simon-and-saint-jude-apostles',
    title: 'Saint Simon and Saint Jude, Apostles',
    opens: ['almighty god you have built', 'o almighty god who hast built'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'The Prayer Book gave this day a new collect.',
        quotes: [
          {
            text: 'the days of S. Matthew, S. Luke and SS. Simon and Jude have a new Collect as well as a new Epistle',
            work: 'procter',
            leaf: 579,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['the chief cornerstone'],
        references: [
          {
            verses: 'Eph 2:20-22',
            credits: [SPCK, { work: 'hatchett', place: 'p. 188' }],
          },
          { verses: 'Ps 118:22-23; Eph 2:19; 1 Pet 2:6', credits: [SPCK] },
          {
            verses: 'Is 28:16',
            credits: [SPCK, { work: 'bailey1', place: 'p. 260', leaf: 297 }],
          },
          {
            verses: 'Matt 21:42',
            credits: [SPCK, { work: 'blunt1871', place: 'p. 142', leaf: 289 }],
          },
          {
            verses: 'cf. Matt 10:5, 7; 13:55; 16:18; Luke 6:13-16; Zech 4:6-7',
            credits: [SPCK],
          },
          {
            verses: 'cf. Rev 21:14',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 260', leaf: 297 },
              { work: 'blunt1871', place: 'p. 142', leaf: 289 },
            ],
          },
        ],
      },
      {
        after: ['by their doctrine', 'bond of peace'],
        references: [
          {
            verses: 'Eph 4:3',
            credits: [SPCK, { work: 'hatchett', place: 'p. 188' }],
          },
          { verses: 'Eph 4:4-6, 13', credits: [SPCK] },
          {
            verses: '1 Cor 1:10',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 260', leaf: 297 },
              { work: 'blunt1871', place: 'p. 142', leaf: 289 },
            ],
          },
          {
            verses:
              'cf. John 15:17; 17:20-21; Rom 14:19; Gal 1:8; Phil 1:27; 3:15-16; 2 John 10; Ps 122:3-5',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['world without end'],
        references: [
          {
            verses: '1 Pet 2:5',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 261', leaf: 298 },
              { work: 'blunt1871', place: 'p. 142', leaf: 289 },
            ],
          },
          {
            verses: 'Eph 2:21',
            credits: [SPCK, { work: 'bailey1', place: 'p. 261', leaf: 298 }],
          },
          {
            verses: 'cf. Acts 20:32; 2 Cor 6:16; Eph 1:6; Ps 93:5',
            credits: [SPCK],
          },
          {
            verses: 'cf. 1 Cor 3:16-17',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 261', leaf: 298 },
              { work: 'blunt1871', place: 'p. 142', leaf: 289 },
            ],
          },
        ],
      },
    ],
    units: ['US1928.collect-st-simon-and-st-jude'],
    further: [
      { work: 'goulburn2', leaf: 368 },
      { work: 'james', leaf: 452 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-proper-8-the-sunday-closest-to-june-29',
      },
    ],
  },
  {
    id: 'collect-all-saints-day',
    title: 'All Saints’ Day',
    opens: [
      'almighty god you have knit',
      'o almighty god who hast knit',
      'almighty god you knit together',
      'almighty god who hast knit',
    ],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'The Prayer Book gave this day a new collect.',
        quotes: [
          {
            text: 'All Saints’ Day has a new Collect.',
            work: 'procter',
            leaf: 579,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['and godly living'],
        references: [
          {
            verses:
              'cf. Acts 2:42; 1 Cor 11:1; Phil 2:1-2; 3:20; 4:8-9; 2 Thess 3:7; Heb 6:12; 12:1-2; 1 Pet 5:5; 1 John 1:6-7',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['in glory everlasting'],
        references: [
          {
            verses: '1 Cor 2:9',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 256-257' },
            ],
          },
          {
            verses:
              'cf. Ps 16:11; Is 35:10; Matt 25:34; 1 Cor 16:22; 2 Cor 13:14; Eph 6:24; Heb 12:22-24; James 1:12; 2:5; 1 Pet 1:13; Jude 21',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['of your son', 'christ our lord'],
        references: [
          { verses: 'Col 2:2, 19', credits: [SPCK] },
          {
            verses:
              'cf. John 17:20-21; Rom 12:4-5; 1 Cor 1:9; 10:16-17; Eph 2:19; 3:9, 15; 5:30, 32; 1 Pet 1:2; 1 John 1:3',
            credits: [SPCK],
          },
          {
            verses: 'cf. 1 Cor 12:12-13; Col 1:18',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 256-257' },
              { work: 'bailey1', place: 'p. 262', leaf: 299 },
            ],
          },
        ],
      },
    ],
    units: ['US1928.collect-all-saints'],
    further: [
      { work: 'goulburn2', leaf: 383 },
      { work: 'james', leaf: 458 },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-all-saints-day-november-1',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/all-saints-day-an-anglican-perspective/#the-collect-and-the-communion-of-saints',
      },
    ],
  },
  {
    id: 'collect-saint-stephens-day',
    title: 'Saint Stephen’s Day',
    opens: ['o glorious lord your servant', 'o glorious lord whose servant'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This collect is based on the Latin one, and was made longer in 1661.',
        quotes: [
          {
            text: 'The Collects in each case went through some amplification in the revision of 1661, but they are still based upon the Latin Collects',
            work: 'procter',
            leaf: 555,
          },
        ],
      },
    ],
    quotes: [
      {
        work: 'procter',
        leaf: 555,
        text: 'S. Stephen was the first martyr; S. John was the disciple whom Jesus loved; and the slaughter of the children at Bethlehem was the first result of the Saviour’s birth.',
      },
    ],
    phrases: [
      {
        after: ['sufferings here upon earth'],
        references: [
          {
            verses:
              'cf. Matt 24:9; John 15:20; Acts 5:41; Rev 6:9; Mark 10:29-30; John 16:33; 1 Pet 3:14',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['forgive our enemies'],
        references: [
          { verses: 'Acts 9:17', credits: [SPCK] },
          {
            verses:
              'cf. Prov 25:21; Matt 28:18; Luke 23:34; Acts 7:57-60; Heb 7:25; 1 Pet 3:21-22',
            credits: [SPCK],
          },
          {
            verses: 'cf. Matt 5:44; Rom 12:14; Heb 2:18',
            credits: [SPCK, { work: 'bailey1', place: 'p. 130', leaf: 167 }],
          },
        ],
      },
      {
        after: [
          'looking steadfastly to jesus christ',
          'looking steadfastly unto jesus christ',
        ],
        references: [
          { verses: '1 Pet 4:13-14, 19', credits: [SPCK] },
          {
            verses: 'Acts 7:55-56',
            credits: [SPCK, { work: 'bailey1', place: 'p. 129', leaf: 166 }],
          },
          {
            verses: 'Rom 8:18',
            credits: [SPCK, { work: 'bailey1', place: 'p. 130', leaf: 167 }],
          },
          {
            verses: 'cf. Ps 5:3; Is 45:22; 2 Cor 4:17-18; 5:7; Heb 11:1',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.collect-st-stephen'],
    further: [
      { work: 'goulburn1', leaf: 172 },
      { work: 'james', leaf: 32 },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/saint-stephen-deacon-and-martyr-an-anglican-perspective/#the-bcp-2019-collect',
      },
    ],
  },
  {
    id: 'collect-ember-days',
    title: 'In the Ember Weeks',
    opens: ['almighty god the giver of'],
    books: [{ name: '1662', work: 'bcp1662', leaf: 48 }],
    origin: [
      {
        ai: 'This prayer was added at the last revision of the English Prayer Book, to be said every day in the ember weeks. Only the English services have it.',
        quotes: [
          {
            text: 'The Prayers to be said every day in the Ember weeks were added at the last revision. They are peculiar to the English ritual',
            work: 'procter',
            leaf: 453,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['giver of all good gifts'],
        references: [
          {
            verses: 'Matt 7:11',
            credits: [SPCK, { work: 'bailey1', place: 'p. 92', leaf: 129 }],
          },
          { verses: 'James 1:17', credits: [SPCK] },
          {
            verses:
              'cf. 1 Cor 12:8-10; Eph 4:8-12; 1 Chron 29:14; Eph 2:8; Heb 2:4',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['orders in your church', 'orders in thy church'],
        references: [
          {
            verses:
              'cf. Ex 28:1, 41; Num 16; Luke 6:12-13; 10:1; Phil 1:1; 2 Tim 2:2; Tit 1:5; Heb 5:4-5',
            credits: [SPCK],
          },
        ],
      },
      {
        after: [
          'ministry for your people',
          'ministry for thy people',
          'ministry in the same',
          'administration in the same',
        ],
        references: [
          {
            verses:
              'cf. Deut 33:25; Matt 25:14-15; Luke 24:49; Acts 1:8; Eph 4:7; 1 Tim 1:18; 4:14; Ps 84:11',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['holiness of life', 'innocency of life'],
        references: [
          {
            verses:
              'cf. Deut 33:8; Mal 2:7; Luke 24:45; John 14:16-17, 26; 16:13; 17:17; 1 Tim 3:2, 8-10; 6:11-14; 2 Tim 3:16-17; Tit 2:7; James 1:5',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['faithfully serve before you', 'faithfully serve before thee'],
        references: [
          {
            verses:
              'cf. Acts 20:24; 1 Cor 4:1-2; Col 4:17; Luke 12:42-43; 2 Tim 2:15',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['great name'],
        references: [
          {
            verses:
              'cf. Ps 145:10-12; John 15:8; 1 Cor 1:27-29; 2:3-5; 2 Cor 4:7; 9:11; 1 Pet 4:11; Gal 1:5; Eph 3:21',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['holy church'],
        references: [
          {
            verses:
              'cf. 1 Cor 14:12, 19, 26; Eph 4:12-16; 5:25-27; Rom 16:27; Eph 1:22-23; 3:21',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.pt-ordination-candidates-alt'],
    further: [
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/ember-days-an-anglican-perspective/#the-first-ember-collect',
      },
    ],
  },
];

export const LATER_COLLECT_NOTES = [
  {
    id: 'collect-at-the-palm-procession',
    title: 'At the Palm Procession',
    opens: [
      'assist us mercifully with your help',
      'assist us mercifully with thy help … upon the contemplation',
    ],
    books: [{ name: '1928', work: 'bcp1928propers' }],
    origin: [
      {
        ai: 'An earlier form of this collect was said in the Sarum Missal on the Monday in Holy Week. The American Prayer Book of 1928 has it on the Wednesday before Easter.',
        quotes: [
          { text: 'Monday in Holy Week', work: 'sarum', leaf: 256 },
          {
            text: 'Help us, O God of our salvation, and grant that we may come with joy to the commemoration of those benefits by which thou hast deigned to restore us.',
            work: 'sarum',
            leaf: 257,
          },
          {
            text: 'Wednesday before Easter. The Collect. ASSIST us mercifully with thy help, O Lord God of our salvation; that we may enter with joy upon the meditation of those mighty acts',
            work: 'bcp1928propers',
          },
        ],
      },
    ],
    original: { work: 'gregorian', label: 'Latin text', leaf: 104 },
    texts: [
      {
        label: 'The Latin in English',
        work: 'sarum',
        leaf: 257,
        text: 'Help us, O God of our salvation, and grant that we may come with joy to the commemoration of those benefits by which thou hast deigned to restore us.',
      },
    ],
    phrases: [
      {
        after: ['us life and immortality'],
        references: [
          {
            verses: '2 Tim 1:10',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1928.collect-wednesday-before-easter',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1928.collect-wednesday-before-easter'],
    further: [
      {
        work: 'draughting',
        url: 'https://draughtingtheology.wordpress.com/2014/04/09/contemplation/',
      },
    ],
  },
  {
    id: 'collect-christmas-eve',
    title: 'Christmas Eve',
    opens: ['o god you have caused', 'o god who hast caused'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This collect was said in the Sarum Missal at the Mass at cock-crow on Christmas Day.',
        quotes: [
          {
            text: 'CHRISTMAS DAY. At the Mass at Cock-crow.',
            work: 'sarum',
            leaf: 121,
          },
          {
            text: 'O God, who hast caused this most holy night to shine with the illumination of the true light',
            work: 'sarum',
            leaf: 122,
          },
        ],
      },
    ],
    original: { work: 'gregorian', label: 'Latin text', leaf: 66 },
    texts: [
      {
        label: 'The Latin in English',
        work: 'sarum',
        leaf: 122,
        text: 'O God, who hast caused this most holy night to shine with the illumination of the true light; grant, we beseech thee, that as we have known the mysteries of this light on earth, we may also attain to the full enjoyment of it in heaven.',
      },
    ],
    further: [
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-christmas-collects/#h-christmas-eve',
      },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-nativity-of-our-lord-christmas-day-2-of-3',
      },
    ],
  },
  {
    id: 'collect-the-first-sunday-of-christmas',
    title: 'The First Sunday of Christmas',
    opens: ['almighty god you have poured', 'almighty god who hast poured'],
    books: [
      { name: '1928', work: 'bcp1928propers' },
      { name: '1979', work: 'bcp1979collects' },
    ],
    origin: [
      {
        ai: 'This collect was said in the Sarum Missal at the Mass at daybreak on Christmas Day.',
        quotes: [
          {
            text: 'Mass at Daybreak. … Grant, we beseech thee, Almighty God, unto us on whom is largely shed the new light of thy incarnate Word, that as by faith it enlightens the mind, so also it may shine forth in action.',
            work: 'sarum',
            leaf: 126,
          },
        ],
      },
    ],
    original: { work: 'gregorian', label: 'Latin text', leaf: 67 },
    texts: [
      {
        label: 'The Latin in English',
        work: 'sarum',
        leaf: 126,
        text: 'Grant, we beseech thee, Almighty God, unto us on whom is largely shed the new light of thy incarnate Word, that as by faith it enlightens the mind, so also it may shine forth in action.',
      },
    ],
    further: [
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-christmas-collects/#h-the-first-sunday-of-christmas',
      },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-first-sunday-after-christmas-day-2',
      },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2018/12/29/christmas-day-versus-sunday/',
      },
    ],
  },
  {
    id: 'collect-the-second-sunday-of-christmas',
    title: 'The Second Sunday of Christmas',
    opens: ['o god who wonderfully created', 'o god who didst wonderfully'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This collect dates to the Leonine Sacramentary, the earliest Roman book of the priest’s prayers, known from one damaged copy of the seventh century. There it is the collect of the first Mass of Christmas. The priest at Mass also says a form of it when he puts wine and water into the chalice.',
        quotes: [
          {
            text: 'It dates to the Leonine sacramentary (no. 1239), the earliest of the sacramentaries, as the collect of the first Christmas Mass.',
            work: 'hatchett',
          },
          {
            text: 'Putting wine and water into the chalice, he says, O God who didst wonderfully constitute the dignity of human nature, and still more wonderfully reform it',
            work: 'husenbeth',
            leaf: 37,
          },
          {
            text: 'The Roman Sacramentary is extant in three principal stages: the earliest is that of the ‘Leonine Sacramentary,’ contained in a unique and mutilated MS. of the seventh century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'leonine', leaf: 182, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'husenbeth',
        leaf: 37,
        text: 'O God who didst wonderfully constitute the dignity of human nature, and still more wonderfully reform it: grant that by the mystery of this water and wine we may be partakers of his divinity, who vouchsafed to become a partaker of our human nature, Jesus Christ, thy Son our Lord',
      },
    ],
    further: [
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-christmas-collects/#h-the-second-sunday-of-christmas',
      },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-second-sunday-after-christmas-day',
      },
    ],
  },
  {
    id: 'collect-the-second-sunday-of-epiphany',
    title: 'The Second Sunday of Epiphany',
    opens: ['almighty god whose son our savior jesus christ is'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This collect is based on one in the Book of Common Worship of the Church of South India (1963). It was new to the Prayer Book in the American book of 1979.',
        quotes: [
          {
            text: 'New to this edition of the Prayer Book, this collect is based upon the collect for the twentieth Sunday after Pentecost in the Book of Common Worship of the Church of South India [1963]',
            work: 'hatchett',
          },
        ],
      },
    ],
    further: [
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-second-sunday-after-the-epiphany',
      },
    ],
  },
  {
    id: 'collect-the-third-sunday-of-epiphany',
    title: 'The Third Sunday of Epiphany',
    opens: ['give us grace o lord'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        quote:
          'The Rev. Dr. Massey H. Shepherd, Jr. drafted this collect which recalls phrases from the collect for the feast day of Saint Andrew',
        work: 'hatchett',
      },
    ],
    further: [
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-third-sunday-after-the-epiphany',
      },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2019/01/29/the-double-duty-collect/',
      },
    ],
  },
  {
    id: 'collect-the-second-to-last-sunday-of-epiphany-world-mission-sunday',
    title: 'The Second to Last Sunday of Epiphany: World Mission Sunday',
    opens: [
      'almighty god through the outpouring',
      'almighty god who through the',
    ],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This collect was new in the American Prayer Book of 1979, as a collect for Pentecost, and alludes to Acts 2. It is based on one from the Mass for Pentecost in the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century.',
        quotes: [
          {
            text: 'The first collect of Pentecost, which alludes to the Pentecost event recorded in Acts 2, is new to this revision. It stresses the universality and missionary implications of the Gospel. Basic to the collect is the second of the collects of the Mass for Pentecost in the Gelasian sacramentary (no. 638)',
            work: 'hatchett',
          },
          {
            text: 'The second stage is that of the ‘Gelasian Sacramentary’ … it represents the Roman Liturgy as current in Gaul, and modified by Gallican influence at the beginning of the eighth century.',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    texts: [
      {
        label: 'The Latin in English',
        work: 'bright',
        leaf: 84,
        text: 'O God, Who by the mystery of this day’s festival dost sanctify Thy universal Church in every race and nation, shed abroad throughout the whole world the gift of the Holy Spirit; that the work wrought by Divine goodness at the first preaching of the Gospel may now also be extended among believing hearts.',
      },
    ],
    phrases: [
      {
        after: ['the holy spirit', 'the holy ghost'],
        references: [{ verses: 'cf. Acts 2', credits: [{ work: 'hatchett' }] }],
      },
    ],
    further: [
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/world-mission-sunday-an-anglican-perspective/#the-bcp-2019-collect-and-preface',
      },
    ],
  },
  {
    id: 'collect-the-last-sunday-of-epiphany-transfiguration',
    title: 'The Last Sunday of Epiphany: Transfiguration',
    opens: ['o god who before the'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        quote:
          'The English revision of 1928 first included this modern collect for the feast of the Transfiguration',
        work: 'hatchett',
      },
    ],
    further: [
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-last-sunday-after-the-epiphany',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/transfiguration-sunday-an-anglican-perspective/#the-bcp-2019-collect',
      },
    ],
  },
  {
    id: 'collect-the-first-sunday-in-lent',
    title: 'The First Sunday in Lent',
    opens: ['almighty god whose blessed son was'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This is a revised version of a collect that William Bright wrote for his “Ancient Collects” (1862).',
        quotes: [
          {
            text: 'The new collect provided in the present edition is a revised version of one of the original collects in William Bright’s Ancient Collects [1862]',
            work: 'hatchett',
          },
        ],
      },
    ],
    texts: [
      {
        label: 'Bright’s text',
        work: 'bright',
        leaf: 259,
        text: 'For the Tempted. Merciful and faithful High Priest, Who didst deign for us to be tempted of Satan; make speed to aid Thy servants who are assaulted by manifold temptations; and as Thou knowest their several infirmities, let each one find Thee mighty to save, Who livest, &c.',
      },
    ],
    further: [
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-lent-collects/#h-the-first-sunday-in-lent',
      },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2019/03/11/know-and-obey/',
      },
    ],
  },
  {
    id: 'collect-the-fourth-sunday-in-lent-1979',
    title: 'The Fourth Sunday in Lent',
    opens: ['gracious father whose blessed son'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This is a revised version of a collect written by F. B. McNutt.',
        quotes: [
          {
            text: 'It is replaced by a revised version of a collect written by F. B. McNutt.',
            work: 'hatchett',
          },
        ],
      },
    ],
    further: [
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-lent-collects/#h-the-fourth-sunday-in-lent',
      },
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-fourth-sunday-in-lent',
      },
    ],
  },
  {
    id: 'collect-tuesday-of-holy-week',
    title: 'Tuesday of Holy Week',
    opens: ['o lord our god whose'],
    books: [
      { name: '1928', work: 'bcp1928propers' },
      { name: '1979', work: 'bcp1979collects' },
    ],
    origin: [
      {
        quote:
          'Entirely new Collects are provided for Monday, Tuesday and Wednesday before Easter—the commemoration of the last week of our Lord’s life before the crucifixion; also for Maundy Thursday',
        work: 'chorley8',
      },
    ],
    phrases: [
      {
        after: ['his face from shame'],
        references: [
          {
            verses: 'Is 50:6; cf. Is 53',
            credits: [{ work: 'hatchett', place: 'p. 177' }],
          },
        ],
      },
      {
        after: ['that shall be revealed'],
        references: [
          {
            verses: 'Rom 8:18',
            credits: [
              { work: 'shepherd', place: 'on Prayer Book pp. 144-147' },
              { work: 'hatchett', place: 'p. 177' },
            ],
          },
        ],
      },
    ],
    units: ['US1928.collect-tuesday-before-easter'],
    further: [
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-holy-week-collects/#h-collect-for-holy-tuesday',
      },
    ],
  },
  {
    id: 'collect-wednesday-of-holy-week',
    title: 'Wednesday of Holy Week',
    opens: [
      'assist us mercifully with your grace',
      'assist us mercifully with thy … upon the meditation',
    ],
    books: [{ name: '1928', work: 'bcp1928propers' }],
    origin: [
      {
        ai: 'An earlier form of this collect was said in the Sarum Missal on the Monday in Holy Week. It was new to the American Prayer Book in 1928.',
        quotes: [
          {
            text: 'Entirely new Collects are provided for Monday, Tuesday and Wednesday before Easter—the commemoration of the last week of our Lord’s life before the crucifixion; also for Maundy Thursday',
            work: 'chorley8',
          },
          { text: 'Monday in Holy Week', work: 'sarum', leaf: 256 },
          {
            text: 'Help us, O God of our salvation, and grant that we may come with joy to the commemoration of those benefits by which thou hast deigned to restore us.',
            work: 'sarum',
            leaf: 257,
          },
        ],
      },
    ],
    original: { work: 'gregorian', label: 'Latin text', leaf: 104 },
    texts: [
      {
        label: 'The Latin in English',
        work: 'sarum',
        leaf: 257,
        text: 'Help us, O God of our salvation, and grant that we may come with joy to the commemoration of those benefits by which thou hast deigned to restore us.',
      },
    ],
    further: [
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-holy-week-collects/#h-collect-for-holy-wednesday',
      },
    ],
  },
  {
    id: 'collect-maundy-thursday',
    title: 'Maundy Thursday',
    opens: [
      'almighty father whose most dear',
      'almighty father whose dear son',
    ],
    books: [
      { name: '1928', work: 'bcp1928propers' },
      { name: '1979', work: 'bcp1979collects' },
    ],
    origin: [
      {
        quote:
          'Entirely new Collects are provided for Monday, Tuesday and Wednesday before Easter—the commemoration of the last week of our Lord’s life before the crucifixion; also for Maundy Thursday',
        work: 'chorley8',
      },
    ],
    phrases: [
      {
        after: ['in thankful remembrance of', 'in remembrance of him'],
        references: [
          {
            verses: 'Luke 22:19',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1928.collect-maundy-thursday',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1928.collect-maundy-thursday'],
    further: [
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-holy-week-collects/#h-collect-for-maundy-thursday',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/maundy-thursday-an-anglican-perspective/#the-bcp-2019-collect-and-proper-preface',
      },
    ],
  },
  {
    id: 'collect-holy-saturday-i',
    title: 'Holy Saturday (I)',
    opens: ['o god creator of heaven'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        quote:
          'The new collect, drafted by Bishop Otis Charles, emphasizes the Sabbath theme of expectant waiting.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['to newness of life'],
        references: [
          {
            verses: 'Rom 6:4',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1979.rite-one.pl-collect-holy-saturday',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1979.rite-one.pl-collect-holy-saturday'],
    further: [
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-holy-week-collects/#h-collects-for-holy-saturday-and-easter-eve',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/holy-saturday-an-anglican-perspective/',
      },
    ],
  },
  {
    id: 'collect-easter-eve',
    title: 'Easter Eve',
    opens: ['o god you made this', 'o god who dost illumine'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This collect is from the Eucharist of the Easter Vigil in the Gelasian and Gregorian Sacramentaries, two old Roman books of the priest’s prayers.',
        quotes: [
          {
            text: 'The second of the collects is from the Eucharist of the Easter Vigil in the Gelasian (no. 454) and Gregorian (no. 377) sacramentaries, the Bobbio missal (no. 258), and the Sarum missal.',
            work: 'hatchett',
          },
          {
            text: 'The Roman Sacramentary is extant in three principal stages',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'gregorian', label: 'Latin text', leaf: 115 },
    texts: [
      {
        label: 'The Latin in English',
        work: 'sarum',
        leaf: 312,
        text: 'O God, who dost enlighten this most holy night with the glory of the Lord’s resurrection, preserve in the children of thy new family the spirit of adoption which thou hast given, that being renewed both in body and mind they may offer unto thee a pure service.',
      },
    ],
    phrases: [
      {
        after: ['that spirit of adoption'],
        references: [
          {
            verses: 'Rom 8:15',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1979.rite-one.pl-vigil-collect-most-holy-night',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1979.rite-one.pl-vigil-collect-most-holy-night'],
    further: [
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-holy-week-collects/#h-two-new-collects-in-the-new-prayer-book',
      },
    ],
  },
  {
    id: 'collect-easter-day-ii',
    title: 'Easter Day (II)',
    opens: ['o god who for our'],
    books: [
      { name: '1928', work: 'bcp1928propers' },
      { name: '1979', work: 'bcp1979collects' },
    ],
    origin: [
      {
        ai: 'This collect comes from the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century. There it is for Wednesday of Holy Week.',
        quotes: [
          {
            text: 'The Gregorian sacramentary is the source for the first collect; it is appointed there as the second collect for the Wednesday of Holy Week (no. 324).',
            work: 'hatchett',
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'gregorian', label: 'Latin text', leaf: 104 },
    texts: [
      {
        label: 'The Latin in English',
        work: 'bright',
        leaf: 65,
        text: 'O God, Who for us hast willed Thy Son to endure the gibbet of the Cross, that Thou mightest drive away from us the power of the enemy; grant to us Thy servants to attain the grace of resurrection.',
      },
    ],
    further: [
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-easter-week-collects/#h-collects-for-easter-day',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/easter-day-an-anglican-perspective/#the-bcp-2019-collects-and-proper-preface',
      },
    ],
  },
  {
    id: 'collect-monday-of-easter-week',
    title: 'Monday of Easter Week',
    opens: [
      'grant we pray almighty god',
      'grant we beseech thee almighty god that we',
    ],
    books: [
      { name: '1928', work: 'bcp1928propers' },
      { name: '1979', work: 'bcp1979collects' },
    ],
    origin: [
      {
        ai: 'This collect dates to the old service books of Gaul (now France). A different version of it is in the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century.',
        quotes: [
          {
            text: 'This collect dates to the old Gallican books … A variant version is in the Gregorian sacramentary (no. 429) and in the Sarum missal for the Saturday in Easter Week.',
            work: 'hatchett',
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'gregorian', label: 'Latin text', leaf: 122 },
    texts: [
      {
        label: 'The Latin in English',
        work: 'sarum',
        leaf: 335,
        text: 'Grant, we beseech thee, almighty God, that we who have celebrated with reverence this Paschal feast, may through it be found worthy to arrive at everlasting joys.',
      },
    ],
    further: [
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-easter-week-collects/#h-collect-for-easter-monday',
      },
    ],
  },
  {
    id: 'collect-tuesday-of-easter-week',
    title: 'Tuesday of Easter Week',
    opens: ['o god who by the glorious'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This is a revision of a collect in “Parish Prayers” (1967). Its opening is based on 2 Timothy 1:10.',
        quotes: [
          {
            text: 'This is a revision of a collect included in Parish Prayers [1967]. The preamble is based on 2 Timothy 1:10',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['immortality to light'],
        references: [{ verses: '2 Tim 1:10', credits: [{ work: 'hatchett' }] }],
      },
    ],
    units: ['US1979.rite-two.col-easter-week-tuesday'],
    further: [
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-easter-week-collects/#h-collect-for-easter-tuesday',
      },
    ],
  },
  {
    id: 'collect-wednesday-of-easter-week',
    title: 'Wednesday of Easter Week',
    opens: ['o god whose blessed son made', 'o god whose blessed son didst'],
    books: [
      { name: '1928', work: 'bcp1928propers' },
      { name: '1979', work: 'bcp1979collects' },
    ],
    origin: [
      {
        quote:
          'This is a revised version of the collect for the Monday in Easter Week of the 1928 Book, composed by the Rev. Dr. John W. Suter, Sr. It is associated with the story of our Lord’s appearance to the disciples at Emmaus after the resurrection, when He made Himself known “in the breaking of bread” (Lk. 24:35).',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['the breaking of bread'],
        references: [{ verses: 'Luke 24:35', credits: [{ work: 'hatchett' }] }],
      },
    ],
    units: ['US1928.collect-easter-monday'],
    further: [
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-easter-week-collects/#h-collect-for-easter-wednesday',
      },
    ],
  },
  {
    id: 'collect-saturday-of-easter-week',
    title: 'Saturday of Easter Week',
    opens: [
      'heavenly father you have delivered',
      'o heavenly father who hast delivered',
    ],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This is a revision of a Mozarabic collect in William Bright’s “Ancient Collects” (1862).',
        quotes: [
          {
            text: 'This new collect is a revision of a Mozarabic collect in William Bright’s Ancient Collects [1862] (page 58). In the Breviarium Gothicum it is appointed for Vespers on Friday and for Matins and Vespers on Saturday and Sunday in Easter Week.',
            work: 'hatchett',
          },
        ],
      },
    ],
    texts: [
      {
        label: 'The Latin in English',
        work: 'bright',
        leaf: 80,
        text: 'We give Thee thanks, O God the Father, Who hast delivered us from the power of darkness, and translated us into the kingdom of Thy Son; grant therefore, we pray Thee, that as by His death He has recalled us to life, He may raise us up in His love to joys eternal.',
      },
    ],
    phrases: [
      {
        after: ['of your beloved son', 'kingdom of thy son'],
        references: [
          {
            verses: 'Col 1:13',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1979.rite-one.col-easter-week-saturday',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1979.rite-one.col-easter-week-saturday'],
    further: [
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-easter-week-collects/#h-collect-for-easter-saturday',
      },
    ],
  },
  {
    id: 'collect-the-second-sunday-of-easter',
    title: 'The Second Sunday of Easter',
    opens: ['almighty and everlasting god who in'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This collect dates to the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century. The English is a revision of William Bright’s translation of 1862.',
        quotes: [
          {
            text: 'It dates to the Gregorian sacramentary (no. 423). The translation is a revision of that by William Bright in Ancient Collects [1862] (pp. 56–57).',
            work: 'hatchett',
          },
          {
            text: 'The third stage is that of the ‘Gregorian Sacramentary’: in its original form it represents the sacramentary sent from Rome by Pope Hadrian to Charlemagne at the end of the eighth century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'gregorian', label: 'Latin text', leaf: 121 },
    texts: [
      {
        label: 'The Latin in English',
        work: 'bright',
        leaf: 78,
        text: 'Almighty and everlasting God, Who hast vouchsafed the Paschal mystery in the covenant of man’s reconciliation; grant unto our souls, that what we celebrate by our profession we may imitate in our practice.',
      },
    ],
    further: [
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-second-sunday-of-easter',
      },
    ],
  },
  {
    id: 'collect-the-fourth-sunday-of-easter',
    title: 'The Fourth Sunday of Easter',
    opens: ['o god whose son jesus'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        quote:
          'This new collect, drafted by the Rev. Dr. Massey H. Shepherd, Jr., draws out several aspects of the theme which runs through many of the lections for this day, especially John 10 and Ezekiel 34.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['shepherd of your people', 'shepherd of thy people'],
        references: [
          { verses: 'John 10; cf. Ezek 34', credits: [{ work: 'hatchett' }] },
        ],
      },
    ],
    further: [
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-fourth-sunday-of-easter',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/good-shepherd-sunday-an-anglican-perspective/#the-bcp-2019-collect-and-proper-preface',
      },
    ],
  },
  {
    id: 'collect-day-of-pentecost-whitsunday-i',
    title: 'Day of Pentecost: Whitsunday (I)',
    opens: ['almighty god on this day', 'almighty god who on this'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This collect was new in the American Prayer Book of 1979, and alludes to the story of Pentecost in Acts 2. It is based on one from the Mass for Pentecost in the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century.',
        quotes: [
          {
            text: 'The first collect of Pentecost, which alludes to the Pentecost event recorded in Acts 2, is new to this revision. It stresses the universality and missionary implications of the Gospel. Basic to the collect is the second of the collects of the Mass for Pentecost in the Gelasian sacramentary (no. 638)',
            work: 'hatchett',
          },
          {
            text: 'The second stage is that of the ‘Gelasian Sacramentary’ … it represents the Roman Liturgy as current in Gaul, and modified by Gallican influence at the beginning of the eighth century.',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    texts: [
      {
        label: 'The Latin in English',
        work: 'bright',
        leaf: 84,
        text: 'O God, Who by the mystery of this day’s festival dost sanctify Thy universal Church in every race and nation, shed abroad throughout the whole world the gift of the Holy Spirit; that the work wrought by Divine goodness at the first preaching of the Gospel may now also be extended among believing hearts.',
      },
    ],
    phrases: [
      {
        after: ['the holy spirit', 'thy holy spirit'],
        references: [{ verses: 'cf. Acts 2', credits: [{ work: 'hatchett' }] }],
      },
    ],
    further: [
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-whitsunday-the-day-of-pentecost',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/the-day-of-pentecost-an-anglican-perspective/#the-bcp-2019-collects',
      },
    ],
  },
  {
    id: 'collect-proper-24',
    title: 'Proper 24',
    opens: ['set us free loving father', 'set us free o god'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        quote:
          'This new collect was drafted by the Rev. Dr. Massey H. Shepherd, Jr.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['bondage of our sins'],
        references: [
          {
            verses: 'Rom 8:15, 19-21; cf. Gal 4:3-5; Luke 4:16-21',
            credits: [{ work: 'hatchett' }],
          },
        ],
      },
      {
        after: ['that abundant life'],
        references: [
          { verses: 'cf. John 10:10', credits: [{ work: 'hatchett' }] },
        ],
      },
    ],
    units: ['US1979.rite-two.col-epiphany-5'],
    further: [
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-fifth-sunday-after-the-epiphany',
      },
    ],
  },
  {
    id: 'collect-proper-26',
    title: 'Proper 26',
    opens: ['grant us lord not to', 'grant us o lord not'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This collect comes from the Leonine Sacramentary, the earliest Roman book of the priest’s prayers, known from one damaged copy of the seventh century. There it is among the prayers for the Ascension.',
        quotes: [
          {
            text: 'Preces in Ascensa Dni. … Da nobis Dne non terrena sapere sed amare caelestia',
            work: 'leonine',
            leaf: 43,
          },
          {
            text: 'Grant us, O Lord, not to mind earthly things, but to love things heavenly',
            work: 'bright',
            leaf: 101,
          },
          {
            text: 'The Roman Sacramentary is extant in three principal stages: the earliest is that of the ‘Leonine Sacramentary,’ contained in a unique and mutilated MS. of the seventh century',
            work: 'procter',
            leaf: 494,
          },
          {
            text: 'a ‘Sacramentary,’ viz. a collection of the prayers said by the celebrant in the administration of Sacraments and Sacramental Rites',
            work: 'procter',
            leaf: 32,
          },
        ],
      },
    ],
    original: { work: 'leonine', leaf: 43, label: 'Latin text' },
    texts: [
      {
        label: 'The Latin in English',
        work: 'bright',
        leaf: 101,
        text: 'Grant us, O Lord, not to mind earthly things, but to love things heavenly; and even now, while we are placed among things that are passing away, to cleave to those that shall abide.',
      },
    ],
    phrases: [
      {
        after: ['to love things heavenly'],
        references: [
          {
            verses: 'cf. Col 3:2',
            credits: [{ work: 'hatchett', place: 'p. 192' }],
          },
        ],
      },
    ],
    units: ['US1979.rite-two.col-proper-20'],
    further: [
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-proper-20-the-sunday-closest-to-september-21',
      },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2018/11/05/the-lost-sunday/',
      },
    ],
  },
  {
    id: 'collect-proper-29-christ-the-king',
    title: 'Proper 29: Christ the King',
    opens: ['almighty and everlasting god whose'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This is a rather free translation, by Howard E. Galley, of the collect for the feast of Christ the King in the Roman Missal. It shows Christ as the king who frees those who are bound and unites those who are divided.',
        quotes: [
          {
            text: 'This is a somewhat free translation by Capt. Howard E. Galley of the collect of the Feast of Christ the King in the Roman Missal. Christ is portrayed as the king who frees those who are bound and unites under His gracious rule all who are divided.',
            work: 'hatchett',
          },
        ],
      },
    ],
    further: [
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-proper-29-the-sunday-closest-to-november-23',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/christ-the-king-sunday-an-anglican-perspective/#the-bcp-2019-collect',
      },
    ],
  },
  {
    id: 'collect-confession-of-saint-peter',
    title: 'Confession of Saint Peter',
    opens: [
      'almighty father who inspired simon',
      'almighty father who didst inspire',
    ],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        quote:
          'The Gospel of the day is the obvious inspiration for this new collect. It makes plain that the rock on which the church is built is not Peter himself but the faith which he confessed. The Rev. Dr. Massey H. Shepherd, Jr. drafted the collect.',
        work: 'hatchett',
      },
    ],
    further: [
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/the-confession-of-saint-peter-an-anglican-perspective/#the-bcp-2019-collect-and-preface',
      },
    ],
  },
  {
    id: 'collect-saint-joseph',
    title: 'Saint Joseph',
    opens: ['o god who from the'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'Massey H. Shepherd, Jr., drafted this collect for the American Prayer Book of 1979. The words about the family of David come from the Canadian Prayer Book.',
        quotes: [
          {
            text: 'The reference in the preamble to the “family of thy servant David” is taken from the Canadian Prayer Book. The Rev. Dr. Massey H. Shepherd, Jr. drafted the collect for the present Book.',
            work: 'hatchett',
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2019/03/19/st-joseph-a-new-feast/',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/joseph-husband-of-the-virgin-mary-and-guardian-of-jesus-an-anglican-perspective/#the-bcp-2019-collect-and-preface',
      },
    ],
  },
  {
    id: 'collect-saint-philip-and-saint-james',
    title: 'Saint Philip and Saint James',
    opens: ['almighty god you gave to', 'almighty god who didst give to'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This collect was new in the American Prayer Book of 1979. It is modeled on one for a bishop in the South African Prayer Book of 1954.',
        quotes: [
          {
            text: 'A new collect, appropriate for the commemoration of these saints, has been modeled on the second collect of the Common of a Bishop in the South African Prayer Book (1954).',
            work: 'hatchett',
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2019/05/01/simon-james-old-new/',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/saint-philip-and-saint-james-an-anglican-perspective/#the-bcp-2019-collect-and-proper-preface',
      },
    ],
  },
  {
    id: 'collect-saint-barnabas',
    title: 'Saint Barnabas',
    opens: ['grant o god that we'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        quote:
          'A new collect with specific reference to events in the life of the apostle was drafted by the Rev. Dr. Massey H. Shepherd, Jr.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['wellbeing of your church', 'wellbeing of thy church'],
        references: [
          { verses: 'cf. Acts 9:19-30', credits: [{ work: 'hatchett' }] },
        ],
      },
      {
        after: ['relief of the poor'],
        references: [
          { verses: 'cf. Acts 4:32-37', credits: [{ work: 'hatchett' }] },
        ],
      },
      {
        after: ['spread of the gospel'],
        references: [
          { verses: 'cf. Acts 13:1-3', credits: [{ work: 'hatchett' }] },
        ],
      },
    ],
    units: ['US1979.rite-two.col-st-barnabas'],
    further: [
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/saint-barnabas-the-apostle-an-anglican-perspective/#the-bcp-2019-collect-and-proper-preface',
      },
    ],
  },
  {
    id: 'collect-saint-peter-and-saint-paul',
    title: 'Saint Peter and Saint Paul',
    opens: ['almighty god whose blessed apostles'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        quote:
          'The new collect, drafted by the Rev. Dr. Massey H. Shepherd, Jr., commemorates the martyrdom of both Peter and Paul.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['the one foundation'],
        references: [{ verses: '1 Cor 3:11', credits: [{ work: 'hatchett' }] }],
      },
    ],
    units: ['US1979.rite-two.col-st-peter-and-st-paul'],
    further: [
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/saint-peter-and-saint-paul-apostles-an-anglican-perspective/#the-bcp-2019-collect',
      },
    ],
  },
  {
    id: 'collect-saint-mary-magdalene',
    title: 'Saint Mary Magdalene',
    opens: [
      'almighty god whose blessed son restored',
      'almighty god whose blessed son did restore',
    ],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This collect is based on that of the English revision of 1928.',
        quotes: [
          {
            text: 'The present collect is based on that of the English revision of 1928',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['of his unending life', 'of his endless life'],
        references: [
          {
            verses: 'Heb 7:16',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1979.rite-one.col-st-mary-magdalene',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1979.rite-one.col-st-mary-magdalene'],
    further: [
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/saint-mary-magdalene-an-anglican-perspective/#the-bcp-2019-collect',
      },
    ],
  },
  {
    id: 'collect-saint-james',
    title: 'Saint James',
    opens: ['o gracious god your servant', 'o gracious god whose servant'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'Charles M. Guilbert drafted this collect. It is about two events in the life of James, told in Acts 11:27–12:3 and Matthew 20:20–28.',
        quotes: [
          {
            text: 'The Rev. Dr. Charles M. Guilbert drafted this collect … on two other incidents in his life, narrated in the Epistle and Gospel for the day (Acts 11:27–12:3 and Mt. 20:20–28).',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['the name of jesus christ'],
        references: [
          { verses: 'cf. Acts 11:27-12:3', credits: [{ work: 'hatchett' }] },
        ],
      },
      {
        after: ['spirit of selfdenying service'],
        references: [
          { verses: 'cf. Matt 20:20-28', credits: [{ work: 'hatchett' }] },
        ],
      },
    ],
    further: [
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/saint-james-the-apostle-an-anglican-perspective/#the-bcp-2019-collect',
      },
    ],
  },
  {
    id: 'collect-the-transfiguration',
    title: 'The Transfiguration',
    opens: ['o god who on the'],
    books: [
      { name: '1928', work: 'bcp1928propers' },
      { name: '1979', work: 'bcp1979collects' },
    ],
    origin: [
      {
        ai: 'William Reed Huntington wrote this collect, based on Luke’s story of the Transfiguration. It was first included in the Prayer Book of 1892.',
        quotes: [
          {
            text: 'This is a slightly revised version of the collect the Rev. Dr. William Reed Huntington wrote for the day, based on the Lukan story of the transfiguration. It was first included in the 1892 Prayer Book.',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['in raiment white and', 'raiment white and glistering'],
        references: [
          {
            verses: 'Luke 9:29',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1928.collect-transfiguration',
              },
            ],
          },
        ],
      },
      {
        after: ['king in his beauty'],
        references: [
          {
            verses: 'Is 33:17',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1928.collect-transfiguration',
              },
            ],
          },
          {
            verses: 'cf. Luke 9:30-31',
            credits: [
              { work: 'shepherd', place: 'on Prayer Book pp. 247-249' },
            ],
          },
        ],
      },
    ],
    units: ['US1928.collect-transfiguration'],
    further: [
      {
        work: 'transfiguration',
        url: 'https://www.transfigurationchurch.org/collects/the-collect-for-the-feast-of-the-transfiguration-august-6',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/the-transfiguration-an-anglican-perspective/#the-bcp-2019-collect',
      },
    ],
  },
  {
    id: 'collect-saint-mary-the-virgin',
    title: 'Saint Mary the Virgin',
    opens: ['o god you have taken', 'o god who hast taken'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This is a revised form of the collect in the South African Prayer Book of 1954.',
        quotes: [
          {
            text: 'This feast is new to the American Prayer Book and the collect is a revised form of that provided in the South African Prayer Book [1954]',
            work: 'hatchett',
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2019/08/02/the-august-major-feasts/',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/saint-mary-the-virgin-an-anglican-perspective/#the-bcp-2019-collect',
      },
    ],
  },
  {
    id: 'collect-holy-cross-day',
    title: 'Holy Cross Day',
    opens: ['almighty god whose son our savior jesus christ was'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        quote: 'The Rev. Dr. Massey H. Shepherd, Jr. drafted this new collect.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['world to himself', 'world unto himself'],
        references: [
          { verses: 'cf. John 3:14-15', credits: [{ work: 'hatchett' }] },
        ],
      },
      {
        after: ['mystery of our redemption'],
        references: [
          { verses: 'cf. Gal 6:14', credits: [{ work: 'hatchett' }] },
        ],
      },
      {
        after: ['and follow him'],
        references: [{ verses: 'Matt 16:24', credits: [{ work: 'hatchett' }] }],
      },
    ],
    units: ['US1979.rite-two.col-holy-cross'],
    further: [
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/holy-cross-day-an-anglican-perspective/',
      },
    ],
  },
  {
    id: 'collect-saint-james-of-jerusalem',
    title: 'Saint James of Jerusalem',
    opens: ['grant o god that following', 'grant we beseech thee o'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'Massey H. Shepherd, Jr., drafted this collect. It calls to mind how James, as head of the church in Jerusalem, worked to reconcile Jewish and Gentile Christians.',
        quotes: [
          {
            text: 'This feast day, new to this Prayer Book, has a collect drafted by the Rev. Dr. Massey H. Shepherd, Jr. The petition calls to our minds the ministry of reconciliation performed by James in his position as head of the church in Jerusalem as he labored to reconcile Jewish and Gentile Christians in one body.',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: [
          'itself continually to prayer',
          'itself continually unto prayer',
        ],
        references: [
          {
            verses: 'Acts 6:4',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1979.rite-one.col-st-james-of-jerusalem',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1979.rite-one.col-st-james-of-jerusalem'],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2019/10/23/st-james-of-jerusalem-day/',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/saint-james-of-jerusalem-bishop-and-martyr-brother-of-our-lord-an-anglican-perspective/#the-bcp-2019-collect-and-preface',
      },
    ],
  },
  {
    id: 'collect-saint-simon-and-saint-jude',
    title: 'Saint Simon and Saint Jude',
    opens: ['grant o god that as'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        quote:
          'The characteristic of zeal associated with Simon provides the keynote for the collect drafted by the Rev. Dr. Massey H. Shepherd, Jr.',
        work: 'hatchett',
      },
    ],
    further: [
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/saint-simon-and-saint-jude-apostles-an-anglican-perspective/#the-bcp-2019-collect',
      },
    ],
  },
  {
    id: 'collect-ember-day-ii',
    title: 'Ember Day (II)',
    opens: ['o god you led your holy', 'o god who didst lead thine holy'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'H. Boone Porter drafted this collect. He took the idea from a prayer in Bishop John Cosin’s “Collection of Private Devotions” (1627), which the 1662 Prayer Book has for the ember weeks.',
        quotes: [
          {
            text: 'The second collect, “For the choice of fit persons for the ministry,” drafted by the Rev. Dr. H. Boone Porter, took as its inspiration a prayer from Bishop John Cosin’s Collection of Private Devotions (1627) which had been included in the 1662 Book as one of two prayers to be said daily during the ember weeks',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['bishop of our souls'],
        references: [
          {
            verses: '1 Pet 2:25',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1979.rite-one.col-vo-ministry-choice',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1979.rite-one.col-vo-ministry-choice'],
    further: [
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/ember-days-an-anglican-perspective/#the-second-ember-collect',
      },
    ],
  },
  {
    id: 'collect-rogation-day-i',
    title: 'Rogation Day (I)',
    opens: ['almighty god lord of heaven'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This is a longer version of a collect in the American Prayer Book of 1928, with phrases from a prayer by E. W. Benson. It seems to have been influenced by a prayer of Bishop John Cosin, printed in 1627.',
        quotes: [
          {
            text: 'The collect “For fruitful seasons” is a revised and amplified version of the collect for the rogation days included in the 1928 revision. It seems to have been influenced by a prayer “For the Fruits of the Earth” written by Bishop John Cosin and first printed in his Collection of Private Devotions (1627). The revision uses phrases from a prayer by E. W. Benson.',
            work: 'hatchett',
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2019/05/28/the-rogationtide-collects/',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/rogation-sunday-an-anglican-perspective/#the-rogation-collects',
      },
    ],
  },
  {
    id: 'collect-rogation-day-ii',
    title: 'Rogation Day (II)',
    opens: ['almighty god whose son jesus'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This collect is modeled on the prayer “For Industry” in the Canadian Prayer Book.',
        quotes: [
          {
            text: 'The second collect, “For commerce and industry,” is modeled after the occasional prayer “For Industry” in the Canadian Prayer Book.',
            work: 'hatchett',
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2019/05/28/the-rogationtide-collects/',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/rogation-sunday-an-anglican-perspective/#the-rogation-collects',
      },
    ],
  },
  {
    id: 'collect-independence-day',
    title: 'Independence Day',
    opens: ['lord god by your providence', 'o lord god by whose'],
    books: [
      { name: '1928', work: 'bcp1928propers' },
      { name: '1979', work: 'bcp1979collects' },
    ],
    origin: [
      {
        quote:
          'This is a revised version of a collect, first included in the Prayer Book of 1928, composed by Bishop Edward Lambe Parsons.',
        work: 'hatchett',
      },
    ],
    further: [
      {
        work: 'compass',
        url: 'https://anglicancompass.com/independence-day-a-rookie-anglican-guide/#h-the-collect',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/national-days-in-the-united-states-an-anglican-perspective/#independence-day-liberty-under-the-lordship-of-christ',
      },
    ],
  },
  {
    id: 'collect-of-a-martyr',
    title: 'Of a Martyr',
    opens: [
      'almighty god you gave your servant … boldness to confess',
      'almighty god who didst give thy servant … boldness to confess',
      'o almighty god who didst give thy servant … boldness to confess',
    ],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This collect was prepared for the feast of Saint Polycarp. It is based on 1 Peter 3:15 and 4:16.',
        quotes: [
          {
            text: 'The first collect was prepared for use on the feast of Saint Polycarp in Prayer Book Studies XII: The Propers for the Minor Holy Days. It is based on 1 Peter 3:15 and 4:16.',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['hope that is in us'],
        references: [{ verses: '1 Pet 3:15', credits: [{ work: 'hatchett' }] }],
      },
      {
        after: ['our lord jesus christ'],
        references: [
          { verses: 'cf. 1 Pet 4:16', credits: [{ work: 'hatchett' }] },
        ],
      },
    ],
    units: ['US1979.rite-two.col-martyr-1'],
  },
  {
    id: 'collect-of-a-missionary-or-evangelist',
    title: 'Of a Missionary or Evangelist',
    opens: [
      'almighty and everlasting god you called your servant',
      'almighty and everlasting god who didst call thy servant',
    ],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This is a slightly revised form of a prayer from a supplement to the Indian Prayer Book. It was new in the English Prayer Book of 1928.',
        quotes: [
          {
            text: 'The first collect is a slightly revised form of one from the Indian Prayer Book supplement; this prayer was new to the English Prayer Book of 1928. Scriptural references are Eph. 3:8 and Col. 2:19.',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['the unsearchable riches'],
        references: [{ verses: 'Eph 3:8', credits: [{ work: 'hatchett' }] }],
      },
    ],
    units: ['US1979.rite-two.col-missionary-1'],
  },
  {
    id: 'collect-of-a-pastor',
    title: 'Of a Pastor',
    opens: [
      'o god our heavenly father you raised up your faithful servant',
      'o god our heavenly father who didst raise up thy faithful servant',
    ],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This is a revision of the collect for a bishop or archbishop in the Canadian Prayer Book of 1959.',
        quotes: [
          {
            text: 'The second collect is a revision of the collect “Of a Bishop or Archbishop” in the Canadian Prayer Book (1959). Scriptural allusions include 1 Corinthians 4:1.',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['your divine mysteries', 'thy divine mysteries'],
        references: [{ verses: '1 Cor 4:1', credits: [{ work: 'hatchett' }] }],
      },
    ],
  },
  {
    id: 'collect-of-a-teacher-of-the-faith',
    title: 'Of a Teacher of the Faith',
    opens: [
      'almighty god you gave your servant … special gifts of grace',
      'almighty god who didst give to thy servant … special gifts of grace',
      'almighty god who didst give thy servant … special gifts of grace',
      'o almighty god who didst give to thy servant … special gifts of grace',
      'o almighty god who didst give thy servant … special gifts of grace',
    ],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This collect is based on one for “Doctors of the Church” in the Book of Common Worship of the Church of South India (1963).',
        quotes: [
          {
            text: 'The second collect is based on that for “Doctors of the Church” from the Book of Common Worship of the Church of South India [1963]. The added preamble contains an allusion to Ephesians 4:21. The petition has John 17:3 as its source.',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['revealed in christ jesus', 'it is in christ jesus'],
        references: [{ verses: 'Eph 4:21', credits: [{ work: 'hatchett' }] }],
      },
      {
        after: ['whom you have sent', 'whom thou hast sent'],
        references: [{ verses: 'John 17:3', credits: [{ work: 'hatchett' }] }],
      },
    ],
  },
  {
    id: 'collect-of-a-monastic-or-religious',
    title: 'Of a Monastic or Religious',
    opens: ['o god your blessed son', 'o god whose blessed son became'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This is a revised version of a collect in a supplement to the Indian Prayer Book.',
        quotes: [
          {
            text: 'The first collect is a revised version of that “Of a Religious” from the Indian Prayer Book supplement. Scriptural allusions include 2 Corinthians 8:9 and Ephesians 6:5.',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['poor for our sake'],
        references: [{ verses: '2 Cor 8:9', credits: [{ work: 'hatchett' }] }],
      },
      {
        after: ['singleness of heart'],
        references: [{ verses: 'Eph 6:5', credits: [{ work: 'hatchett' }] }],
      },
    ],
    units: ['US1979.rite-two.col-monastic-1'],
  },
  {
    id: 'collect-of-an-ecumenist',
    title: 'Of an Ecumenist',
    opens: ['almighty god we give you thanks', 'almighty god we give thee'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This prayer shares the words “the one foundation” with the collect that Massey Shepherd drafted for Saint Peter and Saint Paul. They allude to 1 Corinthians 3:11.',
        quotes: [
          {
            text: 'The new collect, drafted by the Rev. Dr. Massey H. Shepherd, Jr., commemorates the martyrdom of both Peter and Paul. … The petition alludes to 1 Cor. 3:11.',
            work: 'hatchett',
          },
          {
            text: 'Saint Peter and Saint Paul June 29 Almighty God, whose blessed apostles Peter and Paul glorified you by their martyrdom: Grant that your Church, instructed by their teaching and example, and knit together in unity by your Spirit, may ever stand firm upon the one foundation, which is Jesus Christ our Lord',
            work: 'bcp1979collects',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['the one foundation'],
        references: [{ verses: '1 Cor 3:11', credits: [{ work: 'hatchett' }] }],
      },
    ],
  },
  {
    id: 'collect-of-a-reformer-of-the-church',
    title: 'Of a Reformer of the Church',
    opens: [
      'o god by your grace your servant',
      'o god by thy grace thy servant',
    ],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This collect is based on one for an abbot or abbess in the South African Prayer Book of 1954.',
        quotes: [
          {
            text: 'The collect “Of an Abbot or Abbess” in the Prayer Book of the Province of South Africa (1954) is the basis for the second collect. The petition stresses the need for discipline as well as love. Among the scriptural sources is Ephesians 5:8.',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['children of light'],
        references: [{ verses: 'Eph 5:8', credits: [{ work: 'hatchett' }] }],
      },
    ],
  },
  {
    id: 'collect-of-a-renewer-of-society',
    title: 'Of a Renewer of Society',
    opens: [
      'almighty and everlasting god you kindled the flame of your love',
      'almighty and everlasting god who didst enkindle the flame of thy love',
    ],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This collect is in the Missale Gothicum, a service book of Gaul (now France) that is probably from the seventh century. There it is said at the exchange of the peace, when a martyr is remembered.',
        quotes: [
          {
            text: 'The third collect is in the Missale Gothicum, a Gallican sacramentary probably from the seventh century (no. 455), for use as the collect at the exchange of the peace at the commemoration of a martyr. William Bright’s translation from Ancient Collects [1862] (p. 69) was the first of the two collects provided in the single proper “For a Saint’s Day” in the 1928 Prayer Book.',
            work: 'hatchett',
          },
        ],
      },
    ],
    texts: [
      {
        label: 'The Latin in English',
        work: 'bright',
        leaf: 91,
        text: 'Almighty and everlasting God, Who dost enkindle the flame of Thy love in the hearts of the Saints, grant to our minds the same faith and power of love; that as we rejoice in their triumphs, we may profit by their examples.',
      },
    ],
  },
  {
    id: 'collect-of-any-commemoration-i',
    title: 'Of Any Commemoration (I)',
    opens: [
      'almighty god you have surrounded',
      'o almighty god who hast compassed',
    ],
    books: [
      { name: '1928', work: 'bcp1928propers' },
      { name: '1979', work: 'bcp1979collects' },
    ],
    origin: [
      {
        ai: 'This is a revised version of a collect for a saint’s day in the American Prayer Book of 1928. The commission that drafted it based it on Hebrews 12:1–2.',
        quotes: [
          {
            text: 'This is a revised version of the second collect provided for “A Saint’s Day” in the 1928 Prayer Book. The commission drafted it, using as a basis Hebrews 12:1–2.',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['cloud of witnesses'],
        references: [{ verses: 'Heb 12:1', credits: [{ work: 'hatchett' }] }],
      },
      {
        after: ['perfecter of our faith', 'finisher of our faith'],
        references: [{ verses: 'Heb 12:2', credits: [{ work: 'hatchett' }] }],
      },
    ],
    units: ['US1928.collect-a-saints-day-alt'],
  },
  {
    id: 'collect-of-any-commemoration-ii',
    title: 'Of Any Commemoration (II)',
    opens: ['almighty god by your holy', 'o almighty god who by'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'Roddey Reid wrote this collect. It reminds us that the saints support us by their example, and also by their love and their prayers.',
        quotes: [
          {
            text: 'The Rev. Roddey Reid wrote the third collect, a new one reminding us that saints support us in two ways: by their witness or example certainly, but also by surrounding us with their love and their prayers.',
            work: 'hatchett',
          },
        ],
      },
    ],
  },
  {
    id: 'collect-the-circumcision-and-holy-name',
    title: 'The Circumcision and Holy Name',
    opens: [
      'almighty god your blessed son fulfilled the covenant',
      'almighty god whose blessed son didst fulfill the covenant',
    ],
    further: [
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-christmas-collects/#h-the-circumcision-and-holy-name-of-our-lord-jesus-christ',
      },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2019/01/01/the-january-1st-feast/',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/the-circumcision-and-holy-name-of-our-lord-jesus-christ-an-anglican-perspective/#the-bcp-2019-collect',
      },
    ],
  },
  {
    id: 'collect-the-first-sunday-of-epiphany-baptism',
    title: 'The First Sunday of Epiphany: The Baptism of Our Lord',
    opens: [
      'eternal father at the baptism of jesus',
      'eternal father who at the baptism of jesus',
    ],
    further: [
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/the-baptism-of-our-lord-jesus-christ-an-anglican-perspective/#the-bcp-2019-collect-and-preface',
      },
    ],
  },
  {
    id: 'collect-the-third-sunday-in-lent-2019',
    title: 'The Third Sunday in Lent',
    opens: [
      'heavenly father you have made us for yourself',
      'heavenly father who hast made us for thine own self',
    ],
    further: [
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-lent-collects/#h-the-third-sunday-in-lent',
      },
    ],
  },
  {
    id: 'collect-holy-saturday-ii',
    title: 'Holy Saturday (II)',
    opens: ['o god of the living on this day'],
    further: [
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-holy-week-collects/#h-two-new-collects-in-the-new-prayer-book',
      },
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/holy-saturday-an-anglican-perspective/#he-descended-to-the-dead',
      },
    ],
  },
  {
    id: 'collect-the-visitation',
    title: 'The Visitation',
    opens: ['almighty god by whose grace elizabeth rejoiced'],
    further: [
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/the-visitation-of-the-virgin-mary-to-elizabeth-and-zechariah-an-anglican-perspective/#the-bcp-2019-collect-and-proper-preface',
      },
    ],
  },
  {
    id: 'collect-memorial-day',
    title: 'Memorial Day',
    opens: ['o king and judge of the nations'],
    further: [
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/national-days-in-the-united-states-an-anglican-perspective/#memorial-day-remembrance-beneath-the-cross',
      },
    ],
  },
];
