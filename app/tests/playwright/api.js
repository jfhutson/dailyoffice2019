import { Buffer } from 'node:buffer';
import { calendarMonth } from '../unit/ebookCalendar';
import { GROUPED_COLLECTS } from '../unit/occasionalPrayers.fixture';

// A one-pixel PNG.
const PICTURE = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64'
);

export const OFFICE = {
  calendar_day: {
    primary_feast: 'A Feria',
    primary_evening_feast: 'A Feria',
    season: { name: 'Advent', colors: ['purple'] },
    commemorations: [
      {
        uuid: 'stephen',
        name: 'Stephen, Deacon and Martyr',
        ai_one_sentence: 'Stephen was the first Christian martyr.',
        observance_note: 'may be transferred from December 25th',
        links: [],
        images: [
          {
            url: '/uploads/saints/stephen.png',
            title: 'Saint Stephen',
            artist: 'A Painter',
            license: 'CC BY-SA 4.0',
            license_url: 'https://creativecommons.org/licenses/by-sa/4.0/',
            source_url: 'https://commons.wikimedia.org/wiki/File:A&B.png',
          },
        ],
      },
    ],
    fast: {},
  },
  modules: [
    {
      name: 'Opening Sentence',
      lines: [
        { content: 'Opening Sentence', line_type: 'heading' },
        { content: 'Grace to you and peace.', line_type: 'leader' },
      ],
    },
    {
      name: 'Psalms',
      lines: [
        { content: 'Psalm 134', line_type: 'heading' },
        { content: 'Ecce nunc', line_type: 'subheading' },
        {
          content: 'Behold now, bless the Lord, all you servants of the Lord *',
          line_type: 'leader',
          indented: 'hangingIndent',
          preface: 1,
        },
        {
          content: 'you that by night stand in the house of the Lord.',
          line_type: 'leader',
          indented: 'indent',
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
            '<span data-line-id="first_reading_1"></span><div class="passage-content"><p class="chapter-1"><span class="text Isa-59-1"><sup class="versenum">1 </sup>Behold, the <span class="small-caps">Lord</span>\'s hand is not shortened&nbsp;&amp; <i>his</i> ear</span></p></div>',
          line_type: 'html',
        },
      ],
    },
    {
      name: 'Homily on the Gospel',
      lines: [
        {
          content: 'On Luke 21:25-33, from the Breviary',
          line_type: 'citation',
          source_url:
            'https://archive.org/details/romanbreviaryref01cathuoft/page/n299',
        },
      ],
    },
    {
      name: 'Intercessions',
      lines: [
        { content: 'Intercessions', line_type: 'heading' },
        {
          content: 'Prayers may be offered for ourselves and others.',
          line_type: 'rubric',
        },
      ],
    },
  ],
};

/** Answers every API request from here, and blocks all other outside ones. */
export async function mockApi(page) {
  await page.route(
    (url) => url.hostname !== '127.0.0.1',
    async (route) => {
      const url = new URL(route.request().url());
      if (url.hostname !== 'api.test') return route.abort();
      const headers = { 'access-control-allow-origin': '*' };
      const month = url.pathname.match(/\/calendar\/(\d+)-(\d+)$/);
      if (month) {
        const json = await calendarMonth(Number(month[1]), Number(month[2]));
        return route.fulfill({ json, headers });
      }
      if (url.pathname.startsWith('/uploads/')) {
        return route.fulfill({
          body: PICTURE,
          contentType: 'image/png',
          headers,
        });
      }
      if (url.pathname.endsWith('/grouped_collects')) {
        return route.fulfill({ json: GROUPED_COLLECTS, headers });
      }
      if (/\/(office|family)\//.test(url.pathname)) {
        return route.fulfill({ json: OFFICE, headers });
      }
      return route.fulfill({ json: [], headers });
    }
  );
}
