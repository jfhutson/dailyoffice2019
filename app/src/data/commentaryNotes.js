/*
  Commentary notes: what they are for
  ===================================
  The notes help an ordinary reader, with no training in liturgy, to see where
  the words of the office come from and what they mean. A note may hold only:

  1. The source (`origin`): who wrote the text, or which older book, service or
     passage of Scripture it comes from, as far as can be found out. Quote the
     work that says so, exactly, with "…" where words are left out. Only if its
     words are not plain English, or mislead out of their place (a book of 1980
     that calls a prayer "new"), may a note say it in words of our own. Those
     are always marked as AI-generated, and the quotations they rest on stand
     in a tooltip on the mark, so that a reader can check them. They say nothing
     that the quotations do not say: no date, name, purpose or meaning from
     elsewhere, and nothing about when this app uses a text. The meaning of a
     hard word ("Gaul (now France)") may be added. What no work says is left
     out.
  2. Scripture references (`phrases`). A small raised number stands after
     the words that the passages belong to, or at the end of the text if they
     are for all of it. First come quotations, where
     the text repeats the words of the Bible (allowing for translation and small
     changes of grammar), then, after "cf.", allusions: passages with the same
     thought or image in other words. No reference to words that the 2019 text
     does not have, and none that only repeats the citation the office prints.
  3. For a text that is itself Scripture (an opening sentence, a canticle, an
     antiphon): why it is said at this point, and how long the Prayer Book has
     used it there, if a work says so (also in `origin`).
  4. Commentary (`quotes`) on this text, or on this part of the service. It is
     short, and quoted from a named work, exactly. Longer commentary, and the
     whole text of a source, are not copied but linked (`further`).

  Leave out:
  - words of our own where a quotation would do, and any without the mark;
  - the words of older Prayer Books. Name and link the book (`books`) instead;
  - commentary on more than this text or this part of the service, such as a
    history of all collects, of a season or of an old service book;
  - anything that a reader would have to be a scholar to follow, unless it is
    explained.

  How to write one
  ================
  `opens` is how a text begins in contemporary and in traditional language, in
  small letters without punctuation, with "…" for the name of a saint. `section`
  is the name of a section whose text changes from day to day, and `citation`,
  in small letters, the one verse of that section which the note is for.

  `books` are the older Prayer Books that have the text: name, work and leaf.
  `origin` is a list of { quote, work, leaf } for a quotation, and { ai, quotes }
  for words of our own: `ai` is shown with the mark, and `quotes` is a list of
  { text, work, leaf } for its tooltip, never empty. An older Prayer Book may be
  quoted there, to show in which season or service it has a text. `original` links
  the page that has the text in its first language.

  `phrases` is a list, in the order of the text, of { after, references }.
  `after` has the words of the office that the number follows, spelled as in
  `opens`, one entry for each wording. Where the office lacks them, the phrase
  has no number. Without `after`, the number goes at the end of the text.
  `references` is a list of { verses, credits }, with verses such
  as "Ps 51:15; cf. Rom 13:12; Eph 5:11": all after "cf." are allusions, and a
  book is named once in each of the two parts. A reference without credits is
  AI-generated, and its tooltip says so.

  Credits name a key of WORKS (commentaryWorks.js), and the `leaf` of its scan,
  the `place` in the book, or the `unit` on Lex Orandi. SPCK is the book of 1839
  with references in its margins, checked against the scanned pages. The books
  do not tell quotations from allusions: AI marked those by comparing the texts
  with the King James Bible and the Prayer Book psalter. A phrase as common as
  "the Holy Ghost" does not count as a quotation. `units` are the pages
  of Lex Orandi through which references of other works were found.

  `further` is a list of { work, leaf }, or { work, url } for a web page: links to
  read more. First comes the source itself in English, with a `label` such as "the
  Latin in English" where the name of the work does not say so, then chapters of
  commentary on this text. A note may have no more than these links, if no work
  that we can quote names the source.

  The notes on the Litany, the collects of the day and the occasional prayers are
  in commentaryLitany.js, commentaryCollects.js and commentaryPrayers.js, and those
  on Compline in commentaryCompline.js, in the same form.
*/
const SPCK = { work: 'references' };

export const COMMENTARY_NOTES = [
  {
    id: 'sentence-matthew-3-2',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'matthew 3:2',
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'The daily services have opened with sentences of Scripture, a call to confession, a confession and an absolution since the Prayer Book of 1552. They were put first to teach that we need to confess our sins to God each day and can trust his promise of pardon.',
        quotes: [
          {
            text: 'The Sentences, Exhortation, Confession, and Absolution. This commencement of our service was prefixed in 1552 to the older formularies.',
            work: 'procter',
            leaf: 395,
          },
          {
            text: 'This instruction, therefore, as to the necessity of a daily confession of sins to God, and of a comfortable trust in God’s promises of pardon to the penitent through faith in Jesus Christ … was naturally placed at the beginning of the daily prayers',
            work: 'procter',
            leaf: 395,
          },
        ],
      },
    ],
    further: [
      { work: 'wheatly', leaf: 133 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-psalm-51-3',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'psalm 51:3',
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'The daily services have opened with sentences of Scripture, a call to confession, a confession and an absolution since the Prayer Book of 1552. They were put first to teach that we need to confess our sins to God each day and can trust his promise of pardon.',
        quotes: [
          {
            text: 'The Sentences, Exhortation, Confession, and Absolution. This commencement of our service was prefixed in 1552 to the older formularies.',
            work: 'procter',
            leaf: 395,
          },
          {
            text: 'This instruction, therefore, as to the necessity of a daily confession of sins to God, and of a comfortable trust in God’s promises of pardon to the penitent through faith in Jesus Christ … was naturally placed at the beginning of the daily prayers',
            work: 'procter',
            leaf: 395,
          },
        ],
      },
    ],
    further: [
      { work: 'wheatly', leaf: 133 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-psalm-51-9',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'psalm 51:9',
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'The daily services have opened with sentences of Scripture, a call to confession, a confession and an absolution since the Prayer Book of 1552. They were put first to teach that we need to confess our sins to God each day and can trust his promise of pardon.',
        quotes: [
          {
            text: 'The Sentences, Exhortation, Confession, and Absolution. This commencement of our service was prefixed in 1552 to the older formularies.',
            work: 'procter',
            leaf: 395,
          },
          {
            text: 'This instruction, therefore, as to the necessity of a daily confession of sins to God, and of a comfortable trust in God’s promises of pardon to the penitent through faith in Jesus Christ … was naturally placed at the beginning of the daily prayers',
            work: 'procter',
            leaf: 395,
          },
        ],
      },
    ],
    further: [
      { work: 'wheatly', leaf: 133 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-daniel-9-9',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'daniel 9:9',
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'The daily services have opened with sentences of Scripture, a call to confession, a confession and an absolution since the Prayer Book of 1552. They were put first to teach that we need to confess our sins to God each day and can trust his promise of pardon.',
        quotes: [
          {
            text: 'The Sentences, Exhortation, Confession, and Absolution. This commencement of our service was prefixed in 1552 to the older formularies.',
            work: 'procter',
            leaf: 395,
          },
          {
            text: 'This instruction, therefore, as to the necessity of a daily confession of sins to God, and of a comfortable trust in God’s promises of pardon to the penitent through faith in Jesus Christ … was naturally placed at the beginning of the daily prayers',
            work: 'procter',
            leaf: 395,
          },
        ],
      },
    ],
    further: [
      { work: 'wheatly', leaf: 133 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-1-john-1-8-9',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: '1 john 1:8-9',
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'The daily services have opened with sentences of Scripture, a call to confession, a confession and an absolution since the Prayer Book of 1552. They were put first to teach that we need to confess our sins to God each day and can trust his promise of pardon.',
        quotes: [
          {
            text: 'The Sentences, Exhortation, Confession, and Absolution. This commencement of our service was prefixed in 1552 to the older formularies.',
            work: 'procter',
            leaf: 395,
          },
          {
            text: 'This instruction, therefore, as to the necessity of a daily confession of sins to God, and of a comfortable trust in God’s promises of pardon to the penitent through faith in Jesus Christ … was naturally placed at the beginning of the daily prayers',
            work: 'procter',
            leaf: 395,
          },
        ],
      },
    ],
    further: [
      { work: 'wheatly', leaf: 133 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-proverbs-3-9-10',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'proverbs 3:9-10',
    books: [{ name: '1928', work: 'bcp1928' }],
    origin: [
      {
        ai: 'This sentence comes from a service of thanksgiving for the harvest in the American Prayer Book of 1789, which was used once a year. The book of 1928 gives it at Morning Prayer for Thanksgiving Day.',
        quotes: [
          {
            text: 'A Form of Prayer and Thanksgiving to Almighty God, For the fruits of the earth, and all the other blessings of his merciful Providence; to be used yearly … Among the Sentences at the beginning of Morning Prayer shall be the following. HONOUR the LORD with thy substance, and with the first-fruits of all thine increase … Prov. iii. 9, 10.',
            work: 'thanksgiving1789',
          },
          {
            text: 'Thanksgiving Day. Honour the LORD with thy substance, and with the first-fruits of all thine increase … Prov. iii. 9, 10.',
            work: 'bcp1928',
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-lamentations-1-12',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'lamentations 1:12',
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'The American Prayer Book added this sentence for Good Friday in 1889, when it added sentences to suit the seasons of the church year.',
        quotes: [
          {
            text: 'The following are substituted in place of the first three of the opening Sentences … Good Friday. Is it nothing to you, all ye that pass by? … Lam. i. 12. … 1889.',
            work: 'bcp1892changes',
          },
          {
            text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
            work: 'procter',
            leaf: 396,
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-mark-8-34',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'mark 8:34',
    books: [{ name: '1979', work: 'bcp1979' }],
    origin: [
      {
        ai: 'The American Prayer Book of 1979 gives this sentence for Lent.',
        quotes: [
          {
            text: 'Lent … Jesus said, “If anyone would come after me, let him deny himself and take up his cross and follow me.” Mark 8:34',
            work: 'bcp1979',
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-isaiah-40-3',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'isaiah 40:3',
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'The American Prayer Book added this sentence for Advent in 1889, when it added sentences to suit the seasons of the church year.',
        quotes: [
          {
            text: 'The following are substituted in place of the first three of the opening Sentences … Advent. … Prepare ye the way of the Lord, make straight in the desert a highway for our God. Isaiah xl. 3. … 1889.',
            work: 'bcp1892changes',
          },
          {
            text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
            work: 'procter',
            leaf: 396,
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-luke-2-10-11',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'luke 2:10-11',
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'The American Prayer Book added this sentence for Christmas in 1889, when it added sentences to suit the seasons of the church year.',
        quotes: [
          {
            text: 'The following are substituted in place of the first three of the opening Sentences … Christmas. Behold, I bring you good tidings of great joy, which shall be to all people. … St. Luke ii. 10, 11. … 1889.',
            work: 'bcp1892changes',
          },
          {
            text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
            work: 'procter',
            leaf: 396,
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-malachi-1-11',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'malachi 1:11',
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'The American Prayer Book has had this sentence since 1792. In 1889 it was placed under Epiphany.',
        quotes: [
          {
            text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
            work: 'procter',
            leaf: 396,
          },
          {
            text: 'The following are substituted in place of the first three of the opening Sentences … Epiphany. From the rising of the sun even unto the going down of the same, my Name shall be great among the Gentiles … Mal. i. 11. … 1889.',
            work: 'bcp1892changes',
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-hebrews-4-14-16',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'hebrews 4:14, 16',
    books: [{ name: '1928', work: 'bcp1928' }],
    origin: [
      {
        ai: 'The American Prayer Book added this sentence for Ascension Day in 1889, when it added sentences to suit the seasons of the church year.',
        quotes: [
          {
            text: 'The following are substituted in place of the first three of the opening Sentences … Ascension. Seeing that we have a great High Priest, that is passed into the heavens … Heb. iv. 14, 16. … 1889.',
            work: 'bcp1892changes',
          },
          {
            text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
            work: 'procter',
            leaf: 396,
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-acts-1-8',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'acts 1:8',
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'The American Prayer Book of 1928 gives this sentence for Whitsunday (Pentecost).',
        quotes: [
          {
            text: 'Whitsunday. Ye shall receive power, after that the Holy Ghost is come upon you … Acts i. 8.',
            work: 'bcp1928',
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-revelation-4-8',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'revelation 4:8',
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'The American Prayer Book added this sentence for Trinity Sunday in 1889, when it added sentences to suit the seasons of the church year.',
        quotes: [
          {
            text: 'The following are substituted in place of the first three of the opening Sentences … Trinity Sunday. Holy, holy, holy, Lord God Almighty, which was, and is, and is to come. Rev. iv. 8 … 1889.',
            work: 'bcp1892changes',
          },
          {
            text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
            work: 'procter',
            leaf: 396,
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-colossians-3-1',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'colossians 3:1',
    books: [
      { name: '1928', work: 'bcp1928evening' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'The American Prayer Book added this sentence for Easter in 1889, when it added sentences to suit the seasons of the church year.',
        quotes: [
          {
            text: 'The following are substituted in place of the first three of the opening Sentences … Easter. If ye then be risen with Christ, seek those things which are above, where Christ sitteth on the right hand of God. Col. iii. 1. … 1889.',
            work: 'bcp1892changes',
          },
          {
            text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
            work: 'procter',
            leaf: 396,
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-philippians-1-2',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'philippians 1:2',
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'The American Prayer Book added this sentence in 1889.',
        quotes: [
          {
            text: 'The following are substituted in place of the first three of the opening Sentences … Grace be unto you, and peace, from God our Father, and from the Lord Jesus Christ. Phil. i. 2. … 1889.',
            work: 'bcp1892changes',
          },
          {
            text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
            work: 'procter',
            leaf: 396,
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-psalm-122-1',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'psalm 122:1',
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'The American Prayer Book added this sentence in 1889.',
        quotes: [
          {
            text: 'The following are substituted in place of the first three of the opening Sentences … I was glad when they said unto me, We will go into the house of the Lord. Psalm cxxii. 1. … 1889.',
            work: 'bcp1892changes',
          },
          {
            text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
            work: 'procter',
            leaf: 396,
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-psalm-19-14',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'psalm 19:14',
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'The American Prayer Book has had this sentence since 1792.',
        quotes: [
          {
            text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
            work: 'procter',
            leaf: 396,
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-habakkuk-2-20',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'habakkuk 2:20',
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'The American Prayer Book has had this sentence since 1792.',
        quotes: [
          {
            text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
            work: 'procter',
            leaf: 396,
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-psalm-43-3',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'psalm 43:3',
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'The American Prayer Book added this sentence for Whitsunday (Pentecost) in 1889, when it added sentences to suit the seasons of the church year.',
        quotes: [
          {
            text: 'The following are substituted in place of the first three of the opening Sentences … Whitsunday. … O send out thy light and thy truth, that they may lead me, and bring me unto thy holy hill, and to thy dwelling. Psalm xliii, 3. … 1889.',
            work: 'bcp1892changes',
          },
          {
            text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
            work: 'procter',
            leaf: 396,
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-isaiah-57-15',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'isaiah 57:15',
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'The American Prayer Book of 1979 gives this sentence for any time of year.',
        quotes: [
          {
            text: 'At any Time … Thus says the high and lofty One who inhabits eternity, whose name is Holy, “I dwell in the high and holy place and also with the one who has a contrite and humble spirit …” Isaiah 57:15',
            work: 'bcp1979',
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-john-4-23',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'john 4:23',
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'The American Prayer Book added this sentence for Whitsunday (Pentecost) in 1889, when it added sentences to suit the seasons of the church year.',
        quotes: [
          {
            text: 'The following are substituted in place of the first three of the opening Sentences … Whitsunday. … The hour cometh, and now is, when the true worshippers shall worship the Father in spirit and in truth. St. John iv. 23. … 1889.',
            work: 'bcp1892changes',
          },
          {
            text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
            work: 'procter',
            leaf: 396,
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-proverbs-3-19-20',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'proverbs 3:19-20',
    books: [{ name: '1928', work: 'bcp1928' }],
    origin: [
      {
        ai: 'This sentence comes from a service of thanksgiving for the harvest in the American Prayer Book of 1789, which was used once a year. The book of 1928 gives it at Morning Prayer for Thanksgiving Day.',
        quotes: [
          {
            text: 'A Form of Prayer and Thanksgiving to Almighty God, For the fruits of the earth, and all the other blessings of his merciful Providence; to be used yearly … Among the Sentences at the beginning of Morning Prayer shall be the following. … The LORD by wisdom hath founded the earth; by understanding hath he established the heavens … Prov. iii. 19, 20.',
            work: 'thanksgiving1789',
          },
          {
            text: 'Thanksgiving Day. … The LORD by wisdom hath founded the earth … Prov. iii. 19, 20.',
            work: 'bcp1928',
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-isaiah-53-6',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'isaiah 53:6',
    books: [
      { name: '1928', work: 'bcp1928evening' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'The American Prayer Book of 1928 gives this sentence for Good Friday.',
        quotes: [
          {
            text: 'Good Friday. All we like sheep have gone astray; we have turned every one to his own way; and the LORD hath laid on him the iniquity of us all. Isaiah liii. 6.',
            work: 'bcp1928evening',
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-mark-13-35-36',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'mark 13:35-36',
    books: [
      { name: '1928', work: 'bcp1928evening' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'The American Prayer Book added this sentence for Advent in 1889, when it added sentences to suit the seasons of the church year.',
        quotes: [
          {
            text: 'The following are substituted in place of the first three of the opening Sentences … Advent. Watch ye; for ye know not when the master of the house cometh, at even, or at midnight, or at the cock-crowing, or in the morning … St. Mark xiii. 35, 36. … 1889.',
            work: 'bcp1892changes',
          },
          {
            text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
            work: 'procter',
            leaf: 396,
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-revelation-21-3',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'revelation 21:3',
    books: [
      { name: '1928', work: 'bcp1928evening' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'The American Prayer Book added this sentence for Christmas in 1889, when it added sentences to suit the seasons of the church year.',
        quotes: [
          {
            text: 'The following are substituted in place of the first three of the opening Sentences … Christmas. … he will dwell with them, and they shall be his people, and God himself shall be with them, and be their God. Rev. xxi. 3. … 1889.',
            work: 'bcp1892changes',
          },
          {
            text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
            work: 'procter',
            leaf: 396,
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-isaiah-60-3',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'isaiah 60:3',
    books: [
      { name: '1928', work: 'bcp1928evening' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'The American Prayer Book of 1928 gives this sentence for Epiphany.',
        quotes: [
          {
            text: 'Epiphany. And the Gentiles shall come to thy light, and kings to the brightness of thy rising. Isaiah lx. 3.',
            work: 'bcp1928evening',
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-revelation-22-17',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'revelation 22:17',
    books: [{ name: '1928', work: 'bcp1928evening' }],
    origin: [
      {
        ai: 'The American Prayer Book added this sentence for Whitsunday (Pentecost) in 1889, when it added sentences to suit the seasons of the church year.',
        quotes: [
          {
            text: 'The following are substituted in place of the first three of the opening Sentences … Whitsunday. The Spirit and the bride say, Come. … Rev. xxii. 17. … 1889.',
            work: 'bcp1892changes',
          },
          {
            text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
            work: 'procter',
            leaf: 396,
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-psalm-46-4',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'psalm 46:4',
    books: [{ name: '1928', work: 'bcp1928evening' }],
    origin: [
      {
        ai: 'The American Prayer Book added this sentence for Whitsunday (Pentecost) in 1889, when it added sentences to suit the seasons of the church year.',
        quotes: [
          {
            text: 'The following are substituted in place of the first three of the opening Sentences … Whitsunday. … There is a river, the streams whereof shall make glad the city of God, the holy place of the tabernacles of the Most High. Psalm xlvi. 4. … 1889.',
            work: 'bcp1892changes',
          },
          {
            text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
            work: 'procter',
            leaf: 396,
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-hebrews-9-24',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'hebrews 9:24',
    books: [
      { name: '1928', work: 'bcp1928evening' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'The American Prayer Book added this sentence for Ascension Day in 1889, when it added sentences to suit the seasons of the church year.',
        quotes: [
          {
            text: 'The following are substituted in place of the first three of the opening Sentences … Ascension. Christ is not entered into the holy places made with hands, which are the figures of the true; but into heaven itself, now to appear in the presence of God for us. Heb. ix. 24. … 1889.',
            work: 'bcp1892changes',
          },
          {
            text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
            work: 'procter',
            leaf: 396,
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-isaiah-6-3',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'isaiah 6:3',
    books: [{ name: '1928', work: 'bcp1928evening' }],
    origin: [
      {
        ai: 'The American Prayer Book added this sentence for Trinity Sunday in 1889, when it added sentences to suit the seasons of the church year.',
        quotes: [
          {
            text: 'The following are substituted in place of the first three of the opening Sentences … Trinity Sunday. Holy, holy, holy, is the Lord of hosts … Isaiah vi. 3. … 1889.',
            work: 'bcp1892changes',
          },
          {
            text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
            work: 'procter',
            leaf: 396,
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-1-corinthians-15-57',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: '1 corinthians 15:57',
    books: [
      { name: '1928', work: 'bcp1928evening' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'The American Prayer Book of 1928 gives this sentence for Easter.',
        quotes: [
          {
            text: 'Easter. Thanks be to God, which giveth us the victory through our Lord Jesus Christ. 1 Cor. xv. 57.',
            work: 'bcp1928evening',
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-john-8-12',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'john 8:12',
    books: [{ name: '1979', work: 'bcp1979evening' }],
    origin: [
      {
        ai: 'The American Prayer Book of 1979 gives this sentence as one that may open Evening Prayer.',
        quotes: [
          {
            text: 'The Officiant begins the service with one or more of the following sentences of Scripture … Jesus said, “I am the light of the world; whoever follows me will not walk in darkness, but will have the light of life.” John 8:12',
            work: 'bcp1979evening',
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-psalm-26-8',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'psalm 26:8',
    books: [{ name: '1928', work: 'bcp1928evening' }],
    origin: [
      {
        ai: 'The American Prayer Book added this sentence in 1889.',
        quotes: [
          {
            text: 'The following are substituted in place of the first three of the opening Sentences … Lord, I have loved the habitation of thy house … Psalm xxvi. 8. … 1889.',
            work: 'bcp1892changes',
          },
          {
            text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
            work: 'procter',
            leaf: 396,
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-psalm-141-2',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'psalm 141:2',
    books: [
      { name: '1928', work: 'bcp1928evening' },
      { name: '1979', work: 'bcp1979evening' },
    ],
    origin: [
      {
        ai: 'The American Prayer Book added this sentence in 1889.',
        quotes: [
          {
            text: 'The following are substituted in place of the first three of the opening Sentences … Let my prayer be set forth in thy sight as the incense; and let the lifting up of my hands be an evening sacrifice. Psalm cxli. 2. … 1889.',
            work: 'bcp1892changes',
          },
          {
            text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
            work: 'procter',
            leaf: 396,
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-psalm-96-9',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'psalm 96:9',
    books: [
      { name: '1928', work: 'bcp1928evening' },
      { name: '1979', work: 'bcp1979evening' },
    ],
    origin: [
      {
        ai: 'The American Prayer Book added this sentence in 1889.',
        quotes: [
          {
            text: 'The following are substituted in place of the first three of the opening Sentences … O worship the Lord in the beauty of holiness; let the whole earth stand in awe of him. Psalm xcvi. 9. … 1889.',
            work: 'bcp1892changes',
          },
          {
            text: 'In the American Prayer Book three additional Sentences (Hab. ii. 20; Mal. i. 11.; Ps. xix. 14, 15) were appointed in 1792: and in 1889 others were added, differing for Morning and Evening Prayer, and most of them adapted to special seasons of the Christian year.',
            work: 'procter',
            leaf: 396,
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'sentence-psalm-16-8-9',
    title: 'The sentences',
    section: 'Opening Sentence',
    citation: 'psalm 16:8-9',
    books: [{ name: '1979', work: 'bcp1979evening' }],
    origin: [
      {
        ai: 'The American Prayer Book of 1979 gives this sentence as one that may open Evening Prayer.',
        quotes: [
          {
            text: 'The Officiant begins the service with one or more of the following sentences of Scripture … I will bless the Lord who gives me counsel; my heart teaches me, night after night. … Psalm 16:7, 8',
            work: 'bcp1979evening',
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/30/a-history-of-the-opening-sentences-in-the-daily-office/',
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
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        quote:
          'it must be concluded that those who revised the Prayer Book in 1552 were entirely responsible for its composition',
        work: 'blunt',
        leaf: 209,
      },
    ],
    phrases: [
      {
        after: ['dearly beloved'],
        references: [
          {
            verses:
              'cf. Luke 8:21; Phil 4:1; 1 Thess 4:1; 1 Pet 2:11; 1 Cor 15:58; 2 Cor 1:24',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['acknowledge our many sins and offenses'],
        references: [
          {
            verses:
              'cf. Lev 26:40, 42; Ezra 10:1; Neh 1:6; 9:2; Ps 32; 51; Prov 28:13; Dan 9:3-23; 1 John 1:8-9; Lev 5:5; Ps 40:12; 2 Pet 1:21',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['from our heavenly father'],
        references: [
          {
            verses:
              'cf. 1 Sam 15:10-23; 2 Kings 5:20-27; Job 13:16; Prov 28:13; Is 30:1; Jer 2:35; Amos 5:12; John 15:22; Acts 5:1-10; Job 34:22; Ps 34:16; 94:4-11; Is 29:15; Jer 23:24; 42:20',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['with humble and obedient hearts'],
        references: [
          {
            verses:
              'cf. Num 5:7; Deut 4:30-31; 1 Sam 15:22; 1 Kings 21:29; 2 Kings 20:1-19; 2 Chron 32:25-26; 33:12-16; Ezra 9:6; Job 42:6; Ps 51:17; 138:6; Is 6:5; Jer 3:13; Lam 3:40-43; Hos 5:15; Matt 11:29; Luke 18:13; Lev 5:5; Deut 8:20; 2 Sam 24:10; 1 Kings 8:47-48; Ps 38:18; Prov 3:34; 23:26; Is 1:19; Jer 14:20-21; Jonah 3:6-8; Matt 15:8; James 4:10',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['infinite goodness and mercy'],
        references: [
          {
            verses:
              'cf. 2 Chron 7:14; Ps 32:5; 86:5; Is 1:18; 55:7; Jer 3:12; Acts 3:19; Lev 26:40-42; 2 Chron 30:9; Ps 36:5; 136; Hos 14:4; Rom 10:10',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['before almighty god'],
        references: [
          {
            verses:
              'cf. Josh 7:19; Ps 40:12; 51:3; Eccles 7:20; Dan 9:4; Acts 17:30; James 3:2; Job 34:31-32; Ps 106:3; Mic 6:8; 1 Tim 5:5',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['come together in his presence'],
        references: [
          {
            verses:
              'cf. Ex 3:5; 2 Chron 7:16; Ps 89:7; 132:7; Hos 14:2; Joel 1:14; Acts 2:41-46; 11:26; 2 Chron 6:18; Ezra 8:21; 10:9, 11; Neh 9:1-2; Luke 4:16; Heb 10:25',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['received at his hands'],
        references: [
          {
            verses:
              'cf. 1 Chron 16:8-9; Ps 22:22; 35:18; 100:4; 103:2-4; Is 63:7; Deut 12:5-7; Ps 66:8-9; 68:19; 104:28; 116:12, 17, 19; 122:4; 139:17',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['his most worthy praise'],
        references: [
          {
            verses:
              'cf. Ps 43:4; 48; 65:1; 107:32; 149:1; 150:1-2; Is 43:21; Acts 4:24; 2 Sam 22:4; 1 Chron 29:9-10, 13; Ps 7:17; 22:25; 84:4; 102:21-22; 134:2',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['hear his holy word'],
        references: [
          {
            verses:
              'cf. Deut 31:11-12; Neh 8:8; Luke 4:16; John 8:43; Acts 13:5, 44; 15:21; 1 Thess 5:27; Rev 1:3; Josh 8:34; Ps 119:140; Luke 5:1; 11:28; John 5:24; Rom 10:17; 2 Tim 3:15',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['necessary for our life and our salvation'],
        references: [
          {
            verses:
              'cf. 2 Chron 7:15; Ps 62:8; Is 56:7; Matt 6:8; 7:7; Mark 11:17; Luke 11:3; Phil 4:6, 19; 2 Chron 6:40; Ps 65:2; Ezek 36:37; Acts 1:14; James 1:5; 1 John 3:22; 5:16',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['therefore'],
        references: [
          {
            verses:
              'cf. Ps 95:6; Matt 18:19; 2 Cor 5:20; 10:1; Heb 13:17; Rom 12:1; 1 Cor 4:16; 2 Cor 2:8; 1 Thess 4:1, 10',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['draw near with me'],
        references: [
          {
            verses:
              'cf. Lev 10:3; Ps 9:12; 10:17; 24:3-6; 42:4; 66:18; Jer 50:4; Acts 4:24; 1 Tim 2:8; Heb 12:28; James 4:8; Prov 15:8; Mal 1:11; 1 John 3:3',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['throne of heavenly grace'],
        references: [
          {
            verses:
              'Heb 4:16; cf. Ex 25:21-22; Is 66:1; John 6:37; 1 Sam 18:7; 2 Chron 5:13; Ezra 3:11',
            credits: [SPCK],
          },
        ],
      },
    ],
    further: [
      { work: 'wheatly', leaf: 134 },
      { work: 'procter', leaf: 395 },
    ],
  },
  {
    id: 'bidding',
    title: 'The exhortation',
    opens: ['let us humbly confess our sins'],
    origin: [
      {
        ai: 'This is a short form that the minister may say in place of the long exhortation. The American Prayer Book of 1892 allowed it on any day but Sunday. The book of 1928 let the minister choose either.',
        quotes: [
          {
            text: 'On any day not a Sunday, he may omit the Exhortation following, saying instead thereof, Let us humbly confess our sins unto Almighty God',
            work: 'bcp1892',
          },
          {
            text: 'Or he shall say, LET us humbly confess our sins unto Almighty God.',
            work: 'bcp1928',
          },
        ],
      },
    ],
  },
  {
    id: 'confession',
    title: 'A general confession',
    opens: ['almighty and most merciful father'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        quote:
          'As far as present researches shew, the general Confession appears to be an original composition of some of the revisers of 1552',
        work: 'blunt',
        leaf: 209,
      },
    ],
    phrases: [
      {
        after: ['almighty and most merciful father'],
        references: [
          {
            verses:
              'cf. Ps 86:5; Is 63:16; Luke 6:36; 2 Cor 1:3; 6:17-18; Ex 34:6; Ps 108:4; Luke 23:34; Gal 4:6; 2 Thess 2:16',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ways like lost sheep'],
        references: [
          {
            verses: 'Ps 119:176',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 5-6' },
              { work: 'bailey1', place: 'p. 5', leaf: 42 },
              { work: 'hatchett', place: 'p. 101' },
            ],
          },
          {
            verses:
              'cf. Deut 5:33; Ps 58:3; Jer 50:6; Rom 3:12; Ex 32:8; Ps 119:3; Prov 14:22; Eccles 7:29; Jer 2:13; Luke 15:6',
            credits: [SPCK],
          },
          {
            verses: 'cf. Is 53:6',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 5-6' },
              { work: 'bailey1', place: 'p. 5', leaf: 42 },
              { work: 'hatchett', place: 'p. 101' },
            ],
          },
          {
            verses: 'cf. 1 Pet 2:25',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 5-6' },
              { work: 'bailey1', place: 'p. 5', leaf: 42 },
              { work: 'hatchett', place: 'p. 101' },
            ],
          },
        ],
      },
      {
        after: ['of our own hearts'],
        references: [
          {
            verses:
              'cf. Gen 6:5; 8:21; Prov 12:2; 19:21; Eccles 8:11; Jer 8:6; 18:12; Eph 2:2-3; James 1:14; Job 21:27; Ps 21:11; Prov 11:18; Jer 22:17; Mic 2:1',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['holy laws'],
        references: [
          {
            verses: '2 Chron 28:13',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 5-6' },
              { work: 'bailey1', place: 'p. 6', leaf: 43 },
            ],
          },
          {
            verses:
              'cf. Ps 19:7-14; 51:3-4; Jer 14:20; Ezek 20:19, 21; Dan 9:9-10; Rom 7:12; James 2:10; 3:2; Neh 9:13-14, 33; Lam 1:18; Rom 3:31; Phil 1:10',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['which we ought to have done'],
        references: [
          {
            verses: 'Matt 23:23',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 5-6' },
              { work: 'bailey1', place: 'p. 6', leaf: 43 },
            ],
          },
          {
            verses:
              'cf. Neh 1:7; Jer 6:19; Josh 5:6; Neh 9:16-17; Gal 3:1; 5:7, 22-23',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['to have done'],
        references: [
          {
            verses:
              'cf. 1 Kings 8:46; 2 Kings 21:15; Eccles 7:20; Lam 3:40-42; Rom 3:23; 7:14-15; 1 John 3:4; Gen 3:11-12; Num 5:7; Jud 6:10; Jer 3:13; Dan 9:5-6',
            credits: [SPCK],
          },
          {
            verses: 'cf. Rom 7:8-25',
            credits: [{ work: 'hatchett', place: 'p. 101' }],
          },
        ],
      },
      {
        after: ['no health in us'],
        references: [
          {
            verses: 'Ps 38:3',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 5-6' },
              { work: 'bailey1', place: 'p. 7', leaf: 44 },
            ],
          },
          {
            verses:
              'cf. Job 40:4; Ps 49:7; 51:5; Is 64:6; Jer 17:9; Hos 13:9; John 15:5; Rom 7:24; Gal 5:17; Job 15:14; Ps 42:11; 53:3; 103:3; Prov 4:22; Eccles 7:29; 9:3; Is 1:5-6; Jer 30:17; Rom 3:12',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['miserable offenders', 'have mercy upon us'],
        references: [
          {
            verses:
              'cf. Deut 30:1-3; Ps 6:2, 4; 25:11; 31:9-10; 41:4; Jer 30:17; 31:20; Lam 3:22; Hab 3:2; Rom 2:8-9; 6:23; Eccles 8:6; Is 30:18; Dan 9:18-19; Rom 3:16; 11:32; Rev 3:17',
            credits: [SPCK],
          },
          {
            verses: 'cf. Ps 51:1; Luke 18:13',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 5-6' },
              { work: 'bailey1', place: 'p. 7', leaf: 44 },
            ],
          },
        ],
      },
      {
        after: ['confess their faults'],
        references: [
          {
            verses: 'cf. Neh 13:22',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 5-6' },
            ],
          },
          {
            verses:
              'cf. Ps 25:7; 32:5; 130:3; Prov 28:13; Joel 2:17; Mal 3:17; Job 33:27-28; Ps 19:12; 39:13; Jonah 4:11',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['who are penitent'],
        references: [
          {
            verses:
              'cf. Ps 23:3; 119:176; Jer 3:22; Hos 14:2; Luke 15; 2 Sam 12:13; 2 Chron 7:14; Is 57:15, 18; Jer 30:17; Hos 5:15; James 4:10',
            credits: [SPCK],
          },
          {
            verses: 'cf. Ps 51:12',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 5-6' },
              { work: 'bailey1', place: 'p. 7', leaf: 44 },
              { work: 'hatchett', place: 'p. 101' },
            ],
          },
        ],
      },
      {
        after: ['christ jesus our lord'],
        references: [
          {
            verses:
              'cf. Ps 103:3; 119:58; Is 1:18; Jer 31:34; 33:8; Ezek 33:16; 36:26-27; Zech 13:1; Matt 12:31-32; John 3:16; Acts 3:12, 26; 10:43; 13:38; 2 Cor 1:20; Heb 8:12; 10:17; Lev 26:40-42; Ps 130:4, 8; Is 52:10; 53:5-6; Ezek 37:23-24; Hos 14:4; Rom 5:1; 8:1; Col 1:20, 22; 1 Tim 1:15; Heb 5:9; 2 Pet 1:4; 1 John 1:7',
            credits: [SPCK],
          },
          {
            verses: 'cf. Rom 15:8',
            credits: [
              { work: 'shepherd', place: 'on Prayer Book pp. 5-6' },
              { work: 'hatchett', place: 'p. 101' },
            ],
          },
        ],
      },
      {
        after: ['godly righteous and sober life'],
        references: [
          { verses: 'Tit 2:12', credits: [SPCK] },
          {
            verses: 'Tit 2:11-12',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 5-6' },
              { work: 'hatchett', place: 'p. 101' },
            ],
          },
          {
            verses:
              'cf. Deut 6:5; Matt 7:12; John 16:23-24; 1 Cor 9:27; 2 Cor 7:1; Eph 2:10; 4:32; 1 Thess 5:6; Tit 3:8; 1 Pet 1:13; 4:1-3; 5:8; Lev 20:7; Ps 4:3; Prov 14:32; Matt 13:42; John 15:8; Rom 15:6; 1 Cor 6:20; Gal 5:24; 1 Tim 6:11',
            credits: [SPCK],
          },
          {
            verses: 'cf. 1 John 2:12',
            credits: [
              { work: 'shepherd', place: 'on Prayer Book pp. 5-6' },
              { work: 'bailey1', place: 'p. 8', leaf: 45 },
              { work: 'hatchett', place: 'p. 101' },
            ],
          },
        ],
      },
      {
        after: ['holy name'],
        references: [
          {
            verses: 'cf. John 14:13',
            credits: [SPCK, { work: 'hatchett', place: 'p. 101' }],
          },
          {
            verses:
              'cf. Ps 99:3; 111:9; Matt 5:16; John 15:8; 1 Cor 6:20; 10:31; Eph 3:20-21; Phil 1:11; 1 Pet 4:11',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['amen'],
        references: [
          {
            verses:
              'cf. Deut 27:15; 1 Kings 1:36; 1 Chron 16:36; Ps 72:19; 89:52; 106:48; Jer 11:5; Matt 6:13; 1 Cor 14:16; Rev 19:4; 22:20; Ps 41:13',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.mp-general-confession'],
    further: [
      { work: 'wheatly', leaf: 134 },
      { work: 'procter', leaf: 395 },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/like-lost-sheep-reflections-on-the-general-confession/',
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
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This prayer is a collect from the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century.',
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
        after: ['all our sins', 'from all their sins'],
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
        after: ['quiet mind'],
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
    further: [{ work: 'husenbeth', leaf: 503, label: 'the Latin in English' }],
  },
  {
    id: 'absolution-long',
    title: 'The absolution, or remission of sins',
    opens: [
      'almighty god the father of our lord jesus christ desires not',
      'almighty god the father of our lord jesus christ desireth not',
      'almighty god the father of our lord jesus christ who desir',
    ],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This absolution was written for the Prayer Book of 1552. Its writers evidently had before them the older form of absolution used in the services of Prime and Compline.',
        quotes: [
          {
            text: 'The Absolution was composed by the Revisers of 1552, evidently with the old form of Absolution, which was used in the Prime and Compline Services, before them.',
            work: 'blunt',
            leaf: 210,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['our lord jesus christ'],
        references: [
          {
            verses:
              '2 Cor 1:3; 1 Pet 1:3; cf. Gen 17:1-2; Heb 1:5; 1 John 4:9; Rev 19:6; Gen 28:3-4; Ex 6:3; John 3:35',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['from their wickedness and live'],
        references: [
          {
            verses: 'Ezek 33:11',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 6-7' },
              { work: 'blunt1871', place: 'p. 4', leaf: 151 },
              { work: 'hatchett', place: 'p. 222' },
            ],
          },
          {
            verses:
              'cf. Deut 4:29; Ezek 18:23, 31-32; Hos 11:8-9; 1 Tim 2:3-4; 2 Pet 3:9; Deut 5:29; Ps 81:13-16; Is 48:18',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['remission of their sins'],
        references: [
          {
            verses:
              'Luke 24:47; cf. Matt 16:19; 18:18; 28:20; Mark 16:15, 18; John 5:6; 17:22; 20:21, 23; Acts 3:19; 10:43; 2 Cor 2:10; 5:18-20; Gal 6:1; Luke 13:3; Acts 17:30; 1 Cor 4:1',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['believe his holy gospel'],
        references: [
          {
            verses:
              'cf. Job 42:6; Ps 86:5; Is 43:25; Ezek 18:27; Mark 1:4, 14-15; 2:7; 9:24; Acts 2:38; 13:39; 20:21; 1 Tim 1:5; Ps 130:4; Jer 31:34; Dan 9:9; Heb 4:1-2; 1 Pet 4:17',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['grant us true repentance'],
        references: [
          {
            verses:
              'cf. Job 34:32; Acts 5:31; 2 Cor 7:10; Eph 4:23-24; 2 Tim 2:25; James 1:17; Is 55:7; 1 Cor 3:16; 2 Pet 3:9',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['holy spirit'],
        references: [
          {
            verses:
              'cf. Prov 1:23; Ezek 36:26-27; Luke 11:13; 1 Thess 4:8; Ps 51:11; John 7:39; 1 Cor 12:3; 2 Tim 1:14',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['may please him'],
        references: [
          {
            verses:
              'John 8:29; cf. Ps 19:14; 89:7; Eccles 5:1-2; Rom 8:8-9; 12:1; Col 1:10; Heb 11:5-6; 13:20-21; 1 Cor 10:5; Phil 2:13; 1 John 3:22',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['pure and holy'],
        references: [
          {
            verses:
              'cf. Rom 14:17-18; 2 Cor 7:1; Eph 5:9; Heb 10:38-39; 1 Pet 1:15; 4:2-3; 2 Pet 3:14; Acts 17:30; 2 Cor 6:6; Eph 4:17-18; Phil 4:8; 1 Tim 5:22; Tit 2:11-13; James 1:18; 1 John 3:3; Rev 20:6',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['eternal joy'],
        references: [
          {
            verses:
              'cf. Ps 37:38; 58:11; Is 51:11; Matt 5:8; 13:43; 24:13; 25:21, 46; Rom 2:7, 10; 1 Pet 1:9, 13; Ps 16:11; 2 Cor 4:17-18; Heb 12:22; Jude 21',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['jesus christ our lord'],
        references: [
          {
            verses:
              'cf. John 14:6; Acts 4:12; Heb 7:25; 1 John 5:11; Is 53:11; Rom 3:22; 1 Cor 15:3; Gal 3:13; Eph 3:21; 4:32; Rev 12:10',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.mp-absolution'],
    further: [
      { work: 'wheatly', leaf: 135 },
      { work: 'procter', leaf: 395 },
    ],
  },
  {
    id: 'absolution-short',
    title: 'Absolution and remission',
    opens: ['the almighty and merciful lord grant you absolution'],
    origin: [
      {
        ai: 'The American Prayer Book of 1928 added this to Evening Prayer as a second, shorter absolution.',
        quotes: [
          {
            text: 'A new and shorter alternative Absolution is added to Evening Prayer',
            work: 'chorley8',
          },
          {
            text: 'Or this. THE Almighty and Merciful God grant you Absolution and Remission of all your sins, true repentance, amendment of life, and the grace and consolation of the Holy Spirit. Amen.',
            work: 'bcp1928evening',
          },
        ],
      },
    ],
    original: { work: 'procter', leaf: 294, label: 'Latin text' },
  },
  {
    id: 'preces',
    title: 'The responses',
    opens: ['o lord open our lips', 'o lord open thou our lips'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'These lines have been used since the sixth century. The first is taken from Psalm 51, and the second from the opening verse of Psalm 70.',
        quotes: [
          {
            text: 'The Versicles have certainly been used since the sixth century. The first is taken from Ps. li. 15',
            work: 'procter',
            leaf: 401,
          },
          {
            text: 'the second versicle with its response is drawn from the opening verse of the 70th Psalm',
            work: 'procter',
            leaf: 402,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['proclaim your praise', 'show forth thy praise'],
        references: [
          {
            verses: 'Ps 51:15',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 7-8' },
              { work: 'hatchett', place: 'p. 102' },
            ],
          },
          {
            verses: 'cf. Ps 63:5; Ezek 29:21; Heb 13:15; Is 6:5; Jer 1:6, 9',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['make haste to help us'],
        references: [
          { verses: 'Ps 40:13', credits: [SPCK] },
          {
            verses: 'Ps 70:1',
            credits: [SPCK, { work: 'hatchett', place: 'p. 132' }],
          },
          { verses: 'cf. Ps 118:25; Matt 8:25; Ps 28:2', credits: [SPCK] },
        ],
      },
      {
        after: ['holy spirit', 'holy ghost'],
        references: [
          {
            verses:
              'Matt 28:19; cf. Is 6:3; Matt 6:9; Luke 2:14; Rom 16:27; 1 Cor 6:19-20; 2 Pet 3:18; Rev 15:4; Ps 50:23; John 13:32; 17:1; Rom 15:6; Rev 5:13',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['world without end amen'],
        references: [
          {
            verses:
              'Eph 3:21; cf. Job 38:7; Ps 104:31; 106:48; 145:4; Is 66:23; Matt 16:18; Rev 4:8',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['praise the lord', 'praise ye the lord'],
        references: [
          {
            verses:
              'Ps 135:1-2; 150:6; 146:1; 148:1; 149:1; cf. Ps 118:1-4; Rev 19:1',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['name be praised'],
        references: [
          { verses: 'cf. Neh 9:5; Rev 5:11, 13; Ps 113:2', credits: [SPCK] },
        ],
      },
    ],
    units: ['US1928.mp-opening-versicles', 'US1979.do-make-speed-to-save-us'],
    further: [
      { work: 'wheatly', leaf: 145 },
      { work: 'procter', leaf: 401 },
    ],
  },
  {
    id: 'antiphon-advent',
    title: 'The antiphon',
    opens: ['our king and savior'],
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'This is a refrain for the psalm that follows. Such a refrain used to be sung before the psalm, and repeated, in part or in full, after each verse. The American Prayer Book of 1928 gives this one for the Sundays in Advent.',
        quotes: [
          {
            text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
            work: 'procter',
            leaf: 403,
          },
          {
            text: 'On the Sundays in Advent. — Our King and Saviour draweth nigh',
            work: 'bcp1928',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['our king and savior now draws near'],
        references: [{ verses: 'cf. Zech 9:9' }],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/07/07/some-history-on-the-invitatory/',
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
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'This is a refrain for the psalm that follows. Such a refrain used to be sung before the psalm, and repeated, in part or in full, after each verse. The American Prayer Book of 1928 gives this one for Christmas Day and the days until the Epiphany.',
        quotes: [
          {
            text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
            work: 'procter',
            leaf: 403,
          },
          {
            text: 'On Christmas Day and until the Epiphany. — Alleluia. Unto us a child is born',
            work: 'bcp1928',
          },
        ],
      },
    ],
    phrases: [
      { after: ['a child is born'], references: [{ verses: 'Is 9:6' }] },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/07/07/some-history-on-the-invitatory/',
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
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'This is a refrain for the psalm that follows. Such a refrain used to be sung before the psalm, and repeated, in part or in full, after each verse. The American Prayer Book of 1928 gives this one for the Epiphany, the seven days after it, and the Transfiguration.',
        quotes: [
          {
            text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
            work: 'procter',
            leaf: 403,
          },
          {
            text: 'On the Epiphany and seven days after, and on the Feast of the Transfiguration. — The Lord hath manifested forth his glory',
            work: 'bcp1928',
          },
        ],
      },
    ],
    phrases: [
      { after: ['forth his glory'], references: [{ verses: 'cf. John 2:11' }] },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/07/07/some-history-on-the-invitatory/',
      },
    ],
  },
  {
    id: 'antiphon-lent',
    title: 'The antiphon',
    opens: ['the lord is full of compassion and mercy'],
    books: [{ name: '1979', work: 'bcp1979' }],
    origin: [
      {
        ai: 'This is a refrain for the psalm that follows. Such a refrain used to be sung before the psalm, and repeated, in part or in full, after each verse. The American Prayer Book of 1979 gives this one for Lent.',
        quotes: [
          {
            text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
            work: 'procter',
            leaf: 403,
          },
          {
            text: 'In Lent The Lord is full of compassion and mercy: Come let us adore him.',
            work: 'bcp1979',
          },
        ],
      },
    ],
    phrases: [
      { after: ['compassion and mercy'], references: [{ verses: 'Ps 103:8' }] },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/07/07/some-history-on-the-invitatory/',
      },
    ],
  },
  {
    id: 'antiphon-easter',
    title: 'The antiphon',
    opens: ['alleluia the lord is risen indeed'],
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'This is a refrain for the psalm that follows. Such a refrain used to be sung before the psalm, and repeated, in part or in full, after each verse. The American Prayer Book of 1928 gives this one for the time from Easter Week until Ascension Day.',
        quotes: [
          {
            text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
            work: 'procter',
            leaf: 403,
          },
          {
            text: 'On Monday in Easter Week, and until Ascension Day. — Alleluia. The Lord is risen indeed',
            work: 'bcp1928',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['the lord is risen indeed'],
        references: [{ verses: 'Luke 24:34' }],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/07/07/some-history-on-the-invitatory/',
      },
    ],
  },
  {
    id: 'antiphon-ascension',
    title: 'The antiphon',
    opens: ['alleluia christ the lord'],
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'This is a refrain for the psalm that follows. Such a refrain used to be sung before the psalm, and repeated, in part or in full, after each verse. The American Prayer Book of 1928 gives this one for Ascension Day and the days until Whitsunday (Pentecost).',
        quotes: [
          {
            text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
            work: 'procter',
            leaf: 403,
          },
          {
            text: 'On Ascension Day and until Whitsunday. — Alleluia. Christ the Lord ascended into heaven',
            work: 'bcp1928',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['ascended into heaven', 'ascendeth into heaven'],
        references: [{ verses: 'cf. Luke 24:51; Acts 1:9' }],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/07/07/some-history-on-the-invitatory/',
      },
    ],
  },
  {
    id: 'antiphon-pentecost',
    title: 'The antiphon',
    opens: ['alleluia the spirit of the lord'],
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'This is a refrain for the psalm that follows. Such a refrain used to be sung before the psalm, and repeated, in part or in full, after each verse. The American Prayer Book of 1928 gives this one for Whitsunday (Pentecost) and the six days after it.',
        quotes: [
          {
            text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
            work: 'procter',
            leaf: 403,
          },
          {
            text: 'On Whitsunday and six days after. — Alleluia. The Spirit of the Lord filleth the world',
            work: 'bcp1928',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['the face of the earth'],
        references: [{ verses: 'cf. Ps 104:30' }],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/07/07/some-history-on-the-invitatory/',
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
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'This is a refrain for the psalm that follows. Such a refrain used to be sung before the psalm, and repeated, in part or in full, after each verse. The American Prayer Book of 1928 gives this one for Trinity Sunday.',
        quotes: [
          {
            text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
            work: 'procter',
            leaf: 403,
          },
          {
            text: 'On Trinity Sunday. — Father, Son, and Holy Ghost, One God',
            work: 'bcp1928',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['holy spirit one god', 'holy ghost one god'],
        references: [{ verses: 'cf. Matt 28:19' }],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/07/07/some-history-on-the-invitatory/',
      },
    ],
  },
  {
    id: 'antiphon-earth',
    title: 'The antiphon',
    opens: ['the earth is the lords for he made it'],
    books: [{ name: '1979', work: 'bcp1979' }],
    origin: [
      {
        ai: 'This is a refrain for the psalm that follows. Such a refrain used to be sung before the psalm, and repeated, in part or in full, after each verse. The American Prayer Book of 1979 gives this one for ordinary Sundays and weekdays.',
        quotes: [
          {
            text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
            work: 'procter',
            leaf: 403,
          },
          {
            text: 'On other Sundays and weekdays The earth is the Lord’s for he made it: Come let us adore him.',
            work: 'bcp1979',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['the lords for he made it'],
        references: [{ verses: 'Ps 24:1; 95:5' }],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/07/07/some-history-on-the-invitatory/',
      },
    ],
  },
  {
    id: 'antiphon-worship',
    title: 'The antiphon',
    opens: ['worship the lord in the beauty of holiness'],
    books: [{ name: '1979', work: 'bcp1979' }],
    origin: [
      {
        ai: 'This is a refrain for the psalm that follows. Such a refrain used to be sung before the psalm, and repeated, in part or in full, after each verse. The American Prayer Book of 1979 gives this one for ordinary Sundays and weekdays.',
        quotes: [
          {
            text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
            work: 'procter',
            leaf: 403,
          },
          {
            text: 'On other Sundays and weekdays … Worship the Lord in the beauty of holiness: Come let us adore him.',
            work: 'bcp1979',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['the beauty of holiness'],
        references: [{ verses: 'Ps 96:9' }],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/07/07/some-history-on-the-invitatory/',
      },
    ],
  },
  {
    id: 'antiphon-mercy',
    title: 'The antiphon',
    opens: ['the mercy of the lord is everlasting'],
    books: [{ name: '1979', work: 'bcp1979' }],
    origin: [
      {
        ai: 'This is a refrain for the psalm that follows. Such a refrain used to be sung before the psalm, and repeated, in part or in full, after each verse. The American Prayer Book of 1979 gives this one for ordinary Sundays and weekdays.',
        quotes: [
          {
            text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
            work: 'procter',
            leaf: 403,
          },
          {
            text: 'On other Sundays and weekdays … The mercy of the Lord is everlasting: Come let us adore him.',
            work: 'bcp1979',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['the lord is everlasting'],
        references: [{ verses: 'Ps 100:5' }],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/07/07/some-history-on-the-invitatory/',
      },
    ],
  },
  {
    id: 'antiphon-incarnation',
    title: 'The antiphon',
    opens: ['the word was made flesh and dwelt'],
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'This is a refrain for the psalm that follows. Such a refrain used to be sung before the psalm, and repeated, in part or in full, after each verse. The American Prayer Book of 1928 gives this one for the Purification (the Presentation) and the Annunciation.',
        quotes: [
          {
            text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
            work: 'procter',
            leaf: 403,
          },
          {
            text: 'On the Purification and the Annunciation.—The Word was made flesh',
            work: 'bcp1928',
          },
        ],
      },
    ],
    phrases: [
      { after: ['dwelt among us'], references: [{ verses: 'John 1:14' }] },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/07/07/some-history-on-the-invitatory/',
      },
    ],
  },
  {
    id: 'antiphon-saints',
    title: 'The antiphon',
    opens: ['the lord is glorious in his saints'],
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'This is a refrain for the psalm that follows. Such a refrain used to be sung before the psalm, and repeated, in part or in full, after each verse. The American Prayer Book of 1979 gives this one for All Saints’ Day and other major saints’ days.',
        quotes: [
          {
            text: 'The Invitatory was a refrain sung before it, and repeated in part, or entirely, after each verse.',
            work: 'procter',
            leaf: 403,
          },
          {
            text: 'On All Saints and other Major Saints’ Days [Alleluia.] The Lord is glorious in his saints: Come let us adore him.',
            work: 'bcp1979',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['in his saints'],
        references: [{ verses: 'cf. 2 Thess 1:10' }],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/07/07/some-history-on-the-invitatory/',
      },
    ],
  },
  {
    id: 'venite',
    title: 'Venite, exultemus Domino',
    opens: ['o come let us sing unto the lord'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This is Psalm 95. The Western church has sung it from very early times, before the psalms of its first service of the day. The Prayer Book of 1549 directed it to be said or sung without a refrain.',
        quotes: [
          {
            text: 'The 95th Psalm has been sung in the Western Church from a very remote period, before the Psalms of the first nocturn.',
            work: 'procter',
            leaf: 403,
          },
          {
            text: 'the rubric (1549) directed Venite to be ‘said or sung without any Invitatory’',
            work: 'procter',
            leaf: 403,
          },
        ],
      },
    ],
    further: [
      { work: 'procter', leaf: 403 },
      { work: 'wheatly', leaf: 147 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/07/03/an-exegesis-of-the-invitatory/',
      },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/let-us-sing-unto-the-lord-a-commentary-on-the-venite/',
      },
    ],
  },
  {
    id: 'te-deum',
    title: 'Te Deum laudamus',
    opens: ['we praise you o god', 'we praise thee o god'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        quote:
          'Recent researches have discovered the real author in Niceta, missionary Bishop of Remesiana in Dacia at the end of the fourth century.',
        work: 'procter',
        leaf: 407,
      },
      {
        quote:
          'by singing Te Deum after the Lesson from the Old Testament we declare that the ancient promises were fulfilled in the incarnation and atonement of the Saviour, and acknowledge the glory of the eternal Trinity',
        work: 'procter',
        leaf: 412,
      },
    ],
    original: { work: 'procter', leaf: 407, label: 'Latin text' },
    phrases: [
      {
        after: ['acclaim you as lord', 'thee to be the lord'],
        references: [
          {
            verses:
              'cf. 1 Chron 29:13; Ps 86:9-10; 113:1; Is 12:1-2; Rev 15:4; 19:5; Ps 135:1-3',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['father everlasting'],
        references: [
          {
            verses:
              'Ps 66:4; cf. Gen 21:33; Ps 90:2; 96:1; 98:4, 7; 145:4, 10; Is 9:6; 40:28; 63:16; 45:23; Jer 10:10; Phil 2:10; Rev 5:11, 13',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['all the powers of heaven', 'all the powers therein'],
        references: [
          {
            verses:
              'cf. Neh 9:6; Ps 19:1-2; 103:20-21; 148:2-4; Dan 7:10; Rev 7:11',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['full of your glory', 'majesty of thy glory'],
        references: [
          {
            verses:
              'Is 6:2-3; Rev 4:8; cf. Ex 15:11; Jer 23:24; James 5:4; Rev 15:3; Num 14:21; 1 Chron 16:27; Neh 9:6-7; Ps 99:1; 104:24; 119:64; Rom 9:29',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['army of martyrs praise you', 'army of martyrs praise thee'],
        references: [
          {
            verses: 'cf. Rev 7:9-15',
            credits: [SPCK, { work: 'hatchett', place: 'p. 118' }],
          },
          {
            verses: 'cf. Acts 4:24; 10:43; 16:25; Rev 20:4; Ps 145:10-11',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['advocate and guide', 'the comforter'],
        references: [
          {
            verses:
              'cf. 1 Chron 29:11; Ps 72:15, 17, 19; 104:1; 145:10, 12; Matt 28:19; John 5:23; 14:26; Acts 9:31; 19:1-6; 20:28; 1 Cor 1:2; 2 Cor 3:17; Col 1:5-6, 18; Heb 1:5-6; 1 Pet 2:7; 1 John 5:20; Ps 2:7; Matt 11:25; John 14:6; 15:26; 2 Pet 1:17; 1 John 2:22-23; 4:3; 5:7',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['king of glory o christ', 'king of glory'],
        references: [
          {
            verses:
              'Ps 24:10; cf. Matt 19:28; Heb 1:8; James 2:1; Is 40:5; 44:6',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['son of the father'],
        references: [
          {
            verses:
              'cf. Ps 2:7; Prov 8:22-31; Is 9:6; Mic 5:2; Acts 9:20; Rev 22:13; John 1:18; 3:35; 5:23; Rom 15:16; Heb 13:8; Rev 1:8',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['virgins womb', 'born of a virgin'],
        references: [
          {
            verses:
              'cf. Is 7:14; 63:5; Matt 1:20-23; Luke 1:35; Gal 4:4-5; Eph 4:9; Phil 2:7; 1 Thess 1:10; Heb 2:9, 14-15',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['to all believers'],
        references: [
          {
            verses:
              'cf. Matt 13:43; John 3:36; 14:2; 17:24; 1 Cor 15:20, 23, 55, 57; 2 Pet 1:11; Eph 2:18; 1 Thess 4:14-17; Heb 3:19; 12:2',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['right hand in glory', 'glory of the father'],
        references: [
          {
            verses:
              'Ps 110:1; Mark 16:19; Col 3:1; cf. John 17:5; Acts 7:55-56; Heb 8:1; 1 Pet 3:22; Eph 1:20-21; 1 Pet 1:21',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['to be our judge'],
        references: [
          {
            verses:
              'cf. Gen 18:25; 1 Sam 2:10; Matt 16:27; 25:31-46; John 5:22; Acts 10:42; Rom 14:10; Heb 9:27; Rev 20:12; Jude 14-15',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['your own blood', 'thy precious blood'],
        references: [
          {
            verses:
              '1 Pet 1:18-19; cf. Ps 72:15; 79:9; Acts 7:59; Rom 6:16; Eph 1:7; Heb 4:16; Ps 119:49; Mark 9:24; John 15:5; 1 Cor 7:23',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['glory everlasting'],
        references: [
          {
            verses:
              'cf. Ezek 9:4, 6; Mal 3:17; Rom 9:23-24; Phil 4:3; Col 1:12; 2 Tim 4:8; 1 Pet 5:10; Rev 7:4, 9; Acts 15:11; Eph 1:18; 2 Thess 1:10; 2 Tim 2:10',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['now and always', 'lift them up for ever'],
        references: [
          { verses: 'Jer 31:7, 33', credits: [SPCK] },
          {
            verses: 'Ps 28:9',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 10-11' },
            ],
          },
          {
            verses:
              'cf. Ps 3:3; 67:4; 80:19; 115:12-13; Matt 2:6; John 12:32; 1 Sam 2:7; Ps 72:4, 13; 113:7; 145:19; Prov 3:6; Is 61:8',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['day by day we bless you', 'day by day we magnify thee'],
        references: [
          { verses: 'cf. Ps 34:3; 40:16; 72:15; 2 Sam 7:26', credits: [SPCK] },
          {
            verses: 'cf. Ps 145:2',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 10-11' },
            ],
          },
        ],
      },
      {
        after: ['praise your name for ever', 'world without end'],
        references: [
          {
            verses:
              'cf. Ps 35:27; 84:4; Matt 28:9; Phil 2:10; Rev 7:15; Ps 29:2; 145:1; Is 26:13; Matt 2:2; Phil 2:9; Heb 1:6; 2 Pet 3:18',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['from all sin', 'without sin'],
        references: [
          {
            verses:
              'cf. Gen 20:6; 1 Sam 2:9; Ps 19:13; 119:11, 133; Matt 6:13; Rom 6:6-7; Ps 141:3; 1 John 2:1',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['put our trust in you', 'trust is in thee'],
        references: [
          { verses: 'Ps 33:18, 22', credits: [SPCK] },
          {
            verses: 'Ps 123:3',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 10-11' },
            ],
          },
          {
            verses:
              'cf. Ps 4:6; 57:1; Matt 9:29; Luke 18:13; 1 Pet 2:6; 2 Sam 22:29; Ps 5:7; 32:10; 69:13, 16',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['put to shame', 'be confounded'],
        references: [
          {
            verses: 'Ps 31:1; 71:1',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 10-11' },
            ],
          },
          {
            verses:
              'cf. Ps 13:5; 22:4-5; Is 45:17; Ps 25:3; 34:22; Is 54:4; 66:5',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.te-deum'],
    further: [
      { work: 'wheatly', leaf: 164 },
      { work: 'procter', leaf: 407 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/09/08/a-brief-history-of-the-te-deum/',
      },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/we-praise-you-o-god-a-commentary-on-the-te-deum/',
      },
    ],
  },
  {
    id: 'benedictus',
    title: 'Benedictus',
    opens: [
      'blessed be the lord the god of israel',
      'blessed be the lord god of israel',
    ],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        quote:
          'the hymn that was composed by good old Zacharias, at the circumcision of his son, St. John the Baptist',
        work: 'wheatly',
        leaf: 166,
      },
      {
        quote:
          'after the Lesson from the histories of the New Testament, we praise God for the fulfilment of His promises, in the inspired words of the father of John the Baptist',
        work: 'procter',
        leaf: 412,
      },
      {
        ai: 'This was sung as the high point of the service of Lauds. An edition of the first Prayer Book directs its use through the whole year, as a thanksgiving because God has kept his promises.',
        quotes: [
          {
            text: 'The assignment of Benedictus to this position as the climax of Lauds is ascribed, but not very confidently, to S. Benet. … In one edition of Edward’s First Prayer Book, the rubric directing its use ‘throughout the whole year’ describes it as a ‘Thanksgiving for the performance of God’s promises.’',
            work: 'procter',
            leaf: 412,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['dayspring from on high', 'dawn from on high'],
        references: [
          {
            verses: 'cf. Mal 4:2',
            credits: [{ work: 'hatchett', place: 'p. 115' }],
          },
        ],
      },
    ],
    units: ['US1979.rite-one.benedictus'],
    further: [
      { work: 'wheatly', leaf: 165 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/09/17/a-brief-history-of-the-benedictus/',
      },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/blessed-be-the-lord-a-commentary-on-the-benedictus/',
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
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        quote:
          'an ancient hymn in the Jewish Church, and adopted into the public devotions of the Christians from the most early times',
        work: 'wheatly',
        leaf: 164,
      },
      {
        quote:
          'In 1549 it was ordered to be used instead of Te Deum during Lent.',
        work: 'procter',
        leaf: 411,
      },
    ],
    units: ['US1928.benedicite'],
    phrases: [
      {
        after: ['all you works of the lord', 'all ye works of the lord'],
        references: [
          {
            verses: 'cf. Ps 148',
            credits: [{ work: 'hatchett', place: 'p. 113' }],
          },
        ],
      },
    ],
    further: [
      { work: 'wheatly', leaf: 164 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/05/13/on-canticle-10-benedicite-omnia-opera-domini/',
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
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        quote:
          'At the revision in 1552 the 100th Psalm was added in this place, to be used instead of Benedictus.',
        work: 'procter',
        leaf: 412,
      },
    ],
    further: [{ work: 'wheatly', leaf: 167 }],
  },
  {
    id: 'magnificat',
    title: 'Magnificat',
    opens: ['my soul magnifies the lord', 'my soul doth magnify the lord'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        quote:
          'the song of the blessed Virgin, called the Magnificat, from its first word in Latin. It is the first hymn recorded in the New Testament',
        work: 'wheatly',
        leaf: 165,
      },
      {
        ai: 'It has been sung at Vespers since the time of Saint Benedict, who probably put it there. The Prayer Book appointed it for Evening Prayer in 1549.',
        quotes: [
          {
            text: 'Magnificat, which has been sung at Vespers since the time of S. Benet, who probably gave it that position. … These two canticles only were appointed in 1549.',
            work: 'procter',
            leaf: 429,
          },
        ],
      },
    ],
    quotes: [
      {
        work: 'procter',
        leaf: 429,
        text: 'After reading the Old Testament, we have the Song of Mary, testifying to the fulfilment of God’s promises of mercy to the fathers',
      },
    ],
    phrases: [
      {
        after: ['god my savior'],
        references: [
          {
            verses: 'cf. 1 Sam 2:1-10',
            credits: [{ work: 'hatchett', place: 'p. 114' }],
          },
        ],
      },
    ],
    further: [
      { work: 'wheatly', leaf: 165 },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/my-spirit-rejoices-a-commentary-on-the-magnificat/',
      },
    ],
  },
  {
    id: 'cantate-domino',
    title: 'Cantate Domino',
    opens: ['o sing unto the lord a new song'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This was first added in the second Prayer Book of King Edward VI.',
        quotes: [
          {
            text: 'This was one of those which, I have already observed, was first added to king Edward’s second Common Prayer.',
            work: 'wheatly',
            leaf: 166,
          },
        ],
      },
    ],
    further: [
      { work: 'wheatly', leaf: 166 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/05/10/on-canticle-7-cantate-domino/',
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
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This is the Song of Simeon. It was sung at the service of Compline, after a short reading. The Prayer Book appointed it for Evening Prayer in 1549, after the second lesson.',
        quotes: [
          {
            text: 'Our second Lesson occupies the place of the Chapter at Compline, which, after a hymn that is omitted, was followed by ‘The Song of Simeon’ … These two canticles only were appointed in 1549.',
            work: 'procter',
            leaf: 429,
          },
        ],
      },
    ],
    quotes: [
      {
        work: 'procter',
        leaf: 429,
        text: 'after reading the chapter from the New Testament, and there beholding how the promises were fulfilled in the propagation of the Gospel among the Gentiles, we express our readiness to receive that Gospel for ourselves, in the Song of the aged Simeon, and our faith that by so doing we shall have peace in our death, of which every night brings a type in sleep',
      },
    ],
    further: [
      { work: 'wheatly', leaf: 167 },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/vesper-light-a-commentary-on-the-evening-canticles/',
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
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This was brought in with the second Prayer Book of King Edward VI.',
        quotes: [
          {
            text: 'one of those that was introduced in king Edward’s second Liturgy',
            work: 'wheatly',
            leaf: 167,
          },
        ],
      },
    ],
    further: [
      { work: 'wheatly', leaf: 167 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/05/12/on-canticle-9-deus-misereatur/',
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
    books: [{ name: '1979', work: 'bcp1979' }],
    origin: [
      {
        ai: 'This is the Song of Moses, from Exodus 15. The American Prayer Book of 1979 calls it especially suitable for the Easter season.',
        quotes: [
          {
            text: 'The Song of Moses Cantemus Domino Exodus 15:1-6, 11-13, 17-18 Especially suitable for use in Easter Season',
            work: 'bcp1979',
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/05/06/on-canticle-5-cantemus-domino/',
      },
    ],
  },
  {
    id: 'ecce-deus',
    title: 'Ecce, Deus',
    opens: [
      'surely it is god who saves me',
      'surely it is god who doth save me',
    ],
    books: [{ name: '1979', work: 'bcp1979' }],
    origin: [
      {
        ai: 'This canticle is from Isaiah 12. The American Prayer Book of 1979 was the first Prayer Book to include it.',
        quotes: [
          {
            text: 'This canticle is from the twelfth chapter of Isaiah … This Book is the first to include the canticle.',
            work: 'hatchett',
            leaf: 134,
          },
        ],
      },
    ],
    units: ['US1979.rite-two.canticle-ecce-deus'],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/05/11/on-canticle-8-ecce-deus/',
      },
    ],
  },
  {
    id: 'quaerite-dominum',
    title: 'Quaerite Dominum',
    opens: ['seek the lord while he wills', 'seek the lord while he willeth'],
    books: [{ name: '1979', work: 'bcp1979' }],
    origin: [
      {
        ai: 'This canticle is from Isaiah 55. It was new to the Prayer Book in the American book of 1979.',
        quotes: [
          {
            text: 'The Second Song of Isaiah Quaerite Dominum Isaiah 55:6-11',
            work: 'bcp1979',
          },
          {
            text: 'Like Canticle 9, this canticle is included in a Prayer Book for the first time.',
            work: 'hatchett',
            leaf: 134,
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/05/05/on-canticle-4-quaerite-dominum/',
      },
    ],
  },
  {
    id: 'surge-illuminare',
    title: 'Surge, illuminare',
    opens: [
      'arise shine for your light has come',
      'arise shine for thy light has come',
      'arise shine for thy light is come',
    ],
    books: [{ name: '1979', work: 'bcp1979' }],
    origin: [
      {
        ai: 'This canticle is pieced together from verses of Isaiah 60.',
        quotes: [
          {
            text: 'The Third Song of Isaiah Surge, illuminare Isaiah 60:1-3, 11a, 14c, 18-19',
            work: 'bcp1979',
          },
          {
            text: 'This canticle, a cento from a portion of Isaiah',
            work: 'hatchett',
            leaf: 135,
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/05/03/on-canticle-2-surge-illuminare/',
      },
    ],
  },
  {
    id: 'kyrie-pantokrator',
    title: 'Kyrie Pantokrator',
    opens: ['o lord and ruler of the hosts of heaven'],
    books: [{ name: '1979', work: 'bcp1979' }],
    origin: [
      {
        ai: 'This canticle is from the Prayer of Manasseh. The American Prayer Book of 1979 calls it especially suitable in Lent and at other times of repentance.',
        quotes: [
          {
            text: 'A Song of Penitence Kyrie Pantokrator Prayer of Manasseh, 1-2, 4, 6-7, 11-15 Especially suitable in Lent, and on other penitential occasions',
            work: 'bcp1979',
          },
        ],
      },
    ],
    units: ['US1979.rite-two.canticle-kyrie-pantokrator'],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/05/04/on-canticle-3-kyrie-pantokrator/',
      },
    ],
  },
  {
    id: 'dignus-es',
    title: 'Dignus es',
    opens: [
      'splendor and honor and kingly power',
      'thou art worthy o lord our god',
    ],
    books: [{ name: '1979', work: 'bcp1979' }],
    origin: [
      {
        ai: 'This canticle is made of verses from Revelation 4 and 5. The American Prayer Book of 1979 calls it “A Song to the Lamb.”',
        quotes: [
          {
            text: 'A Song to the Lamb Dignus es Revelation 4:11; 5:9-10, 13',
            work: 'bcp1979',
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/05/07/on-canticle-6-dignus-es/',
      },
    ],
  },
  {
    id: 'magna-et-mirabilia',
    title: 'Magna et mirabilia',
    opens: ['o ruler of the universe lord god'],
    books: [{ name: '1979', work: 'bcp1979' }],
    origin: [
      {
        ai: 'This canticle is from Revelation 15. The American Prayer Book of 1979 calls it “The Song of the Redeemed.”',
        quotes: [
          {
            text: 'The Song of the Redeemed Magna et mirabilia Revelation 15:3-4',
            work: 'bcp1979',
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/04/30/on-canticle-1-magna-et-mirabilia/',
      },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/o-ruler-of-the-universe-a-reflection-on-magna-et-mirabilia/',
      },
    ],
  },
  {
    id: 'benedictus-es',
    title: 'Benedictus es, Domine',
    opens: [
      'glory to you lord god of our fathers',
      'blessed art thou o lord god of our fathers',
    ],
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'This is the form of the Benedicite in the old service books of Spain, called Mozarabic. There it is sung daily in Lent.',
        quotes: [
          {
            text: 'The Benedictus es domine, the Mozarabic form of Benedicite, is sung daily in Lent according to that use.',
            work: 'procter',
            leaf: 407,
          },
          {
            text: 'Gallican in France, Ambrosian in Italy, Mozarabic in Spain',
            work: 'procter',
            leaf: 35,
          },
        ],
      },
    ],
    units: ['US1928.benedictus-es'],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/04/29/on-the-canticle-benedictus-es/',
      },
    ],
  },
  {
    id: 'gloria-in-excelsis',
    title: 'Gloria in excelsis',
    opens: ['glory to god in the highest', 'glory be to god on high'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        quote:
          'The Gloria in Excelsis,—or, as it is called in the Oriental Church, ‘The Angelical Hymn,’ or ‘Great Doxology,’—is of great antiquity, having been used from very early times as a daily morning hymn',
        work: 'blunt',
        leaf: 422,
      },
    ],
    original: { work: 'blunt', leaf: 422, label: 'Greek text' },
    phrases: [
      {
        after: ['his people on earth', 'good will towards men'],
        references: [
          {
            verses: 'Luke 2:14',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book p. 84' },
              { work: 'bailey1', place: 'p. 329', leaf: 366 },
              { work: 'hatchett', place: 'p. 116' },
            ],
          },
          {
            verses:
              'cf. Is 57:19; Matt 21:9; 26:30; John 14:27; 2 Cor 5:19; 1 John 4:9-10; Rev 4:9-11',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['we worship you', 'we worship thee'],
        references: [
          {
            verses:
              'cf. 1 Chron 29:13; Neh 9:5; Ps 29:2; 72:18-19; 86:9-10; 145:10, 21; Rev 5:13; 7:11-12; Ps 95:6',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['praise you for your glory', 'god the father almighty'],
        references: [
          {
            verses:
              'Rev 11:17; cf. Gen 17:1; Ex 6:3; Ps 41:13; 75:1; 86:9; 104:31; Jer 10:10; Ezek 3:12; Dan 4:37; Matt 5:16; John 15:8',
            credits: [SPCK],
          },
        ],
      },
      {
        after: [
          'at the right hand of the father',
          'at the right hand of god the father',
        ],
        references: [
          {
            verses:
              'Mark 16:19; Luke 17:13; John 1:14, 29; cf. Ps 4:1; 143:1; Matt 3:17; John 13:13; 14:14; Acts 7:59; 13:38; 1 Cor 1:1-2; 1 John 5:14; 1 Tim 1:15; 1 John 1:7',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['in the glory of god the father'],
        references: [
          { verses: 'Ps 92:8; Rev 15:3-4', credits: [SPCK] },
          {
            verses: 'Phil 2:11',
            credits: [{ work: 'shepherd', place: 'on Prayer Book p. 84' }],
          },
          {
            verses:
              'cf. 1 Sam 2:2; Ps 99:9; John 17:5, 11, 21; Rom 9:5; 1 Cor 8:6; Eph 2:18; 1 Tim 6:15',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.gloria-in-excelsis'],
    further: [{ work: 'wheatly', leaf: 331 }],
  },
  {
    id: 'pascha-nostrum',
    title: 'Pascha nostrum',
    opens: ['alleluia christ our passover', 'christ our passover'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'These verses come from a service held before the first service of Easter morning, with a procession to the Sepulchre.',
        quotes: [
          {
            text: 'Before Mattins on Easter morning a procession went to the Sepulchre … From this service are derived the present Easter anthems.',
            work: 'procter',
            leaf: 567,
          },
        ],
      },
    ],
    units: ['US1928.pascha-nostrum'],
    further: [
      { work: 'wheatly', leaf: 249 },
      { work: 'procter', leaf: 567 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2019/04/23/the-easter-anthems-pascha-nostrum/',
      },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/let-us-keep-the-feast-a-commentary-on-the-pascha-nostrum/',
      },
    ],
  },
  {
    id: 'phos-hilaron',
    title: 'Phos hilaron',
    opens: ['o gladsome light'],
    books: [{ name: '1979', work: 'bcp1979evening' }],
    origin: [
      {
        quote:
          'The author of this hymn, which is found in the Service Book of the Greek Church as a Vesper Hymn, is unknown. It was quoted by St. Basil in the 4th century as of unknown authorship and date',
        work: 'julian',
        leaf: 903,
      },
      {
        quote:
          'This hymn was sung in the ancient Church at the Lighting of the Lamps, and hence is known as ‘The Candlelight Hymn.’',
        work: 'julian',
        leaf: 903,
      },
    ],
    original: { work: 'julian', leaf: 903, label: 'Greek text' },
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/01/07/about-the-phos-hilaron/',
      },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/vesper-light-a-commentary-on-the-evening-canticles/',
      },
    ],
  },
  {
    id: 'apostles-creed',
    title: 'The Apostles’ Creed',
    opens: ['i believe in god the father almighty'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This is the old creed that the church of Rome used at baptism.',
        quotes: [
          {
            text: 'What is called the Apostles’ Creed is the old Roman baptismal creed',
            work: 'procter',
            leaf: 413,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['i believe in god'],
        references: [
          {
            verses:
              'cf. Deut 4:35; 2 Chron 20:20; John 4:24; 1 Cor 8:4; 1 Thess 1:9; Heb 11:6; Gen 15:6; Is 43:10; Acts 14:17; Rom 1:19-20',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['the father almighty'],
        references: [
          {
            verses:
              'cf. Jer 32:17-18, 27; Mal 2:10; Matt 19:26; John 10:29; 1 Cor 8:6; Rev 19:6; Gen 17:1; 18:14; 35:11',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['heaven and earth'],
        references: [
          {
            verses:
              'cf. Gen 1:1; Ex 20:11; Ps 102:25; Is 45:18; 48:12-13; Mal 2:10; Ps 33:6-9; 104:24; 148:4-5; Is 64:8; Acts 4:24',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['son our lord'],
        references: [
          {
            verses:
              'cf. Matt 1:21; Luke 2:11; John 3:18; 6:29, 67-69; 13:13; 14:1; 20:31; Acts 8:37; 1 John 4:9; Gen 49:10; Ps 2:7; Luke 1:31, 35; John 1:18; 2 Cor 1:3; 1 Tim 1:15; Heb 2:14; 1 Pet 1:20',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['virgin mary'],
        references: [
          {
            verses:
              'cf. Is 7:14; Matt 1:20, 22-25; Luke 1:26-35; Is 9:6; Luke 2:7, 21; Gal 4:4; Phil 2:7; Heb 2:17',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['buried'],
        references: [
          {
            verses:
              'cf. Matt 12:40; 26:38; 27:1-2, 26-31, 50, 59-60; Mark 9:12; Luke 22:44; 1 Pet 4:1; Dan 9:26; Mark 14:21; Luke 23:46; John 19:30; Acts 26:23',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['rose again from the dead', 'rose again'],
        references: [
          { verses: '1 Cor 15:4', credits: [SPCK] },
          {
            verses:
              'cf. Ps 16:10; Is 5:14; Acts 2:24, 27; Rom 4:24-25; Eph 4:9; Matt 28:1; Luke 23:43; 24:39; John 20:20, 27',
            credits: [SPCK],
          },
          {
            verses: 'cf. 1 Pet 3:19; 4:6; Acts 2:31',
            credits: [{ work: 'shepherd', place: 'on Prayer Book p. 284' }],
          },
        ],
      },
      {
        after: [
          'right hand of the father',
          'right hand of god the father almighty',
        ],
        references: [
          {
            verses:
              'Mark 16:19; Heb 10:12; 1 Pet 3:21-22; cf. Luke 24:51; Acts 1:9; 7:56; Eph 4:10; Heb 6:20; Ps 68:18; John 6:62; 20:17',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['the living and the dead', 'the quick and the dead'],
        references: [
          {
            verses:
              'Acts 10:42; 2 Tim 4:1; cf. Matt 25:31-46; John 5:22, 27; 1 Thess 4:16-17; Ps 96:13; 98:9; Matt 24:30-31; Rom 14:9; 1 Cor 15:51; Jude 14-15',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['holy spirit', 'holy ghost'],
        references: [
          {
            verses:
              'cf. Matt 28:19; Mark 3:29; Acts 5:3-4; 19:1-6; 2 Cor 13:14; Matt 12:31; John 15:26; 16:7; Heb 3:7; Eph 1:17; 2 Pet 1:21; 1 John 5:7',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['catholic church'],
        references: [
          {
            verses:
              'cf. Matt 13:24-30, 47-48; 16:18; 22:9-10; John 10:16; 17:20-21; 1 Cor 10:17; 12:12; Eph 2:19-22; 5:25-27; Col 1:18; 2 Tim 1:9; Heb 11:40; 12:22-23; Rev 5:9; Acts 7:38; 1 Cor 15:9; Eph 1:22-23',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['communion of saints'],
        references: [
          {
            verses:
              'cf. John 17:21; Acts 2:42; Rom 1:7; 1 Cor 12:12-27; Eph 4:4; Phil 3:20; 1 Pet 1:15-16; 1 John 1:3, 7; Rev 1:9; Mal 3:16; Rom 12:5; 15:25; 2 Cor 13:14; Eph 1:1; Heb 12:22-23',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['forgiveness of sins'],
        references: [
          {
            verses:
              'Acts 13:38; Eph 1:7; cf. Ps 130:4; Luke 24:47; Rom 4:7-8; Heb 9:22; 1 John 2:1-2; Jer 31:34; Luke 6:37; 2 Cor 5:19; Heb 10:12; James 5:15; 1 John 3:4',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['resurrection of the body'],
        references: [
          {
            verses:
              'cf. Is 26:19; John 5:28-29; Rom 8:23; 1 Cor 15:22, 52; Rev 20:12-13; Dan 12:2; Matt 22:32; Rom 8:11; 1 Thess 4:17',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['life everlasting'],
        references: [
          {
            verses:
              'John 12:50; Gal 6:8; 1 Tim 1:16; cf. Matt 13:43; 25:46; Mark 9:44; John 3:16; Rev 14:11; 22:3, 5; Ps 16:11; Eccles 11:3; 2 Cor 5:10',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.apostles-creed-3'],
    further: [
      { work: 'wheatly', leaf: 167 },
      { work: 'procter', leaf: 413 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/09/24/the-apostles-creed-in-the-prayer-book/',
      },
    ],
  },
  {
    id: 'salutation',
    title: 'The Lord be with you',
    opens: ['the lord be with you'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This greeting between minister and people comes from the early church, perhaps from the apostles.',
        quotes: [
          {
            text: 'the mutual salutation of minister and people, which is of primitive if not Apostolic origin',
            work: 'procter',
            leaf: 420,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['with your spirit', 'with thy spirit'],
        references: [
          {
            verses:
              'Ruth 2:4; cf. Ps 129:8; Gal 6:18; 2 Thess 3:16; 2 Tim 4:22; Philem 25; 2 John 10',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['let us pray'],
        references: [
          { verses: 'cf. Phil 4:6; James 5:13; Acts 21:5', credits: [SPCK] },
        ],
      },
    ],
    further: [
      { work: 'wheatly', leaf: 172 },
      { work: 'procter', leaf: 420 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/09/28/about-that-salutation/',
      },
    ],
  },
  {
    id: 'kyrie',
    title: 'Lord, have mercy upon us',
    opens: ['lord have mercy upon us'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'The old Latin services kept this prayer in Greek, “Kyrie eleison,” and usually said each line three times.',
        quotes: [
          {
            text: 'In the old Latin Offices the Greek words Kyrie eleison were retained here, as at Mass, and each clause was usually thrice repeated.',
            work: 'procter',
            leaf: 421,
          },
        ],
      },
    ],
    phrases: [
      {
        references: [{ verses: 'Ps 6:2; 123:3; Luke 17:13', credits: [SPCK] }],
      },
    ],
    further: [
      { work: 'wheatly', leaf: 172 },
      { work: 'procter', leaf: 421 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/09/30/the-kyrie-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'lords-prayer',
    title: 'The Lord’s Prayer',
    opens: ['our father who art in heaven', 'our father in heaven'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'The first mention of this prayer at the beginning of the daily services comes from Saint Benedict of Aniane, in 810.',
        quotes: [
          {
            text: 'The first allusion to its use at the beginning of the Hours comes from S. Benedict of Aniane (810)',
            work: 'procter',
            leaf: 400,
          },
        ],
      },
    ],
    units: ['US1928.lords-prayer-11', 'US1928.lords-prayer-12'],
    phrases: [
      {
        references: [
          {
            verses: 'Matt 6:9-13',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 57-58' },
              {
                work: 'lexorandi',
                place: 'AI-generated, matched by wording',
                unit: 'US1928.lords-prayer-11',
              },
            ],
          },
          {
            verses: 'Luke 11:2-4',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 57-58' },
            ],
          },
        ],
      },
    ],
    further: [
      { work: 'wheatly', leaf: 144 },
      { work: 'procter', leaf: 400 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/10/01/the-lords-prayer-especially-in-the-daily-office/',
      },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-lords-prayer-a-rookie-anglican-guide/',
      },
    ],
  },
  {
    id: 'suffrages',
    title: 'The versicles',
    opens: ['o lord show your mercy upon us', 'o lord show thy mercy upon us'],
    books: [
      { name: '1662', work: 'bcp1662' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'These short prayers and answers come from the Psalms. They seem to have been taken from a similar set in a form of prayer called “Bidding the Bedes.”',
        quotes: [
          {
            text: 'The Versicles seem to have been taken not directly from the suffrages of the Breviary … but rather from the following similar selection which was used in the form of ‘Bidding the Bedes’',
            work: 'procter',
            leaf: 421,
          },
          {
            text: 'The ultimate source is Pss. 85:7; 20:9; 132:9; 28:11; 122:7 (as modified in the Primer of Henry VIII); and 51:11a and 12b.',
            work: 'hatchett',
          },
        ],
      },
    ],
    original: { work: 'procter', leaf: 421, label: 'Latin text' },
    phrases: [
      {
        after: ['us your salvation', 'us thy salvation'],
        references: [
          {
            verses: 'Ps 85:7',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 30-31' },
              { work: 'hatchett', place: 'p. 124' },
            ],
          },
          {
            verses: 'cf. Ps 50:23; Jer 42:12; Ps 35:3; 119:41',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['those who govern us'],
        references: [
          {
            verses: 'cf. 1 Sam 10:24; 2 Kings 11:12; 1 Kings 1:34',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['justice and truth'],
        references: [
          {
            verses: 'Ps 20:9',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 30-31' },
              { work: 'hatchett', place: 'p. 124' },
            ],
          },
          {
            verses: 'cf. 1 Kings 8:30; 2 Chron 6:42; Ps 4:1; 69:13',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['sing with joy', 'chosen people joyful'],
        references: [
          {
            verses: 'Ps 132:9',
            credits: [SPCK, { work: 'hatchett', place: 'p. 124' }],
          },
          {
            verses:
              'Ps 132:16; cf. 2 Chron 6:41; Is 61:10; Ps 5:11; 72:1; Is 56:7',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['bless your inheritance', 'bless thine inheritance'],
        references: [
          { verses: 'Jer 31:7', credits: [SPCK] },
          {
            verses: 'Ps 28:9',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 30-31' },
              { work: 'hatchett', place: 'p. 124' },
            ],
          },
          {
            verses: 'cf. Deut 26:15; Ps 74:2; 2 Sam 22:28; Ps 68:9; Is 19:25',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['our time o lord'],
        references: [
          {
            verses:
              'cf. 1 Chron 22:9; Ps 22:11; 29:11; 108:12; Is 26:12; John 14:27',
            credits: [SPCK],
          },
          {
            verses: 'cf. Ps 122:7',
            credits: [{ work: 'hatchett', place: 'p. 124' }],
          },
        ],
      },
      {
        after: ['mighty power'],
        references: [
          {
            verses:
              'cf. Ex 14:14; Josh 10:14; 2 Chron 32:8; Ps 20:7-8; 33:16-20; 60:11; 62:2; Josh 23:3, 10',
            credits: [SPCK],
          },
          {
            verses: 'cf. Ps 4:8',
            credits: [
              { work: 'shepherd', place: 'on Prayer Book pp. 30-31' },
              { work: 'hatchett', place: 'p. 124' },
            ],
          },
        ],
      },
      {
        after: ['o lord be forgotten'],
        references: [
          {
            verses: 'Ps 9:18',
            credits: [{ work: 'hatchett', place: 'p. 124' }],
          },
        ],
      },
      {
        after: ['holy spirit from us'],
        references: [
          {
            verses: 'Ps 51:10-11',
            credits: [SPCK, { work: 'hatchett', place: 'p. 124' }],
          },
          {
            verses:
              'cf. Gen 6:3; Ezek 36:27, 29; Matt 5:8; Zech 13:1; Rom 12:2; Eph 4:23',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.ep-suffrages', 'US1979.rite-two.mp-suffrages'],
    further: [
      { work: 'wheatly', leaf: 175 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/10/05/the-suffrages-in-brief/',
      },
    ],
  },
  {
    id: 'suffrages-evening',
    title: 'The evening suffrages',
    opens: ['that this evening may be holy good and peaceful'],
    books: [{ name: '1979', work: 'bcp1979evening' }],
    origin: [
      {
        ai: 'These petitions are based on the litany that closes the evening service of the Eastern churches.',
        quotes: [
          {
            text: 'based on the concluding litany of the evening office in Eastern churches',
            work: 'hatchett',
            leaf: 154,
          },
        ],
      },
    ],
    further: [{ work: 'shann', label: 'the Eastern litany in English' }],
  },
  {
    id: 'collect-of-the-day',
    title: 'The collects',
    section: 'Collect(s) of the Day',
    origin: [
      {
        ai: 'In early days each psalm of the daily services was followed by private prayer, and a collect summed up those prayers. That custom disappeared, and later the collect was borrowed from the Mass to close the services.',
        quotes: [
          {
            text: 'The Collects are not an ancient feature of the Hour Services: in early days each psalm was followed by private prayer, prostration, and a Collect summing up the private petitions: at a later date these disappeared and the element of prayer was represented only by the suffrages appended to the services other than Nocturns: then the Lord’s prayer was added to these and then the Collect was borrowed from the Mass to form their close.',
            work: 'procter',
            leaf: 423,
          },
        ],
      },
    ],
    further: [
      { work: 'wheatly', leaf: 176 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/10/13/why-the-collect-of-the-day-in-the-daily-office/',
      },
    ],
  },
  {
    id: 'collect-sunday',
    title: 'A Collect for Sundays',
    opens: ['o god our king by the resurrection of'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        ai: 'The American Prayer Book of 1979 gives this prayer for Sundays.',
        quotes: [
          {
            text: 'On Sunday O God our King, by the resurrection of your Son Jesus Christ on the first day of the week, you conquered sin, put death to flight, and gave us the hope of everlasting life',
            work: 'bcp1979prayers',
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/10/19/a-collect-for-strength-to-await-christs-return/',
      },
    ],
  },
  {
    id: 'collect-renewal',
    title: 'A Collect for the Renewal of Life',
    opens: ['o god the king eternal'],
    books: [
      { name: '1928', work: 'bcp1928family' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'William Reed Huntington first published this prayer in 1882. He made it from phrases of the daily morning prayers in William Bright’s “Ancient Collects” (1862). It was inspired by the Benedictus.',
        quotes: [
          {
            text: 'The Rev. Dr. William Reed Huntington called this collect, which first appeared in his Materia Ritualis [1882], a “cento of phrases” from the daily morning prayers of William Bright’s Ancient Collects [1862] (pp. 5–8). The collect clearly was inspired by the canticle Benedictus Dominus Deus of the daily office.',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['day from the night'],
        references: [
          {
            verses: 'Gen 1:14',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, matched by wording',
                unit: 'US1979.rite-two.fam-morning-king-eternal',
              },
            ],
          },
        ],
      },
      {
        after: ['death into the morning'],
        references: [
          {
            verses: 'Amos 5:8',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, matched by wording',
                unit: 'US1928.fam-morning-king-eternal',
              },
            ],
          },
        ],
      },
      {
        after: ['the way of peace'],
        references: [
          {
            verses: 'Luke 1:79',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, matched by wording',
                unit: 'US1928.fam-morning-king-eternal',
              },
            ],
          },
        ],
      },
      {
        after: ['when night comes', 'when night cometh'],
        references: [
          {
            verses: 'John 9:4',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1928.fam-morning-king-eternal',
              },
            ],
          },
        ],
      },
    ],
    units: [
      'US1928.fam-morning-king-eternal',
      'US1979.rite-two.fam-morning-king-eternal',
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/10/27/two-morning-collects-for-the-renewal-of-life-for-guidance/',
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
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This prayer is translated from one used at Lauds in the ancient services. It appears in the Sacramentaries of Gelasius and Gregory the Great, two old Roman books of the priest’s prayers. The words “whose service is perfect freedom” come from Saint Augustine of Hippo, and might be translated more literally “whom to serve is to reign.”',
        quotes: [
          {
            text: 'This beautiful prayer is translated from one which was used at Lauds in the ancient services, and was also the Post-Communion of a special Eucharistic Office on the subject of peace. It appears in the Sacramentaries of Gelasius and Gregory the Great',
            work: 'blunt',
            leaf: 228,
          },
          {
            text: 'The close of the preamble, a phrase from a meditation of Saint Augustine of Hippo, might be translated more literally “Whom to know is to live, whom to serve is to reign.” … Scriptural allusions include Jn. 17:3; Jn. 8:31–36; and Ps. 27:1–4.',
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
    original: { work: 'blunt', leaf: 228, label: 'Latin text' },
    quotes: [
      {
        work: 'wheatly',
        leaf: 178,
        text: 'In that which we use in the beginning of the day, when we are going to engage ourselves in various affairs, and to converse with the world, we pray for outward peace, and desire to be preserved from the injuries, affronts, and wicked designs of men.',
      },
    ],
    phrases: [
      {
        after: ['author of peace'],
        references: [
          {
            verses:
              '1 Cor 14:33; cf. Ps 46:9; Ezek 34:25; Luke 2:14; Rom 15:33; Is 45:7; Jer 14:13; Hag 2:9; 2 Thess 3:16',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['lover of concord'],
        references: [
          {
            verses:
              'cf. Ps 133:1; Matt 5:9; John 13:34-35; Rom 15:5; Eph 4:3; 2 Cor 13:11',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['is eternal life', 'our eternal life'],
        references: [
          {
            verses: 'cf. John 17:3',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book p. 17' },
              { work: 'blunt1871', place: 'p. 23', leaf: 170 },
              { work: 'hatchett', place: 'p. 126' },
            ],
          },
          {
            verses: 'cf. 1 John 5:20',
            credits: [SPCK, { work: 'bailey1', place: 'p. 26', leaf: 63 }],
          },
          {
            verses: 'cf. John 8:19, 54-55; 2 Cor 4:6; 2 Thess 1:8',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['perfect freedom'],
        references: [
          {
            verses: 'cf. John 8:32, 36',
            credits: [SPCK, { work: 'hatchett', place: 'p. 126' }],
          },
          {
            verses:
              'cf. Matt 11:29-30; Rom 6:20, 22; Gal 5:1; Ps 119:45; Is 61:1; 1 Cor 7:22; James 1:25',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['of our enemies'],
        references: [
          {
            verses: 'cf. Ps 7:1; 59:1; Neh 1:10-11; Ps 9:12; 10:12; 79:2-6',
            credits: [SPCK],
          },
          {
            verses: 'cf. Ps 143:12',
            credits: [SPCK, { work: 'bailey1', place: 'p. 27', leaf: 64 }],
          },
        ],
      },
      {
        after: ['any adversaries'],
        references: [
          {
            verses: 'cf. Ps 27:1, 3',
            credits: [SPCK, { work: 'hatchett', place: 'p. 126' }],
          },
          { verses: 'cf. Ps 28:7; 59:16; Eph 6:11-18', credits: [SPCK] },
          {
            verses: 'cf. Phil 1:28',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book p. 17' },
            ],
          },
        ],
      },
      {
        after: ['jesus christ our lord'],
        references: [
          {
            verses:
              'cf. Ps 118:6; John 15:5; Rom 8:31, 35, 37; 2 Cor 12:9; Phil 4:13; Heb 2:18; 1 Cor 1:18; Col 1:29; 2:15; 2 Tim 1:9, 12; 4:18',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.mp-collect-for-peace'],
    further: [
      { work: 'missal1861', leaf: 727, label: 'the Latin in English' },
      { work: 'blunt', leaf: 228 },
      { work: 'goulburn2', leaf: 467 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/10/15/the-collect-for-peace-at-morning-prayer/',
      },
    ],
  },
  {
    id: 'collect-grace',
    title: 'The third collect, for grace',
    opens: ['o lord our heavenly father almighty and everlasting god'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This prayer developed from a prayer for Matins. That prayer is in the Gelasian and Gregorian Sacramentaries, two old Roman books of the priest’s prayers, and in the Bobbio missal, an old service book of Gaul (now France).',
        quotes: [
          {
            text: 'The Gelasian (no. 1576) and the Gregorian (no. 1491) sacramentaries, and the Gallican Bobbio missal (no. 569) contain among a series of prayers for use at Matins the prayer from which this collect developed',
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
    original: { work: 'blunt', leaf: 228, label: 'Latin text' },
    quotes: [
      {
        work: 'wheatly',
        leaf: 178,
        text: 'That in the morning service, for grace, is very proper to be used in the beginning of the day, when we are probably going to be exposed to various dangers and temptations.',
      },
    ],
    phrases: [
      {
        after: ['our heavenly father'],
        references: [
          { verses: 'cf. Is 64:8; Matt 6:6, 9; 2 Chron 20:6', credits: [SPCK] },
          {
            verses: 'cf. Matt 23:9',
            credits: [SPCK, { work: 'bailey1', place: 'p. 27', leaf: 64 }],
          },
        ],
      },
      {
        after: ['everlasting god'],
        references: [
          {
            verses: 'cf. Ps 90:2; 102:27; Hab 1:12; Matt 19:26; Rev 11:17',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['beginning of this day'],
        references: [
          {
            verses:
              'cf. Neh 9:6; Ps 3:5; 30:3; 66:9; Lam 3:22-23; Acts 17:28; 1 Sam 7:12; 2 Sam 7:18; Ps 71:6',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['mighty power'],
        references: [
          {
            verses:
              'cf. Ps 59:9; 94:22; Prov 18:10; Ps 25:20; 89:13; 127:1; Zech 12:8; 1 Pet 1:5',
            credits: [SPCK],
          },
          {
            verses: 'cf. Ps 106:8',
            credits: [SPCK, { work: 'bailey1', place: 'p. 28', leaf: 65 }],
          },
        ],
      },
      {
        after: ['not fall into sin', 'fall into no sin'],
        references: [
          {
            verses:
              'cf. Ps 17:5; 119:10, 133; 1 Sam 2:9; Ps 19:13; Rom 6:12-14',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['any danger', 'any kind of danger'],
        references: [
          {
            verses:
              'cf. Ps 71:12; 121:3, 8; Matt 6:13; 1 Chron 4:10; Prov 30:8-9; John 17:15; 2 Cor 12:7-8',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['guided by your spirit', 'ordered by thy governance'],
        references: [
          {
            verses: 'cf. Ps 139:24; Prov 3:5-6; 8:20; Ps 119:5, 36, 168',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['righteous in your sight', 'righteous in thy sight'],
        references: [
          {
            verses:
              'cf. Ps 37:23; 119:112, 117; Heb 13:20-21; Job 1:1; Ps 119:35; Luke 1:6; Acts 23:1',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['jesus christ our lord'],
        references: [
          {
            verses:
              'cf. John 16:23-24; Eph 2:18; Col 3:17; Jude 24-25; John 14:6; 2 Cor 12:9; Phil 4:13',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.mp-collect-for-grace'],
    further: [
      { work: 'blunt', leaf: 228 },
      { work: 'goulburn2', leaf: 474 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/10/16/the-collect-for-grace-morning-prayer/',
      },
    ],
  },
  {
    id: 'collect-guidance',
    title: 'A Collect for Guidance',
    opens: [
      'heavenly father in you we live',
      'heavenly father in whom we live',
    ],
    books: [{ name: '1979', work: 'bcp1979' }],
    origin: [
      {
        quote:
          'In the Canadian Prayer Book of 1922 this is the first of the additional prayers for use at family prayer, under the title “For Remembrance of God’s Presence.” It came into that edition from the collection A Chain of Prayer Across the Ages [1913], where it is designated “From an Ancient Collect.”',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['and have our being'],
        references: [
          {
            verses: 'Acts 17:28',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1979.rite-one.do-collect-for-guidance',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1979.rite-one.do-collect-for-guidance'],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/10/27/two-morning-collects-for-the-renewal-of-life-for-guidance/',
      },
    ],
  },
  {
    id: 'collect-endurance',
    title: 'A Collect for Fridays',
    opens: ['almighty god whose most dear son went not up to joy'],
    books: [{ name: '1979', work: 'bcp1979' }],
    origin: [
      {
        ai: 'William Reed Huntington published this prayer in 1882. The American Prayer Book took it up in 1928 for Monday in Holy Week. Its opening comes from the exhortation in the older service for visiting the sick, and before that from Hermann’s “Consultation” of 1543.',
        quotes: [
          {
            text: 'The Rev. Dr. William Reed Huntington included this prayer in his work Materia Ritualis (1882) … The 1928 revision adopted it for use as the collect for Monday in Holy Week, which previously had no proper collect. … The preamble is from the exhortation contained in the office for the visitation of the sick in Prayer Books before the 1928 revision. The source of this portion was Hermann’s Consultation [1543].',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['before he was crucified'],
        references: [
          {
            verses: 'cf. Luke 24:26',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1928.collect-monday-before-easter',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1928.collect-monday-before-easter'],
    further: [
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-history-of-the-holy-week-collects/#h-collect-for-holy-monday',
      },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/10/30/prayers-at-the-end-of-the-week/',
      },
    ],
  },
  {
    id: 'collect-sabbath',
    title: 'A Collect for Saturdays',
    opens: ['almighty god who after the creation of the world'],
    books: [{ name: '1979', work: 'bcp1979' }],
    origin: [
      {
        quote:
          'The author of this new collect was Edward Benson, archbishop of Canterbury (1882–1896). The word “rest” replaces “Sabbath” of the original.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['rest for all your creatures', 'rest for all thy creatures'],
        references: [{ verses: 'Gen 2:2-3', credits: [{ work: 'hatchett' }] }],
      },
      {
        after: ['all earthly anxieties'],
        references: [
          {
            verses: 'cf. Matt 6:24-34; Luke 12:22-32',
            credits: [{ work: 'hatchett' }],
          },
        ],
      },
      {
        after: ['your people in heaven', 'thy people in heaven'],
        references: [{ verses: 'Heb 4', credits: [{ work: 'hatchett' }] }],
      },
    ],
    units: ['US1979.rite-two.do-collect-for-saturdays'],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/10/30/prayers-at-the-end-of-the-week/',
      },
    ],
  },
  {
    id: 'evening-sundays',
    title: 'A Collect for Sundays',
    opens: ['lord god whose son our savior jesus christ'],
    books: [{ name: '1979', work: 'bcp1979evening' }],
    origin: [
      {
        quote:
          'This collect … is based on Revelation 21. … This is a revised version of one of the original prayers of William Bright printed in the appendix to his Ancient Collects [1862], page 234.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['the new jerusalem'],
        references: [{ verses: 'Rev 21', credits: [{ work: 'hatchett' }] }],
      },
    ],
    further: [
      { work: 'bright', leaf: 256 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/02/07/an-evening-prayer-on-sunday/',
      },
    ],
  },
  {
    id: 'evening-peace',
    title: 'The second collect at Evening Prayer',
    opens: [
      'o god the source of all holy desires',
      'o god from whom all holy desires',
    ],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This was the opening prayer of the Mass for peace in the Gelasian and Gregorian Sacramentaries, two old Roman books of the priest’s prayers.',
        quotes: [
          {
            text: 'The Second Collect, for Peace, is from the old Roman storehouse, and occurs in the Gelasian Sacramentary.',
            work: 'procter',
            leaf: 430,
          },
          {
            text: 'In the Gelasian (no. 1472) and Gregorian (no. 1343) sacramentaries and the Sarum missal, this is the initial collect of the Mass for peace.',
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
    original: { work: 'blunt', leaf: 241, label: 'Latin text' },
    quotes: [
      {
        work: 'wheatly',
        leaf: 178,
        text: 'in that for the evening we ask for inward tranquillity, requesting for that peace which the world cannot give, as springing only from the testimony of a good conscience',
      },
    ],
    phrases: [
      {
        after: ['holy desires'],
        references: [
          {
            verses: 'cf. Prov 16:1; Phil 2:13; James 1:17; Ps 38:9; Jer 32:40',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['good counsels'],
        references: [
          {
            verses: 'cf. Prov 8:14; 19:21; Jer 10:23; Job 33:23-24',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['just works do proceed', 'just works'],
        references: [
          {
            verses:
              'cf. 1 Chron 29:14, 16; Ezra 1:5; 7:27; 2 Cor 8:16; Ps 23:3; Prov 8:20; 2 Cor 3:5',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['world cannot give'],
        references: [
          {
            verses: 'cf. Is 26:12; Rom 5:1; 2 Cor 1:12; 13:11; 2 Thess 3:16',
            credits: [SPCK],
          },
          {
            verses: 'cf. John 14:27',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book p. 31' },
              { work: 'hatchett', place: 'p. 142' },
            ],
          },
        ],
      },
      {
        after: ['obey your commandments', 'obey thy commandments'],
        references: [
          {
            verses: 'cf. Deut 5:29',
            credits: [SPCK, { work: 'bailey1', place: 'p. 38', leaf: 75 }],
          },
          {
            verses:
              'cf. Ps 119:5, 32; Ezek 11:19-20; Rev 22:14; Deut 32:46; John 14:15',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['fear of our enemies'],
        references: [
          {
            verses: 'cf. Ps 89:18; Is 54:13-14; Luke 1:70-75; Ps 17:8; 90:1',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['jesus christ our savior'],
        references: [
          {
            verses:
              'cf. 1 Kings 5:4; Is 32:17-18; Ezek 34:25; Rom 5:1; Phil 4:7; 2 Thess 3:16; 1 Kings 4:25; Mic 4:3-4; Acts 10:36; Rom 1:7; Col 1:20; 1 Pet 5:14',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.ep-collect-for-peace'],
    further: [
      { work: 'husenbeth', leaf: 410, label: 'the Latin in English' },
      { work: 'blunt', leaf: 241 },
      { work: 'goulburn2', leaf: 482 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/02/08/an-evening-prayer-for-monday/',
      },
    ],
  },
  {
    id: 'evening-perils',
    title: 'The third collect, for aid against all perils',
    opens: ['lighten our darkness'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This prayer is in the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century. The Sarum Breviary has it every night at Compline.',
        quotes: [
          {
            text: 'The Third Collect, for Aid against all Perils, which is also in the Gelasian Sacramentary, is the invariable Collect of Compline in the Sarum Breviary.',
            work: 'procter',
            leaf: 430,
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
    original: { work: 'blunt', leaf: 241, label: 'Latin text' },
    quotes: [
      {
        work: 'wheatly',
        leaf: 178,
        text: 'being then in danger of the terrors of darkness, we by this form commend ourselves into the hands of that God, who neither slumbers nor sleeps, and with whom darkness and light are both alike',
      },
    ],
    phrases: [
      {
        after: ['we beseech you o lord', 'we beseech thee o lord'],
        references: [
          {
            verses:
              '2 Sam 22:29; cf. Job 29:3; Ps 13:3; 97:11; 112:4; Is 60; Mal 4:2; Luke 2:30, 32; John 1; 8:12-46; Ps 18:28; 84:11',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['dangers of this night'],
        references: [
          {
            verses:
              'cf. 1 Sam 2:9; Ps 3:5; 4:8; 78:15; 91:5-6; 121:4-5; Prov 3:24; Ps 94:18; 139:12; Heb 13:6',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['our savior jesus christ'],
        references: [
          {
            verses:
              'cf. John 10:17; 15:9, 13; 16:23, 27; Eph 3:19; 1 John 3:16; 4:14; 2 Cor 1:20; Heb 10:5, 9; 1 Pet 1:24',
            credits: [SPCK],
          },
        ],
      },
    ],
    further: [
      { work: 'blunt', leaf: 241 },
      { work: 'goulburn2', leaf: 488 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/02/09/an-evening-prayer-for-tuesday/',
      },
    ],
  },
  {
    id: 'evening-fridays',
    title: 'A Collect for Fridays',
    opens: [
      'lord jesus christ by your death you took',
      'lord jesus christ by thy death thou',
      'o lord jesus christ who by thy death didst take away the sting of death grant unto us',
    ],
    books: [
      { name: '1928', work: 'bcp1928burial' },
      { name: '1979', work: 'bcp1979evening' },
    ],
    origin: [
      {
        quote:
          'The 1892 Book adapted this prayer from The Priest’s Prayer Book [seventh edition, 1890] as one of the three additional prayers printed at the end of the burial rite.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['the sting of death'],
        references: [
          { verses: '1 Cor 15:54-57', credits: [{ work: 'hatchett' }] },
        ],
      },
      {
        after: ['led the way'],
        references: [
          { verses: 'cf. John 14:6', credits: [{ work: 'hatchett' }] },
        ],
      },
      {
        after: ['peacefully in you', 'peacefully in thee'],
        references: [
          {
            verses: 'cf. 1 Cor 15:17-19; 1 Thess 4:14-15',
            credits: [{ work: 'hatchett' }],
          },
        ],
      },
      {
        after: ['in your likeness', 'in thy likeness', 'after thy likeness'],
        references: [
          { verses: 'cf. Rom 6:5', credits: [{ work: 'hatchett' }] },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/02/12/an-evening-prayer-for-friday/',
      },
    ],
  },
  {
    id: 'evening-saturdays',
    title: 'A Collect for Saturdays',
    opens: ['o god the source of eternal light'],
    books: [{ name: '1979', work: 'bcp1979evening' }],
    origin: [
      {
        ai: 'This prayer was adapted from the Sarum breviary in “A Chain of Prayer Across the Ages” (1913). It is particularly fitting for the evening before Sunday, the day of light.',
        quotes: [
          {
            text: 'The present edition takes this prayer from A Chain of Prayer Across the Ages [1913] which adapted it from the Sarum breviary. This collect is particularly appropriate for the eve of Sunday, the day of light and the foretaste of the eschaton.',
            work: 'hatchett',
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/02/13/an-evening-prayer-for-saturday/',
      },
    ],
  },
  {
    id: 'evening-protection',
    title: 'A Collect for Protection',
    opens: ['o god the life of all who live'],
    books: [
      { name: '1928', work: 'bcp1928family' },
      { name: '1979', work: 'bcp1979evening' },
    ],
    origin: [
      {
        ai: 'William Reed Huntington published this prayer in 1882. He made it from phrases of William Bright’s translations in “Ancient Collects” (1862). The opening is from the Mozarabic breviary, and the end of the petition from the Gelasian Sacramentary.',
        quotes: [
          {
            text: 'The Rev. Dr. William Reed Huntington included this prayer in his work Materia Ritualis [1882]. It first appeared in the 1928 Book, although it was proposed for the 1892 revision. It is a cento of phrases from William Bright’s translations, Ancient Collects [1862] (pp. 10–11). The preamble is taken from the Mozarabic breviary and the conclusion of the petition is from the Gelasian sacramentary (no. 1594).',
            work: 'hatchett',
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/02/10/an-evening-prayer-for-wednesday/',
      },
    ],
  },
  {
    id: 'evening-presence',
    title: 'A Collect for the Presence of Christ',
    opens: ['lord jesus stay with us'],
    books: [{ name: '1979', work: 'bcp1979evening' }],
    origin: [
      {
        ai: 'This prayer is from the Roman breviary of Pope Paul VI, where it is said at Vespers on a Monday. It is based on the story of how Jesus appeared to the disciples at Emmaus.',
        quotes: [
          {
            text: 'This collect, based upon the story of the appearance to the disciples at Emmaus (Lk. 24:13–35), is from the Roman breviary of Paul VI, where it is appointed for use at Vespers on Monday of Week 4.',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['the day is past'],
        references: [{ verses: 'Luke 24:29', credits: [{ work: 'hatchett' }] }],
      },
      {
        after: ['kindle our hearts'],
        references: [
          { verses: 'cf. Luke 24:32', credits: [{ work: 'hatchett' }] },
        ],
      },
      {
        after: ['the breaking of bread'],
        references: [
          { verses: 'Luke 24:30-35', credits: [{ work: 'hatchett' }] },
        ],
      },
    ],
    units: ['US1979.do-collect-for-the-presence-of-christ'],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/02/11/an-evening-prayer-for-thursday/',
      },
    ],
  },
  {
    id: 'clergy-and-people',
    title: 'A Prayer for the Clergy and people',
    opens: [
      'almighty and everlasting god who alone works great marvels',
      'almighty and everlasting god who alone workest great marvels',
    ],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This prayer comes from the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century.',
        quotes: [
          {
            text: 'it is found as early as the old Roman Sacramentary called Gelasian.',
            work: 'procter',
            leaf: 427,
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
    original: { work: 'procter', leaf: 427, label: 'Latin text' },
    phrases: [
      {
        after: ['great marvels'],
        references: [
          { verses: 'Ps 136:3-4', credits: [SPCK] },
          {
            verses:
              'cf. Gen 17:1; Ex 15:11; Ps 72:18; 90:2; Acts 2:1-7, 11; Eph 1:18-19; Job 5:9; Ps 83:18; 135:6; Dan 4:2-3; 6:27; Rev 15:3',
            credits: [SPCK],
          },
          {
            verses: 'cf. James 1:17',
            credits: [
              { work: 'shepherd', place: 'on Prayer Book p. 18' },
              { work: 'hatchett', place: 'p. 558' },
            ],
          },
        ],
      },
      {
        after: ['committed to their charge'],
        references: [
          {
            verses:
              'cf. John 17:20; Acts 20:28; 2 Cor 1:11; 4:7; 8:23; Eph 4:11-13; Phil 1:1; Col 4:3; 2 Thess 1:11; 3:1; Acts 2:17',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['spirit of your grace', 'spirit of thy grace'],
        references: [
          {
            verses:
              'cf. Ps 67; 92:12-14; 104:30; 132:16; Is 44:3; Joel 2:28; Mal 4:2; Eph 2:1-2; Tit 2:11; 3:5; Neh 9:20; Luke 11:13',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['dew of your blessing', 'dew of thy blessing'],
        references: [
          {
            verses: 'cf. Deut 33:28; Ps 133:3; Hos 14:5',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book p. 18' },
            ],
          },
          {
            verses:
              'cf. Is 32:15; 44:3; Ezek 34:26; Eph 1:3; Luke 24:49; 1 Pet 1:12; 1 John 2:20, 27',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['jesus christ our lord'],
        references: [
          {
            verses:
              'cf. Ps 38:15; John 8:29; Rom 8:34; Eph 4:8; 2 Thess 1:11-12; 1 Tim 2:5; 1 John 2:1',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.mp-prayer-for-clergy-and-people'],
    further: [
      { work: 'husenbeth', leaf: 847, label: 'the Latin in English' },
      { work: 'wheatly', leaf: 181 },
      { work: 'procter', leaf: 427 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/06/26/the-prayers-for-mission-at-morning-prayer/',
      },
    ],
  },
  {
    id: 'mission-peoples',
    title: 'Prayers for mission',
    opens: [
      'o god you have made of one blood',
      'o god who hast made of one blood',
    ],
    books: [
      { name: '1928', work: 'bcp1928prayers' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'George Edward Lynch Cotton, missionary bishop of Calcutta in India, wrote this prayer. It contains a number of quotations from Scripture.',
        quotes: [
          {
            text: 'The second of the prayers for mission was written by George Edward Lynch Cotton, missionary bishop of Calcutta, India (1850–1866). … It embodies a number of scriptural quotations: Acts 17:26; Eph. 2:17; Is. 57:19; Jl. 2:28; and Acts 2:17.',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['peoples of the earth', 'nations of men'],
        references: [
          {
            verses: 'Acts 17:26',
            credits: [
              { work: 'hatchett' },
              { work: 'shepherd', place: 'on Prayer Book p. 38' },
            ],
          },
        ],
      },
      {
        after: ['those who are near', 'them that are nigh'],
        references: [
          {
            verses: 'Eph 2:17; Is 57:19',
            credits: [
              { work: 'hatchett' },
              { work: 'shepherd', place: 'on Prayer Book p. 38' },
            ],
          },
        ],
      },
      {
        after: ['thee and find thee', 'you and find you'],
        references: [
          {
            verses: 'Acts 17:27',
            credits: [{ work: 'shepherd', place: 'on Prayer Book p. 38' }],
          },
        ],
      },
      {
        after: ['spirit upon all flesh'],
        references: [
          {
            verses: 'Joel 2:28; Acts 2:17',
            credits: [
              { work: 'hatchett' },
              { work: 'shepherd', place: 'on Prayer Book p. 38' },
            ],
          },
        ],
      },
    ],
    units: ['US1928.pt-missions'],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/06/26/the-prayers-for-mission-at-morning-prayer/',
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
    books: [{ name: '1979', work: 'bcp1979' }],
    origin: [
      {
        quote:
          'Charles Henry Brent, bishop of the Philippines (1901–1918) and of Western New York (1918–1929), wrote the third of the prayers for mission. It was published in his work With God in Prayer [1907].',
        work: 'hatchett',
      },
    ],
    further: [
      { work: 'brent', leaf: 46 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/06/26/the-prayers-for-mission-at-morning-prayer/',
      },
    ],
  },
  {
    id: 'mission-heavens',
    title: 'A prayer for mission',
    opens: ['o god and father of all whom the whole heavens adore'],
    books: [{ name: '1979', work: 'bcp1979evening' }],
    origin: [
      {
        ai: 'This prayer is from “Memorials Upon Several Occasions,” a book that Eric Milner-White edited and published without his name in 1933.',
        quotes: [
          {
            text: 'The first prayer is from Memorials Upon Several Occasions, a volume published anonymously in 1933. … The author was the editor of the volume, Eric Milner-White.',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['you all tongues confess', 'thee all tongues confess'],
        references: [
          {
            verses: 'Phil 2:11',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1979.rite-one.do-o-god-and-father-of-all',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1979.rite-one.do-o-god-and-father-of-all'],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/02/15/prayers-for-mission-in-the-evening/',
      },
    ],
  },
  {
    id: 'mission-watch',
    title: 'A prayer for mission',
    opens: ['keep watch dear lord'],
    books: [{ name: '1979', work: 'bcp1979evening' }],
    origin: [
      {
        ai: 'This prayer goes back to Saint Augustine of Hippo. It is also the first of the intercessions at Compline.',
        quotes: [
          {
            text: 'Saint Augustine of Hippo is the source for the second prayer which is also the first of the intercessions of Compline',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['over those who sleep'],
        references: [
          {
            verses: 'Ps 91:11',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1979.rite-one.compl-prayer-keep-watch',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1979.rite-one.compl-prayer-keep-watch'],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/02/15/prayers-for-mission-in-the-evening/',
      },
    ],
  },
  {
    id: 'mission-signs',
    title: 'A prayer for mission',
    opens: [
      'o god you manifest in your servants',
      'o god who dost manifest in thy servants',
    ],
    books: [{ name: '1979', work: 'bcp1979evening' }],
    origin: [
      {
        ai: 'This is a revised version of a translation that William Bright published in 1862. The prayer is in the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century, where it is for people coming into a house.',
        quotes: [
          {
            text: 'The third prayer is a revised version of one of William Bright’s translations in Ancient Collects [1862] (p. 175). The source is the Gelasian sacramentary, in which it is the second of two prayers for those coming into a house (no. 1555).',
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
    further: [
      { work: 'bright', leaf: 197, label: 'the Latin in English' },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2021/02/15/prayers-for-mission-in-the-evening/',
      },
    ],
  },
  {
    id: 'general-thanksgiving',
    title: 'A General Thanksgiving',
    opens: ['almighty god father of all mercies'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'Bishop Reynolds composed this prayer. Its opening appears to be borrowed from a thanksgiving that Queen Elizabeth composed.',
        quotes: [
          {
            text: 'the Convocation accepted a form of General Thanksgiving, composed by Bishop Reynolds',
            work: 'procter',
            leaf: 455,
          },
          {
            text: 'The first portion of it appears to be borrowed from the following opening of a Thanksgiving composed by Queen Elizabeth after one of her progresses',
            work: 'blunt',
            leaf: 266,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['whom you have made', 'to all men'],
        references: [
          {
            verses: '2 Cor 1:3',
            credits: [SPCK, { work: 'bailey1', place: 'p. 103', leaf: 140 }],
          },
          {
            verses:
              'cf. Gen 32:10; 2 Sam 7:18; 1 Chron 29:10, 13; Ps 63:3; 75:1; 106:2; 139:18; 145:7-20; Is 63:7; Tit 3:5; Ps 57:10; 107:8; 138:2; Luke 17:17-18',
            credits: [SPCK],
          },
          {
            verses: 'cf. 1 Thess 5:18',
            credits: [SPCK, { work: 'bailey1', place: 'p. 103', leaf: 140 }],
          },
        ],
      },
      {
        after: ['our creation'],
        references: [
          { verses: 'cf. Ps 139:14', credits: [SPCK] },
          {
            verses: 'cf. Rev 4:10-11',
            credits: [SPCK, { work: 'bailey1', place: 'p. 104', leaf: 141 }],
          },
        ],
      },
      {
        after: ['preservation'],
        references: [
          { verses: 'cf. Neh 9:5-7; Ps 71:6; Luke 12:6-7', credits: [SPCK] },
        ],
      },
      {
        after: ['of this life'],
        references: [
          { verses: 'cf. Deut 8:10-14; Eph 5:20', credits: [SPCK] },
          {
            verses: 'cf. Ps 103:2-5',
            credits: [SPCK, { work: 'bailey1', place: 'p. 104', leaf: 141 }],
          },
        ],
      },
      {
        after: ['our lord jesus christ'],
        references: [
          { verses: 'cf. John 3:16-17; Col 1:12-14', credits: [SPCK] },
          {
            verses: 'cf. Rev 1:5-6',
            credits: [SPCK, { work: 'bailey1', place: 'p. 105', leaf: 142 }],
          },
        ],
      },
      {
        after: ['means of grace'],
        references: [
          {
            verses:
              'cf. Ps 122:1; Acts 2:41-42; Rom 10:17; Eph 1:3; 4:11, 13; 2 Tim 3:16-17; Heb 4:16; 2 Pet 1:2, 4; John 1:17',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['hope of glory'],
        references: [
          {
            verses: 'Col 1:27',
            credits: [SPCK, { work: 'hatchett', place: 'p. 130' }],
          },
          { verses: 'Col 1:3-5, 26', credits: [SPCK] },
          {
            verses: 'cf. Rom 5:1-2',
            credits: [SPCK, { work: 'bailey1', place: 'p. 106', leaf: 143 }],
          },
          { verses: 'cf. 1 Pet 1:3-4', credits: [SPCK] },
        ],
      },
      {
        after: ['truly thankful hearts', 'unfeignedly thankful'],
        references: [
          {
            verses:
              'cf. 1 Sam 12:24; Ezra 9:13-14; Ps 33:1; 40:5; 107:8; 147:1',
            credits: [SPCK],
          },
          {
            verses: 'cf. Ps 9:1',
            credits: [SPCK, { work: 'bailey1', place: 'p. 106', leaf: 143 }],
          },
        ],
      },
      {
        after: ['throughout all ages', 'world without end'],
        references: [
          {
            verses: 'Ps 51:15; Luke 1:75',
            credits: [
              { work: 'shepherd', place: 'on Prayer Book p. 19' },
              { work: 'hatchett', place: 'p. 130' },
            ],
          },
          {
            verses:
              'cf. Ps 50:23; 63:3, 5; 103:1-2; 111:1-2; Prov 15:8; Mic 4:5; Matt 5:16; 12:34-35; John 14:23; Rom 12:1; Eph 5:20; Jude 20-21; Is 29:13; 54:17; 58:13-14',
            credits: [SPCK],
          },
          {
            verses: 'cf. Rom 16:27; Eph 4:24',
            credits: [SPCK, { work: 'bailey1', place: 'p. 107', leaf: 144 }],
          },
        ],
      },
    ],
    units: ['US1928.mp-general-thanksgiving'],
    further: [
      { work: 'wheatly', leaf: 204 },
      { work: 'blunt', leaf: 266 },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/humble-thanks-a-reflection-on-the-general-thanksgiving/',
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
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This prayer is in the late medieval copies of the liturgies of Saint Basil and Saint John Chrysostom, but not in the earliest ones. It was first given its title in the Prayer Book of 1662, which followed the Scottish book of 1637.',
        quotes: [
          {
            text: 'The Prayer of St. Chrysostom is found in the Liturgies of S. Basil and S. Chrysostom',
            work: 'procter',
            leaf: 427,
          },
          {
            text: 'This prayer is in the entrance rite of the late medieval manuscripts of the liturgies of Saint John Chrysostom and Saint Basil, but is not in the earliest manuscripts. The title was first given in the Prayer Book of 1662, following the lead of the Scottish Book of 1637.',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['almighty god'],
        references: [
          {
            verses: 'cf. Ps 45:3; Is 9:6; Rom 9:5; Rev 1:8, 18',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['supplications to you', 'supplications unto thee'],
        references: [
          {
            verses: 'Acts 1:14',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book p. 20' },
            ],
          },
          {
            verses:
              'cf. Ps 10:17; Luke 11:1; Acts 4:24; Eph 6:18; 1 Tim 1:12, 14; Heb 12:28; Ps 62:8; 66:8; Is 8:19; 2 Tim 4:22',
            credits: [SPCK],
          },
          {
            verses: 'cf. Acts 2:1',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book p. 20' },
            ],
          },
        ],
      },
      {
        after: ['grant their requests'],
        references: [
          {
            verses: 'Matt 18:19-20',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book p. 20' },
              { work: 'hatchett', place: 'p. 131' },
            ],
          },
          {
            verses: 'cf. Ex 20:24; Is 56:7; John 14:14; 1 John 5:14-15',
            credits: [SPCK],
          },
          {
            verses: 'cf. Acts 12:12',
            credits: [SPCK, { work: 'bailey1', place: 'p. 36', leaf: 73 }],
          },
        ],
      },
      {
        after: ['best for us'],
        references: [
          {
            verses: 'Ps 145:18-19',
            credits: [SPCK, { work: 'bailey1', place: 'p. 36', leaf: 73 }],
          },
          {
            verses:
              'cf. Ps 20:1, 4-5; 21:2; Jonah 2:7; Luke 22:42; 1 Cor 10:23; Phil 1:22-23; Ps 17:1; 88:2; 1 Cor 6:12; 2 Cor 8:10',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['your truth', 'thy truth'],
        references: [
          {
            verses:
              '1 Tim 2:3-4; cf. Hab 2:14; Matt 6:33; John 17:3; 1 John 5:20; Tit 2:12; Heb 13:14; 1 John 2:3',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['life everlasting'],
        references: [
          {
            verses: 'Luke 18:30',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, matched by wording',
                unit: 'US1928.prayer-of-st-chrysostom',
              },
            ],
          },
          {
            verses:
              'cf. Matt 13:43; 2 Pet 3:18; 2 Cor 4:18; Heb 2:5; 11:10, 14',
            credits: [SPCK],
          },
          {
            verses: 'cf. Rom 6:22-23',
            credits: [SPCK, { work: 'bailey1', place: 'p. 37', leaf: 74 }],
          },
        ],
      },
    ],
    units: ['US1928.prayer-of-st-chrysostom'],
    further: [
      { work: 'wheatly', leaf: 182 },
      { work: 'procter', leaf: 427 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/11/17/a-de-revision-a-prayer-of-st-john-chrysostom/',
      },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/where-two-or-three-are-gathered-a-reflection-on-the-prayer-of-st-john-chrysostom/',
      },
    ],
  },
  {
    id: 'let-us-bless',
    title: 'Let us bless the Lord',
    opens: ['let us bless the lord', 'alleluia alleluia let us bless the lord'],
    books: [{ name: '1979', work: 'bcp1979evening' }],
    origin: [
      {
        ai: 'These words have been a customary way to end services for many centuries. They were probably the usual words for sending the people out in the Gallican rite.',
        quotes: [
          {
            text: 'The use of Benedicamus Domino, “Let us bless the Lord,” with the response “Thanks be to God,” has been a customary way to conclude services for many centuries. It was probably the common form for dismissal in the Gallican rite, corresponding to “Ite, missa est” in the Roman rite.',
            work: 'hatchett',
          },
        ],
      },
    ],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/11/18/ending-the-daily-office/',
      },
    ],
  },
  {
    id: 'the-grace',
    title: 'The Grace',
    opens: ['the grace of our lord jesus christ and the love of god'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        quote:
          'the ‘Grace’ was first added as a conclusion to service in ‘The Litany used in the Queen’s chapel’ of 1559: thence it found its way as the fifth of the five prayers into the Elizabethan Prayer Book.',
        work: 'procter',
        leaf: 428,
      },
    ],
    units: ['US1928.the-grace-8'],
    further: [
      { work: 'wheatly', leaf: 183 },
      { work: 'procter', leaf: 428 },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/11/18/ending-the-daily-office/',
      },
    ],
  },
  {
    id: 'god-of-hope',
    title: 'May the God of hope',
    opens: ['may the god of hope fill us'],
    books: [{ name: '1979', work: 'bcp1979evening' }],
    origin: [
      {
        ai: 'This is from Romans 15:13. The American Prayer Book of 1979 gives it as one of the ways to end the service.',
        quotes: [
          {
            text: 'The Officiant may then conclude with one of the following … May the God of hope fill us with all joy and peace in believing through the power of the Holy Spirit. Amen. Romans 15:13',
            work: 'bcp1979evening',
          },
        ],
      },
    ],
    units: ['US1979.rite-two.do-may-the-god-of-hope'],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/11/18/ending-the-daily-office/',
      },
    ],
  },
  {
    id: 'glory-to-god-whose-power',
    title: 'Glory to God whose power',
    opens: ['glory to god whose power working in us'],
    books: [{ name: '1979', work: 'bcp1979evening' }],
    origin: [
      {
        ai: 'This is from Ephesians 3:20–21. The American Prayer Book of 1979 gives it as one of the ways to end the service.',
        quotes: [
          {
            text: 'The Officiant may then conclude with one of the following … Glory to God whose power, working in us, can do infinitely more than we can ask or imagine … Ephesians 3:20, 21',
            work: 'bcp1979evening',
          },
        ],
      },
    ],
    units: ['US1979.rite-two.do-glory-to-god-whose-power'],
    further: [
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/11/18/ending-the-daily-office/',
      },
    ],
  },
  {
    id: 'midday-cross',
    title: 'A collect at midday',
    opens: [
      'blessed savior at this hour you hung',
      'blessed savior who at this hour didst hang',
    ],
    further: [
      {
        work: 'compass',
        url: 'https://anglicancompass.com/illumine-the-world-a-commentary-on-the-midday-collects/#h-collect-1-christ-on-the-cross',
      },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/17/the-midday-collects/',
      },
    ],
  },
  {
    id: 'midday-paul',
    title: 'A collect at midday',
    opens: ['almighty savior who at midday'],
    further: [
      {
        work: 'compass',
        url: 'https://anglicancompass.com/illumine-the-world-a-commentary-on-the-midday-collects/#h-collect-2-the-calling-of-st-peter',
      },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/17/the-midday-collects/',
      },
    ],
  },
  {
    id: 'midday-peter',
    title: 'A collect at midday',
    opens: [
      'father of all mercies you revealed your boundless',
      'father of all mercies thou hast revealed thy boundless',
    ],
    further: [
      {
        work: 'compass',
        url: 'https://anglicancompass.com/illumine-the-world-a-commentary-on-the-midday-collects/#h-collect-3-the-vision-of-st-paul',
      },
      {
        work: 'aelfric',
        url: 'https://saint-aelfric-customary.org/2020/12/17/the-midday-collects/',
      },
    ],
  },
  {
    id: 'gloria-patri',
    title: 'Glory be to the Father',
    opens: ['glory be to the father and to the son'],
    origin: [
      {
        quote:
          'the Gloria Patri is not any real addition to the Psalms, but is only used as a necessary expedient to turn the Jewish Psalms into Christian Hymns',
        work: 'wheatly',
        leaf: 154,
      },
    ],
    further: [
      { work: 'wheatly', leaf: 153 },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-gloria-patri-a-rookie-anglican-guide/',
      },
    ],
  },
];
