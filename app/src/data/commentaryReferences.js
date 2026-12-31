/*
  More Scripture references for the commentary notes, by the id of the note, to
  go with those that the notes already have (`parts`). The helper puts them in
  one list, and a passage that both name is there once, credited to both.

  `phrase` is the number of the part of the text, counted from 1, that has the
  references. Otherwise `words` are the phrase, as the older Prayer Books have
  it, and `where` the ends of it in the 2019 text, in contemporary and
  traditional language, after which its number goes. Without `where`, or if the
  prayer has none of those words, the number goes at the end of the prayer and
  the note quotes the phrase. References with neither are for the whole text.
  `credits` are the works that have the references, with the page (`place`)
  and, if its scan is open to all, the `leaf` of it. Shepherd numbers his pages
  as the Prayer Book of 1928 does.

  They were found through Lex Orandi (https://lexorandi.net); `unit` is the
  address of the prayer there. That site says that its references were drafted
  with AI and approved by sample. Where it names a commentary, so do we:
  Bailey's and Blunt's were checked against the scans; Shepherd's and
  Hatchett's, which are in copyright, were not. Where it rests on its editor's
  judgment or on a match of the wording alone, the credit is to the site
  (`lexorandi`), marked as AI-generated. Its terms ask not to copy it
  wholesale.
*/
export const MORE_REFERENCES = {
  'prayer-100-for-the-answering-of-prayer': [
    {
      phrase: 2,
      verses: 'Ps 17:6',
      credits: [{ work: 'bailey1', place: 'p. 341', leaf: 378 }],
      unit: 'US1928.almighty-god-who-hast-promised-to-hear',
    },
    {
      phrase: 2,
      verses: '1 Kings 8:59',
      credits: [
        { work: 'bailey1', place: 'p. 341', leaf: 378 },
        { work: 'blunt1871', place: 'p. 196', leaf: 343 },
      ],
      unit: 'US1928.almighty-god-who-hast-promised-to-hear',
    },
  ],
  'apostles-creed': [
    {
      phrase: 7,
      verses: '1 Pet 3:19; 4:6; Acts 2:31',
      credits: [{ work: 'shepherd', place: 'on Prayer Book p. 284' }],
      unit: 'US1928.apostles-creed-3',
    },
  ],
  'prayer-114-for-all-faithful-departed': [
    {
      phrase: 1,
      verses: 'Rev 14:13',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 334-335' }],
      unit: 'US1928.bur-almighty-god-with-whom-do-live',
    },
    {
      phrase: 4,
      verses: '2 Tim 4:7',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 334-335' }],
      unit: 'US1928.bur-almighty-god-with-whom-do-live',
    },
  ],
  'collect-of-any-commemoration-i': [
    {
      phrase: 1,
      verses: 'Heb 12:1-2',
      credits: [{ work: 'hatchett', place: 'p. 208' }],
      unit: 'US1928.collect-a-saints-day-alt',
    },
  ],
  'collect-the-first-sunday-of-advent': [
    {
      phrase: 1,
      verses: 'Eph 5:11',
      credits: [{ work: 'bailey1', place: 'p. 121', leaf: 158 }],
      unit: 'US1928.collect-advent-1',
    },
    {
      phrase: 1,
      verses: 'Rom 13:12',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book p. 90' },
        { work: 'hatchett', place: 'p. 165' },
        { work: 'lexorandi', place: 'AI-generated, matched by wording' },
      ],
      unit: 'US1928.collect-advent-1',
    },
    {
      phrase: 1,
      verses: 'Eph 6:13-17',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 90-91' }],
      unit: 'US1928.collect-advent-1',
    },
    {
      phrase: 2,
      verses: 'Luke 19:44',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 90-91' }],
      unit: 'US1928.collect-advent-1',
    },
    {
      phrase: 3,
      verses: '1 Pet 4:5',
      credits: [{ work: 'bailey1', place: 'p. 122', leaf: 159 }],
      unit: 'US1928.collect-advent-1',
    },
  ],
  'collect-the-second-sunday-in-advent': [
    {
      phrase: 1,
      verses: 'Rom 15:4',
      credits: [
        { work: 'bailey1', place: 'p. 123', leaf: 160 },
        { work: 'hatchett', place: 'p. 195' },
      ],
      unit: 'US1928.collect-advent-2',
    },
    {
      phrase: 7,
      verses: 'Col 1:27',
      credits: [{ work: 'shepherd', place: 'on Prayer Book p. 92' }],
      unit: 'US1928.collect-advent-2',
    },
  ],
  'collect-the-third-sunday-in-advent': [
    {
      phrase: 2,
      verses: '1 Cor 4:1',
      credits: [{ work: 'bailey1', place: 'p. 125', leaf: 162 }],
      unit: 'US1928.collect-advent-3',
    },
    {
      phrase: 3,
      verses: 'Luke 1:17',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, matched by wording' },
      ],
      unit: 'US1928.collect-advent-3',
    },
  ],
  'collect-the-fourth-sunday-in-advent': [
    {
      phrase: 1,
      verses: 'Ps 80:2',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book pp. 94-95' },
        { work: 'hatchett', place: 'p. 167' },
      ],
      unit: 'US1928.collect-advent-4',
    },
    {
      phrase: 2,
      verses: 'Heb 12:1',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book pp. 94-95' },
        { work: 'hatchett', place: 'p. 167' },
        { work: 'bailey1', place: 'p. 127', leaf: 164 },
      ],
      unit: 'US1928.collect-advent-4',
    },
  ],
  'collect-all-saints-day': [
    {
      phrase: 1,
      verses: '1 Cor 12:12-13; Col 1:18',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book pp. 256-257' },
        { work: 'bailey1', place: 'p. 262', leaf: 299 },
      ],
      unit: 'US1928.collect-all-saints',
    },
    {
      phrase: 3,
      verses: '1 Cor 2:9',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 256-257' }],
      unit: 'US1928.collect-all-saints',
    },
  ],
  'collect-the-annunciation-of-the-blessed-virgin-mary': [
    {
      phrase: 1,
      verses: 'Heb 13:9',
      credits: [{ work: 'blunt1871', place: 'p. 133', leaf: 280 }],
      unit: 'US1928.collect-annunciation',
    },
  ],
  'collect-the-ascension-day': [
    {
      phrase: 1,
      verses: 'Acts 1:9; Mark 16:19',
      credits: [{ work: 'bailey1', place: 'p. 177', leaf: 214 }],
      unit: 'US1928.collect-ascension-day',
    },
  ],
  'collect-the-first-day-of-lent': [
    {
      phrase: 1,
      verses: 'Wisd 11:23-26',
      credits: [{ work: 'blunt1871', place: 'p. 91', leaf: 238 }],
      unit: 'US1928.collect-ash-wednesday',
    },
    {
      phrase: 3,
      verses: 'Ezek 36:26',
      credits: [{ work: 'bailey1', place: 'p. 151', leaf: 188 }],
      unit: 'US1928.collect-ash-wednesday',
    },
  ],
  'prayer-113-the-communion-of-saints': [
    {
      words: 'in paradise',
      where: ['in paradise'],
      verses: 'Luke 23:43',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 268-269' }],
      unit: 'US1928.collect-at-the-burial-of-the-dead',
    },
    {
      words: 'who holdest all souls in life',
      where: ['all souls in life'],
      verses: 'Ps 66:9',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1928.collect-at-the-burial-of-the-dead',
    },
    {
      words: 'enter with them into thine unending joy',
      where: ['your unending joy', 'thine unending joy'],
      verses: 'Matt 25:21',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1928.collect-at-the-burial-of-the-dead',
    },
  ],
  'collect-the-nativity-of-our-lord': [
    {
      phrase: 1,
      verses: 'John 3:16',
      credits: [{ work: 'bailey1', place: 'p. 127', leaf: 164 }],
      unit: 'US1928.collect-christmas-1',
    },
    {
      phrase: 4,
      verses: 'Rom 8:15',
      credits: [{ work: 'bailey1', place: 'p. 128', leaf: 165 }],
      unit: 'US1928.collect-christmas-1',
    },
    {
      phrase: 5,
      verses: '2 Cor 4:16',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book p. 96' },
        { work: 'hatchett', place: 'pp. 168-169' },
      ],
      unit: 'US1928.collect-christmas-1',
    },
    {
      phrase: 5,
      verses: 'Tit 3:5',
      credits: [{ work: 'bailey1', place: 'p. 129', leaf: 166 }],
      unit: 'US1928.collect-christmas-1',
    },
    {
      phrase: 5,
      verses: 'Eph 3:16',
      credits: [{ work: 'hatchett', place: 'p. 169' }],
      unit: 'US1928.collect-christmas-day',
    },
  ],
  'collect-the-conversion-of-saint-paul': [
    {
      phrase: 1,
      verses: '2 Cor 4:6',
      credits: [{ work: 'bailey1', place: 'p. 231', leaf: 268 }],
      unit: 'US1928.collect-conversion-of-st-paul',
    },
    {
      phrase: 1,
      verses: 'Col 1:5-6',
      credits: [{ work: 'blunt1871', place: 'p. 131', leaf: 278 }],
      unit: 'US1928.collect-conversion-of-st-paul',
    },
  ],
  'collect-the-first-sunday-after-easter': [
    {
      phrase: 1,
      verses: 'John 3:16',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book pp. 170-171' },
        { work: 'hatchett', place: 'p. 181' },
        { work: 'bailey1', place: 'p. 170', leaf: 207 },
      ],
      unit: 'US1928.collect-easter-1',
    },
    {
      phrase: 2,
      verses: '1 Cor 5:7-8',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book pp. 170-171' },
        { work: 'hatchett', place: 'p. 181' },
        { work: 'bailey1', place: 'p. 170', leaf: 207 },
      ],
      unit: 'US1928.collect-easter-1',
    },
  ],
  'collect-the-second-sunday-after-easter': [
    {
      phrase: 1,
      verses: '2 Cor 5:21',
      credits: [{ work: 'bailey1', place: 'p. 171', leaf: 208 }],
      unit: 'US1928.collect-easter-2',
    },
  ],
  'collect-the-fourth-sunday-after-easter': [
    {
      phrase: 3,
      verses: 'Matt 6:21',
      credits: [{ work: 'bailey1', place: 'p. 175', leaf: 212 }],
      unit: 'US1928.collect-easter-4',
    },
  ],
  'collect-easter-day': [
    {
      phrase: 3,
      verses: 'Phil 2:13',
      credits: [{ work: 'bailey1', place: 'p. 169', leaf: 206 }],
      unit: 'US1928.collect-easter-day',
    },
  ],
  'collect-easter-even': [
    {
      phrase: 1,
      verses: 'Col 2:12',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 161-162' }],
      unit: 'US1928.collect-easter-even',
    },
  ],
  'collect-wednesday-of-easter-week': [
    {
      phrase: 1,
      verses: 'Luke 24:35',
      credits: [{ work: 'hatchett', place: 'p. 180' }],
      unit: 'US1928.collect-easter-monday',
    },
  ],
  'collect-the-epiphany': [
    {
      phrase: 1,
      verses: '1 Tim 3:16',
      credits: [{ work: 'bailey1', place: 'p. 136', leaf: 173 }],
      unit: 'US1928.collect-epiphany',
    },
    {
      phrase: 2,
      verses: '2 Cor 5:7',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book pp. 107-108' },
        { work: 'bailey1', place: 'p. 136', leaf: 173 },
        { work: 'hatchett', place: 'p. 170' },
      ],
      unit: 'US1928.collect-epiphany',
    },
  ],
  'collect-the-second-sunday-after-the-epiphany': [
    {
      phrase: 3,
      verses: 'John 14:27',
      credits: [{ work: 'bailey1', place: 'p. 139', leaf: 176 }],
      unit: 'US1928.collect-epiphany-2',
    },
  ],
  'collect-the-sixth-sunday-after-the-epiphany': [
    {
      phrase: 1,
      verses: '1 John 3:8; Heb 2:14',
      credits: [{ work: 'bailey1', place: 'p. 144', leaf: 181 }],
      unit: 'US1928.collect-epiphany-6',
    },
    {
      phrase: 4,
      verses: '1 John 3:3',
      credits: [{ work: 'bailey1', place: 'p. 145', leaf: 182 }],
      unit: 'US1928.collect-epiphany-6',
    },
    {
      phrase: 5,
      verses: 'Matt 24:30; 1 John 3:2',
      credits: [{ work: 'bailey1', place: 'p. 145', leaf: 182 }],
      unit: 'US1928.collect-epiphany-6',
    },
  ],
  'collect-good-friday-30': [
    {
      phrase: 2,
      verses: 'Ezek 33:11',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 156-157' }],
      unit: 'US1928.collect-good-friday-3',
    },
  ],
  'collect-the-innocents-day': [
    {
      phrase: 1,
      verses: 'Ps 8:2',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 102-103' }],
      unit: 'US1928.collect-holy-innocents',
    },
    {
      phrase: 3,
      verses: 'Col 3:5',
      credits: [{ work: 'bailey1', place: 'p. 132', leaf: 169 }],
      unit: 'US1928.collect-holy-innocents',
    },
    {
      phrase: 5,
      verses: 'Rev 2:10',
      credits: [{ work: 'bailey1', place: 'p. 133', leaf: 170 }],
      unit: 'US1928.collect-holy-innocents',
    },
  ],
  'collect-the-second-sunday-in-lent': [
    {
      phrase: 3,
      verses: 'Mark 7:21-23',
      credits: [{ work: 'bailey1', place: 'p. 155', leaf: 192 }],
      unit: 'US1928.collect-lent-2',
    },
  ],
  'collect-the-sunday-next-before-easter': [
    {
      phrase: 3,
      verses: 'Phil 2:8',
      credits: [{ work: 'bailey1', place: 'p. 159', leaf: 196 }],
      unit: 'US1928.collect-palm-sunday',
    },
  ],
  'collect-the-fifth-sunday-in-lent': [
    {
      phrase: 2,
      verses: '1 Thess 5:23',
      credits: [{ work: 'bailey1', place: 'p. 158', leaf: 195 }],
      unit: 'US1928.collect-passion-sunday',
    },
  ],
  'collect-the-presentation-of-christ-in-the-temple': [
    {
      phrase: 1,
      verses: 'Luke 2:22-30',
      credits: [
        { work: 'bailey1', place: 'p. 233', leaf: 270 },
        { work: 'blunt1871', place: 'p. 131', leaf: 278 },
      ],
      unit: 'US1928.collect-purification',
    },
    {
      phrase: 2,
      verses: 'Matt 5:8',
      credits: [
        { work: 'bailey1', place: 'p. 234', leaf: 271 },
        { work: 'blunt1871', place: 'p. 131', leaf: 278 },
      ],
      unit: 'US1928.collect-purification',
    },
    {
      phrase: 2,
      verses: 'Prov 20:9; Ps 51:10',
      credits: [{ work: 'bailey1', place: 'p. 234', leaf: 271 }],
      unit: 'US1928.collect-purification',
    },
    {
      phrase: 2,
      verses: 'Ps 24:3-4',
      credits: [
        { work: 'bailey1', place: 'p. 233', leaf: 270 },
        { work: 'blunt1871', place: 'p. 131', leaf: 278 },
      ],
      unit: 'US1928.collect-purification',
    },
  ],
  'collect-the-sunday-called-quinquagesima': [
    {
      phrase: 3,
      verses: 'Col 3:14; Eph 4:3',
      credits: [{ work: 'bailey1', place: 'p. 149', leaf: 186 }],
      unit: 'US1928.collect-quinquagesima',
    },
    {
      phrase: 4,
      verses: '1 John 3:14',
      credits: [{ work: 'bailey1', place: 'p. 149', leaf: 186 }],
      unit: 'US1928.collect-quinquagesima',
    },
  ],
  'collect-the-fifth-sunday-after-easter': [
    {
      phrase: 1,
      verses: '1 Chron 29:14',
      credits: [{ work: 'bailey1', place: 'p. 176', leaf: 213 }],
      unit: 'US1928.collect-rogation-sunday',
    },
  ],
  'collect-saint-bartholomew-the-apostle': [
    {
      phrase: 2,
      verses: '1 Cor 15:10-11; 1 Thess 2:13',
      credits: [{ work: 'bailey1', place: 'p. 252', leaf: 289 }],
      unit: 'US1928.collect-st-bartholomew',
    },
  ],
  'collect-saint-john-baptists-day': [
    {
      phrase: 5,
      verses: 'Eph 4:25; Prov 12:17',
      credits: [{ work: 'bailey1', place: 'p. 246', leaf: 283 }],
      unit: 'US1928.collect-st-john-baptist',
    },
    {
      phrase: 7,
      verses: '1 Pet 2:20',
      credits: [{ work: 'bailey1', place: 'p. 247', leaf: 284 }],
      unit: 'US1928.collect-st-john-baptist',
    },
  ],
  'collect-saint-marks-day': [
    {
      phrase: 2,
      verses: '2 Pet 1:12',
      credits: [{ work: 'bailey1', place: 'p. 239', leaf: 276 }],
      unit: 'US1928.collect-st-mark',
    },
  ],
  'collect-saint-matthew-the-apostle': [
    {
      phrase: 2,
      verses: 'Luke 12:15',
      credits: [{ work: 'bailey1', place: 'p. 253', leaf: 290 }],
      unit: 'US1928.collect-st-matthew',
    },
  ],
  'collect-saint-peters-day': [
    {
      phrase: 2,
      verses: 'John 21:15-17',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 244-245' }],
      unit: 'US1928.collect-st-peter',
    },
    {
      phrase: 5,
      verses: 'James 1:12',
      credits: [{ work: 'bailey1', place: 'p. 250', leaf: 287 }],
      unit: 'US1928.collect-st-peter',
    },
  ],
  'collect-saint-philip-and-saint-jamess-day': [
    {
      phrase: 1,
      verses: 'John 17:3',
      credits: [
        { work: 'bailey1', place: 'p. 240', leaf: 277 },
        { work: 'blunt1871', place: 'p. 135', leaf: 282 },
      ],
      unit: 'US1928.collect-st-philip-and-st-james',
    },
    {
      phrase: 3,
      verses: 'Luke 6:13-15',
      credits: [{ work: 'bailey1', place: 'p. 241', leaf: 278 }],
      unit: 'US1928.collect-st-philip-and-st-james',
    },
    {
      phrase: 4,
      verses: 'Matt 7:14',
      credits: [
        { work: 'bailey1', place: 'p. 241', leaf: 278 },
        { work: 'blunt1871', place: 'p. 135', leaf: 282 },
      ],
      unit: 'US1928.collect-st-philip-and-st-james',
    },
  ],
  'collect-saint-simon-and-saint-jude-apostles': [
    {
      phrase: 1,
      verses: 'Is 28:16',
      credits: [{ work: 'bailey1', place: 'p. 260', leaf: 297 }],
      unit: 'US1928.collect-st-simon-and-st-jude',
    },
    {
      phrase: 1,
      verses: 'Matt 21:42',
      credits: [{ work: 'blunt1871', place: 'p. 142', leaf: 289 }],
      unit: 'US1928.collect-st-simon-and-st-jude',
    },
    {
      phrase: 1,
      verses: 'Rev 21:14',
      credits: [
        { work: 'bailey1', place: 'p. 260', leaf: 297 },
        { work: 'blunt1871', place: 'p. 142', leaf: 289 },
      ],
      unit: 'US1928.collect-st-simon-and-st-jude',
    },
    {
      phrase: 2,
      verses: '1 Cor 1:10',
      credits: [
        { work: 'bailey1', place: 'p. 260', leaf: 297 },
        { work: 'blunt1871', place: 'p. 142', leaf: 289 },
      ],
      unit: 'US1928.collect-st-simon-and-st-jude',
    },
    {
      phrase: 3,
      verses: '1 Cor 3:16-17; 1 Pet 2:5',
      credits: [
        { work: 'bailey1', place: 'p. 261', leaf: 298 },
        { work: 'blunt1871', place: 'p. 142', leaf: 289 },
      ],
      unit: 'US1928.collect-st-simon-and-st-jude',
    },
    {
      phrase: 3,
      verses: 'Eph 2:21',
      credits: [{ work: 'bailey1', place: 'p. 261', leaf: 298 }],
      unit: 'US1928.collect-st-simon-and-st-jude',
    },
  ],
  'collect-saint-stephens-day': [
    {
      phrase: 2,
      verses: 'Acts 7:55-56',
      credits: [{ work: 'bailey1', place: 'p. 129', leaf: 166 }],
      unit: 'US1928.collect-st-stephen',
    },
    {
      phrase: 2,
      verses: 'Rom 8:18',
      credits: [{ work: 'bailey1', place: 'p. 130', leaf: 167 }],
      unit: 'US1928.collect-st-stephen',
    },
    {
      phrase: 3,
      verses: 'Matt 5:44; Rom 12:14; Heb 2:18',
      credits: [{ work: 'bailey1', place: 'p. 130', leaf: 167 }],
      unit: 'US1928.collect-st-stephen',
    },
  ],
  'collect-saint-thomas-the-apostle': [
    {
      phrase: 1,
      verses: 'John 20:24-31',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book pp. 228-229' },
        { work: 'bailey1', place: 'p. 229', leaf: 266 },
      ],
      unit: 'US1928.collect-st-thomas',
    },
    {
      phrase: 2,
      verses: 'John 3:18',
      credits: [{ work: 'bailey1', place: 'p. 230', leaf: 267 }],
      unit: 'US1928.collect-st-thomas',
    },
  ],
  'collect-sunday-after-ascension-day': [
    {
      phrase: 1,
      verses: 'Ps 24:7-10',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book p. 179' },
        { work: 'bailey1', place: 'p. 179', leaf: 216 },
      ],
      unit: 'US1928.collect-sunday-after-ascension',
    },
  ],
  'collect-the-twenty-fifth-sunday-after-trinity': [
    {
      phrase: 1,
      verses: '2 Pet 1:13',
      credits: [
        { work: 'bailey1', place: 'p. 226', leaf: 263 },
        { work: 'blunt1871', place: 'p. 128', leaf: 275 },
      ],
      unit: 'US1928.collect-sunday-next-before-advent',
    },
  ],
  'collect-the-transfiguration': [
    {
      words: 'behold the King in his beauty',
      where: ['the king in his beauty'],
      verses: 'Luke 9:30-31',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 247-249' }],
      unit: 'US1928.collect-transfiguration',
    },
    {
      words: 'in raiment white and glistering',
      where: ['white and glistening', 'white and glistering'],
      verses: 'Luke 9:29',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1928.collect-transfiguration',
    },
    {
      words: 'behold the King in his beauty',
      where: ['the king in his beauty'],
      verses: 'Is 33:17',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1928.collect-transfiguration',
    },
  ],
  'collect-the-first-sunday-after-trinity': [
    {
      phrase: 1,
      verses: 'Ps 5:11; 9:10',
      credits: [{ work: 'bailey1', place: 'p. 184', leaf: 221 }],
      unit: 'US1928.collect-trinity-1',
    },
    {
      phrase: 3,
      verses: 'John 15:5',
      credits: [{ work: 'bailey1', place: 'p. 185', leaf: 222 }],
      unit: 'US1928.collect-trinity-1',
    },
    {
      phrase: 4,
      verses: 'Heb 4:16; 1 John 3:22',
      credits: [{ work: 'bailey1', place: 'p. 185', leaf: 222 }],
      unit: 'US1928.collect-trinity-1',
    },
  ],
  'collect-the-tenth-sunday-after-trinity': [
    {
      phrase: 1,
      verses: '1 Pet 3:12',
      credits: [
        { work: 'bailey1', place: 'p. 201', leaf: 238 },
        { work: 'blunt1871', place: 'p. 120', leaf: 267 },
      ],
      unit: 'US1928.collect-trinity-10',
    },
    {
      phrase: 1,
      verses: 'Neh 1:11',
      credits: [{ work: 'bailey1', place: 'p. 201', leaf: 238 }],
      unit: 'US1928.collect-trinity-10',
    },
    {
      phrase: 2,
      verses: '1 John 5:14',
      credits: [{ work: 'bailey1', place: 'p. 202', leaf: 239 }],
      unit: 'US1928.collect-trinity-10',
    },
  ],
  'collect-the-eleventh-sunday-after-trinity': [
    {
      phrase: 2,
      verses: 'Eph 4:7',
      credits: [
        { work: 'bailey1', place: 'p. 203', leaf: 240 },
        { work: 'blunt1871', place: 'p. 121', leaf: 268 },
      ],
      unit: 'US1928.collect-trinity-11',
    },
    {
      phrase: 3,
      verses: 'Matt 6:20',
      credits: [
        { work: 'bailey1', place: 'p. 203', leaf: 240 },
        { work: 'blunt1871', place: 'p. 121', leaf: 268 },
      ],
      unit: 'US1928.collect-trinity-11',
    },
  ],
  'collect-the-twelfth-sunday-after-trinity': [
    {
      phrase: 5,
      verses: 'Matt 7:11',
      credits: [{ work: 'bailey1', place: 'p. 206', leaf: 243 }],
      unit: 'US1928.collect-trinity-12',
    },
  ],
  'collect-the-thirteenth-sunday-after-trinity': [
    {
      phrase: 1,
      verses: 'James 1:17',
      credits: [{ work: 'bailey1', place: 'p. 206', leaf: 243 }],
      unit: 'US1928.collect-trinity-13',
    },
  ],
  'collect-the-fourteenth-sunday-after-trinity': [
    {
      phrase: 1,
      verses: 'Luke 17:5',
      credits: [{ work: 'blunt1871', place: 'p. 122', leaf: 269 }],
      unit: 'US1928.collect-trinity-14',
    },
  ],
  'collect-the-fifteenth-sunday-after-trinity': [
    {
      phrase: 2,
      verses: '1 Cor 10:12',
      credits: [{ work: 'bailey1', place: 'p. 209', leaf: 246 }],
      unit: 'US1928.collect-trinity-15',
    },
  ],
  'collect-the-sixteenth-sunday-after-trinity': [
    {
      phrase: 1,
      verses: 'Eph 5:25-27',
      credits: [{ work: 'bailey1', place: 'p. 211', leaf: 248 }],
      unit: 'US1928.collect-trinity-16',
    },
  ],
  'collect-the-seventeenth-sunday-after-trinity': [
    {
      phrase: 1,
      verses: 'Ps 23:6; 59:10',
      credits: [{ work: 'bailey1', place: 'p. 213', leaf: 250 }],
      unit: 'US1928.collect-trinity-17',
    },
  ],
  'collect-the-eighteenth-sunday-after-trinity': [
    {
      phrase: 1,
      verses: 'Eph 6:11-13',
      credits: [
        { work: 'bailey1', place: 'p. 214', leaf: 251 },
        { work: 'blunt1871', place: 'p. 124', leaf: 271 },
      ],
      unit: 'US1928.collect-trinity-18',
    },
    {
      phrase: 2,
      verses: 'Matt 5:8',
      credits: [
        { work: 'bailey1', place: 'p. 215', leaf: 252 },
        { work: 'blunt1871', place: 'p. 124', leaf: 271 },
      ],
      unit: 'US1928.collect-trinity-18',
    },
  ],
  'collect-the-nineteenth-sunday-after-trinity': [
    {
      phrase: 2,
      verses: '2 Thess 3:5',
      credits: [{ work: 'bailey1', place: 'p. 216', leaf: 253 }],
      unit: 'US1928.collect-trinity-19',
    },
  ],
  'collect-the-second-sunday-after-trinity': [
    {
      phrase: 3,
      verses: 'Deut 10:12; Ps 111:9',
      credits: [
        { work: 'bailey1', place: 'p. 187', leaf: 224 },
        { work: 'blunt1871', place: 'p. 116', leaf: 263 },
      ],
      unit: 'US1928.collect-trinity-2',
    },
  ],
  'collect-the-twenty-first-sunday-after-trinity': [
    {
      phrase: 2,
      verses: '1 John 1:7',
      credits: [{ work: 'bailey1', place: 'p. 219', leaf: 256 }],
      unit: 'US1928.collect-trinity-21',
    },
  ],
  'absolution-lay': [
    {
      phrase: 2,
      verses: '1 John 1:7',
      credits: [{ work: 'bailey1', place: 'p. 219', leaf: 256 }],
      unit: 'US1928.collect-trinity-21',
    },
  ],
  'collect-the-twenty-third-sunday-after-trinity': [
    {
      phrase: 1,
      verses: 'Jer 16:19',
      credits: [{ work: 'bailey1', place: 'p. 222', leaf: 259 }],
      unit: 'US1928.collect-trinity-23',
    },
  ],
  'collect-the-third-sunday-after-trinity': [
    {
      phrase: 2,
      verses: 'Rom 10:1',
      credits: [{ work: 'bailey1', place: 'p. 188', leaf: 225 }],
      unit: 'US1928.collect-trinity-3',
    },
  ],
  'collect-the-sixth-sunday-after-trinity': [
    {
      phrase: 1,
      verses: '1 Cor 2:9',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book p. 197' },
        { work: 'hatchett', place: 'p. 182' },
      ],
      unit: 'US1928.collect-trinity-6',
    },
    {
      phrase: 1,
      verses: 'Is 64:4',
      credits: [{ work: 'shepherd', place: 'on Prayer Book p. 197' }],
      unit: 'US1928.collect-trinity-6',
    },
    {
      phrase: 2,
      verses: '1 John 4:19',
      credits: [{ work: 'hatchett', place: 'p. 182' }],
      unit: 'US1928.collect-trinity-6',
    },
    {
      phrase: 2,
      verses: 'Rom 5:5',
      credits: [{ work: 'bailey1', place: 'p. 194', leaf: 231 }],
      unit: 'US1928.collect-trinity-6',
    },
  ],
  'collect-the-seventh-sunday-after-trinity': [
    {
      phrase: 1,
      verses: '2 Chron 20:6',
      credits: [
        { work: 'bailey1', place: 'p. 195', leaf: 232 },
        { work: 'blunt1871', place: 'p. 119', leaf: 266 },
      ],
      unit: 'US1928.collect-trinity-7',
    },
    {
      phrase: 2,
      verses: 'James 1:17',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book pp. 198-199' },
        { work: 'bailey1', place: 'p. 195', leaf: 232 },
        { work: 'hatchett', place: 'p. 191' },
      ],
      unit: 'US1928.collect-trinity-7',
    },
    {
      phrase: 2,
      verses: 'Matt 7:11',
      credits: [
        { work: 'bailey1', place: 'p. 195', leaf: 232 },
        { work: 'blunt1871', place: 'p. 119', leaf: 266 },
      ],
      unit: 'US1928.collect-trinity-7',
    },
    {
      phrase: 3,
      verses: 'Ps 5:11; Rom 5:5',
      credits: [{ work: 'bailey1', place: 'p. 196', leaf: 233 }],
      unit: 'US1928.collect-trinity-7',
    },
  ],
  'collect-the-ninth-sunday-after-trinity': [
    {
      phrase: 1,
      verses: 'Phil 4:8',
      credits: [{ work: 'bailey1', place: 'p. 199', leaf: 236 }],
      unit: 'US1928.collect-trinity-9',
    },
    {
      phrase: 2,
      verses: 'John 15:5',
      credits: [{ work: 'bailey1', place: 'p. 200', leaf: 237 }],
      unit: 'US1928.collect-trinity-9',
    },
  ],
  'collect-trinity-sunday': [
    {
      phrase: 1,
      verses: 'Tit 1:1',
      credits: [{ work: 'bailey1', place: 'p. 182', leaf: 219 }],
      unit: 'US1928.collect-trinity-sunday',
    },
  ],
  'collect-tuesday-of-holy-week': [
    {
      words: 'gave his back to the smiters and hid not his face from shame',
      where: [
        'his face from shame and spitting',
        'his face from shame',
        'not his face from shame',
      ],
      verses: 'Is 50:6',
      credits: [{ work: 'hatchett', place: 'p. 177' }],
      unit: 'US1928.collect-tuesday-before-easter',
    },
    {
      words:
        'the sufferings of the present time, in full assurance of the glory that shall be revealed',
      where: ['that shall be revealed'],
      verses: 'Rom 8:18',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book pp. 144-147' },
        { work: 'hatchett', place: 'p. 177' },
      ],
      unit: 'US1928.collect-tuesday-before-easter',
    },
  ],
  'collect-whit-sunday': [
    {
      phrase: 1,
      verses: 'John 14:26',
      credits: [{ work: 'bailey1', place: 'p. 180', leaf: 217 }],
      unit: 'US1928.collect-whitsunday',
    },
    {
      phrase: 2,
      verses: '1 Cor 12:8',
      credits: [{ work: 'bailey1', place: 'p. 181', leaf: 218 }],
      unit: 'US1928.collect-whitsunday',
    },
    {
      phrase: 3,
      verses: 'Acts 9:31',
      credits: [{ work: 'bailey1', place: 'p. 182', leaf: 219 }],
      unit: 'US1928.collect-whitsunday',
    },
  ],
  'evening-peace': [
    {
      phrase: 4,
      verses: 'John 14:27',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book p. 31' },
        { work: 'hatchett', place: 'p. 142' },
      ],
      unit: 'US1928.ep-collect-for-peace',
    },
    {
      phrase: 5,
      verses: 'Deut 5:29',
      credits: [{ work: 'bailey1', place: 'p. 38', leaf: 75 }],
      unit: 'US1928.ep-collect-for-peace',
    },
  ],
  suffrages: [
    {
      words: 'Let your way be known upon earth',
      verses: 'Ps 67:2',
      credits: [{ work: 'hatchett', place: 'p. 124' }],
      unit: 'US1979.rite-two.mp-suffrages',
    },
    {
      words: 'Let not the needy, O Lord, be forgotten',
      verses: 'Ps 9:18',
      credits: [{ work: 'hatchett', place: 'p. 124' }],
      unit: 'US1979.rite-two.mp-suffrages',
    },
    {
      phrase: 1,
      verses: 'Ps 85:7',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book pp. 30-31' },
        { work: 'hatchett', place: 'p. 124' },
      ],
      unit: 'US1928.ep-suffrages',
    },
    {
      phrase: 3,
      verses: 'Ps 20:9',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 30-31' }],
      unit: 'US1928.ep-suffrages',
    },
    {
      phrase: 5,
      verses: 'Ps 28:9',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 30-31' }],
      unit: 'US1928.ep-suffrages',
    },
    {
      phrase: 6,
      verses: 'Ps 122:7',
      credits: [{ work: 'hatchett', place: 'p. 124' }],
      unit: 'US1979.rite-two.mp-suffrages',
    },
    {
      phrase: 7,
      verses: 'Ps 4:8',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book pp. 30-31' },
        { work: 'hatchett', place: 'p. 124' },
      ],
      unit: 'US1928.ep-suffrages',
    },
  ],
  'prayer-54-for-the-absent': [
    {
      words: 'reacheth to the uttermost parts of the earth',
      where: ['ends of the earth', 'uttermost parts of the earth'],
      verses: 'Ps 139:7-10',
      credits: [{ work: 'hatchett', place: 'p. 566' }],
      unit: 'US1928.fam-absent',
    },
  ],
  'prayer-68-for-a-child-or-for-a-birthday': [
    {
      words: 'thy peace which passeth understanding',
      where: ['passes understanding', 'passeth understanding'],
      verses: 'Phil 4:7',
      credits: [{ work: 'hatchett', place: 'p. 566' }],
      unit: 'US1928.fam-birthday',
    },
  ],
  'prayer-66-for-the-care-of-children': [
    {
      words:
        'love whatsoever things are true and pure and lovely and of good report',
      where: ['of good report'],
      verses: 'Phil 4:8',
      credits: [{ work: 'hatchett', place: 'p. 565' }],
      unit: 'US1928.fam-children',
    },
  ],
  'prayer-65-for-families': [
    {
      words: 'who settest the solitary in families',
      where: ['solitary in families'],
      verses: 'Ps 68:6',
      credits: [{ work: 'hatchett', place: 'p. 565' }],
      unit: 'US1928.fam-families-of-the-land',
    },
    {
      words: 'every root of bitterness',
      where: ['root of bitterness'],
      verses: 'Heb 12:15',
      credits: [{ work: 'hatchett', place: 'p. 565' }],
      unit: 'US1928.fam-families-of-the-land',
    },
    {
      words: 'the desire of vain-glory',
      where: ['desire of vainglory'],
      verses: 'Gal 5:26',
      credits: [{ work: 'hatchett', place: 'p. 565' }],
      unit: 'US1928.fam-families-of-the-land',
    },
    {
      words:
        'Fill them with faith, virtue, knowledge, temperance, patience, godliness',
      where: ['patience and true godliness', 'patience and godliness'],
      verses: '2 Pet 1:5-6',
      credits: [{ work: 'hatchett', place: 'p. 565' }],
      unit: 'US1928.fam-families-of-the-land',
    },
    {
      words: 'have been made one flesh',
      where: ['made one flesh'],
      verses: 'Gen 2:24',
      credits: [{ work: 'hatchett', place: 'p. 565' }],
      unit: 'US1928.fam-families-of-the-land',
    },
    {
      words:
        'turn the heart of the fathers to the children, and the heart of the children to the',
      where: ['children to their parents', 'children to the fathers'],
      verses: 'Mal 4:6',
      credits: [{ work: 'hatchett', place: 'p. 565' }],
      unit: 'US1928.fam-families-of-the-land',
    },
    {
      words: 'be kindly affectioned one to another',
      where: [
        'bonds of loving kindness',
        'kindly affectioned with brotherly love',
      ],
      verses: 'Rom 12:10',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, matched by wording' },
      ],
      unit: 'US1979.fam-families-of-the-land',
    },
  ],
  'prayer-77-for-guidance': [
    {
      words: 'by whom the meek are guided in judgment',
      where: ['guided in judgment'],
      verses: 'Ps 25:9',
      credits: [{ work: 'hatchett', place: 'p. 568' }],
      unit: 'US1928.fam-guidance',
    },
    {
      words: 'the Spirit of Wisdom',
      where: ['spirit of wisdom'],
      verses: 'Is 11:2',
      credits: [{ work: 'hatchett', place: 'p. 568' }],
      unit: 'US1928.fam-guidance',
    },
    {
      words: 'in thy light we may see light',
      where: ['we may see light'],
      verses: 'Ps 36:9',
      credits: [{ work: 'hatchett', place: 'p. 568' }],
      unit: 'US1928.fam-guidance',
    },
    {
      words: 'in thy straight path may not stumble',
      where: ['may not stumble'],
      verses: 'Jer 31:9',
      credits: [{ work: 'hatchett', place: 'p. 568' }],
      unit: 'US1928.fam-guidance',
    },
    {
      words: 'light riseth up in darkness for the godly',
      where: ['darkness for the godly'],
      verses: 'Ps 112:4',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1928.fam-guidance',
    },
  ],
  'prayer-21-for-joy-in-gods-creation': [
    {
      words: 'for the sake of him by whom all things were made',
      where: ['all things were made'],
      verses: 'Col 1:16',
      credits: [{ work: 'hatchett', place: 'p. 556' }],
      unit: 'US1928.fam-joy-in-creation',
    },
  ],
  'prayer-82-for-quiet-confidence': [
    {
      words:
        'in returning and rest we shall be saved, in quietness and in confidence shall be our strength',
      where: ['be our strength'],
      verses: 'Is 30:15',
      credits: [{ work: 'hatchett', place: 'p. 568' }],
      unit: 'US1928.fam-quiet-confidence',
    },
    {
      words: 'be still and know that thou art God',
      where: ['that thou art god'],
      verses: 'Ps 46:10',
      credits: [{ work: 'hatchett', place: 'p. 568' }],
      unit: 'US1928.fam-quiet-confidence',
    },
  ],
  'prayer-5-for-the-spirit-of-prayer': [
    {
      words: 'the spirit of grace and of supplication',
      where: ['and of supplication'],
      verses: 'Zech 12:10',
      credits: [{ work: 'hatchett', place: 'p. 569' }],
      unit: 'US1928.fam-spirit-of-prayer',
    },
    {
      words: 'worship thee in spirit and in truth',
      where: ['in spirit and in truth'],
      verses: 'John 4:23',
      credits: [{ work: 'hatchett', place: 'p. 569' }],
      unit: 'US1928.fam-spirit-of-prayer',
    },
  ],
  'prayer-80-for-trustfulness-in-times-of-worry-and-anxiety': [
    {
      phrase: 1,
      verses: '1 Tim 2:1; Phil 3:8; 1 Pet 5:7',
      credits: [{ work: 'hatchett', place: 'p. 172' }],
      unit: 'US1928.fam-trustfulness',
    },
  ],
  'gloria-in-excelsis': [
    {
      phrase: 1,
      verses: 'Luke 2:14',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book p. 84' },
        { work: 'bailey1', place: 'p. 329', leaf: 366 },
      ],
      unit: 'US1928.gloria-in-excelsis',
    },
    {
      phrase: 5,
      verses: 'Phil 2:11',
      credits: [{ work: 'shepherd', place: 'on Prayer Book p. 84' }],
      unit: 'US1928.gloria-in-excelsis',
    },
  ],
  litany: [
    {
      words: 'send forth labourers into thy harvest',
      where: ['laborers into your harvest', 'laborers into thy harvest'],
      verses: 'Luke 10:2',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 55-57' }],
      unit: 'US1928.litany',
    },
    {
      phrase: 5,
      verses: 'Tob 3:3; Joel 2:17',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book p. 54' },
        { work: 'hatchett', place: 'p. 156' },
      ],
      unit: 'US1928.litany',
    },
    {
      phrase: 6,
      verses: 'Eph 6:12',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 54-55' }],
      unit: 'US1928.litany',
    },
    {
      phrase: 26,
      verses: '1 Thess 5:14; Rom 16:20',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 55-57' }],
      unit: 'US1928.litany',
    },
    {
      phrase: 31,
      verses: 'Mark 11:25; Matt 6:15',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 57-58' }],
      unit: 'US1928.litany',
    },
  ],
  supplication: [
    {
      phrase: 9,
      verses: 'Ps 33:22',
      credits: [{ work: 'hatchett', place: 'p. 161' }],
      unit: 'US1979.litany-let-thy-mercy',
    },
    {
      phrase: 13,
      verses: 'Luke 1:74-75',
      credits: [{ work: 'bailey1', place: 'p. 76', leaf: 113 }],
      unit: 'US1928.litany-we-humbly-beseech-thee',
    },
  ],
  'lords-prayer': [
    {
      phrase: 1,
      verses: 'Matt 6:9-13',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book pp. 57-58' },
        { work: 'lexorandi', place: 'AI-generated, matched by wording' },
      ],
      unit: 'US1928.lords-prayer-11',
    },
    {
      phrase: 1,
      verses: 'Luke 11:2-4',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 57-58' }],
      unit: 'US1928.lords-prayer-12',
    },
  ],
  'absolution-long': [
    {
      phrase: 2,
      verses: 'Ezek 33:11',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book pp. 6-7' },
        { work: 'blunt1871', place: 'p. 4', leaf: 151 },
        { work: 'hatchett', place: 'p. 222' },
      ],
      unit: 'US1928.mp-absolution',
    },
  ],
  'collect-grace': [
    {
      phrase: 1,
      verses: 'Matt 23:9',
      credits: [{ work: 'bailey1', place: 'p. 27', leaf: 64 }],
      unit: 'US1928.mp-collect-for-grace',
    },
    {
      phrase: 4,
      verses: 'Ps 106:8',
      credits: [{ work: 'bailey1', place: 'p. 28', leaf: 65 }],
      unit: 'US1928.mp-collect-for-grace',
    },
  ],
  'collect-peace': [
    {
      phrase: 3,
      verses: '1 John 5:20',
      credits: [{ work: 'bailey1', place: 'p. 26', leaf: 63 }],
      unit: 'US1928.mp-collect-for-peace',
    },
    {
      phrase: 3,
      verses: 'John 17:3',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book p. 17' },
        { work: 'blunt1871', place: 'p. 23', leaf: 170 },
        { work: 'hatchett', place: 'p. 126' },
      ],
      unit: 'US1928.mp-collect-for-peace',
    },
    {
      phrase: 5,
      verses: 'Ps 143:12',
      credits: [{ work: 'bailey1', place: 'p. 27', leaf: 64 }],
      unit: 'US1928.mp-collect-for-peace',
    },
    {
      phrase: 6,
      verses: 'Phil 1:28',
      credits: [{ work: 'shepherd', place: 'on Prayer Book p. 17' }],
      unit: 'US1928.mp-collect-for-peace',
    },
  ],
  confession: [
    {
      phrase: 2,
      verses: '1 Pet 2:25; Is 53:6; Ps 119:176',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book pp. 5-6' },
        { work: 'bailey1', place: 'p. 5', leaf: 42 },
      ],
      unit: 'US1928.mp-general-confession',
    },
    {
      phrase: 4,
      verses: '2 Chron 28:13',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book pp. 5-6' },
        { work: 'bailey1', place: 'p. 6', leaf: 43 },
      ],
      unit: 'US1928.mp-general-confession',
    },
    {
      phrase: 5,
      verses: 'Matt 23:23',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book pp. 5-6' },
        { work: 'bailey1', place: 'p. 6', leaf: 43 },
      ],
      unit: 'US1928.mp-general-confession',
    },
    {
      phrase: 7,
      verses: 'Ps 38:3',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book pp. 5-6' },
        { work: 'bailey1', place: 'p. 7', leaf: 44 },
      ],
      unit: 'US1928.mp-general-confession',
    },
    {
      phrase: 8,
      verses: 'Luke 18:13; Ps 51:1',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book pp. 5-6' },
        { work: 'bailey1', place: 'p. 7', leaf: 44 },
      ],
      unit: 'US1928.mp-general-confession',
    },
    {
      phrase: 9,
      verses: 'Neh 13:22',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 5-6' }],
      unit: 'US1928.mp-general-confession',
    },
    {
      phrase: 10,
      verses: 'Ps 51:12',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book pp. 5-6' },
        { work: 'bailey1', place: 'p. 7', leaf: 44 },
      ],
      unit: 'US1928.mp-general-confession',
    },
    {
      phrase: 11,
      verses: 'Rom 15:8',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 5-6' }],
      unit: 'US1928.mp-general-confession',
    },
    {
      phrase: 12,
      verses: '1 John 2:12',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book pp. 5-6' },
        { work: 'bailey1', place: 'p. 8', leaf: 45 },
      ],
      unit: 'US1928.mp-general-confession',
    },
    {
      phrase: 12,
      verses: 'Tit 2:11-12',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 5-6' }],
      unit: 'US1928.mp-general-confession',
    },
  ],
  'general-thanksgiving': [
    {
      phrase: 1,
      verses: '2 Cor 1:3; 1 Thess 5:18',
      credits: [{ work: 'bailey1', place: 'p. 103', leaf: 140 }],
      unit: 'US1928.mp-general-thanksgiving',
    },
    {
      phrase: 2,
      verses: 'Rev 4:10-11',
      credits: [{ work: 'bailey1', place: 'p. 104', leaf: 141 }],
      unit: 'US1928.mp-general-thanksgiving',
    },
    {
      phrase: 4,
      verses: 'Ps 103:2-5',
      credits: [{ work: 'bailey1', place: 'p. 104', leaf: 141 }],
      unit: 'US1928.mp-general-thanksgiving',
    },
    {
      phrase: 5,
      verses: 'Rev 1:5-6',
      credits: [{ work: 'bailey1', place: 'p. 105', leaf: 142 }],
      unit: 'US1928.mp-general-thanksgiving',
    },
    {
      phrase: 7,
      verses: 'Rom 5:1-2',
      credits: [{ work: 'bailey1', place: 'p. 106', leaf: 143 }],
      unit: 'US1928.mp-general-thanksgiving',
    },
    {
      phrase: 8,
      verses: 'Ps 9:1',
      credits: [{ work: 'bailey1', place: 'p. 106', leaf: 143 }],
      unit: 'US1928.mp-general-thanksgiving',
    },
    {
      phrase: 9,
      verses: 'Ps 51:15; Luke 1:75',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book p. 19' },
        { work: 'hatchett', place: 'p. 130' },
      ],
      unit: 'US1928.mp-general-thanksgiving',
    },
    {
      phrase: 9,
      verses: 'Eph 4:24; Rom 16:27',
      credits: [{ work: 'bailey1', place: 'p. 107', leaf: 144 }],
      unit: 'US1928.mp-general-thanksgiving',
    },
  ],
  preces: [
    {
      phrase: 1,
      verses: 'Ps 51:15',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book pp. 7-8' },
        { work: 'hatchett', place: 'p. 102' },
      ],
      unit: 'US1928.mp-opening-versicles',
    },
    {
      phrase: 2,
      verses: 'Ps 70:1',
      credits: [{ work: 'hatchett', place: 'p. 132' }],
      unit: 'US1979.do-make-speed-to-save-us',
    },
  ],
  'prayer-40-for-all-sorts-and-conditions-of-men': [
    {
      phrase: 4,
      verses: 'Acts 11:26',
      credits: [{ work: 'bailey1', place: 'p. 100', leaf: 137 }],
      unit: 'US1928.mp-prayer-for-all-conditions',
    },
    {
      phrase: 4,
      verses: 'John 16:13',
      credits: [{ work: 'hatchett', place: 'p. 556' }],
      unit: 'US1928.mp-prayer-for-all-conditions',
    },
    {
      phrase: 7,
      verses: 'Ps 107:17-19; 34:19',
      credits: [{ work: 'bailey1', place: 'p. 102', leaf: 139 }],
      unit: 'US1928.mp-prayer-for-all-conditions',
    },
  ],
  'clergy-and-people': [
    {
      phrase: 1,
      verses: 'James 1:17',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book p. 18' },
        { work: 'hatchett', place: 'p. 558' },
      ],
      unit: 'US1928.mp-prayer-for-clergy-and-people',
    },
    {
      phrase: 5,
      verses: 'Deut 33:28; Hos 14:5; Ps 133:3',
      credits: [{ work: 'shepherd', place: 'on Prayer Book p. 18' }],
      unit: 'US1928.mp-prayer-for-clergy-and-people',
    },
  ],
  'prayer-37-for-the-president-and-all-in-civil-authority': [
    {
      words: 'O LORD our Governor, whose glory is in all the world',
      where: ['all the world'],
      verses: 'Ps 8:1',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book p. 18' },
        { work: 'hatchett', place: 'p. 560' },
      ],
      unit: 'US1928.mp-prayer-for-the-president-alt',
    },
    {
      words: 'wisdom and strength to know and to do thy will',
      where: ['to do your will', 'to do thy will'],
      verses: 'Is 11:2',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book p. 18' },
        { work: 'hatchett', place: 'p. 560' },
      ],
      unit: 'US1928.mp-prayer-for-the-president-alt',
    },
  ],
  chrysostom: [
    {
      phrase: 2,
      verses: 'Acts 1:14; 2:1',
      credits: [{ work: 'shepherd', place: 'on Prayer Book p. 20' }],
      unit: 'US1928.prayer-of-st-chrysostom',
    },
    {
      phrase: 3,
      verses: 'Acts 12:12',
      credits: [{ work: 'bailey1', place: 'p. 36', leaf: 73 }],
      unit: 'US1928.prayer-of-st-chrysostom',
    },
    {
      phrase: 3,
      verses: 'Matt 18:19-20',
      credits: [{ work: 'shepherd', place: 'on Prayer Book p. 20' }],
      unit: 'US1928.prayer-of-st-chrysostom',
    },
    {
      phrase: 4,
      verses: 'Ps 145:18-19',
      credits: [{ work: 'bailey1', place: 'p. 36', leaf: 73 }],
      unit: 'US1928.prayer-of-st-chrysostom',
    },
    {
      phrase: 6,
      verses: 'Rom 6:22-23',
      credits: [{ work: 'bailey1', place: 'p. 37', leaf: 74 }],
      unit: 'US1928.prayer-of-st-chrysostom',
    },
    {
      phrase: 6,
      verses: 'Luke 18:30',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, matched by wording' },
      ],
      unit: 'US1928.prayer-of-st-chrysostom',
    },
  ],
  'prayer-45-for-those-who-serve-others': [
    {
      words: 'laid down his life for us',
      where: ['his life for us'],
      verses: '1 John 3:16',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, matched by wording' },
      ],
      unit: 'US1928.pt-christian-service',
    },
    {
      phrase: 1,
      verses: 'Mark 10:45',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book p. 43' },
        { work: 'hatchett', place: 'p. 215' },
      ],
      unit: 'US1928.pt-christian-service',
    },
  ],
  'prayer-7-for-a-provincial-or-diocesan-convention-or-synod': [
    {
      words:
        'by thy Holy Spirit didst preside in the Council of the blessed Apostles',
      where: ['council of the blessed apostles'],
      verses: 'Acts 15:28',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 36-37' }],
      unit: 'US1928.pt-convention',
    },
    {
      words:
        'hast promised, through thy Son Jesus Christ, to be with thy Church to the end of the world',
      where: ['end of the world'],
      verses: 'Matt 28:19-20',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 36-37' }],
      unit: 'US1928.pt-convention',
    },
    {
      words: 'the whole of thy dispersed sheep, being gathered into one fold',
      where: ['into one fold'],
      verses: 'John 10:16',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 36-37' }],
      unit: 'US1928.pt-convention',
    },
  ],
  'prayer-29-for-courts-of-justice': [
    {
      words: 'who sittest in the throne judging right',
      where: ['giving righteous judgment', 'the throne judging right'],
      verses: 'Ps 9:4',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 35-36' }],
      unit: 'US1928.pt-courts-of-justice',
    },
    {
      words: 'the spirit of wisdom and understanding',
      where: ['wisdom and understanding'],
      verses: 'Is 11:2',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, matched by wording' },
      ],
      unit: 'US1928.pt-courts-of-justice',
    },
  ],
  'prayer-23-for-the-harvest-of-lands-and-waters': [
    {
      words:
        'who openest thine hand and fillest all things living with plenteousness',
      where: ['living things with plenteousness', 'living with plenteousness'],
      verses: 'Ps 104:28; 145:16',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 39-40' }],
      unit: 'US1928.pt-fruitful-seasons-alt',
    },
    {
      words: 'Let thy breath go forth that it may renew the face of the earth',
      where: ['renew the face of the earth'],
      verses: 'Ps 104:30',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 39-40' }],
      unit: 'US1928.pt-fruitful-seasons-alt',
    },
    {
      words: 'Show thy loving-kindness, that our land may give her increase',
      where: ['yield its increase', 'bring forth her increase'],
      verses: 'Ps 85:12',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 39-40' }],
      unit: 'US1928.pt-fruitful-seasons-alt',
    },
    {
      words: 'that the poor and needy may give thanks unto thy Name',
      where: ['thanks to your name', 'thanks unto thy name'],
      verses: 'Ps 74:21',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 39-40' }],
      unit: 'US1928.pt-fruitful-seasons-alt',
    },
  ],
  'prayer-in-time-of-great-sickness-and-mortality': [
    {
      words: 'apply our hearts unto that heavenly wisdom',
      where: ['that heavenly wisdom'],
      verses: 'Ps 90:12',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 44-45' }],
      unit: 'US1928.pt-great-sickness',
    },
  ],
  'mission-peoples': [
    {
      words: 'may seek after thee and find thee',
      where: ['you and find you', 'thee and find thee'],
      verses: 'Acts 17:27',
      credits: [{ work: 'shepherd', place: 'on Prayer Book p. 38' }],
      unit: 'US1928.pt-missions',
    },
    {
      phrase: 1,
      verses: 'Acts 17:26; Eph 2:17; Joel 2:28',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book p. 38' },
        { work: 'hatchett', place: 'p. 128' },
      ],
      unit: 'US1928.pt-missions',
    },
    {
      phrase: 1,
      verses: 'Is 57:19; Acts 2:17',
      credits: [{ work: 'shepherd', place: 'on Prayer Book p. 38' }],
      unit: 'US1928.pt-missions',
    },
  ],
  'collect-ember-days': [
    {
      phrase: 1,
      verses: 'Matt 7:11',
      credits: [{ work: 'bailey1', place: 'p. 92', leaf: 129 }],
      unit: 'US1928.pt-ordination-candidates-alt',
    },
  ],
  'prayer-58-for-a-person-in-trouble-or-bereavement': [
    {
      words: 'thou dost not willingly afflict or grieve the children of men',
      where: ['the children of men'],
      verses: 'Lam 3:33',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book pp. 44-45' },
        { work: 'hatchett', place: 'p. 567' },
      ],
      unit: 'US1928.pt-person-under-affliction',
    },
    {
      words: 'lift up thy countenance upon him, and give him peace',
      where: ['give him peace'],
      verses: 'Num 6:26',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book pp. 44-45' },
        { work: 'hatchett', place: 'p. 567' },
      ],
      unit: 'US1928.pt-person-under-affliction',
    },
  ],
  'prayer-43-for-social-justice': [
    {
      words: 'who hast created man in thine own image',
      where: ['in your own image', 'in thine own image'],
      verses: 'Gen 1:27',
      credits: [{ work: 'shepherd', place: 'on Prayer Book p. 44' }],
      unit: 'US1928.pt-social-justice',
    },
  ],
  'prayer-38-for-congress-or-a-state-legislature': [
    {
      words:
        'O GOD, the fountain of wisdom, whose statutes are good and gracious and whose law is truth',
      where: ['whose law is truth'],
      verses: 'Ps 19:7-9',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 35-36' }],
      unit: 'US1928.pt-state-legislature',
    },
    {
      words:
        'O GOD, the fountain of wisdom, whose statutes are good and gracious and whose law is truth',
      where: ['whose law is truth'],
      verses: 'Ps 119:142',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1928.pt-state-legislature',
    },
  ],
  'prayer-119-for-the-harvest': [
    {
      words:
        'by whose knowledge the depths are broken up, and the clouds drop down the dew',
      where: ['drop down the dew'],
      verses: 'Prov 3:20',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book p. 50' },
        { work: 'hatchett', place: 'p. 571' },
      ],
      unit: 'US1928.pt-thanks-fruits-of-the-earth',
    },
    {
      words: 'the return of seed-time and harvest',
      where: ['seed time and harvest', 'seedtime and harvest'],
      verses: 'Gen 8:22',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book p. 50' },
        { work: 'hatchett', place: 'p. 571' },
      ],
      unit: 'US1928.pt-thanks-fruits-of-the-earth',
    },
    {
      words: 'the gathering in of the fruits thereof',
      where: ['gathering in of its fruits'],
      verses: 'Ex 23:10',
      credits: [{ work: 'shepherd', place: 'on Prayer Book p. 50' }],
      unit: 'US1928.pt-thanks-fruits-of-the-earth',
    },
    {
      words:
        'such as may appear in our lives by an humble, holy, and obedient walking before thee all our days',
      where: ['obedience all our days', 'walking before thee all our days'],
      verses:
        'Deut 10:12-13; 1 Chron 29:10-11; Ps 136:3-4, 17, 21-26; Mic 6:8; Luke 1:74-75; Rom 12:1; 1 Tim 1:17; John 15:16; Rom 13:14',
      credits: [
        { work: 'references', place: 'Forms of Prayer to be used at Sea' },
      ],
    },
  ],
  'prayer-123-for-deliverance-from-peril': [
    {
      phrase: 1,
      verses: 'Prov 18:10',
      credits: [{ work: 'bailey1', place: 'p. 111', leaf: 148 }],
      unit: 'US1928.pt-thanks-peace-and-deliverance',
    },
    {
      phrase: 4,
      verses: 'Is 63:1; Prov 23:11; Ps 24:8',
      credits: [{ work: 'shepherd', place: 'on Prayer Book p. 52' }],
      unit: 'US1928.pt-thanks-peace-and-deliverance',
    },
  ],
  'prayer-2-for-the-universal-church': [
    {
      words: 'ever liveth to make intercession for us',
      verses: 'Heb 7:25',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 36-37' }],
      unit: 'US1928.pt-the-church',
    },
  ],
  'prayer-4-for-the-unity-of-all-christian-people': [
    {
      words: 'the Father of our Lord Jesus Christ',
      where: ['father of our lord jesus christ'],
      verses: 'Eph 1:3',
      credits: [{ work: 'bailey2', place: 'p. 340', leaf: 351 }],
      unit: 'US1928.pt-unity',
    },
    {
      words: 'the Prince of Peace',
      where: ['prince of peace'],
      verses: 'Is 9:6',
      credits: [{ work: 'bailey2', place: 'p. 340', leaf: 351 }],
      unit: 'US1928.pt-unity',
    },
    {
      words:
        'there is but one Body and one Spirit, and one hope of our calling, one Lord, one Faith, one Baptism, one God and Father of us all',
      where: ['god and father of us all'],
      verses: 'Eph 4:3-6',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book p. 37' },
        { work: 'hatchett', place: 'p. 559' },
        { work: 'bailey2', place: 'p. 342', leaf: 353 },
      ],
      unit: 'US1928.pt-unity',
    },
    {
      words: 'of one heart and of one soul',
      where: ['of one heart and of one mind', 'of one heart and of one soul'],
      verses: 'Acts 4:32',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book p. 37' },
        { work: 'hatchett', place: 'p. 559' },
      ],
      unit: 'US1928.pt-unity',
    },
    {
      words: 'united in one holy bond of truth and peace',
      where: ['bond of truth and peace'],
      verses: 'Col 3:14-15',
      credits: [{ work: 'bailey2', place: 'p. 341', leaf: 352 }],
      unit: 'US1928.pt-unity',
    },
    {
      words: 'with one mind and one mouth glorify thee',
      where: ['one mouth glorify thee'],
      verses: 'Rom 15:6',
      credits: [
        { work: 'shepherd', place: 'on Prayer Book p. 37' },
        { work: 'lexorandi', place: 'AI-generated, matched by wording' },
      ],
      unit: 'US1928.pt-unity',
    },
  ],
  'te-deum': [
    {
      phrase: 15,
      verses: 'Ps 28:9',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 10-11' }],
      unit: 'US1928.te-deum',
    },
    {
      phrase: 16,
      verses: 'Ps 145:2',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 10-11' }],
      unit: 'US1928.te-deum',
    },
    {
      phrase: 19,
      verses: 'Ps 123:3',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 10-11' }],
      unit: 'US1928.te-deum',
    },
    {
      phrase: 20,
      verses: 'Ps 31:1; 71:1',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 10-11' }],
      unit: 'US1928.te-deum',
    },
  ],
  'the-grace': [
    {
      phrase: 1,
      verses: '2 Cor 13:14',
      credits: [
        { work: 'hatchett', place: 'p. 148' },
        { work: 'lexorandi', place: 'AI-generated, matched by wording' },
      ],
      unit: 'US1928.the-grace-8',
    },
  ],
  'evening-presence': [
    {
      phrase: 1,
      verses: 'Luke 24:13-35',
      credits: [{ work: 'hatchett', place: 'p. 143' }],
      unit: 'US1979.do-collect-for-the-presence-of-christ',
    },
  ],
  'prayer-15-for-monastic-orders-and-vocations': [
    {
      words:
        'you became poor for our sake, that we might be made rich through your poverty',
      where: ['through your poverty', 'through thy poverty'],
      verses: '2 Cor 8:9',
      credits: [{ work: 'hatchett', place: 'p. 560' }],
      unit: 'US1979.pt-monastic-orders',
    },
  ],
  benedictus: [
    {
      words: 'dayspring from on high',
      where: ['dawn from on high', 'dayspring from on high'],
      verses: 'Mal 4:2',
      credits: [{ work: 'hatchett', place: 'p. 115' }],
      unit: 'US1979.rite-one.benedictus',
    },
  ],
  'collect-tuesday-of-easter-week': [
    {
      phrase: 1,
      verses: '2 Tim 1:10',
      credits: [{ work: 'hatchett', place: 'p. 180' }],
      unit: 'US1979.rite-two.col-easter-week-tuesday',
    },
  ],
  'collect-proper-24': [
    {
      phrase: 1,
      verses: 'Luke 4:16-21; Gal 4:3-5; John 10:10',
      credits: [{ work: 'hatchett', place: 'p. 172' }],
      unit: 'US1979.rite-two.col-epiphany-5',
    },
  ],
  'collect-holy-cross-day': [
    {
      phrase: 1,
      verses: 'John 3:14-15; Gal 6:14; Matt 16:24',
      credits: [{ work: 'hatchett', place: 'p. 204' }],
      unit: 'US1979.rite-two.col-holy-cross',
    },
  ],
  'collect-of-a-martyr': [
    {
      phrase: 1,
      verses: '1 Pet 3:15; 4:16',
      credits: [{ work: 'hatchett', place: 'p. 207' }],
      unit: 'US1979.rite-two.col-martyr-1',
    },
  ],
  'collect-of-a-missionary-or-evangelist': [
    {
      phrase: 1,
      verses: 'Eph 3:8',
      credits: [{ work: 'hatchett', place: 'p. 207' }],
      unit: 'US1979.rite-two.col-missionary-1',
    },
  ],
  'collect-of-a-monastic-or-religious': [
    {
      phrase: 1,
      verses: '2 Cor 8:9; Eph 6:5',
      credits: [{ work: 'hatchett', place: 'p. 208' }],
      unit: 'US1979.rite-two.col-monastic-1',
    },
  ],
  'collect-proper-26': [
    {
      words: 'love things heavenly',
      where: ['love things heavenly'],
      verses: 'Col 3:2',
      credits: [{ work: 'hatchett', place: 'p. 192' }],
      unit: 'US1979.rite-two.col-proper-20',
    },
  ],
  'collect-saint-barnabas': [
    {
      phrase: 1,
      verses: 'Acts 13:1-3; 4:32-37; 9:19-30',
      credits: [{ work: 'hatchett', place: 'p. 201' }],
      unit: 'US1979.rite-two.col-st-barnabas',
    },
  ],
  'collect-saint-peter-and-saint-paul': [
    {
      phrase: 1,
      verses: '1 Cor 3:11',
      credits: [{ work: 'hatchett', place: 'p. 202' }],
      unit: 'US1979.rite-two.col-st-peter-and-st-paul',
    },
  ],
  'collect-sabbath': [
    {
      phrase: 1,
      verses: 'Gen 2:2-3; Matt 6:24-34',
      credits: [{ work: 'hatchett', place: 'p. 125' }],
      unit: 'US1979.rite-two.do-collect-for-saturdays',
    },
  ],
  'glory-to-god-whose-power': [
    {
      phrase: 1,
      verses: 'Eph 3:20-21',
      credits: [{ work: 'hatchett', place: 'p. 132' }],
      unit: 'US1979.rite-two.do-glory-to-god-whose-power',
    },
  ],
  'god-of-hope': [
    {
      phrase: 1,
      verses: 'Rom 15:13',
      credits: [{ work: 'hatchett', place: 'p. 132' }],
      unit: 'US1979.rite-two.do-may-the-god-of-hope',
    },
  ],
  'collect-maundy-thursday': [
    {
      words: 'in remembrance of him',
      where: ['remembrance of jesus christ', 'remembrance of him'],
      verses: 'Luke 22:19',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1928.collect-maundy-thursday',
    },
  ],
  'collect-endurance': [
    {
      words: 'entered not into glory before he was crucified',
      where: ['he was crucified'],
      verses: 'Luke 24:26',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1928.collect-monday-before-easter',
    },
  ],
  'collect-at-the-palm-procession': [
    {
      words: 'life and immortality',
      where: ['life and immortality'],
      verses: '2 Tim 1:10',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1928.collect-wednesday-before-easter',
    },
  ],
  'prayer-22-for-stewardship-of-creation': [
    {
      words: 'honour thee with our substance',
      where: ['have entrusted to us'],
      verses: 'Prov 3:9',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1928.fam-faithfulness-in-goods',
    },
    {
      words: 'be faithful stewards',
      where: ['be faithful stewards'],
      verses: '1 Cor 4:2',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1928.fam-faithfulness-in-goods',
    },
  ],
  'collect-renewal': [
    {
      words:
        'having done thy will with cheerfulness while it was day, we may, when the night cometh',
      where: ['when night comes', 'when night cometh'],
      verses: 'John 9:4',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1928.fam-morning-king-eternal',
    },
    {
      words: 'and turnest the shadow of death into the morning',
      where: ['death into the morning'],
      verses: 'Amos 5:8',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, matched by wording' },
      ],
      unit: 'US1928.fam-morning-king-eternal',
    },
    {
      words: 'guide our feet into the way of peace',
      where: ['into the way of peace'],
      verses: 'Luke 1:79',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, matched by wording' },
      ],
      unit: 'US1928.fam-morning-king-eternal',
    },
    {
      words: 'divides the day from the night and',
      where: ['the day from the night'],
      verses: 'Gen 1:14',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, matched by wording' },
      ],
      unit: 'US1979.rite-two.fam-morning-king-eternal',
    },
  ],
  'prayer-59-for-the-discouraged-and-downcast': [
    {
      words: 'who healest those that are broken in heart',
      where: ['heal the broken hearted', 'broken in heart'],
      verses: 'Ps 147:3',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1928.fam-poor-and-neglected',
    },
    {
      words: 'Bless the congregation of thy poor',
      where: ['multitude of your poor', 'congregation of thy poor'],
      verses: 'Ps 74:19',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1928.fam-poor-and-neglected',
    },
    {
      words:
        'though they be troubled on every side, suffer them not to be distressed; though they be perplexed, save them from despair',
      where: ['save them from despair'],
      verses: '2 Cor 4:8',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1928.fam-poor-and-neglected',
    },
    {
      words: 'who for our sakes became poor',
      where: ['sakes became poor'],
      verses: '2 Cor 8:9',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1928.fam-poor-and-neglected',
    },
  ],
  'prayer-39-for-our-nation': [
    {
      words: 'from pride and arrogancy, and from every evil way',
      where: ['every evil way'],
      verses: 'Prov 8:13',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1928.pt-our-country',
    },
    {
      words: 'out of many kindreds and tongues',
      where: ['kindreds and tongues'],
      verses: 'Rev 7:9',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1928.pt-our-country',
    },
  ],
  'prayer-60-for-prisoners': [
    {
      words: 'in thy wrath rememberest mercy',
      where: ['you remember mercy', 'rememberest mercy'],
      verses: 'Hab 3:2',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1928.pt-prisoners',
    },
  ],
  'prayer-104-before-receiving-communion': [
    {
      words: 'be known to us in the breaking of bread',
      where: ['the breaking of bread'],
      verses: 'Luke 24:35',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1979.pt-before-receiving-communion',
    },
  ],
  'prayer-67-for-a-birthday': [
    {
      words: 'our times are in your hand',
      where: ['in your hand', 'in thy hand'],
      verses: 'Ps 31:15',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1979.pt-birthday',
    },
  ],
  'prayer-41-for-cities-towns-and-other-communities': [
    {
      words:
        'that holy City to which the nations of the world bring their glory',
      where: ['the new jerusalem'],
      verses: 'Rev 21:24',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1979.pt-cities',
    },
  ],
  'prayer-117-a-thanksgiving-prayer': [
    {
      words: 'give thanks to you in all things',
      where: ['you in all things', 'thee in all things'],
      verses: '1 Thess 5:18',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1979.pt-general-thanksgiving',
    },
  ],
  'prayer-42-for-the-human-family': [
    {
      words: 'made us in your own image',
      where: ['in your own image', 'in thine own image'],
      verses: 'Gen 1:27',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1979.pt-human-family',
    },
  ],
  'prayer-33-for-our-enemies': [
    {
      words: 'love our enemies',
      where: ['love our enemies'],
      verses: 'Matt 5:44',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1979.pt-our-enemies',
    },
  ],
  'prayer-27-for-the-peace-of-the-world': [
    {
      words: 'Prince of Peace',
      where: ['prince of peace'],
      verses: 'Is 9:6',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1979.pt-peace',
    },
  ],
  'prayer-121-for-the-diversity-of-races-and-cultures': [
    {
      words: 'love is made perfect in our love',
      where: ['perfect in our love'],
      verses: '1 John 4:12',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1979.pt-thanks-diversity',
    },
  ],
  'prayer-118-for-the-mission-of-the-church': [
    {
      words: 'to reconcile the world to yourself',
      where: ['the world to yourself', 'the world to thyself'],
      verses: '2 Cor 5:19',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1979.pt-thanks-mission-of-the-church',
    },
    {
      words: 'the kingdom and the power and the glory',
      where: ['the power and the glory'],
      verses: 'Matt 6:13',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, matched by wording' },
      ],
      unit: 'US1979.pt-thanks-mission-of-the-church',
    },
  ],
  'prayer-125-for-the-saints-and-faithful-departed': [
    {
      words: 'the first-born of many from the dead',
      where: ['many from the dead'],
      verses: 'Col 1:18',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1979.pt-thanks-saints-and-faithful-departed',
    },
  ],
  'prayer-55-for-those-who-live-alone': [
    {
      words: 'had nowhere to lay his head',
      where: ['to lay his head'],
      verses: 'Matt 8:20',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1979.pt-those-who-live-alone',
    },
  ],
  'collect-saturday-of-easter-week': [
    {
      words: 'brought us into the kingdom of thy Son',
      where: ['kingdom of your beloved son', 'kingdom of thy son'],
      verses: 'Col 1:13',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1979.rite-one.col-easter-week-saturday',
    },
  ],
  'collect-saint-james-of-jerusalem': [
    {
      words: 'give itself continually to prayer',
      where: ['continually to prayer', 'continually unto prayer'],
      verses: 'Acts 6:4',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1979.rite-one.col-st-james-of-jerusalem',
    },
  ],
  'collect-saint-mary-magdalene': [
    {
      words: 'in the power of his endless life',
      where: ['his unending life', 'his endless life'],
      verses: 'Heb 7:16',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1979.rite-one.col-st-mary-magdalene',
    },
  ],
  'collect-ember-day-ii': [
    {
      words: 'Shepherd and Bishop of our souls',
      where: ['bishop of our souls'],
      verses: '1 Pet 2:25',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1979.rite-one.col-vo-ministry-choice',
    },
  ],
  'mission-watch': [
    {
      words: 'give thine angels charge over those who sleep',
      where: ['over those who sleep'],
      verses: 'Ps 91:11',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1979.rite-one.compl-prayer-keep-watch',
    },
  ],
  'collect-guidance': [
    {
      words: 'in whom we live and move and have our being',
      where: ['have our being'],
      verses: 'Acts 17:28',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1979.rite-one.do-collect-for-guidance',
    },
  ],
  'mission-heavens': [
    {
      words: 'all tongues confess',
      where: ['all tongues confess'],
      verses: 'Phil 2:11',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1979.rite-one.do-o-god-and-father-of-all',
    },
  ],
  'collect-holy-saturday-i': [
    {
      words: 'newness of life',
      where: ['newness of life'],
      verses: 'Rom 6:4',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1979.rite-one.pl-collect-holy-saturday',
    },
  ],
  'prayer-28-for-the-peace-of-the-world': [
    {
      words: 'the earth is filled with the knowledge',
      where: ['filled with the knowledge'],
      verses: 'Hab 2:14',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1979.rite-one.pl-solemn-collect-peace',
    },
  ],
  'collect-easter-eve': [
    {
      words: 'Spirit of adoption',
      where: ['spirit of adoption'],
      verses: 'Rom 8:15',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, editor’s judgment' },
      ],
      unit: 'US1979.rite-one.pl-vigil-collect-most-holy-night',
    },
  ],
  benedicite: [
    {
      verses: 'Prayer of Azariah 1:35-65',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, matched by wording' },
      ],
      unit: 'US1928.benedicite',
    },
  ],
  'benedictus-es': [
    {
      verses: 'Prayer of Azariah 1:29-34',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, matched by wording' },
      ],
      unit: 'US1928.benedictus-es',
    },
  ],
  'pascha-nostrum': [
    {
      phrase: 1,
      verses: '1 Cor 5:7',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, matched by wording' },
      ],
      unit: 'US1928.pascha-nostrum',
    },
    {
      phrase: 2,
      verses: 'Rom 6:9; 6:10',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, matched by wording' },
      ],
      unit: 'US1928.pascha-nostrum',
    },
    {
      phrase: 3,
      verses: '1 Cor 15:20; 15:21',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, matched by wording' },
      ],
      unit: 'US1928.pascha-nostrum',
    },
  ],
  'prayer-112-the-communion-of-saints': [
    {
      words: 'be partakers of the inheritance of the saints in light',
      where: ['the saints in light'],
      verses: 'Col 1:12',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, matched by wording' },
      ],
      unit: 'US1979.rite-two.bur-o-god-king-of-saints',
    },
  ],
  'ecce-deus': [
    {
      phrase: 1,
      verses: 'Is 12:2-6',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, matched by wording' },
      ],
      unit: 'US1979.rite-two.canticle-ecce-deus',
    },
  ],
  'kyrie-pantokrator': [
    {
      verses: 'Prayer of Manasseh 1:1-2; 1:4; 1:6-7; 1:11-15',
      credits: [
        { work: 'lexorandi', place: 'AI-generated, matched by wording' },
      ],
      unit: 'US1979.rite-two.canticle-kyrie-pantokrator',
    },
  ],
};
