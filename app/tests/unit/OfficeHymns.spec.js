// @vitest-environment jsdom

import { mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { nextTick } from 'vue';

import DisplaySettings from '@/components/DisplaySettings.vue';
import OfficeContents from '@/components/OfficeContents.vue';
import OfficeLines from '@/components/OfficeLines.vue';
import { HYMNER_HYMNS } from '@/data/hymnerHymns';
import { KEN_HYMNS } from '@/data/kenHymns';
import { OFFICE_HYMNS } from '@/data/officeHymns';
import { SAINTS_DAY_HYMNS } from '@/data/saintsDayHymns';
import {
  CHOICE_KEY,
  STORAGE_KEY,
  adventSunday,
  easterDay,
  hymnPageUrl,
  hymnSeason,
  officeHymnFor,
  officeHymnNumber,
  officeHymns,
  reloadOfficeHymns,
  setHymnChoice,
  setShowOfficeHymns,
} from '@/helpers/officeHymns';
import ui from '@/ui';

const d = (iso) => {
  const [y, m, day] = iso.split('-').map(Number);
  return new Date(y, m - 1, day);
};
const mp = (iso) => officeHymnNumber('morning_prayer', d(iso));
const ep = (iso) => officeHymnNumber('evening_prayer', d(iso));

beforeEach(() => {
  window.localStorage.clear();
  reloadOfficeHymns();
});

describe('the calendar', () => {
  it('finds Easter and Advent Sunday', () => {
    expect(easterDay(2025)).toEqual(d('2025-04-20'));
    expect(easterDay(2026)).toEqual(d('2026-04-05'));
    expect(easterDay(2027)).toEqual(d('2027-03-28'));
    expect(adventSunday(2025)).toEqual(d('2025-11-30'));
    expect(adventSunday(2026)).toEqual(d('2026-11-29'));
    expect(adventSunday(2027)).toEqual(d('2027-11-28'));
  });

  it('names the seasons of the hymn book', () => {
    expect(hymnSeason(d('2026-12-17'))).toBe('advent');
    expect(hymnSeason(d('2026-12-25'))).toBe('christmas');
    expect(hymnSeason(d('2027-01-05'))).toBe('christmas');
    expect(hymnSeason(d('2027-01-13'))).toBe('epiphany');
    expect(hymnSeason(d('2027-01-14'))).toBe('epiphanyToLent');
    expect(hymnSeason(d('2027-02-10'))).toBe('lent');
    expect(hymnSeason(d('2027-02-28'))).toBe('midLent');
    expect(hymnSeason(d('2027-03-14'))).toBe('passiontide');
    expect(hymnSeason(d('2027-03-25'))).toBe('triduum');
    expect(hymnSeason(d('2027-04-04'))).toBe('easter');
    expect(hymnSeason(d('2027-05-06'))).toBe('ascension');
    expect(hymnSeason(d('2027-05-16'))).toBe('whitsun');
    expect(hymnSeason(d('2027-05-23'))).toBe('trinitySunday');
    expect(hymnSeason(d('2027-05-24'))).toBe('trinity');
  });
});

describe('the hymn for each office', () => {
  it('follows Advent and Christmas', () => {
    expect(mp('2026-12-17')).toBe(2);
    expect(ep('2026-12-17')).toBe(1);
    // The Saturday before Advent Sunday: Trinity season in the morning, the
    // first Evensong of Advent at night.
    expect(mp('2026-11-28')).toBe(57);
    expect(ep('2026-11-28')).toBe(1);
    expect(mp('2026-12-24')).toBe('H3');
    expect(ep('2026-12-24')).toBe(14);
    expect(mp('2026-12-25')).toBe(17);
    expect(ep('2026-12-25')).toBe(18);
    expect(ep('2027-01-05')).toBe(38);
    expect(mp('2027-01-06')).toBe('H9');
  });

  it('gives each day its own hymn from the Epiphany till Lent', () => {
    // Thursday 14 January 2027
    expect(mp('2027-01-14')).toBe('H23');
    expect(ep('2027-01-14')).toBe(61);
    expect(ep('2027-01-16')).toBe(49); // Saturday
    expect(mp('2027-01-17')).toBe(50); // Sunday
    expect(ep('2027-01-17')).toBe(51);
    expect(mp('2027-01-18')).toBe(52); // Monday
    expect(ep('2027-01-18')).toBe(58);
    // Shrove Tuesday keeps its weekday hymn; Lent begins on Ash Wednesday.
    expect(ep('2027-02-09')).toBe(59);
    expect(mp('2027-02-10')).toBe(66);
    expect(ep('2027-02-10')).toBe(65);
  });

  it('follows Lent and Passiontide, with none from Maundy Thursday', () => {
    expect(ep('2027-02-27')).toBe(67); // first Evensong of Lent III
    expect(mp('2027-02-28')).toBe('H36');
    expect(ep('2027-03-13')).toBe(94); // first Evensong of Passion Sunday
    expect(mp('2027-03-14')).toBe(96);
    expect(ep('2027-03-24')).toBe(94); // Wednesday in Holy Week
    expect(mp('2027-03-25')).toBeNull(); // Maundy Thursday
    expect(ep('2027-03-26')).toBeNull(); // Good Friday
    expect(mp('2027-03-28')).toBeNull(); // Easter Day
    expect(ep('2027-03-28')).toBeNull();
  });

  it('follows Eastertide to Trinity Sunday and the season after', () => {
    expect(ep('2027-04-03')).toBe(125); // first Evensong of Low Sunday
    expect(mp('2027-04-04')).toBe(123);
    expect(ep('2027-05-05')).toBe(141); // Ascension Eve
    expect(mp('2027-05-06')).toBe(142);
    expect(ep('2027-05-15')).toBe(150); // Whitsun Eve
    expect(mp('2027-05-16')).toBe(150);
    expect(ep('2027-05-16')).toBe(151);
    expect(ep('2027-05-22')).toBe(159); // first Evensong of Trinity Sunday
    expect(mp('2027-05-23')).toBe(160);
    expect(ep('2027-05-23')).toBe(159);
    expect(mp('2027-05-24')).toBe(52);
    expect(ep('2027-05-24')).toBe(51);
    expect(ep('2027-05-29')).toBe(164); // Saturday
  });

  const run = (office, first, days) =>
    Array.from({ length: days }, (_, i) => {
      const day = d(first);
      day.setDate(day.getDate() + i);
      return officeHymnNumber(office, day);
    });

  it('has the hymns of Mattins and Lauds day about in a season of its own', () => {
    expect(run('morning_prayer', '2026-12-15', 4)).toEqual([2, 'H3', 2, 'H3']);
    expect(run('morning_prayer', '2027-02-15', 3)).toEqual(['H32', 66, 'H32']);
    expect(run('morning_prayer', '2027-05-17', 3)).toEqual(['H47', 150, 'H47']);
  });

  it('leaves the morning a hymn the evening does not have', () => {
    let day = d('2026-01-01');
    while (day < d('2028-01-01')) {
      const morning = officeHymnNumber('morning_prayer', day);
      if (morning !== null) {
        expect(morning, day.toDateString()).not.toBe(
          officeHymnNumber('evening_prayer', day)
        );
      }
      day = new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1);
    }
  });

  it('goes through Mattins, Lauds and Prime in three weeks of other days', () => {
    const hymns = run('morning_prayer', '2027-06-06', 21);
    expect(new Set(hymns)).toEqual(
      new Set([
        ...[165, 'H14', 'H17', 'H20', 'H23', 'H26', 'H29'],
        ...['H56', 52, 53, 54, 55, 56, 57],
        'H101',
      ])
    );
    expect(hymns.filter((hymn) => hymn === 'H101')).toHaveLength(7);
    // A weekday's hymn comes only on its own day.
    const mondays = [1, 8, 15].map((i) => hymns[i]);
    expect(new Set(mondays)).toEqual(new Set(['H14', 52, 'H101']));
  });

  it('gives Midday Prayer the hymns of Terce, Sext and None in turn', () => {
    expect(run('midday_prayer', '2026-12-16', 4)).toEqual([
      261,
      'H105',
      'H102',
      261,
    ]);
    // Whitsun Day and the three days after have Veni Creator.
    expect(run('midday_prayer', '2027-05-16', 5)).toEqual([
      ...Array(4).fill('H103'),
      'H102',
    ]);
    // None from Maundy Thursday till Low Sunday.
    expect(run('midday_prayer', '2027-03-25', 10)).toEqual(
      Array(10).fill(null)
    );
    expect(officeHymnNumber('family_morning_prayer', d('2026-12-17'))).toBe(
      null
    );
  });

  it('has the words of every hymn it names, for every day of two years', () => {
    let day = d('2026-01-01');
    while (day < d('2028-01-01')) {
      for (const office of [
        'morning_prayer',
        'midday_prayer',
        'evening_prayer',
        'compline',
      ]) {
        const number = officeHymnNumber(office, day);
        if (number === null) continue;
        const hymn = officeHymnFor(office, day);
        expect(
          `${hymn.book ? 'H' : ''}${hymn.numberInBook ?? hymn.number}`
        ).toBe(String(number));
        expect(hymn.verses.at(-1).at(-1)).toMatch(/Amen\.$/);
      }
      day = new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1);
    }
  });

  it('keeps each hymn whole: verses of even length, ending in a doxology', () => {
    for (const [number, hymn] of Object.entries(OFFICE_HYMNS)) {
      expect(hymn.verses.length, number).toBeGreaterThan(1);
      expect(hymn.latin && hymn.author && hymn.translator, number).toBeTruthy();
      // A sequence: its verses lengthen in pairs, with no doxology.
      if (number === '22') continue;
      const lines = hymn.verses[0].length;
      for (const verse of hymn.verses) expect(verse.length, number).toBe(lines);
      // The book prints no Amen after the hymns of Saint Mary Magdalene.
      if (number === '230' || number === '231') continue;
      expect(hymn.verses.at(-1).at(-1), number).toMatch(/Amen\.$/);
    }
  });
});

describe("the hymns of saints' days", () => {
  const morning = (iso, feast) =>
    officeHymnNumber('morning_prayer', d(iso), feast);
  const evening = (iso, feast) =>
    officeHymnNumber('evening_prayer', d(iso), feast);

  // The holy days of 2026 as the app's calendar names them, with the hymns of
  // the eve, the morning, and the evening.
  it.each([
    ['2026-01-19', 'Confession of Peter the Apostle', 174, 175, 176],
    ['2026-01-26', 'Conversion of Paul the Apostle', 174, 175, 176],
    [
      '2026-02-02',
      'The Presentation of Our Lord Jesus Christ in the Temple (Candlemas)',
      208,
      214,
      22,
    ],
    ['2026-02-24', 'Matthias the Apostle', 174, 175, 176],
    [
      '2026-03-19',
      'Joseph, Husband of the Virgin Mary and Guardian of Jesus',
      188,
      188,
      189,
    ],
    [
      '2026-03-25',
      'The Annunciation of our Lord Jesus Christ to the Virgin Mary',
      213,
      214,
      213,
    ],
    ['2026-04-25', 'Mark the Evangelist', 123, 124, 124],
    ['2026-05-01', 'Philip and James, Apostles', 123, 124, 124],
    [
      '2026-06-01',
      'The Visitation of the Virgin Mary to Elizabeth and Zechariah',
      228,
      229,
      228,
    ],
    ['2026-06-11', 'Barnabas the Apostle', 174, 175, 176],
    ['2026-06-24', 'The Nativity of John the Baptist', 223, 224, 223],
    ['2026-06-29', 'Peter and Paul, Apostles', 226, 175, 226],
    ['2026-07-22', 'Mary Magdalene', 230, 231, 231],
    ['2026-07-25', 'James the Elder, Apostle', 174, 175, 176],
    [
      '2026-08-06',
      'The Transfiguration of Our Lord Jesus Christ',
      233,
      234,
      233,
    ],
    [
      '2026-08-15',
      'The Virgin Mary, Mother of our Lord Jesus Christ',
      213,
      214,
      213,
    ],
    ['2026-08-24', 'Bartholomew the Apostle', 174, 175, 176],
    ['2026-09-14', 'Holy Cross Day', 94, 95, 96],
    ['2026-09-21', 'Matthew, Apostle and Evangelist', 174, 175, 176],
    ['2026-09-29', 'Holy Michael and All Angels', 241, 242, 241],
    ['2026-10-19', 'Luke the Evangelist and Companion of Paul', 174, 175, 176],
    [
      '2026-10-23',
      'James of Jerusalem, Bishop and Martyr, Brother of our Lord',
      180,
      180,
      181,
    ],
    ['2026-10-28', 'Simon and Jude, Apostles', 174, 175, 176],
    ['2026-11-01', "All Saints' Day", 249, 249, 249],
    ['2026-11-30', 'Andrew the Apostle', 174, 175, 176],
    ['2026-12-21', 'Thomas the Apostle', 174, 175, 176],
    ['2026-12-26', 'Stephen, Deacon and Martyr', 31, 180, 31],
    ['2026-12-28', 'John, Apostle and Evangelist', 174, 175, 176],
    ['2026-12-29', 'The Holy Innocents', 182, 182, 183],
  ])('%s: %s', (iso, feast, eve, inMorning, inEvening) => {
    const before = d(iso);
    before.setDate(before.getDate() - 1);
    expect(officeHymnNumber('evening_prayer', before, `Eve of ${feast}`)).toBe(
      eve
    );
    expect(morning(iso, feast)).toBe(inMorning);
    expect(evening(iso, feast)).toBe(inEvening);
  });

  it("give way to the season's on other days, and to a Sunday", () => {
    expect(evening('2026-11-29', 'The First Sunday in Advent')).toBe(1);
    expect(morning('2026-11-30', undefined)).toBe('H3');
    expect(
      evening(
        '2026-12-24',
        'Eve of The Nativity of our Lord Jesus Christ: Christmas Day'
      )
    ).toBe(14);
    expect(
      morning(
        '2026-02-15',
        'The Last Sunday of Epiphany: Transfiguration, or Quinquagesima'
      )
    ).toBe(50);
    expect(
      morning('2027-01-01', 'The Circumcision and Holy Name of our Lord')
    ).toBe(17);
  });

  it('leave Midday Prayer its own hymn', () => {
    expect(
      officeHymnNumber('midday_prayer', d('2026-11-30'), 'Andrew the Apostle')
    ).toBe('H102');
  });

  it('have words for every hymn and verse the table names', () => {
    const hymns = SAINTS_DAY_HYMNS.flatMap((day) => [
      day,
      ...(day.eastertide ? [day.eastertide] : []),
    ]).flatMap(({ eve, morning: m, evening: e }) => [eve, m, e]);
    for (const hymn of hymns) {
      const words = OFFICE_HYMNS[hymn.number ?? hymn];
      expect(words, JSON.stringify(hymn)).toBeTruthy();
      for (const n of hymn.verses || [])
        expect(words.verses[n - 1]).toBeTruthy();
    }
  });

  it('are cut to the verses the book appoints, with their numbers', () => {
    const hymn = officeHymnFor(
      'morning_prayer',
      d('2026-12-29'),
      'The Holy Innocents'
    );
    expect(hymn.verseNumbers).toEqual([1, 4, 5]);
    expect(hymn.verses.map(([first]) => first)).toEqual([
      'The merits of the Saints,',
      'What tongue may here declare,',
      'To thee, O Lord most high,',
    ]);
    // The hymn itself is left whole.
    expect(OFFICE_HYMNS[182].verses).toHaveLength(5);
  });
});

describe('the hymns at Compline', () => {
  const compline = (iso, feast) => officeHymnFor('compline', d(iso), feast);
  const ending = (iso, feast) =>
    compline(iso, feast)
      .verses.slice(4)
      .map(([first]) => first);

  // Easter 2027 is March 28. The first and last days of each hymn.
  it.each([
    ['2026-12-23', 264],
    ['2026-12-24', 107], // Christmas Eve
    ['2027-01-13', 107], // the octave of the Epiphany
    ['2027-01-14', 264],
    ['2027-02-10', 264], // Ash Wednesday
    ['2027-02-13', 264],
    ['2027-02-14', 108], // the First Sunday in Lent
    ['2027-03-13', 108],
    ['2027-03-14', 109], // Passion Sunday
    ['2027-03-24', 109], // Wednesday in Holy Week
    ['2027-03-25', undefined], // Maundy Thursday
    ['2027-03-28', undefined], // Easter Day
    ['2027-04-03', undefined],
    ['2027-04-04', 110], // Low Sunday
    ['2027-05-05', 110],
    ['2027-05-06', 111], // Ascension Day
    ['2027-05-14', 111],
    ['2027-05-15', 107], // Whitsun Eve
    ['2027-05-16', 112], // Whitsun Day
    ['2027-05-19', 112],
    ['2027-05-20', 107],
    ['2027-05-22', 107],
    ['2027-05-23', 107], // Trinity Sunday
    ['2027-05-24', 264],
    ['2027-11-28', 264], // Advent Sunday
  ])('%s: %s', (iso, number) => {
    const hymn = compline(iso);
    expect(hymn?.numberInBook ?? hymn?.number).toBe(number);
  });

  it('take Salvator mundi on holy days and their eves, but not in Lent or Eastertide', () => {
    const number = (iso, feast) =>
      compline(iso, feast).numberInBook ?? compline(iso, feast).number;
    expect(number('2026-11-29', 'Eve of Andrew the Apostle')).toBe(107);
    expect(number('2026-11-30', 'Andrew the Apostle')).toBe(107);
    expect(number('2026-12-01', 'Tuesday after the First Sunday')).toBe(264);
    expect(number('2026-03-19', 'Joseph, Husband of the Virgin Mary')).toBe(
      108
    );
    expect(number('2026-05-01', 'Philip and James, Apostles')).toBe(110);
  });

  it('end with the doxology of the day', () => {
    const virginBorn = ['All honour, laud, and glory be,'];
    const ordinary = ['All laud to God the Father be;'];
    expect(ending('2026-12-24')).toEqual(virginBorn);
    expect(ending('2027-01-06')).toEqual(['All glory, Lord, to thee we pay']);
    expect(ending('2027-01-25', 'Conversion of Paul the Apostle')).toEqual(
      virginBorn
    );
    expect(
      ending('2027-02-02', 'The Presentation of Our Lord Jesus Christ')
    ).toEqual(virginBorn);
    expect(ending('2027-08-15', 'The Virgin Mary, Mother of our Lord')).toEqual(
      virginBorn
    );
    expect(ending('2027-08-24', 'Bartholomew the Apostle')).toEqual(ordinary);
    expect(ending('2027-05-15')).toEqual([
      'Be thou our Joy, and thou our Guard,',
      'All glory, Lord, to thee we pay,',
    ]);
    expect(ending('2027-05-20')).toEqual([
      'Thou once in every holy breast',
      'To God the Father, God the Son,',
    ]);
    expect(ending('2027-05-23')).toEqual(ordinary);
    // The hymn itself is left as it was.
    expect(HYMNER_HYMNS[107].verses).toHaveLength(4);
  });

  it('keep the Feast of the Holy Name with its own ending', () => {
    for (const feast of [
      'The Circumcision and Holy Name of our Lord',
      'The Holy Name of Our Lord Jesus Christ',
    ]) {
      const hymn = compline('2027-01-01', feast);
      expect(hymn.numberInBook).toBe(112);
      expect(hymn.verses[0].at(-1)).toMatch(/^These be thy titles, Jesu/);
    }
    const whitsun = compline('2027-05-16').verses[0];
    expect(whitsun).toHaveLength(12);
    expect(whitsun.at(-1)).toMatch(/^O may he save us/);
  });

  it('and the others from The Hymner keep each verse whole', () => {
    for (const [number, hymn] of Object.entries(HYMNER_HYMNS)) {
      if (number === '112') continue;
      const lines = hymn.verses[0].length;
      for (const verse of hymn.verses) {
        expect(verse, number).toHaveLength(lines);
      }
    }
  });

  it('name and link their own book', () => {
    setShowOfficeHymns(true);
    const show = (date) =>
      mount(OfficeLines, {
        props: {
          modules: MODULES.compline,
          hymnFor: { office: 'compline', date: d(date) },
        },
      });
    const lent = show('2027-02-14');
    const link = lent.get('.office-hymn__credit a');
    expect(link.text()).toBe('The Hymner (1905), no. 108');
    expect(link.attributes('href')).toBe(
      'https://archive.org/details/TheHymner/page/n123/mode/1up'
    );
    expect(lent.findAll('.office-hymn__number')).toHaveLength(7);
    // The sequence has no verses to number.
    const whitsun = show('2027-05-16');
    expect(whitsun.findAll('.office-hymn__verse')).toHaveLength(12);
    expect(whitsun.find('.office-hymn__number').exists()).toBe(false);
    expect(show('2027-03-26').find('.office-hymn').exists()).toBe(false);
  });
});

describe('the doxology of the day hours', () => {
  const lastVerses = (office, iso, feast) =>
    officeHymnFor(office, d(iso), feast)
      .verses.slice(2)
      .map(([first]) => first);

  it('is the ordinary one on ordinary days', () => {
    expect(lastVerses('midday_prayer', '2026-12-18')).toEqual([
      'O Father, that we ask be done,',
    ]);
    expect(lastVerses('midday_prayer', '2026-12-16')).toEqual([
      OFFICE_HYMNS[261].verses.at(-1)[0],
    ]);
    expect(lastVerses('morning_prayer', '2027-06-08').at(-1)).toMatch(/^All/);
  });

  it('changes with the season and on feasts of the Virgin Mary', () => {
    const virginBorn = 'All honour, laud, and glory be,';
    // Terce, Sext and None alike: the three days have one each.
    for (const iso of ['2026-12-28', '2026-12-29', '2026-12-30']) {
      expect(lastVerses('midday_prayer', iso)).toEqual([virginBorn]);
    }
    for (const iso of ['2027-04-05', '2027-04-06', '2027-04-07']) {
      expect(lastVerses('midday_prayer', iso)).toEqual([
        "We pray thee, King with glory deck'd,",
        'To thee who, dead, again dost live,',
      ]);
    }
    expect(
      lastVerses('midday_prayer', '2027-08-15', 'The Virgin Mary, Mother')
    ).toEqual([virginBorn]);
    // The hymns themselves are left as they were.
    expect(OFFICE_HYMNS[261].verses).toHaveLength(3);
    expect(HYMNER_HYMNS[102].verses).toHaveLength(2);
  });
});

describe('the hymns of the eight hours', () => {
  const HOURS = [
    'matins',
    'lauds',
    'prime',
    'terce',
    'sext',
    'none',
    'vespers',
    'compline',
  ];
  const day = (iso, feast) =>
    HOURS.map((hour) => officeHymnNumber(hour, d(iso), feast));

  it.each([
    ['2026-12-17', [2, 'H3', 'H101', 'H102', 261, 'H105', 1, 264]],
    ['2026-12-25', [17, 18, 'H101', 'H102', 261, 'H105', 18, 'H107']],
    ['2027-01-18', ['H14', 52, 'H101', 'H102', 261, 'H105', 58, 264]],
    ['2027-02-14', ['H32', 66, 'H101', 'H102', 261, 'H105', 65, 'H108']],
    ['2027-03-26', Array(8).fill(null)], // Good Friday
    ['2027-05-16', [150, 'H47', 'H101', 'H103', 261, 'H105', 151, 'H112']],
    ['2027-06-06', [165, 'H56', 'H101', 'H102', 261, 'H105', 51, 264]],
  ])('%s', (iso, hymns) => {
    expect(day(iso)).toEqual(hymns);
  });

  it.each([
    ['2026-11-30', 'Andrew the Apostle', 175, 176],
    ['2027-05-01', 'Philip and James, Apostles', 123, 124],
    ['2027-06-24', 'The Nativity of John the Baptist', 224, 'H81'],
    ['2027-06-29', 'Peter and Paul, Apostles', 175, 176],
    ['2027-07-22', 'Mary Magdalene', 'H86', 231],
    ['2027-08-06', 'The Transfiguration of Our Lord', 'H91', 234],
    ['2027-08-15', 'The Virgin Mary, Mother of our Lord', 214, 'H73'],
    ['2027-09-29', 'Holy Michael and All Angels', 241, 242],
    ['2026-12-26', 'Stephen, Deacon and Martyr', 180, 31],
  ])('%s: %s has its own at Matins and Lauds', (iso, feast, matins, lauds) => {
    expect(day(iso, feast).slice(0, 3)).toEqual([matins, lauds, 'H101']);
    for (const hour of ['matins', 'lauds']) {
      expect(officeHymnFor(hour, d(iso), feast).verses.length).toBeGreaterThan(
        1
      );
    }
  });

  it("divide Bishop Ken's between them", () => {
    setHymnChoice('ken');
    const starts = HOURS.map(
      (hour) => officeHymnFor(hour, d('2026-12-17')).verses[0][0]
    );
    expect(starts).toEqual([
      'My God, now I from sleep awake,',
      'Awake, my soul, and with the sun',
      'All praise to thee, who safe hast kept,',
      'Come, holy Ghost, with God the Son,',
      'O God of truth, O Lord of might,',
      "O God, Creation's secret force,",
      'All praise to thee, my God, this night,',
      "All praise to thee, in light array'd,",
    ]);
  });

  it('come after the Invitatory at Matins, whatever its canticle', () => {
    setShowOfficeHymns(true);
    const text = mount(OfficeLines, {
      props: {
        modules: [
          {
            name: 'Invitatory',
            lines: [{ content: 'Venite', line_type: 'heading' }],
          },
          {
            name: 'Psalms',
            lines: [{ content: 'The Psalm Appointed', line_type: 'heading' }],
          },
        ],
        hymnFor: { office: 'matins', date: d('2026-12-17') },
      },
    }).text();
    const places = [
      'Venite',
      'A suitable hymn may be sung.',
      'High Word of God',
      'The Psalm Appointed',
    ].map((words) => text.indexOf(words));
    expect(places).not.toContain(-1);
    expect(places).toEqual([...places].sort((a, b) => a - b));
  });
});

describe("Bishop Ken's hymns", () => {
  const hymn = (office, iso = '2026-12-17', feast) =>
    officeHymnFor(office, d(iso), feast);
  const firstLine = (office, iso, feast) =>
    hymn(office, iso, feast).verses[0][0];

  beforeEach(() => setHymnChoice('ken'));

  it('take the place of the appointed ones, the same every day', () => {
    for (const [iso, feast] of [
      ['2026-12-17'],
      ['2027-03-26'], // Good Friday
      ['2026-11-30', 'Andrew the Apostle'],
    ]) {
      expect(firstLine('morning_prayer', iso, feast)).toBe(
        'Awake, my soul, and with the sun'
      );
      expect(firstLine('evening_prayer', iso, feast)).toBe(
        'All praise to thee, my God, this night,'
      );
      expect(firstLine('compline', iso, feast)).toBe(
        "All praise to thee, in light array'd,"
      );
    }
    // He wrote none for the day.
    expect(hymn('midday_prayer').numberInBook).toBe(105);
  });

  it('are whole, but for the first half of the one for midnight', () => {
    expect(hymn('morning_prayer').verses).toHaveLength(14);
    expect(hymn('evening_prayer').verses).toHaveLength(12);
    expect(KEN_HYMNS.midnight.verses).toHaveLength(13);
    expect(hymn('compline').verseNumbers).toEqual([7, 8, 9, 10, 11, 12, 13]);
    for (const { verses } of Object.values(KEN_HYMNS)) {
      for (const verse of verses) expect(verse).toHaveLength(4);
      expect(verses.at(-1)[0]).toBe(
        'Praise God, from whom all blessings flow,'
      );
    }
  });

  it('name him and his book', () => {
    setShowOfficeHymns(true);
    const page = mount(OfficeLines, {
      props: {
        modules: MODULES.compline,
        hymnFor: { office: 'compline', date: d('2026-12-17') },
      },
    });
    expect(page.get('.office-hymn__latin').text()).toBe('A Midnight Hymn');
    expect(page.get('.office-hymn__number').text()).toBe('7');
    const credit = page.get('.office-hymn__credit');
    expect(credit.text().replace(/\s+/g, ' ')).toBe(
      'Bishop Thomas Ken, 1637–1711. A Manual of Prayers (1725), verses 7–13.'
    );
    expect(credit.get('a').attributes('href')).toBe(
      'https://archive.org/details/amanualprayersf03kengoog/page/n138/mode/1up'
    );
  });

  it('are remembered on this device, the appointed ones being the default', () => {
    expect(window.localStorage.getItem(CHOICE_KEY)).toBe('ken');
    officeHymns.choice = 'appointed';
    reloadOfficeHymns();
    expect(officeHymns.choice).toBe('ken');
    window.localStorage.setItem(CHOICE_KEY, 'other');
    reloadOfficeHymns();
    expect(officeHymns.choice).toBe('appointed');
  });
});

describe('the choice of hymns in the Display panel', () => {
  it('is offered while hymns are on', async () => {
    const panel = mount(DisplaySettings, { global: { plugins: [ui] } });
    const choice = () => panel.find('[aria-label="Which hymns"]');
    expect(choice().exists()).toBe(false);
    setShowOfficeHymns(true);
    await nextTick();
    await choice().findAll('button')[1].trigger('click');
    expect(officeHymns.choice).toBe('ken');
  });
});

const MODULES = {
  morning_prayer: [
    {
      name: 'Intercessions, Thanksgivings, and Praise',
      lines: [
        {
          content: 'Intercessions, Thanksgivings, and Praise',
          line_type: 'heading',
        },
        { content: 'A hymn or anthem may be sung.', line_type: 'rubric' },
        {
          content: 'Let us pause to offer our own intercessions.',
          line_type: 'leader',
        },
      ],
    },
    {
      name: 'Final Prayers',
      lines: [{ content: 'The General Thanksgiving', line_type: 'heading' }],
    },
  ],
  midday_prayer: [
    {
      name: 'Invitatory',
      lines: [
        { content: 'Invitatory', line_type: 'heading' },
        {
          content: 'O God, make speed to save us;',
          line_type: 'leader_dialogue',
        },
      ],
    },
    {
      name: 'Psalms',
      lines: [{ content: 'The Psalms', line_type: 'heading' }],
    },
  ],
  compline: [
    {
      name: 'Scripture',
      lines: [
        { content: 'The Reading', line_type: 'heading' },
        { content: 'Thanks be to God.', line_type: 'congregation_dialogue' },
      ],
    },
    {
      name: 'Prayers',
      lines: [{ content: 'The Prayers', line_type: 'heading' }],
    },
  ],
};

function officeText(office, date) {
  return mount(OfficeLines, {
    props: { modules: MODULES[office], hymnFor: { office, date: d(date) } },
  }).text();
}

describe('in the office', () => {
  it('is left out until the reader turns hymns on', () => {
    expect(officeText('morning_prayer', '2026-12-17')).not.toContain(
      'High Word of God'
    );
  });

  it('follows the rubric for a hymn in Morning Prayer, with its credit', () => {
    setShowOfficeHymns(true);
    const text = officeText('morning_prayer', '2026-12-17');
    expect(text.indexOf('A hymn or anthem may be sung.')).toBeLessThan(
      text.indexOf('High Word of God')
    );
    // Right after the rubric, before the rest of the section.
    expect(text.indexOf('High Word of God')).toBeLessThan(
      text.indexOf('Let us pause')
    );
    expect(text).toContain('Verbum supernum prodiens');
    expect(text).toContain('The English Hymnal (1906), no. 2');
  });

  it.each(['morning_prayer', 'evening_prayer'])(
    'comes between the collects and the Great Litany at %s',
    (office) => {
      setShowOfficeHymns(true);
      const module = (name, heading) => ({
        name,
        lines: [
          { content: heading, line_type: 'heading' },
          { content: `Text of ${name}.`, line_type: 'leader' },
        ],
      });
      const text = mount(OfficeLines, {
        props: {
          modules: [
            module('Additional Collects', 'A Collect for Grace'),
            module('Great Litany', 'The Great Litany'),
          ],
          hymnFor: { office, date: d('2026-12-23') },
        },
      }).text();
      const places = [
        'Text of Additional Collects.',
        'A hymn or anthem may be sung.',
        office === 'morning_prayer' ? 'High Word of God' : 'Creator of the',
        'The Great Litany',
      ].map((words) => text.indexOf(words));
      expect(places).not.toContain(-1);
      expect(places).toEqual([...places].sort((a, b) => a - b));
    }
  );

  it('adds the Prayer Book rubric at Midday Prayer and Compline', () => {
    setShowOfficeHymns(true);
    const midday = officeText('midday_prayer', '2026-12-17');
    expect(midday.indexOf('O God, make speed')).toBeLessThan(
      midday.indexOf('A suitable hymn may be sung.')
    );
    const hymn = midday.indexOf("O God, Creation's secret force");
    expect(hymn).toBeGreaterThan(midday.indexOf('A suitable hymn'));
    expect(hymn).toBeLessThan(midday.indexOf('The Psalms'));
    const compline = officeText('compline', '2026-12-17');
    expect(compline.indexOf('Thanks be to God.')).toBeLessThan(
      compline.indexOf('Before the ending of the day')
    );
    expect(compline.indexOf('Before the ending of the day')).toBeLessThan(
      compline.indexOf('The Prayers')
    );
  });

  it('prints nothing on days without an office hymn', () => {
    setShowOfficeHymns(true);
    const text = officeText('morning_prayer', '2027-03-26');
    expect(text).not.toContain('The English Hymnal');
  });

  it('remembers the choice on this device', () => {
    setShowOfficeHymns(true);
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('true');
    officeHymns.show = false;
    reloadOfficeHymns();
    expect(officeHymns.show).toBe(true);
  });
});

describe('the source of a hymn', () => {
  it('is a page of the scanned hymn book, in the order of the book', () => {
    const leaves = Object.values(OFFICE_HYMNS).map((hymn) => hymn.leaf);
    expect(leaves.every(Number.isInteger)).toBe(true);
    expect(leaves).toEqual([...leaves].sort((a, b) => a - b));
  });

  it('is linked from its credit', () => {
    setShowOfficeHymns(true);
    const link = mount(OfficeLines, {
      props: {
        modules: MODULES.morning_prayer,
        hymnFor: { office: 'morning_prayer', date: d('2026-12-17') },
      },
    }).get('.office-hymn__credit a');
    expect(link.text()).toBe('The English Hymnal (1906), no. 2');
    expect(link.attributes('href')).toBe(hymnPageUrl(OFFICE_HYMNS[2]));
    expect(link.attributes('href')).toContain('englishhymnal00unse/page/n21/');
  });
});

describe('a hymn used in part', () => {
  const show = (office, date, feast) => {
    setShowOfficeHymns(true);
    return mount(OfficeLines, {
      props: {
        modules: MODULES.morning_prayer,
        hymnFor: { office, date: d(date), feast },
      },
    });
  };

  it('keeps the numbers of its verses and says which part it is', () => {
    const mark = show('morning_prayer', '2026-04-25', 'Mark the Evangelist');
    expect(mark.get('.office-hymn__title').text()).toBe(
      'On that fair day of Paschal joy'
    );
    expect(
      mark.findAll('.office-hymn__number').map((number) => number.text())
    ).toEqual(['4', '5', '6', '7', '8']);
    expect(mark.get('.office-hymn__credit').text()).toContain(
      'no. 124, part 2.'
    );
    const innocents = show(
      'morning_prayer',
      '2026-12-29',
      'The Holy Innocents'
    );
    expect(innocents.get('.office-hymn__credit').text()).toContain(
      'no. 182, verses 1, 4, and 5.'
    );
  });
});

describe('the contents in the margin', () => {
  let page;
  afterEach(() => page.unmount());

  const entries = () =>
    page.findAll('.office-contents__link').map((link) => link.text());

  it('lists the hymn in its place while hymns are on', async () => {
    const heading = (content) => ({ content, line_type: 'heading' });
    const modules = [
      { name: 'collects', lines: [heading('The Collects')] },
      {
        name: 'intercessions',
        lines: [heading('Intercessions, Thanksgivings, and Praise')],
      },
      { name: 'dismissal', lines: [heading('The Dismissal')] },
    ];
    page = mount(
      {
        components: { OfficeContents, OfficeLines },
        setup: () => ({
          modules,
          hymnFor: { office: 'morning_prayer', date: d('2026-12-17') },
        }),
        template: `<div>
          <OfficeContents :source="modules" />
          <div id="main"><OfficeLines :modules="modules" :hymn-for="hymnFor" /></div>
        </div>`,
      },
      { attachTo: document.body }
    );
    await nextTick();
    await nextTick();
    expect(entries()).toHaveLength(3);

    setShowOfficeHymns(true);
    await nextTick();
    await nextTick();
    await nextTick();
    expect(entries()).toEqual([
      'The Collects',
      'Intercessions, Thanksgivings, and Praise',
      'Hymn',
      'The Dismissal',
    ]);
    const id = page.get('.office-hymn__title').attributes('id');
    const hrefs = page
      .findAll('.office-contents__link')
      .map((link) => link.attributes('href'));
    expect(hrefs[2]).toBe(`#${id}`);
    expect(new Set(hrefs).size).toBe(4);
  });
});
