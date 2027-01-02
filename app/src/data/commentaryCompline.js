/*
  Commentary notes on Compline, and on the texts that Family Prayer shares with
  it, in the form that commentaryNotes.js explains.
*/
const AELFRIC = 'https://saint-aelfric-customary.org';
const CONFESSION = `${AELFRIC}/2021/03/01/compline-a-different-confession/`;
const LESSONS = `${AELFRIC}/2021/03/11/the-lessons-at-compline/`;
const PRAYERS = `${AELFRIC}/2021/03/16/bedtime-prayers-old-new/`;
const CLOSE = `${AELFRIC}/2021/03/23/finishing-compline/`;

const BCP1979 = { name: '1979', work: 'bcp1979compline' };
const english = (leaf) => ({ name: 'English 1928', work: 'english1928', leaf });

export const COMPLINE_NOTES = [
  {
    id: 'compline-opening',
    title: 'The opening of Compline',
    opens: ['the lord almighty grant us a peaceful night'],
    books: [english(667), BCP1979],
    origin: [
      {
        ai: 'Compline is the last service of the day. In the Roman service it begins with this blessing.',
        quotes: [
          {
            text: 'May the Almighty Lord grant us a quiet night and a perfect end.',
            work: 'bute',
            leaf: 288,
          },
          {
            text: 'Compline (Completorium) is the last office of the Church, and is proper to the end of the evening before going to bed',
            work: 'bute',
            leaf: 288,
          },
        ],
      },
    ],
    further: [
      { work: 'compass', url: 'https://anglicancompass.com/what-is-compline/' },
    ],
  },
  {
    id: 'compline-our-help',
    title: 'Our help is in the Name of the Lord',
    opens: ['our help is in the name of the lord'],
    books: [BCP1979],
    origin: [
      {
        ai: 'This is from Psalm 124. In the Roman service of Compline it leads to the confession of sin.',
        quotes: [
          {
            text: 'Verse. Our help is in the Name of the Lord. Answer. Who made heaven and earth. … After this is said the General Confession and Absolution.',
            work: 'bute',
            leaf: 288,
          },
        ],
      },
    ],
  },
  {
    id: 'compline-confession',
    title: 'The confession at Compline',
    opens: ['almighty god and father we confess to'],
    origin: [
      {
        ai: 'In the medieval English service of Compline, too, the people confessed their sins to God and to one another, in the sight of the whole company of heaven.',
        quotes: [
          {
            text: 'I confess to God Almighty, the Father, the Son, and the Holy Ghost, in the sight of the whole company of heaven, and to you, my brethren, that I have sinned exceedingly in thought, word, and deed, by my fault',
            work: 'breviaryoffices',
            leaf: 109,
          },
        ],
      },
    ],
    further: [{ work: 'aelfric', url: CONFESSION }],
  },
  {
    id: 'compline-absolution',
    title: 'The prayer for forgiveness',
    opens: ['may almighty god grant us forgiveness'],
    books: [BCP1979],
    origin: [
      {
        ai: 'The English Prayer Book proposed in 1928 has a longer absolution at Compline, which ends in the same way.',
        quotes: [
          {
            text: 'May the Almighty and merciful Lord grant unto you pardon and remission of all your sins, time for amendment of life, and the grace and comfort of the Holy Spirit.',
            work: 'english1928',
            leaf: 670,
          },
        ],
      },
    ],
  },
  {
    id: 'compline-jeremiah',
    title: 'The reading from Jeremiah',
    opens: [
      'you o lord are in the midst of us',
      'thou o lord art in the midst of us',
    ],
    books: [english(667), BCP1979],
    origin: [
      {
        ai: 'This verse was the usual short reading of Compline, both in medieval England and in the Roman service.',
        quotes: [
          {
            text: 'Chapter. Jer. xiv. … This Chapter is always said, except from Maundy Thursday to Low Sunday, inclusive.',
            work: 'breviaryoffices',
            leaf: 107,
          },
          {
            text: 'Yet Thou, O Lord, art in the midst of us, and Thine holy Name is called upon us: leave us not, O Lord our God.',
            work: 'bute',
            leaf: 291,
          },
        ],
      },
    ],
    further: [{ work: 'aelfric', url: LESSONS }],
  },
  {
    id: 'compline-matthew',
    title: 'The reading from Matthew',
    opens: ['come to me all who labor', 'come unto me all ye that labor'],
    books: [english(667), BCP1979],
    further: [{ work: 'aelfric', url: LESSONS }],
  },
  {
    id: 'compline-hebrews',
    title: 'The reading from Hebrews',
    opens: [
      'now may the god of peace who brought again',
      'now the god of peace that brought again',
    ],
    books: [english(667), BCP1979],
    further: [{ work: 'aelfric', url: LESSONS }],
  },
  {
    id: 'compline-peter',
    title: 'The reading from 1 Peter',
    opens: ['be soberminded be watchful', 'be sober be vigilant'],
    books: [english(667), BCP1979],
    origin: [
      {
        ai: 'The Roman service of Compline has this as the short lesson at its beginning.',
        quotes: [
          {
            text: 'Short Lesson. (1 Pet. v. 8.) Brethren, be sober, be vigilant: because your adversary the devil as a roaring lion walketh about, seeking whom he may devour',
            work: 'bute',
            leaf: 288,
          },
        ],
      },
    ],
    further: [{ work: 'aelfric', url: LESSONS }],
  },
  {
    id: 'compline-responses',
    title: 'Into your hands, O Lord',
    opens: [
      'into your hands o lord i commend',
      'into thy hands o lord i commend',
    ],
    books: [english(668), BCP1979],
    origin: [
      {
        ai: 'These lines are from Psalms 31 and 17. The Roman service of Compline has them after its short reading.',
        quotes: [
          {
            text: 'The versicles and responses are taken from Psalms 31:6 and 17:8',
            work: 'aelfric',
            url: PRAYERS,
          },
          {
            text: 'Into Thine hands, O Lord, I commend my spirit. … Keep us, O Lord, as the apple of the eye. Answer. Hide us under the shadow of Thy wings.',
            work: 'bute',
            leaf: 291,
          },
        ],
      },
    ],
    further: [{ work: 'aelfric', url: PRAYERS }],
  },
  {
    id: 'compline-visit',
    title: 'Visit this place',
    opens: ['visit this place'],
    books: [english(671), BCP1979],
    origin: [
      {
        ai: 'This is the prayer at the end of the Roman service of Compline.',
        quotes: [
          {
            text: 'Visit, we beseech Thee, O Lord, this habitation, and drive far from it all snares of the enemy: let Thine holy Angels dwell herein, to keep us in peace, and may Thy blessing be always upon us.',
            work: 'bute',
            leaf: 293,
          },
        ],
      },
    ],
    further: [{ work: 'aelfric', url: PRAYERS }],
  },
  {
    id: 'compline-be-present',
    title: 'Be present, O merciful God',
    opens: ['be present o merciful god'],
    books: [english(671), BCP1979],
    further: [{ work: 'aelfric', url: PRAYERS }],
  },
  {
    id: 'compline-look-down',
    title: 'Look down, O Lord',
    opens: ['look down o lord from'],
    books: [english(671), BCP1979],
    origin: [
      {
        ai: 'The American Prayer Book of 1979 changed the second half of this prayer. The words “banish the deeds of darkness” are the older ones.',
        quotes: [
          {
            text: 'latter half of this prayer was re-written in the 1979 Prayer Book',
            work: 'aelfric',
            url: PRAYERS,
          },
          {
            text: 'illuminate the darkness of this night with thy celestial brightness, and from the sons of light banish the deeds of darkness',
            work: 'english1928',
            leaf: 671,
          },
        ],
      },
    ],
    further: [{ work: 'aelfric', url: PRAYERS }],
  },
  {
    id: 'compline-saturdays',
    title: 'A Collect for Saturdays',
    opens: [
      'we give you thanks o god for revealing',
      'we give thee thanks o god for revealing',
    ],
    books: [BCP1979],
    origin: [
      {
        ai: 'This prayer comes from the Taizé community. It was adapted for the American Prayer Book of 1979.',
        quotes: [
          {
            text: 'from the Taizé community tradition, adapted in 1979',
            work: 'aelfric',
            url: PRAYERS,
          },
        ],
      },
    ],
    further: [{ work: 'aelfric', url: PRAYERS }],
  },
  {
    id: 'compline-providence',
    title: 'For those who work while others sleep',
    opens: [
      'o god your unfailing providence sustains',
      'o god whose unfailing providence sustaineth',
    ],
    books: [BCP1979],
    origin: [
      {
        ai: 'The Rev. Dr. Charles M. Guilbert wrote this prayer for the American Prayer Book of 1979.',
        quotes: [
          {
            text: 'written for the 1979 Prayer Book by … the Rev. Dr. Charles M. Guilbert',
            work: 'aelfric',
            url: PRAYERS,
          },
        ],
      },
    ],
    further: [{ work: 'aelfric', url: PRAYERS }],
  },
  {
    id: 'compline-antiphon',
    title: 'Guide us waking, O Lord',
    opens: ['guide us waking o lord'],
    books: [english(668), BCP1979],
    origin: [
      {
        ai: 'This is the refrain (antiphon) of the Song of Simeon. It was sung at Compline both in medieval England and in the Roman service.',
        quotes: [
          {
            text: 'Save us waking, O Lord, and guard us sleeping: that awake we may be with Christ, and may sleep in peace.',
            work: 'breviaryoffices',
            leaf: 108,
          },
          {
            text: 'O Lord, keep us waking, guard us sleeping: that we may wake with Christ and rest in peace.',
            work: 'bute',
            leaf: 292,
          },
        ],
      },
    ],
    further: [{ work: 'aelfric', url: CLOSE }],
  },
  {
    id: 'compline-blessing',
    title: 'The blessing at Compline',
    opens: ['the almighty and merciful lord father son'],
    books: [english(671), BCP1979],
    origin: [
      {
        ai: 'The Roman service of Compline ends with this blessing.',
        quotes: [
          {
            text: 'May the Almighty and Merciful Lord, the Father, the Son, and the Holy Ghost, bless and keep us.',
            work: 'bute',
            leaf: 293,
          },
        ],
      },
    ],
    further: [{ work: 'aelfric', url: CLOSE }],
  },
  {
    id: 'family-lay-me-down',
    title: 'The sentence at the close of day',
    opens: ['i will lay me down in peace'],
    origin: [
      {
        ai: 'This is from Psalm 4. The English Prayer Book proposed in 1928 has the same verse near the end of Compline.',
        quotes: [
          {
            text: 'We will lay us down in peace and take our rest; For it is thou, Lord, only that makest us dwell in safety.',
            work: 'english1928',
            leaf: 671,
          },
        ],
      },
    ],
  },
];
