/*
  Subcategories of the Occasional Prayers
  =======================================
  With the Additional Prayers in them (additionalPrayers.js), some sections of
  the Occasional Prayers are too long to look through. Those with more than 20
  prayers are divided here, by section and then by subcategory, in the order
  they are shown. The Prayer Book's own prayers go by their number and stand
  first in each subcategory, the additional ones by their title. The Prayer
  Book has no such divisions, so they are used only with the additional prayers.
*/
const SUBCATEGORIES = {
  'The Church': {
    'The Whole Church and Its Unity': [
      1, // For the Universal Church
      2, // For the Universal Church
      3, // For the Unity of the Church
      4, // For the Unity of All Christian People
      'For Those Imprisoned for the Faith',
    ],
    'Dioceses, Synods, and Meetings': [
      6, // For a Province or Diocese
      7, // For a Provincial or Diocesan Convention or Synod
      8, // For a Provincial or Diocesan Convention or Synod
      9, // For Vestry and Church Meetings
    ],
    'The Congregation': [
      5, // For the Spirit of Prayer
      11, // For the Local Congregation
      12, // For the Local Congregation
      14, // For Church Musicians and Artists
      'For Sunday School Teachers',
      'For Benefactors',
      'For a Retreat or Quiet Day',
      'For Those Between Whom There Is Jealousy',
    ],
    'Baptism, Confirmation, and New Members': [
      'Before a Baptism',
      'For Those to Be Confirmed',
      'For Those Newly Admitted to the Church',
    ],
    'Clergy and Vocations': [
      10, // For the Selection of a Bishop or Other Minister
      13, // For Vocations to Ordained Ministry
      15, // For Monastic Orders and Vocations
      'In the Ember Weeks',
      'In the Vacancy of a Parish',
      'For Retired Clergy',
    ],
    'Mission and Evangelism': [
      16, // For the Mission of the Church
      17, // For the Mission of the Church
      18, // For Missionary Societies
      19, // For All Missionaries
      20, // For a Spirit of Evangelism
      'For Those Who Do Not Believe',
      'For Those Who Have Fallen Away',
    ],
  },
  'The Nation': {
    Elections: [
      31, // For an Election
      'For Those Who Are to Vote',
      'For a Faithful Choice at an Election',
      'Before a General Election',
      'For Those Whom the People Elect',
      'For Politicians',
    ],
    'Those Who Govern': [
      29, // For Courts of Justice
      30, // For Civil Authorities
      'For Rulers, Judges, and Magistrates',
      'For Congress in Session',
      'For the Mayor and Council',
      'For One Entering upon High Office',
      'For Courage in Public Office',
    ],
    'War and Peace': [
      27, // For the Peace of the World
      28, // For the Peace of the World
      32, // For Those in the Armed Forces
      33, // For Our Enemies
      'For Those Who Serve in the Navy',
      'In Time of War',
      'Before a Battle',
      'For the Return of Peace',
    ],
    'National Days and Observances': [
      'On Lincoln’s Birthday',
      'On Washington’s Birthday',
      'On Memorial Day',
      'For Those Who Died for Home and Country',
      'On the Birthday of Canada',
      'A Collect for Independence Day',
      'A Thanksgiving for Independence Day',
      'On the Fourth of July',
      'On Thanksgiving Day',
      'A National Thanksgiving',
      'On Any National or State Observance',
      'At the Raising of a Flag',
    ],
    'The Life of the Nation': [
      'For the Guidance of the Nation',
      'For Wisdom and Courage in the Nation',
      'For Good Citizens',
      'For Liberty of Worship',
      'For Our Goodly Heritage',
      'For the Founders and Preservers of Our Country',
      'For All Patriots',
    ],
    'National Repentance and Distress': [
      'A National Confession',
      'For a Nation’s Forgiveness',
      'For Deliverance from National Sins',
      'In Time of National Distress',
    ],
  },
  'Social Order': {
    'Community and Society': [
      40, // For All Sorts and Conditions of Men
      41, // For Cities, Towns, and Other Communities
      42, // For the Human Family
      43, // For Social Justice
      44, // In Times of Social Conflict or Distress
      'For Immigrants and Refugees',
      'For a Social Gathering',
    ],
    'Working Life': [
      46, // For Commerce and Industry
      47, // For the Unemployed
      'For All Who Labour',
      'For Every One in His Calling',
      'For Employers',
      'For Workers and Employers',
      'For Those for Whom We Work',
      'For Harmony with Fellow Workers',
      'For the Overworked',
      'For Those Who Must Work on the Lord’s Day',
      'For Those on Holiday',
    ],
    'Trades and Occupations': [
      48, // For Agriculture and Farming
      51, // For Those Who Inform Public Opinion
      'For Those Who Fish for Their Living',
      'For Miners',
      'For Those Who Work with Their Hands',
      'For Those Who Work in Offices',
      'For Merchants',
      'For Landlords',
      'For Inventors and Engineers',
      'For Pilots and Air Crews',
      'For Artists',
    ],
    'Schools and Learning': [
      49, // For Schools, Colleges, and Universities
      'For Teachers',
      'For Schoolchildren',
      'For Foreign Students',
      'For Scholars, Scientists, and Writers',
    ],
    'Medicine, Law, and Service': [
      45, // For Those Who Serve Others
      50, // For the Medical Professions
      'For Nurses',
      'For Medical Students',
      'For Those Engaged in Works of Mercy',
      'For Chaplains',
      'For the Police',
      'For Lawyers',
    ],
  },
  'Those in Need': {
    'Loved Ones and Travelers': [
      52, // For Those We Love
      53, // For Those Who Travel
      54, // For the Absent
      'For Those at Sea',
      'For Those Leaving Their Native Country',
    ],
    'Sickness and Recovery': [
      61, // For the Recovery of a Sick Person
      'A Blessing for the Sick',
      'For Those in Hospital',
      'For One in Severe Pain',
      'For One Who Is Unconscious',
      'After an Accident',
      'For a Sick Child',
      'For Parents Whose Child Is Sick',
      'When Beginning to Recover',
    ],
    'Chronic Illness and Disability': [
      57, // For Those With Chronic Disease
      'For One Subject to Seizures',
      'For the Blind',
      'For the Deaf',
      'For One Confined at Home',
      'For One Kept from Church',
    ],
    'Distress of Mind': [
      59, // For the Discouraged and Downcast
      62, // For Those Afflicted With Mental Suffering
      63, // For Those in Bondage to Addiction
      'For One Troubled in Mind or in Conscience',
      'For One Troubled in Body and Mind',
      'For Those Whose Suffering Is Not Understood',
      'For One Who Is Losing the Powers of the Mind',
      'After an Attempted Suicide',
    ],
    'Sin, Temptation, and Doubt': [
      64, // For the Unrepentant
      'For Those Who Confess Their Sins',
      'For the Tempted',
      'For Those in Doubt',
      'For Those in Perplexity',
    ],
    'The Desire for a Child': [
      'For a Woman Longing for a Child',
      'For the Gift of a Child',
      'For a Husband and Wife Who Desire Children',
      'That a Woman May Be a Mother',
      'When Hope of a Child Is Failing',
      'For a Child Beyond Hope',
    ],
    'Pregnancy and Childbirth': [
      'For a Woman with Child',
      'For a Woman in Childbirth',
      'After a Miscarriage',
    ],
    'Bereavement, Age, and Loneliness': [
      55, // For Those Who Live Alone
      56, // For the Elderly
      58, // For a Person in Trouble or Bereavement
      'For a Widow',
      'For Widows and Orphans',
      'For Those Who Have None to Pray for Them',
    ],
    'Hardship and Injustice': [
      60, // For Prisoners
      'For the Falsely Accused',
      'For Those Going to Law',
      'For the Homeless',
      'For Those Who Have Lost Their Property',
      'In Time of Calamity',
      'For Neglected Children',
      'For Those Unkindly Treated at Home',
    ],
  },
  'Family and Personal Life': {
    'Family and Friends': [
      65, // For Families
      'For Brothers and Sisters',
      'After a Quarrel with Brothers or Sisters',
      'For Families That Are Divided',
      'For Friends',
      'For a Guest',
    ],
    Marriage: [
      69, // For a Marriage or Anniversary
      'For Those Considering Marriage',
      'For My Wife',
      'For My Husband',
      'For a Husband and Wife Who Must Live Apart',
      'For a Husband and Wife Who Are at Odds',
    ],
    'The Desire for a Child': [
      'For a Couple Desiring Children',
      'When Longing for a Child',
      'To Be a Joyful Mother of Children',
      'A Prayer When Childless',
    ],
    'Parents and Children': [
      66, // For the Care of Children
      67, // For a Birthday
      68, // For a Child, or for a Birthday
      'For Fathers and Mothers',
      'For My Father and Mother',
      'A Woman’s Prayer When with Child',
      'For a Newborn Child',
      'At the Adoption of a Child',
      'For a Child Leaving Home for School',
      'For a Son or Daughter Beginning Work',
      'For a Child Who Has Gone Astray',
    ],
    'Home and Property': [
      'Before Building a House',
      'On Entering a New Home',
      'On Leaving a Home',
      'Before Making a Will',
    ],
    'Guidance and Study': [
      76, // For Guidance
      77, // For Guidance
      78, // To Please God Rather Than Men
      'Before Any New Study',
    ],
    'Knowing and Loving God': [
      70, // For Inner Renewal Through the Word
      71, // For Christ to Be Formed in Us
      72, // For Knowing and Loving God
      73, // A Prayer of Self-Dedication
      74, // For Desiring God
      75, // For Holy Thought
    ],
    'Mercy, Comfort, and Trust': [
      79, // For Mercy
      80, // For Trustfulness in Times of Worry and Anxiety
      81, // For Help to Bear Bereavement
      82, // For Quiet Confidence
    ],
  },
  'Personal Devotion': {
    'Seeking and Following God': [
      88, // For Daily Growth
      89, // For Seeking God
      90, // For Grace to Seek God in Every Way
      91, // For Submission to God’s Will
      92, // For Satisfaction in Christ
      93, // A Covenant Prayer
      96, // For Union With Christ (Anima Christi)
      'For Readiness to Follow Christ',
      'For Firmness in the Truth',
    ],
    'Repentance and a Quiet Conscience': [
      'A Prayer of the Penitent',
      'For Release from Sin',
      'For a Quiet Conscience',
      'After Time Ill Spent',
    ],
    'Temptation and Virtue': [
      94, // For a Virtuous Heart
      'For Purity',
      'Against Evil Thoughts',
      'Against Worldly and Carnal Lusts',
      'For Temperance',
      'For Grace in Fasting',
      'Against Anger',
      'Against Envy',
      'Against Sins of the Tongue',
      'Against Sloth',
      'Against Trust in Ourselves',
    ],
    'Peace with Others': [
      87, // For Participation in the Peace of God
      'For a Forgiving Spirit',
      'For Patience Under Injury',
      'For Those Whom I Have Injured',
      'For Those Who Have Done Me Good',
    ],
    'Trouble, Anxiety, and Courage': [
      95, // In Times of Suffering or Weakness
      'In Adversity',
      'In All Our Troubles',
      'In Danger and Necessity',
      'Against Worldly Care',
      'Against Perplexing Thoughts',
      'Against Doubt',
      'Against Despair',
      'For Moral Courage',
      'When Suffering for the Truth',
    ],
    'The Course of Life': [
      'For the Choice of a Calling',
      'For a Sufficient Living',
      'For the Right Use of God’s Gifts',
      'For Keeping in Body and Soul',
      'In Prosperity',
      'Amid the Changes and Chances of This Life',
      'At the Beginning of a Year',
      'When Growing Old',
    ],
  },
  Thanksgivings: {
    'General Thanksgivings': [
      116, // A Litany of Thanksgiving
      117, // A Thanksgiving Prayer
      'For a Prayer Granted',
      'For a Sudden Great Joy',
    ],
    'Creation, Weather, and Harvest': [
      119, // For the Harvest
      120, // For the Beauty of the Earth
      'For Plenty',
      'For Rain',
      'For Fair Weather',
    ],
    'Health and Deliverance': [
      123, // For Deliverance From Peril
      124, // For the Restoration of Health
      'For the Recovery of Sight',
      'For Deliverance from a Common Sickness',
      'For the End of a Common Sickness',
      'After a Storm at Sea',
      'For Victory over a Bad Habit',
    ],
    'The Church, the Nation, and the Family': [
      118, // For the Mission of the Church
      121, // For the Diversity of Races and Cultures
      122, // For Military Veterans
      125, // For the Saints and Faithful Departed
      'For Restoring Public Peace at Home',
      'For a Family Reunion',
      'For Our Mothers',
    ],
  },
};

// For a prayer not listed above, such as one added later.
export const OTHER_PRAYERS = 'Other Prayers';

/**
 * The prayers of a section in the order of its subcategories, each with the
 * name of its own as `subcategory`. Those of a section without any are left
 * as they are.
 */
export function inSubcategories(sectionName, collects) {
  const subcategories = SUBCATEGORIES[sectionName];
  if (!subcategories) return collects;
  const left = new Set(collects);
  const listed = Object.entries(subcategories).flatMap(([subcategory, keys]) =>
    keys.flatMap((key) =>
      collects
        .filter((prayer) => (prayer.number || prayer.title) === key)
        .map((prayer) => {
          left.delete(prayer);
          return { ...prayer, subcategory };
        })
    )
  );
  return [
    ...listed,
    ...[...left].map((prayer) => ({ ...prayer, subcategory: OTHER_PRAYERS })),
  ];
}

/** Prayers from `inSubcategories` as [{ name, collects }], in their order. */
export function bySubcategory(collects) {
  const groups = new Map();
  for (const prayer of collects) {
    const name = prayer.subcategory || '';
    groups.set(name, [...(groups.get(name) || []), prayer]);
  }
  return [...groups].map(([name, members]) => ({ name, collects: members }));
}
