// TEST SITE ONLY (see lectionary1979Fallback.js).
import { describe, expect, it, vi } from 'vitest';
import {
  psalmLines,
  chosen,
  announcement,
  appointed,
  bibleSources,
  citationParts,
  cleanReading,
  FEASTS_2019,
  feastsFromCalendar,
  keepVerses,
  keptFeasts,
  longerPassage,
  madeUp,
  madeUpNote,
  middayPassages,
  migratedLectionarySettings,
  passage,
  passageLines,
  psalms1979,
  withLectionary1979,
  serverHasLectionary,
  withLectionarySettings,
} from '@/helpers/lectionary1979Fallback';
import lectionaryData from '../../../site/office/data/lectionary_1979.json';

const date = (y, m, d) => new Date(Date.UTC(y, m - 1, d));

describe('1979 lectionary stand-in', () => {
  it('has the Eves of Apostles and Evangelists', () => {
    const eve = (date, eveningFeast) =>
      appointed(date, 'ep', false, { feast: null, eveningFeast });
    const matthias = eve(new Date(Date.UTC(2027, 1, 23)), 'Feb 24');
    expect(matthias.title).toBe('Eve of Saint Matthias the Apostle');
    expect(matthias.psalms).toEqual(['48', '122']);
    expect(matthias.lessons.map((l) => passage(l))).toEqual([
      'Isaiah 43:10-15',
      'Revelation 21:1-4, 9-14',
    ]);
    const thomas = eve(new Date(Date.UTC(2027, 11, 20)), 'Dec 21');
    expect(passage(thomas.lessons[0])).toBe('Isaiah 52:7-10');
    // James of Jerusalem is neither.
    const ordinary = eve(new Date(Date.UTC(2027, 9, 22)), 'Oct 23');
    expect(ordinary.occasion).toBeUndefined();
  });

  it('appoints the lessons by the rubric', () => {
    const mp = appointed(date(2026, 12, 17), 'mp').lessons.map((c) =>
      passage(c)
    );
    const ep = appointed(date(2026, 12, 17), 'ep').lessons.map((c) =>
      passage(c)
    );
    expect(mp).toEqual(['Isaiah 9:18-10:4', 'II Peter 2:10-16']);
    expect(ep).toEqual(['Zechariah 4:1-14', 'Matthew 3:1-12']);
  });

  it('names every 1979 holy day by its BCP 2019 calendar name', () => {
    const named = new Set(Object.values(FEASTS_2019));
    const days = lectionaryData.holy_days
      .filter((e) => e.day && !e.title.startsWith('Eve of'))
      .map((e) => e.day);
    expect(days.filter((d) => !named.has(d))).toEqual([]);
  });

  it('keeps holy days as the BCP 2019 calendar does', () => {
    const day = (primary, evening = primary) =>
      feastsFromCalendar({
        commemorations: [{ name: primary }],
        evening_commemorations: [{ name: evening }],
      });
    const title = (d, office, calendar) =>
      appointed(d, office, false, calendar).title;
    // Stephen falls on a Sunday in 2027; the calendar moves him to Monday.
    expect(
      title(date(2027, 12, 26), 'mp', day('The First Sunday of Christmas'))
    ).not.toMatch(/Stephen/);
    expect(
      title(date(2027, 12, 27), 'mp', day('Stephen, Deacon and Martyr'))
    ).toBe('Saint Stephen, Deacon and Martyr');
    // The Annunciation transferred out of Holy Week and Easter Week.
    const annunciation =
      'The Annunciation of our Lord Jesus Christ to the Virgin Mary';
    expect(title(date(2027, 3, 25), 'mp', day('Maundy Thursday'))).not.toMatch(
      /Annunciation/
    );
    expect(title(date(2027, 4, 5), 'mp', day(annunciation))).toMatch(
      /Annunciation/
    );
    // Its eve, kept when the calendar keeps it.
    expect(
      title(
        date(2026, 3, 24),
        'ep',
        day('Tuesday after the Fifth Sunday in Lent', `Eve of ${annunciation}`)
      )
    ).toBe('Eve of the Annunciation');
    // A saint's day the calendar gives way to a Sunday.
    expect(
      title(
        date(2027, 7, 25),
        'mp',
        day('The Tenth Sunday after Pentecost (Proper 12)')
      )
    ).not.toMatch(/James/);
    expect(
      title(date(2026, 11, 26), 'mp', day('Thanksgiving Day (United States)'))
    ).toBe('Thanksgiving Day');
  });

  it('reads the lessons and psalms marked for the evening', () => {
    const evening = (...day) => appointed(date(...day), 'ep');
    const last = (...day) => passage(evening(...day).lessons.at(-1));
    // Good Friday's own Gospel, and Holy Saturday's third reading, in both years.
    expect(last(2027, 3, 26)).toBe('John 19:38-42');
    expect(last(2028, 4, 14)).toBe('I Peter 1:10-20');
    expect(last(2027, 3, 27)).toBe('Romans 8:1-11');
    expect(last(2028, 4, 15)).toBe('Romans 8:1-11');
    // The psalms of December 29 "if today is Saturday".
    expect(evening(2029, 12, 29).psalms).toEqual(['23', '27']);
    expect(evening(2028, 12, 29).psalms).toEqual(['18:21–50']);
    // The Fourth Sunday of Advent gives way to Christmas Eve in the evening.
    expect(appointed(date(2028, 12, 24), 'mp').title).toBe(
      'The Fourth Sunday of Advent'
    );
    expect(evening(2028, 12, 24).title).toBe('Christmas Eve');
    expect(middayPassages(date(2028, 12, 24))).toEqual(['Luke 1:57-80']);
  });

  it('numbers the psalms as the psalter of the translation does', () => {
    const numbered = (portion, translation) => {
      const [{ from, to }] = psalms1979([portion], translation);
      return [from, to];
    };
    expect(numbered('18:21–50')).toEqual([21, 52]);
    expect(numbered('40:1–14(15–19)')).toEqual([1, 21]);
    expect(numbered('119:1–24')).toEqual([1, 24]);
    expect(numbered('89:1–18', 'contemporary')).toEqual([1, 18]);
    expect(numbered('89:1–18', 'traditional')).toEqual([1, 19]);
    expect(numbered('89:19–52', 'traditional')).toEqual([20, 51]);
  });

  it('reads all three lessons with the Two Year cycle', () => {
    const lessons = appointed(date(2026, 12, 17), 'ep', true).lessons;
    expect(lessons.map((c) => passage(c))).toEqual([
      'Isaiah 9:18-10:4',
      'II Peter 2:10-16',
      'Matthew 3:1-12',
    ]);
  });

  it('announces readings as the server does', () => {
    expect(announcement('II Peter 2:10-16')).toBe(
      'A reading from the Second Epistle of St. Peter, beginning with the second chapter, the tenth verse'
    );
    expect(announcement('Jude 17-25')).toBe(
      'A reading from the Epistle of St. Jude, beginning with the seventeenth verse'
    );
    expect(announcement('Psalms 119:145-176')).toContain(
      'one hundred and nineteenth'
    );
  });

  it('adds the settings only until the server has them', () => {
    const daily = { site: 1, setting_type: 1 };
    const psalter = {
      ...daily,
      name: 'psalter',
      uuid: 'p',
      order: 4,
      setting_string_order: 3,
      options: [{ value: '60' }, { value: '30' }],
    };
    const apocrypha = {
      ...daily,
      name: 'apocrypha_readings',
      uuid: 'a',
      order: 9,
      setting_string_order: 30,
      options: [],
    };
    const added = withLectionarySettings([psalter, apocrypha]);
    expect(added.map((s) => [s.name, s.order, s.setting_string_order])).toEqual(
      [
        ['psalter', 4, 3],
        ['apocrypha_readings', 9, 30],
        ['alternative_lectionaries', 10, 31],
        ['morning_evening_prayer_lectionary', 11, 32],
        ['midday_prayer_lectionary', 12, 33],
        ['midday_prayer_psalms', 13, 34],
      ]
    );
    // The Psalter Cycle is the server's own.
    expect(added[0]).toBe(psalter);
    expect(added[2].options.map((o) => o.value)).toEqual(['off', 'on']);
    expect(added[3].options.map((o) => o.value)).toEqual([
      '2019',
      '1979-2',
      '1979-3',
    ]);
    expect(added[4].options.map((o) => o.value)).toEqual([
      '2019',
      'aelfric-week',
      'aelfric-supplement',
      '1979-supplement',
    ]);
    expect(added[4].options[3].description).toContain('complete the Bible');
    expect(added[4].options[3].description).toContain(
      'href="/midday-supplement-1979"'
    );
    expect(added[4].options[1].description).toContain(
      'saint-aelfric-customary.org'
    );
    expect(added[5].options.map((o) => o.value)).toEqual(['2019', 'aelfric']);
    expect(added[5].options[1].description).toContain(
      'https://saint-aelfric-customary.org/customary-midday-prayer/'
    );
    expect(serverHasLectionary(added)).toBe(false);
    const server = [
      psalter,
      { name: 'alternative_lectionaries', uuid: 'x', options: [] },
    ];
    expect(serverHasLectionary(server)).toBe(true);
    expect(withLectionarySettings(server)).toBe(server);
  });

  it('moves settings saved by its first version', () => {
    expect(migratedLectionarySettings({ psalter: '30' })).toBeNull();
    expect(
      migratedLectionarySettings({
        psalter: '1979',
        daily_office_lectionary: '1979',
        reading_cycle: '2',
      })
    ).toEqual({
      psalter: '60',
      reading_cycle: '2',
      alternative_lectionaries: 'on',
      morning_evening_prayer_lectionary: '1979-3',
      midday_prayer_lectionary: '1979-supplement',
    });
    expect(
      migratedLectionarySettings({
        psalter: '30',
        daily_office_lectionary: '1979',
        reading_cycle: '1',
      })
    ).toMatchObject({
      psalter: '30',
      morning_evening_prayer_lectionary: '1979-2',
    });
    expect(
      migratedLectionarySettings({
        psalter: '60',
        daily_office_lectionary: '2019',
      })
    ).toEqual({ psalter: '60' });
  });

  it('moves a lectionary for each office into the one for both', () => {
    const moved = (morning, evening, extra = {}) =>
      migratedLectionarySettings({
        alternative_lectionaries: 'on',
        morning_prayer_lectionary: morning,
        evening_prayer_lectionary: evening,
        lectionary_1979_psalms: 'cycle',
        historic_lectionary_psalms: 'table',
        ...extra,
      });
    const settings = (lectionary) => ({
      alternative_lectionaries: 'on',
      morning_evening_prayer_lectionary: lectionary,
    });
    // The store has already given the new setting its default.
    const initial = { morning_evening_prayer_lectionary: '2019' };
    expect(moved('1945', '1979-2', initial)).toEqual(settings('1945'));
    expect(moved('2019', '1979-2', initial)).toEqual(settings('1979-2'));
    expect(moved('2019', '2019', initial)).toEqual(settings('2019'));
    // A choice already made in the new setting stays.
    expect(
      moved('1945', '1945', { morning_evening_prayer_lectionary: '1928' })
    ).toEqual(settings('1928'));
    expect(migratedLectionarySettings(settings('1945'))).toBeNull();
  });

  it('reads a Midday supplement only beside its own lectionary', () => {
    const midday = (lectionary, choice) =>
      chosen(
        {
          alternative_lectionaries: 'on',
          morning_evening_prayer_lectionary: lectionary,
          midday_prayer_lectionary: choice,
        },
        'midday'
      );
    expect(midday('1979-2', '1979-supplement')).toBe('1979-supplement');
    expect(midday('2019', '1979-supplement')).toBe('2019');
    expect(midday('2019', 'aelfric-supplement')).toBe('aelfric-supplement');
    expect(midday('1979-3', 'aelfric-supplement')).toBe('2019');
    expect(midday('1945', 'aelfric-supplement')).toBe('2019');
    expect(midday('1945', 'aelfric-week')).toBe('aelfric-week');
  });

  const officeModules = () => [
    { name: 'Psalms', lines: [{ content: 'Psalm 1', line_type: 'heading' }] },
    { name: 'First Reading', lines: [{ content: 'The First Lesson' }] },
    { name: 'Second Reading', lines: [{ content: 'The Second Lesson' }] },
    { name: 'Second Canticle', lines: [] },
  ];
  const office = (name, settings) => ({
    office: name,
    date: new Date(2026, 11, 17),
    settings,
    apiUrl: 'https://api.example/',
    available: [],
  });

  it('reads the 1979 psalms and lessons only when they are chosen', async () => {
    const fetch = vi.fn(async (url) => ({
      ok: true,
      json: async () =>
        url.includes('/psalms/')
          ? { latin_title: '', verses: [] }
          : { html: '<p>Text</p>', text: 'Text' },
    }));
    vi.stubGlobal('fetch', fetch);
    window.fetch = fetch;
    const settings = {
      alternative_lectionaries: 'on',
      morning_evening_prayer_lectionary: '1979-3',
    };
    const morning = await withLectionary1979(
      officeModules(),
      office('morning_prayer', settings)
    );
    const names = morning.map((m) => m.name);
    expect(names).toContain('Third Reading');
    expect(morning[1].lines[1].content).toBe('Isaiah 9:18-10:4');
    expect(morning[0].lines[1].content).toBe('1979 Daily Office Lectionary');
    expect(
      await withLectionary1979(
        officeModules(),
        office('evening_prayer', {
          ...settings,
          morning_evening_prayer_lectionary: '2019',
        })
      )
    ).toBeNull();
    expect(
      await withLectionary1979(
        officeModules(),
        office('morning_prayer', {
          ...settings,
          alternative_lectionaries: 'off',
        })
      )
    ).toBeNull();
    const twoReadings = await withLectionary1979(
      officeModules(),
      office('evening_prayer', {
        ...settings,
        morning_evening_prayer_lectionary: '1979-2',
      })
    );
    expect(twoReadings.map((m) => m.name)).not.toContain('Third Reading');
    expect(twoReadings[0].lines[1].content).toBe(
      '1979 Daily Office Lectionary'
    );
    vi.unstubAllGlobals();
  });

  it('appoints the supplementary Midday readings', () => {
    expect(middayPassages(date(2026, 12, 17))).toEqual(['Isaiah 29:13-30:17']);
    expect(middayPassages(date(2027, 3, 27))).toEqual([
      'Zechariah 12:10-14',
      'Deuteronomy 20',
    ]); // Holy Saturday
    expect(middayPassages(date(2026, 12, 20))).toEqual([]); // Sunday
    expect(middayPassages(date(2026, 12, 21))).toEqual([]); // 4 Advent
  });

  it('knows the days the BCP 2019 calendar keeps the holy days on', () => {
    const feastOn = (year, day) => keptFeasts(year).get(day)?.feast;
    expect(feastOn(2026, '2026-11-30')).toBe('Nov 30');
    expect(feastOn(2026, '2026-12-28')).toBe('Dec 27'); // after a Sunday
    expect(feastOn(2026, '2026-12-29')).toBe('Dec 28');
    expect(feastOn(2026, '2027-04-05')).toBe('Mar 25'); // after Holy Week
    expect(feastOn(2010, '2011-05-02')).toBe('Apr 25'); // after Easter Week
    expect(feastOn(2010, '2011-05-03')).toBe('May 1');
    expect(feastOn(2007, '2008-05-02')).toBe('May 1'); // after Ascension Day
    expect(feastOn(2026, '2027-07-05')).toBeUndefined(); // July 4, a Sunday
    expect(feastOn(2025, '2026-11-26')).toBe('thanksgiving');
    expect(keptFeasts(2026).get('2027-02-01')).toEqual({
      eveningFeast: 'Feb 2',
    });
  });

  it('makes up the lessons that a holy day displaced', () => {
    const lessons = (...args) =>
      madeUp(...args).map((l) => passage(l.citation));
    expect(lessons(date(2027, 3, 21))).toEqual([
      'Jeremiah 29:1, 4-13',
      'Romans 11:13-24',
      'John 11:1-27',
    ]);
    // The eve took only the evening's lessons.
    expect(lessons(date(2027, 2, 7))).toEqual([
      'Mark 7:24-37',
      'Isaiah 52:1-12',
      'Galatians 4:12-20',
    ]);
    expect(lessons(date(2027, 2, 7), true)).toEqual([
      'Isaiah 52:1-12',
      'Galatians 4:12-20',
      'Mark 8:1-10',
    ]);
    // Thanksgiving Day's wait past Advent.
    expect(lessons(date(2027, 11, 28))[0]).toBe('Zephaniah 3:1-13');
    expect(lessons(date(2027, 3, 22))).toEqual([]); // has its own reading
    expect(lessons(date(2027, 3, 28))).toEqual([]); // Easter Day
  });

  it('names what displaced the lessons it makes up', () => {
    const [first] = madeUp(date(2026, 12, 30));
    expect(madeUpNote(first.day, first.feasts)).toBe(
      'Made up from Tuesday, December 29, when the lessons read were those of the Holy Innocents.'
    );
    expect(madeUpNote(date(2027, 11, 25), { feast: 'thanksgiving' })).toBe(
      'Made up from Thursday, November 25, when the lessons read were those of Thanksgiving Day.'
    );
    expect(
      madeUpNote(date(2027, 9, 13), { feast: 'Sep 21', eveningFeast: 'Sep 14' })
    ).toBe(
      'Made up from Monday, September 13, when the lessons read were those of Saint Matthew, Apostle and Evangelist and, at Evening Prayer, of the Eve of Holy Cross.'
    );
    for (let on = date(2026, 11, 29); on < date(2030, 12, 1);) {
      for (const lesson of madeUp(on)) {
        expect(madeUpNote(lesson.day, lesson.feasts)).toMatch(
          /those of (?!Eve )(?!.*The )\S.*\.$/
        );
      }
      on = new Date(on.getTime() + 86400000);
    }
  });

  it('announces the Apocrypha read at Midday', () => {
    expect(announcement('Tobit 1')).toBe(
      'A reading from the Book of Tobit, beginning with the first chapter, the first verse'
    );
    expect(announcement('Prayer of Manasseh 1-15')).toBe(
      'A reading from Prayer of Manasseh, beginning with the first verse'
    );
  });

  it('gets the text from the live server, falling back as it does', () => {
    expect(bibleSources('esv')).toEqual(['esv_xml', 'nrsvce']);
    expect(bibleSources('kjv')).toEqual(['kjv', 'av', 'nrsvce', 'esv_xml']);
    expect(bibleSources('rv1960')).toEqual([
      'rv1960',
      'nvi',
      'nrsvce',
      'esv_xml',
    ]);
    expect(bibleSources('rsv')).toEqual(['rsv', 'nrsvce', 'esv_xml']);
    expect(bibleSources(undefined)).toEqual(['esv_xml', 'nrsvce']);
  });

  it('fetches a citation in the pieces the server fetches', () => {
    expect(citationParts('II Esdras 2:48-3:36')).toEqual([
      'II Esdras 2:48-3:36',
    ]);
    expect(citationParts('Sirach 1:1-10, 18-27')).toEqual([
      'Sirach 1:1-10',
      'Sirach 1:18-27',
    ]);
    expect(citationParts('Song of Songs 1:1-2:3, 5-7, 3:1')).toEqual([
      'Song of Songs 1:1-2:3',
      'Song of Songs 2:5-7',
      'Song of Songs 3:1',
    ]);
    expect(citationParts('Amos 1:1-5, 13-2:8')).toEqual([
      'Amos 1:1-5',
      'Amos 1:13-2:8',
    ]);
    expect(citationParts('Philemon 1-7, 10')).toEqual([
      'Philemon 1-7',
      'Philemon 10',
    ]);
  });

  it('asks for more where the live server would misread a passage', async () => {
    const text = (part) => longerPassage(part)?.text;
    expect(text('Sirach 24:13-34')).toBe('Sirach 24:13-25:1');
    expect(text('Sirach 16')).toBe('Sirach 16:1-17:1');
    expect(text('Sirach 12-13')).toBe('Sirach 12:1-14:1');
    expect(text('II Esdras 7:132-8:19')).toBe('II Esdras 7:35-9:1');
    for (const right of ['Sirach 24:13-31', 'II Esdras 6:55-7:16', 'Luke 3']) {
      expect(text(right)).toBeUndefined();
    }

    // The server leaves blocks open, and numbers II Esdras 7:106-140 as 36-70.
    const verses = (...numbers) =>
      numbers.map((n) => `<sup class="verse-num">${n}</sup> v${n}`).join(' ');
    const html = `<h3>A</h3><div><p>${verses(105, 36)}</p><h3>B</h3><p>${verses(37, 70)}</p><h3>C</h3><p>${verses(1)}</p>`;
    const kept = keepVerses(html, longerPassage('II Esdras 7:107-140'));
    expect(kept.replace(/<[^>]*>/g, ' ').match(/\S+/g)).toEqual([
      'B',
      '107',
      'v37',
      '140',
      'v70',
    ]);

    const fetch = vi.fn(async () => ({
      ok: true,
      json: async () => ({
        html: `<h3>A</h3><p>${verses(21, 27, 28)}</p><h3>B</h3><p>${verses(1)}</p>`,
        text: 'Text',
      }),
    }));
    vi.stubGlobal('fetch', fetch);
    window.fetch = fetch;
    const lines = await passageLines(
      'Sirach 34:21-27',
      { reading_headings: 'on' },
      'https://api.example/'
    );
    expect(fetch).toHaveBeenCalledWith(
      'https://api.example/api/v1/bible/Sirach%2034%3A21-35%3A1/esv_xml'
    );
    expect(lines[0].content).toBe('Sirach 34:21-27');
    expect(lines[3].content.trim()).toBe(`<h3>A</h3><p>${verses(21, 27)} </p>`);
    vi.unstubAllGlobals();
  });

  it('cleans the text as the server does', () => {
    const html =
      '<h3>Heading</h3><p><span class="chapternum">59 </span>A <span class="chapternum">60 </span>B</p>';
    const cleaned = cleanReading(html, { reading_headings: 'off' });
    expect(cleaned).not.toContain('Heading');
    expect(cleaned).toContain('<sup class="versenum">1 </sup>A');
    expect(cleaned).toContain('<span class="chapternum">60 </span>B');
    expect(cleanReading(html, { reading_headings: 'on' })).toContain('Heading');
    const numbered = '<p><sup class="verse-num">1</sup> A</p>';
    expect(cleanReading(numbered, {})).toBe(numbered);
  });

  it('swaps the Midday reading only with the Midday supplement', async () => {
    const fetch = vi.fn(async (url) =>
      url.includes('/esv_xml')
        ? {
            ok: true,
            json: async () => ({
              html: '<p>The second book of the prophet Ezra</p>',
              text: 'The second book of the prophet Ezra',
            }),
          }
        : { ok: false, status: 502 }
    );
    vi.stubGlobal('fetch', fetch);
    window.fetch = fetch;
    const modules = [
      { name: 'Psalms', lines: [] },
      { name: 'Scripture', lines: [{ content: 'JOHN 12:31-32' }] },
    ];
    const settings = {
      alternative_lectionaries: 'on',
      morning_evening_prayer_lectionary: '1979-2',
      midday_prayer_lectionary: '1979-supplement',
    };
    const swapped = await withLectionary1979(modules, {
      office: 'midday_prayer',
      date: new Date(2027, 0, 18),
      settings: { ...settings, bible_translation: 'esv' },
      apiUrl: 'https://api.example/',
      available: [],
    });
    expect(fetch).toHaveBeenCalledWith(
      'https://api.example/api/v1/bible/II%20Esdras%201%3A24-2%3A14/esv_xml'
    );
    const lines = swapped[1].lines.map((l) => l.content);
    expect(lines[0]).toBe('The Reading');
    expect(lines[1]).toBe('II Esdras 1:24-2:14');
    expect(lines).toContain('<p>The second book of the prophet Ezra</p>');
    expect(lines).toContain('Here ends the Reading.');
    const sunday = await withLectionary1979(modules, {
      office: 'midday_prayer',
      date: new Date(2027, 1, 7),
      settings: { ...settings, bible_translation: 'esv' },
      apiUrl: 'https://api.example/',
      available: [],
    });
    const madeUpLines = sunday[1].lines.map((l) => l.content);
    expect(madeUpLines.slice(0, 3)).toEqual([
      'The Reading',
      'Made up from Monday, February 1, when the lessons read at Evening Prayer were those of the Eve of the Presentation.',
      'Mark 7:24-37',
    ]);
    expect(madeUpLines.filter((l) => l?.startsWith('Made up from'))).toEqual([
      'Made up from Monday, February 1, when the lessons read at Evening Prayer were those of the Eve of the Presentation.',
      'Made up from Tuesday, February 2, when the lessons read were those of the Presentation of Our Lord Jesus Christ in the Temple.',
    ]);
    vi.unstubAllGlobals();
    expect(
      await withLectionary1979(modules, {
        office: 'midday_prayer',
        date: new Date(2026, 11, 20),
        settings,
        available: [],
      })
    ).toBeNull();
    expect(
      await withLectionary1979(modules, {
        office: 'midday_prayer',
        date: new Date(2027, 0, 18),
        settings: { ...settings, midday_prayer_lectionary: '2019' },
        available: [],
      })
    ).toBeNull();
  });

  it('reads the Customary at Midday', async () => {
    const fetch = vi.fn(async (url) =>
      url.includes('/esv_xml')
        ? {
            ok: true,
            json: async () => ({ html: '<p>O death</p>', text: 'O death' }),
          }
        : { ok: false, status: 502 }
    );
    window.fetch = fetch;
    const john = [
      { content: 'The Reading', line_type: 'heading' },
      { content: 'Jesus said', line_type: 'leader', drop_cap: true },
      { content: 'JOHN 12:31-32', line_type: 'citation' },
      { content: 'The Word of the Lord', line_type: 'leader_dialogue' },
    ];
    const modules = [{ name: 'Scripture', lines: john }];
    const options = (date, choice, extra = {}) => ({
      office: 'midday_prayer',
      date,
      settings: {
        alternative_lectionaries: 'on',
        morning_evening_prayer_lectionary:
          choice === '1979-supplement' ? '1979-2' : '2019',
        midday_prayer_lectionary: choice,
        bible_translation: 'esv',
        ...extra,
      },
      apiUrl: 'https://api.example/',
      available: [],
    });
    // Monday: 2 Corinthians by the week, where the server reads John.
    const week = await withLectionary1979(
      modules,
      options(new Date(2026, 11, 21), 'aelfric-week')
    );
    expect(week[0].lines.map((l) => l.content)).toEqual([
      'The Reading',
      expect.stringMatching(/^If anyone is in Christ/),
      '2 CORINTHIANS 5:17-18',
      'The Word of the Lord',
    ]);
    expect(week[0].lines[1].drop_cap).toBe(true);
    const traditional = await withLectionary1979(
      modules,
      options(new Date(2026, 11, 21), 'aelfric-week', {
        language_style: 'traditional',
      })
    );
    expect(traditional[0].lines[1].content).toMatch(/^If any man be/);
    // Sunday: John either way.
    expect(
      await withLectionary1979(
        modules,
        options(new Date(2026, 11, 20), 'aelfric-week')
      )
    ).toBeNull();
    // The Supplemental Lectionary on 22 December.
    const supplement = await withLectionary1979(
      modules,
      options(new Date(2026, 11, 22), 'aelfric-supplement')
    );
    expect(fetch).toHaveBeenCalledWith(
      'https://api.example/api/v1/bible/Sirach%2041/esv_xml'
    );
    expect(supplement[0].lines[1].content).toBe('Sirach 41');
    // A blank day (Thursday 31 December) keeps the weekly division.
    const blank = await withLectionary1979(
      modules,
      options(new Date(2026, 11, 31), 'aelfric-supplement')
    );
    expect(blank[0].lines[2].content).toBe('MALACHI 1:11');
    // So does the 1979 supplement without a reading (Monday of 4 Advent).
    const none1979 = await withLectionary1979(
      modules,
      options(new Date(2026, 11, 21), '1979-supplement')
    );
    expect(none1979[0].lines[2].content).toBe('2 CORINTHIANS 5:17-18');
  });

  it('leaves out a verse with no words in the chosen translation', async () => {
    window.fetch = vi.fn(async () => ({
      json: async () => ({
        latin_title: 'Jubilate Deo',
        verses: [
          {
            number: 18,
            first_half: 'But in truth',
            second_half: 'he has attended',
            first_half_tle: 'Praised be God',
            second_half_tle: 'nor turned his mercy',
          },
          {
            number: 19,
            first_half: 'Blessed be God',
            second_half: 'nor withheld his love',
            first_half_tle: null,
            second_half_tle: null,
          },
        ],
      }),
    }));
    const verses = async (psalm_translation) =>
      (await psalmLines([{ number: 66 }], { psalm_translation }, ''))
        .filter((l) => l.preface)
        .map((l) => l.content);
    expect(await verses('traditional')).toEqual(['Praised be God *']);
    expect(await verses('contemporary')).toEqual([
      'But in truth *',
      'Blessed be God *',
    ]);
  });

  it('keeps the pointing for chant, of the contemporary text', async () => {
    const chant = {
      first_half: [{ t: 'O praise', r: 'pointed' }],
      second_half: [{ t: 'all peoples', r: 'final' }],
    };
    window.fetch = vi.fn(async () => ({
      ok: true,
      json: async () => ({
        latin_title: 'Laudate Dominum',
        verses: [
          {
            number: 1,
            first_half: 'O praise',
            second_half: 'all peoples',
            first_half_tle: 'O praise',
            second_half_tle: 'all ye peoples',
            chant,
          },
        ],
      }),
    }));
    const pointing = async (psalm_translation) =>
      (await psalmLines([{ number: 117 }], { psalm_translation }, ''))
        .filter((l) => l.indented)
        .map((l) => l.chant);
    expect(await pointing('contemporary')).toEqual([
      chant.first_half,
      chant.second_half,
    ]);
    expect(await pointing('traditional')).toEqual([undefined, undefined]);
  });

  it('swaps the Midday psalms for the Saint Aelfric Customary', async () => {
    const fetch = vi.fn(async (url) => ({
      ok: true,
      json: async () => ({
        latin_title: 'Domine, quid multiplicati',
        verses: [1, 2, 3, 20].map((number) => ({
          number,
          first_half: `First ${url.match(/psalms\/(\d+)/)[1]}:${number}`,
          second_half: 'second',
        })),
      }),
    }));
    window.fetch = fetch;
    const gloria = { content: 'Glory be to the Father, and to the Son' };
    const modules = [
      {
        name: 'Psalms',
        lines: [{ content: 'The Psalms' }, { content: 'Psalm 121' }, gloria],
      },
      { name: 'Scripture', lines: [{ content: 'JOHN 12:31-32' }] },
    ];
    const settings = {
      alternative_lectionaries: 'on',
      midday_prayer_psalms: 'aelfric',
    };
    const options = {
      office: 'midday_prayer',
      date: new Date(2026, 10, 30), // Monday, Week I of Advent
      settings,
      apiUrl: 'https://api.example/',
      available: [],
      calendarDay: { commemorations: [{ rank: { name: 'ADVENT_FERIA' } }] },
    };
    const swapped = await withLectionary1979(modules, options);
    const lines = swapped[0].lines.map((l) => l.content);
    expect(lines[0]).toBe('The Psalms');
    expect(lines[1]).toBe('Psalm 19');
    expect(lines).toContain('First 19:1 *');
    expect(lines.at(-1)).toBe(gloria.content);
    expect(swapped[1]).toBe(modules[1]);
    // Andrew the Apostle: the Psalms of Ascent.
    const feast = await withLectionary1979(modules, {
      ...options,
      calendarDay: { commemorations: [{ rank: { name: 'HOLY_DAY' } }] },
    });
    expect(feast[0].lines[1].content).toBe('Psalm 121');
    expect(
      await withLectionary1979(modules, {
        ...options,
        settings: { ...settings, alternative_lectionaries: 'off' },
      })
    ).toBeNull();
    expect(
      await withLectionary1979(modules, {
        ...options,
        settings: { ...settings, midday_prayer_psalms: '2019' },
      })
    ).toBeNull();
  });
});
