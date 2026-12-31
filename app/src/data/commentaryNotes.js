/*
  Commentary notes on the office (see helpers/commentaryNotes.js). Those on the
  Litany and the collects of the day are in commentaryLitany.js and
  commentaryCollects.js, in the same form.

  `opens` is how a text begins in contemporary and in traditional language,
  in small letters without punctuation, with "…" for the name of a saint;
  `section` is the name of a section
  whose text changes from day to day, and `citation`, in small letters, the
  one verse of that section which the note is for.

  Everything a note says is quoted from a book in WORKS (commentaryWorks.js),
  whole; add no words or references of your own. `passages` are the sections of
  the commentaries on the text, listed in PASSAGES. `texts` are the prayer in
  the books that it comes from: each part is [words, references, where], and
  `lines` gives each part its own line. `where` is the words of the office,
  spelled as in `opens`, after which the part's own note goes; if it is empty,
  or the office lacks them, the note goes with the one before. The references
  are all those printed beside the words in the 1839 book, checked against its
  scanned pages, with numbers written as "Ps 51:15". Texts from 1979 have
  only the citation that book prints, or those of the work in `references`.
  References from other commentaries are in commentaryReferences.js.

  With `adapted`, the office has the parts in another order or leaves some out:
  a part that it lacks has no note, and stands only in the whole text.

  `source` is what the books say of where the text comes from, and `original`
  the page that has it in its first language, which is linked, not copied.
  `translation` is that text in English, from an old book of its own. `from`
  names the old book, or the passage of Scripture, that a text new to the later
  Prayer Books was taken from.
  `leaf` is the page of a book's scan.
*/
export const COMMENTARY_NOTES = [
  {
    id: 'sentence-matthew-3-2',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'matthew 3:2',
    passages: ['opening-procter', 'sentences'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          ['Repent ye; for the Kingdom of Heaven is at hand.', 'Matt 3:2'],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 395,
        text: 'This commencement of our service was prefixed in 1552 to the older formularies. Reference has been made for its supposed original to the forms of worship used by the French and German congregations in England',
      },
    ],
  },
  {
    id: 'sentence-psalm-51-3',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'psalm 51:3',
    passages: ['opening-procter', 'sentences'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'I acknowledge my transgressions, and my sin is ever before me.',
            'Ps 51:3',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 395,
        text: 'This commencement of our service was prefixed in 1552 to the older formularies. Reference has been made for its supposed original to the forms of worship used by the French and German congregations in England',
      },
    ],
  },
  {
    id: 'sentence-psalm-51-9',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'psalm 51:9',
    passages: ['opening-procter', 'sentences'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'Hide thy face from my sins, and blot out all mine iniquities.',
            'Ps 51:9',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 395,
        text: 'This commencement of our service was prefixed in 1552 to the older formularies. Reference has been made for its supposed original to the forms of worship used by the French and German congregations in England',
      },
    ],
  },
  {
    id: 'sentence-daniel-9-9',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'daniel 9:9',
    passages: ['opening-procter', 'sentences'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'To the Lord our God belong mercies and forgivenesses, though we have rebelled against him; neither have we obeyed the voice of the Lord our God, to walk in his laws which he set before us.',
            'Dan 9:9-10',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 395,
        text: 'This commencement of our service was prefixed in 1552 to the older formularies. Reference has been made for its supposed original to the forms of worship used by the French and German congregations in England',
      },
    ],
  },
  {
    id: 'sentence-1-john-1-8-9',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: '1 john 1:8-9',
    passages: ['opening-procter', 'sentences'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'If we say that we have no sin, we deceive ourselves, and the truth is not in us; but if we confess our sins, he is faithful and just to forgive us our sins, and to cleanse us from all unrighteousness.',
            '1 John 1:8-9',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 395,
        text: 'This commencement of our service was prefixed in 1552 to the older formularies. Reference has been made for its supposed original to the forms of worship used by the French and German congregations in England',
      },
    ],
  },
  {
    id: 'sentence-proverbs-3-9-10',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'proverbs 3:9-10',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          [
            'Honour the LORD with thy substance, and with the first-fruits of all thine increase: so shall thy barns be filled with plenty, and thy presses shall burst out with new wine.',
            '',
          ],
        ],
      },
    ],
  },
  {
    id: 'sentence-lamentations-1-12',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'lamentations 1:12',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          [
            'Is it nothing to you, all ye that pass by? behold, and see if there be any sorrow like unto my sorrow which is done unto me, wherewith the LORD hath afflicted me.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Is it nothing to you, all you who pass by? Look and see if there is any sorrow like my sorrow which was brought upon me, whom the Lord has afflicted.',
            '',
          ],
        ],
      },
    ],
    passages: ['opening-procter'],
    source: [
      {
        work: 'procter',
        leaf: 396,
        text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
      },
    ],
  },
  {
    id: 'sentence-mark-8-34',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'mark 8:34',
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Jesus said, “If anyone would come after me, let him deny himself and take up his cross and follow me.”',
            '',
          ],
        ],
      },
    ],
  },
  {
    id: 'sentence-isaiah-40-3',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'isaiah 40:3',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          [
            'Prepare ye the way of the LORD, make straight in the desert a highway for our God.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'In the wilderness prepare the way of the Lord, make straight in the desert a highway for our God.',
            '',
          ],
        ],
      },
    ],
    passages: ['opening-procter'],
    source: [
      {
        work: 'procter',
        leaf: 396,
        text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
      },
    ],
  },
  {
    id: 'sentence-luke-2-10-11',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'luke 2:10-11',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          [
            'Behold, I bring you good tidings of great joy, which shall be to all people. For unto you is born this day in the city of David a Saviour, which is Christ the Lord.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Behold, I bring you good news of a great joy which will come to all the people; for to you is born this day in the city of David, a Savior, who is Christ the Lord.',
            '',
          ],
        ],
      },
    ],
    passages: ['opening-procter'],
    source: [
      {
        work: 'procter',
        leaf: 396,
        text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
      },
    ],
  },
  {
    id: 'sentence-malachi-1-11',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'malachi 1:11',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          [
            'From the rising of the sun even unto the going down of the same my Name shall be great among the Gentiles; and in every place incense shall be offered unto my Name, and a pure offering: for my Name shall be great among the heathen, saith the LORD of hosts.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'From the rising of the sun to its setting my Name shall be great among the nations, and in every place incense shall be offered to my Name, and a pure offering: for my Name shall be great among the nations, says the Lord of hosts.',
            '',
          ],
        ],
      },
    ],
    passages: ['opening-procter'],
    source: [
      {
        work: 'procter',
        leaf: 396,
        text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
      },
    ],
  },
  {
    id: 'sentence-hebrews-4-14-16',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'hebrews 4:14, 16',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          [
            'Seeing that we have a great High Priest, that is passed into the heavens, Jesus the Son of God, let us come boldly unto the throne of grace, that we may obtain mercy, and find grace to help in time of need.',
            '',
          ],
        ],
      },
    ],
    passages: ['opening-procter'],
    source: [
      {
        work: 'procter',
        leaf: 396,
        text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
      },
    ],
  },
  {
    id: 'sentence-acts-1-8',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'acts 1:8',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          [
            'Ye shall receive power, after that the Holy Ghost is come upon you: and ye shall be witnesses unto me both in Jerusalem, and in all Judæa, and in Samaria, and unto the uttermost part of the earth.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'You shall receive power when the Holy Spirit has come upon you; and you shall be my witnesses in Jerusalem, and in all Judea, and Samaria, and to the ends of the earth.',
            '',
          ],
        ],
      },
    ],
  },
  {
    id: 'sentence-revelation-4-8',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'revelation 4:8',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          [
            'Holy, holy, holy, Lord God Almighty, which was, and is, and is to come.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Holy, holy, holy is the Lord God Almighty, who was, and is, and is to come.',
            '',
          ],
        ],
      },
    ],
    passages: ['opening-procter'],
    source: [
      {
        work: 'procter',
        leaf: 396,
        text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
      },
    ],
  },
  {
    id: 'sentence-colossians-3-1',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'colossians 3:1',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928evening',
        parts: [
          [
            'If ye then be risen with Christ, seek those things which are above, where Christ sitteth on the right hand of God.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'If then you have been raised with Christ, seek the things that are above, where Christ is, seated at the right hand of God.',
            '',
          ],
        ],
      },
    ],
    passages: ['opening-procter'],
    source: [
      {
        work: 'procter',
        leaf: 396,
        text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
      },
    ],
  },
  {
    id: 'sentence-philippians-1-2',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'philippians 1:2',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          [
            'Grace be unto you, and peace, from God our Father, and from the Lord Jesus Christ.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Grace to you and peace from God our Father and from the Lord Jesus Christ.',
            '',
          ],
        ],
      },
    ],
    passages: ['opening-procter'],
    source: [
      {
        work: 'procter',
        leaf: 396,
        text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
      },
    ],
  },
  {
    id: 'sentence-psalm-122-1',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'psalm 122:1',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          [
            'I was glad when they said unto me, We will go into the house of the LORD.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'I was glad when they said to me, “Let us go to the house of the Lord.”',
            '',
          ],
        ],
      },
    ],
    passages: ['opening-procter'],
    source: [
      {
        work: 'procter',
        leaf: 396,
        text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
      },
    ],
  },
  {
    id: 'sentence-psalm-19-14',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'psalm 19:14',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          [
            'Let the words of my mouth, and the meditation of my heart, be alway acceptable in thy sight, O LORD, my strength and my redeemer.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Let the words of my mouth and the meditation of my heart be acceptable in your sight, O Lord, my strength and my redeemer.',
            '',
          ],
        ],
      },
    ],
    passages: ['opening-procter'],
    source: [
      {
        work: 'procter',
        leaf: 396,
        text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
      },
    ],
  },
  {
    id: 'sentence-habakkuk-2-20',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'habakkuk 2:20',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          [
            'The LORD is in his holy temple: let all the earth keep silence before him.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'The Lord is in his holy temple; let all the earth keep silence before him.',
            '',
          ],
        ],
      },
    ],
    passages: ['opening-procter'],
    source: [
      {
        work: 'procter',
        leaf: 396,
        text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
      },
    ],
  },
  {
    id: 'sentence-psalm-43-3',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'psalm 43:3',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          [
            'O send out thy light and thy truth, that they may lead me, and bring me unto thy holy hill, and to thy dwelling.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Send out your light and your truth, that they may lead me, and bring me to your holy hill and to your dwelling.',
            '',
          ],
        ],
      },
    ],
    passages: ['opening-procter'],
    source: [
      {
        work: 'procter',
        leaf: 396,
        text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
      },
    ],
  },
  {
    id: 'sentence-isaiah-57-15',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'isaiah 57:15',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          [
            'Thus saith the high and lofty One that inhabiteth eternity, whose name is Holy; I dwell in the high and holy place, with him also that is of a contrite and humble spirit, to revive the spirit of the humble, and to revive the heart of the contrite ones.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Thus says the high and lofty One who inhabits eternity, whose name is Holy, “I dwell in the high and holy place and also with the one who has a contrite and humble spirit, to revive the spirit of the humble and to revive the heart of the contrite.”',
            '',
          ],
        ],
      },
    ],
  },
  {
    id: 'sentence-john-4-23',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'john 4:23',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          [
            'The hour cometh, and now is, when the true worshippers shall worship the Father in spirit and in truth: for the Father seeketh such to worship him.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'The hour is coming, and now is, when the true worshipers will worship the Father in spirit and truth, for such the Father seeks to worship him.',
            '',
          ],
        ],
      },
    ],
    passages: ['opening-procter'],
    source: [
      {
        work: 'procter',
        leaf: 396,
        text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
      },
    ],
  },
  {
    id: 'sentence-proverbs-3-19-20',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'proverbs 3:19-20',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          [
            'The LORD by wisdom hath founded the earth; by understanding hath he established the heavens. By his knowledge the depths are broken up, and the clouds drop down the dew.',
            '',
          ],
        ],
      },
    ],
  },
  {
    id: 'sentence-isaiah-53-6',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'isaiah 53:6',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928evening',
        parts: [
          [
            'All we like sheep have gone astray; we have turned every one to his own way; and the LORD hath laid on him the iniquity of us all.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'All we like sheep have gone astray; we have turned every one to his own way; and the Lord has laid on him the iniquity of us all.',
            '',
          ],
        ],
      },
    ],
  },
  {
    id: 'sentence-mark-13-35-36',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'mark 13:35-36',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928evening',
        parts: [
          [
            'Watch ye, for ye know not when the master of the house cometh, at even, or at midnight, or at the cock-crowing, or in the morning: lest coming suddenly he find you sleeping.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Watch, for you do not know when the master of the house will come, in the evening, or at midnight, or at cockcrow, or in the morning, lest he come suddenly and find you asleep.',
            '',
          ],
        ],
      },
    ],
    passages: ['opening-procter'],
    source: [
      {
        work: 'procter',
        leaf: 396,
        text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
      },
    ],
  },
  {
    id: 'sentence-revelation-21-3',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'revelation 21:3',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928evening',
        parts: [
          [
            'Behold, the tabernacle of God is with men, and he will dwell with them, and they shall be his people, and God himself shall be with them, and be their God.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Behold, the dwelling of God is with mankind. He will dwell with them, and they shall be his people, and God himself will be with them, and be their God.',
            '',
          ],
        ],
      },
    ],
    passages: ['opening-procter'],
    source: [
      {
        work: 'procter',
        leaf: 396,
        text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
      },
    ],
  },
  {
    id: 'sentence-isaiah-60-3',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'isaiah 60:3',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928evening',
        parts: [
          [
            'And the Gentiles shall come to thy light, and kings to the brightness of thy rising.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Nations shall come to your light, and kings to the brightness of your rising.',
            '',
          ],
        ],
      },
    ],
  },
  {
    id: 'sentence-revelation-22-17',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'revelation 22:17',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928evening',
        parts: [
          [
            'The Spirit and the bride say, Come. And let him that heareth say, Come. And let him that is athirst come. And whosoever will, let him take the water of life freely.',
            '',
          ],
        ],
      },
    ],
    passages: ['opening-procter'],
    source: [
      {
        work: 'procter',
        leaf: 396,
        text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
      },
    ],
  },
  {
    id: 'sentence-psalm-46-4',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'psalm 46:4',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928evening',
        parts: [
          [
            'There is a river, the streams whereof shall make glad the city of God, the holy place of the tabernacles of the Most High.',
            '',
          ],
        ],
      },
    ],
    passages: ['opening-procter'],
    source: [
      {
        work: 'procter',
        leaf: 396,
        text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
      },
    ],
  },
  {
    id: 'sentence-hebrews-9-24',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'hebrews 9:24',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928evening',
        parts: [
          [
            'Christ is not entered into the holy places made with hands, which are the figures of the true; but into heaven itself, now to appear in the presence of God for us.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Christ has entered, not into a sanctuary made with hands, a copy of the true one, but into heaven itself, now to appear in the presence of God on our behalf.',
            '',
          ],
        ],
      },
    ],
    passages: ['opening-procter'],
    source: [
      {
        work: 'procter',
        leaf: 396,
        text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
      },
    ],
  },
  {
    id: 'sentence-isaiah-6-3',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'isaiah 6:3',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928evening',
        parts: [
          [
            'Holy, holy, holy, is the LORD of hosts: the whole earth is full of his glory.',
            '',
          ],
        ],
      },
    ],
    passages: ['opening-procter'],
    source: [
      {
        work: 'procter',
        leaf: 396,
        text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
      },
    ],
  },
  {
    id: 'sentence-1-corinthians-15-57',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: '1 corinthians 15:57',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928evening',
        parts: [
          [
            'Thanks be to God, which giveth us the victory through our Lord Jesus Christ.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Thanks be to God, who gives us the victory through our Lord Jesus Christ.',
            '',
          ],
        ],
      },
    ],
  },
  {
    id: 'sentence-john-8-12',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'john 8:12',
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979evening',
        parts: [
          [
            'Jesus said, “I am the light of the world; whoever follows me will not walk in darkness, but will have the light of life.”',
            '',
          ],
        ],
      },
    ],
  },
  {
    id: 'sentence-psalm-26-8',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'psalm 26:8',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928evening',
        parts: [
          [
            'LORD, I have loved the habitation of thy house, and the place where thine honour dwelleth.',
            '',
          ],
        ],
      },
    ],
    passages: ['opening-procter'],
    source: [
      {
        work: 'procter',
        leaf: 396,
        text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
      },
    ],
  },
  {
    id: 'sentence-psalm-141-2',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'psalm 141:2',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928evening',
        parts: [
          [
            'Let my prayer be set forth in thy sight as the incense; and let the lifting up of my hands be an evening sacrifice.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979evening',
        parts: [
          [
            'Let my prayer be set forth in your sight as incense, the lifting up of my hands as the evening sacrifice.',
            '',
          ],
        ],
      },
    ],
    passages: ['opening-procter'],
    source: [
      {
        work: 'procter',
        leaf: 396,
        text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
      },
    ],
  },
  {
    id: 'sentence-psalm-96-9',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'psalm 96:9',
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928evening',
        parts: [
          [
            'O worship the LORD in the beauty of holiness; let the whole earth stand in awe of him.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979evening',
        parts: [
          [
            'Worship the Lord in the beauty of holiness; let the whole earth tremble before him.',
            '',
          ],
        ],
      },
    ],
    passages: ['opening-procter'],
    source: [
      {
        work: 'procter',
        leaf: 396,
        text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
      },
    ],
  },
  {
    id: 'sentence-psalm-16-8-9',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'psalm 16:8-9',
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979evening',
        parts: [
          [
            'I will bless the Lord who gives me counsel; my heart teaches me, night after night. I have set the Lord always before me; because he is at my right hand, I shall not fall.',
            '',
          ],
        ],
      },
    ],
  },
  {
    id: 'exhortation',
    title: 'The exhortation',
    opens: [
      'dearly beloved the scriptures teach us',
      'dearly beloved the scripture teacheth us',
    ],
    passages: ['opening-procter', 'exhortation'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'Dearly beloved brethren,',
            'Luke 8:21; Phil 4:1; 1 Thess 4:1; 1 Pet 2:11; 1 Cor 15:58; 2 Cor 1:24',
            ['dearly beloved'],
          ],
          [
            'the Scripture moveth us, in sundry places, to acknowledge and confess our manifold sins and wickedness;',
            'Lev 26:40, 42; Ezra 10:1; Neh 1:6; 9:2; Ps 32; 51; Prov 28:13; Dan 9:3-23; 1 John 1:8-9; Lev 5:5; Ps 40:12; 2 Pet 1:21',
            ['acknowledge our many sins and offenses'],
          ],
          [
            'and that we should not dissemble nor cloak them before the face of Almighty God our heavenly Father;',
            '1 Sam 15:10-23; 2 Kings 5:20-27; Job 13:16; Prov 28:13; Is 30:1; Jer 2:35; Amos 5:12; John 15:22; Acts 5:1-10; Job 34:22; Ps 34:16; 94:4-11; Is 29:15; Jer 23:24; 42:20',
            ['from our heavenly father'],
          ],
          [
            'but confess them with an humble, lowly, penitent, and obedient heart;',
            'Num 5:7; Deut 4:30-31; 1 Sam 15:22; 1 Kings 21:29; 2 Kings 20:1-19; 2 Chron 32:25-26; 33:12-16; Ezra 9:6; Job 42:6; Ps 51:17; 138:6; Is 6:5; Jer 3:13; Lam 3:40-43; Hos 5:15; Matt 11:29; Luke 18:13; Lev 5:5; Deut 8:20; 2 Sam 24:10; 1 Kings 8:47-48; Ps 38:18; Prov 3:34; 23:26; Is 1:19; Jer 14:20-21; Jonah 3:6-8; Matt 15:8; James 4:10',
            ['with humble and obedient hearts'],
          ],
          [
            'to the end that we may obtain forgiveness of the same, by his infinite goodness and mercy.',
            '2 Chron 7:14; Ps 32:5; 86:5; Is 1:18; 55:7; Jer 3:12; Acts 3:19; Lev 26:40-42; 2 Chron 30:9; Ps 36:5; 136; Hos 14:4; Rom 10:10',
            ['infinite goodness and mercy'],
          ],
          [
            'And although we ought, at all times, humbly to acknowledge our sins before God;',
            'Josh 7:19; Ps 40:12; 51:3; Eccles 7:20; Dan 9:4; Acts 17:30; James 3:2; Job 34:31-32; Ps 106:3; Mic 6:8; 1 Tim 5:5',
            ['before almighty god'],
          ],
          [
            'yet ought we chiefly so to do, when we assemble and meet together',
            'Ex 3:5; 2 Chron 7:16; Ps 89:7; 132:7; Hos 14:2; Joel 1:14; Acts 2:41-46; 11:26; 2 Chron 6:18; Ezra 8:21; 10:9, 11; Neh 9:1-2; Luke 4:16; Heb 10:25',
            ['come together in his presence'],
          ],
          [
            'to render thanks for the great benefits that we have received at his hands,',
            '1 Chron 16:8-9; Ps 22:22; 35:18; 100:4; 103:2-4; Is 63:7; Deut 12:5-7; Ps 66:8-9; 68:19; 104:28; 116:12, 17, 19; 122:4; 139:17',
            ['received at his hands'],
          ],
          [
            'to set forth his most worthy praise,',
            'Ps 43:4; 48; 65:1; 107:32; 149:1; 150:1-2; Is 43:21; Acts 4:24; 2 Sam 22:4; 1 Chron 29:9-10, 13; Ps 7:17; 22:25; 84:4; 102:21-22; 134:2',
            ['his most worthy praise'],
          ],
          [
            'to hear his most holy Word,',
            'Deut 31:11-12; Neh 8:8; Luke 4:16; John 8:43; Acts 13:5, 44; 15:21; 1 Thess 5:27; Rev 1:3; Josh 8:34; Ps 119:140; Luke 5:1; 11:28; John 5:24; Rom 10:17; 2 Tim 3:15',
            ['hear his holy word'],
          ],
          [
            'and to ask those things which are requisite and necessary, as well for the body as the soul.',
            '2 Chron 7:15; Ps 62:8; Is 56:7; Matt 6:8; 7:7; Mark 11:17; Luke 11:3; Phil 4:6, 19; 2 Chron 6:40; Ps 65:2; Ezek 36:37; Acts 1:14; James 1:5; 1 John 3:22; 5:16',
            ['necessary for our life and our salvation'],
          ],
          [
            'Wherefore I pray and beseech you, as many as are here present,',
            'Ps 95:6; Matt 18:19; 2 Cor 5:20; 10:1; Heb 13:17; Rom 12:1; 1 Cor 4:16; 2 Cor 2:8; 1 Thess 4:1, 10',
            ['therefore'],
          ],
          [
            'to accompany me with a pure heart, and humble voice,',
            'Lev 10:3; Ps 9:12; 10:17; 24:3-6; 42:4; 66:18; Jer 50:4; Acts 4:24; 1 Tim 2:8; Heb 12:28; James 4:8; Prov 15:8; Mal 1:11; 1 John 3:3',
            ['draw near with me'],
          ],
          [
            'unto the throne of the heavenly grace, saying after me;',
            'Ex 25:21-22; Is 66:1; John 6:37; Heb 4:16; 1 Sam 18:7; 2 Chron 5:13; Ezra 3:11',
            ['throne of heavenly grace'],
          ],
        ],
      },
    ],
    source: [
      {
        work: 'blunt',
        leaf: 209,
        text: 'it must be concluded that those who revised the Prayer Book in 1552 were entirely responsible for its composition',
      },
    ],
  },
  {
    id: 'bidding',
    title: 'The exhortation',
    opens: ['let us humbly confess our sins'],
    quotes: [
      {
        work: 'bcp1928',
        text: 'Or he shall say, Let us humbly confess our sins unto Almighty God.',
      },
    ],
    texts: [],
    source: [
      {
        work: 'bcp1892',
        text: 'he may omit the Exhortation following, saying instead thereof, Let us humbly confess our sins unto Almighty God',
      },
    ],
  },
  {
    id: 'confession',
    title: 'A general confession',
    opens: ['almighty and most merciful father'],
    passages: ['opening-procter', 'confession'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'Almighty and most merciful Father;',
            'Ps 86:5; Is 63:16; Luke 6:36; 2 Cor 1:3; 6:17-18; Ex 34:6; Ps 108:4; Luke 23:34; Gal 4:6; 2 Thess 2:16',
            ['almighty and most merciful father'],
          ],
          [
            'We have erred, and strayed from thy ways like lost sheep.',
            'Deut 5:33; Ps 58:3; 119:176; Is 53:6; Jer 50:6; Rom 3:12; 1 Pet 2:25; Ex 32:8; Ps 119:3; Prov 14:22; Eccles 7:29; Jer 2:13; Luke 15:6',
            ['ways like lost sheep'],
          ],
          [
            'We have followed too much the devices and desires of our own hearts.',
            'Gen 6:5; 8:21; Prov 12:2; 19:21; Eccles 8:11; Jer 8:6; 18:12; Eph 2:2-3; James 1:14; Job 21:27; Ps 21:11; Prov 11:18; Jer 22:17; Mic 2:1',
            ['of our own hearts'],
          ],
          [
            'We have offended against thy holy laws.',
            '2 Chron 28:13; Ps 19:7-14; 51:3-4; Jer 14:20; Ezek 20:19, 21; Dan 9:9-10; Rom 7:12; James 2:10; 3:2; Neh 9:13-14, 33; Lam 1:18; Rom 3:31; Phil 1:10',
            ['holy laws'],
          ],
          [
            'We have left undone those things which we ought to have done;',
            'Neh 1:7; Jer 6:19; Matt 23:23; Josh 5:6; Neh 9:16-17; Gal 3:1; 5:7, 22-23',
            ['which we ought to have done'],
          ],
          [
            'And we have done those things which we ought not to have done;',
            '1 Kings 8:46; 2 Kings 21:15; Eccles 7:20; Lam 3:40-42; Rom 3:23; 7:14-15; 1 John 3:4; Gen 3:11-12; Num 5:7; Jud 6:10; Jer 3:13; Dan 9:5-6',
            ['to have done'],
          ],
          [
            'And there is no health in us.',
            'Job 40:4; Ps 38:3; 49:7; 51:5; Is 64:6; Jer 17:9; Hos 13:9; John 15:5; Rom 7:24; Gal 5:17; Job 15:14; Ps 42:11; 53:3; 103:3; Prov 4:22; Eccles 7:29; 9:3; Is 1:5-6; Jer 30:17; Rom 3:12',
            ['no health in us'],
          ],
          [
            'But thou, O Lord, have mercy upon us, miserable offenders.',
            'Deut 30:1-3; Ps 6:2, 4; 25:11; 31:9-10; 41:4; 51:1; Jer 30:17; 31:20; Lam 3:22; Hab 3:2; Luke 18:13; Rom 2:8-9; 6:23; Eccles 8:6; Is 30:18; Dan 9:18-19; Rom 3:16; 11:32; Rev 3:17',
            ['miserable offenders', 'have mercy upon us'],
          ],
          [
            'Spare thou them, O God, which confess their faults.',
            'Neh 13:22; Ps 25:7; 32:5; 130:3; Prov 28:13; Joel 2:17; Mal 3:17; Job 33:27-28; Ps 19:12; 39:13; Jonah 4:11',
            ['confess their faults'],
          ],
          [
            'Restore thou them that are penitent;',
            'Ps 23:3; 51:12; 119:176; Jer 3:22; Hos 14:2; Luke 15; 2 Sam 12:13; 2 Chron 7:14; Is 57:15, 18; Jer 30:17; Hos 5:15; James 4:10',
            ['who are penitent'],
          ],
          [
            'According to thy promises declared unto mankind in Christ Jesu our Lord.',
            'Ps 103:3; 119:58; Is 1:18; Jer 31:34; 33:8; Ezek 33:16; 36:26-27; Zech 13:1; Matt 12:31-32; John 3:16; Acts 3:12, 26; 10:43; 13:38; 2 Cor 1:20; Heb 8:12; 10:17; Lev 26:40-42; Ps 130:4, 8; Is 52:10; 53:5-6; Ezek 37:23-24; Hos 14:4; Rom 5:1; 8:1; Col 1:20, 22; 1 Tim 1:15; Heb 5:9; 2 Pet 1:4; 1 John 1:7',
            ['christ jesus our lord'],
          ],
          [
            'And grant, O most merciful Father, for his sake; That we may hereafter live a godly, righteous, and sober life,',
            'Deut 6:5; Matt 7:12; John 16:23-24; 1 Cor 9:27; 2 Cor 7:1; Eph 2:10; 4:32; 1 Thess 5:6; Tit 2:11-12; 3:8; 1 Pet 1:13; 4:1-3; 5:8; Lev 20:7; Ps 4:3; Prov 14:32; Matt 13:42; John 15:8; Rom 15:6; 1 Cor 6:20; Gal 5:24; Eph 2:10; 1 Tim 6:11; Tit 2:12; 3:8',
            ['godly righteous and sober life'],
          ],
          [
            'To the glory of thy holy Name.',
            'Ps 99:3; 111:9; Matt 5:16; John 14:13; 15:8; 1 Cor 6:20; 10:31; Eph 3:20-21; Phil 1:11; 1 Pet 4:11; Matt 5:16; John 14:13; 15:8; 1 Cor 6:20',
            ['holy name'],
          ],
          [
            'Amen.',
            'Deut 27:15; 1 Kings 1:36; 1 Chron 16:36; Ps 72:19; 89:52; 106:48; Jer 11:5; Matt 6:13; 1 Cor 14:16; Rev 19:4; 22:20; Ps 41:13',
            ['amen'],
          ],
        ],
      },
    ],
    source: [
      {
        work: 'blunt',
        leaf: 209,
        text: 'As far as present researches shew, the general Confession appears to be an original composition of some of the revisers of 1552',
      },
    ],
  },
  {
    id: 'absolution-lay',
    title: 'The one and twentieth Sunday after Trinity',
    opens: [
      'grant to your faithful people merciful lord',
      'grant we beseech thee merciful lord to thy faithful people',
    ],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'Grant, we beseech thee, merciful Lord, to thy faithful people pardon and peace,',
            '2 Chron 30:18-19; Neh 9:17; Ps 85:8; 103:8; Is 43:25; 57:19; Jer 33:8; John 14:27; Rom 5:1; Phil 4:7; Col 1:1-2; 2 Thess 2:16-17; Ps 6:4; 116:4',
            ['pardon and peace'],
          ],
          [
            'that they may be cleansed from all their sins,',
            'Zech 13:1; Heb 9:13-14; 1 John 1:7; 1 Cor 6:11; Rev 7:14',
            ['all our sins', 'from all their sins'],
          ],
          [
            'and serve thee with a quiet mind; through Jesus Christ our Lord. Amen.',
            'Is 26:3; 32:17; 54:7-13; Matt 11:28; Luke 1:74-75; Acts 9:31; Heb 10:16-17, 19-22',
            ['quiet mind'],
          ],
        ],
      },
    ],
    passages: ['after-trinity-procter', 'gelasian'],
    source: [
      {
        work: 'daniel',
        leaf: 282,
        text: 'The Collect is from the Sacramentary of Gelasius.',
      },
      {
        work: 'daniel',
        leaf: 208,
        text: 'The Collects are mainly derived from the Sacramentaries of Gelasius, A.D. 494, and Gregory, A.D. 590, but are probably of much earlier date.',
      },
    ],
    original: {
      work: 'brightman2',
      leaf: 87,
      label: 'Latin text',
    },
    translation: {
      work: 'husenbeth',
      leaf: 503,
      text: 'Be appeased, O Lord, we beseech thee, and grant to thy faithful pardon and peace; that they may both be cleansed from all their offences, and serve thee with secure mind.',
    },
  },
  {
    id: 'absolution-long',
    title: 'The absolution, or remission of sins',
    opens: [
      'almighty god the father of our lord jesus christ desires not',
      'almighty god the father of our lord jesus christ desireth not',
      'almighty god the father of our lord jesus christ who desir',
    ],
    passages: ['opening-procter', 'absolution', 'amen'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'Almighty God, the Father of our Lord Jesus Christ,',
            'Gen 17:1-2; 2 Cor 1:3; Heb 1:5; 1 Pet 1:3; 1 John 4:9; Rev 19:6; Gen 28:3-4; Ex 6:3; John 3:35',
            ['our lord jesus christ'],
          ],
          [
            'who desireth not the death of a sinner, but rather that he may turn from his wickedness, and live;',
            'Deut 4:29; Ezek 18:23, 31-32; 33:11; Hos 11:8-9; 1 Tim 2:3-4; 2 Pet 3:9; Deut 5:29; Ps 81:13-16; Is 48:18',
            ['from their wickedness and live'],
          ],
          [
            'and hath given power, and commandment, to his Ministers, to declare and pronounce to his people, being penitent, the Absolution and Remission of their sins:',
            'Matt 16:19; 18:18; 28:20; Mark 16:15, 18; Luke 24:47; John 5:6; 17:22; 20:21, 23; Acts 3:19; 10:43; 2 Cor 2:10; 5:18-20; Gal 6:1; Luke 13:3; Acts 17:30; 1 Cor 4:1',
            ['remission of their sins'],
          ],
          [
            'He pardoneth and absolveth all them that truly repent, and unfeignedly believe his holy Gospel.',
            'Job 42:6; Ps 86:5; Is 43:25; Ezek 18:27; Mark 1:4, 14-15; 2:7; 9:24; Acts 2:38; 13:39; 20:21; 1 Tim 1:5; Ps 130:4; Jer 31:34; Dan 9:9; Heb 4:1-2; 1 Pet 4:17',
            ['believe his holy gospel'],
          ],
          [
            'Wherefore let us beseech him to grant us true repentance,',
            'Job 34:32; Acts 5:31; 2 Cor 7:10; Eph 4:23-24; 2 Tim 2:25; James 1:17; Is 55:7; 1 Cor 3:16; 2 Pet 3:9',
            ['grant us true repentance'],
          ],
          [
            'and his Holy Spirit,',
            'Prov 1:23; Ezek 36:26-27; Luke 11:13; 1 Thess 4:8; Ps 51:11; John 7:39; 1 Cor 12:3; 2 Tim 1:14',
            ['holy spirit'],
          ],
          [
            'that those things may please him, which we do at this present;',
            'Ps 19:14; 89:7; Eccles 5:1-2; Rom 8:8-9; 12:1; Col 1:10; Heb 11:5-6; 13:20-21; John 8:29; 1 Cor 10:5; Phil 2:13; 1 John 3:22',
            ['may please him'],
          ],
          [
            'and that the rest of our life hereafter may be pure, and holy;',
            'Rom 14:17-18; 2 Cor 7:1; Eph 5:9; Heb 10:38-39; 1 Pet 1:15; 4:2-3; 2 Pet 3:14; Acts 17:30; 2 Cor 6:6; Eph 4:17-18; Phil 4:8; 1 Tim 5:22; Tit 2:11-13; James 1:18; 1 John 3:3; Rev 20:6',
            ['pure and holy'],
          ],
          [
            'so that at the last we may come to his eternal joy;',
            'Ps 37:38; 58:11; Is 51:11; Matt 5:8; 13:43; 24:13; 25:21, 46; Rom 2:7, 10; 1 Pet 1:9, 13; Ps 16:11; 2 Cor 4:17-18; Heb 12:22; Jude 21',
            ['eternal joy'],
          ],
          [
            'through Jesus Christ our Lord.',
            'John 14:6; Acts 4:12; Heb 7:25; 1 John 5:11; Is 53:11; Rom 3:22; 1 Cor 15:3; Gal 3:13; Eph 3:21; 4:32; Heb 7:25; Rev 12:10',
            ['jesus christ our lord'],
          ],
        ],
      },
    ],
    source: [
      {
        work: 'blunt',
        leaf: 210,
        text: 'The Absolution was composed by the Revisers of 1552, evidently with the old form of Absolution, which was used in the Prime and Compline Services, before them.',
      },
    ],
  },
  {
    id: 'absolution-short',
    title: 'Absolution and remission',
    opens: ['the almighty and merciful lord grant you absolution'],
    quotes: [
      {
        work: 'bcp1928evening',
        text: 'The Almighty and Merciful God grant you Absolution and Remission of all your sins, true repentance, amendment of life, and the grace and consolation of the Holy Spirit. Amen.',
      },
    ],
    texts: [],
    original: {
      work: 'procter',
      leaf: 294,
      label: 'Latin text',
    },
    source: [
      {
        work: 'chorley8',
        text: 'A new and shorter alternative Absolution is added to Evening Prayer',
      },
    ],
  },
  {
    id: 'preces',
    title: 'The responses',
    opens: ['o lord open our lips', 'o lord open thou our lips'],
    passages: ['old-introduction-procter', 'responses'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'O Lord, open thou our lips.\nAnswer. And our mouth shall shew forth thy praise.',
            'Ps 51:15; 63:5; Ezek 29:21; Heb 13:15; Is 6:5; Jer 1:6, 9',
            ['proclaim your praise', 'show forth thy praise'],
          ],
          [
            'Priest. O God, make speed to save us.\nAnswer. O Lord, make haste to help us.',
            'Ps 40:13; 70:1; 118:25; Matt 8:25; Ps 28:2',
            ['make haste to help us'],
          ],
          [
            'Glory be to the Father, and to the Son, and to the Holy Ghost;',
            'Is 6:3; Matt 6:9; 28:19; Luke 2:14; Rom 16:27; 1 Cor 6:19-20; 2 Pet 3:18; Rev 15:4; Ps 50:23; John 13:32; 17:1; Rom 15:6; Rev 5:13',
            ['holy spirit', 'holy ghost'],
          ],
          [
            'Answer. As it was in the beginning, is now, and ever shall be, world without end. Amen.',
            'Job 38:7; Ps 104:31; 106:48; 145:4; Is 66:23; Eph 3:21; Matt 16:18; Rev 4:8',
            ['world without end amen'],
          ],
          [
            'Priest. Praise ye the Lord.',
            'Ps 118:1-4; 135:1-2; 150:6; Rev 19:1; Ps 146:1; 148:1; 149:1',
            ['praise the lord', 'praise ye the lord'],
          ],
          [
            'Answer. The Lord’s Name be praised.',
            'Neh 9:5; Rev 5:11, 13; Ps 113:2',
            ['name be praised'],
          ],
        ],
        lines: true,
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 401,
        text: 'The Versicles have certainly been used since the sixth century. The first is taken from Ps. li. 15',
      },
      {
        work: 'procter',
        leaf: 402,
        text: 'the second versicle with its response is drawn from the opening verse of the 70th Psalm',
      },
    ],
  },
  {
    id: 'antiphon-advent',
    title: 'The antiphon',
    opens: ['our king and savior'],
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          ['Our King and Saviour draweth nigh: O come, let us adore him.', ''],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          ['Our King and Savior now draws near: Come let us adore him.', ''],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 403,
        text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
      },
    ],
  },
  {
    id: 'antiphon-christmas',
    title: 'The antiphon',
    opens: [
      'alleluia to us a child is born',
      'alleluia unto us a child is born',
    ],
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          ['Alleluia. Unto us a child is born: O come, let us adore him.', ''],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Alleluia. To us a child is born: Come let us adore him. Alleluia.',
            '',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 403,
        text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
      },
    ],
  },
  {
    id: 'antiphon-epiphany',
    title: 'The antiphon',
    opens: [
      'the lord has shown forth his glory',
      'the lord hath manifested forth his glory',
    ],
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          [
            'The Lord hath manifested forth his glory: O come, let us adore him.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          ['The Lord has shown forth his glory: Come let us adore him.', ''],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 403,
        text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
      },
    ],
  },
  {
    id: 'antiphon-lent',
    title: 'The antiphon',
    opens: ['the lord is full of compassion and mercy'],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'The Lord is full of compassion and mercy: Come let us adore him.',
            '',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 403,
        text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
      },
    ],
  },
  {
    id: 'antiphon-easter',
    title: 'The antiphon',
    opens: ['alleluia the lord is risen indeed'],
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          [
            'Alleluia. The Lord is risen indeed: O come let us adore him. Alleluia.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Alleluia. The Lord is risen indeed: Come let us adore him. Alleluia.',
            '',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 403,
        text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
      },
    ],
  },
  {
    id: 'antiphon-ascension',
    title: 'The antiphon',
    opens: ['alleluia christ the lord'],
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          [
            'Alleluia. Christ the Lord ascended into heaven: O come, let us adore him. Alleluia.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Alleluia. Christ the Lord has ascended into heaven: Come let us adore him. Alleluia.',
            '',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 403,
        text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
      },
    ],
  },
  {
    id: 'antiphon-pentecost',
    title: 'The antiphon',
    opens: ['alleluia the spirit of the lord'],
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          [
            'Alleluia. The Spirit of the Lord filleth the world: O come, let us adore him. Alleluia.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Alleluia. The Spirit of the Lord renews the face of the earth: Come let us adore him. Alleluia.',
            '',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 403,
        text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
      },
    ],
  },
  {
    id: 'antiphon-trinity',
    title: 'The antiphon',
    opens: [
      'father son and holy spirit one god',
      'father son and holy ghost one god',
    ],
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          [
            'Father, Son, and Holy Ghost, One God: O come, let us adore him.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          ['Father, Son, and Holy Spirit, one God: Come let us adore him.', ''],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 403,
        text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
      },
    ],
  },
  {
    id: 'antiphon-earth',
    title: 'The antiphon',
    opens: ['the earth is the lords for he made it'],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'The earth is the Lord’s for he made it: Come let us adore him.',
            '',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 403,
        text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
      },
    ],
  },
  {
    id: 'antiphon-worship',
    title: 'The antiphon',
    opens: ['worship the lord in the beauty of holiness'],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Worship the Lord in the beauty of holiness: Come let us adore him.',
            '',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 403,
        text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
      },
    ],
  },
  {
    id: 'antiphon-mercy',
    title: 'The antiphon',
    opens: ['the mercy of the lord is everlasting'],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          ['The mercy of the Lord is everlasting: Come let us adore him.', ''],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 403,
        text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
      },
    ],
  },
  {
    id: 'antiphon-incarnation',
    title: 'The antiphon',
    opens: ['the word was made flesh and dwelt'],
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [['The Word was made flesh: O come, let us adore him.', '']],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            '[Alleluia.] The Word was made flesh and dwelt among us: Come let us adore him. [Alleluia.]',
            '',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 403,
        text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
      },
    ],
  },
  {
    id: 'antiphon-saints',
    title: 'The antiphon',
    opens: ['the lord is glorious in his saints'],
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          ['The Lord is glorious in his saints: O come, let us adore him.', ''],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            '[Alleluia.] The Lord is glorious in his saints: Come let us adore him. [Alleluia.]',
            '',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 403,
        text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
      },
    ],
  },
  {
    id: 'venite',
    title: 'Venite, exultemus Domino',
    opens: ['o come let us sing unto the lord'],
    passages: ['venite-procter', 'venite'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'O come, let us sing unto the Lord: let us heartily rejoice in the strength of our salvation.\nLet us come before his presence with thanksgiving: and shew ourselves glad in him with Psalms.\nFor the Lord is a great God: and a great King above all gods.\nIn his hand are all the corners of the earth: and the strength of the hills is his also.\nThe sea is his, and he made it: and his hands prepared the dry land.\nO come, let us worship and fall down: and kneel before the Lord our Maker.\nFor he is the Lord our God: and we are the people of his pasture, and the sheep of his hand.\nTo day if ye will hear his voice, harden not your hearts: as in the provocation, and as in the day of temptation in the wilderness;\nWhen your fathers tempted me: proved me, and saw my works.\nForty years long was I grieved with this generation, and said: It is a people that do err in their hearts, for they have not known my ways.\nUnto whom I sware in my wrath: that they should not enter into my rest.',
            'Ps 95:1-11',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 403,
        text: 'The 95th Psalm has been sung in the Western Church from a very remote period, before the Psalms of the first nocturn.',
      },
    ],
  },
  {
    id: 'te-deum',
    title: 'Te Deum laudamus',
    opens: ['we praise you o god', 'we praise thee o god'],
    passages: ['hymns', 'te-deum', 'te-deum-procter'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'We praise thee, O God: we acknowledge thee to be the Lord.',
            '1 Chron 29:13; Ps 86:9-10; 113:1; Is 12:1-2; Rev 15:4; 19:5; Ps 135:1-3',
            ['acclaim you as lord', 'thee to be the lord'],
          ],
          [
            'All the earth doth worship thee: the Father everlasting.',
            'Gen 21:33; Ps 66:4; 90:2; 96:1; 98:4, 7; 145:4, 10; Is 9:6; 40:28; 63:16; Is 45:23; Jer 10:10; Phil 2:10; Rev 5:11, 13',
            ['father everlasting'],
          ],
          [
            'To thee all Angels cry aloud: the Heavens, and all the Powers therein.',
            'Neh 9:6; Ps 19:1-2; 103:20-21; 148:2-4; Dan 7:10; Rev 7:11',
            ['all the powers of heaven', 'all the powers therein'],
          ],
          [
            'To thee Cherubin and Seraphin: continually do cry, Holy, Holy, Holy: Lord God of Sabaoth;\nHeaven and earth are full of the Majesty: of thy glory.',
            'Ex 15:11; Is 6:2-3; Jer 23:24; James 5:4; Rev 4:8; 15:3; Num 14:21; 1 Chron 16:27; Neh 9:6-7; Ps 99:1; 104:24; 119:64; Rom 9:29',
            ['full of your glory', 'majesty of thy glory'],
          ],
          [
            'The glorious company of the Apostles: praise thee.\nThe goodly fellowship of the Prophets: praise thee.\nThe noble army of Martyrs: praise thee.',
            'Acts 4:24; 10:43; 16:25; Rev 7:9-15; 20:4; Ps 145:10-11',
            ['army of martyrs praise you', 'army of martyrs praise thee'],
          ],
          [
            'The holy Church throughout all the world: doth acknowledge thee;\nThe Father: of an infinite Majesty;\nThine honourable, true: and only Son: Also the Holy Ghost: the Comforter.',
            '1 Chron 29:11; Ps 72:15, 17, 19; 104:1; 145:10, 12; Matt 28:19; John 5:23; 14:26; Acts 9:31; 19:1-6; 20:28; 1 Cor 1:2; 2 Cor 3:17; Col 1:5-6, 18; Heb 1:5-6; 1 Pet 2:7; 1 John 5:20; Ps 2:7; Matt 11:25; John 14:6; 15:26; 2 Pet 1:17; 1 John 2:22-23; 4:3; 5:7',
            ['advocate and guide', 'the comforter'],
          ],
          [
            'Thou art the King of Glory: O Christ.',
            'Ps 24:10; Matt 19:28; Heb 1:8; James 2:1; Is 40:5; 44:6',
            ['king of glory o christ', 'king of glory'],
          ],
          [
            'Thou art the everlasting Son: of the Father.',
            'Ps 2:7; Prov 8:22-31; Is 9:6; Mic 5:2; Acts 9:20; Rev 22:13; John 1:18; 3:35; 5:23; Rom 15:16; Heb 13:8; Rev 1:8',
            ['son of the father'],
          ],
          [
            'When thou tookest upon thee to deliver man: thou didst not abhor the Virgin’s womb.',
            'Is 7:14; 63:5; Matt 1:20-23; Luke 1:35; Gal 4:4-5; Eph 4:9; Phil 2:7; 1 Thess 1:10; Heb 2:9, 14-15',
            ['virgins womb', 'born of a virgin'],
          ],
          [
            'When thou hadst overcome the sharpness of death: thou didst open the Kingdom of Heaven to all believers.',
            'Matt 13:43; John 3:36; 14:2; 17:24; 1 Cor 15:20, 23, 55, 57; 2 Pet 1:11; Eph 2:18; 1 Thess 4:14-17; Heb 3:19; 12:2',
            ['to all believers'],
          ],
          [
            'Thou sittest at the right hand of God: in the glory of the Father.',
            'Ps 110:1; Mark 16:19; John 17:5; Acts 7:55-56; Heb 8:1; 1 Pet 3:22; Eph 1:20-21; Col 3:1; 1 Pet 1:21',
            ['right hand in glory', 'glory of the father'],
          ],
          [
            'We believe that thou shalt come: to be our Judge.',
            'Gen 18:25; 1 Sam 2:10; Matt 16:27; 25:31-46; John 5:22; Acts 10:42; Rom 14:10; Heb 9:27; Rev 20:12; Jude 14-15',
            ['to be our judge'],
          ],
          [
            'We therefore pray thee, help thy servants: whom thou hast redeemed with thy precious blood.',
            'Ps 72:15; 79:9; Acts 7:59; Rom 6:16; Eph 1:7; Heb 4:16; 1 Pet 1:18-19; Ps 119:49; Mark 9:24; John 15:5; 1 Cor 7:23',
            ['your own blood', 'thy precious blood'],
          ],
          [
            'Make them to be numbered with thy Saints: in glory everlasting.',
            'Ezek 9:4, 6; Mal 3:17; Rom 9:23-24; Phil 4:3; Col 1:12; 2 Tim 4:8; 1 Pet 5:10; Rev 7:4, 9; Acts 15:11; Eph 1:18; 2 Thess 1:10; 2 Tim 2:10',
            ['glory everlasting'],
          ],
          [
            'O Lord, save thy people: and bless thine heritage.\nGovern them: and lift them up for ever.',
            'Ps 3:3; 28:9; 67:4; 80:19; 115:12-13; Matt 2:6; John 12:32; 1 Sam 2:7; Ps 72:4, 13; 113:7; 145:19; Prov 3:6; Is 61:8; Jer 31:7, 33',
            ['now and always', 'lift them up for ever'],
          ],
          [
            'Day by day: we magnify thee;',
            'Ps 34:3; 40:16; 72:15; 145:2; 2 Sam 7:26',
            ['day by day we bless you', 'day by day we magnify thee'],
          ],
          [
            'And we worship thy Name: ever world without end.',
            'Ps 35:27; 84:4; Matt 28:9; Phil 2:10; Rev 7:15; Ps 29:2; 145:1; Is 26:13; Matt 2:2; Phil 2:9; Heb 1:6; 2 Pet 3:18',
            ['praise your name for ever', 'world without end'],
          ],
          [
            'Vouchsafe, O Lord: to keep us this day without sin.',
            'Gen 20:6; 1 Sam 2:9; Ps 19:13; 119:11, 133; Matt 6:13; Rom 6:6-7; Ps 141:3; 1 John 2:1',
            ['from all sin', 'without sin'],
          ],
          [
            'O Lord, have mercy upon us: have mercy upon us.\nO Lord, let thy mercy lighten upon us: as our trust is in thee.',
            'Ps 4:6; 33:18, 22; 57:1; 123:3; Matt 9:29; Luke 18:13; 1 Pet 2:6; 2 Sam 22:29; Ps 5:7; 32:10; 69:13, 16',
            ['put our trust in you', 'trust is in thee'],
          ],
          [
            'O Lord, in thee have I trusted: let me never be confounded.',
            'Ps 13:5; 22:4-5; 31:1; 71:1; Is 45:17; Ps 25:3; 34:22; Is 54:4; 66:5',
            ['put to shame', 'be confounded'],
          ],
        ],
        lines: true,
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 407,
        text: 'Recent researches have discovered the real author in Niceta, missionary Bishop of Remesiana in Dacia at the end of the fourth century.',
      },
    ],
    original: {
      work: 'procter',
      leaf: 407,
      label: 'Latin text',
    },
  },
  {
    id: 'benedictus',
    title: 'Benedictus',
    opens: [
      'blessed be the lord the god of israel',
      'blessed be the lord god of israel',
    ],
    passages: ['benedictus'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'Blessed be the Lord God of Israel: for he hath visited and redeemed his people;\nAnd hath raised up a mighty salvation for us: in the house of his servant David;\nAs he spake by the mouth of his holy Prophets: which have been since the world began;\nThat we should be saved from our enemies: and from the hands of all that hate us.\nTo perform the mercy promised to our forefathers: and to remember his holy Covenant;\nTo perform the oath which he sware to our forefather Abraham: that he would give us;\nThat we being delivered out of the hand of our enemies: might serve him without fear;\nIn holiness and righteousness before him: all the days of our life.\nAnd thou, Child, shalt be called the Prophet of the Highest: for thou shalt go before the face of the Lord to prepare his ways;\nTo give knowledge of salvation unto his people: for the remission of their sins,\nThrough the tender mercy of our God: whereby the day-spring from on high hath visited us;\nTo give light to them that sit in darkness, and in the shadow of death: and to guide our feet into the way of peace.',
            'Luke 1:68-79',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'wheatly',
        leaf: 166,
        text: 'the hymn that was composed by good old Zacharias, at the circumcision of his son, St. John the Baptist',
      },
    ],
  },
  {
    id: 'benedicite',
    title: 'Benedicite, omnia opera Domini',
    opens: [
      'glorify the lord all you works of the lord',
      'o all ye works of the lord',
    ],
    passages: ['benedicite'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'O all ye Works of the Lord, bless ye the Lord: praise him, and magnify him for ever.\nO ye Angels of the Lord, bless ye the Lord: praise him, and magnify him for ever.\nO ye Heavens, bless ye the Lord: praise him, and magnify him for ever.\nO ye Waters that be above the firmament, bless ye the Lord: praise him, and magnify him for ever.\nO all ye Powers of the Lord, bless ye the Lord: praise him, and magnify him for ever.\nO ye Sun and Moon, bless ye the Lord: praise him, and magnify him for ever.\nO ye Stars of heaven, bless ye the Lord: praise him, and magnify him for ever.\nO ye Showers and Dew, bless ye the Lord: praise him, and magnify him for ever.\nO ye Winds of God, bless ye the Lord: praise him, and magnify him for ever.\nO ye Fire and Heat, bless ye the Lord: praise him, and magnify him for ever.\nO ye Winter and Summer, bless ye the Lord: praise him, and magnify him for ever.\nO ye Dews and Frosts, bless ye the Lord: praise him, and magnify him for ever.\nO ye Frost and Cold, bless ye the Lord: praise him, and magnify him for ever.\nO ye Ice and Snow, bless ye the Lord: praise him, and magnify him for ever.\nO ye Nights and Days, bless ye the Lord: praise him, and magnify him for ever.\nO ye Light and Darkness, bless ye the Lord: praise him, and magnify him for ever.\nO ye Lightnings and Clouds, bless ye the Lord: praise him, and magnify him for ever.\nO let the Earth bless the Lord: yea, let it praise him, and magnify him for ever.\nO ye Mountains and Hills, bless ye the Lord: praise him, and magnify him for ever.\nO all ye Green Things upon the earth, bless ye the Lord: praise him, and magnify him for ever.\nO ye Wells, bless ye the Lord: praise him, and magnify him for ever.\nO ye Seas and Floods, bless ye the Lord: praise him, and magnify him for ever.\nO ye Whales, and all that move in the waters, bless ye the Lord: praise him, and magnify him for ever.\nO all ye Fowls of the air, bless ye the Lord: praise him, and magnify him for ever.\nO all ye Beasts and Cattle, bless ye the Lord: praise him, and magnify him for ever.\nO ye Children of Men, bless ye the Lord: praise him, and magnify him for ever.\nO let Israel bless the Lord: praise him, and magnify him for ever.\nO ye Priests of the Lord, bless ye the Lord: praise him, and magnify him for ever.\nO ye Servants of the Lord, bless ye the Lord: praise him, and magnify him for ever.\nO ye Spirits and Souls of the Righteous, bless ye the Lord: praise him, and magnify him for ever.\nO ye holy and humble Men of heart, bless ye the Lord: praise him, and magnify him for ever.\nO Ananias, Azarias, and Misael, bless ye the Lord: praise him, and magnify him for ever.',
            '',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'wheatly',
        leaf: 164,
        text: 'The other was an ancient hymn in the Jewish Church, and adopted into the public devotions of the Christians from the most early times.',
      },
    ],
  },
  {
    id: 'jubilate',
    title: 'Jubilate Deo',
    opens: [
      'o be joyful in the lord all you lands',
      'o be joyful in the lord all ye lands',
    ],
    passages: ['jubilate'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'O be joyful in the Lord, all ye lands: serve the Lord with gladness, and come before his presence with a song.\nBe ye sure that the Lord he is God; it is he that hath made us, and not we ourselves: we are his people, and the sheep of his pasture.\nO go your way into his gates with thanksgiving, and into his courts with praise: be thankful unto him, and speak good of his Name.\nFor the Lord is gracious, his mercy is everlasting: and his truth endureth from generation to generation.',
            'Ps 100',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'wheatly',
        leaf: 167,
        text: 'For variety the hundredth psalm was also appointed by king Edward’s second book',
      },
    ],
  },
  {
    id: 'magnificat',
    title: 'Magnificat',
    opens: ['my soul magnifies the lord', 'my soul doth magnify the lord'],
    passages: ['evening-procter', 'magnificat'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'My soul doth magnify the Lord: and my spirit hath rejoiced in God my Saviour.\nFor he hath regarded: the lowliness of his hand-maiden.\nFor behold, from henceforth: all generations shall call me blessed.\nFor he that is mighty hath magnified me: and holy is his Name.\nAnd his mercy is on them that fear him: throughout all generations.\nHe hath shewed strength with his arm: he hath scattered the proud in the imagination of their hearts.\nHe hath put down the mighty from their seat: and hath exalted the humble and meek.\nHe hath filled the hungry with good things: and the rich he hath sent empty away.\nHe remembering his mercy hath holpen his servant Israel: as he promised to our forefathers, Abraham and his seed, for ever.',
            'Luke 1:46-55',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'wheatly',
        leaf: 165,
        text: 'the song of the blessed Virgin, called the Magnificat, from its first word in Latin. It is the first hymn recorded in the New Testament',
      },
    ],
  },
  {
    id: 'cantate-domino',
    title: 'Cantate Domino',
    opens: ['o sing unto the lord a new song'],
    passages: ['evening-procter', 'cantate-domino'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'O sing unto the Lord a new song: for he hath done marvellous things.\nWith his own right hand, and with his holy arm: hath he gotten himself the victory.\nThe Lord declared his salvation: his righteousness hath he openly shewed in the sight of the heathen.\nHe hath remembered his mercy and truth toward the house of Israel: and all the ends of the world have seen the salvation of our God.\nShew yourselves joyful unto the Lord, all ye lands: sing, rejoice, and give thanks.\nPraise the Lord upon the harp: sing to the harp with a psalm of thanksgiving.\nWith trumpets also and shawms: O shew yourselves joyful before the Lord the King.\nLet the sea make a noise, and all that therein is: the round world, and they that dwell therein.\nLet the floods clap their hands, and let the hills be joyful together before the Lord: for he cometh to judge the earth.\nWith righteousness shall he judge the world: and the people with equity.',
            'Ps 98',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'wheatly',
        leaf: 166,
        text: 'This was one of those which, I have already observed, was first added to king Edward’s second Common Prayer.',
      },
    ],
  },
  {
    id: 'nunc-dimittis',
    title: 'Nunc dimittis',
    opens: [
      'lord now let your servant depart in peace',
      'lord now lettest thou thy servant depart',
    ],
    passages: ['evening-procter', 'nunc-dimittis'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'Lord, now lettest thou thy servant depart in peace: according to thy word.\nFor mine eyes have seen: thy salvation, Which thou hast prepared: before the face of all people;\nTo be a light to lighten the Gentiles: and to be the glory of thy people Israel.',
            'Luke 2:29-32',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'wheatly',
        leaf: 167,
        text: 'The author of it is supposed to have been he whom the Jews call Simeon the Just, son to the famous Rabbi Hillel, a man of eminent integrity',
      },
    ],
  },
  {
    id: 'deus-misereatur',
    title: 'Deus misereatur',
    opens: [
      'may god be merciful unto us and bless us',
      'god be merciful unto us and bless us',
    ],
    passages: ['evening-procter', 'deus-misereatur'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'God be merciful unto us, and bless us: and shew us the light of his countenance, and be merciful unto us;\nThat thy way may be known upon earth: thy saving health among all nations.\nLet the people praise thee, O God: yea, let all the people praise thee.\nO let the nations rejoice and be glad: for thou shalt judge the folk righteously, and govern the nations upon earth.\nLet the people praise thee, O God: yea, let all the people praise thee.\nThen shall the earth bring forth her increase: and God, even our own God, shall give us his blessing.\nGod shall bless us: and all the ends of the world shall fear him.',
            'Ps 67',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'wheatly',
        leaf: 167,
        text: 'one of those that was introduced in king Edward’s second Liturgy',
      },
    ],
  },
  {
    id: 'cantemus-domino',
    title: 'Cantemus Domino',
    opens: [
      'i will sing to the lord for he is lofty',
      'i will sing unto the lord for he hath triumphed',
    ],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'I will sing to the Lord, for he is lofty and uplifted; the horse and its rider has he hurled into the sea.\nThe Lord is my strength and my refuge; the Lord has become my Savior.\nThis is my God and I will praise him, the God of my people and I will exalt him.\nThe Lord is a mighty warrior; Yahweh is his Name.\nThe chariots of Pharaoh and his army has he hurled into the sea; the finest of those who bear armor have been drowned in the Red Sea.\nThe fathomless deep has overwhelmed them; they sank into the depths like a stone.\nYour right hand, O Lord, is glorious in might; your right hand, O Lord, has overthrown the enemy.\nWho can be compared with you, O Lord, among the gods? who is like you, glorious in holiness, awesome in renown, and worker of wonders?\nYou stretched forth your right hand; the earth swallowed them up.\nWith your constant love you led the people you redeemed; with your might you brought them in safety to your holy dwelling.\nYou will bring them in and plant them on the mount of your possession,\nThe resting-place you have made for yourself, O Lord, the sanctuary, O Lord, that your hand has established.\nThe Lord shall reign for ever and for ever.',
            'Ex 15:1-6, 11-13, 17-18',
          ],
        ],
      },
    ],
    from: 'Exodus 15',
  },
  {
    id: 'ecce-deus',
    title: 'Ecce, Deus',
    opens: [
      'surely it is god who saves me',
      'surely it is god who doth save me',
    ],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Surely, it is God who saves me; I will trust in him and not be afraid.\nFor the Lord is my stronghold and my sure defense, and he will be my Savior.\nTherefore you shall draw water with rejoicing from the springs of salvation.\nAnd on that day you shall say, Give thanks to the Lord and call upon his Name;\nMake his deeds known among the peoples; see that they remember that his Name is exalted.\nSing the praises of the Lord, for he has done great things, and this is known in all the world.\nCry aloud, inhabitants of Zion, ring out your joy, for the great one in the midst of you is the Holy One of Israel.',
            'Is 12:2-6',
          ],
        ],
      },
    ],
    from: 'Isaiah 12',
  },
  {
    id: 'quaerite-dominum',
    title: 'Quaerite Dominum',
    opens: ['seek the lord while he wills', 'seek the lord while he willeth'],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Seek the Lord while he wills to be found; call upon him when he draws near.\nLet the wicked forsake their ways and the evil ones their thoughts;\nAnd let them turn to the Lord, and he will have compassion, and to our God, for he will richly pardon.\nFor my thoughts are not your thoughts, nor your ways my ways, says the Lord.\nFor as the heavens are higher than the earth, so are my ways higher than your ways, and my thoughts than your thoughts.\nFor as rain and snow fall from the heavens and return not again, but water the earth,\nBringing forth life and giving growth, seed for sowing and bread for eating,\nSo is my word that goes forth from my mouth; it will not return to me empty;\nBut it will accomplish that which I have purposed, and prosper in that for which I sent it.',
            'Is 55:6-11',
          ],
        ],
      },
    ],
    from: 'Isaiah 55',
  },
  {
    id: 'surge-illuminare',
    title: 'Surge, illuminare',
    opens: [
      'arise shine for your light has come',
      'arise shine for thy light has come',
      'arise shine for thy light is come',
    ],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Arise, shine, for your light has come, and the glory of the Lord has dawned upon you.\nFor behold, darkness covers the land; deep gloom enshrouds the peoples.\nBut over you the Lord will rise, and his glory will appear upon you.\nNations will stream to your light, and kings to the brightness of your dawning.\nYour gates will always be open; by day or night they will never be shut.\nThey will call you, The City of the Lord, The Zion of the Holy One of Israel.\nViolence will no more be heard in your land, ruin or destruction within your borders.\nYou will call your walls, Salvation, and all your portals, Praise.\nThe sun will no more be your light by day; by night you will not need the brightness of the moon.\nThe Lord will be your everlasting light, and your God will be your glory.',
            'Is 60:1-3, 11, 14, 18-19',
          ],
        ],
      },
    ],
    from: 'Isaiah 60',
  },
  {
    id: 'kyrie-pantokrator',
    title: 'Kyrie Pantokrator',
    opens: ['o lord and ruler of the hosts of heaven'],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'A Song of Penitence. Prayer of Manasseh, 1-2, 4, 6-7, 11-15\nO Lord and Ruler of the hosts of heaven, God of Abraham, Isaac, and Jacob, and of all their righteous offspring:\nYou made the heavens and the earth, with all their vast array.\nAll things quake with fear at your presence; they tremble because of your power.\nBut your merciful promise is beyond all measure; it surpasses all that our minds can fathom.\nO Lord, you are full of compassion, long-suffering, and abounding in mercy.\nYou hold back your hand; you do not punish as we deserve.\nIn your great goodness, Lord, you have promised forgiveness to sinners, that they may repent of their sin and be saved.\nAnd now, O Lord, I bend the knee of my heart, and make my appeal, sure of your gracious goodness.\nI have sinned, O Lord, I have sinned, and I know my wickedness only too well.\nTherefore I make this prayer to you: Forgive me, Lord, forgive me.\nDo not let me perish in my sin, nor condemn me to the depths of the earth.\nFor you, O Lord, are the God of those who repent, and in me you will show forth your goodness.\nUnworthy as I am, you will save me, in accordance with your great mercy, and I will praise you without ceasing all the days of my life.\nFor all the powers of heaven sing your praises, and yours is the glory to ages of ages. Amen.',
            '',
          ],
        ],
      },
    ],
    from: 'the Prayer of Manasseh',
  },
  {
    id: 'dignus-es',
    title: 'Dignus es',
    opens: [
      'splendor and honor and kingly power',
      'thou art worthy o lord our god',
    ],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Splendor and honor and kingly power are yours by right, O Lord our God,\nFor you created everything that is, and by your will they were created and have their being;\nAnd yours by right, O Lamb that was slain, for with your blood you have redeemed for God,\nFrom every family, language, people, and nation, a kingdom of priests to serve our God.\nAnd so, to him who sits upon the throne, and to Christ the Lamb,\nBe worship and praise, dominion and splendor, for ever and for evermore.',
            'Rev 4:11; 5:9-10, 13',
          ],
        ],
      },
    ],
    from: 'Revelation 4 and 5',
  },
  {
    id: 'magna-et-mirabilia',
    title: 'Magna et mirabilia',
    opens: ['o ruler of the universe lord god'],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'O ruler of the universe, Lord God, great deeds are they that you have done, surpassing human understanding.\nYour ways are ways of righteousness and truth, O King of all the ages.\nWho can fail to do you homage, Lord, and sing the praises of your Name? for you only are the Holy One.\nAll nations will draw near and fall down before you, because your just and holy works have been revealed.',
            'Rev 15:3-4',
          ],
        ],
      },
    ],
    from: 'Revelation 15',
  },
  {
    id: 'benedictus-es',
    title: 'Benedictus es, Domine',
    opens: [
      'glory to you lord god of our fathers',
      'blessed art thou o lord god of our fathers',
    ],
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928',
        parts: [
          [
            'Blessed art thou, O Lord God of our fathers; praised and exalted above all for ever.\nBlessed art thou for the Name of thy Majesty; praised and exalted above all for ever.\nBlessed art thou in the temple of thy holiness; praised and exalted above all for ever.\nBlessed art thou that beholdest the depths, and dwellest between the Cherubim: praised and exalted above all for ever.\nBlessed art thou on the glorious throne of thy Kingdom: praised and exalted above all for ever.\nBlessed art thou in the firmament of heaven: praised and exalted above all for ever.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'A Song of Praise. Song of the Three Young Men, 29-34\nGlory to you, Lord God of our fathers; you are worthy of praise; glory to you.\nGlory to you for the radiance of your holy Name; we will praise you and highly exalt you for ever.\nGlory to you in the splendor of your temple; on the throne of your majesty, glory to you.\nGlory to you, seated between the Cherubim; we will praise you and highly exalt you for ever.\nGlory to you, beholding the depths; in the high vault of heaven, glory to you.\nGlory to you, Father, Son, and Holy Spirit; we will praise you and highly exalt you for ever.',
            '',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 407,
        text: 'The Benedictus es domine, the Mozarabic form of Benedicite, is sung daily in Lent according to that use.',
      },
    ],
  },
  {
    id: 'gloria-in-excelsis',
    title: 'Gloria in excelsis',
    opens: ['glory to god in the highest', 'glory be to god on high'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'Glory be to God on high, and in earth peace, good will towards men.',
            'Is 57:19; Matt 21:9; 26:30; Luke 2:14; John 14:27; 2 Cor 5:19; 1 John 4:9-10; Rev 4:9-11',
            ['his people on earth', 'good will towards men'],
          ],
          [
            'We praise thee, we bless thee, we worship thee,',
            '1 Chron 29:13; Neh 9:5; Ps 29:2; 72:18-19; 86:9-10; 145:10, 21; Rev 5:13; 7:11-12; Ps 95:6',
            ['we worship you', 'we worship thee'],
          ],
          [
            'we glorify thee, we give thanks to thee for thy great glory, O Lord God, heavenly King, God the Father Almighty.',
            'Gen 17:1; Ex 6:3; Ps 41:13; 75:1; 86:9; 104:31; Jer 10:10; Ezek 3:12; Dan 4:37; Matt 5:16; John 15:8; Rev 11:17',
            ['praise you for your glory', 'god the father almighty'],
          ],
          [
            'O Lord, the only-begotten Son Jesu Christ; O Lord God, Lamb of God, Son of the Father, that takest away the sins of the world, have mercy upon us. Thou that takest away the sins of the world, have mercy upon us. Thou that takest away the sins of the world, receive our prayer. Thou that sittest at the right hand of God the Father, have mercy upon us.',
            'Ps 4:1; 143:1; Matt 3:17; Mark 16:19; Luke 17:13; John 1:14, 29; 13:13; 14:14; Acts 7:59; 13:38; 1 Cor 1:1-2; 1 John 5:14; 1 Tim 1:15; 1 John 1:7',
            [
              'at the right hand of the father',
              'at the right hand of god the father',
            ],
          ],
          [
            'For thou only art holy; thou only art the Lord; thou only, O Christ, with the Holy Ghost, art most high in the glory of God the Father. Amen.',
            '1 Sam 2:2; Ps 92:8; 99:9; John 17:5, 11, 21; Rom 9:5; 1 Cor 8:6; Eph 2:18; 1 Tim 6:15; Rev 15:3-4',
            ['in the glory of god the father'],
          ],
        ],
      },
    ],
    adapted: true,
    passages: ['gloria-in-excelsis'],
    source: [
      {
        work: 'blunt',
        leaf: 422,
        text: 'The Gloria in Excelsis,—or, as it is called in the Oriental Church, ‘The Angelical Hymn,’ or ‘Great Doxology,’—is of great antiquity, having been used from very early times as a daily morning hymn',
      },
    ],
    original: {
      work: 'blunt',
      leaf: 422,
      label: 'Greek text',
    },
  },
  {
    id: 'pascha-nostrum',
    title: 'Pascha nostrum',
    opens: ['alleluia christ our passover', 'christ our passover'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        lines: true,
        parts: [
          [
            'Christ our passover is sacrificed for us: therefore let us keep the feast;\nNot with the old leaven, nor with the leaven of malice and wickedness: but with the unleavened bread of sincerity and truth.',
            '1 Cor 5:7',
            ['sincerity and truth'],
          ],
          [
            'Christ being raised from the dead dieth no more: death hath no more dominion over him.\nFor in that he died, he died unto sin once: but in that he liveth, he liveth unto God.\nLikewise reckon ye also yourselves to be dead indeed unto sin: but alive unto God through Jesus Christ our Lord.',
            'Rom 6:9',
            ['jesus christ our lord'],
          ],
          [
            'Christ is risen from the dead: and become the first-fruits of them that slept.\nFor since by man came death: by man came also the resurrection of the dead.\nFor as in Adam all die: even so in Christ shall all be made alive.',
            '1 Cor 15:20',
            ['shall all be made alive'],
          ],
        ],
      },
    ],
    passages: ['easter-anthems', 'easter-procter'],
    source: [
      {
        work: 'procter',
        leaf: 567,
        text: 'From this service are derived the present Easter anthems.',
      },
    ],
  },
  {
    id: 'phos-hilaron',
    title: 'Phos hilaron',
    opens: ['o gladsome light'],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979evening',
        parts: [
          [
            'O gracious Light,\npure brightness of the everliving Father in heaven,\nO Jesus Christ, holy and blessed!\nNow as we come to the setting of the sun,\nand our eyes behold the vesper light,\nwe sing your praises, O God: Father, Son, and Holy Spirit.\nYou are worthy at all times to be praised by happy voices,\nO Son of God, O Giver of life,\nand to be glorified through all the worlds.',
            '',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'julian',
        leaf: 903,
        text: 'The author of this hymn, which is found in the Service Book of the Greek Church as a Vesper Hymn, is unknown. It was quoted by St. Basil in the 4th century as of unknown authorship and date',
      },
      {
        work: 'julian',
        leaf: 903,
        text: 'This hymn was sung in the ancient Church at the Lighting of the Lamps, and hence is known as ‘The Candlelight Hymn.’',
      },
    ],
    original: {
      work: 'julian',
      leaf: 903,
      label: 'Greek text',
    },
  },
  {
    id: 'apostles-creed',
    title: 'The Creed',
    opens: ['i believe in god the father almighty'],
    passages: ['creed', 'creed-procter'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'I believe in God',
            'Deut 4:35; 2 Chron 20:20; John 4:24; 1 Cor 8:4; 1 Thess 1:9; Heb 11:6; Gen 15:6; Is 43:10; Acts 14:17; Rom 1:19-20',
            ['i believe in god'],
          ],
          [
            'the Father Almighty,',
            'Jer 32:17-18, 27; Mal 2:10; Matt 19:26; John 10:29; 1 Cor 8:6; Rev 19:6; Gen 17:1; 18:14; 35:11',
            ['the father almighty'],
          ],
          [
            'Maker of heaven and earth:',
            'Gen 1:1; Ex 20:11; Ps 102:25; Is 45:18; 48:12-13; Mal 2:10; Ps 33:6-9; 104:24; 148:4-5; Is 64:8; Acts 4:24',
            ['heaven and earth'],
          ],
          [
            'And in Jesus Christ his only Son our Lord:',
            'Matt 1:21; Luke 2:11; John 3:18; 6:29, 67-69; 13:13; 14:1; 20:31; Acts 8:37; 1 John 4:9; Gen 49:10; Ps 2:7; Luke 1:31, 35; John 1:18; 2 Cor 1:3; 1 Tim 1:15; Heb 2:14; 1 Pet 1:20',
            ['son our lord'],
          ],
          [
            'Who was conceived by the Holy Ghost, Born of the Virgin Mary:',
            'Is 7:14; Matt 1:20, 22-25; Luke 1:26-35; Is 9:6; Luke 2:7, 21; Gal 4:4; Phil 2:7; Heb 2:17',
            ['virgin mary'],
          ],
          [
            'Suffered under Pontius Pilate, Was crucified, dead, and buried:',
            'Matt 12:40; 26:38; 27:1-2, 26-31, 50, 59-60; Mark 9:12; Luke 22:44; 1 Pet 4:1; Dan 9:26; Mark 14:21; Luke 23:46; John 19:30; Acts 26:23',
            ['buried'],
          ],
          [
            'He descended into hell; The third day he rose again from the dead:',
            'Ps 16:10; Is 5:14; Acts 2:24, 27; Rom 4:24-25; 1 Cor 15:4; Eph 4:9; Matt 28:1; Luke 23:43; 24:39; John 20:20, 27',
            ['rose again from the dead', 'rose again'],
          ],
          [
            'He ascended into heaven, And sitteth on the right hand of God the Father Almighty:',
            'Mark 16:19; Luke 24:51; Acts 1:9; 7:56; Eph 4:10; Heb 6:20; 10:12; 1 Pet 3:21-22; Ps 68:18; John 6:62; 20:17',
            [
              'right hand of the father',
              'right hand of god the father almighty',
            ],
          ],
          [
            'From thence he shall come to judge the quick and the dead.',
            'Matt 25:31-46; John 5:22, 27; Acts 10:42; 1 Thess 4:16-17; 2 Tim 4:1; Ps 96:13; 98:9; Matt 24:30-31; Rom 14:9; 1 Cor 15:51; Jude 14-15',
            ['the living and the dead', 'the quick and the dead'],
          ],
          [
            'I believe in the Holy Ghost:',
            'Matt 28:19; Mark 3:29; Acts 5:3-4; 19:1-6; 2 Cor 13:14; Matt 12:31; John 15:26; 16:7; Heb 3:7; Eph 1:17; 2 Pet 1:21; 1 John 5:7',
            ['holy spirit', 'holy ghost'],
          ],
          [
            'The holy Catholick Church;',
            'Matt 13:24-30, 47-48; 16:18; 22:9-10; John 10:16; 17:20-21; 1 Cor 10:17; 12:12; Eph 2:19-22; 5:25-27; Col 1:18; 2 Tim 1:9; Heb 11:40; 12:22-23; Rev 5:9; Acts 7:38; 1 Cor 15:9; Eph 1:22-23',
            ['catholic church'],
          ],
          [
            'The Communion of Saints:',
            'John 17:21; Acts 2:42; Rom 1:7; 1 Cor 12:12-27; Eph 4:4; Phil 3:20; 1 Pet 1:15-16; 1 John 1:3, 7; Rev 1:9; Mal 3:16; Rom 12:5; 15:25; 2 Cor 13:14; Eph 1:1; Heb 12:22-23',
            ['communion of saints'],
          ],
          [
            'The Forgiveness of sins:',
            'Ps 130:4; Luke 24:47; Acts 13:38; Rom 4:7-8; Eph 1:7; Heb 9:22; 1 John 2:1-2; Jer 31:34; Luke 6:37; 2 Cor 5:19; Heb 10:12; James 5:15; 1 John 3:4',
            ['forgiveness of sins'],
          ],
          [
            'The Resurrection of the body,',
            'Is 26:19; John 5:28-29; Rom 8:23; 1 Cor 15:22, 52; Rev 20:12-13; Dan 12:2; Matt 22:32; Rom 8:11; 1 Thess 4:17',
            ['resurrection of the body'],
          ],
          [
            'And the Life everlasting. Amen.',
            'Matt 13:43; 25:46; Mark 9:44; John 3:16; Rev 14:11; 22:3, 5; Ps 16:11; Eccles 11:3; John 12:50; 2 Cor 5:10; Gal 6:8; 1 Tim 1:16',
            ['life everlasting'],
          ],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 413,
        text: 'What is called the Apostles’ Creed is the old Roman baptismal creed',
      },
    ],
  },
  {
    id: 'salutation',
    title: 'The Lord be with you',
    opens: ['the lord be with you'],
    passages: ['suffrages-procter', 'before-lords-prayer'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'The Lord be with you.\nAnswer. And with thy spirit.',
            'Ruth 2:4; Ps 129:8; Gal 6:18; 2 Thess 3:16; 2 Tim 4:22; Philem 25; 2 John 10',
            ['with your spirit', 'with thy spirit'],
          ],
          [
            'Priest. Let us pray.',
            'Phil 4:6; James 5:13; Acts 21:5',
            ['let us pray'],
          ],
        ],
        lines: true,
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 420,
        text: 'the mutual salutation of minister and people, which is of primitive if not Apostolic origin',
      },
    ],
  },
  {
    id: 'kyrie',
    title: 'Lord, have mercy upon us',
    opens: ['lord have mercy upon us'],
    passages: ['suffrages-procter', 'before-lords-prayer'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'Lord, have mercy upon us.\nChrist, have mercy upon us.\nLord, have mercy upon us.',
            'Ps 6:2; 123:3; Luke 17:13',
          ],
        ],
        lines: true,
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 421,
        text: 'In the old Latin Offices the Greek words Kyrie eleison were retained here, as at Mass, and each clause was usually thrice repeated.',
      },
    ],
  },
  {
    id: 'lords-prayer',
    title: 'The Lord’s Prayer',
    opens: ['our father who art in heaven', 'our father in heaven'],
    passages: [
      'old-introduction-procter',
      'lords-prayer',
      'lords-prayer-again',
    ],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'Our Father, which art in heaven, Hallowed be thy Name. Thy kingdom come. Thy will be done in earth, As it is in heaven. Give us this day our daily bread. And forgive us our trespasses, As we forgive them that trespass against us. And lead us not into temptation, But deliver us from evil. For thine is the kingdom, and the power, and the glory, For ever and ever. Amen.',
            'Matt 6:9-13; Luke 11:2-4',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 400,
        text: 'The first allusion to its use at the beginning of the Hours comes from S. Benedict of Aniane (810)',
      },
    ],
  },
  {
    id: 'suffrages',
    title: 'The versicles',
    opens: ['o lord show your mercy upon us', 'o lord show thy mercy upon us'],
    passages: ['suffrages-procter', 'after-lords-prayer'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'O Lord, shew thy mercy upon us.\nAnswer. And grant us thy salvation.',
            'Ps 50:23; 85:7; Jer 42:12; Ps 35:3; 119:41',
            ['us your salvation', 'us thy salvation'],
          ],
          [
            'Priest. O Lord, save the Queen.',
            '1 Sam 10:24; 2 Kings 11:12; 1 Kings 1:34',
            ['those who govern us'],
          ],
          [
            'Answer. And mercifully hear us when we call upon thee.',
            '1 Kings 8:30; 2 Chron 6:42; Ps 20:9; Ps 4:1; 69:13',
            ['justice and truth'],
          ],
          [
            'Priest. Endue thy Ministers with righteousness.\nAnswer. And make thy chosen people joyful.',
            '2 Chron 6:41; Ps 132:9, 16; Is 61:10; Ps 5:11; 72:1; Is 56:7',
            ['sing with joy', 'chosen people joyful'],
          ],
          [
            'Priest. O Lord, save thy people.\nAnswer. And bless thine inheritance.',
            'Deut 26:15; Ps 28:9; 74:2; Jer 31:7; 2 Sam 22:28; Ps 68:9; Is 19:25',
            ['bless your inheritance', 'bless thine inheritance'],
          ],
          [
            'Priest. Give peace in our time, O Lord.',
            '1 Chron 22:9; Ps 22:11; 29:11; 108:12; Is 26:12; John 14:27',
            ['our time o lord'],
          ],
          [
            'Answer. Because there is none other that fighteth for us, but only thou, O God.',
            'Ex 14:14; Josh 10:14; 2 Chron 32:8; Ps 20:7-8; 33:16-20; 60:11; 62:2; Josh 23:3, 10',
            ['mighty power'],
          ],
          [
            'Priest. O God, make clean our hearts within us.\nAnswer. And take not thy Holy Spirit from us.',
            'Gen 6:3; Ps 51:10-11; Ezek 36:27, 29; Matt 5:8; Zech 13:1; Rom 12:2; Eph 4:23',
            ['holy spirit from us'],
          ],
        ],
        lines: true,
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        lines: true,
        parts: [
          [
            'V. Show us your mercy, O Lord;\nR. And grant us your salvation.\nV. Clothe your ministers with righteousness;\nR. Let your people sing with joy.\nV. Give peace, O Lord, in all the world;\nR. For only in you can we live in safety.\nV. Lord, keep this nation under your care;\nR. And guide us in the way of justice and truth.\nV. Let your way be known upon earth;\nR. Your saving health among all nations.\nV. Let not the needy, O Lord, be forgotten;\nR. Nor the hope of the poor be taken away.\nV. Create in us clean hearts, O God;\nR. And sustain us with your Holy Spirit.',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 421,
        text: 'The Versicles seem to have been taken not directly from the suffrages of the Breviary … but rather from the following similar selection which was used in the form of ‘Bidding the Bedes’',
      },
      {
        work: 'hatchett',
        text: 'The ultimate source is Pss. 85:7; 20:9; 132:9; 28:11; 122:7 (as modified in the Primer of Henry VIII); and 51:11a and 12b.',
      },
    ],
    original: {
      work: 'procter',
      leaf: 421,
      label: 'Latin text',
    },
  },
  {
    id: 'collect-of-the-day',
    title: 'The collects',
    section: 'Collect(s) of the Day',
    passages: ['suffrages-procter', 'collects', 'three-collects'],
    texts: [],
    source: [
      {
        work: 'procter',
        leaf: 423,
        text: 'The Collects are not an ancient feature of the Hour Services: in early days each psalm was followed by private prayer, prostration, and a Collect summing up the private petitions: at a later date these disappeared and the element of prayer was represented only by the suffrages appended to the services other than Nocturns: then the Lord’s prayer was added to these and then the Collect was borrowed from the Mass to form their close.',
      },
    ],
  },
  {
    id: 'collect-sunday',
    title: 'On Sunday',
    opens: ['o god our king by the resurrection of'],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979prayers',
        parts: [
          [
            'O God our King, by the resurrection of your Son Jesus Christ on the first day of the week, you conquered sin, put death to flight, and gave us the hope of everlasting life: Redeem all our days by this victory; forgive our sins, banish our fears, make us bold to praise you and to do your will; and steel us to wait for the consummation of your kingdom on the last great Day; through the same Jesus Christ our Lord. Amen.',
          ],
        ],
      },
    ],
  },
  {
    id: 'collect-renewal',
    title: 'A Collect for the Renewal of Life',
    opens: ['o god the king eternal'],
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928family',
        parts: [
          [
            'O God, the King eternal, who dividest the day from the darkness, and turnest the shadow of death into the morning; Drive far off from us all wrong desires, incline our hearts to keep thy law, and guide our feet into the way of peace; that having done thy will with cheerfulness while it was day, we may, when the night cometh, rejoice to give thee thanks; through Jesus Christ our Lord. Amen.',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'O God, the King eternal, whose light divides the day from the night and turns the shadow of death into the morning: Drive far from us all wrong desires, incline our hearts to keep your law, and guide our feet into the way of peace; that, having done your will with cheerfulness during the day, we may, when night comes, rejoice to give you thanks; through Jesus Christ our Lord. Amen.',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'hatchett',
        text: 'The Rev. Dr. William Reed Huntington called this collect, which first appeared in his Materia Ritualis [1882], a “cento of phrases” from the daily morning prayers of William Bright’s Ancient Collects [1862] (pp. 5–8). The collect clearly was inspired by the canticle Benedictus Dominus Deus of the daily office.',
      },
    ],
  },
  {
    id: 'collect-peace',
    title: 'The second collect, for peace',
    opens: [
      'o god the author of peace and lover of concord',
      'o god who art the author of peace and lover of concord',
    ],
    passages: ['peace-blunt', 'gelasian', 'gregorian', 'three-collects'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'O God, who art the author of peace',
            'Ps 46:9; Ezek 34:25; Luke 2:14; Rom 15:33; 1 Cor 14:33; Is 45:7; Jer 14:13; Hag 2:9; 2 Thess 3:16',
            ['author of peace'],
          ],
          [
            'and lover of concord,',
            'Ps 133:1; Matt 5:9; John 13:34-35; Rom 15:5; Eph 4:3; 2 Cor 13:11',
            ['lover of concord'],
          ],
          [
            'in knowledge of whom standeth our eternal life,',
            'John 17:3; 1 John 5:20; John 8:19, 54-55; 2 Cor 4:6; 2 Thess 1:8',
            ['is eternal life', 'our eternal life'],
          ],
          [
            'whose service is perfect freedom;',
            'Matt 11:29-30; John 8:32, 36; Rom 6:20, 22; Gal 5:1; Ps 119:45; Is 61:1; 1 Cor 7:22; James 1:25',
            ['perfect freedom'],
          ],
          [
            'Defend us thy humble servants in all assaults of our enemies;',
            'Ps 7:1; 59:1; 143:12; Neh 1:10-11; Ps 9:12; 10:12; 79:2-6',
            ['of our enemies'],
          ],
          [
            'that we, surely trusting in thy defence, may not fear the power of any adversaries,',
            'Ps 27:1, 3; 28:7; 59:16; Phil 1:28; Eph 6:11-18',
            ['any adversaries'],
          ],
          [
            'through the might of Jesus Christ our Lord. Amen.',
            'Ps 118:6; John 15:5; Rom 8:31, 35, 37; 2 Cor 12:9; Phil 4:13; Heb 2:18; 1 Cor 1:18; Col 1:29; 2:15; 2 Tim 1:9, 12; 4:18',
            ['jesus christ our lord'],
          ],
        ],
      },
    ],
    source: [
      {
        work: 'blunt',
        leaf: 228,
        text: 'This beautiful prayer is translated from one which was used at Lauds in the ancient services, and was also the Post-Communion of a special Eucharistic Office on the subject of peace. It appears in the Sacramentaries of Gelasius and Gregory the Great',
      },
      {
        work: 'hatchett',
        text: 'The close of the preamble, a phrase from a meditation of Saint Augustine of Hippo, might be translated more literally “Whom to know is to live, whom to serve is to reign.” … Scriptural allusions include Jn. 17:3; Jn. 8:31–36; and Ps. 27:1–4.',
      },
    ],
    original: {
      work: 'blunt',
      leaf: 228,
      label: 'Latin text',
    },
    translation: {
      work: 'missal1861',
      leaf: 727,
      text: 'O God, the author and lover of peace, whom to know is to live, and whom to serve is to reign; protect thy suppliants from all hostile attempts; and grant that we who put our trust in thy defence may not fear the might of any enemy.',
    },
  },
  {
    id: 'collect-grace',
    title: 'The third collect, for grace',
    opens: ['o lord our heavenly father almighty and everlasting god'],
    passages: ['grace-blunt', 'gregorian', 'three-collects'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'O Lord, our heavenly Father,',
            'Is 64:8; Matt 6:6, 9; 23:9; 2 Chron 20:6',
            ['our heavenly father'],
          ],
          [
            'Almighty and everlasting God,',
            'Ps 90:2; 102:27; Hab 1:12; Matt 19:26; Rev 11:17',
            ['everlasting god'],
          ],
          [
            'who hast safely brought us to the beginning of this day;',
            'Neh 9:6; Ps 3:5; 30:3; 66:9; Lam 3:22-23; Acts 17:28; 1 Sam 7:12; 2 Sam 7:18; Ps 71:6',
            ['beginning of this day'],
          ],
          [
            'Defend us in the same with thy mighty power;',
            'Ps 59:9; 94:22; 106:8; Prov 18:10; Ps 25:20; 89:13; 127:1; Zech 12:8; 1 Pet 1:5',
            ['mighty power'],
          ],
          [
            'and grant that this day we fall into no sin,',
            'Ps 17:5; 119:10, 133; 1 Sam 2:9; Ps 19:13; Rom 6:12-14',
            ['not fall into sin', 'fall into no sin'],
          ],
          [
            'neither run into any kind of danger;',
            'Ps 71:12; 121:3, 8; Matt 6:13; 1 Chron 4:10; Prov 30:8-9; John 17:15; 2 Cor 12:7-8',
            ['any danger', 'any kind of danger'],
          ],
          [
            'but that all our doings may be ordered by thy governance,',
            'Ps 139:24; Prov 3:5-6; 8:20; Ps 119:5, 36, 168',
            ['guided by your spirit', 'ordered by thy governance'],
          ],
          [
            'to do always that is righteous in thy sight;',
            'Ps 37:23; 119:112, 117; Heb 13:20-21; Job 1:1; Ps 119:35; Luke 1:6; Acts 23:1',
            ['righteous in your sight', 'righteous in thy sight'],
          ],
          [
            'through Jesus Christ our Lord. Amen.',
            'John 16:23-24; Eph 2:18; Col 3:17; Jude 24-25; John 14:6; 2 Cor 12:9; Phil 4:13',
            ['jesus christ our lord'],
          ],
        ],
      },
    ],
    source: [
      {
        work: 'blunt',
        leaf: 228,
        text: 'It is found in Menard’s edition of Gregory the Great’s Sacramentary',
      },
      {
        work: 'hatchett',
        text: 'The Gelasian (no. 1576) and the Gregorian (no. 1491) sacramentaries, and the Gallican Bobbio missal (no. 569) contain among a series of prayers for use at Matins the prayer from which this collect developed',
      },
    ],
    original: {
      work: 'blunt',
      leaf: 228,
      label: 'Latin text',
    },
  },
  {
    id: 'collect-guidance',
    title: 'A Collect for Guidance',
    opens: [
      'heavenly father in you we live',
      'heavenly father in whom we live',
    ],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Heavenly Father, in you we live and move and have our being: We humbly pray you so to guide and govern us by your Holy Spirit, that in all the cares and occupations of our life we may not forget you, but may remember that we are ever walking in your sight; through Jesus Christ our Lord. Amen.',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'hatchett',
        text: 'In the Canadian Prayer Book of 1922 this is the first of the additional prayers for use at family prayer, under the title “For Remembrance of God’s Presence.” It came into that edition from the collection A Chain of Prayer Across the Ages [1913], where it is designated “From an Ancient Collect.”',
      },
    ],
  },
  {
    id: 'collect-endurance',
    title: 'A Collect for Fridays',
    opens: ['almighty god whose most dear son went not up to joy'],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Almighty God, whose most dear Son went not up to joy but first he suffered pain, and entered not into glory before he was crucified: Mercifully grant that we, walking in the way of the cross, may find it none other than the way of life and peace; through Jesus Christ your Son our Lord. Amen.',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'hatchett',
        text: 'The Rev. Dr. William Reed Huntington included this prayer in his work Materia Ritualis (1882) … The 1928 revision adopted it for use as the collect for Monday in Holy Week, which previously had no proper collect. … The preamble is from the exhortation contained in the office for the visitation of the sick in Prayer Books before the 1928 revision. The source of this portion was Hermann’s Consultation [1543].',
      },
      {
        work: 'bcp1662',
        leaf: 266,
        text: 'he himself went not up to joy, but first he suffered pain; he entered not into his glory before he was crucified. So truly our way to eternal joy is to suffer here with Christ',
      },
    ],
  },
  {
    id: 'collect-sabbath',
    title: 'A Collect for Saturdays',
    opens: ['almighty god who after the creation of the world'],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Almighty God, who after the creation of the world rested from all your works and sanctified a day of rest for all your creatures: Grant that we, putting away all earthly anxieties, may be duly prepared for the service of your sanctuary, and that our rest here upon earth may be a preparation for the eternal rest promised to your people in heaven; through Jesus Christ our Lord. Amen.',
            'Gen 2:2-3; Matt 6:24-34; Luke 12:22-32; Heb 4',
          ],
        ],
        references: 'hatchett',
      },
    ],
    source: [
      {
        work: 'hatchett',
        text: 'The author of this new collect was Edward Benson, archbishop of Canterbury (1882–1896). The word “rest” replaces “Sabbath” of the original. Scriptural allusions include Gen. 2:2–3; Mt. 6:24–34; Lk. 12:22–32; Heb. 4; and Rev. 14:23.',
      },
    ],
  },
  {
    id: 'evening-sundays',
    title: 'A Collect for Sundays',
    opens: ['lord god whose son our savior jesus christ'],
    texts: [
      {
        label: 'Bright’s text',
        work: 'bright',
        leaf: 256,
        parts: [
          [
            'Sunday Evening. O Lord, Who by triumphing over the powers of darkness, didst prepare our place in the New Jerusalem; grant us, who have this day given thanks for Thy Resurrection, to praise Thee in that City whereof Thou art the Light; where with the Father, &c.',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979evening',
        parts: [
          [
            'Lord God, whose Son our Savior Jesus Christ triumphed over the powers of death and prepared for us our place in the new Jerusalem: Grant that we, who have this day given thanks for his resurrection, may praise you in that City of which he is the light, and where he lives and reigns for ever and ever. Amen.',
            'Rev 21',
          ],
        ],
        references: 'hatchett',
      },
    ],
    source: [
      {
        work: 'hatchett',
        text: 'This collect, new to this revision, is based on Revelation 21. It stresses two themes associated with the Lord’s Day. Sunday is the day of the resurrection, and it is the foretaste or pledge of the eschaton. This is a revised version of one of the original prayers of William Bright printed in the appendix to his Ancient Collects [1862], page 234.',
      },
    ],
    from: 'Bright’s Ancient Collects (1862)',
  },
  {
    id: 'evening-peace',
    title: 'The second collect at Evening Prayer',
    opens: [
      'o god the source of all holy desires',
      'o god from whom all holy desires',
    ],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'O God, from whom all holy desires,',
            'Prov 16:1; Phil 2:13; James 1:17; Ps 38:9; Jer 32:40',
            ['holy desires'],
          ],
          [
            'all good counsels,',
            'Prov 8:14; 19:21; Jer 10:23; Job 33:23-24',
            ['good counsels'],
          ],
          [
            'and all just works do proceed;',
            '1 Chron 29:14, 16; Ezra 1:5; 7:27; 2 Cor 8:16; Ps 23:3; Prov 8:20; 2 Cor 3:5',
            ['just works do proceed', 'just works'],
          ],
          [
            'Give unto thy servants that peace which the world cannot give;',
            'Is 26:12; John 14:27; Rom 5:1; 2 Cor 1:12; 13:11; 2 Thess 3:16',
            ['world cannot give'],
          ],
          [
            'that both our hearts may be set to obey thy commandments,',
            'Deut 5:29; Ps 119:5, 32; Ezek 11:19-20; Rev 22:14; Deut 32:46; John 14:15',
            ['obey your commandments', 'obey thy commandments'],
          ],
          [
            'and also that by thee we being defended from the fear of our enemies,',
            'Ps 89:18; Is 54:13-14; Luke 1:70-75; Ps 17:8; 90:1',
            ['fear of our enemies'],
          ],
          [
            'may pass our time in rest and quietness; through the merits of Jesus Christ our Saviour. Amen.',
            '1 Kings 5:4; Is 32:17-18; Ezek 34:25; Rom 5:1; Phil 4:7; 2 Thess 3:16; 1 Kings 4:25; Mic 4:3-4; Acts 10:36; Rom 1:7; Col 1:20; 1 Pet 5:14',
            ['jesus christ our savior'],
          ],
        ],
      },
    ],
    passages: [
      'evening-peace-blunt',
      'evening-procter',
      'gelasian',
      'three-collects',
    ],
    source: [
      {
        work: 'procter',
        leaf: 430,
        text: 'The Second Collect, for Peace, is from the old Roman storehouse, and occurs in the Gelasian Sacramentary.',
      },
      {
        work: 'hatchett',
        text: 'In the Gelasian (no. 1472) and Gregorian (no. 1343) sacramentaries and the Sarum missal, this is the initial collect of the Mass for peace.',
      },
    ],
    original: {
      work: 'blunt',
      leaf: 241,
      label: 'Latin text',
    },
    translation: {
      work: 'husenbeth',
      leaf: 410,
      text: 'O God, from whom are holy desires, right counsels, and just works, give to thy servants that peace which the world cannot give; that both our hearts may be disposed to keep thy commandments, and, the fear of enemies being removed, the times, by thy protection, may be peaceable.',
    },
  },
  {
    id: 'evening-perils',
    title: 'The third collect, for aid against all perils',
    opens: ['lighten our darkness'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'Lighten our darkness, we beseech thee, O Lord;',
            '2 Sam 22:29; Job 29:3; Ps 13:3; 97:11; 112:4; Is 60; Mal 4:2; Luke 2:30, 32; John 1; 8:12-46; Ps 18:28; 84:11',
            ['we beseech you o lord', 'we beseech thee o lord'],
          ],
          [
            'and by thy great mercy defend us from all perils and dangers of this night;',
            '1 Sam 2:9; Ps 3:5; 4:8; 78:15; 91:5-6; 121:4-5; Prov 3:24; Ps 94:18; 139:12; Heb 13:6',
            ['dangers of this night'],
          ],
          [
            'for the love of thy only Son, our Saviour, Jesus Christ. Amen.',
            'John 10:17; 15:9, 13; 16:23, 27; Eph 3:19; 1 John 3:16; 4:14; 2 Cor 1:20; Heb 10:5, 9; 1 Pet 1:24',
            ['our savior jesus christ'],
          ],
        ],
      },
    ],
    passages: ['perils-blunt', 'evening-procter', 'gelasian', 'three-collects'],
    source: [
      {
        work: 'procter',
        leaf: 430,
        text: 'The Third Collect, for Aid against all Perils, which is also in the Gelasian Sacramentary, is the invariable Collect of Compline in the Sarum Breviary.',
      },
      {
        work: 'hatchett',
        text: 'This collect is included among the prayers for Vespers in the Gelasian sacramentary (no. 1589) and the Gallican Bobbio missal (no. 565), and is also among the prayers for the daily office in the Gregorian sacramentary (no. 936), and in the Sarum office of Compline.',
      },
    ],
    original: {
      work: 'blunt',
      leaf: 241,
      label: 'Latin text',
    },
  },
  {
    id: 'evening-fridays',
    title: 'A Collect for Fridays',
    opens: [
      'lord jesus christ by your death you took',
      'lord jesus christ by thy death thou',
      'o lord jesus christ who by thy death didst take away the sting of death grant unto us',
    ],
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928burial',
        parts: [
          [
            'O Lord Jesus Christ, who by thy death didst take away the sting of death; Grant unto us thy servants so to follow in faith where thou hast led the way, that we may at length fall asleep peacefully in thee, and awake up after thy likeness; through thy mercy, who livest with the Father and the Holy Ghost, one God, world without end. Amen.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979evening',
        parts: [
          [
            'Lord Jesus Christ, by your death you took away the sting of death: Grant to us your servants so to follow in faith where you have led the way, that we may at length fall asleep peacefully in you and wake up in your likeness; for your tender mercies’ sake. Amen.',
            '1 Cor 15:54-57; John 14:6; 1 Cor 15:17-19; 1 Thess 4:14-15; Rom 6:5',
          ],
        ],
        references: 'hatchett',
      },
    ],
    source: [
      {
        work: 'hatchett',
        text: 'The 1892 Book adapted this prayer from The Priest’s Prayer Book [seventh edition, 1890] as one of the three additional prayers printed at the end of the burial rite. … Scriptural allusions include: 1 Cor. 15:54–57; Jn. 14:6; 1 Cor. 15:17–19; 1 Thess. 4:14–15; and Rom. 6:5.',
      },
    ],
    from: 'The Priest’s Prayer Book (seventh edition, 1890)',
  },
  {
    id: 'evening-saturdays',
    title: 'A Collect for Saturdays',
    opens: ['o god the source of eternal light'],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979evening',
        parts: [
          [
            'O God, the source of eternal light: Shed forth your unending day upon us who watch for you, that our lips may praise you, our lives may bless you, and our worship on the morrow give you glory; through Jesus Christ our Lord. Amen.',
            '',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'hatchett',
        text: 'The present edition takes this prayer from A Chain of Prayer Across the Ages [1913] which adapted it from the Sarum breviary. This collect is particularly appropriate for the eve of Sunday, the day of light and the foretaste of the eschaton.',
      },
    ],
    from: 'the Sarum Breviary',
  },
  {
    id: 'evening-protection',
    title: 'A Collect for Protection',
    opens: ['o god the life of all who live'],
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928family',
        parts: [
          [
            'O God, who art the life of mortal men, the light of the faithful, the strength of those who labour, and the repose of the dead; We thank thee for the timely blessings of the day, and humbly supplicate thy merciful protection all this night. Bring us, we beseech thee, in safety to the morning hours; through him who died for us and rose again, thy Son, our Saviour Jesus Christ. Amen.',
            '',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979evening',
        parts: [
          [
            'O God, the life of all who live, the light of the faithful, the strength of those who labor, and the repose of the dead: We thank you for the blessings of the day that is past, and humbly ask for your protection through the coming night. Bring us in safety to the morning hours; through him who died and rose again for us, your Son our Savior Jesus Christ. Amen.',
            '',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'hatchett',
        text: 'The Rev. Dr. William Reed Huntington included this prayer in his work Materia Ritualis [1882]. It first appeared in the 1928 Book, although it was proposed for the 1892 revision. It is a cento of phrases from William Bright’s translations, Ancient Collects [1862] (pp. 10–11). The preamble is taken from the Mozarabic breviary and the conclusion of the petition is from the Gelasian sacramentary (no. 1594).',
      },
    ],
  },
  {
    id: 'evening-presence',
    title: 'A Collect for the Presence of Christ',
    opens: ['lord jesus stay with us'],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979evening',
        parts: [
          [
            'Lord Jesus, stay with us, for evening is at hand and the day is past; be our companion in the way, kindle our hearts, and awaken hope, that we may know you as you are revealed in Scripture and the breaking of bread. Grant this for the sake of your love. Amen.',
            'Luke 24:13-35',
          ],
        ],
        references: 'hatchett',
      },
    ],
    source: [
      {
        work: 'hatchett',
        text: 'This collect, based upon the story of the appearance to the disciples at Emmaus (Lk. 24:13–35), is from the Roman breviary of Paul VI, where it is appointed for use at Vespers on Monday of Week 4.',
      },
    ],
    from: 'the Roman Breviary',
  },
  {
    id: 'clergy-and-people',
    title: 'A Prayer for the Clergy and people',
    opens: [
      'almighty and everlasting god who alone works great marvels',
      'almighty and everlasting god who alone workest great marvels',
    ],
    passages: ['gelasian', 'clergy-and-people', 'clergy-procter'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'Almighty and everlasting God, who alone workest great marvels;',
            'Gen 17:1; Ex 15:11; Ps 72:18; 90:2; 136:3-4; Acts 2:1-7, 11; Eph 1:18-19; Job 5:9; Ps 83:18; 135:6; Dan 4:2-3; 6:27; Rev 15:3',
            ['great marvels'],
          ],
          [
            'Send down upon our Bishops, and Curates, and all Congregations committed to their charge,',
            'John 17:20; Acts 20:28; 2 Cor 1:11; 4:7; 8:23; Eph 4:11-13; Phil 1:1; Col 4:3; 2 Thess 1:11; 3:1; Acts 2:17',
            ['committed to their charge'],
          ],
          [
            'the healthful Spirit of thy grace;',
            'Ps 67; 92:12-14; 104:30; 132:16; Is 44:3; Joel 2:28; Mal 4:2; Eph 2:1-2; Tit 2:11; 3:5; Neh 9:20; Luke 11:13',
            ['spirit of your grace', 'spirit of thy grace'],
          ],
          [
            'and that they may truly please thee,',
            'Col 1:9-10; 1 Thess 4:1; Heb 13:20-21; Prov 16:7; John 8:29; Col 3:23',
            [],
          ],
          [
            'pour upon them the continual dew of thy blessing.',
            'Deut 33:28; Ps 133:3; Is 32:15; 44:3; Ezek 34:26; Hos 14:5; Eph 1:3; Luke 24:49; 1 Pet 1:12; 1 John 2:20, 27',
            ['dew of your blessing', 'dew of thy blessing'],
          ],
          [
            'Grant this, O Lord, for the honour of our Advocate and Mediator, Jesus Christ. Amen.',
            'Ps 38:15; John 8:29; Rom 8:34; Eph 4:8; 2 Thess 1:11-12; 1 Tim 2:5; 1 John 2:1',
            ['jesus christ our lord'],
          ],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 427,
        text: 'it is found as early as the old Roman Sacramentary called Gelasian.',
      },
    ],
    original: {
      work: 'procter',
      leaf: 427,
      label: 'Latin text',
    },
    translation: {
      work: 'husenbeth',
      leaf: 847,
      text: 'O almighty and everlasting God, who alone dost great wonders; extend to thy servants, and to the congregations committed to them, the spirit of thy grace; and pour forth upon them the perpetual dew of thy benediction, that they may please thee in truth.',
    },
  },
  {
    id: 'mission-peoples',
    title: 'Prayers for mission',
    opens: [
      'o god you have made of one blood',
      'o god who hast made of one blood',
    ],
    texts: [
      {
        label: '1928 text',
        work: 'bcp1928prayers',
        parts: [
          [
            'O God, who hast made of one blood all nations of men for to dwell on the face of the whole earth, and didst send thy blessed Son to preach peace to them that are far off and to them that are nigh; Grant that all men everywhere may seek after thee and find thee. Bring the nations into thy fold, pour out thy Spirit upon all flesh, and hasten thy kingdom; through the same thy Son Jesus Christ our Lord. Amen.',
          ],
        ],
      },
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'O God, you have made of one blood all the peoples of the earth, and sent your blessed Son to preach peace to those who are far off and to those who are near: Grant that people everywhere may seek after you and find you; bring the nations into your fold; pour out your Spirit upon all flesh; and hasten the coming of your kingdom; through Jesus Christ our Lord. Amen.',
            'Acts 17:26; Eph 2:17; Is 57:19; Joel 2:28; Acts 2:17',
          ],
        ],
        references: 'hatchett',
      },
    ],
    source: [
      {
        work: 'hatchett',
        text: 'The second of the prayers for mission was written by George Edward Lynch Cotton, missionary bishop of Calcutta, India (1850–1866). … It embodies a number of scriptural quotations: Acts 17:26; Eph. 2:17; Is. 57:19; Jl. 2:28; and Acts 2:17.',
      },
    ],
  },
  {
    id: 'mission-arms',
    title: 'Prayers for mission',
    opens: [
      'lord jesus christ you stretched out your arms of love',
      'lord jesus christ who didst stretch out thine arms of love',
    ],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979',
        parts: [
          [
            'Lord Jesus Christ, you stretched out your arms of love on the hard wood of the cross that everyone might come within the reach of your saving embrace: So clothe us in your Spirit that we, reaching forth our hands in love, may bring those who do not know you to the knowledge and love of you; for the honor of your Name. Amen.',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'hatchett',
        text: 'Charles Henry Brent, bishop of the Philippines (1901–1918) and of Western New York (1918–1929), wrote the third of the prayers for mission. It was published in his work With God in Prayer [1907].',
      },
      {
        work: 'brent',
        leaf: 46,
        text: 'Lord Jesus, who didst stretch out Thine arms of love on the hard wood of the Cross that all men might come within the reach of Thy saving embrace, clothe us in Thy Spirit, that we, stretching forth our hands in loving labor for others, may bring those who know Thee not to the knowledge and love of Thee, who with the Father and the Holy Ghost livest and reignest God. Amen.',
      },
    ],
  },
  {
    id: 'mission-heavens',
    title: 'A prayer for mission',
    opens: ['o god and father of all whom the whole heavens adore'],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979evening',
        parts: [
          [
            'O God and Father of all, whom the whole heavens adore: Let the whole earth also worship you, all nations obey you, all tongues confess and bless you, and men and women everywhere love you and serve you in peace; through Jesus Christ our Lord. Amen.',
            '',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'hatchett',
        text: 'The first prayer is from Memorials Upon Several Occasions, a volume published anonymously in 1933. … The author was the editor of the volume, Eric Milner-White.',
      },
    ],
  },
  {
    id: 'mission-watch',
    title: 'A prayer for mission',
    opens: ['keep watch dear lord'],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979evening',
        parts: [
          [
            'Keep watch, dear Lord, with those who work, or watch, or weep this night, and give your angels charge over those who sleep. Tend the sick, Lord Christ; give rest to the weary, bless the dying, soothe the suffering, pity the afflicted, shield the joyous; and all for your love’s sake. Amen.',
            '',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'hatchett',
        text: 'Saint Augustine of Hippo is the source for the second prayer which is also the first of the intercessions of Compline',
      },
    ],
    from: 'St. Augustine of Hippo',
  },
  {
    id: 'mission-signs',
    title: 'A prayer for mission',
    opens: [
      'o god you manifest in your servants',
      'o god who dost manifest in thy servants',
    ],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979evening',
        parts: [
          [
            'O God, you manifest in your servants the signs of your presence: Send forth upon us the Spirit of love, that in companionship with one another your abounding grace may increase among us; through Jesus Christ our Lord. Amen.',
            '',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'hatchett',
        text: 'The third prayer is a revised version of one of William Bright’s translations in Ancient Collects [1862] (p. 175). The source is the Gelasian sacramentary, in which it is the second of two prayers for those coming into a house (no. 1555).',
      },
    ],
    from: 'the Gelasian Sacramentary',
    passages: ['gelasian'],
    translation: {
      work: 'bright',
      leaf: 197,
      text: 'O God, Who makest manifest to us in Thy servants the signs of Thine own Presence, send forth upon us the Spirit of love; that by the coming of our brethren and fellow-servants, Thy bountiful grace may be increased in ourselves.',
    },
  },
  {
    id: 'general-thanksgiving',
    title: 'A General Thanksgiving',
    opens: ['almighty god father of all mercies'],
    passages: ['thanksgivings-procter', 'thanksgivings', 'thanksgiving-blunt'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'Almighty God, Father of all mercies, we thine unworthy servants do give thee most humble and hearty thanks for all thy goodness and loving-kindness to us, and to all men; [particularly to those who desire now to offer up their praises and thanksgivings for thy late mercies vouchsafed unto them.]',
            'Gen 32:10; 2 Sam 7:18; 1 Chron 29:10, 13; Ps 63:3; 75:1; 106:2; 139:18; 145:7-20; Is 63:7; 2 Cor 1:3; 1 Thess 5:18; Tit 3:5; Ps 57:10; 107:8; 138:2; Luke 17:17-18',
            ['whom you have made', 'to all men'],
          ],
          [
            'We bless thee for our creation,',
            'Ps 139:14; Rev 4:10-11',
            ['our creation'],
          ],
          [
            'preservation,',
            'Neh 9:5-7; Ps 71:6; Luke 12:6-7',
            ['preservation'],
          ],
          [
            'and all the blessings of this life;',
            'Deut 8:10-14; Ps 103:2-5; Eph 5:20',
            ['of this life'],
          ],
          [
            'but above all, for thine inestimable love in the redemption of the world by our Lord Jesus Christ;',
            'John 3:16-17; Col 1:12-14; Rev 1:5-6',
            ['our lord jesus christ'],
          ],
          [
            'for the means of grace,',
            'Ps 122:1; Acts 2:41-42; Rom 10:17; Eph 1:3; 4:11, 13; 2 Tim 3:16-17; Heb 4:16; 2 Pet 1:2, 4; John 1:17',
            ['means of grace'],
          ],
          [
            'and for the hope of glory.',
            'Rom 5:1-2; Col 1:3-5, 26-27; 1 Pet 1:3-4',
            ['hope of glory'],
          ],
          [
            'And, we beseech thee, give us that due sense of all thy mercies, that our hearts may be unfeignedly thankful,',
            '1 Sam 12:24; Ezra 9:13-14; Ps 9:1; 33:1; 40:5; 107:8; 147:1',
            ['truly thankful hearts', 'unfeignedly thankful'],
          ],
          [
            'and that we may shew forth thy praise, not only with our lips, but in our lives; by giving up ourselves to thy service, and by walking before thee in holiness and righteousness all our days; through Jesus Christ our Lord, to whom with thee and the Holy Ghost be all honour and glory, world without end. Amen.',
            'Ps 50:23; 63:3, 5; 103:1-2; 111:1-2; Prov 15:8; Mic 4:5; Matt 5:16; 12:34-35; John 14:23; Rom 12:1; 16:27; Eph 4:24; 5:20; Jude 20-21; Is 29:13; 54:17; 58:13-14',
            ['throughout all ages', 'world without end'],
          ],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 455,
        text: 'the Convocation accepted a form of General Thanksgiving, composed by Bishop Reynolds',
      },
      {
        work: 'blunt',
        leaf: 266,
        text: 'The first portion of it appears to be borrowed from the following opening of a Thanksgiving composed by Queen Elizabeth after one of her progresses',
      },
      {
        work: 'hatchett',
        text: 'The benefits of His redemption are described as the means of grace and the hope of glory. Scriptural allusions include Col. 1:27, Ps. 51:15, and Lk. 1:75.',
      },
    ],
  },
  {
    id: 'chrysostom',
    title: 'A Prayer of St. Chrysostom',
    opens: [
      'almighty god you have given us grace at this time',
      'almighty god who hast given us grace at this time',
    ],
    passages: ['chrysostom', 'chrysostom-procter', 'chrysostom-litany'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'Almighty God,',
            'Ps 45:3; Is 9:6; Rom 9:5; Rev 1:8, 18',
            ['almighty god'],
          ],
          [
            'who hast given us grace at this time with one accord to make our common supplications unto thee;',
            'Ps 10:17; Luke 11:1; Acts 1:14; 2:1; 4:24; Eph 6:18; 1 Tim 1:12, 14; Heb 12:28; Ps 62:8; 66:8; Is 8:19; 2 Tim 4:22',
            ['supplications to you', 'supplications unto thee'],
          ],
          [
            'and dost promise, that when two or three are gathered together in thy Name thou wilt grant their requests;',
            'Ex 20:24; Is 56:7; Matt 18:19-20; John 14:14; Acts 12:12; 1 John 5:14-15',
            ['grant their requests'],
          ],
          [
            'Fulfil now, O Lord, the desires and petitions of thy servants, as may be most expedient for them;',
            'Ps 20:1, 4-5; 21:2; 145:18-19; Jonah 2:7; Luke 22:42; 1 Cor 10:23; Phil 1:22-23; Ps 17:1; 88:2; 1 Cor 6:12; 2 Cor 8:10',
            ['best for us'],
          ],
          [
            'granting us in this world knowledge of thy truth,',
            'Hab 2:14; Matt 6:33; John 17:3; 1 Tim 2:3-4; 1 John 5:20; Tit 2:12; Heb 13:14; 1 John 2:3',
            ['your truth', 'thy truth'],
          ],
          [
            'and in the world to come life everlasting. Amen.',
            'Matt 13:43; Rom 6:22-23; 2 Pet 3:18; 2 Cor 4:18; Heb 2:5; 11:10, 14',
            ['life everlasting'],
          ],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 427,
        text: 'The Prayer of St. Chrysostom is found in the Liturgies of S. Basil and S. Chrysostom',
      },
      {
        work: 'hatchett',
        text: 'This prayer is in the entrance rite of the late medieval manuscripts of the liturgies of Saint John Chrysostom and Saint Basil, but is not in the earliest manuscripts. The title was first given in the Prayer Book of 1662, following the lead of the Scottish Book of 1637.',
      },
    ],
  },
  {
    id: 'let-us-bless',
    title: 'Let us bless the Lord',
    opens: ['let us bless the lord', 'alleluia alleluia let us bless the lord'],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979evening',
        parts: [['Let us bless the Lord. Thanks be to God.', '']],
      },
    ],
    source: [
      {
        work: 'hatchett',
        text: 'The use of Benedicamus Domino, “Let us bless the Lord,” with the response “Thanks be to God,” has been a customary way to conclude services for many centuries. It was probably the common form for dismissal in the Gallican rite, corresponding to “Ite, missa est” in the Roman rite.',
      },
    ],
  },
  {
    id: 'the-grace',
    title: '2 Cor. 13',
    opens: ['the grace of our lord jesus christ and the love of god'],
    passages: ['close-procter', 'grace'],
    texts: [
      {
        label: '1662 text',
        work: 'bcp1662',
        parts: [
          [
            'The grace of our Lord Jesus Christ, and the love of God, and the fellowship of the Holy Ghost, be with us all evermore. Amen.',
            '2 Cor 13:14',
          ],
        ],
      },
    ],
    source: [
      {
        work: 'procter',
        leaf: 428,
        text: 'the ‘Grace’ was first added as a conclusion to service in ‘The Litany used in the Queen’s chapel’ of 1559: thence it found its way as the fifth of the five prayers into the Elizabethan Prayer Book.',
      },
    ],
  },
  {
    id: 'god-of-hope',
    title: 'May the God of hope',
    opens: ['may the god of hope fill us'],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979evening',
        parts: [
          [
            'May the God of hope fill us with all joy and peace in believing through the power of the Holy Spirit. Amen.',
            'Rom 15:13',
          ],
        ],
      },
    ],
    from: 'Romans 15',
  },
  {
    id: 'glory-to-god-whose-power',
    title: 'Glory to God whose power',
    opens: ['glory to god whose power working in us'],
    texts: [
      {
        label: '1979 text',
        work: 'bcp1979evening',
        parts: [
          [
            'Glory to God whose power, working in us, can do infinitely more than we can ask or imagine: Glory to him from generation to generation in the Church, and in Christ Jesus for ever and ever. Amen.',
            'Eph 3:20-21',
          ],
        ],
      },
    ],
    from: 'Ephesians 3',
  },
];
