/*
  Which of the Scripture references in the commentary notes are quotations: by
  the id of a note, the number of a part of its text, counted from 1, and the
  passages whose words that part repeats, exactly or nearly so. The notes put
  "cf." before all the others, which are allusions or passages to compare. For
  references with their own `words`, commentaryReferences.js says so itself.

  The older books do not tell the two apart. These were found by comparing the
  words of each part with the King James Version, and for psalms with the
  psalter too, and then choosing by eye among those that agree in some words. A
  phrase as common as "the Holy Ghost" does not count.
*/
export const QUOTATIONS = {
  exhortation: {
    14: 'Heb 4:16',
  },
  confession: {
    2: 'Ps 119:176',
    4: '2 Chron 28:13',
    5: 'Matt 23:23',
    7: 'Ps 38:3',
    12: 'Tit 2:11-12; 2:12',
  },
  'absolution-lay': {
    2: '1 John 1:7',
  },
  'absolution-long': {
    1: '2 Cor 1:3; 1 Pet 1:3',
    2: 'Ezek 33:11',
    3: 'Luke 24:47',
    7: 'John 8:29',
  },
  preces: {
    1: 'Ps 51:15',
    2: 'Ps 40:13; 70:1',
    3: 'Matt 28:19',
    4: 'Eph 3:21',
  },
  'te-deum': {
    2: 'Ps 66:4',
    4: 'Is 6:2-3; Rev 4:8',
    7: 'Ps 24:10',
    11: 'Ps 110:1; Mark 16:19; Col 3:1',
    13: '1 Pet 1:18-19',
    15: 'Ps 28:9; Jer 31:7, 33',
    19: 'Ps 33:18, 22; 123:3',
    20: 'Ps 31:1; 71:1',
  },
  'gloria-in-excelsis': {
    1: 'Luke 2:14',
    3: 'Rev 11:17',
    4: 'Mark 16:19; Luke 17:13; John 1:14, 29',
    5: 'Ps 92:8; Rev 15:3-4; Phil 2:11',
  },
  'apostles-creed': {
    7: '1 Cor 15:4',
    8: 'Mark 16:19; Heb 10:12; 1 Pet 3:21-22',
    9: 'Acts 10:42; 2 Tim 4:1',
    13: 'Acts 13:38; Eph 1:7',
    15: 'John 12:50; Gal 6:8; 1 Tim 1:16',
  },
  salutation: {
    1: 'Ruth 2:4',
  },
  kyrie: {
    1: 'Ps 6:2; 123:3; Luke 17:13',
  },
  'lords-prayer': {
    1: 'Matt 6:9-13; Luke 11:2-4',
  },
  suffrages: {
    1: 'Ps 85:7',
    3: 'Ps 20:9',
    5: 'Ps 28:9; Jer 31:7',
    8: 'Ps 51:10-11',
  },
  'collect-peace': {
    1: '1 Cor 14:33',
  },
  'collect-sabbath': {
    1: 'Gen 2:2-3; Heb 4',
  },
  'evening-sundays': {
    1: 'Rev 21',
  },
  'evening-perils': {
    1: '2 Sam 22:29',
  },
  'evening-fridays': {
    1: '1 Cor 15:54-57',
  },
  'evening-presence': {
    1: 'Luke 24:13-35',
  },
  'clergy-and-people': {
    1: 'Ps 136:3-4',
  },
  'mission-peoples': {
    1: 'Acts 17:26; Eph 2:17; Is 57:19; Joel 2:28; Acts 2:17',
  },
  'general-thanksgiving': {
    1: '2 Cor 1:3',
    7: 'Col 1:3-5, 26-27',
    9: 'Ps 51:15; Luke 1:75',
  },
  chrysostom: {
    2: 'Acts 1:14',
    3: 'Matt 18:19-20',
    4: 'Ps 145:18-19',
    5: '1 Tim 2:3-4',
    6: 'Luke 18:30',
  },
  'collect-the-first-sunday-of-advent': {
    1: 'Rom 13:12; Eph 5:11',
    3: '1 Pet 4:5; Acts 10:42',
  },
  'collect-the-second-sunday-in-advent': {
    1: 'Rom 15:4',
    7: 'Rom 15:4, 13',
  },
  'collect-the-third-sunday-in-advent': {
    1: 'Mal 3:1; Mark 1:2-3',
    2: '1 Cor 4:1',
    3: 'Luke 1:17',
  },
  'collect-the-fourth-sunday-in-advent': {
    2: 'Heb 12:1',
    3: 'Ps 44:26',
  },
  'collect-the-nativity-of-our-lord': {
    1: 'John 3:16; 1 John 4:9, 14',
    5: 'Tit 3:5',
  },
  'collect-saint-john-the-evangelists-day': {
    3: '1 John 1:6-7; Rev 21:10, 23-24',
  },
  'collect-the-innocents-day': {
    1: 'Ps 8:2; Matt 21:15-16',
  },
  'collect-the-sixth-sunday-after-the-epiphany': {
    1: '1 John 3:8',
    3: 'Tit 3:3-4, 7',
    4: '1 John 3:3',
    5: 'Matt 24:30; Phil 3:21; 1 John 3:2',
  },
  'collect-the-sunday-called-quinquagesima': {
    3: 'Eph 4:3',
  },
  'collect-the-first-day-of-lent': {
    1: 'Wisd 11:23-26',
    3: 'Ps 51:10, 17',
  },
  'collect-the-fourth-sunday-in-lent': {
    1: 'Ezra 9:13-14',
  },
  'collect-good-friday-28': {
    2: '1 Tim 2:1',
  },
  'collect-good-friday-30': {
    2: 'Ezek 18:23, 30',
    3: 'Rom 11:20, 23, 26, 32',
    5: 'John 10:11, 14-16',
  },
  'collect-easter-even': {
    1: 'Rom 6:3-12; Col 2:12',
    3: '1 Cor 15:3-4, 55, 57',
  },
  'collect-the-first-sunday-after-easter': {
    1: 'Rom 4:24-25; 1 Cor 15:3-4',
    2: '1 Cor 5:7-8',
  },
  'collect-sunday-after-ascension-day': {
    1: 'Ps 24:7-10',
    2: 'John 14:16-18',
  },
  'collect-whit-sunday': {
    2: '1 Cor 12:8',
  },
  'collect-the-first-sunday-after-trinity': {
    1: 'Ps 5:11; 9:10; 34:1, 22',
    4: 'Phil 2:13',
  },
  'collect-the-seventh-sunday-after-trinity': {
    1: '1 Chron 29:12; 2 Chron 20:6',
    3: 'Ps 5:11',
  },
  'collect-the-tenth-sunday-after-trinity': {
    1: 'Neh 1:11; Ps 34:15; 1 Pet 3:12',
  },
  'collect-the-eleventh-sunday-after-trinity': {
    3: 'Ps 119:1, 32, 37',
  },
  'collect-the-fourteenth-sunday-after-trinity': {
    1: 'Luke 17:5; 1 Cor 13',
  },
  'collect-the-eighteenth-sunday-after-trinity': {
    2: '1 Pet 1:15-16, 22',
  },
  'collect-the-twenty-third-sunday-after-trinity': {
    1: 'Ps 46:1, 11',
    3: 'Neh 1:6, 11',
  },
  'collect-the-sixth-sunday-after-trinity': {
    1: '1 Cor 2:9',
  },
  'collect-the-twenty-first-sunday-after-trinity': {
    2: '1 John 1:7',
  },
  'collect-saint-matthias-day': {
    2: '2 Cor 11:13-15',
  },
  'collect-saint-marks-day': {
    2: 'Eph 4:14-15; 2 Pet 1:12',
  },
  'collect-saint-philip-and-saint-jamess-day': {
    2: 'John 14:6-9',
    4: 'Matt 7:14',
  },
  'collect-saint-john-baptists-day': {
    2: 'Matt 3:1-3, 8; Luke 3:2-3',
  },
  'collect-saint-peters-day': {
    5: 'James 1:12; 1 Pet 5:2-4, 10',
  },
  'collect-saint-matthew-the-apostle': {
    1: 'Matt 9:9; Mark 2:14; Luke 5:27-29',
  },
  'collect-saint-luke-the-evangelist': {
    1: '2 Cor 8:18; Col 4:14',
  },
  'collect-saint-simon-and-saint-jude-apostles': {
    1: 'Ps 118:22-23; Is 28:16; Matt 21:42; Eph 2:19-22; 1 Pet 2:6',
    2: '1 Cor 1:10; Eph 4:3-6, 13',
    3: 'Eph 2:21; 1 Pet 2:5',
  },
  'collect-all-saints-day': {
    1: 'Col 2:2, 19',
    3: '1 Cor 2:9',
  },
  'collect-saint-stephens-day': {
    2: 'Acts 7:55-56; Rom 8:18; 1 Pet 4:13-14, 19',
    3: 'Acts 9:17',
  },
  'collect-ember-days': {
    1: 'Matt 7:11; James 1:17',
  },
  'collect-tuesday-of-easter-week': {
    1: '2 Tim 1:10',
  },
  'collect-wednesday-of-easter-week': {
    1: 'Luke 24:35',
  },
  'collect-the-fourth-sunday-of-easter': {
    1: 'John 10',
  },
  'collect-proper-24': {
    1: 'Rom 8:15, 19-21',
  },
  'collect-saint-peter-and-saint-paul': {
    1: '1 Cor 3:11',
  },
  'collect-holy-cross-day': {
    1: 'Matt 16:24',
  },
  'collect-of-a-martyr': {
    1: '1 Pet 3:15',
  },
  'collect-of-a-missionary-or-evangelist': {
    1: 'Eph 3:8',
  },
  'collect-of-a-pastor': {
    1: '1 Cor 4:1',
  },
  'collect-of-a-teacher-of-the-faith': {
    1: 'Eph 4:21; John 17:3',
  },
  'collect-of-a-monastic-or-religious': {
    1: '2 Cor 8:9; Eph 6:5',
  },
  'collect-of-an-ecumenist': {
    1: '1 Cor 3:11',
  },
  'collect-of-a-reformer-of-the-church': {
    1: 'Eph 5:8',
  },
  'collect-of-any-commemoration-i': {
    1: 'Heb 12:1-2',
  },
  litany: {
    2: 'Luke 17:13',
    3: 'John 15:26',
    5: 'Ps 79:8; 85:4-5; Joel 2:17; 1 Pet 1:18-19',
    8: 'Eph 4:17-18, 31',
    14: '2 Cor 1:3-4',
    15: 'Ps 107:7',
    18: '2 Sam 7:29',
    24: 'Gal 5:22-23; Eph 5:9',
    25: '2 Pet 2:1-2',
    26: 'Rom 16:20',
    29: 'Ps 146:9; Jer 49:11',
    30: 'Rom 11:32',
    33: 'Ps 119:9; Luke 11:4; 1 John 1:9',
    35: 'Luke 17:13; John 1:29, 36',
  },
  supplication: {
    1: 'Ps 44:26; 79:9; Jer 14:7',
    2: 'Ps 44:1',
    5: 'Ps 59:1',
    7: 'Matt 9:27; 15:22; 20:30-31',
    9: 'Ps 33:22',
    11: 'Ps 79:9',
    13: 'Luke 1:74-75',
  },
  'prayer-24-for-rain': {
    1: 'Matt 6:31-33',
  },
  'prayer-35-for-the-royal-family': {
    4: '2 Pet 1:11',
  },
  'prayer-40-for-all-sorts-and-conditions-of-men': {
    2: 'Ps 67:1-2',
    5: 'Eph 4:1-3',
  },
  'prayer-45-for-those-who-serve-others': {
    1: 'Mark 10:45',
  },
  'prayer-80-for-trustfulness-in-times-of-worry-and-anxiety': {
    1: '1 Pet 5:7',
  },
  'prayer-100-for-the-answering-of-prayer': {
    2: 'Ps 17:6; 88:1-2',
    3: '1 John 5:14-15',
  },
  'prayer-108-after-public-worship': {
    1: 'Ps 44:1; Luke 8:15, 21; John 15:2, 8; Col 1:5-6, 9-10',
  },
  'prayer-123-for-deliverance-from-peril': {
    1: 'Ps 61:2-3; Prov 18:10',
    3: 'Ps 124:1-7',
    4: 'Is 37:20',
  },
  'prayer-109-for-watchfulness': {
    1: 'Matt 25:6',
  },
};
