/*
  Commentary notes on the occasional prayers, in the form that
  commentaryNotes.js explains.
*/
const SPCK = { work: 'references' };

export const PRAYER_NOTES = [
  {
    id: 'prayer-2-for-the-universal-church',
    title: 'For the Universal Church',
    opens: ['gracious father we pray for', 'o gracious father we humbly'],
    books: [
      { name: '1928', work: 'bcp1928prayers' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        ai: 'Archbishop Laud wrote this prayer.',
        quotes: [
          {
            text: 'a place has been found for the noble prayer written by Archbishop Laud',
            work: 'chorley8',
          },
        ],
      },
    ],
  },
  {
    id: 'prayer-3-for-the-unity-of-the-church',
    title: 'For the Unity of the Church',
    opens: ['lord jesus christ you said', 'o lord jesus christ who saidst'],
    books: [{ name: '1928', work: 'bcp1928prayers' }],
    origin: [
      {
        ai: 'In late medieval missals the priest says this as a private prayer, at the time of the peace.',
        quotes: [
          {
            text: 'The original form of the prayer is in late medieval missals, including some of the books of the Sarum rite, as a private devotion by the priest at the time of the peace.',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['own peace i leave with you', 'my peace i give unto you'],
        references: [
          {
            verses: 'John 14:27',
            credits: [{ work: 'hatchett', place: 'p. 134' }],
          },
        ],
      },
    ],
  },
  {
    id: 'prayer-4-for-the-unity-of-all-christian-people',
    title: 'For the Unity of All Christian People',
    opens: ['o god the father of'],
    books: [
      { name: '1928', work: 'bcp1928prayers' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        ai: 'This prayer, “For Unity,” was one of the new ones added to the American Prayer Book.',
        quotes: [
          {
            text: 'The occasional prayers were enriched by the addition of three new ones: “For Unity”; “For Missions”; and two for “Fruitful Seasons”',
            work: 'chorley6',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['our lord jesus christ'],
        references: [
          {
            verses: 'Eph 1:3',
            credits: [{ work: 'bailey2', place: 'p. 340', leaf: 351 }],
          },
        ],
      },
      {
        after: ['the prince of peace'],
        references: [
          {
            verses: 'Is 9:6',
            credits: [{ work: 'bailey2', place: 'p. 340', leaf: 351 }],
          },
        ],
      },
      {
        after: ['father of us all'],
        references: [
          {
            verses: 'Eph 4:3-6',
            credits: [
              { work: 'shepherd', place: 'on Prayer Book p. 37' },
              { work: 'hatchett', place: 'p. 559' },
              { work: 'bailey2', place: 'p. 342', leaf: 353 },
            ],
          },
        ],
      },
      {
        after: ['one heart and of one mind', 'one heart and of one soul'],
        references: [
          {
            verses: 'Acts 4:32',
            credits: [
              { work: 'shepherd', place: 'on Prayer Book p. 37' },
              { work: 'hatchett', place: 'p. 559' },
            ],
          },
        ],
      },
      {
        after: ['of truth and peace'],
        references: [
          {
            verses: 'cf. Col 3:14-15',
            credits: [{ work: 'bailey2', place: 'p. 341', leaf: 352 }],
          },
        ],
      },
      {
        after: ['we may give you praise', 'one mouth glorify thee'],
        references: [
          {
            verses: 'Rom 15:6',
            credits: [
              { work: 'shepherd', place: 'on Prayer Book p. 37' },
              {
                work: 'lexorandi',
                place: 'AI-generated, matched by wording',
                unit: 'US1928.pt-unity',
              },
              { work: 'hatchett', place: 'p. 559' },
            ],
          },
        ],
      },
    ],
    units: ['US1928.pt-unity'],
  },
  {
    id: 'prayer-5-for-the-spirit-of-prayer',
    title: 'For the Spirit of Prayer',
    opens: [
      'o almighty god you pour out on all who desire it the spirit of grace and of supplication deliver us when we draw near to you from coldness of heart and wanderings of mind that with steadfast thoughts and kindled',
      'o almighty god who pourest out upon',
      'o almighty god who pourest out',
    ],
    books: [
      { name: '1928', work: 'bcp1928family' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        ai: 'William Bright wrote this in imitation of the ancient collects.',
        quotes: [
          {
            text: 'I venture to place here, by themselves, a few Collects constructed in imitation of the ancient model.',
            work: 'bright',
            leaf: 255,
          },
        ],
      },
    ],
    texts: [
      {
        label: 'Bright’s text',
        work: 'bright',
        leaf: 255,
        text: 'For the Spirit of Prayer. O Almighty God, from Whom every good prayer cometh, and Who pourest out on all who desire it the Spirit of grace and supplications; deliver us, when we draw nigh to Thee, from coldness of heart and wanderings of mind; that with stedfast thoughts and kindled affections we may worship Thee in spirit and in truth; through Jesus Christ our Lord.',
      },
    ],
    phrases: [
      {
        after: ['grace and of supplication'],
        references: [
          {
            verses: 'Zech 12:10',
            credits: [{ work: 'hatchett', place: 'p. 569' }],
          },
        ],
      },
      {
        after: ['spirit and in truth'],
        references: [
          {
            verses: 'John 4:23',
            credits: [{ work: 'hatchett', place: 'p. 569' }],
          },
        ],
      },
    ],
    units: ['US1928.fam-spirit-of-prayer'],
  },
  {
    id: 'prayer-6-for-a-province-or-diocese',
    title: 'For a Province or Diocese',
    opens: ['o god by your grace you have', 'o god who by thy'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote:
          'This new prayer was written by the Standing Liturgical Commission. Some phrases were suggested by prayers for the diocese in The Prayer Manual.',
        work: 'hatchett',
      },
    ],
  },
  {
    id: 'prayer-7-for-a-provincial-or-diocesan-convention-or-synod',
    title: 'For a Provincial or Diocesan Convention or Synod',
    opens: [
      'almighty and everlasting god by',
      'almighty and everlasting god who by',
    ],
    books: [{ name: '1928', work: 'bcp1928prayers' }],
    origin: [
      {
        ai: 'This prayer is based on the end of a homily (sermon) for Whitsunday from the time of Queen Elizabeth I. The General Convention of the American church adopted it in 1799, and in 1835 it was included in the Prayer Book.',
        quotes: [
          {
            text: 'A Prayer to be used at the Meetings of Convention is taken in great part from a paragraph in the Homily for Whit-Sunday',
            work: 'procter',
            leaf: 456,
          },
          {
            text: '“A Prayer to be used at the Meetings of Convention,” based upon the conclusion of the Elizabethan Homily for Whitsunday, which had been adopted by General Convention in 1799 and included in the Prayer Book by action of the convention of 1835.',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['of the blessed apostles'],
        references: [
          {
            verses: 'cf. Acts 15:28',
            credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 36-37' }],
          },
        ],
      },
      {
        after: ['end of the world'],
        references: [
          {
            verses: 'Matt 28:19-20',
            credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 36-37' }],
          },
        ],
      },
      {
        after: ['gathered into one fold'],
        references: [
          {
            verses: 'John 10:16',
            credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 36-37' }],
          },
        ],
      },
    ],
    units: ['US1928.pt-convention'],
  },
  {
    id: 'prayer-8-for-a-provincial-or-diocesan-convention-or-synod',
    title: 'For a Provincial or Diocesan Convention or Synod',
    opens: [
      'gracious and everliving father you',
      'gracious and everliving father who',
    ],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        quote:
          'This collect makes use of phrases from prayers for similar occasions in the South African, Indian, and Canadian Prayer Books.',
        work: 'hatchett',
      },
    ],
  },
  {
    id: 'prayer-9-for-vestry-and-church-meetings',
    title: 'For Vestry and Church Meetings',
    opens: ['almighty and everliving god source'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote:
          'This prayer, composed by the Standing Liturgical Commission for the 1979 Book',
        work: 'hatchett',
      },
    ],
  },
  {
    id: 'prayer-10-for-the-selection-of-a-bishop-or-other-minister',
    title: 'For the Selection of a Bishop or Other Minister',
    opens: ['almighty god giver of every'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote:
          'This prayer, new to the 1979 Book, is based upon one in the English revision of 1928.',
        work: 'hatchett',
      },
    ],
  },
  {
    id: 'prayer-12-for-the-local-congregation',
    title: 'For the Local Congregation',
    opens: [
      'almighty and everlasting god you govern all things in',
      'almighty and everlasting god who dost govern all things in heaven and earth mercifully hear our',
    ],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote:
          'The prayer “For the Congregation and District of a Charge” in the Scottish revision of 1929 is the basis for this prayer.',
        work: 'hatchett',
      },
    ],
  },
  {
    id: 'prayer-14-for-church-musicians-and-artists',
    title: 'For Church Musicians and Artists',
    opens: ['o god whom saints and'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote:
          'This is the prayer of the Royal School of Church Music, revised to include in the petition mention of other artists as well as musicians.',
        work: 'hatchett',
      },
    ],
  },
  {
    id: 'prayer-15-for-monastic-orders-and-vocations',
    title: 'For Monastic Orders and Vocations',
    opens: [
      'o lord jesus christ you became',
      'o lord jesus christ who didst become',
    ],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote:
          'The Rev. Bonnell Spencer, O.H.C., composed this prayer which is new to the 1979 Book.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['rich through your poverty', 'rich through thy poverty'],
        references: [
          {
            verses: '2 Cor 8:9',
            credits: [{ work: 'hatchett', place: 'p. 560' }],
          },
        ],
      },
    ],
    units: ['US1979.pt-monastic-orders'],
  },
  {
    id: 'prayer-21-for-joy-in-gods-creation',
    title: 'For Joy in God’s Creation',
    opens: ['o heavenly father you have', 'o heavenly father who hast filled'],
    books: [
      { name: '1928', work: 'bcp1928family' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        quote:
          'This prayer by the Rev. Dr. John W. Suter, Jr., first appeared in A Book of Collects, edited by him and his father in 1919, and was added to the Prayer Book in 1928.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['all things were made'],
        references: [
          {
            verses: 'cf. Col 1:16',
            credits: [{ work: 'hatchett', place: 'p. 556' }],
          },
        ],
      },
    ],
    units: ['US1928.fam-joy-in-creation'],
  },
  {
    id: 'prayer-22-for-stewardship-of-creation',
    title: 'For Stewardship of Creation',
    opens: ['o merciful creator your loving', 'o merciful creator whose hand'],
    books: [
      { name: '1928', work: 'bcp1928family' },
      { name: '1979', work: 'bcp1979collects' },
    ],
    origin: [
      {
        ai: 'This is a new version of a prayer first included in the American Prayer Book of 1928. The original was apparently a prayer “For the Rich,” proposed in 1889.',
        quotes: [
          {
            text: '“For stewardship of creation” is a new version of a collect first included in the 1928 Book under the caption “For Faithfulness in the Use of this World’s Goods.” The original apparently was a prayer “For the Rich” in the Book of Offices proposed to the General Convention of 1889 (p. 89).',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['have entrusted to us'],
        references: [
          {
            verses: 'Prov 3:9',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1928.fam-faithfulness-in-goods',
              },
            ],
          },
        ],
      },
      {
        after: ['may be faithful stewards'],
        references: [
          {
            verses: 'cf. 1 Cor 4:2',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1928.fam-faithfulness-in-goods',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1928.fam-faithfulness-in-goods'],
  },
  {
    id: 'prayer-23-for-the-harvest-of-lands-and-waters',
    title: 'For the Harvest of Lands and Waters',
    opens: ['o gracious father you open', 'o gracious father who openest'],
    books: [
      { name: '1928', work: 'bcp1928prayers' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        ai: 'This was one of two prayers “For Fruitful Seasons” that were added to the American Prayer Book.',
        quotes: [
          {
            text: 'The occasional prayers were enriched by the addition of three new ones: “For Unity”; “For Missions”; and two for “Fruitful Seasons”',
            work: 'chorley6',
          },
        ],
      },
    ],
    phrases: [
      {
        after: [
          'living things with plenteousness',
          'things living with plenteousness',
        ],
        references: [
          {
            verses: 'Ps 104:28; 145:16',
            credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 39-40' }],
          },
        ],
      },
      {
        after: ['face of the earth'],
        references: [
          {
            verses: 'Ps 104:30',
            credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 39-40' }],
          },
        ],
      },
      {
        after: ['land may yield its increase', 'bring forth her increase'],
        references: [
          {
            verses: 'Ps 85:12',
            credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 39-40' }],
          },
        ],
      },
      {
        after: ['thanks to your name', 'thanks unto thy name'],
        references: [
          {
            verses: 'Ps 74:21',
            credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 39-40' }],
          },
        ],
      },
    ],
    units: ['US1928.pt-fruitful-seasons-alt'],
  },
  {
    id: 'prayer-24-for-rain',
    title: 'For Rain',
    opens: ['o god our heavenly father by', 'o god heavenly father who'],
    books: [
      { name: '1662', work: 'bcp1662' },
      { name: '1928', work: 'bcp1928prayers' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        ai: 'This prayer was put into the Prayer Book of 1549, at the end of the Communion service.',
        quotes: [
          {
            text: 'Two occasional prayers, one for Rain, and the other for Fair Weather, were inserted in the Prayer-book of 1549 at the end of the Communion Office.',
            work: 'daniel',
            leaf: 201,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['to sustain their life', 'bodily sustenance'],
        references: [
          {
            verses:
              'Matt 6:31-33; cf. Ps 34:9-10; John 15:16; Ps 36:6; Acts 17:25-28',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['moderate rain and showers'],
        references: [
          {
            verses:
              'cf. Deut 28:23-24; 1 Kings 8:35-36; Job 5:8, 10; Ps 65:9-10; 147:8; Jer 14:4; Joel 1:19-20; James 5:17-18; Jer 5:23-24',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['jesus christ our lord'],
        references: [
          {
            verses:
              'cf. Deut 11:16; 16:17; 28:12; Ps 104:13-15; 145:7, 15; 147:7-8; Jer 31:12; Matt 6:11; 1 Cor 10:31',
            credits: [SPCK],
          },
        ],
      },
    ],
  },
  {
    id: 'prayer-25-in-time-of-scarcity-and-famine',
    title: 'In Time of Scarcity and Famine',
    opens: [
      'o god our heavenly father whose blessed',
      'o god our heavenly father who by',
    ],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'The Prayer Book added two prayers for times of dearth and famine in 1552. The second was left out in 1559, and restored with changes in 1661.',
        quotes: [
          {
            text: 'The Prayers In the time of Dearth and Famine were added in 1552; the second form was left out in 1559, and only restored, with alterations, in 1661.',
            work: 'procter',
            leaf: 453,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['heavenly benediction'],
        references: [
          {
            verses:
              'cf. Deut 28:2-5; Ps 46:1; 132:15; Zech 8:11-12; 1 Kings 8:35-36',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['jesus christ our lord'],
        references: [
          {
            verses:
              'cf. Deut 8:18; 16:14; Neh 8:10; Ps 50:15; 145:15-16, 19; Prov 3:9; Eccles 5:18; Luke 6:35; 2 Cor 9:6; James 2:15-16; Gen 18:4-5; 1 Cor 10:31; 1 John 3:17',
            credits: [SPCK],
          },
        ],
      },
    ],
  },
  {
    id: 'prayer-27-for-the-peace-of-the-world',
    title: 'For the Peace of the World',
    opens: ['eternal god in whose perfect'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        ai: 'This prayer comes from “Occasional Prayers Reconsidered” (1930).',
        quotes: [
          {
            text: 'This prayer, from Occasional Prayers Reconsidered (S.P.C.K., 1930), is new to this revision.',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['the prince of peace'],
        references: [
          {
            verses: 'Is 9:6',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1979.pt-peace',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1979.pt-peace'],
  },
  {
    id: 'prayer-28-for-the-peace-of-the-world',
    title: 'For the Peace of the World',
    opens: ['almighty god from whom all'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        quote:
          'This collect is based on a prayer by Francis Paget, bishop of Oxford (1902–1911); it is included in the English revision of 1928, the South African, the Indian, and the Canadian Prayer Books.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['filled with the knowledge'],
        references: [
          {
            verses: 'Hab 2:14',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1979.rite-one.pl-solemn-collect-peace',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1979.rite-one.pl-solemn-collect-peace'],
  },
  {
    id: 'prayer-29-for-courts-of-justice',
    title: 'For Courts of Justice',
    opens: ['almighty god you sit on', 'almighty god who sittest in'],
    books: [
      { name: '1928', work: 'bcp1928prayers' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        quote:
          'This prayer was first included in the 1928 Book. Mr. George Zabriskie was responsible for the final form of the collect, which was the work of the revision commission.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['giving righteous judgment', 'throne judging right'],
        references: [
          {
            verses: 'Ps 9:4',
            credits: [
              { work: 'shepherd', place: 'on Prayer Book pp. 35-36' },
              { work: 'hatchett', place: 'p. 561' },
            ],
          },
        ],
      },
      {
        after: ['of wisdom and understanding'],
        references: [
          {
            verses: 'Is 11:2',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, matched by wording',
                unit: 'US1928.pt-courts-of-justice',
              },
              { work: 'hatchett', place: 'p. 561' },
            ],
          },
        ],
      },
    ],
    units: ['US1928.pt-courts-of-justice'],
  },
  {
    id: 'prayer-30-for-civil-authorities',
    title: 'For Civil Authorities',
    opens: ['almighty god our heavenly father send'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        ai: 'This is a revision of a prayer in the Canadian Prayer Book of 1959.',
        quotes: [
          {
            text: 'This prayer, new to this Book, is a revised form of a prayer in the Canadian Prayer Book of 1959.',
            work: 'hatchett',
          },
        ],
      },
    ],
  },
  {
    id: 'prayer-32-for-those-in-the-armed-forces',
    title: 'For Those in the Armed Forces',
    opens: ['almighty god we commend to'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote:
          'This new prayer is a slightly revised form of one which had been included in the Armed Forces Prayer Book (pp. 54–55) and in A Prayer Book for the Armed Forces (pp. 102–103). Its source was the Forward Movement publication, Prayers for All Occasions (edited by Francis J. Moore).',
        work: 'hatchett',
      },
    ],
  },
  {
    id: 'prayer-33-for-our-enemies',
    title: 'For Our Enemies',
    opens: ['o god the creator of'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote:
          'This is a revised form of a prayer from an anonymous correspondent, printed in The Living Church (September 8, 1968).',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['to love our enemies'],
        references: [
          {
            verses: 'Matt 5:44',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1979.pt-our-enemies',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1979.pt-our-enemies'],
  },
  {
    id: 'prayer-34-for-the-sovereign',
    title: 'For the Sovereign',
    opens: ['almighty and everlasting god we'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This prayer was composed in 1549. Praying for the sovereign at Communion is a very old custom, and follows what Saint Paul asks (1 Timothy 2:1–2).',
        quotes: [
          {
            text: 'Both these collects were composed in 1549. The practice of praying for the sovereign at Holy Communion is of great antiquity, and is in accordance with the injunction of St. Paul (1 Tim. ii. 1, 2).',
            work: 'daniel',
            leaf: 318,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['to your wisdom', 'godly wisdom'],
        references: [
          {
            verses:
              'cf. Ezra 1:1-3; 7:11-28; Ps 93:2; Prov 21:1; Rom 16:27; Rev 17:17',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['jesus christ our lord'],
        references: [
          {
            verses:
              'cf. 1 Kings 4:25; 8:17-20; 1 Chron 22:9; 22-29; 29:16-18; 2 Chron 18:3-6; Ezra 9:9; Neh 1:11; 2:4-10; Ps 33:12; 78:70-72; 144:12-15; Dan 3:29-30; John 16:23; 1 Tim 1:2; Dan 5:22-23; 1 Cor 10:31',
            credits: [SPCK],
          },
        ],
      },
    ],
  },
  {
    id: 'prayer-35-for-the-royal-family',
    title: 'For the Royal Family',
    opens: ['almighty god the fountain of'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        quote:
          'This collect, the composition of Archbishop Whitgift, was inserted in the Prayer-book in 1604',
        work: 'daniel',
        leaf: 171,
      },
    ],
    phrases: [
      {
        after: ['fountain of all goodness'],
        references: [
          {
            verses:
              'cf. Ps 36:9; 119:68; Jer 2:13; Deut 17:15; 1 Chron 29:14; John 3:27; James 1:17',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['and all the royal family'],
        references: [
          {
            verses:
              'cf. 2 Sam 7:29; 1 Chron 28:9; 29:19; Ezra 6:10; Ps 72:1; Is 49:23; Gen 17:16',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['with all happiness'],
        references: [
          {
            verses:
              'cf. 2 Sam 7:12-16, 25-26; 1 Chron 22:11, 13; Is 58:11; Luke 11:13; 2 Cor 9:8, 11; Eph 1:3; Heb 4:16; James 2:5; Rev 3:18; 2 Chron 32:30',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['jesus christ our lord'],
        references: [
          {
            verses:
              '2 Pet 1:11; cf. 1 Thess 2:12; 2 Tim 4:18; Heb 12:28; 1 Pet 5:10; 1 John 5:11',
            credits: [SPCK],
          },
        ],
      },
    ],
  },
  {
    id: 'prayer-37-for-the-president-and-all-in-civil-authority',
    title: 'For the President and All in Civil Authority',
    opens: ['o lord our governor whose'],
    books: [
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        quote:
          'It has been attributed to Mr. George Zabriskie of the revision commission’s Committee on Morning Prayer.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['fills all the world', 'in all the world'],
        references: [
          {
            verses: 'Ps 8:1',
            credits: [
              { work: 'shepherd', place: 'on Prayer Book p. 18' },
              { work: 'hatchett', place: 'p. 560' },
            ],
          },
        ],
      },
      {
        after: ['to do your will', 'to do thy will'],
        references: [
          {
            verses: 'cf. Is 11:2',
            credits: [
              { work: 'shepherd', place: 'on Prayer Book p. 18' },
              { work: 'hatchett', place: 'p. 560' },
            ],
          },
        ],
      },
    ],
    units: ['US1928.mp-prayer-for-the-president-alt'],
  },
  {
    id: 'prayer-38-for-congress-or-a-state-legislature',
    title: 'For Congress or a State Legislature',
    opens: ['o god the fountain of'],
    books: [
      { name: '1928', work: 'bcp1928prayers' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        quote:
          'Mr. George Zabriskie is considered to have been largely responsible for the final form of this prayer',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['whose law is truth'],
        references: [
          {
            verses: 'Ps 119:142',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1928.pt-state-legislature',
              },
            ],
          },
          {
            verses: 'cf. Ps 19:7-9',
            credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 35-36' }],
          },
        ],
      },
    ],
    units: ['US1928.pt-state-legislature'],
  },
  {
    id: 'prayer-39-for-our-nation',
    title: 'For Our Nation',
    opens: ['almighty god who hast given us this'],
    books: [
      { name: '1928', work: 'bcp1928prayers' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        quote:
          'Though this prayer has sometimes been attributed to George Washington, it was written in 1882 by the Rev. George Lyman Locke during a visit at the home of William Reed Huntington',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['from every evil way'],
        references: [
          {
            verses: 'Prov 8:13',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1928.pt-our-country',
              },
            ],
          },
        ],
      },
      {
        after: ['many kindreds and tongues'],
        references: [
          {
            verses: 'Rev 7:9',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1928.pt-our-country',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1928.pt-our-country'],
  },
  {
    id: 'prayer-40-for-all-sorts-and-conditions-of-men',
    title: 'For All Sorts and Conditions of Men',
    opens: ['o god the creator and'],
    books: [
      { name: '1662', work: 'bcp1662' },
      { name: '1928', work: 'bcp1928' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        quote:
          'The Prayer for all Conditions of Men was probably composed by Dr. Peter Gunning, Master of St. John’s College, Cambridge, and successively Bishop of Chichester and Ely.',
        work: 'procter',
        leaf: 454,
      },
    ],
    phrases: [
      {
        after: ['sorts and conditions of men'],
        references: [
          {
            verses:
              'cf. Job 7:20; Ps 36:6; Acts 17:25, 28; 1 Tim 2:1, 4; Rev 4:11; Is 45:12',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['unto all nations'],
        references: [
          {
            verses: 'Ps 67:2',
            credits: [SPCK, { work: 'hatchett', place: 'p. 556' }],
          },
          {
            verses: 'Ps 67:1; cf. Ps 25:4; 119:15; Matt 6:10; Luke 2:30-32',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['holy church universal'],
        references: [
          { verses: 'cf. Ps 51:18; 122:6, 8; Gal 6:10', credits: [SPCK] },
        ],
      },
      {
        after: ['way of truth'],
        references: [
          {
            verses:
              'cf. Ps 25:9-10; Prov 3:6; Is 30:21; Jer 6:16; John 14:16-17; 1 Cor 12:3-13; Phil 1:9-10; Col 1:9-12; 1 Tim 6:21',
            credits: [SPCK],
          },
          {
            verses: 'cf. John 16:13',
            credits: [SPCK, { work: 'hatchett', place: 'p. 556' }],
          },
          {
            verses: 'cf. Acts 11:26',
            credits: [SPCK, { work: 'bailey1', place: 'p. 100', leaf: 137 }],
          },
        ],
      },
      {
        after: ['righteousness of life'],
        references: [
          {
            verses: 'Eph 4:3',
            credits: [SPCK, { work: 'hatchett', place: 'p. 556' }],
          },
          {
            verses:
              'Eph 4:1-2; cf. Mic 6:8; 2 Cor 13:11; Phil 3:16; 1 Tim 3:9; 2 Tim 1:13; 2:19; Tit 2:11-12; Heb 13:9; Tit 1:13-16',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['body or estate'],
        references: [
          {
            verses:
              'cf. Neh 1:2-4; Matt 25:34-36, 41-45; Acts 12:5; Heb 12:5-6; 13:3',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['all their afflictions'],
        references: [
          {
            verses:
              'cf. Ezra 9:8-9; Ps 38:9; 41:1, 3; 66:10-12; 79:11; 94:19; Is 42:3; Rom 5:3; 12:12; Phil 4:19; 2 Chron 16:12; Ps 37:7; Eph 1:22-23; 5:23; Col 2:9; Heb 9:24',
            credits: [SPCK],
          },
          {
            verses: 'cf. Ps 34:19; 107:17-19',
            credits: [SPCK, { work: 'bailey1', place: 'p. 102', leaf: 139 }],
          },
        ],
      },
    ],
    units: ['US1928.mp-prayer-for-all-conditions'],
  },
  {
    id: 'prayer-41-for-cities-towns-and-other-communities',
    title: 'For Cities, Towns, and Other Communities',
    opens: ['heavenly father you sent your', 'o heavenly father who sent'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote:
          'The Rev. J. Robert Zimmerman of the drafting committee on prayers and thanksgivings drafted this new prayer.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['your holy city', 'thy holy city'],
        references: [
          {
            verses: 'Rev 21:24',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1979.pt-cities',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1979.pt-cities'],
  },
  {
    id: 'prayer-42-for-the-human-family',
    title: 'For the Human Family',
    opens: ['o god you made us', 'o god who hast made us'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote:
          'This prayer, new to the 1979 Book, was drafted by the Rev. Dr. Charles P. Price, chair of the drafting committee for prayers and thanksgivings.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['in your own image', 'in thine own image'],
        references: [
          {
            verses: 'Gen 1:27',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1979.pt-human-family',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1979.pt-human-family'],
  },
  {
    id: 'prayer-43-for-social-justice',
    title: 'For Social Justice',
    opens: ['almighty god you created us', 'almighty god who hast created'],
    books: [
      { name: '1928', work: 'bcp1928prayers' },
      { name: '1979', work: 'bcp1979collects' },
    ],
    origin: [
      {
        quote:
          'Some authorities have stated that this was composed by the Rev. James Martineau, the English Unitarian minister and philosopher. Others claim that Bishop Edward Lambe Parsons, a member of the revision commission, was the composer.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['in your own image', 'in thine own image'],
        references: [
          {
            verses: 'Gen 1:27',
            credits: [{ work: 'shepherd', place: 'on Prayer Book p. 44' }],
          },
        ],
      },
    ],
    units: ['US1928.pt-social-justice'],
  },
  {
    id: 'prayer-45-for-those-who-serve-others',
    title: 'For Those Who Serve Others',
    opens: ['o lord our heavenly father whose'],
    books: [
      { name: '1928', work: 'bcp1928prayers' },
      { name: '1979', work: 'bcp1979collects' },
    ],
    origin: [
      {
        quote: 'Bishop Edward Lambe Parsons is believed to have written it.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['but to serve'],
        references: [
          {
            verses: 'Mark 10:45',
            credits: [
              { work: 'hatchett' },
              { work: 'shepherd', place: 'on Prayer Book p. 43' },
            ],
          },
        ],
      },
      {
        after: ['his life for us'],
        references: [
          {
            verses: '1 John 3:16',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, matched by wording',
                unit: 'US1928.pt-christian-service',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1928.pt-christian-service'],
  },
  {
    id: 'prayer-47-for-the-unemployed',
    title: 'For the Unemployed',
    opens: [
      'heavenly father we remember before',
      'o heavenly father we remember',
    ],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote:
          'This is a revision of the prayer of the Industrial Christian Fellowship.',
        work: 'hatchett',
      },
    ],
  },
  {
    id: 'prayer-48-for-agriculture-and-farming',
    title: 'For Agriculture and Farming',
    opens: ['almighty god we thank you for', 'almighty god we thank thee for'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        ai: 'The first form of this prayer was composed by the English revisers of 1689, for the Sunday before the rogation days.',
        quotes: [
          {
            text: 'The original form of this collect was composed by the English revisers of 1689 for the Sunday before the rogation days.',
            work: 'hatchett',
          },
        ],
      },
    ],
  },
  {
    id: 'prayer-49-for-schools-colleges-and-universities',
    title: 'For Schools, Colleges, and Universities',
    opens: ['almighty god by your gift', 'almighty god by thy gift'],
    books: [{ name: '1928', work: 'bcp1928prayers' }],
    origin: [
      {
        ai: 'This is a revision of a prayer in the Scottish Prayer Book of 1912. Its author is not known.',
        quotes: [
          {
            text: 'The prayer had been included in the English proposals of 1920; it was a revision of a prayer by an unknown author, from the Scottish Book of 1912.',
            work: 'hatchett',
          },
        ],
      },
    ],
  },
  {
    id: 'prayer-51-for-those-who-inform-public-opinion',
    title: 'For Those Who Inform Public Opinion',
    opens: [
      'almighty god your truth endures',
      'almighty god whose truth endureth',
    ],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote:
          'The 1979 Book added this prayer, in a slightly revised form, from The Pastor’s Prayer Book, which gives as its source E. Milner-White’s The Boys’ Prayer Book.',
        work: 'hatchett',
      },
    ],
  },
  {
    id: 'prayer-52-for-those-we-love',
    title: 'For Those We Love',
    opens: ['almighty god we entrust all who are dear to us especially'],
    books: [
      { name: '1928', work: 'bcp1928family' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        quote:
          'This is an emended version of a prayer published by Charles Lewis Slattery, a member of the revision commission, in his Prayers for Private and Family Use (1922). It had been printed in The Churchman, January 19, 1918, as a revised form of a prayer which can be traced to Family Prayers and Bible Readings (1876), published in London.',
        work: 'hatchett',
      },
    ],
  },
  {
    id: 'prayer-53-for-those-who-travel',
    title: 'For Those Who Travel',
    opens: ['o god our heavenly father whose glory'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote:
          'New to the 1979 Book, this is a slightly revised form of a prayer in the Canadian Prayer Book of 1959.',
        work: 'hatchett',
      },
    ],
  },
  {
    id: 'prayer-54-for-the-absent',
    title: 'For the Absent',
    opens: ['o god whose fatherly care'],
    books: [
      { name: '1928', work: 'bcp1928family' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        quote:
          'This prayer, based upon Psalm 139:6–9, can be traced back to An Order of Family Prayer (1845) which was compiled by Jonathan M. Wainwright, provisional bishop of New York (1852–54).',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['ends of the earth', 'parts of the earth'],
        references: [
          {
            verses: 'Ps 139:7-10',
            credits: [{ work: 'hatchett', place: 'p. 566' }],
          },
        ],
      },
    ],
    units: ['US1928.fam-absent'],
  },
  {
    id: 'prayer-55-for-those-who-live-alone',
    title: 'For Those Who Live Alone',
    opens: ['almighty god whose son had'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote:
          'This is a new collect drafted by the Rev. Dr. Paul E. Langpaap.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['to lay his head'],
        references: [
          {
            verses: 'Matt 8:20',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1979.pt-those-who-live-alone',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1979.pt-those-who-live-alone'],
  },
  {
    id: 'prayer-56-for-the-elderly',
    title: 'For the Elderly',
    opens: ['look with mercy o god'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote:
          'Charles W. F. Smith and Ivy Watkins Smith composed this new prayer.',
        work: 'hatchett',
      },
    ],
  },
  {
    id: 'prayer-57-for-those-with-chronic-disease',
    title: 'For Those With Chronic Disease',
    opens: [
      'heavenly father sustainer of our',
      'heavenly father who art the sustainer',
    ],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        ai: 'This is a longer form of a prayer for a sick person in the American Prayer Book of 1928.',
        quotes: [
          {
            text: 'The collect is an emended and amplified version of the prayer “For the Recovery of a Sick Person” printed among the additional prayers in the 1928 edition',
            work: 'hatchett',
          },
        ],
      },
    ],
  },
  {
    id: 'prayer-58-for-a-person-in-trouble-or-bereavement',
    title: 'For a Person in Trouble or Bereavement',
    opens: ['o merciful father you have', 'o merciful father who hath'],
    books: [
      { name: '1928', work: 'bcp1928prayers' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        quote:
          'This is one of the occasional prayers introduced in the revision of 1789.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['the children of men'],
        references: [
          {
            verses: 'Lam 3:33',
            credits: [
              { work: 'shepherd', place: 'on Prayer Book pp. 44-45' },
              { work: 'hatchett', place: 'p. 567' },
            ],
          },
        ],
      },
      {
        after: ['and give him peace'],
        references: [
          {
            verses: 'Num 6:26',
            credits: [
              { work: 'shepherd', place: 'on Prayer Book pp. 44-45' },
              { work: 'hatchett', place: 'p. 567' },
            ],
          },
        ],
      },
    ],
    units: ['US1928.pt-person-under-affliction'],
  },
  {
    id: 'prayer-59-for-the-discouraged-and-downcast',
    title: 'For the Discouraged and Downcast',
    opens: ['o god almighty and merciful'],
    books: [{ name: '1928', work: 'bcp1928family' }],
    origin: [
      {
        ai: 'This prayer was first published among proposals for the revision of 1892, and was added to the American Prayer Book in 1928. It is thought to be by Frederick Dan Huntington or William Reed Huntington.',
        quotes: [
          {
            text: 'A prayer “For all Poor, Homeless, and Neglected Folk,” first published among the proposals for the revision of 1892 in The Book Annexed, was added to the 1928 Book. Frederick Dan Huntington or William Reed Huntington is thought to be the author.',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['the brokenhearted', 'broken in heart'],
        references: [
          {
            verses: 'Ps 147:3',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1928.fam-poor-and-neglected',
              },
            ],
          },
        ],
      },
      {
        after: ['multitude of your poor', 'congregation of thy poor'],
        references: [
          {
            verses: 'Ps 74:19',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1928.fam-poor-and-neglected',
              },
            ],
          },
        ],
      },
      {
        after: ['save them from despair'],
        references: [
          {
            verses: '2 Cor 4:8',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1928.fam-poor-and-neglected',
              },
            ],
          },
        ],
      },
      {
        after: ['our sakes became poor'],
        references: [
          {
            verses: '2 Cor 8:9',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1928.fam-poor-and-neglected',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1928.fam-poor-and-neglected'],
  },
  {
    id: 'prayer-60-for-prisoners',
    title: 'For Prisoners',
    opens: ['o god you forgive when', 'o god who sparest when'],
    books: [{ name: '1928', work: 'bcp1928prayers' }],
    origin: [
      {
        quote:
          'The American Prayer Book from 1789 to 1928 had ‘A Form of Prayer for the Visitation of Prisoners,’ from which this prayer derives.',
        work: 'shepherd',
      },
    ],
    phrases: [
      {
        after: ['wrath you remember mercy', 'thy wrath rememberest mercy'],
        references: [
          {
            verses: 'Hab 3:2',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1928.pt-prisoners',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1928.pt-prisoners'],
  },
  {
    id: 'prayer-63-for-those-in-bondage-to-addiction',
    title: 'For Those in Bondage to Addiction',
    opens: ['o blessed lord you ministered', 'o blessed lord who didst'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote:
          'This new prayer was drafted by the Rev. Dr. Charles W. F. Smith.',
        work: 'hatchett',
      },
    ],
  },
  {
    id: 'prayer-65-for-families',
    title: 'For Families',
    opens: [
      'almighty god our heavenly father you',
      'almighty god our heavenly father who settest',
    ],
    books: [
      { name: '1928', work: 'bcp1928family' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        quote:
          'Frederick Dan Huntington, bishop of Central New York (1869–1904), wrote this prayer. Although included in The Book Annexed (1883), it was not added to the 1892 revision.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['the solitary in families'],
        references: [
          {
            verses: 'Ps 68:6',
            credits: [{ work: 'hatchett', place: 'p. 565' }],
          },
        ],
      },
      {
        after: ['every root of bitterness'],
        references: [
          {
            verses: 'Heb 12:15',
            credits: [{ work: 'hatchett', place: 'p. 565' }],
          },
        ],
      },
      {
        after: ['desire of vainglory'],
        references: [
          {
            verses: 'Gal 5:26',
            credits: [{ work: 'hatchett', place: 'p. 565' }],
          },
        ],
      },
      {
        after: ['patience and true godliness', 'patience and godliness'],
        references: [
          {
            verses: '2 Pet 1:5-6',
            credits: [{ work: 'hatchett', place: 'p. 565' }],
          },
        ],
      },
      {
        after: ['been made one flesh'],
        references: [
          {
            verses: 'Gen 2:24',
            credits: [{ work: 'hatchett', place: 'p. 565' }],
          },
        ],
      },
      {
        after: ['children to their parents', 'children to the fathers'],
        references: [
          {
            verses: 'Mal 4:6',
            credits: [{ work: 'hatchett', place: 'p. 565' }],
          },
        ],
      },
      {
        after: ['evermore kindly affectioned'],
        references: [
          {
            verses: 'Rom 12:10',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, matched by wording',
                unit: 'US1979.fam-families-of-the-land',
              },
            ],
          },
        ],
      },
    ],
    units: [
      'US1928.fam-families-of-the-land',
      'US1979.fam-families-of-the-land',
    ],
  },
  {
    id: 'prayer-66-for-the-care-of-children',
    title: 'For the Care of Children',
    opens: [
      'almighty god heavenly father you',
      'almighty god heavenly father who',
    ],
    books: [
      { name: '1928', work: 'bcp1928family' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        quote:
          'The Rev. Dr. John W. Suter, Jr., wrote the original form of this prayer which first entered the Prayer Book in 1928. It was based upon a much longer prayer written by the Rev. William Austin Smith.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['and of good report'],
        references: [
          {
            verses: 'Phil 4:8',
            credits: [{ work: 'hatchett', place: 'p. 565' }],
          },
        ],
      },
    ],
    units: ['US1928.fam-children'],
  },
  {
    id: 'prayer-67-for-a-birthday',
    title: 'For a Birthday',
    opens: ['o god our times are'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote: 'This new prayer was written by the Rev. Dr. Charles P. Price.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['are in your hand', 'are in thy hand'],
        references: [
          {
            verses: 'Ps 31:15',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1979.pt-birthday',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1979.pt-birthday'],
  },
  {
    id: 'prayer-68-for-a-child-or-for-a-birthday',
    title: 'For a Child, or for a Birthday',
    opens: [
      'watch over your child n o lord as his days increase bless him and guide him and keep him unspotted from the world strengthen him when he stands comfort him when discouraged or sorrowful raise him up if he falls',
      'watch over thy child n o lord as his days increase bless him and guide him and keep him unspotted from the world strengthen him when he stands comfort him when discouraged or sorrowful raise him up if he fall',
    ],
    books: [
      { name: '1928', work: 'bcp1928family' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        quote:
          'This is an abbreviated version of the Groton School Graduates’ Prayer, written by William Amory Gardner, one of the three original members of the faculty.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: [
          'peace which passes understanding',
          'peace which passeth understanding',
        ],
        references: [
          {
            verses: 'Phil 4:7',
            credits: [{ work: 'hatchett', place: 'p. 566' }],
          },
        ],
      },
    ],
    units: ['US1928.fam-birthday'],
  },
  {
    id: 'prayer-73-a-prayer-of-self-dedication',
    title: 'A Prayer of Self-Dedication',
    opens: ['almighty and eternal god so'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote:
          'William Temple, Archbishop of Canterbury (1942–1944), wrote this prayer which is new to the 1979 Book.',
        work: 'hatchett',
      },
    ],
  },
  {
    id: 'prayer-76-for-guidance',
    title: 'For Guidance',
    opens: [
      'go before us o lord in all our doings with your most gracious favor and further us with your continual help that in all our works begun continued and ended in you we may glorify your holy name and finally',
      'prevent us o lord in all our doings with thy most gracious favor and further us with thy continual help that in all our works begun continued and ended in thee we may glorify thy holy name and finally by',
    ],
    books: [
      { name: '1662', work: 'bcp1662' },
      { name: '1928', work: 'bcp1928prayers' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        ai: 'This prayer comes from the Gregorian Sacramentary, a book of the priest’s prayers that, in its original form, Pope Hadrian sent from Rome to Charlemagne at the end of the eighth century.',
        quotes: [
          {
            text: 'For God’s continual help. From the Sacramentary of Gregory.',
            work: 'daniel',
            leaf: 346,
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
    phrases: [
      {
        after: ['most gracious favor'],
        references: [
          {
            verses:
              'cf. Ps 21:3; 59:10; 79:8; Ex 33:14-16; Is 52:12; Song 1:4; John 10:4; Job 8:5, 7',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['continual help'],
        references: [
          {
            verses: 'cf. Ps 27:9; 36:10; 77:20; Jer 10:23; Prov 20:24; Col 4:2',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['ended in you', 'ended in thee'],
        references: [
          {
            verses:
              'cf. Prov 3:6; 16:3; Ps 37:5, 23; 90:17; 138:8; Is 26:12; John 15:8-9; Rom 11:36; Phil 1:6; Heb 3:14; 12:3',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['glorify your holy name', 'glorify thy holy name'],
        references: [
          { verses: 'cf. 1 Cor 10:31; 1 Pet 4:11', credits: [SPCK] },
        ],
      },
      {
        after: ['obtain everlasting life'],
        references: [
          {
            verses:
              'cf. Rom 6:22; 5:15-21; 1 Pet 1:9; John 1:4; 3:36; 1 Thess 5:10',
            credits: [SPCK],
          },
        ],
      },
    ],
    further: [{ work: 'goulburn2', leaf: 433 }],
  },
  {
    id: 'prayer-77-for-guidance',
    title: 'For Guidance',
    opens: ['o god by whom the'],
    books: [
      { name: '1928', work: 'bcp1928family' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        ai: 'William Bright wrote this in imitation of the ancient collects.',
        quotes: [
          {
            text: 'I venture to place here, by themselves, a few Collects constructed in imitation of the ancient model.',
            work: 'bright',
            leaf: 255,
          },
        ],
      },
    ],
    texts: [
      {
        label: 'Bright’s text',
        work: 'bright',
        leaf: 256,
        text: 'For Guidance. O God, by Whom the meek are guided in judgment, and light riseth up in darkness for the godly; grant us, in all our doubts and uncertainties, the grace to ask what Thou wouldest have us to do; that the Spirit of wisdom may save us from all false choices, and that in Thy light we may see light, and in Thy straight path may not stumble; through Jesus Christ our Lord.',
      },
    ],
    phrases: [
      {
        after: ['are guided in judgment'],
        references: [
          {
            verses: 'Ps 25:9',
            credits: [{ work: 'hatchett', place: 'p. 568' }],
          },
        ],
      },
      {
        after: ['darkness for the godly'],
        references: [
          {
            verses: 'Ps 112:4',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1928.fam-guidance',
              },
            ],
          },
        ],
      },
      {
        after: ['the spirit of wisdom'],
        references: [
          {
            verses: 'Is 11:2',
            credits: [{ work: 'hatchett', place: 'p. 568' }],
          },
        ],
      },
      {
        after: ['we may see light'],
        references: [
          {
            verses: 'Ps 36:9',
            credits: [{ work: 'hatchett', place: 'p. 568' }],
          },
        ],
      },
      {
        after: ['we may not stumble'],
        references: [
          {
            verses: 'Jer 31:9',
            credits: [{ work: 'hatchett', place: 'p. 568' }],
          },
        ],
      },
    ],
    units: ['US1928.fam-guidance'],
  },
  {
    id: 'prayer-80-for-trustfulness-in-times-of-worry-and-anxiety',
    title: 'For Trustfulness in Times of Worry and Anxiety',
    opens: ['most loving father you will', 'and anxiety most loving father'],
    books: [
      { name: '1928', work: 'bcp1928family' },
      { name: '1979', work: 'bcp1979collects' },
    ],
    origin: [
      {
        ai: 'William Bright wrote this prayer. It is printed in his “Ancient Collects” (1862).',
        quotes: [
          {
            text: 'This original collect by William Bright is printed in the appendix to his Ancient Collects [1862] (pp. 234–235). … In the preamble are biblical allusions to 1 Timothy 2:1, Philippians 3:8, and 1 Peter 5:7.',
            work: 'hatchett',
          },
        ],
      },
    ],
    texts: [
      {
        label: 'Bright’s text',
        work: 'bright',
        leaf: 256,
        text: 'For Cheerfulness. O most loving Father, Who willest us to give thanks for all things, to dread nothing but the loss of Thee, and to cast all our care on Thee Who carest for us; preserve us from faithless fears and worldly anxieties, and grant that no clouds of this mortal life may hide from us the light of that Love which is immortal, and which Thou hast manifested unto us in Thy Son, Jesus Christ our Lord.',
      },
    ],
    phrases: [
      {
        after: ['thanks for all things'],
        references: [
          { verses: 'cf. 1 Tim 2:1', credits: [{ work: 'hatchett' }] },
        ],
      },
      {
        after: ['the loss of you', 'the loss of thee'],
        references: [
          { verses: 'cf. Phil 3:8', credits: [{ work: 'hatchett' }] },
        ],
      },
      {
        after: ['who cares for us', 'who carest for us'],
        references: [{ verses: '1 Pet 5:7', credits: [{ work: 'hatchett' }] }],
      },
    ],
    units: ['US1928.fam-trustfulness'],
  },
  {
    id: 'prayer-82-for-quiet-confidence',
    title: 'For Quiet Confidence',
    opens: [
      'o god of peace who hast taught us that in returning and rest we shall be saved in quietness and in confidence shall be our strength by the might of thy spirit lift us we pray thee to thy presence',
    ],
    books: [
      { name: '1928', work: 'bcp1928family' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        quote:
          'The Rev. Dr. John W. Suter, Jr., composed this prayer which was published in A Book of Collects (1919) and added to the 1928 Prayer Book.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['shall be our strength'],
        references: [
          {
            verses: 'Is 30:15',
            credits: [{ work: 'hatchett', place: 'p. 568' }],
          },
        ],
      },
      {
        after: ['that thou art god'],
        references: [
          {
            verses: 'Ps 46:10',
            credits: [{ work: 'hatchett', place: 'p. 568' }],
          },
        ],
      },
    ],
    units: ['US1928.fam-quiet-confidence'],
  },
  {
    id: 'prayer-83-in-the-morning',
    title: 'In the Morning',
    opens: ['almighty god you alone gave', 'almighty god who alone gavest'],
    books: [{ name: '1928', work: 'bcp1928family' }],
    origin: [
      {
        ai: 'Rowland Williams (1817–70), a theologian and Biblical scholar of the Church of England, wrote this prayer. It is an expanded paraphrase of the collect for the Fourth Sunday after Trinity.',
        quotes: [
          {
            text: 'The second prayer (slightly revised) is by the Rev. Dr. Rowland Williams (1817–70), a distinguished theologian and Biblical scholar of the Church of England. It appeared in a collection of his devotions published by his widow two years after his death, and entitled Psalms and Litanies, Counsels and Collects, for Devout Persons. This prayer is an expanded paraphrase of the Collect for the Fourth Sunday after Trinity.',
            work: 'shepherd',
          },
        ],
      },
    ],
  },
  {
    id: 'prayer-84-grace-at-meals',
    title: 'Grace at Meals',
    opens: ['blessed are you o lord', 'blessed art thou o lord'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        ai: 'This blessing is adapted from the Jewish Authorized Daily Prayer Book.',
        quotes: [
          {
            text: 'The third of these four forms is adapted from the Jewish Authorized Daily Prayer Book.',
            work: 'hatchett',
          },
        ],
      },
    ],
  },
  {
    id: 'prayer-85-in-the-evening',
    title: 'In the Evening',
    opens: [
      'o lord support us all the day long through this troublefilled life until the shadows lengthen and the evening comes and the busy world is hushed and the fever of life is over and our work is done then in',
      'o lord support us all the day long through this troublous life until the shadows lengthen and the evening comes and the busy world is hushed and the fever of life is over and our work is done then in',
    ],
    books: [
      { name: '1928', work: 'bcp1928family' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        quote:
          'Cardinal Newman’s beautiful prayer beginning, “O Lord, support us all the day long, until the shadows lengthen and the evening comes,” etc., finds a place',
        work: 'chorley8',
      },
    ],
  },
  {
    id: 'prayer-87-for-participation-in-the-peace-of-god',
    title: 'For Participation in the Peace of God',
    opens: ['lord make me an instrument'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        ai: 'The author of this prayer is not known. It cannot be traced back earlier than the twentieth century.',
        quotes: [
          {
            text: 'This prayer, by an unknown author, cannot be traced back earlier than the present century.',
            work: 'hatchett',
          },
        ],
      },
    ],
  },
  {
    id: 'prayer-100-for-the-answering-of-prayer',
    title: 'For the Answering of Prayer',
    opens: ['almighty god you have promised', 'almighty god who hast promised'],
    books: [
      { name: '1662', work: 'bcp1662' },
      { name: '1928', work: 'bcp1928prayers' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        quote: 'For a merciful answer to our prayers. Composed in 1549.',
        work: 'daniel',
        leaf: 347,
      },
    ],
    phrases: [
      {
        after: ['name of your son', 'name of thy son', 'thy sons name'],
        references: [
          {
            verses:
              'cf. Matt 7:7; John 6:27; 16:23, 26-27; Eph 2:18; Heb 10:19-22; James 4:8; Zech 13:9; John 6:45',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['supplications to you', 'supplications unto thee'],
        references: [
          {
            verses: 'Ps 17:6',
            credits: [SPCK, { work: 'bailey1', place: 'p. 341', leaf: 378 }],
          },
          { verses: 'Ps 88:1-2', credits: [SPCK] },
          {
            verses: 'cf. 1 Kings 8:59',
            credits: [
              SPCK,
              { work: 'bailey1', place: 'p. 341', leaf: 378 },
              { work: 'blunt1871', place: 'p. 196', leaf: 343 },
            ],
          },
          {
            verses:
              'cf. Ps 34:15, 17; 116:1-2; Dan 9:19; John 9:31; 2 Kings 19:16; Neh 1:11',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['jesus christ our lord'],
        references: [
          {
            verses:
              '1 John 5:14-15; cf. Ps 23:1-5; 50:15; 72:18-19; 102:1; 107:6; 115:17-18; 146:9; Prov 10:24; Is 44:23; Matt 21:22; Eph 1:3; James 1:5-6; 5:15-16; 1 John 3:21-22',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.almighty-god-who-hast-promised-to-hear'],
  },
  {
    id: 'prayer-102-on-sundays',
    title: 'On Sundays',
    opens: ['o god you make us', 'o god who makest us'],
    books: [
      { name: '1928', work: 'bcp1928family' },
      { name: '1979', work: 'bcp1979' },
    ],
    origin: [
      {
        ai: 'William Bright wrote this in imitation of the ancient collects.',
        quotes: [
          {
            text: 'I venture to place here, by themselves, a few Collects constructed in imitation of the ancient model.',
            work: 'bright',
            leaf: 255,
          },
        ],
      },
    ],
    texts: [
      {
        label: 'Bright’s text',
        work: 'bright',
        leaf: 255,
        text: 'Sunday Morning. O God, Who makest us glad with the weekly remembrance of the glorious Resurrection of Thy Son our Lord; vouchsafe us this day such a blessing through Thy worship, that the days which follow it may be spent in Thy favour; through the same Jesus Christ our Lord.',
      },
    ],
  },
  {
    id: 'prayer-104-before-receiving-communion',
    title: 'Before Receiving Communion',
    opens: ['be present be present o'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        ai: 'This prayer comes from the old Mozarabic liturgy. The Church of South India included it in its Book of Common Worship.',
        quotes: [
          {
            text: 'The Book of Common Worship of the Church of South India included this prayer which comes from the old Mozarabic liturgy.',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['the breaking of bread'],
        references: [
          {
            verses: 'Luke 24:35',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1979.pt-before-receiving-communion',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1979.pt-before-receiving-communion'],
  },
  {
    id: 'prayer-105-after-receiving-communion',
    title: 'After Receiving Communion',
    opens: ['o lord jesus christ in this', 'o lord jesus christ who in a'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote:
          'The collect is a revised version of the one composed by Thomas Aquinas for the new feast of Corpus Christi recently instituted. The Scottish revision of 1929 was the first Anglican Prayer Book to include it, as “An Additional Collect for Maundy Thursday.”',
        work: 'hatchett',
      },
    ],
  },
  {
    id: 'prayer-108-after-public-worship',
    title: 'After Public Worship',
    opens: [
      'grant almighty god that the',
      'grant we beseech thee almighty god that the',
    ],
    books: [
      { name: '1662', work: 'bcp1662' },
      { name: '1928', work: 'bcp1928prayers' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        quote: 'For a blessing on what we have heard. Composed in 1549.',
        work: 'daniel',
        leaf: 346,
      },
    ],
    phrases: [
      {
        after: ['with our ears'],
        references: [
          {
            verses:
              'Ps 44:1; cf. Ps 95:7-8; Ezek 33:31-33; Mark 4:24; 2 Tim 3:16',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['grafted in our hearts', 'grafted inwardly in our hearts'],
        references: [
          {
            verses:
              'cf. James 1:21-22; Jer 31:33; Ps 119:36; 1 Kings 8:57-58; 1 Cor 3:6',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['a righteous life', 'fruit of good living'],
        references: [
          {
            verses:
              'Luke 8:15, 21; John 15:2, 8; Col 1:5-6, 9-10; cf. Eph 1:4; 5:9; Phil 1:11, 27; 2:14-16; 4:9; Tit 2:13-14; 3:8; Heb 10:24; Ps 19:11',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['praise of your name', 'praise of thy name'],
        references: [{ verses: 'cf. 1 Tim 1:17', credits: [SPCK] }],
      },
    ],
  },
  {
    id: 'prayer-111-for-an-anniversary-of-one-departed',
    title: 'For an Anniversary of One Departed',
    opens: ['almighty god we remember this'],
    books: [
      { name: '1928', work: 'bcp1928family' },
      { name: '1979', work: 'bcp1979collects' },
    ],
    origin: [
      {
        quote:
          'The whole collect is an adaptation of one written by Bishop Charles Lewis Slattery and printed in 1917 in the leaflet of Grace Church, New York, where he was then rector, under the caption “For Our Warriors.”',
        work: 'hatchett',
      },
    ],
  },
  {
    id: 'prayer-113-the-communion-of-saints',
    title: 'The Communion of Saints',
    opens: ['o eternal lord god you', 'o eternal lord god who'],
    books: [{ name: '1979', work: 'bcp1979collects' }],
    origin: [
      {
        quote:
          'The prayer is a slightly revised form of one adapted by Bishop John Wordsworth of Salisbury from Words to Take with Us by W. E. Scudamore.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['all souls in life'],
        references: [
          {
            verses: 'Ps 66:9',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1928.collect-at-the-burial-of-the-dead',
              },
            ],
          },
        ],
      },
      {
        after: ['whole church in paradise'],
        references: [
          {
            verses: 'cf. Luke 23:43',
            credits: [
              { work: 'shepherd', place: 'on Prayer Book pp. 268-269' },
            ],
          },
        ],
      },
      {
        after: ['of your unending joy', 'of thine unending joy'],
        references: [
          {
            verses: 'Matt 25:21',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1928.collect-at-the-burial-of-the-dead',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1928.collect-at-the-burial-of-the-dead'],
  },
  {
    id: 'prayer-116-a-litany-of-thanksgiving',
    title: 'A Litany of Thanksgiving',
    opens: ['let us give thanks to'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote:
          'This new litany, drafted by the Rev. Dr. Massey H. Shepherd, Jr.',
        work: 'hatchett',
      },
    ],
  },
  {
    id: 'prayer-117-a-thanksgiving-prayer',
    title: 'A Thanksgiving Prayer',
    opens: ['accept o lord our thanks'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote: 'This is a new prayer drafted by the Rev. Dr. Charles P. Price.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['you in all things', 'thee in all things'],
        references: [
          {
            verses: '1 Thess 5:18',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1979.pt-general-thanksgiving',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1979.pt-general-thanksgiving'],
  },
  {
    id: 'prayer-118-for-the-mission-of-the-church',
    title: 'For the Mission of the Church',
    opens: ['almighty god you sent your', 'almighty god who didst send'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote:
          'Caroline Rose (Mrs. Lawrence) of the drafting committee on prayers and thanksgivings wrote this prayer.',
        work: 'hatchett',
      },
    ],
    phrases: [
      {
        after: ['world to yourself', 'world to thyself'],
        references: [
          {
            verses: '2 Cor 5:19',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1979.pt-thanks-mission-of-the-church',
              },
            ],
          },
        ],
      },
      {
        after: ['power and the glory'],
        references: [
          {
            verses: 'Matt 6:13',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, matched by wording',
                unit: 'US1979.pt-thanks-mission-of-the-church',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1979.pt-thanks-mission-of-the-church'],
  },
  {
    id: 'prayer-119-for-the-harvest',
    title: 'For the Harvest',
    opens: ['most gracious god by whose'],
    books: [
      { name: '1928', work: 'bcp1928prayers' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        ai: 'This prayer comes from “A Form of Prayer and Thanksgiving,” which was a separate service in the American Prayer Book until 1928.',
        quotes: [
          {
            text: 'This prayer comes from ‘A Form of Prayer and Thanksgiving,’ which was printed as a separate Office in the American Book until the 1928 revision. Its content was shortened and revised in 1892.',
            work: 'shepherd',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['drop down the dew'],
        references: [
          {
            verses: 'Prov 3:20',
            credits: [
              { work: 'shepherd', place: 'on Prayer Book p. 50' },
              { work: 'hatchett', place: 'p. 571' },
            ],
          },
        ],
      },
      {
        after: ['seed time and harvest', 'of seedtime and harvest'],
        references: [
          {
            verses: 'Gen 8:22',
            credits: [
              { work: 'shepherd', place: 'on Prayer Book p. 50' },
              { work: 'hatchett', place: 'p. 571' },
            ],
          },
        ],
      },
      {
        after: ['in of its fruits'],
        references: [
          {
            verses: 'Ex 23:10',
            credits: [{ work: 'shepherd', place: 'on Prayer Book p. 50' }],
          },
        ],
      },
      {
        after: ['thee all our days'],
        references: [
          {
            verses:
              'cf. Deut 10:12-13; 1 Chron 29:10-11; Ps 136:3-4, 17, 21-26; Mic 6:8; Luke 1:74-75; Rom 12:1; 1 Tim 1:17; John 15:16; Rom 13:14',
            credits: [
              {
                work: 'references',
                place: 'Forms of Prayer to be used at Sea',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1928.pt-thanks-fruits-of-the-earth'],
  },
  {
    id: 'prayer-120-for-the-beauty-of-the-earth',
    title: 'For the Beauty of the Earth',
    opens: ['we give you thanks most', 'we give thee thanks most'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote:
          'A new prayer in the 1979 Book, this was written by Caroline Rose.',
        work: 'hatchett',
      },
    ],
  },
  {
    id: 'prayer-121-for-the-diversity-of-races-and-cultures',
    title: 'For the Diversity of Races and Cultures',
    opens: ['o god who created all', 'o god who didst create all peoples'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      { quote: 'Caroline Rose drafted this new prayer.', work: 'hatchett' },
    ],
    phrases: [
      {
        after: ['perfect in our love'],
        references: [
          {
            verses: '1 John 4:12',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1979.pt-thanks-diversity',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1979.pt-thanks-diversity'],
  },
  {
    id: 'prayer-122-for-military-veterans',
    title: 'For Military Veterans',
    opens: ['o judge of the nations'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        quote:
          'A new prayer in the 1979 Prayer Book, this was composed by Caroline Rose.',
        work: 'hatchett',
      },
    ],
  },
  {
    id: 'prayer-123-for-deliverance-from-peril',
    title: 'For Deliverance From Peril',
    opens: ['almighty god our strong tower', 'almighty god who art a'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This is one of the thanksgivings that were added to the Prayer Book after the Hampton Court Conference, by order of King James I.',
        quotes: [
          {
            text: 'some particular thanksgivings were annexed to the Litany, at the revision of the Prayer Book after the Hampton Court Conference, by order of James I. … These were thanksgivings for Rain, for Fair Weather, for Plenty, for Peace and Victory, and for Deliverance from the Plague in two forms.',
            work: 'procter',
            leaf: 455,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['time of trouble'],
        references: [
          { verses: 'Ps 61:2-3', credits: [SPCK] },
          {
            verses: 'Prov 18:10',
            credits: [SPCK, { work: 'bailey1', place: 'p. 111', leaf: 148 }],
          },
          { verses: 'cf. Ps 94:21-22; 32:7; Is 32:2', credits: [SPCK] },
        ],
      },
      {
        after: ['lately surrounded us', 'lately encompassed us'],
        references: [
          {
            verses:
              'cf. 2 Chron 20:28-30; Ps 18:6, 17, 48-50; 21:13; 28:6-8; 98:1; 106:42-43; 140:7; 144:10; 2 Chron 12:7; Ps 118:10-16',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['alone has preserved us', 'alone that hath preserved us'],
        references: [
          {
            verses: 'Ps 124:1-7; cf. Ps 31:19-21; Is 49:24-26',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['jesus christ our lord'],
        references: [
          { verses: 'Is 37:20', credits: [SPCK] },
          {
            verses:
              'cf. Gen 14:20; Ex 15; Josh 1:5; Jud 5; 2 Sam 22; 1 Kings 8:59; 2 Chron 20; Ps 21; 27:9; 36:10; 54; 64:9; 76; 83; 109:26-27; 144; Is 49:26; Lam 3:22-23; Is 46:13',
            credits: [SPCK],
          },
          {
            verses: 'cf. Is 63:1',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book p. 52' },
            ],
          },
          {
            verses: 'cf. Prov 23:11; Ps 24:8',
            credits: [{ work: 'shepherd', place: 'on Prayer Book p. 52' }],
          },
        ],
      },
    ],
    units: ['US1928.pt-thanks-peace-and-deliverance'],
  },
  {
    id: 'prayer-124-for-the-restoration-of-health',
    title: 'For the Restoration of Health',
    opens: ['almighty god and heavenly father we'],
    books: [
      { name: '1928', work: 'bcp1928prayers' },
      { name: '1979', work: 'bcp1979prayers' },
    ],
    origin: [
      {
        ai: 'This is a variant of the thanksgiving in the service for women after childbirth in the American Prayer Book of 1789.',
        quotes: [
          {
            text: 'It was a variant of the thanksgiving in the rite for the Thanksgiving of Women after Child-birth in the 1789 Book',
            work: 'hatchett',
          },
        ],
      },
    ],
  },
  {
    id: 'prayer-125-for-the-saints-and-faithful-departed',
    title: 'For the Saints and Faithful Departed',
    opens: ['we give thanks to you', 'we give thanks to thee'],
    books: [{ name: '1979', work: 'bcp1979prayers' }],
    origin: [
      {
        ai: 'This prayer comes from a liturgy of 1968 by the Consultation on Church Union. It is a revised version of a prayer from the Eucharist of the Taizé community.',
        quotes: [
          {
            text: 'The source of this prayer was the 1968 liturgy of the Consultation on Church Union. It is a revised version of the commemoration of saints in the Eucharist of the Taizé community.',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['many from the dead'],
        references: [
          {
            verses: 'Col 1:18',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, editor’s judgment',
                unit: 'US1979.pt-thanks-saints-and-faithful-departed',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1979.pt-thanks-saints-and-faithful-departed'],
  },
  {
    id: 'prayer-in-time-of-great-sickness-and-mortality',
    title: 'In Time of Great Sickness and Mortality',
    opens: ['o most mighty and merciful'],
    books: [{ name: '1928', work: 'bcp1928prayers' }],
    origin: [
      {
        quote:
          'The Prayer in Time of great Sickness and Mortality, was composed and placed in the Book of 1789',
        work: 'procter',
        leaf: 456,
      },
    ],
    phrases: [
      {
        after: ['unto that heavenly wisdom'],
        references: [
          {
            verses: 'Ps 90:12',
            credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 44-45' }],
          },
        ],
      },
    ],
    units: ['US1928.pt-great-sickness'],
  },
  {
    id: 'prayer-in-the-time-of-any-common-plague-or-sickness',
    title: 'In the Time of any Common Plague or Sickness',
    opens: ['o almighty god who in'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        quote:
          'The Prayer In the time of War and Tumults belongs to 1552, and also that In the time of any common Plague or Sickness. It is probable that all these forms had their origin in the necessities of the time.',
        work: 'procter',
        leaf: 453,
      },
    ],
    phrases: [
      {
        after: ['moses and aaron'],
        references: [
          {
            verses: 'cf. Num 16:49; 25:9; 1 Kings 8:37-39; Ps 78:50; 106:29',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['the rest'],
        references: [
          { verses: 'cf. 2 Sam 24:14-16; 1 Chron 21', credits: [SPCK] },
        ],
      },
      {
        after: ['sickness and mortality'],
        references: [
          {
            verses: 'cf. Ps 39:11; 79:8; 90:7; 142:5-6; Hos 6:1; Ps 38:1-8',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['cease from punishing'],
        references: [
          { verses: 'cf. Num 16:47-48; 2 Sam 24:17-18, 25', credits: [SPCK] },
        ],
      },
      {
        after: ['jesus christ our lord'],
        references: [
          {
            verses:
              'cf. Ex 15:26; 23:25; 2 Chron 7:13-14; Ps 39:10-13; 90:14-15; Joel 2:17-18',
            credits: [SPCK],
          },
        ],
      },
    ],
  },
  {
    id: 'prayer-1-for-the-universal-church',
    title: 'For the Universal Church',
    opens: [
      'o god of unchangeable power and eternal light look favorably on your whole church that wonderful and sacred mystery by the effectual working of your providence carry out in tranquility the plan of salvation let the whole world see and',
      'o god of unchangeable power and eternal light look favorably upon thy whole church that wonderful and sacred mystery and by the tranquil operation of thy providence carry out the work of mans salvation let the whole world see and',
    ],
    books: [{ name: '1979', work: 'bcp1979book' }],
    origin: [
      {
        ai: 'This prayer comes from the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century.',
        quotes: [
          { text: 'Gelasian Sacramentary, A.D. 494.', work: 'chain', leaf: 45 },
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
        work: 'chain',
        leaf: 45,
        text: 'O God of unchangeable power and eternal light, look favourably on Thy whole Church, that wonderful and sacred mystery; and by the tranquil operation of Thy perpetual providence, carry out the work of man’s salvation; let the whole world feel and see that things which were cast down are being raised up, that those which had grown old are being made new, and that all things are returning to perfection; through Him from Whom they took their origin, even Jesus Christ Thy Son our Lord. Amen.',
      },
    ],
  },
  {
    id: 'prayer-11-for-the-local-congregation',
    title: 'For the Local Congregation',
    opens: ['o god the holy spirit', 'o god the holy ghost'],
    books: [{ name: 'Canadian 1918', work: 'canadian', leaf: 119 }],
    origin: [
      {
        quote: 'This prayer was written by Provost Macklem.',
        work: 'armitage',
        leaf: 240,
      },
    ],
  },
  {
    id: 'prayer-17-for-the-mission-of-the-church',
    title: 'For the Mission of the Church',
    opens: [
      'o god our heavenly father you manifested',
      'o god our heavenly father who didst manifest',
    ],
    books: [{ name: 'English 1928', work: 'english1928', leaf: 137 }],
    origin: [
      {
        ai: 'The Upper House of Convocation authorized this prayer, to be used before the Prayer for All Sorts and Conditions of Men.',
        quotes: [
          {
            text: 'The following Collect is authorized by the Upper House of Convocation, and may be used at any time before the Prayer for All Sorts and Conditions of Men.',
            work: 'worcester',
            leaf: 91,
          },
        ],
      },
    ],
  },
  {
    id: 'prayer-18-for-missionary-societies',
    title: 'For Missionary Societies',
    opens: ['lord jesus you commanded us', 'lord jesus who didst command'],
    books: [{ name: 'Canadian 1918', work: 'canadian', leaf: 758 }],
    origin: [
      {
        quote:
          'The prayer for the handmaids of the Church, our missionary societies, was adapted by Dr Thorneloe from a Missionary Service authorized by the Bishops of the Ecclesiastical Province of Canada in 1873.',
        work: 'armitage',
        leaf: 353,
      },
    ],
  },
  {
    id: 'prayer-19-for-all-missionaries',
    title: 'For All Missionaries',
    opens: ['o god you desire that', 'o god who desirest that'],
    books: [{ name: 'Canadian 1918', work: 'canadian', leaf: 117 }],
    origin: [
      {
        quote:
          'The prayer for Missionaries, in what for the need of a better term we call Foreign Missions, is from the Scottish Prayer Book, with the omission of the words “our Saviour” in the address. It was written by Bishop Dowden',
        work: 'armitage',
        leaf: 238,
      },
    ],
  },
  {
    id: 'prayer-31-for-an-election',
    title: 'For an Election',
    opens: ['almighty god to whom we'],
    books: [
      { name: '1979', work: 'bcp1979prayers' },
      { name: 'Canadian 1918', work: 'canadian', leaf: 122 },
    ],
    origin: [
      {
        quote:
          'The Forward Movement publication, Prayers New and Old (edited by Clement W. Welsh), contributed this new prayer.',
        work: 'hatchett',
      },
    ],
  },
  {
    id: 'prayer-36-for-the-prime-minister-of-canada-lieutenant-governors-and-the-premiers-of-the-provinces',
    title:
      'For the Prime Minister of Canada, Lieutenant Governors and the Premiers of the Provinces',
    opens: ['lord of all power and mercy'],
    books: [{ name: 'Canadian 1918', work: 'canadian', leaf: 83 }],
    origin: [
      {
        quote:
          'The original was taken from a Manual in use in the Diocese of Fredericton, but it was amended in several particulars by the Committee.',
        work: 'armitage',
        leaf: 201,
      },
    ],
  },
  {
    id: 'prayer-46-for-commerce-and-industry',
    title: 'For Commerce and Industry',
    opens: ['o lord jesus christ in your', 'o lord jesus christ who in thy'],
    books: [{ name: '1979', work: 'bcp1979book' }],
    origin: [
      {
        ai: 'This prayer is modeled on one “For Industry” in the Canadian Prayer Book.',
        quotes: [
          {
            text: 'The second collect, “For commerce and industry,” is modeled after the occasional prayer “For Industry” in the Canadian Prayer Book.',
            work: 'hatchett',
          },
        ],
      },
    ],
  },
  {
    id: 'prayer-50-for-the-medical-professions',
    title: 'For the Medical Professions',
    opens: ['almighty god whose blessed son jesus'],
    books: [
      { name: 'Canadian 1918', work: 'canadian', leaf: 125 },
      { name: 'English 1928', work: 'english1928', leaf: 146 },
    ],
    origin: [
      {
        ai: 'Except for one line, this is the same as a prayer for hospitals in the Scottish Prayer Book, written by Bishop Dowden.',
        quotes: [
          {
            text: 'There follows a prayer for Hospitals, which, with the change of a single line, is the same as the one in the Scottish Prayer Book, written by Bishop Dowden.',
            work: 'armitage',
            leaf: 249,
          },
        ],
      },
    ],
  },
  {
    id: 'prayer-61-for-the-recovery-of-a-sick-person',
    title: 'For the Recovery of a Sick Person',
    opens: ['almighty and immortal god giver', 'almighty and immortal god the'],
    books: [{ name: 'Canadian 1918', work: 'canadian', leaf: 126 }],
    origin: [
      {
        quote:
          'The prayer for the recovery of a sick person was written by Bishop Dowden, is taken from the Scottish Prayer Book',
        work: 'armitage',
        leaf: 249,
      },
    ],
  },
  {
    id: 'prayer-69-for-a-marriage-or-anniversary',
    title: 'For a Marriage or Anniversary',
    opens: ['o god you have so', 'o god who hast so'],
    books: [
      { name: '1928', work: 'bcp1928marriage' },
      { name: '1979', work: 'bcp1979book' },
    ],
    origin: [
      {
        ai: 'This is a slightly revised form of a prayer first used in the American Prayer Book of 1928. It was based in part on a prayer in the English Prayer Books.',
        quotes: [
          {
            text: 'The second prayer is a slightly revised form of one which was first used in the 1928 Book. It was based in part on a prayer in the English Books which the 1789 American Book had omitted.',
            work: 'hatchett',
          },
        ],
      },
    ],
  },
  {
    id: 'prayer-70-for-inner-renewal-through-the-word',
    title: 'For Inner Renewal Through the Word',
    opens: ['gracious god and most merciful'],
    origin: [
      {
        ai: 'This prayer is printed facing the title page of a Bible published in London in 1575. Some have said that Beza wrote it, but there is no reliable evidence for him or for anyone else.',
        quotes: [
          {
            text: 'The lines are printed on the page facing the Titlepage of an Edition of the Bible pub. by C. Barker, in London, in 1575',
            work: 'julian',
            leaf: 1539,
          },
          {
            text: 'We have seen these lines, including the prayer, attributed to Beza. … Not having any reliable evidence either for Beza or for any other writer, we must therefore give these lines and the prayer as Anon.',
            work: 'julian',
            leaf: 1539,
          },
        ],
      },
    ],
    texts: [
      {
        label: 'The prayer in the old Bible',
        work: 'julian',
        leaf: 1539,
        text: 'O Gracious God and most mercifull Father, which hast vouchsafed us the rich and precious jewell of thy holy word, assist us with thy Spirit, that it may be written in our hearts to our everlasting comfort, to reform us, to renew us according to thine owne Image, to build us up, and edifie us into the perfect building of thy Christ, Sanctifying and encreasing in us all heavenly vertues. Graunt this, O heavenly Father, for Jesus Christ’s sake. Amen.',
      },
    ],
  },
  {
    id: 'prayer-72-for-knowing-and-loving-god',
    title: 'For Knowing and Loving God',
    opens: ['o god the light of', 'o god who art the light'],
    origin: [
      {
        ai: 'This prayer comes from the Gelasian Sacramentary, a book of the priest’s prayers that shows the Roman services as they were used in Gaul (now France) at the beginning of the eighth century.',
        quotes: [
          { text: 'Gelasian Sacramentary, A.D. 494.', work: 'chain', leaf: 71 },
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
        work: 'chain',
        leaf: 71,
        text: 'O Thou, Who art the Light of the minds that know Thee, the Life of the souls that love Thee, and the Strength of the thoughts that seek Thee; help us so to know Thee, that we may truly love Thee, so to love Thee that we may fully serve Thee, Whose service is perfect freedom; through Jesus Christ our Lord. Amen.',
      },
    ],
  },
  {
    id: 'prayer-78-to-please-god-rather-than-men',
    title: 'To Please God Rather Than Men',
    opens: ['our god in whom we'],
    origin: [
      {
        quote:
          'The treatise ‘Of the Imitation of Christ’ appears to have been originally written in Latin early in the fifteenth century. … The most probable author … is Thomas Haemmerlein, known also as Thomas à Kempis, from his native town of Kempen, near the Rhine',
        work: 'harvard',
        leaf: 215,
      },
    ],
    texts: [
      {
        label: 'Kempis’s text',
        work: 'kempis',
        leaf: 124,
        text: 'Regard not much who is with thee, nor who is against thee, but be this thy greatest study, that God may be with thee. In everything that thou dost have a good conscience, and He shall well defend thee.',
      },
    ],
  },
  {
    id: 'prayer-81-for-help-to-bear-bereavement',
    title: 'For Help to Bear Bereavement',
    opens: ['heavenly father help us to', 'o heavenly father help us'],
    books: [{ name: 'Canadian 1918', work: 'canadian', leaf: 129 }],
    origin: [
      {
        ai: 'The Rev. W. B. Parrott suggested this prayer at the General Synod.',
        quotes: [
          {
            text: 'The Rev. W. B. Parrott, on the floor of General Synod, suggested the following prayer, and offered a resolution for its approval',
            work: 'armitage',
            leaf: 255,
          },
        ],
      },
    ],
  },
  {
    id: 'prayer-89-for-seeking-god',
    title: 'For Seeking God',
    opens: ['teach me to seek you', 'teach me to seek thee'],
    origin: [
      {
        quote:
          'I have written the following treatise, in the person of one who strives to lift his mind to the contemplation of God, and seeks to understand what he believes.',
        work: 'proslogium',
        leaf: 43,
      },
    ],
    texts: [
      {
        label: 'Anselm’s text',
        work: 'anselm',
        leaf: 302,
        text: 'Teach me to seek Thee; and when I seek, show Thyself; for I can neither seek Thee unless Thou teach me, nor find Thee unless Thou show Thyself to me. Let me seek Thee by desiring, and desire Thee in seeking; let me find Thee by loving, and love Thee in finding.',
      },
    ],
  },
  {
    id: 'prayer-92-for-satisfaction-in-christ',
    title: 'For Satisfaction in Christ',
    opens: ['o god of your goodness', 'o god of thy goodness'],
    origin: [
      {
        ai: 'This comes from the “Revelation of Love” that was shown to a woman on 13 May 1373. Very little is known of her life.',
        quotes: [
          {
            text: 'Very little is known of the outer life of the woman that nearly five hundred years ago left us this book.',
            work: 'norwich',
            leaf: 25,
          },
          {
            text: 'on the 13th day of May, 1373, the Revelation of Love was shewed to her, “a simple creature, unlettered”',
            work: 'norwich',
            leaf: 26,
          },
        ],
      },
    ],
    texts: [
      {
        label: 'Julian’s text',
        work: 'norwich',
        leaf: 99,
        text: 'God, of Thy Goodness, give me Thyself: for Thou art enough to me, and I may nothing ask that is less that may be full worship to Thee; and if I ask anything that is less, ever me wanteth,—but only in Thee I have all.',
      },
    ],
  },
  {
    id: 'prayer-93-a-covenant-prayer',
    title: 'A Covenant Prayer',
    opens: ['i am no longer my'],
    origin: [
      {
        quote:
          'I mentioned to the congregation another means of increasing serious religion, which had been frequently practised by our forefathers and attended with eminent blessing, namely, the joining in a covenant to serve God with all our heart and with all our soul. … After I had recited the tenor of the covenant proposed, in the words of that blessed man, Richard Alleine, all the people stood up, in testimony of assent, to the number of about eighteen hundred persons.',
        work: 'wesleyjournal',
        leaf: 141,
      },
    ],
    texts: [
      {
        label: 'Wesley’s text',
        work: 'wesley',
        leaf: 15,
        text: 'I put myself wholly into thy hands: put me to what thou wilt, rank me with whom thou wilt; put me to doing, put me to suffering, let me be employed for thee, or laid aside for thee, exalted for thee, or trodden under foot for thee; let me be full, let me be empty, let me have all things, let me have nothing, I freely and heartily resign all to thy pleasure and disposal.',
      },
      {
        label: 'Wesley’s text, at the end',
        work: 'wesley',
        leaf: 24,
        text: 'O dreadful Jehovah, the Lord God Omnipotent, Father, Son, and Holy Ghost, Thou art now become my Covenant-Friend, and I through thy infinite grace, am become thy Covenant-Servant. Amen. So be it. And the Covenant which I have made on earth, let it be ratified in heaven.',
      },
    ],
  },
  {
    id: 'prayer-94-for-a-virtuous-heart',
    title: 'For a Virtuous Heart',
    opens: ['give me o lord a'],
    origin: [
      {
        ai: 'This prayer is attributed to Saint Thomas Aquinas (1225–1274).',
        quotes: [
          {
            text: 'St. Thomas Aquinas (1225–1274).',
            work: 'tileston',
            leaf: 65,
          },
        ],
      },
    ],
    texts: [
      {
        label: 'The prayer in English',
        work: 'tileston',
        leaf: 65,
        text: 'Give me, O Lord, a steadfast heart, which no unworthy affection may drag downwards; give me an unconquered heart, which no tribulation can wear out; give me an upright heart, which no unworthy purpose may tempt aside. Bestow upon me also, O Lord my God, understanding to know Thee, diligence to seek Thee, wisdom to find Thee, and a faithfulness that may finally embrace Thee.—Amen.',
      },
    ],
  },
  {
    id: 'prayer-96-for-union-with-christ-anima-christi',
    title: 'For Union With Christ (Anima Christi)',
    opens: ['soul of christ sanctify me'],
    origin: [
      {
        ai: 'This prayer, the “Anima Christi,” is at least as old as the fourteenth century.',
        quotes: [
          {
            text: 'The Anima Christi is at least of the xivth century. Harl. MS. 1260 f. 158, of about 1370, and later books note that an indulgence was attached to the saying of it at the Elevation, by John XXII who died in 1334.',
            work: 'andrewes',
            leaf: 390,
          },
        ],
      },
    ],
    texts: [
      {
        label: 'An earlier English text',
        work: 'treasury',
        leaf: 21,
        text: 'Soul of Christ, sanctify me! Body of Christ, save me! Blood of Christ, inebriate me! Water from the Side of Christ, wash me! Passion of Christ, strengthen me! O Good Jesu, hear me! Within Thy Wounds hide me! Suffer me not to be separated from Thee! From the malicious enemy defend me! In the hour of my death, call me, And bid me come to Thee; That with Thy Saints I may praise Thee For ever and ever. Amen.',
      },
    ],
  },
  {
    id: 'prayer-98-for-the-acceptance-of-prayer',
    title: 'For the Acceptance of Prayer',
    opens: [
      'heavenly father you have promised',
      'o heavenly father who hast promised',
    ],
    books: [{ name: '1979', work: 'bcp1979book' }],
    origin: [
      {
        quote:
          'The contemporary adaptation was made for An Order of Worship prepared and recommended for experimental use by the commission on worship and the executive committee of the Consultation on Church Union (1968).',
        work: 'hatchett',
      },
    ],
  },
  {
    id: 'prayer-99-for-the-acceptance-of-prayer',
    title: 'For the Acceptance of Prayer',
    opens: ['o lord our god accept'],
    books: [{ name: '1979', work: 'bcp1979book' }],
    origin: [
      {
        ai: 'This is the priest’s prayer that goes with the litany of the people in the Eastern Orthodox liturgies of Saint Basil and Saint John Chrysostom.',
        quotes: [
          {
            text: 'The fifth collect is the prayer of the celebrant associated with the litany form of the prayers of the people in the Eastern Orthodox liturgies of Saint Basil and Saint John Chrysostom.',
            work: 'hatchett',
          },
        ],
      },
    ],
  },
  {
    id: 'prayer-106-for-spiritual-communion',
    title: 'For Spiritual Communion',
    opens: ['dear jesus i believe that'],
    origin: [
      {
        quote:
          'spiritual Communion consists in an ardent wish to receive Jesus in the blessed Sacrament, and in a loving address to Him, as if actually received.',
        work: 'liguori',
        leaf: 32,
      },
      {
        quote:
          'Those who wish to advance in the love of Jesus are therefore advised to make a spiritual Communion at least once in each visit to the most holy Sacrament, and at every mass which they hear',
        work: 'liguori',
        leaf: 33,
      },
    ],
    texts: [
      {
        label: 'Liguori’s text',
        work: 'liguori',
        leaf: 34,
        text: 'My Jesus, I believe that Thou art present in the most holy Sacrament. I love Thee above all things, and I long to possess Thee within my soul. As I cannot now receive Thee sacramentally, come at least in spirit into my heart. I unite myself to Thee, as already there; never let me separate myself from Thee.',
      },
      {
        label: 'The Treasury of Devotion',
        work: 'treasury',
        leaf: 119,
        text: 'In union, O Dear Lord, with the faithful at every Altar of Thy Church, where Thy blessed Body and Blood are being offered to the Father, I desire to offer Thee praise and thanksgiving. I present to Thee my soul and body, with the earnest wish that I may be always united to Thee. And since I cannot now receive Thee sacramentally, I beseech Thee to come spiritually into my heart. I unite myself to Thee, and embrace Thee with all the affections of my soul. O let nothing ever separate Thee from me. Let me live and die in Thy love. Amen.',
      },
    ],
  },
  {
    id: 'prayer-107-after-communion',
    title: 'After Communion',
    opens: ['finished and perfected is the'],
    origin: [
      {
        ai: 'This prayer is said in the sacristy at the end of the Liturgy of Saint Basil. Lancelot Andrewes included it in the private prayers that he compiled for his own use.',
        quotes: [
          {
            text: 'The prayer in the sacristy at the end of Lit. S. Bas.',
            work: 'andrewes',
            leaf: 401,
          },
          {
            text: 'The Preces Privatae of Lancelot Andrewes … was compiled for his own use and was not published till some years after his death.',
            work: 'andrewes',
            leaf: 12,
          },
        ],
      },
    ],
    texts: [
      {
        label: 'Andrewes, from the Liturgy of St. Basil',
        work: 'andrewes',
        leaf: 183,
        text: 'Finished and perfected, so far forth as is in our power, O Christ our God, is the mystery of thy dispensation. For we have held the remembrance of thy death, we have seen the figure of thy resurrection, we have been filled with thine unending life, we have had fruition of thine inexhaustible delight: whereof in the world to come withal be Thou pleased that we all be accounted worthy.',
      },
    ],
  },
  {
    id: 'prayer-109-for-watchfulness',
    title: 'For Watchfulness',
    opens: ['thou who with thine own'],
    origin: [
      {
        quote:
          'The Preces Privatae of Lancelot Andrewes … was compiled for his own use and was not published till some years after his death.',
        work: 'andrewes',
        leaf: 12,
      },
    ],
    texts: [
      {
        label: 'Andrewes’s text',
        work: 'andrewes',
        leaf: 80,
        text: 'Thou who with thine own mouth hast avouched that at midnight the Bridegroom shall come: grant that the cry The Bridegroom cometh may sound evermore in our ears, that so we be never unprepared to meet Him, and save us.',
      },
    ],
    phrases: [
      {
        after: ['the bridegroom shall come'],
        references: [{ verses: 'Matt 25:6', credits: [{ work: 'andrewes' }] }],
      },
      {
        after: ['unprepared to meet him'],
        references: [
          { verses: 'cf. Amos 4:12', credits: [{ work: 'andrewes' }] },
        ],
      },
    ],
  },
  {
    id: 'prayer-110-for-joy-at-the-end-of-life',
    title: 'For Joy at the End of Life',
    opens: ['lord jesus be mindful of', 'o jesus be mindful of'],
    origin: [
      {
        ai: 'This comes from “Fruitful Lessons upon the Passion, Death, Resurrection, and Ascension of our Saviour,” by Miles Coverdale, whose translation of the Bible was published in 1535.',
        quotes: [
          {
            text: 'Fruitful Lessons upon the Passion, Death, Resurrection, and Ascension of our Saviour, and the giving of the Holy Ghost. 1540—47.',
            work: 'coverdale',
            leaf: 13,
          },
          {
            text: 'he completed the translation of the Bible, which was published October 4th, 1535',
            work: 'coverdale',
            leaf: 10,
          },
        ],
      },
    ],
    texts: [
      {
        label: 'Coverdale’s text',
        work: 'coverdale',
        leaf: 317,
        text: 'O Jesu, be mindful of thy promise; think upon us thy servants; and when we shall depart hence, speak unto our soul these loving words: “To day shalt thou be with me in joy.” O Lord Jesu Christ, remember us thy servants that trust in thee, when our tongue cannot speak, when the sight of our eyes faileth, and when our ears are stopped.',
      },
    ],
  },
  {
    id: 'prayer-112-the-communion-of-saints',
    title: 'The Communion of Saints',
    opens: ['o god of the spirits'],
    books: [
      { name: 'English 1928', work: 'english1928', leaf: 147 },
      { name: '1979', work: 'bcp1979book' },
    ],
    origin: [
      {
        ai: 'This prayer is in the Scottish Prayer Book of 1929, in a series of collects that may be said after the collect of the day or before the blessing.',
        quotes: [
          {
            text: 'The seventh prayer (mid-page 489), new to this revision, was included in the Scottish Book of 1929 as one of a series of “Collects which may be said after the Collect of the Day, or before the Blessing.”',
            work: 'hatchett',
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['the saints in light'],
        references: [
          {
            verses: 'Col 1:12',
            credits: [
              {
                work: 'lexorandi',
                place: 'AI-generated, matched by wording',
                unit: 'US1979.rite-two.bur-o-god-king-of-saints',
              },
            ],
          },
        ],
      },
    ],
    units: ['US1979.rite-two.bur-o-god-king-of-saints'],
  },
  {
    id: 'prayer-114-for-all-faithful-departed',
    title: 'For All Faithful Departed',
    opens: [
      'almighty god with whom the',
      'almighty god with whom do live the spirits of those who depart hence in the lord and with whom the souls of the faithful are in joy and felicity we praise and magnify thy holy name for all thy',
    ],
    books: [
      { name: '1662', work: 'bcp1662' },
      { name: 'Canadian 1918', work: 'canadian', leaf: 129 },
    ],
    origin: [
      {
        ai: 'The opening of this prayer is based on a prayer for the departed in the Sarum service.',
        quotes: [
          {
            text: 'The opening of this prayer is based upon a prayer for the departed in the Sarum office, beginning, “O God, with whom do live the spirits of the dead, and in whom the souls of the elect, after they have laid down the burden of the flesh, rejoice in full felicity,” &c.',
            work: 'daniel',
            leaf: 428,
          },
        ],
      },
    ],
    phrases: [
      {
        after: ['joy and felicity'],
        references: [
          {
            verses:
              'cf. Ex 3:6; Ps 16:11; 17:15; 73:24; Eccles 12:7; Luke 16:22; 20:38; 23:43; 2 Cor 5:4; Phil 1:23',
            credits: [SPCK],
          },
          {
            verses: 'cf. Rev 14:13',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 334-335' },
            ],
          },
        ],
      },
    ],
    units: ['US1928.bur-almighty-god-with-whom-do-live'],
  },
  {
    id: 'prayer-115-for-the-coming-of-gods-kingdom',
    title: 'For the Coming of God’s Kingdom',
    opens: ['hasten o father the coming'],
    books: [{ name: '1979', work: 'bcp1979book' }],
    origin: [
      {
        ai: 'This is a revised form of a collect that follows the prayers of the people in the Indian Liturgy (1960) and in the liturgy for Africa (1964).',
        quotes: [
          {
            text: 'The seventh collect is a revised form of a collect printed after the prayers of the people in the Indian Liturgy (1960) and in the liturgy for Africa (1964).',
            work: 'hatchett',
          },
        ],
      },
    ],
  },
  {
    id: 'collect-thanksgiving-day',
    title: 'Thanksgiving Day',
    opens: ['most merciful father we humbly', 'o most merciful father we'],
    books: [{ name: 'Canadian 1918', work: 'canadian', leaf: 802 }],
    origin: [
      {
        quote:
          'The Thanksgiving is from Family Prayer, by the Rev. A. F. Thornhill of Liverpool. It has been somewhat shortened, as for instance by the deletion of the words “or in art” in the expression “for all that is beautiful in creation, or in art, or in the lives of men.”',
        work: 'armitage',
        leaf: 432,
      },
    ],
    further: [
      {
        work: 'vensel',
        url: 'https://www.mountainvicar.com/national-days-in-the-united-states-an-anglican-perspective/#thanksgiving-day-gratitude-and-dependence',
      },
    ],
  },
];
