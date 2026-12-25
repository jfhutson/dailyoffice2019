import { strFromU8, unzipSync } from 'fflate';
import { describe, expect, it, vi } from 'vitest';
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
import { displayState } from '@/helpers/displayPreferences';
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
        modules: [{ name: 'Reading from the Fathers', lines }],
      }
    );
    const [linked, plain] = parseXhtml(page.xhtml).querySelectorAll(
      'p.citation'
    );
    expect(linked.querySelector('a').getAttribute('href')).toBe(source_url);
    expect(linked.textContent).toBe('On Luke 6:12-16');
    expect(plain.innerHTML).toBe('MATTHEW 3:2');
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

  it('keeps hanging indents on versicles with drop caps', () => {
    const { bytes } = book();
    const css = strFromU8(unzipSync(bytes)['OEBPS/style.css']);
    expect(css).toContain(
      'p.versicle.drop-cap { margin-left: 5em; text-indent: -5em; }'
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
    expect(verse.textContent).toContain('he Lord is my shepherd');
    expect(verse.querySelector('sup')).toBeNull();
    // The psalm's short first line stays on its page with the next one, so
    // an e-reader cannot push the woodcut below them; the reading has no
    // next paragraph to keep.
    const keeps = [...doc.querySelectorAll('div.woodcut-keep')];
    expect(keeps).toHaveLength(1);
    expect(keeps[0].firstElementChild).toBe(verse);
    expect(keeps[0].textContent).toContain('therefore can I lack nothing');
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
    // Before a Lombardic initial, each floats on its own.
    expect(canticle.querySelector('span.initial-set')).toBeNull();
    // Within a versicle, the cross is not the line's first mark.
    const versicle = doc.querySelector('p.versicle');
    expect(versicle.querySelector('span.initial').textContent).toBe('O');
    expect(versicle.querySelector('span.cross').getAttribute('class')).toBe(
      'cross'
    );
  });

  it('floats a leading cross and a woodcut initial as one', () => {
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
    const set = canticle.querySelector('span.initial-set');
    expect([...set.children].map((span) => span.getAttribute('class'))).toEqual(
      ['cross leading', 'initial woodcut']
    );
    expect(canticle.textContent).toMatch(/^✠My soul magnifies the Lord,\s\*$/);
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

describe('painted initials in the e-book', () => {
  const date = new Date(2026, 11, 21);
  const verse = (content, preface, indented) => ({
    content,
    preface,
    indented,
    line_type: 'leader',
  });
  const GLORIA = {
    content: 'Glory be to the Father, and to the Son, *',
    line_type: 'congregation',
    indented: 'hangingIndent',
  };
  const DAY = {
    modules: [
      {
        name: 'Psalms',
        lines: [
          { content: 'Psalm 121', line_type: 'heading' },
          { content: 'Levavi oculos', line_type: 'subheading' },
          verse('I will lift up my eyes unto the hills; *', 1, 'hangingIndent'),
          verse('from whence comes my help?', null, 'indent'),
          GLORIA,
          { content: 'Psalm 119:89-104', line_type: 'heading' },
          { content: 'Lucerna', line_type: 'subheading' },
          { content: 'Lamedh', line_type: 'subheading', psalm_section: true },
          verse('O Lord, your word *', 89, 'hangingIndent'),
          { content: 'Mem', line_type: 'subheading', psalm_section: true },
          verse('Lord, what love have I *', 97, 'hangingIndent'),
        ],
      },
      {
        name: 'Canticle 1',
        lines: [
          { content: 'Magnificat', line_type: 'heading' },
          { content: 'The Song of Mary', line_type: 'subheading' },
          {
            ...verse('My soul magnifies the Lord, *', null, 'hangingIndent'),
            drop_cap: true,
          },
        ],
      },
    ],
  };
  const picture = (name) => ({
    href: `images/${name}.jpg`,
    bytes: new Uint8Array([0xff, 0xd8, 0xff, 0xd9]),
    mediaType: 'image/jpeg',
  });
  const download = async (load) => {
    const [data] = await downloadOffices({
      plan: planBook([date], ['office/morning_prayer']),
      http: { get: vi.fn().mockResolvedValue({ data: DAY }) },
      settings: {},
      initials: load,
      render: (item, answer) => answer,
    });
    return data;
  };
  const draw = (data, options = { dropCaps: true }) => {
    const page = officePage({ ...MP, date }, data, 'en', options);
    return { page, doc: parseXhtml(page.xhtml) };
  };

  it('opens each psalm, section and canticle with its picture', async () => {
    const load = vi.fn(async (name) => picture(name));
    const { page, doc } = draw(await download(load));
    expect(load.mock.calls.flat()).toEqual([
      '121',
      'lamedh',
      'mem',
      'magnificat',
    ]);
    const blocks = [...doc.querySelectorAll('div.painted')];
    expect(
      blocks.map((block) => [
        block.querySelector('img').getAttribute('src'),
        block.querySelector('img').getAttribute('alt'),
        block.querySelector('h2, h3').textContent,
      ])
    ).toEqual([
      ['../images/121.jpg', 'L', 'evavi oculos'],
      ['../images/lamedh.jpg', 'I', 'n æternum, Domine'],
      ['../images/mem.jpg', 'Q', 'uomodo dilexi!'],
      ['../images/magnificat.jpg', 'M', 'agnificat'],
    ]);
    expect(page.images.map((image) => image.href)).toEqual([
      'images/121.jpg',
      'images/lamedh.jpg',
      'images/mem.jpg',
      'images/magnificat.jpg',
    ]);
    // Each title once, and the section's letter after its title.
    expect(page.xhtml).not.toContain('Lucerna');
    expect(blocks[1].textContent).toMatch(/Domine\s*Lamedh\s*89/);
  });

  it('sets the text beside the picture, without an initial of its own', async () => {
    const { doc } = draw(await download(async (name) => picture(name)));
    const [psalm] = doc.querySelectorAll('div.painted');
    expect(psalm.querySelector('p').textContent).toMatch(/^1\s+I will lift/);
    expect(psalm.querySelector('.initial')).toBeNull();
    // The Gloria Patri goes below, with its own initial.
    const gloria = psalm.nextElementSibling;
    expect(gloria.classList).toContain('after-painted');
    expect(gloria.querySelector('.initial').textContent).toBe('G');
    // As tall as its size, by its own proportions; and kept with its text.
    expect(
      psalm.querySelector('.painted-initial').getAttribute('style')
    ).toMatch(/^width: 7\.0\dem$/);
    expect(psalm.querySelector('.painted-keep').textContent).toContain(
      'from whence'
    );
    expect(doc.querySelector('[data-lines]')).toBeNull();
  });

  it('keeps the woodcut where a picture could not be fetched', async () => {
    const { page, doc } = draw(
      await download(async (name) =>
        name === 'magnificat' ? picture(name) : null
      )
    );
    expect(page.images).toHaveLength(1);
    expect(doc.querySelectorAll('div.painted')).toHaveLength(1);
    const psalm = doc.querySelector('p.drop-cap--woodcut');
    expect(psalm.textContent).toContain('I will lift up my eyes');
    expect(page.xhtml).toContain('Levavi oculos');
    expect(page.xhtml).toContain('Lucerna');
  });

  it('has none with drop caps off', async () => {
    const data = await download(async (name) => picture(name));
    const { page, doc } = draw(data, {});
    expect(page.images).toEqual([]);
    expect(doc.querySelector('img')).toBeNull();
    expect(page.xhtml).toContain('Levavi oculos');
  });

  it('has initials from the fonts instead in black and white', async () => {
    displayState.initialStyle = 'black';
    try {
      const load = vi.fn(async (name) => picture(name));
      const { page, doc } = draw(await download(load));
      expect(load).not.toHaveBeenCalled();
      expect(page.images).toEqual([]);
      // Psalm 121, its Gloria Patri, Lamedh, Mem and the Magnificat
      const initials = [...doc.querySelectorAll('span.initial')];
      expect(initials.map((initial) => initial.textContent).join('')).toBe(
        'IGOLM'
      );
      expect(page.xhtml).toContain('Levavi oculos');
    } finally {
      displayState.initialStyle = 'color';
    }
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
    { id: 'a', name: 'Anna', note: 'Healing', days: [], offices: [] },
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
    expect(section.querySelector('h3').textContent).toBe('My intercessions');
    const names = [...section.querySelectorAll('.name')].map(
      (n) => n.textContent
    );
    expect(names).toEqual(['Anna', 'Benedict']);
    expect(section.querySelector('.note').textContent).toBe('Healing');
    // Right after the rubric, before the office's own prayers go on.
    expect(section.previousElementSibling.textContent).toMatch(
      /^The Officiant may invite/
    );
    expect(section.nextElementSibling.textContent).toBe('A Prayer for Mission');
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
      ...parseXhtml(page.xhtml).querySelectorAll('.my-intercessions .name'),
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

  it('are linked where prayers are offered, above my intercessions', () => {
    const page = officePage(monday, FAMILY_MIDDAY, 'en', {
      occasionalPrayers: true,
      intercessions: [{ id: 'a', name: 'Anna', days: [], offices: [] }],
    });
    const link = parseXhtml(page.xhtml).querySelector(
      '.occasional-prayers-link'
    );
    expect(link.querySelector('a').getAttribute('href')).toBe(
      'occasional-prayers.xhtml'
    );
    expect(link.previousElementSibling.textContent).toBe(
      'Prayers may be offered for ourselves and others.'
    );
    expect(link.nextElementSibling.getAttribute('class')).toBe(
      'my-intercessions'
    );
  });

  it('are linked with no intercessions, and not when the book lacks them', () => {
    const links = (options) =>
      parseXhtml(
        officePage(monday, FAMILY_MIDDAY, 'en', options).xhtml
      ).querySelectorAll('.occasional-prayers-link, .my-intercessions');
    expect(links({ occasionalPrayers: true })).toHaveLength(1);
    expect(links({})).toHaveLength(0);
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
