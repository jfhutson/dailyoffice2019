import { displayState } from '../../src/helpers/displayPreferences';
import { strFromU8, unzipSync } from 'fflate';
import { describe, expect, it, vi } from 'vitest';
import { textInitial } from '../../src/helpers/initialPictures';
import { pictureInTurn, prayerTurn } from '../../src/helpers/prayerInitials';
import {
  buildEpub,
  downloadOffices,
  ebookFileName,
  loadSeasons,
  occasionalPrayersPage,
  officePage,
  planBook,
  seasonDates,
  seasonsFromDays,
} from '@/helpers/ebook';
import { withAdditionalPrayers } from '@/helpers/additionalPrayers';
import { occasionalPrayers } from '@/helpers/occasionalPrayers';
import { calendarMonth } from './ebookCalendar';
import { GROUPED_COLLECTS } from './occasionalPrayers.fixture';

function daysOf(year, month, count) {
  return Array.from(
    { length: count },
    (_, i) => new Date(year, month - 1, i + 1)
  );
}

const READING = `<span data-line-id='first_reading_1'></span><div class="passage-content"><p class="chapter-1"><span class="text Isa-59-1"><sup class="versenum">1 </sup>Behold, the <span class="small-caps">Lord</span>'s hand is not shortened&nbsp;&amp; <i>his</i> ear</span></p></div><iframe src="https://www.esv.org/audio-player/Isaiah%2059"></iframe>`;

const OFFICE = {
  calendar_day: {
    primary_feast: 'Thomas the Apostle',
    primary_evening_feast: 'Eve of Christmas',
  },
  modules: [
    {
      name: 'Preces',
      lines: [
        { content: 'The Preces', line_type: 'heading' },
        { content: 'All stand.', line_type: 'rubric' },
        { content: 'O Lord, open our lips;', line_type: 'leader_dialogue' },
        {
          content: 'And our mouth shall proclaim your praise.',
          line_type: 'congregation_dialogue',
        },
        { content: '', line_type: 'spacer' },
        { content: 'audio only', line_type: 'speaker' },
      ],
    },
    {
      name: 'Psalms',
      lines: [
        { content: 'Psalm 134', line_type: 'heading' },
        { content: 'Ecce nunc', line_type: 'subheading' },
        {
          content:
            'Behold now, bless the Lord, all you servants <of> the Lord *',
          line_type: 'leader',
          indented: 'hangingIndent',
          preface: 1,
        },
        {
          content: 'you that by night stand in the house of the Lord.',
          line_type: 'leader',
          indented: 'indent',
        },
        {
          content: 'Lift up your hands in the holy place *',
          line_type: 'congregation',
          indented: 'hangingIndent',
          preface: 2,
          extra_space_before: true,
        },
      ],
    },
    {
      name: 'First Reading',
      lines: [
        { content: 'The First Lesson', line_type: 'heading' },
        { content: 'Isaiah 59', line_type: 'subheading' },
        {
          content:
            '<iframe src="https://www.esv.org/audio-player/Isaiah%2059"></iframe>',
          line_type: 'html',
        },
        { content: READING, line_type: 'html' },
        { content: 'The Word of the Lord.', line_type: 'reader' },
        { content: 'Thanks be to God.', line_type: 'congregation' },
      ],
    },
  ],
};

const MP = {
  key: 'office/morning_prayer',
  serviceType: 'office',
  office: 'morning_prayer',
  label: 'Morning Prayer',
};

function parseXhtml(text) {
  const doc = new window.DOMParser().parseFromString(
    text,
    'application/xhtml+xml'
  );
  expect(doc.querySelector('parsererror')).toBeNull();
  return doc;
}

describe('seasons', () => {
  it('groups calendar days into seasons, with Holy Week in Lent', async () => {
    const days = [
      ...(await calendarMonth(2026, 11)),
      ...(await calendarMonth(2026, 12)),
      ...(await calendarMonth(2027, 1)),
      ...(await calendarMonth(2027, 2)),
      ...(await calendarMonth(2027, 3)),
    ];
    const seasons = seasonsFromDays(days);
    expect(seasons.map((season) => season.title)).toEqual([
      'The Season after Pentecost 2026',
      'Advent 2026',
      'Christmastide 2026–27',
      'Epiphanytide 2027',
      'Lent and Holy Week 2027',
      'Eastertide 2027',
    ]);
    const advent = seasons[1];
    expect(advent.days).toHaveLength(26);
    expect(seasonDates(advent)).toBe('November 29 – December 24, 2026');
    expect(seasonDates(seasons[2])).toBe('December 25, 2026 – January 5, 2027');
    const lent = seasons[4];
    // Ash Wednesday through Holy Saturday.
    expect(seasonDates(lent)).toBe('February 10 – March 27, 2027');
    expect(lent.days).toHaveLength(46);
    expect(ebookFileName(seasons[2])).toBe(
      'Daily Office - Christmastide 2026-27.epub'
    );
  });

  it('finds the current season and the three after it', async () => {
    const fetched = [];
    const fetchMonth = async (year, month) => {
      fetched.push(`${year}-${month}`);
      return calendarMonth(year, month);
    };
    const seasons = await loadSeasons({
      fetchMonth,
      today: new Date(2026, 11, 16),
    });
    expect(seasons.map((season) => season.title)).toEqual([
      'Advent 2026',
      'Christmastide 2026–27',
      'Epiphanytide 2027',
      'Lent and Holy Week 2027',
    ]);
    // Back to November (where Advent began), on to Eastertide.
    expect(fetched).toEqual([
      '2026-12',
      '2026-11',
      '2027-1',
      '2027-2',
      '2027-3',
    ]);
    // The whole season, including the days already past.
    expect(seasons[0].days[0]).toEqual(new Date(2026, 10, 29));
  });

  it('reaches back for a long season', async () => {
    const seasons = await loadSeasons({
      fetchMonth: calendarMonth,
      today: new Date(2027, 6, 1),
    });
    expect(seasons[0].title).toBe('The Season after Pentecost 2027');
    expect(seasonDates(seasons[0])).toBe('May 17 – November 27, 2027');
    expect(seasons.map((season) => season.title).slice(1)).toEqual([
      'Advent 2027',
      'Christmastide 2027–28',
      'Epiphanytide 2028',
    ]);
  });

  it('plans the chosen offices in book order', () => {
    const plan = planBook(daysOf(2027, 1, 2), [
      'office/evening_prayer',
      'office/morning_prayer',
    ]);
    expect(plan.map((item) => item.office)).toEqual([
      'morning_prayer',
      'evening_prayer',
      'morning_prayer',
      'evening_prayer',
    ]);
  });
});

describe('office pages', () => {
  it('sets an office as well-formed XHTML', () => {
    const page = officePage({ ...MP, date: new Date(2026, 11, 21) }, OFFICE);
    expect(page.href).toBe('text/2026-12-21-office-morning_prayer.xhtml');
    const doc = parseXhtml(page.xhtml);
    expect(doc.querySelector('h1').textContent).toBe('Morning Prayer');
    expect(doc.querySelector('.feast').textContent).toBe('Thomas the Apostle');
    // Versicles name who says them.
    const versicles = doc.querySelectorAll('p.versicle');
    expect(versicles).toHaveLength(2);
    expect(versicles[1].querySelector('.who').textContent).toBe('People');
    // Psalm verses keep their numbers, indents and asterisks.
    const verse = doc.querySelector('p.leader.hanging-indent');
    expect(verse.querySelector('sup').textContent).toBe('1');
    expect(verse.textContent).toContain('<of> the Lord *');
    expect(verse.querySelector('.verse-asterisk').textContent).toBe('*');
    expect(
      doc.querySelector('p.congregation.space-before strong')
    ).not.toBeNull();
    // Readings keep their markup, without audio players or audio markers.
    expect(doc.querySelector('iframe')).toBeNull();
    expect(doc.querySelector('[data-line-id]')).toBeNull();
    expect(doc.querySelector('.html .small-caps').textContent).toBe('Lord');
    expect(doc.body.textContent).toContain('not shortened & his ear');
    // Audio-only lines are left out.
    expect(doc.body.textContent).not.toContain('audio only');
  });

  it('sets the title of a book in a heading in italics', () => {
    const content = 'Poem from the <em>Christian Year</em>';
    const lines = [{ content, line_type: 'heading' }];
    const page = officePage(
      { ...MP, date: new Date(2026, 11, 27) },
      { ...OFFICE, modules: [{ name: 'Poem', lines }] }
    );
    const heading = parseXhtml(page.xhtml).querySelector('h2');
    expect(heading.textContent).toBe('Poem from the Christian Year');
    expect(heading.querySelector('em').textContent).toBe('Christian Year');
  });

  it('links a citation that has a source', () => {
    const source_url = 'https://isidore.co/aquinas/english/CALuke.htm#6';
    const lines = [
      { content: 'On Luke 6:12-16', line_type: 'citation', source_url },
      { content: 'MATTHEW 3:2', line_type: 'citation' },
    ];
    const page = officePage(
      { ...MP, date: new Date(2026, 11, 21) },
      {
        ...OFFICE,
        modules: [{ name: 'Homily on the Gospel', lines }],
      }
    );
    const [linked, plain] = parseXhtml(page.xhtml).querySelectorAll(
      'p.citation'
    );
    expect(linked.querySelector('a').getAttribute('href')).toBe(source_url);
    expect(linked.textContent).toBe('On Luke 6:12-16');
    expect(plain.querySelector('a')).toBeNull();
  });

  it('sets the figures in titles and citations as low as small capitals', () => {
    const page = officePage(
      { ...MP, date: new Date(2026, 11, 21) },
      {
        modules: [
          {
            name: 'Psalms',
            lines: [
              { content: 'Psalm 134', line_type: 'heading' },
              { content: 'LUKE 2:10-11', line_type: 'citation' },
              { content: 'Lord 134', line_type: 'leader' },
            ],
          },
        ],
      }
    );
    const doc = parseXhtml(page.xhtml);
    const figures = [...doc.querySelectorAll('.figures')];
    expect(figures.map((span) => span.textContent)).toEqual(['134', '2:10-11']);
    expect(doc.querySelector('.citation').textContent).toBe('LUKE 2:10-11');
  });

  it('keeps the words of a link in a reading, but not the link', () => {
    const html =
      '<p>Lo, the day<sup class="crossreference">(<a href="#cen-NABRE-27459A" title="See cross-reference A">A</a>)</sup> is coming. <a class="bibleref" href="/passage/?search=Mal.4&amp;version=NABRE">Malachi 4</a></p>';
    const page = officePage(
      { ...MP, date: new Date(2027, 0, 1) },
      {
        ...OFFICE,
        modules: [
          {
            name: 'First Reading',
            lines: [{ content: html, line_type: 'html' }],
          },
        ],
      }
    );
    const doc = new window.DOMParser().parseFromString(
      page.xhtml,
      'application/xhtml+xml'
    );
    expect(doc.querySelector('a')).toBeNull();
    expect(doc.querySelector('.html').textContent).toBe(
      'Lo, the day(A) is coming. Malachi 4'
    );
  });

  it('names the evening feast in the evening offices', () => {
    const page = officePage(
      {
        ...MP,
        key: 'office/evening_prayer',
        office: 'evening_prayer',
        label: 'Evening Prayer',
        date: new Date(2026, 11, 23),
      },
      OFFICE
    );
    expect(page.feast).toBe('Eve of Christmas');
  });

  it('keeps the italics in a day name but not the tags', () => {
    const name =
      'Thursday after the Third Sunday in Advent <em>(O Adonai / O Lord of Might)</em>';
    const page = officePage(
      { ...MP, date: new Date(2026, 11, 17) },
      { ...OFFICE, calendar_day: { primary_feast: name } }
    );
    expect(page.feast).toBe(
      'Thursday after the Third Sunday in Advent (O Adonai / O Lord of Might)'
    );
    const feast = parseXhtml(page.xhtml).querySelector('.feast');
    expect(feast.textContent).toBe(page.feast);
    expect(feast.querySelector('em').textContent).toBe(
      '(O Adonai / O Lord of Might)'
    );
    expect(page.xhtml).not.toContain('&lt;em&gt;');

    const files = unzipSync(
      buildEpub({ title: 'T', offices: ['Morning Prayer'], pages: [page] })
    );
    const nav = strFromU8(files['OEBPS/nav.xhtml']);
    expect(nav).toContain(
      'December 17, 2026: Thursday after the Third Sunday in Advent (O Adonai / O Lord of Might)'
    );
    expect(nav).not.toContain('&lt;em');
    expect(strFromU8(files['OEBPS/toc.ncx'])).not.toContain('&lt;em');
  });
});

describe('the EPUB', () => {
  function book() {
    const pages = [
      officePage({ ...MP, date: new Date(2027, 0, 31) }, OFFICE),
      officePage(
        {
          ...MP,
          office: 'evening_prayer',
          label: 'Evening Prayer',
          date: new Date(2027, 0, 31),
        },
        OFFICE
      ),
      officePage({ ...MP, date: new Date(2027, 1, 1) }, OFFICE),
    ];
    const bytes = buildEpub({
      title: 'The Daily Office: Epiphanytide 2027',
      subtitle: 'January 6 – February 9, 2027',
      offices: ['Morning Prayer', 'Evening Prayer'],
      note: 'Made with your settings.',
      pages,
      now: new Date(Date.UTC(2026, 11, 16, 12, 0, 0)),
    });
    return { bytes, pages };
  }

  it('starts with an uncompressed mimetype, as readers require', () => {
    const { bytes } = book();
    // Local file header: signature, then compression method 0 (stored).
    expect(Array.from(bytes.slice(0, 4))).toEqual([0x50, 0x4b, 0x03, 0x04]);
    expect(bytes[8] | (bytes[9] << 8)).toBe(0);
    const name = strFromU8(bytes.slice(30, 38));
    expect(name).toBe('mimetype');
    expect(strFromU8(bytes.slice(38, 58))).toBe('application/epub+zip');
  });

  it('keeps hanging indents on versicles', () => {
    const { bytes } = book();
    const css = strFromU8(unzipSync(bytes)['OEBPS/style.css']);
    expect(css).toContain(
      'p.versicle { margin-left: 5em; text-indent: -5em; }'
    );
  });

  it('lists every page in the package, spine and contents', () => {
    const { bytes, pages } = book();
    const files = unzipSync(bytes);
    expect(Object.keys(files)[0]).toBe('mimetype');
    const container = strFromU8(files['META-INF/container.xml']);
    expect(container).toContain('OEBPS/content.opf');

    const opf = new window.DOMParser().parseFromString(
      strFromU8(files['OEBPS/content.opf']),
      'application/xml'
    );
    expect(opf.querySelector('parsererror')).toBeNull();
    const hrefs = Array.from(opf.getElementsByTagName('item')).map((item) =>
      item.getAttribute('href')
    );
    for (const page of pages) {
      expect(hrefs).toContain(page.href);
      expect(files[`OEBPS/${page.href}`]).toBeDefined();
      parseXhtml(strFromU8(files[`OEBPS/${page.href}`]));
    }
    expect(opf.getElementsByTagName('itemref')).toHaveLength(pages.length + 2);
    expect(strFromU8(files['OEBPS/content.opf'])).toContain(
      '<meta property="dcterms:modified">2026-12-16T12:00:00Z</meta>'
    );

    // Contents: month, then day (with its feast), then office.
    const nav = parseXhtml(strFromU8(files['OEBPS/nav.xhtml']));
    const months = nav.querySelectorAll('nav > ol > li');
    expect(months).toHaveLength(2);
    expect(months[0].querySelector('a').textContent).toBe('January 2027');
    const day = months[0].querySelector('ol > li');
    expect(day.querySelector('a').textContent).toBe(
      'Sunday, January 31, 2027: Thomas the Apostle'
    );
    expect(day.querySelectorAll('ol > li')).toHaveLength(2);

    const ncx = new window.DOMParser().parseFromString(
      strFromU8(files['OEBPS/toc.ncx']),
      'application/xml'
    );
    expect(ncx.querySelector('parsererror')).toBeNull();
    const points = Array.from(ncx.getElementsByTagName('navPoint'));
    // 2 months, 2 days, 3 offices.
    expect(points).toHaveLength(7);
    // A month, its first day and that day's first office share a play order.
    const orders = points.map((point) => point.getAttribute('playOrder'));
    expect(orders).toEqual(['1', '1', '1', '2', '3', '3', '3']);
    const title = parseXhtml(strFromU8(files['OEBPS/title.xhtml']));
    expect(title.querySelector('a').getAttribute('href')).toBe('nav.xhtml');
    expect(title.querySelector('link').getAttribute('href')).toBe('style.css');
  });
});

describe('downloading', () => {
  it('downloads each office, retrying a failure, and reports progress', async () => {
    vi.useFakeTimers();
    const calls = [];
    let failures = 1;
    const http = {
      get: vi.fn(async (url) => {
        calls.push(url);
        if (url.includes('evening_prayer') && failures > 0) {
          failures -= 1;
          throw new Error('timeout');
        }
        return { data: OFFICE };
      }),
    };
    const plan = planBook(daysOf(2027, 1, 2), [
      'office/morning_prayer',
      'office/evening_prayer',
    ]);
    const progress = [];
    const promise = downloadOffices({
      plan,
      http,
      settings: { bible_translation: 'kjv' },
      render: (item) => item.office,
      onProgress: (done, total) => progress.push(`${done}/${total}`),
    });
    await vi.runAllTimersAsync();
    const results = await promise;
    vi.useRealTimers();
    expect(results).toEqual([
      'morning_prayer',
      'evening_prayer',
      'morning_prayer',
      'evening_prayer',
    ]);
    expect(progress[progress.length - 1]).toBe('4/4');
    expect(calls).toHaveLength(5);
    expect(calls[0]).toContain('bible_translation=kjv');
  });

  it('lets the office be changed before it is rendered', async () => {
    const http = { get: vi.fn().mockResolvedValue({ data: { modules: [] } }) };
    const plan = planBook([new Date(2027, 0, 1)], ['office/midday_prayer']);
    const results = await downloadOffices({
      plan,
      http,
      settings: {},
      transform: async (item, data) => ({ ...data, changed: item.office }),
      render: (item, data) => data.changed,
    });
    expect(results).toEqual(['midday_prayer']);
  });

  it('asks for the feasts the reader keeps, and says where one is from', async () => {
    const note =
      'transferred from December 27th, the First Sunday of Christmas';
    const john = {
      name: 'John, Apostle and Evangelist',
      observance_note: note,
    };
    const data = {
      calendar_day: { primary_feast: john.name, commemorations: [john] },
      modules: [],
    };
    const http = { get: vi.fn().mockResolvedValue({ data }) };
    const [page] = await downloadOffices({
      plan: planBook([new Date(2026, 11, 29)], ['office/morning_prayer']),
      http,
      settings: {},
      alternates: ['2026-11-01', '2026-12-28'],
      render: (item, sent) => officePage(item, sent),
    });
    // Only the choices near the day.
    expect(http.get.mock.calls[0][0]).toMatch(/&alternates=2026-12-28$/);
    expect(page.xhtml).toContain(`<p class="note">${note}</p>`);
  });

  it('downloads no more once an office cannot be had', async () => {
    vi.useFakeTimers();
    const http = {
      get: vi.fn(async (url) => {
        await new Promise((resolve) => window.setTimeout(resolve, 100));
        if (url.includes('/2027-1-2?')) throw new Error('Server error');
        return { data: OFFICE };
      }),
    };
    const progress = vi.fn();
    const plan = planBook(daysOf(2027, 1, 200), ['office/morning_prayer']);
    const caught = downloadOffices({
      plan,
      http,
      settings: {},
      render: () => null,
      onProgress: progress,
    }).catch((error) => error);
    // The office is asked for three times, over 3.3 seconds.
    await vi.advanceTimersByTimeAsync(3400);
    expect((await caught).message).toContain(
      "Couldn't download Morning Prayer for Saturday, January 2, 2027."
    );
    const asked = http.get.mock.calls.length;
    const reported = progress.mock.calls.length;
    await vi.runAllTimersAsync();
    vi.useRealTimers();
    expect(asked).toBeLessThan(plan.length);
    expect(http.get).toHaveBeenCalledTimes(asked);
    expect(progress).toHaveBeenCalledTimes(reported);
  });

  it('names the office it could not download', async () => {
    vi.useFakeTimers();
    const http = { get: vi.fn().mockRejectedValue(new Error('offline')) };
    const plan = planBook([new Date(2027, 0, 1)], ['office/compline']);
    const promise = downloadOffices({
      plan,
      http,
      settings: {},
      render: () => null,
    });
    const caught = promise.catch((error) => error);
    await vi.runAllTimersAsync();
    const error = await caught;
    vi.useRealTimers();
    expect(error.message).toBe(
      "Couldn't download Compline for Friday, January 1, 2027."
    );
    expect(http.get).toHaveBeenCalledTimes(3);
  });
});

describe('drop caps in the e-book', () => {
  const MODULES = {
    modules: [
      {
        name: 'Preces',
        lines: [
          { content: 'The Preces', line_type: 'heading' },
          {
            content: 'O Lord, open our lips;',
            line_type: 'leader_dialogue',
            drop_cap: true,
          },
          {
            content: 'And our mouth shall proclaim your praise.',
            line_type: 'congregation_dialogue',
          },
        ],
      },
      {
        name: 'Psalms',
        lines: [
          { content: 'Psalm 23', line_type: 'heading' },
          {
            content: 'The Lord is my shepherd; *',
            line_type: 'leader',
            preface: '1',
            indented: 'hangingIndent',
          },
          {
            content: 'therefore can I lack nothing.',
            line_type: 'leader',
            indented: 'indent',
          },
        ],
      },
      {
        name: 'First Reading',
        lines: [
          { content: 'The First Lesson', line_type: 'heading' },
          {
            content:
              '<p><span class="chapternum">59 </span>Behold, the LORD\'s hand</p>',
            line_type: 'html',
          },
        ],
      },
    ],
  };

  it('sets each opening letter as a red initial, with drop caps on', () => {
    const page = officePage(
      { ...MP, date: new Date(2026, 11, 21) },
      MODULES,
      'en',
      { dropCaps: true }
    );
    const doc = new DOMParser().parseFromString(
      page.xhtml,
      'application/xhtml+xml'
    );
    const initials = [...doc.querySelectorAll('span.initial')].map(
      (span) => span.textContent
    );
    expect(initials).toEqual(['O', 'T', 'B']);
    // The psalm's and the reading's initials are woodcut ones; the
    // versicle's is Lombardic.
    const woodcuts = [...doc.querySelectorAll('span.initial.woodcut')];
    expect(woodcuts.map((span) => span.textContent)).toEqual(['T', 'B']);
    const verse = doc.querySelector('p.drop-cap.leader');
    expect(verse.textContent).toMatch(/^The Lord is my shepherd/);
    expect(verse.querySelector('sup')).toBeNull();
    // Each woodcut stays on one page with its text, so that an e-reader cannot
    // push it below its words: the psalm's with the heading above it and the
    // next line, and the reading's alone in a block that reaches its foot.
    const [psalm, reading] = doc.querySelectorAll('div.opening');
    expect([...psalm.children].map((node) => node.textContent)).toEqual([
      'Psalm 23',
      verse.textContent,
      'therefore can I lack nothing.',
      '',
    ]);
    expect(psalm.lastElementChild.getAttribute('class')).toBe('opening-foot');
    expect(reading.children).toHaveLength(2);
    expect(doc.body.textContent).not.toContain('59');
    expect(doc.querySelector('parsererror')).toBeNull();
  });

  it('leaves out a quotation mark before an initial', () => {
    const page = officePage(
      { ...MP, date: new Date(2026, 11, 21) },
      {
        modules: [
          {
            name: 'First Reading',
            lines: [
              {
                content:
                  '<p>“<span class="woc">Let not your hearts be troubled.”</span></p>' +
                  '<p><sup class="versenum">2 </sup>"In my Father\'s house"</p>',
                line_type: 'html',
              },
            ],
          },
          {
            name: 'Dismissal',
            lines: [
              {
                content: '“Peace be with you”',
                line_type: 'leader',
                drop_cap: true,
              },
            ],
          },
        ],
      },
      'en',
      { dropCaps: true }
    );
    const doc = new DOMParser().parseFromString(
      page.xhtml,
      'application/xhtml+xml'
    );
    const texts = [...doc.querySelectorAll('p.drop-cap')].map((p) => [
      p.querySelector('span.initial').textContent,
      p.textContent,
    ]);
    // Only the opening mark goes; the closing one stays.
    expect(texts).toEqual([
      ['L', 'Let not your hearts be troubled.”'],
      ['I', 'In my Father\'s house"'],
      ['P', 'Peace be with you”'],
    ]);
    expect(page.xhtml).not.toContain('drop-cap-quote');
  });

  it("levels a versicle's speaker with its raised initial, for Kindle", () => {
    const versicle = {
      content: 'O Lord, open our lips;',
      line_type: 'leader_dialogue',
    };
    const page = officePage(
      { ...MP, date: new Date(2026, 11, 21) },
      {
        modules: [
          {
            name: 'Preces',
            lines: [{ ...versicle, drop_cap: true }, versicle],
          },
        ],
      },
      'en',
      { dropCaps: true }
    );
    const [opening, next] = parseXhtml(page.xhtml).querySelectorAll(
      'p.versicle'
    );
    // Not a .drop-cap, whose ::first-line would reach the speaker.
    expect(opening.getAttribute('class')).toBe('versicle versicle-opening');
    expect(opening.querySelector('.initial').textContent).toBe('O');
    expect(opening.querySelector('.label').textContent).toBe('Officiant');
    // A blank as tall as the initial stands in the speaker's box only there.
    expect(opening.querySelector('.who > .level').textContent).toBe('\u00a0');
    expect(next.querySelector('.level')).toBeNull();
  });

  it('leaves the pages plain with drop caps off', () => {
    const page = officePage({ ...MP, date: new Date(2026, 11, 21) }, MODULES);
    expect(page.xhtml).not.toContain('initial');
    expect(page.xhtml).not.toContain('drop-cap');
  });

  it('embeds the Lombardic capitals only when given them', () => {
    const page = officePage({ ...MP, date: new Date(2026, 11, 21) }, MODULES);
    const font = new Uint8Array([1, 2, 3]);
    const files = unzipSync(
      buildEpub({
        title: 'T',
        offices: ['Morning Prayer'],
        pages: [page],
        initialsFont: font,
      })
    );
    // TrueType, the one embedded format Send to Kindle keeps.
    expect(files['OEBPS/fonts/JunicodeLombardic.ttf']).toEqual(font);
    expect(strFromU8(files['OEBPS/content.opf'])).toContain(
      'href="fonts/JunicodeLombardic.ttf" media-type="font/ttf"'
    );
    expect(strFromU8(files['OEBPS/style.css'])).toContain(
      "url(fonts/JunicodeLombardic.ttf) format('truetype')"
    );
    expect(strFromU8(files['OEBPS/style.css'])).toContain('@font-face');
    const plain = unzipSync(
      buildEpub({ title: 'T', offices: ['Morning Prayer'], pages: [page] })
    );
    expect(plain['OEBPS/fonts/JunicodeLombardic.ttf']).toBeUndefined();
    expect(strFromU8(plain['OEBPS/style.css'])).not.toContain('@font-face');
  });

  it('embeds the woodcut initials only when given them', () => {
    const page = officePage({ ...MP, date: new Date(2026, 11, 21) }, MODULES);
    const font = new Uint8Array([4, 5, 6]);
    const files = unzipSync(
      buildEpub({
        title: 'T',
        offices: ['Morning Prayer'],
        pages: [page],
        woodcutFont: font,
      })
    );
    expect(files['OEBPS/fonts/ShawWoodcut.ttf']).toEqual(font);
    expect(strFromU8(files['OEBPS/content.opf'])).toContain(
      'href="fonts/ShawWoodcut.ttf" media-type="font/ttf"'
    );
    expect(strFromU8(files['OEBPS/style.css'])).toContain(
      "url(fonts/ShawWoodcut.ttf) format('truetype')"
    );
    const plain = unzipSync(
      buildEpub({ title: 'T', offices: ['Morning Prayer'], pages: [page] })
    );
    expect(plain['OEBPS/fonts/ShawWoodcut.ttf']).toBeUndefined();
  });
});

describe('the sign of the cross in the e-book', () => {
  const MODULES = {
    modules: [
      {
        name: 'Preces',
        lines: [
          {
            content: 'O Lord, open our lips;',
            line_type: 'leader_dialogue',
            drop_cap: true,
          },
        ],
      },
      {
        name: 'Canticle',
        lines: [
          {
            content: 'My soul magnifies the Lord, *',
            line_type: 'congregation',
            drop_cap: true,
          },
          { content: 'My soul magnifies the Lord', line_type: 'rubric' },
        ],
      },
    ],
  };
  const page = (options) =>
    new DOMParser().parseFromString(
      officePage(
        { ...MP, date: new Date(2026, 11, 21) },
        MODULES,
        'en',
        options
      ).xhtml,
      'application/xhtml+xml'
    );

  it('sets ✠ in a red span on spoken lines, with the option on', () => {
    const doc = page({ signOfTheCross: true });
    expect(doc.querySelector('parsererror')).toBeNull();
    const crosses = [...doc.querySelectorAll('span.cross')];
    expect(crosses.map((span) => span.textContent)).toEqual(['✠', '✠']);
    expect(doc.querySelector('p.versicle').textContent).toContain(
      'O Lord, ✠ open our lips;'
    );
    expect(doc.querySelector('p.rubric').textContent).not.toContain('✠');
  });

  it('puts a leading cross before the initial, not on it', () => {
    const doc = page({ signOfTheCross: true, dropCaps: true });
    const canticle = doc.querySelector('p.congregation.drop-cap');
    const cross = canticle.querySelector('span.cross');
    expect(cross.getAttribute('class')).toBe('cross leading');
    expect(canticle.querySelector('span.initial').textContent).toBe('M');
    expect(canticle.textContent).toMatch(/^✠My soul magnifies the Lord,\s\*$/);
    // The Lombardic initial after it is raised, not floated.
    expect(canticle.querySelector('span.initial').getAttribute('class')).toBe(
      'initial raised'
    );
    expect(canticle.querySelector('.initial-cross')).toBeNull();
    // Within a versicle, the cross is not the line's first mark.
    const versicle = doc.querySelector('p.versicle');
    expect(versicle.querySelector('span.initial').textContent).toBe('O');
    expect(versicle.querySelector('span.cross').getAttribute('class')).toBe(
      'cross'
    );
  });

  it('floats a leading cross before a woodcut initial', () => {
    const doc = new DOMParser().parseFromString(
      officePage(
        { ...MP, date: new Date(2026, 11, 21) },
        {
          modules: [
            {
              name: 'Second Canticle',
              lines: [
                {
                  content: 'My soul magnifies the Lord, *',
                  line_type: 'congregation',
                  drop_cap: true,
                },
              ],
            },
          ],
        },
        'en',
        { signOfTheCross: true, dropCaps: true }
      ).xhtml,
      'application/xhtml+xml'
    );
    const canticle = doc.querySelector('p.drop-cap--woodcut');
    // Before the paragraph, not in it, for Kindle's sake.
    const cross = canticle.previousElementSibling;
    expect(cross.getAttribute('class')).toBe('initial-cross');
    expect(cross.textContent).toBe('✠');
    expect(canticle.querySelector('.cross')).toBeNull();
    expect(canticle.querySelector('span.initial.woodcut').textContent).toBe(
      'M'
    );
    expect(canticle.textContent).toMatch(/^My soul magnifies the Lord,\s\*$/);
  });

  it('leaves the pages unmarked with the option off', () => {
    expect(page({}).querySelector('span.cross')).toBeNull();
  });

  it('opens the opening sentence with the cross, but not the preces’ second versicle', () => {
    const doc = new DOMParser().parseFromString(
      officePage(
        { ...MP, date: new Date(2026, 11, 21) },
        {
          modules: [
            {
              name: 'Opening Sentence',
              lines: [
                { content: 'Opening Sentence', line_type: 'heading' },
                { content: 'Rejoice in the Lord always.', line_type: 'leader' },
              ],
            },
            {
              name: 'Preces',
              lines: [
                {
                  content: 'O Lord, open our lips;',
                  line_type: 'leader_dialogue',
                },
                {
                  content: 'O God, make speed to save us;',
                  line_type: 'leader_dialogue',
                },
              ],
            },
          ],
        },
        'en',
        { signOfTheCross: true }
      ).xhtml,
      'application/xhtml+xml'
    );
    const texts = [...doc.querySelectorAll('p')].map((p) => p.textContent);
    expect(texts).toContain('✠ Rejoice in the Lord always.');
    expect(texts.some((t) => t.endsWith('O God, make speed to save us;'))).toBe(
      true
    );
    expect(texts.some((t) => t.includes('✠ O God'))).toBe(false);
  });
});

describe('verse numbers in the e-book', () => {
  const DATA = {
    modules: [
      {
        name: 'Psalms',
        lines: [
          { content: 'Psalm 23', line_type: 'heading' },
          {
            content: 'The Lord is my shepherd; *',
            line_type: 'congregation',
            preface: '1',
          },
        ],
      },
      {
        name: 'Reading',
        lines: [
          {
            content:
              '<p><span class="chapternum">59 </span>Behold <sup class="versenum">2 </sup>But your <sup>3 </sup>Which</p>',
            line_type: 'html',
          },
        ],
      },
    ],
  };

  it('keeps them by default and leaves them out when turned off', () => {
    const date = new Date(2026, 11, 21);
    const shown = officePage({ ...MP, date }, DATA).xhtml;
    expect(shown).toContain('versenum');
    expect(shown).toContain('59');
    const hidden = officePage({ ...MP, date }, DATA, 'en', {
      verseNumbers: false,
    }).xhtml;
    expect(hidden).not.toContain('versenum');
    expect(hidden).not.toContain('chapternum');
    expect(hidden).not.toMatch(/>\s*59\s*</);
    expect(hidden).toContain('The Lord is my shepherd');
    expect(hidden).toContain('But your');
    expect(hidden).not.toMatch(/<sup>\s*3/);
  });
});

describe('small capitals in the e-book', () => {
  it('sets the psalter’s small-capital LORD as smaller capitals', () => {
    const data = {
      modules: [
        {
          name: 'Psalms',
          lines: [
            {
              content: 'The Lᴏʀᴅ is my shepherd; *',
              line_type: 'congregation',
              preface: '1',
            },
            {
              content: '<p>O Lᴏʀᴅ, hear my prayer</p>',
              line_type: 'html',
            },
          ],
        },
      ],
    };
    const page = officePage({ ...MP, date: new Date(2026, 11, 21) }, data);
    expect(page.xhtml).not.toMatch(/[ᴏʀᴅ]/);
    const doc = parseXhtml(page.xhtml);
    const marks = doc.querySelectorAll('span.sc');
    expect(marks).toHaveLength(2);
    expect(marks[0].textContent).toBe('ORD');
    expect(marks[0].parentNode.textContent).toContain(
      'The LORD is my shepherd'
    );
    expect(doc.body.textContent).toContain('O LORD, hear my prayer');
  });
});

describe('the saints at the head of each day', () => {
  const PICTURE_URL = 'https://upload.wikimedia.org/stephen.jpg';
  const DAY = {
    calendar_day: {
      primary_feast: 'Stephen, Deacon and Martyr',
      commemorations: [
        {
          uuid: 'stephen',
          name: 'Stephen, Deacon and Martyr',
          ai_one_sentence: 'Stephen was the first Christian martyr.',
          images: [
            {
              url: PICTURE_URL,
              title: 'Saint Stephen',
              artist: 'A Painter',
              license: 'CC BY-SA 4.0',
            },
          ],
        },
        {
          uuid: 'friday',
          name: 'Friday after Christmas Day',
          ai_one_sentence: '',
          images: [],
        },
        {
          uuid: 'another',
          name: 'Another Saint',
          ai_one_sentence: 'Another saint’s life in a sentence.',
          observance_note: 'may be transferred from December 25th',
          images: [],
        },
      ],
    },
    modules: [],
  };
  const PICTURE = {
    href: 'images/picture-1.jpg',
    bytes: new Uint8Array([0xff, 0xd8, 0xff, 0xd9]),
    mediaType: 'image/jpeg',
  };
  const date = new Date(2026, 11, 26);

  it('shows each picture and one-sentence life on the day’s first office', () => {
    const page = officePage(
      { ...MP, date, firstOfDay: true },
      { ...DAY, dayPictures: new Map([[PICTURE_URL, PICTURE]]) }
    );
    const doc = parseXhtml(page.xhtml);
    const section = doc.querySelector('section.day-saints');
    expect(section).not.toBeNull();
    const saints = section.querySelectorAll('.saint');
    // The feria has neither picture nor life.
    expect(saints).toHaveLength(2);
    const img = saints[0].querySelector('img');
    expect(img.getAttribute('src')).toBe('../images/picture-1.jpg');
    expect(saints[0].querySelector('figcaption').textContent).toBe(
      'A Painter, CC BY-SA 4.0'
    );
    // The feast is named in the title already.
    expect(saints[0].querySelector('.saint-name')).toBeNull();
    expect(saints[0].querySelector('.saint-life').textContent).toBe(
      'Stephen was the first Christian martyr.'
    );
    expect(saints[1].querySelector('img')).toBeNull();
    expect(saints[1].querySelector('.saint-name').textContent).toBe(
      'Another Saint'
    );
    expect(saints[1].querySelector('.saint-note').textContent).toBe(
      'may be transferred from December 25th'
    );
    expect(page.images).toEqual([PICTURE]);
  });

  it('leaves the day’s later offices, and missing pictures, alone', () => {
    const later = officePage(
      { ...MP, office: 'evening_prayer', date, firstOfDay: false },
      { ...DAY, dayPictures: new Map([[PICTURE_URL, PICTURE]]) }
    );
    expect(later.xhtml).not.toContain('day-saints');
    expect(later.images).toEqual([]);
    const unfetched = officePage({ ...MP, date, firstOfDay: true }, DAY);
    expect(unfetched.xhtml).not.toContain('<img');
    expect(unfetched.xhtml).toContain(
      'Stephen was the first Christian martyr.'
    );
  });

  it('fetches the pictures for the first office of each day only', async () => {
    const http = { get: vi.fn().mockResolvedValue({ data: DAY }) };
    const load = vi.fn().mockResolvedValue(PICTURE);
    const plan = planBook(
      [date],
      ['office/morning_prayer', 'office/evening_prayer']
    );
    const results = await downloadOffices({
      plan,
      http,
      settings: {},
      pictures: load,
      render: (item, data) => data.dayPictures,
    });
    expect(load).toHaveBeenCalledTimes(1);
    expect(load).toHaveBeenCalledWith(PICTURE_URL);
    expect(results[0].get(PICTURE_URL)).toBe(PICTURE);
    expect(results[1]).toBeUndefined();
  });

  it('embeds each picture once in the book', () => {
    const pictures = new Map([[PICTURE_URL, PICTURE]]);
    const pages = [
      officePage(
        { ...MP, date, firstOfDay: true },
        { ...DAY, dayPictures: pictures }
      ),
      officePage(
        { ...MP, date: new Date(2026, 11, 27), firstOfDay: true },
        { ...DAY, dayPictures: pictures }
      ),
    ];
    const files = unzipSync(
      buildEpub({ title: 'T', offices: ['Morning Prayer'], pages })
    );
    expect(Array.from(files['OEBPS/images/picture-1.jpg'])).toEqual(
      Array.from(PICTURE.bytes)
    );
    const opf = strFromU8(files['OEBPS/content.opf']);
    expect(opf.match(/href="images\/picture-1\.jpg"/g)).toHaveLength(1);
    expect(opf).toContain('media-type="image/jpeg"');
  });
});

describe('pictures for initials in the e-book', () => {
  const date = new Date(2026, 11, 21);
  const CREED = pictureInTurn('creed', prayerTurn('morning_prayer', date));
  const heading = (content) => ({ content, line_type: 'heading' });
  const subheading = (content, more) => ({
    content,
    line_type: 'subheading',
    ...more,
  });
  const verse = (content, preface) => ({
    content,
    preface,
    line_type: 'leader',
    indented: preface === undefined ? 'indent' : 'hangingIndent',
  });
  const opening = (content, more) => ({
    content,
    line_type: 'leader',
    drop_cap: true,
    ...more,
  });
  const people = (content, indented) => ({
    content,
    indented,
    line_type: 'congregation',
  });
  const DAY = {
    modules: [
      {
        name: 'Psalms',
        lines: [
          heading('Psalm 121'),
          subheading('Levavi oculos'),
          verse('I will lift up my eyes unto the hills; *', 1),
          verse('from whence comes my help?'),
          ...[2, 3, 4, 5, 6, 7].flatMap((number) => [
            verse(`The first half of verse ${number}, *`, number),
            verse(`and the second half of verse ${number}.`),
          ]),
          people(
            'Glory be to the Father, and to the Son, and to the Holy Spirit; *',
            'hangingIndent'
          ),
          people('as it was in the beginning, is now, and ever shall be.'),
          heading('Psalm 119:89-104'),
          subheading('Lucerna'),
          subheading('Lamedh', { psalm_section: true }),
          verse('O Lord, your word is everlasting; *', 89),
          subheading('Mem', { psalm_section: true }),
          verse('Lord, what love have I for your law! *', 97),
        ],
      },
      {
        name: 'First Canticle',
        lines: [
          heading('Magnificat'),
          subheading('The Song of Mary'),
          opening('My soul magnifies the Lord, *', {
            indented: 'hangingIndent',
          }),
        ],
      },
      {
        name: "The Apostle's Creed",
        lines: [
          heading("The Apostles' Creed"),
          { content: 'All standing', line_type: 'rubric' },
          opening('I believe in God, the Father almighty,', {
            indented: 'hangingIndent',
          }),
          people('creator of heaven and earth.', 'indent'),
        ],
      },
      {
        name: 'Additional Collects',
        lines: [
          subheading('A Collect for Grace'),
          opening('O Lord, our heavenly Father, almighty and everlasting God,'),
          people('Amen.'),
          subheading('A Collect for Mission'),
          opening('Almighty God, you sent your Son Jesus Christ to reconcile'),
        ],
      },
    ],
  };
  const PAINTED = [
    'painted/psalms/121.webp',
    'painted/psalms/lamedh.webp',
    'painted/psalms/mem.webp',
    'painted/psalms/magnificat.webp',
    // Its turn at Morning Prayer on this day
    `painted/prayers/${CREED}.webp`,
    'painted/prayers/grace.webp',
  ];
  const ENGRAVED = [
    'engraved-initials/121.webp',
    'engraved-initials/119-lamedh.webp',
    'engraved-initials/119-mem.webp',
    'engraved-initials/magnificat.webp',
    'engraved-initials/creed.webp',
    'engraved-initials/grace.webp',
  ];

  const image = (file) => ({
    href: `images/${file.replace(/\W/g, '-')}.jpg`,
    bytes: new Uint8Array([0xff, 0xd8, 0xff, 0xd9]),
    mediaType: 'image/jpeg',
  });
  // The page of an office whose pictures `load` fetched, and its document
  async function make({
    dropCaps = true,
    blackInitials = false,
    argumenta = false,
    load,
  } = {}) {
    const [page] = await downloadOffices({
      plan: planBook([date], ['office/morning_prayer']),
      http: { get: vi.fn().mockResolvedValue({ data: DAY }) },
      settings: {},
      initials: dropCaps ? load || (async (file) => image(file)) : null,
      blackInitials,
      render: (item, data) =>
        officePage(item, data, 'en', { dropCaps, blackInitials, argumenta }),
    });
    return { page, doc: parseXhtml(page.xhtml) };
  }
  // The letters from the typefaces, the woodcuts in brackets
  const letters = (doc) =>
    [...doc.querySelectorAll('span.initial')].map((span) =>
      span.classList.contains('woodcut')
        ? `[${span.textContent}]`
        : span.textContent
    );
  // Each picture's file and letter, and the words beside it
  const pictures = (doc) =>
    [...doc.querySelectorAll('.pictured')].map((block) => {
      const img = block.querySelector('img');
      return [
        img.getAttribute('src'),
        img.getAttribute('alt'),
        block.children[1].textContent,
      ];
    });
  const src = (file) => `../${image(file).href}`;
  // The letters of the painted alphabet: for the Gloria Patri, and for a
  // prayer that has no scene
  const LETTERS = [
    'painted/letters/gold/G.webp',
    'painted/letters/gold/A.webp',
  ];
  const alphabet = (doc) =>
    [...doc.querySelectorAll('img.painted-letter, .painted-letter img')].map(
      (img) => [img.getAttribute('src'), img.getAttribute('alt')]
    );

  it('are painted, at the Latin titles and at the prayers, in color', async () => {
    const load = vi.fn(async (file) => image(file));
    const { page, doc } = await make({ load });
    const scenes = (files) =>
      files.filter((file) => !file.includes('painted/letters'));
    expect(scenes(load.mock.calls.flat())).toEqual(PAINTED);
    // The book embeds only the letters of the alphabet that it uses.
    expect(new Set(page.images.map(({ href }) => href))).toEqual(
      new Set([...PAINTED, ...LETTERS].map((file) => image(file).href))
    );
    expect(pictures(doc)).toEqual([
      [src(PAINTED[0]), 'L', 'evavi oculos'],
      [src(PAINTED[1]), 'I', 'n æternum, Domine'],
      [src(PAINTED[2]), 'Q', 'uomodo dilexi!'],
      [src(PAINTED[3]), 'M', 'agnificat'],
      [src(PAINTED[4]), 'I', ' believe in God, the Father almighty,'],
      [
        src(PAINTED[5]),
        'O',
        ' Lord, our heavenly Father, almighty and everlasting God,',
      ],
    ]);
    expect(doc.querySelector('.pictured img').getAttribute('title')).toMatch(
      /^.+\. (Lewis|Bute) Psalter, fol\. \d+[rv]?$/
    );
    // The text under a painted title has no second initial, and keeps the
    // number of its first verse. The Gloria Patri has its own, and so has a
    // prayer without a picture.
    const [psalm, section] = doc.querySelectorAll('.pictured');
    expect(psalm.querySelector('p').textContent).toMatch(/^1\s+I will lift/);
    expect(letters(doc)).toEqual([]);
    expect(alphabet(doc)).toEqual([
      [src(LETTERS[0]), 'G'],
      [src(LETTERS[1]), 'A'],
    ]);
    // Each title once, and a section's letter after its title
    expect(page.xhtml).not.toContain('Lucerna');
    expect(section.textContent).toMatch(/Domine\s*Lamedh\s*89/);
  });

  it('are engraved, at the first words of all of them, in black', async () => {
    const load = vi.fn(async (file) => image(file));
    const { page, doc } = await make({ load, blackInitials: true });
    expect(load.mock.calls.flat()).toEqual(ENGRAVED);
    expect(page.images).toEqual(ENGRAVED.map(image));
    expect(pictures(doc)).toEqual([
      [src(ENGRAVED[0]), 'I', ' will lift up my eyes unto the hills;\u00a0*'],
      [src(ENGRAVED[1]), 'O', ' Lord, your word is everlasting;\u00a0*'],
      [src(ENGRAVED[2]), 'L', 'ord, what love have I for your law!\u00a0*'],
      [src(ENGRAVED[3]), 'M', 'y soul magnifies the Lord,\u00a0*'],
      [src(ENGRAVED[4]), 'I', ' believe in God, the Father almighty,'],
      [
        src(ENGRAVED[5]),
        'O',
        ' Lord, our heavenly Father, almighty and everlasting God,',
      ],
    ]);
    expect(doc.querySelector('.pictured img').getAttribute('title')).toMatch(
      /^Initial I of Psalm 121: .+\. Illustrated Book of Common Prayer, 1843, p\. \d+$/
    );
    expect(letters(doc)).toEqual(['G', 'A']);
    // The titles stand as they came, above their pictures.
    expect(page.xhtml).toContain('Levavi oculos');
    expect(page.xhtml).toContain('Lucerna');
  });

  it('stay on one page with their headings and the text beside them', async () => {
    const { page, doc } = await make({ blackInitials: true });
    const [psalm, , , , creed, grace] = doc.querySelectorAll('.opening');
    expect(psalm.children[0].textContent).toBe('Psalm 121');
    expect(psalm.children[1].textContent).toBe('Levavi oculos');
    const block = psalm.children[2];
    expect(block.getAttribute('class')).toBe('pictured pictured-verses');
    expect(block.lastElementChild.getAttribute('class')).toBe('opening-foot');
    // As wide as the height of 6.5 em allows, by its own proportions
    expect(
      block.querySelector('.picture-initial').getAttribute('style')
    ).toMatch(/^width: \d\.\d\dem$/);
    // Five lines reach the foot of a square letter; the rest may go on to the
    // next page.
    expect(block.textContent).toContain('The first half of verse 3');
    expect(block.textContent).not.toContain('the second half of verse 3');
    expect(psalm.nextElementSibling.textContent).toBe(
      'and the second half of verse 3.'
    );
    expect(page.xhtml).not.toContain('data-em');
    // The rubric above a prayer goes with it. Prose does not hang like verses.
    expect(creed.children[1].textContent).toBe('All standing');
    expect(grace.lastElementChild.getAttribute('class')).toBe('pictured');
    expect(grace.textContent).toContain('Amen.');
    expect(grace.textContent).not.toContain('Mission');
  });

  it('start the text level with a letter that is low in its picture', async () => {
    const { doc } = await make({ blackInitials: true });
    // The M of the Magnificat, under its scene, in a picture that is 8.4 em
    // tall, as the tallest are, and the O of the Collect for Grace
    const low = [...doc.querySelectorAll('.pictured p[style]')];
    expect(low.map((p) => p.textContent)).toEqual([
      'y soul magnifies the Lord,\u00a0*',
      ' Lord, our heavenly Father, almighty and everlasting God,',
    ]);
    const { top } = textInitial('magnificat', true);
    expect(low[0].getAttribute('style')).toBe(
      `padding-top: ${(top * 8.4).toFixed(2)}em`
    );
    const color = await make();
    expect(color.doc.querySelector('.pictured p[style]')).toBeNull();
  });

  it('give way to letters where they could not be fetched', async () => {
    const without = (...files) => ({
      load: async (file) => {
        if (files.includes(file)) return null;
        if ([PAINTED[4], ENGRAVED[4]].includes(file)) throw new Error('offline');
        if (file.includes('painted/letters')) return null;
        return image(file);
      },
    });
    const color = await make(without(PAINTED[0], PAINTED[2], PAINTED[3]));
    expect(color.page.images).toEqual([PAINTED[1], PAINTED[5]].map(image));
    expect(letters(color.doc)).toEqual(['[I]', 'G', '[L]', '[M]', '[I]', 'A']);
    expect(color.page.xhtml).toContain('Levavi oculos');
    const black = await make({
      ...without(ENGRAVED[0], ENGRAVED[5]),
      blackInitials: true,
    });
    expect(black.page.images).toEqual([1, 2, 3].map((i) => image(ENGRAVED[i])));
    // The engraved style has no woodcuts to fall back on.
    expect(letters(black.doc)).toEqual(['I', 'G', 'I', 'O', 'A']);
  });

  it('have the sign of the cross before them, not over their text', () => {
    const file = 'engraved-initials/magnificat.webp';
    const [, canticle] = DAY.modules;
    const doc = parseXhtml(
      officePage(
        { office: 'morning_prayer', label: 'Morning Prayer', date },
        { modules: [canticle], initials: new Map([[file, image(file)]]) },
        'en',
        { dropCaps: true, blackInitials: true, signOfTheCross: true }
      ).xhtml
    );
    const block = doc.querySelector('.pictured');
    expect(
      [...block.children].slice(0, 2).map(({ className }) => className)
    ).toEqual(['cross leading', 'picture-initial']);
    expect(block.querySelector('p').textContent).toMatch(/^y soul/);
  });

  it('give way to painted letters among flowers for want of a scene', async () => {
    const { doc } = await make({
      load: async (file) => (file === PAINTED[4] ? null : image(file)),
    });
    const creed = doc.querySelector('.painted-letter.woodcut');
    // Before its paragraph, for Kindle's sake.
    expect(creed.nextElementSibling.textContent).toBe(
      ' believe in God, the Father almighty,'
    );
    expect(creed.getAttribute('src')).toBe(
      src('painted/letters/flowers/I.webp')
    );
    // A small one, too, stays on one page with a short paragraph.
    const small = doc.querySelector('img.painted-letter:not(.woodcut)');
    expect(small.closest('.opening')).not.toBeNull();
    // So does the line after it, which may stand beside it.
    expect(small.closest('.opening').textContent).toContain('as it was');
  });

  it('are left out with the woodcuts, which open every text', async () => {
    displayState.initialStyle = 'woodcut';
    const load = vi.fn(async (file) => image(file));
    const { page, doc } = await make({ load });
    displayState.initialStyle = 'color';
    expect(load).not.toHaveBeenCalled();
    expect(page.images).toEqual([]);
    expect(letters(doc)).toHaveLength(8);
    expect(page.xhtml).toContain('Levavi oculos');
  });

  it('are left out with the setting off', async () => {
    const { page, doc } = await make({ dropCaps: false });
    expect(page.images).toEqual([]);
    expect(doc.querySelector('img, .initial, .pictured, .opening')).toBeNull();
    expect(page.xhtml).toContain('Levavi oculos');
  });

  it('are in the book once each, with black letters in the engraved style', async () => {
    const { page } = await make({ blackInitials: true });
    const book = (options) =>
      unzipSync(
        buildEpub({
          title: 'T',
          offices: ['Morning Prayer'],
          pages: [page, { ...page, id: 'again', href: 'text/again.xhtml' }],
          ...options,
        })
      );
    const files = book({ blackInitials: true });
    // Some Kindles set a floated box with a picture in it alone, centered:
    // the picture itself floats. Kindle moves a float with a top margin down
    // a line.
    expect(page.xhtml).toMatch(/<img [^>]*class="picture-initial"/);
    expect(page.xhtml).not.toMatch(/<(div|span) class="picture-initial/);
    expect(strFromU8(files['OEBPS/style.css'])).toMatch(
      /\.picture-initial \{[^}]*margin: 0 [^}]*padding-top: 0\.3em/
    );
    expect(Object.keys(files).filter((name) => /images/.test(name))).toEqual(
      ENGRAVED.map((file) => `OEBPS/${image(file).href}`)
    );
    const opf = strFromU8(files['OEBPS/content.opf']);
    expect(opf.match(/media-type="image\/jpeg"/g)).toHaveLength(6);
    expect(opf).toContain(
      `<item id="image-1" href="${image(ENGRAVED[0]).href}" media-type="image/jpeg"/>`
    );
    const black = 'span.initial { color: inherit; }';
    expect(strFromU8(files['OEBPS/style.css'])).toContain(black);
    expect(strFromU8(book()['OEBPS/style.css'])).not.toContain(black);
  });

  describe('with the argumenta', () => {
    const argumentum = (doc) => doc.querySelectorAll('p.argumentum');

    it('has each under its psalm’s title, linked to the book', async () => {
      const { page, doc } = await make({ dropCaps: false, argumenta: true });
      // One for each psalm, and none for the canticle or the prayers
      expect(argumentum(doc)).toHaveLength(2);
      const [first] = argumentum(doc);
      expect(first.previousElementSibling.textContent).toBe('Levavi oculos');
      expect(first.textContent).toMatch(/^\S.+ \(\w[\w ]+\)$/);
      expect(first.querySelector('a').getAttribute('href')).toMatch(
        /^https:\/\/www\.ecatholic2000\.com\/neale\/untitled-\d+\.shtml$/
      );
      // Names are in small capitals, not in capitals as in the data.
      expect(first.textContent).not.toMatch(/CHRIST|LORD|GOD/);
      expect(page.xhtml).toContain('class="small-caps"');
    });

    it('has them beside a painted letter, under the title', async () => {
      const { doc } = await make({ argumenta: true });
      const [psalm, section] = doc.querySelectorAll('.pictured');
      for (const block of [psalm, section]) {
        expect(block.children[1].localName).toBe('h3');
        expect(block.children[2].className).toBe('argumentum');
      }
    });

    it.each([
      ['a woodcut', { load: async () => null }],
      ['an engraving', { blackInitials: true }],
    ])('keeps them on one page with %s and the title', async (_, options) => {
      const { doc } = await make({ ...options, argumenta: true });
      const [first] = argumentum(doc);
      const block = first.closest('.opening');
      expect([...block.children].map(({ localName }) => localName)).toEqual(
        expect.arrayContaining(['h2', 'h3', 'p'])
      );
      expect(block.textContent).toContain('will lift up my eyes');
    });

    it('leaves them out with the setting off', async () => {
      const { doc } = await make();
      expect(argumentum(doc)).toHaveLength(0);
    });
  });
});

describe('my intercessions in the e-book', () => {
  const PRAYERS = {
    calendar_day: { primary_feast: 'Thomas the Apostle' },
    modules: [
      {
        name: 'Prayers',
        lines: [
          { line_type: 'heading', content: 'The Prayers' },
          { line_type: 'leader', content: 'Lord, have mercy.' },
        ],
      },
      {
        name: 'Intercessions',
        lines: [
          { line_type: 'speaker', content: 'audio only' },
          {
            line_type: 'heading',
            content: 'Intercessions, Thanksgivings, and Praise',
          },
          {
            line_type: 'rubric',
            content:
              'The Officiant may invite the People to offer intercessions and thanksgivings.',
          },
          { line_type: 'leader', content: 'A Prayer for Mission' },
        ],
      },
      {
        name: 'Conclusion',
        lines: [{ line_type: 'leader', content: 'Let us bless the Lord.' }],
      },
    ],
  };
  const LIST = [
    {
      id: 'a',
      name: 'Anna',
      note: 'Healing for her. Amen.',
      days: [],
      offices: [],
    },
    // Mondays only (21 December 2026 is a Monday).
    { id: 'b', name: 'Benedict', note: '', days: [1], offices: [] },
    { id: 'c', name: 'Clare', note: '', days: [2], offices: [] },
    {
      id: 'd',
      name: 'Dunstan',
      note: '',
      days: [],
      offices: ['office/evening_prayer'],
    },
    { id: 'e', name: 'Edith', days: [], offices: [], answered: '2026-12-01' },
    { id: 'f', name: 'Felix', days: [], offices: [], expires: '2026-12-20' },
  ];
  const monday = { ...MP, date: new Date(2026, 11, 21) };

  it('lists the items due that day in that office, after the invitation', () => {
    const page = officePage(monday, PRAYERS, 'en', { intercessions: LIST });
    const doc = parseXhtml(page.xhtml);
    const section = doc.querySelector('section.my-intercessions');
    expect(section.querySelector('h2').textContent).toBe('My intercessions');
    const names = [...section.querySelectorAll('h3')].map((n) => n.textContent);
    expect(names).toEqual(['Anna', 'Benedict']);
    expect(
      [...section.querySelectorAll('h3 + p, p + p')].map((p) => p.textContent)
    ).toEqual(['Healing for her.', 'Amen.']);
    // Right after the rubric, before the office's own prayers go on.
    expect(section.previousElementSibling.textContent).toMatch(
      /^The Officiant may invite/
    );
    expect(section.nextElementSibling.textContent).toBe('A Prayer for Mission');
  });

  it('has the cycles of prayer that are on above the list, or without one', () => {
    const cycles = { acnaCycle: true, dioceseCycle: 'fort-worth' };
    const boxes = (date, options) =>
      [
        ...parseXhtml(
          officePage({ ...monday, date }, PRAYERS, 'en', options).xhtml
        ).querySelectorAll('.my-intercessions'),
      ].map((box) =>
        [...box.querySelectorAll('h2, h3, p')].map((child) => child.textContent)
      );
    const both = boxes(monday.date, { intercessions: LIST, cycles });
    expect(both.map(([title]) => title)).toEqual([
      'ACNA Cycle of Prayer',
      'Diocese of Fort Worth Cycle of Prayer',
      'My intercessions',
    ]);
    expect(both[0][1]).toMatch(
      /this week, we pray for the Diocese of All Saints/
    );
    expect(both[0][2]).toMatch(/^Almighty Father/);
    expect(both[1][1]).toMatch(/today, we pray for St\. Alban, Hubbard/);
    expect(both[1][2]).toContain('Bless our Bishop Ryan');
    const { acnaCycle } = cycles;
    expect(boxes(monday.date, { cycles: { acnaCycle } })).toHaveLength(1);
    // Outside the published cycles
    expect(boxes(new Date(2030, 0, 7), { cycles })).toEqual([]);
  });

  it('keeps items chosen for another office to that office', () => {
    const page = officePage(
      {
        ...monday,
        key: 'office/evening_prayer',
        office: 'evening_prayer',
        label: 'Evening Prayer',
      },
      PRAYERS,
      'en',
      { intercessions: LIST }
    );
    const names = [
      ...parseXhtml(page.xhtml).querySelectorAll('.my-intercessions h3'),
    ].map((n) => n.textContent);
    expect(names).toEqual(['Anna', 'Benedict', 'Dunstan']);
  });

  it('goes at the end of the section before the conclusion without one', () => {
    const modules = [
      {
        name: 'Collects',
        lines: [
          { line_type: 'heading', content: 'The Collects' },
          { line_type: 'leader', content: 'Keep watch, dear Lord.' },
        ],
      },
      PRAYERS.modules[2],
    ];
    const page = officePage(
      { ...monday, key: 'office/compline', office: 'compline' },
      { modules },
      'en',
      { intercessions: LIST }
    );
    const section = parseXhtml(page.xhtml).querySelector('.my-intercessions');
    expect(section.previousElementSibling.textContent).toBe(
      'Keep watch, dear Lord.'
    );
    expect(section.nextElementSibling.textContent).toBe(
      'Let us bless the Lord.'
    );
  });

  it('leaves the list out without one, or with nothing due', () => {
    const without = parseXhtml(officePage(monday, PRAYERS).xhtml);
    expect(without.querySelector('.my-intercessions')).toBeNull();
    const nothingDue = officePage(monday, PRAYERS, 'en', {
      intercessions: [LIST[2], LIST[4], LIST[5]],
    });
    expect(
      parseXhtml(nothingDue.xhtml).querySelector('.my-intercessions')
    ).toBeNull();
  });
});

describe('the Occasional Prayers in the e-book', () => {
  const FAMILY_MIDDAY = {
    calendar_day: { primary_feast: 'Thomas the Apostle' },
    modules: [
      {
        name: 'Intercessions',
        lines: [
          { line_type: 'heading', content: 'Intercessions' },
          {
            line_type: 'rubric',
            content: 'Prayers may be offered for ourselves and others.',
          },
        ],
      },
      {
        name: 'Conclusion',
        lines: [{ line_type: 'leader', content: 'Let us bless the Lord.' }],
      },
    ],
  };
  const monday = { ...MP, date: new Date(2026, 11, 21) };
  const sections = occasionalPrayers(GROUPED_COLLECTS);

  it('are linked from the words of the rubric, above my intercessions', () => {
    const page = officePage(monday, FAMILY_MIDDAY, 'en', {
      occasionalPrayers: true,
      intercessions: [{ id: 'a', name: 'Anna', days: [], offices: [] }],
    });
    const link = parseXhtml(page.xhtml).querySelector('.rubric a');
    expect(link.getAttribute('href')).toBe('occasional-prayers.xhtml');
    expect(link.textContent).toBe('Prayers');
    const rubric = link.parentElement;
    expect(rubric.textContent).toBe(
      'Prayers may be offered for ourselves and others.'
    );
    expect(rubric.nextElementSibling.getAttribute('class')).toBe(
      'my-intercessions'
    );
  });

  it('are linked with no intercessions, and not when the book lacks them', () => {
    const links = (options) =>
      parseXhtml(
        officePage(monday, FAMILY_MIDDAY, 'en', options).xhtml
      ).querySelectorAll('.rubric a, .my-intercessions');
    expect(links({ occasionalPrayers: true })).toHaveLength(1);
    expect(links({})).toHaveLength(0);
  });

  it('are linked from a rubric of its own before the Supplication’s ending', () => {
    const ending = 'The Supplication may end here, or may conclude with';
    const litany = {
      ...FAMILY_MIDDAY,
      modules: [
        {
          name: 'Great Litany',
          lines: [
            { line_type: 'heading', content: 'The Great Litany' },
            { line_type: 'leader', content: 'Last collect' },
            { line_type: 'rubric', content: ending },
          ],
        },
      ],
    };
    const rubrics = (options) =>
      [
        ...parseXhtml(
          officePage(monday, litany, 'en', options).xhtml
        ).querySelectorAll('.rubric'),
      ].map((node) => node.textContent);
    expect(rubrics({ occasionalPrayers: true })).toEqual([
      'The Officiant may add other prayers.',
      ending,
    ]);
  });

  it('are set by section, with their numbers and authors', () => {
    const page = occasionalPrayersPage(sections);
    const doc = parseXhtml(page.xhtml);
    const headings = (name) =>
      [...doc.querySelectorAll(name)].map((node) => node.textContent);
    expect(headings('h2')).toEqual(['The Church', 'Thanksgivings']);
    expect(headings('h3')).toEqual([
      '1. For the Universal Church',
      '2. For the Universal Church',
      '116. A Litany of Thanksgiving',
    ]);
    expect(headings('.attribution')).toEqual(['William Laud']);
    for (const link of doc.querySelectorAll('.prayer-sections a')) {
      const id = link.getAttribute('href').slice(1);
      expect(doc.getElementById(id).querySelector('h2').textContent).toBe(
        link.textContent
      );
    }
  });

  it('are in subcategories where a section has them', () => {
    const page = occasionalPrayersPage(withAdditionalPrayers(sections));
    const doc = parseXhtml(page.xhtml);
    const church = doc.getElementById('section-1');
    const groups = [...church.querySelectorAll('h3')];
    expect(groups[0].textContent).toBe('The Whole Church and Its Unity');
    expect(groups[0].nextElementSibling.localName).toBe('h4');
    expect(groups[0].nextElementSibling.textContent).toBe(
      '1. For the Universal Church'
    );
    const links = [
      ...doc.querySelectorAll('.prayer-sections a[href^="#section-1-"]'),
    ];
    expect(links.map((link) => link.textContent)).toEqual(
      groups.map((group) => group.textContent)
    );
    for (const link of links) {
      const id = link.getAttribute('href').slice(1);
      expect(doc.getElementById(id).textContent).toBe(link.textContent);
    }
  });

  it('follow the language of the offices, where there is a version in it', () => {
    const text = (traditional) =>
      parseXhtml(occasionalPrayersPage(sections, 'en', { traditional }).xhtml)
        .documentElement.textContent;
    expect(text(false)).toContain('Look favorably on your whole Church');
    expect(text(true)).toContain('Look favorably upon thy whole Church');
    expect(text(true)).toContain('We thank you, Lord.');
  });

  it('come last in the book and its contents', () => {
    const files = unzipSync(
      buildEpub({
        title: 'The Daily Office',
        subtitle: '',
        offices: ['Morning Prayer'],
        note: '',
        pages: [
          officePage(monday, FAMILY_MIDDAY, 'en', { occasionalPrayers: true }),
        ],
        backMatter: [occasionalPrayersPage(sections)],
      })
    );
    expect(files['OEBPS/text/occasional-prayers.xhtml']).toBeDefined();
    const xml = (name) =>
      new window.DOMParser().parseFromString(
        strFromU8(files[`OEBPS/${name}`]),
        'application/xml'
      );
    const spine = [...xml('content.opf').getElementsByTagName('itemref')];
    expect(spine.at(-1).getAttribute('idref')).toBe('p-occasional-prayers');

    const nav = parseXhtml(strFromU8(files['OEBPS/nav.xhtml']));
    const last = [...nav.querySelectorAll('nav > ol > li')].at(-1);
    expect(
      [...last.querySelectorAll('a')].map((a) => a.getAttribute('href'))
    ).toEqual([
      'text/occasional-prayers.xhtml',
      'text/occasional-prayers.xhtml#section-1',
      'text/occasional-prayers.xhtml#section-2',
    ]);

    const points = [...xml('toc.ncx').getElementsByTagName('navPoint')];
    expect(points.map((point) => point.getAttribute('playOrder'))).toEqual([
      ...['1', '1', '1'], // the month, day and office
      ...['2', '3', '4'], // the Occasional Prayers and their sections
    ]);
  });
});
