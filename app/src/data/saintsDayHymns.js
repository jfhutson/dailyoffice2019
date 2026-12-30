/*
  The office hymns of saints' days and other holy days, from the "Saints' Day
  Table of Office Hymns" in The English Hymnal (Oxford, 1906), pp. 598-600.

  Each day has three hymns: the evening before (the book's first Evensong), the
  morning, and the day's own evening (second Evensong). Where the book offers a
  choice in the morning, this takes a hymn the evenings do not have.

  day is how the name of the feast in the app's calendar begins. The days are
  the holy days of the 2019 Prayer Book. The book of 1906 has no entry for a
  few of them; those take the hymns it gives for saints of their kind.

  A hymn is its number, or { number, verses } where the book appoints only some
  of its verses, with part for the book's own name for them.

  For the eight hours, Matins has the morning's hymn and Lauds the evening's, as
  the Sarum books give Lauds and second Evensong one hymn ("L & 2nd E" in The
  Hymner). matins and lauds are for the days where those books differ.
*/

// A hymn of The Hymner (data/hymnerHymns.js).
const hymner = (number) => ({ book: 'hymner', number });

// "Office Hymn for Apostles and Evangelists during Eastertide."
const EASTER_FIRST = { number: 123, part: 2, verses: [4, 5, 6, 7] };
const EASTER_SECOND = { number: 124, part: 2, verses: [4, 5, 6, 7, 8] };

const APOSTLE = {
  eve: 174,
  morning: 175,
  evening: 176,
  eastertide: {
    eve: EASTER_FIRST,
    matins: EASTER_FIRST,
    morning: EASTER_SECOND,
    evening: EASTER_SECOND,
  },
};
const MARTYR = { eve: 180, morning: 180, evening: 181 };
const CONFESSOR = { eve: 188, morning: 188, evening: 189 };
const VIRGIN_MARY = { eve: 213, morning: 214, evening: 213, lauds: hymner(73) };

export const SAINTS_DAY_HYMNS = [
  { day: 'Andrew the Apostle', ...APOSTLE },
  { day: 'Thomas the Apostle', ...APOSTLE },
  { day: 'Stephen, Deacon', eve: 31, morning: 180, evening: 31 },
  { day: 'John, Apostle', ...APOSTLE },
  {
    day: 'The Holy Innocents',
    eve: { number: 182, verses: [1, 4, 5] },
    morning: { number: 182, verses: [1, 4, 5] },
    evening: 183,
  },
  // Not in the book's table: a day of Saint Peter.
  { day: 'Confession of Peter', ...APOSTLE },
  { day: 'Conversion of Paul', ...APOSTLE },
  // The Purification.
  {
    day: 'The Presentation of Our Lord',
    eve: 208,
    morning: 214,
    evening: 22,
    lauds: hymner(73),
  },
  { day: 'Matthias the Apostle', ...APOSTLE },
  // Not in the book's table.
  { day: 'Joseph, Husband of the Virgin Mary', ...CONFESSOR },
  { day: 'The Annunciation', ...VIRGIN_MARY },
  { day: 'Mark the Evangelist', ...APOSTLE },
  { day: 'Philip and James', ...APOSTLE },
  {
    day: 'The Visitation',
    eve: 228,
    morning: 229,
    evening: 228,
    lauds: hymner(73),
  },
  { day: 'Barnabas the Apostle', ...APOSTLE },
  {
    day: 'The Nativity of John the Baptist',
    eve: 223,
    morning: 224,
    evening: 223,
    lauds: hymner(81),
  },
  { day: 'Peter and Paul', eve: 226, morning: 175, evening: 226, lauds: 176 },
  {
    day: 'Mary Magdalene',
    eve: 230,
    morning: 231,
    evening: 231,
    matins: hymner(86),
  },
  { day: 'James the Elder', ...APOSTLE },
  {
    day: 'The Transfiguration',
    eve: 233,
    morning: 234,
    evening: 233,
    matins: hymner(91),
    lauds: 234,
  },
  // Not in the book's table, which gives these for the other days of Mary.
  { day: 'The Virgin Mary, Mother of our Lord', ...VIRGIN_MARY },
  { day: 'Bartholomew the Apostle', ...APOSTLE },
  {
    day: 'Holy Cross Day',
    eve: { number: 94, part: 2, verses: [3, 4, 5, 6, 7] },
    morning: 95,
    evening: { number: 96, part: 2, verses: [3, 4, 5, 6] },
  },
  { day: 'Matthew, Apostle', ...APOSTLE },
  {
    day: 'Holy Michael and All Angels',
    eve: 241,
    morning: 242,
    evening: 241,
    matins: 241,
    lauds: 242,
  },
  { day: 'Luke the Evangelist', ...APOSTLE },
  // Not in the book's table: "Bishop and Martyr".
  { day: 'James of Jerusalem', ...MARTYR },
  { day: 'Simon and Jude', ...APOSTLE },
  { day: 'All Saints', eve: 249, morning: 249, evening: 249 },
];
