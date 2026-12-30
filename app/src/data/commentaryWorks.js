/** The books that the commentary notes quote. */
export const WORKS = {
  bcp1662: {
    name: 'The Book of Common Prayer, 1662',
    url: 'https://archive.org/details/thebookofcommonp00churiala',
  },
  references: {
    name: 'The Book of Common Prayer: with marginal references to texts in the Holy Scriptures, 1839',
    url: 'https://archive.org/details/thebookofcommonp00churiala',
  },
  wheatly: {
    name: 'Wheatly, A Rational Illustration of the Book of Common Prayer',
    url: 'https://archive.org/details/rationalillustra00whearich',
    author: 'Wheatly',
  },
  blunt: {
    name: 'Blunt, The Annotated Book of Common Prayer',
    url: 'https://archive.org/details/annotatedbookofc00blun',
    author: 'Blunt',
  },
  procter: {
    name: 'Procter and Frere, A New History of the Book of Common Prayer',
    url: 'https://archive.org/details/newhistoryofbook00proc_0',
    author: 'Procter and Frere',
  },
  bcp1928: {
    name: 'The Book of Common Prayer, 1928',
    url: 'http://justus.anglican.org/resources/bcp/1928/MP.htm',
  },
  bcp1928evening: {
    name: 'The Book of Common Prayer, 1928',
    url: 'http://justus.anglican.org/resources/bcp/1928/EP.htm',
  },
  bcp1979: {
    name: 'The Book of Common Prayer, 1979',
    url: 'http://justus.anglican.org/resources/bcp/mp2.pdf',
  },
  bcp1979evening: {
    name: 'The Book of Common Prayer, 1979',
    url: 'http://justus.anglican.org/resources/bcp/ep2.pdf',
  },
  bcp1979prayers: {
    name: 'The Book of Common Prayer, 1979',
    url: 'http://justus.anglican.org/resources/bcp/pray&tnx.pdf',
  },
  brightman1: {
    name: 'Brightman, The English Rite, vol. 1',
    url: 'https://archive.org/details/englishritebeing0001brig',
  },
  brightman2: {
    name: 'Brightman, The English Rite, vol. 2',
    url: 'https://archive.org/details/englishrite0002febr',
  },
};

/** The passages of commentary: their headings, and the pages they begin on. The
    text is in commentaryPassages.js, which loads when a reader opens one. */
export const PASSAGES = {
  sentences: {
    work: 'wheatly',
    title: 'Of the Sentences',
    leaf: 133,
  },
  exhortation: {
    work: 'wheatly',
    title: 'Of the Exhortation',
    leaf: 134,
  },
  confession: {
    work: 'wheatly',
    title: 'Of the Confession',
    leaf: 134,
  },
  absolution: {
    work: 'wheatly',
    title: 'Of the Absolution',
    leaf: 135,
  },
  amen: {
    work: 'wheatly',
    title: 'Of the Rubric after the Absolution',
    leaf: 143,
  },
  'lords-prayer': {
    work: 'wheatly',
    title: 'Of the Lord’s Prayer',
    leaf: 144,
  },
  responses: {
    work: 'wheatly',
    title: 'Of the Responses',
    leaf: 145,
  },
  venite: {
    work: 'wheatly',
    title: 'Of the Ninety-fifth Psalm',
    leaf: 147,
  },
  hymns: {
    work: 'wheatly',
    title: 'Of the Hymns in general',
    leaf: 163,
  },
  'te-deum': {
    work: 'wheatly',
    title: 'Of the Hymns after the first Lessons',
    leaf: 164,
  },
  benedictus: {
    work: 'wheatly',
    title: 'Of the Hymns after the second Lessons',
    leaf: 165,
  },
  creed: {
    work: 'wheatly',
    title: 'Of the Apostles’ Creed',
    leaf: 167,
  },
  'before-lords-prayer': {
    work: 'wheatly',
    title: 'Of the Versicles before the Lord’s Prayer',
    leaf: 172,
  },
  'lords-prayer-again': {
    work: 'wheatly',
    title: 'Of the Lord’s Prayer',
    leaf: 175,
  },
  'after-lords-prayer': {
    work: 'wheatly',
    title: 'Of the Versicles after the Lord’s Prayer',
    leaf: 175,
  },
  collects: {
    work: 'wheatly',
    title: 'Of the Collects and Prayers in general',
    leaf: 176,
  },
  'three-collects': {
    work: 'wheatly',
    title: 'Of the three Collects at Morning and Evening Prayer',
    leaf: 178,
  },
  'clergy-and-people': {
    work: 'wheatly',
    title: 'Of the Prayer for the Clergy and People',
    leaf: 181,
  },
  chrysostom: {
    work: 'wheatly',
    title: 'Of the Prayer of St. Chrysostom',
    leaf: 182,
  },
  grace: {
    work: 'wheatly',
    title: 'Of 2 Cor. xiii. 14.',
    leaf: 183,
  },
  thanksgivings: {
    work: 'wheatly',
    title: 'Of the Thanksgivings',
    leaf: 204,
  },
  'te-deum-procter': {
    work: 'procter',
    title: 'Te Deum laudamus',
    leaf: 407,
  },
  'creed-procter': {
    work: 'procter',
    title: 'The Creed',
    leaf: 413,
  },
  'clergy-procter': {
    work: 'procter',
    title: 'Prayer for the Clergy and People',
    leaf: 427,
  },
  'chrysostom-procter': {
    work: 'procter',
    title: 'A Prayer of S. Chrysostom',
    leaf: 427,
  },
  'thanksgiving-blunt': {
    work: 'blunt',
    title: 'The General Thanksgiving',
    leaf: 266,
  },
  litany: {
    work: 'wheatly',
    title: 'Of the Litany: The Introduction',
    leaf: 184,
  },
  invocation: {
    work: 'wheatly',
    title: 'Of the Invocation',
    leaf: 189,
  },
  deprecations: {
    work: 'wheatly',
    title: 'Of the Deprecations',
    leaf: 189,
  },
  intercessions: {
    work: 'wheatly',
    title: 'Of the Intercessions',
    leaf: 193,
  },
  supplications: {
    work: 'wheatly',
    title: 'Of the Supplications',
    leaf: 197,
  },
  'chrysostom-litany': {
    work: 'wheatly',
    title: 'Of the Prayer of St. Chrysostom, and 2 Cor. xiii. 14',
    leaf: 200,
  },
};
