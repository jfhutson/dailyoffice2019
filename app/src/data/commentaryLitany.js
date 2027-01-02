/*
  Commentary notes on the Great Litany, in the form that commentaryNotes.js
  explains.
*/
const SPCK = { work: 'references' };

export const LITANY_NOTES = [
  {
    id: 'litany',
    title: 'The Litany',
    opens: ['o god the father creator of heaven and earth'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'Thomas Cranmer prepared this in 1544, for processions. He had before him the Latin litany used in Lent, on the Rogation Days and for the dying, and the litany that Luther published in 1529. He seems also to have used a litany of the Eastern church.',
        quotes: [
          {
            text: 'in preparing the Litany for the Processions in 1544 Cranmer was not content to produce a hasty or ill-considered piece of work.',
            work: 'procter',
            leaf: 440,
          },
          {
            text: 'he had before him not merely the current Latin Litany as used through Lent or on the Rogation Days with the different form prescribed for the dying, but also the form of Litany put out by Luther in 1529 … There are also signs that he turned to Eastern sources and used the Deacon’s Litany in the Liturgy of S. Chrysostom.',
            work: 'procter',
            leaf: 440,
          },
        ],
      },
    ],
    original: { work: 'brightman1', leaf: 419, label: 'Latin and Greek text' },
    phrases: [
      {
        after: ['creator of heaven and earth'],
        references: [
          {
            verses:
              'cf. Ps 51:1; 115:3; Jer 23:24; Matt 6:9; Luke 15:18-19; Rom 3:16; Eph 3:14-15; Rev 3:17; Ps 25:17; Rom 8:22-23',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['redeemer of the world'],
        references: [
          {
            verses:
              'Luke 17:13; cf. Matt 15:22; John 5:23; 20:28; 1 Pet 1:18-19; 1 John 2:2; Job 19:25; Is 41:14; 1 Cor 1:2, 30',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['sanctifier of the faithful'],
        references: [
          {
            verses:
              'John 15:26; cf. Ps 31:9-10; Luke 24:49; Acts 1:16; 4:24-25; 2 Cor 13:14; Gal 4:6; Tit 3:5; 2 Pet 1:21; 1 Pet 1:2; 1 John 5:7; Rev 1:4-5',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['one god'],
        references: [
          {
            verses:
              'cf. Eccles 8:6; Matt 28:19; Luke 11:2, 4; Eph 4:5-6; 1 John 5:7-8; Deut 6:4; 1 Thess 3:11-13',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['preserve us for ever'],
        references: [
          { verses: 'Ps 79:8; 85:4-5; 1 Pet 1:18-19', credits: [SPCK] },
          {
            verses: 'Joel 2:17',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book p. 54' },
              { work: 'hatchett', place: 'p. 156' },
            ],
          },
          {
            verses:
              'cf. Ex 20:5; 32:11-12; Lev 26:40, 42; Ezra 9:7; Ps 25:7; 39:13; 51:9; 106:6; Is 38:17; 64:9; Dan 9:16; Mic 7:18; Mal 3:17; Matt 23:31-32; Acts 20:28; Deut 32:35, 43; Ps 30:5; 99:8; Ezek 18:2',
            credits: [SPCK],
          },
          {
            verses: 'cf. Tob 3:3',
            credits: [
              { work: 'shepherd', place: 'on Prayer Book p. 54' },
              { work: 'hatchett', place: 'p. 156' },
            ],
          },
        ],
      },
      {
        after: ['good lord deliver us'],
        references: [
          {
            verses:
              'cf. Lam 3:25; Matt 6:9, 13; 2 Cor 1:10; 1 Thess 1:10; Neh 9:28; Is 46:4',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['the flesh and the devil'],
        references: [
          {
            verses:
              'cf. Ps 19:13; Prov 14:8; Mark 4:18-19; Acts 15:29; 1 Cor 6:9-10, 13, 18; Eph 4:22; 6:11; 1 Pet 2:11; 1 John 2:16-17; Rev 20:7-10; Prov 28:26; 2 John 7; Rev 12:9',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['plague pestilence and famine'],
        references: [
          {
            verses:
              'cf. Gen 4:8, 10; 32:11; Ex 9:23, 33; 1 Sam 31:3; 2 Sam 6:7; 1 Kings 8; 2 Chron 28:6; Ps 39:5; 46:1-3, 9; 91:10; 102:24; Eccles 9:12; Is 38; Ezek 7:15; Matt 8:24, 26; 24:39-51; 25:1-13; James 5:17-18; Deut 29:22-24; 2 Sam 21:1; Ps 18:13-14; 76:3; Is 29:6; 1 Thess 5:3; 1 John 3:15',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['fasting and temptation'],
        references: [
          {
            verses:
              'cf. Matt 1:23; 3:13-15; 4:1-2; Luke 2:11, 21; Rom 12:1; 2 Cor 10:1; 1 Tim 3:16',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['day of judgment'],
        references: [
          {
            verses:
              '2 Cor 1:3-4; cf. Num 23:10; Deut 32:15; 1 Sam 26:24; 2 Sam 12:7-9; Ps 31:5; 46:1; Prov 30:8-9; Matt 10:32; 11:21-22; John 14:2-3; 16:33; Acts 7:59; Rom 12:12; 2 Cor 12:7; 2 Tim 1:16, 18; 3:12; 4:18; 1 Sam 10:19; Ps 22:15, 19; 23:4; Jude 24-25',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['in the right way'],
        references: [
          {
            verses:
              'Ps 107:7; cf. 1 Kings 8:36; Ps 4:1; 27:7; Is 30:21; 40:11; Dan 9:19; Jonah 1:14; John 10:16; Eph 4:15-16; Col 1:5-6, 18; 2 Chron 30:18; Job 42:4; Ps 80:14; Matt 16:18; Eph 5:25-26',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['show it accordingly'],
        references: [
          {
            verses:
              'cf. Deut 33:8; Ezek 3:17; Matt 5:14, 16; John 16:13; Acts 18:24; 26:17-18; 2 Cor 4:6; Phil 1:1; Col 4:3; 1 Tim 6:11; 2 Tim 2:7, 15; 4:1-2; Tit 2:1, 7-8; 2 Cor 2:15-16; Eph 6:18-19',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['erred and are deceived'],
        references: [
          {
            verses:
              '2 Pet 2:1-2; cf. Deut 11:16; Is 30:21; Matt 22:29; John 17:17; 1 Tim 6:20-21; 2 Tim 2:16-18, 24-26; 1 Pet 2:25; Ezek 13:22-23',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['execute justice and to maintain truth'],
        references: [
          {
            verses:
              'cf. Deut 16:18; 2 Chron 19:5-6; Ezra 7:25-26; Prov 8:14-16; 15:22; Jer 7:5-7; Rom 13:3; 1 Tim 2:1-2; Ex 18:21-22; Prov 24:21',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['unity peace and concord'],
        references: [
          {
            verses:
              'cf. Ps 29:11; 133:1; Jer 32:39; Mic 4:3-4; Phil 2:1-2; Is 2:4; Matt 5:9; Rom 12:18',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['desolate and oppressed'],
        references: [
          {
            verses:
              'Ps 146:9; Jer 49:11; cf. Ex 22:22; Deut 10:18; 27:19; Ps 10:17-18; 25:16; 68:5; 82:3-4; 119:134; 1 Tim 5:5; Ps 9:9',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['danger necessity and tribulation'],
        references: [
          {
            verses:
              'cf. Deut 4:30-31; 2 Chron 14:11-12; 20; Ps 37:41; 60:11; 72:12; Is 51:12; 2 Cor 1:3-4; 7:6; Heb 2:18; Ps 82:3; 116:8',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['turn their hearts'],
        references: [
          {
            verses:
              'cf. Ezra 6:22; Prov 10:18; 16:7; Matt 5:44; Luke 23:34; Acts 7:59-60; 26:29; Rom 12:20; 1 Cor 4:12-13',
            credits: [SPCK],
          },
          {
            verses: 'cf. Mark 11:25; Matt 6:15',
            credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 57-58' }],
          },
        ],
      },
      {
        after: ['satan under our feet'],
        references: [
          { verses: 'Ps 145:14', credits: [SPCK] },
          {
            verses: 'Rom 16:20',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 55-57' },
            ],
          },
          {
            verses:
              'cf. Ps 91:13; 94:18; 116:6; 138:3; Is 40:1-2; 42:3; Mic 7:8; John 14:18; Rom 8:37; 1 Cor 10:12; 16:13; 2 Cor 2:14; Phil 4:13; Prov 18:14; 2 Cor 7:6; 2 Tim 4:17',
            credits: [SPCK],
          },
          {
            verses: 'cf. 1 Thess 5:14',
            credits: [
              SPCK,
              { work: 'shepherd', place: 'on Prayer Book pp. 55-57' },
            ],
          },
        ],
      },
      {
        after: ['o christ hear us'],
        references: [
          {
            verses: 'cf. Ps 6:2, 4; 57:1; 123:2-3; Matt 8:25; Luke 18:13',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['everlasting condemnation', 'everlasting damnation'],
        references: [
          {
            verses:
              'cf. Gen 20:6; 1 Chron 4:10; Ps 18:2; 39:8; 91:2, 9-10; Rom 1:18; 2 Cor 2:11; Eph 6:11; 2 Thess 1:7-9; 1 Pet 5:8-9; Rev 2:24; Deut 32:23; 1 Chron 21:1; Ps 78:30-31; Ezek 7:26; Matt 4:1; 6:13; John 8:44; 17:15',
            credits: [SPCK],
          },
          {
            verses: 'cf. Eph 6:12',
            credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 54-55' }],
          },
        ],
      },
      {
        after: ['lack of charity', 'want of charity'],
        references: [
          {
            verses:
              'Eph 4:17-18, 31; cf. Prov 10:12; 16:18; 1 Cor 13; 16:14; 2 Cor 3:14-15; Gal 5:26; Col 3:8; 1 Pet 2:1-2; 1 John 2:11; 4:20; Matt 13:14-15; 1 Cor 14:20; Tit 3:3; James 4:5; 1 John 3:15',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['your word and commandments', 'thy word and commandment'],
        references: [
          {
            verses:
              'cf. Num 16; 1 Sam 15:23; 2 Sam 12:9-10; Ps 64:5; Prov 1:24-26; 17:11; 28:14; Is 5:24; Matt 22:21; Acts 23:5, 13; Rom 2:4-5; 13:1-2; 16:17-18; 1 Cor 1:10; 3:3; Gal 5:9, 20; 2 Tim 1:13; 4:3; Tit 2:7; Jude 3; Job 9:4; Ps 107:11; 1 Cor 12:24-25',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['sending of the holy spirit', 'sending of the holy ghost'],
        references: [
          {
            verses:
              'cf. Matt 26:38; 27:46; Luke 22:44; John 16:7; Acts 2:4, 33; Rom 4:25; 5:5; 1 Cor 15:3-4; Eph 4:8-9; Phil 2:8; 1 Pet 3:18; Rom 6:4; Eph 2:14-16; Heb 5:7; 1 Pet 1:18-19',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['laborers into your harvest', 'laborers into thy harvest'],
        references: [
          {
            verses: 'Luke 10:2',
            credits: [{ work: 'shepherd', place: 'on Prayer Book pp. 55-57' }],
          },
        ],
      },
      {
        after: ['fruit of the spirit', 'fruits of the spirit'],
        references: [
          {
            verses:
              'Gal 5:22-23; Eph 5:9; cf. Ps 25:9; Mark 4:18-19; Luke 8:18; John 15:2; 2 Cor 9:8; Phil 1:9-11; 3:13-14; Col 1:9-11; 1 Thess 2:13; Heb 4:2; 6:1; James 1:21; 1 Tim 1:5',
            credits: [SPCK],
          },
        ],
      },
      {
        after: [
          'diligently to keep your commandments',
          'live after thy commandments',
        ],
        references: [
          {
            verses:
              'cf. Deut 6:17; 30:6; Prov 8:13; 16:6; Jer 32:40; Ezek 36:27; 2 Thess 3:5; 1 John 5:3; Prov 4:23',
            credits: [SPCK],
          },
        ],
      },
      {
        after: [
          'bless and keep all your people',
          'bless and keep all thy people',
        ],
        references: [
          {
            verses:
              'cf. Num 6:22-26; Ps 28:9; 100:3; 122:7; 134:3; John 17:11; Acts 17:26; 1 Thess 5:23; Prov 14:28',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['walk humbly before you', 'walk humbly before thee'],
        references: [
          {
            verses:
              'cf. 2 Sam 23:3; 2 Kings 18:5-6; Ps 17:5; 72:1; 86:11; Prov 8:15; 21:1; 29:25; Acts 13:22; Ps 18:20; 23:3; 27:13; 119:28; Prov 16:12',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['we all may enjoy them', 'in due time we may enjoy them'],
        references: [
          {
            verses:
              'cf. Gen 1:29; 8:22; Ps 65; 104:13-15; 132:15; 145:15-16; Matt 6:11',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['work or travel', 'labor or travel'],
        references: [
          {
            verses:
              'cf. Gen 3:16; 28:20-21; 2 Sam 8:6; Ezra 8:21, 31-32, 35; Ps 41:3; 79:11; 106:46; 107:23-28; 121:8; 126:4; 146:7; Prov 21:31; Matt 9:35; Mark 5:22-24, 41-42; 1 Tim 2:15; James 5:14-15; Gen 35:16-19; Ps 22:9-11; Mark 10:13-16; Acts 12:5; Phil 2:27',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['mercy upon all people', 'mercy upon all mankind'],
        references: [
          {
            verses:
              'Rom 11:32; cf. Ps 130:4; Ezek 33:11; Matt 5:45; 1 Tim 2:1-4; 2 Pet 3:9; Ps 145:9; John 3:16',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['according to your holy word', 'according to thy holy word'],
        references: [
          {
            verses:
              'Ps 119:9; Luke 11:4; 1 John 1:9; cf. 2 Chron 30:18-20; Ps 19:12; Jer 26:13; Luke 13:3; John 6:63; 15:5; Acts 3:26; 5:31; Rom 8:1, 13; 2 Cor 7:10; 1 Tim 1:13; James 1:23-25; 1 Pet 1:2, 22-23; Job 34:32; Ps 39:1; 103:2; Luke 12:47-48; Acts 11:18; 2 Tim 3:15-16',
            credits: [SPCK],
          },
        ],
      },
      {
        after: [
          'son of god we beseech you to hear us',
          'son of god we beseech thee to hear us',
        ],
        references: [
          {
            verses: 'cf. Ps 4:1; Matt 16:16; 20:30; Heb 4:14-16',
            credits: [SPCK],
          },
        ],
      },
      {
        after: [
          'grant us your peace',
          'that takest away the sins of the world',
        ],
        references: [
          {
            verses:
              'Luke 17:13; John 1:29, 36; cf. John 14:27; 16:33; Rom 5:1; Phil 4:7; Rev 7:14; Eph 2:14; Rev 13:8',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: ['US1928.litany'],
    further: [
      { work: 'wheatly', leaf: 184 },
      { work: 'procter', leaf: 440 },
      {
        work: 'compass',
        url: 'https://anglicancompass.com/the-great-litany-a-rookie-anglican-guide/',
      },
    ],
  },
  {
    id: 'supplication',
    title: 'The Supplications',
    opens: ['o lord arise and help us', 'o lord arise help us'],
    books: [{ name: '1662', work: 'bcp1662' }],
    origin: [
      {
        ai: 'This part of the Litany was once a special prayer for times of war.',
        quotes: [
          {
            text: 'This new section is one which was a special intercession in time of war.',
            work: 'procter',
            leaf: 445,
          },
        ],
      },
    ],
    original: { work: 'brightman1', leaf: 427, label: 'Latin text' },
    phrases: [
      {
        after: ['behold our afflictions'],
        references: [
          {
            verses:
              'Ps 59:1; cf. Ex 2:24-25; Is 63:9; Luke 1:68-75; Deut 26:15; Luke 17:13',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['o son of david have mercy upon us'],
        references: [
          {
            verses:
              'Matt 9:27; 15:22; 20:30-31; cf. Job 33:26; Ps 4:1; 34:15; 69:13; Is 49:8; John 9:31; 1 Pet 3:12',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['graciously hear us o lord christ'],
        references: [
          {
            verses:
              'cf. Ps 25:5; Dan 9:18; Luke 22:44; John 14:13-14; Heb 7:25; 13:8; 1 John 5:14-15',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['our infirmities'],
        references: [
          {
            verses:
              'cf. Ps 42:6; 88:4; 102:2; 119:132; Is 53:4-5; 63:15-16; Matt 8:17; Rom 8:26; Heb 4:15',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['evils we now endure'],
        references: [
          {
            verses:
              'Ps 79:9; cf. Ps 69:14-15; 103:13; 106:7-8, 43-45; 119:137; Dan 9:8-9; Heb 8:12; Ezra 9:13',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['purity of life'],
        references: [
          {
            verses: 'Luke 1:74-75',
            credits: [SPCK, { work: 'bailey1', place: 'p. 76', leaf: 113 }],
          },
          {
            verses:
              'cf. Matt 5:8; Rom 6:16, 22; Eph 4:24; James 3:17; 2 Pet 1:5-7; 1 John 3:3; 2 Cor 6:6',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['mediator and advocate jesus christ our lord'],
        references: [
          {
            verses:
              'cf. 1 Sam 2:30; Matt 5:16; John 15:8; 1 Tim 2:5; 1 John 2:1-2; John 14:6; Heb 8:6; 12:24',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['for your names sake', 'for thy names sake'],
        references: [
          {
            verses: 'Ps 44:26',
            credits: [SPCK, { work: 'hatchett', place: 'p. 157' }],
          },
          {
            verses:
              'Ps 79:9; Jer 14:7; cf. Num 10:35; Ps 106:7-8; 12:5; 109:26',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['for your names sake', 'for thy names sake'],
        references: [
          {
            verses:
              'cf. Ex 32:11-13; Ps 12:5; 66:2-3; 79:10; Jer 14:21; Rev 5:13',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['in the time before them', 'in the old time before them'],
        references: [
          {
            verses: 'Ps 44:1',
            credits: [SPCK, { work: 'hatchett', place: 'p. 157' }],
          },
          { verses: 'cf. Ps 78:2-4; Joel 1:2-3; Ps 119:52', credits: [SPCK] },
        ],
      },
      {
        after: ['the sins of your people', 'the sins of thy people'],
        references: [
          {
            verses:
              'Ps 25:16-18; cf. 1 Kings 8:50-51; Matt 12:20; Heb 4:14, 16; Prov 15:13',
            credits: [SPCK],
          },
        ],
      },
      {
        after: ['in your mercy', 'in thy mercy'],
        references: [
          {
            verses:
              'cf. Ps 32:10; 81:7; Is 43:2-3; Mic 7:19; 1 Cor 10:13; 2 Cor 4:8-9; Heb 6:18; Ps 61:4; 71:20',
            credits: [SPCK],
          },
        ],
      },
    ],
    units: [
      'US1928.litany-we-humbly-beseech-thee',
      'US1979.litany-let-thy-mercy',
    ],
    further: [
      { work: 'wheatly', leaf: 197 },
      { work: 'procter', leaf: 445 },
    ],
  },
];
