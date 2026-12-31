/*
  More Scripture references for the commentary notes, by the id of the note:
  those that are not in the marked Prayer Book of 1839 (or the other book) that
  the note already gives. Each names the commentary that has it, as `credits`,
  with the page (`place`) and, if its scan is open to all, the `leaf` of it.
  Shepherd numbers his pages as the Prayer Book of 1928 does.

  They were found through Lex Orandi (https://lexorandi.net), which gives a
  source for every reference; `unit` is the address of the prayer there. Its
  terms allow it to be cited, not copied wholesale, so only the references that
  a commentary makes to these prayers are here, not those that it made by
  matching words or by its editor's own judgment. Bailey's and Blunt's were
  checked against the scans; Shepherd's and Hatchett's, which are in copyright,
  were not. `words` are the phrase of the prayer in the older Prayer Books.
*/
export const MORE_REFERENCES = {
  'apostles-creed': [
    {
      words: 'He descended into hell',
      verses: '1 Pet 3:19; 4:6; Acts 2:31',
      credits: [{ work: 'shepherd', place: 'on Prayer Book p. 284' }],
      unit: 'US1928.apostles-creed-3',
    },
  ],
  'prayer-114-for-all-faithful-departed': [
    {
      words: 'having finished their course in faith',
      verses: '2 Tim 4:7',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 334-335' }],
      unit: 'US1928.bur-almighty-god-with-whom-do-live',
    },
  ],
  'collect-the-first-sunday-of-advent': [
    {
      words: 'put upon us the armour of light',
      verses: 'Eph 6:13-17',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 90-91' }],
      unit: 'US1928.collect-advent-1',
    },
    {
      words: 'came to visit us in great humility',
      verses: 'Luke 19:44',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 90-91' }],
      unit: 'US1928.collect-advent-1',
    },
  ],
  'collect-the-second-sunday-in-advent': [
    {
      words: 'which thou hast given us in our Saviour Jesus Christ',
      verses: 'Col 1:27',
      credits: [{ work: 'shepherd', place: 'on Prayer Book p. 92' }],
      unit: 'US1928.collect-advent-2',
    },
  ],
  'collect-the-first-day-of-lent': [
    {
      words: 'who hatest nothing that thou hast made',
      verses: 'Wisd 11:23-26',
      credits: [{ work: 'blunt1871', place: 'p. 91', leaf: 238 }],
      unit: 'US1928.collect-ash-wednesday',
    },
  ],
  'prayer-113-the-communion-of-saints': [
    {
      words: 'in paradise',
      verses: 'Luke 23:43',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 268-269' }],
      unit: 'US1928.collect-at-the-burial-of-the-dead',
    },
  ],
  'collect-the-nativity-of-our-lord': [
    {
      words: 'daily be renewed by thy Holy Spirit',
      verses: 'Eph 3:16',
      credits: [{ work: 'hatchett', place: 'p. 169' }],
      unit: 'US1928.collect-christmas-day',
    },
  ],
  'collect-easter-even': [
    {
      words: 'we may be buried with him',
      verses: 'Col 2:12',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 161-162' }],
      unit: 'US1928.collect-easter-even',
    },
  ],
  'collect-the-transfiguration': [
    {
      words: 'behold the King in his beauty',
      verses: 'Luke 9:30-31',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 247-249' }],
      unit: 'US1928.collect-transfiguration',
    },
  ],
  'collect-the-sixth-sunday-after-trinity': [
    {
      words:
        'who hast prepared for those who love thee such good things as pass man’s understanding',
      verses: 'Is 64:4',
      credits: [{ work: 'shepherd', place: 'on Prayer Book p. 197' }],
      unit: 'US1928.collect-trinity-6',
    },
    {
      words: 'Pour into our hearts such love toward thee',
      verses: '1 John 4:19',
      credits: [{ work: 'hatchett', place: 'p. 182' }],
      unit: 'US1928.collect-trinity-6',
    },
  ],
  'collect-tuesday-of-holy-week': [
    {
      words: 'gave his back to the smiters and hid not his face from shame',
      verses: 'Is 50:6',
      credits: [{ work: 'hatchett', place: 'p. 177' }],
      unit: 'US1928.collect-tuesday-before-easter',
    },
    {
      words:
        'the sufferings of the present time, in full assurance of the glory that shall be revealed',
      verses: 'Rom 8:18',
      credits: [
        { work: 'hatchett', place: 'p. 177' },
        { work: 'shepherd', place: 'on Prayer Book pp. 144-147' },
      ],
      unit: 'US1928.collect-tuesday-before-easter',
    },
  ],
  'collect-whit-sunday': [
    {
      words: 'by the same Spirit',
      verses: '1 Cor 12:8',
      credits: [{ work: 'bailey1', place: 'p. 181', leaf: 218 }],
      unit: 'US1928.collect-whitsunday',
    },
  ],
  suffrages: [
    {
      words: 'For it is thou, Lord, only, that makest us dwell in safety',
      verses: 'Ps 4:8',
      credits: [
        { work: 'hatchett', place: 'p. 124' },
        { work: 'shepherd', place: 'on Prayer Book pp. 30-31' },
      ],
      unit: 'US1928.ep-suffrages',
    },
    {
      words: 'Give peace, O Lord, in all the world',
      verses: 'Ps 122:7',
      credits: [{ work: 'hatchett', place: 'p. 124' }],
      unit: 'US1979.rite-two.mp-suffrages',
    },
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
  ],
  'prayer-54-for-the-absent': [
    {
      words: 'reacheth to the uttermost parts of the earth',
      verses: 'Ps 139:7-10',
      credits: [{ work: 'hatchett', place: 'p. 566' }],
      unit: 'US1928.fam-absent',
    },
  ],
  'prayer-68-for-a-child-or-for-a-birthday': [
    {
      words: 'thy peace which passeth understanding',
      verses: 'Phil 4:7',
      credits: [{ work: 'hatchett', place: 'p. 566' }],
      unit: 'US1928.fam-birthday',
    },
  ],
  'prayer-66-for-the-care-of-children': [
    {
      words:
        'love whatsoever things are true and pure and lovely and of good report',
      verses: 'Phil 4:8',
      credits: [{ work: 'hatchett', place: 'p. 565' }],
      unit: 'US1928.fam-children',
    },
  ],
  'prayer-65-for-families': [
    {
      words: 'who settest the solitary in families',
      verses: 'Ps 68:6',
      credits: [{ work: 'hatchett', place: 'p. 565' }],
      unit: 'US1928.fam-families-of-the-land',
    },
    {
      words: 'every root of bitterness',
      verses: 'Heb 12:15',
      credits: [{ work: 'hatchett', place: 'p. 565' }],
      unit: 'US1928.fam-families-of-the-land',
    },
    {
      words: 'the desire of vain-glory',
      verses: 'Gal 5:26',
      credits: [{ work: 'hatchett', place: 'p. 565' }],
      unit: 'US1928.fam-families-of-the-land',
    },
    {
      words:
        'Fill them with faith, virtue, knowledge, temperance, patience, godliness',
      verses: '2 Pet 1:5-6',
      credits: [{ work: 'hatchett', place: 'p. 565' }],
      unit: 'US1928.fam-families-of-the-land',
    },
    {
      words: 'have been made one flesh',
      verses: 'Gen 2:24',
      credits: [{ work: 'hatchett', place: 'p. 565' }],
      unit: 'US1928.fam-families-of-the-land',
    },
    {
      words:
        'turn the heart of the fathers to the children, and the heart of the children to the',
      verses: 'Mal 4:6',
      credits: [{ work: 'hatchett', place: 'p. 565' }],
      unit: 'US1928.fam-families-of-the-land',
    },
  ],
  'prayer-77-for-guidance': [
    {
      words: 'by whom the meek are guided in judgment',
      verses: 'Ps 25:9',
      credits: [{ work: 'hatchett', place: 'p. 568' }],
      unit: 'US1928.fam-guidance',
    },
    {
      words: 'the Spirit of Wisdom',
      verses: 'Is 11:2',
      credits: [{ work: 'hatchett', place: 'p. 568' }],
      unit: 'US1928.fam-guidance',
    },
    {
      words: 'in thy light we may see light',
      verses: 'Ps 36:9',
      credits: [{ work: 'hatchett', place: 'p. 568' }],
      unit: 'US1928.fam-guidance',
    },
    {
      words: 'in thy straight path may not stumble',
      verses: 'Jer 31:9',
      credits: [{ work: 'hatchett', place: 'p. 568' }],
      unit: 'US1928.fam-guidance',
    },
  ],
  'prayer-21-for-joy-in-gods-creation': [
    {
      words: 'for the sake of him by whom all things were made',
      verses: 'Col 1:16',
      credits: [{ work: 'hatchett', place: 'p. 556' }],
      unit: 'US1928.fam-joy-in-creation',
    },
  ],
  'prayer-82-for-quiet-confidence': [
    {
      words:
        'in returning and rest we shall be saved, in quietness and in confidence shall be our strength',
      verses: 'Is 30:15',
      credits: [{ work: 'hatchett', place: 'p. 568' }],
      unit: 'US1928.fam-quiet-confidence',
    },
    {
      words: 'be still and know that thou art God',
      verses: 'Ps 46:10',
      credits: [{ work: 'hatchett', place: 'p. 568' }],
      unit: 'US1928.fam-quiet-confidence',
    },
  ],
  'prayer-5-for-the-spirit-of-prayer': [
    {
      words: 'the spirit of grace and of supplication',
      verses: 'Zech 12:10',
      credits: [{ work: 'hatchett', place: 'p. 569' }],
      unit: 'US1928.fam-spirit-of-prayer',
    },
    {
      words: 'worship thee in spirit and in truth',
      verses: 'John 4:23',
      credits: [{ work: 'hatchett', place: 'p. 569' }],
      unit: 'US1928.fam-spirit-of-prayer',
    },
  ],
  'gloria-in-excelsis': [
    {
      words: 'thou only art the Lord',
      verses: 'Phil 2:11',
      credits: [{ work: 'shepherd', place: 'on Prayer Book p. 84' }],
      unit: 'US1928.gloria-in-excelsis',
    },
  ],
  litany: [
    {
      words:
        'Remember not, Lord, our offences, nor the offences of our forefathers',
      verses: 'Tob 3:3',
      credits: [
        { work: 'hatchett', place: 'p. 156' },
        { work: 'shepherd', place: 'on Prayer Book p. 54' },
      ],
      unit: 'US1928.litany',
    },
    {
      words: 'from the crafts and assaults of the devil',
      verses: 'Eph 6:12',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 54-55' }],
      unit: 'US1928.litany',
    },
    {
      words: 'send forth labourers into thy harvest',
      verses: 'Luke 10:2',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 55-57' }],
      unit: 'US1928.litany',
    },
    {
      words: 'forgive our enemies, persecutors, and slanderers',
      verses: 'Mark 11:25; Matt 6:15',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 57-58' }],
      unit: 'US1928.litany',
    },
  ],
  confession: [
    {
      words: 'According to thy promises declared unto mankind',
      verses: 'Rom 15:8',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 5-6' }],
      unit: 'US1928.mp-general-confession',
    },
    {
      words: 'for his sake',
      verses: '1 John 2:12',
      credits: [
        { work: 'bailey1', place: 'p. 8', leaf: 45 },
        { work: 'shepherd', place: 'on Prayer Book pp. 5-6' },
      ],
      unit: 'US1928.mp-general-confession',
    },
  ],
  'general-thanksgiving': [
    {
      words: 'show forth thy praise, not only with our lips',
      verses: 'Ps 51:15',
      credits: [
        { work: 'hatchett', place: 'p. 130' },
        { work: 'shepherd', place: 'on Prayer Book p. 19' },
      ],
      unit: 'US1928.mp-general-thanksgiving',
    },
    {
      words: 'walking before thee in holiness and righteousness all our days',
      verses: 'Luke 1:75',
      credits: [
        { work: 'hatchett', place: 'p. 130' },
        { work: 'shepherd', place: 'on Prayer Book p. 19' },
      ],
      unit: 'US1928.mp-general-thanksgiving',
    },
  ],
  'clergy-and-people': [
    {
      words: 'from whom cometh every good and perfect gift',
      verses: 'James 1:17',
      credits: [
        { work: 'hatchett', place: 'p. 558' },
        { work: 'shepherd', place: 'on Prayer Book p. 18' },
      ],
      unit: 'US1928.mp-prayer-for-clergy-and-people',
    },
  ],
  'prayer-37-for-the-president-and-all-in-civil-authority': [
    {
      words: 'O LORD our Governor, whose glory is in all the world',
      verses: 'Ps 8:1',
      credits: [
        { work: 'hatchett', place: 'p. 560' },
        { work: 'shepherd', place: 'on Prayer Book p. 18' },
      ],
      unit: 'US1928.mp-prayer-for-the-president-alt',
    },
    {
      words: 'wisdom and strength to know and to do thy will',
      verses: 'Is 11:2',
      credits: [
        { work: 'hatchett', place: 'p. 560' },
        { work: 'shepherd', place: 'on Prayer Book p. 18' },
      ],
      unit: 'US1928.mp-prayer-for-the-president-alt',
    },
  ],
  'prayer-7-for-a-provincial-or-diocesan-convention-or-synod': [
    {
      words:
        'by thy Holy Spirit didst preside in the Council of the blessed Apostles',
      verses: 'Acts 15:28',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 36-37' }],
      unit: 'US1928.pt-convention',
    },
    {
      words:
        'hast promised, through thy Son Jesus Christ, to be with thy Church to the end of the world',
      verses: 'Matt 28:19-20',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 36-37' }],
      unit: 'US1928.pt-convention',
    },
    {
      words: 'the whole of thy dispersed sheep, being gathered into one fold',
      verses: 'John 10:16',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 36-37' }],
      unit: 'US1928.pt-convention',
    },
  ],
  'prayer-29-for-courts-of-justice': [
    {
      words: 'who sittest in the throne judging right',
      verses: 'Ps 9:4',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 35-36' }],
      unit: 'US1928.pt-courts-of-justice',
    },
  ],
  'prayer-23-for-the-harvest-of-lands-and-waters': [
    {
      words:
        'who openest thine hand and fillest all things living with plenteousness',
      verses: 'Ps 104:28; 145:16',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 39-40' }],
      unit: 'US1928.pt-fruitful-seasons-alt',
    },
    {
      words: 'Let thy breath go forth that it may renew the face of the earth',
      verses: 'Ps 104:30',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 39-40' }],
      unit: 'US1928.pt-fruitful-seasons-alt',
    },
    {
      words: 'Show thy loving-kindness, that our land may give her increase',
      verses: 'Ps 85:12',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 39-40' }],
      unit: 'US1928.pt-fruitful-seasons-alt',
    },
    {
      words: 'that the poor and needy may give thanks unto thy Name',
      verses: 'Ps 74:21',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 39-40' }],
      unit: 'US1928.pt-fruitful-seasons-alt',
    },
  ],
  'prayer-in-time-of-great-sickness-and-mortality': [
    {
      words: 'apply our hearts unto that heavenly wisdom',
      verses: 'Ps 90:12',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 44-45' }],
      unit: 'US1928.pt-great-sickness',
    },
  ],
  'mission-peoples': [
    {
      words: 'may seek after thee and find thee',
      verses: 'Acts 17:27',
      credits: [{ work: 'shepherd', place: 'on Prayer Book p. 38' }],
      unit: 'US1928.pt-missions',
    },
  ],
  'prayer-58-for-a-person-in-trouble-or-bereavement': [
    {
      words: 'thou dost not willingly afflict or grieve the children of men',
      verses: 'Lam 3:33',
      credits: [
        { work: 'hatchett', place: 'p. 567' },
        { work: 'shepherd', place: 'on Prayer Book pp. 44-45' },
      ],
      unit: 'US1928.pt-person-under-affliction',
    },
    {
      words: 'lift up thy countenance upon him, and give him peace',
      verses: 'Num 6:26',
      credits: [
        { work: 'hatchett', place: 'p. 567' },
        { work: 'shepherd', place: 'on Prayer Book pp. 44-45' },
      ],
      unit: 'US1928.pt-person-under-affliction',
    },
  ],
  'prayer-43-for-social-justice': [
    {
      words: 'who hast created man in thine own image',
      verses: 'Gen 1:27',
      credits: [{ work: 'shepherd', place: 'on Prayer Book p. 44' }],
      unit: 'US1928.pt-social-justice',
    },
  ],
  'prayer-38-for-congress-or-a-state-legislature': [
    {
      words:
        'O GOD, the fountain of wisdom, whose statutes are good and gracious and whose law is truth',
      verses: 'Ps 19:7-9',
      credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 35-36' }],
      unit: 'US1928.pt-state-legislature',
    },
  ],
  'prayer-119-for-the-harvest': [
    {
      words:
        'by whose knowledge the depths are broken up, and the clouds drop down the dew',
      verses: 'Prov 3:20',
      credits: [
        { work: 'hatchett', place: 'p. 571' },
        { work: 'shepherd', place: 'on Prayer Book p. 50' },
      ],
      unit: 'US1928.pt-thanks-fruits-of-the-earth',
    },
    {
      words: 'the return of seed-time and harvest',
      verses: 'Gen 8:22',
      credits: [
        { work: 'hatchett', place: 'p. 571' },
        { work: 'shepherd', place: 'on Prayer Book p. 50' },
      ],
      unit: 'US1928.pt-thanks-fruits-of-the-earth',
    },
    {
      words: 'the gathering in of the fruits thereof',
      verses: 'Ex 23:10',
      credits: [{ work: 'shepherd', place: 'on Prayer Book p. 50' }],
      unit: 'US1928.pt-thanks-fruits-of-the-earth',
    },
    {
      words:
        'such as may appear in our lives by an humble, holy, and obedient walking before thee all our days',
      verses:
        'Deut 10:12-13; 1 Chron 29:10-11; Ps 136:3-4, 17, 21-26; Mic 6:8; Luke 1:74-75; Rom 12:1; 1 Tim 1:17; John 15:16; Rom 13:14',
      credits: [
        { work: 'references', place: 'Forms of Prayer to be used at Sea' },
      ],
    },
  ],
  'prayer-123-for-deliverance-from-peril': [
    {
      words: 'our Saviour and mighty Deliverer',
      verses: 'Prov 23:11; Ps 24:8',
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
      verses: 'Eph 1:3',
      credits: [{ work: 'bailey2', place: 'p. 340', leaf: 351 }],
      unit: 'US1928.pt-unity',
    },
    {
      words: 'the Prince of Peace',
      verses: 'Is 9:6',
      credits: [{ work: 'bailey2', place: 'p. 340', leaf: 351 }],
      unit: 'US1928.pt-unity',
    },
    {
      words:
        'there is but one Body and one Spirit, and one hope of our calling, one Lord, one Faith, one Baptism, one God and Father of us all',
      verses: 'Eph 4:3-6',
      credits: [
        { work: 'bailey2', place: 'p. 342', leaf: 353 },
        { work: 'hatchett', place: 'p. 559' },
        { work: 'shepherd', place: 'on Prayer Book p. 37' },
      ],
      unit: 'US1928.pt-unity',
    },
    {
      words: 'of one heart and of one soul',
      verses: 'Acts 4:32',
      credits: [
        { work: 'hatchett', place: 'p. 559' },
        { work: 'shepherd', place: 'on Prayer Book p. 37' },
      ],
      unit: 'US1928.pt-unity',
    },
    {
      words: 'united in one holy bond of truth and peace',
      verses: 'Col 3:14-15',
      credits: [{ work: 'bailey2', place: 'p. 341', leaf: 352 }],
      unit: 'US1928.pt-unity',
    },
    {
      words: 'with one mind and one mouth glorify thee',
      verses: 'Rom 15:6',
      credits: [{ work: 'shepherd', place: 'on Prayer Book p. 37' }],
      unit: 'US1928.pt-unity',
    },
  ],
  'prayer-15-for-monastic-orders-and-vocations': [
    {
      words:
        'you became poor for our sake, that we might be made rich through your poverty',
      verses: '2 Cor 8:9',
      credits: [{ work: 'hatchett', place: 'p. 560' }],
      unit: 'US1979.pt-monastic-orders',
    },
  ],
  benedictus: [
    {
      words: 'dayspring from on high',
      verses: 'Mal 4:2',
      credits: [{ work: 'hatchett', place: 'p. 115' }],
      unit: 'US1979.rite-one.benedictus',
    },
  ],
  'collect-proper-26': [
    {
      words: 'love things heavenly',
      verses: 'Col 3:2',
      credits: [{ work: 'hatchett', place: 'p. 192' }],
      unit: 'US1979.rite-two.col-proper-20',
    },
  ],
};
