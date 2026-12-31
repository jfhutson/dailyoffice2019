import pages from '@/data/bookPages.json';

/*
  Pages of the printed book
  =========================
  Where each part of an office stands in the Book of Common Prayer (2019),
  shown beside its heading as a link to that page of the official PDF.

  Page numbers are the printed ones, the same in the printings of 2019 and 2022.
  The PDF counts more pages at its front, hence PDF_OFFSET, which belongs to
  the file at BOOK_PDF_URL (the fifth printing) and must be changed with it.

  data/bookPages.json holds the long lists, all taken from that PDF:
    psalmPages         the first verse that begins on each page of the Psalter
    collects           words found in one collect only, in its contemporary
                       and traditional forms, to the page of that collect
    occasionalPrayers  titles of the occasional prayers, each with its opening
                       words, contemporary and traditional: a prayer from
                       another book may have the same title, and a collect of
                       the day the same words
    openingSentences   citations of the sentences that open the offices
  Texts that aren't in the book have no page, and so no link.
*/
export const BOOK_PDF_URL =
  'https://bcp2019.anglicanchurch.net/wp-content/uploads/2022/10/BCP-2019-MASTER-5th-PRINTING-05022022-3.pdf';
const PDF_OFFSET = 10;

export function bookPageUrl(page) {
  return `${BOOK_PDF_URL}#page=${page + PDF_OFFSET}`;
}

// The headings of each office. "Psalm 134" and the like are listed where the
// office prints the psalm itself.
const OFFICES = {
  morning_prayer: {
    'Opening Sentence': 11,
    'Confession of Sin': 11,
    'The Preces': 13,
    'The Psalm Appointed': 16,
    'The Psalms Appointed': 16,
    'The Psalms or Canticle Appointed': 16,
    'The First Lesson': 17,
    'The Second Lesson': 17,
    'The Third Lesson': 17,
    "The Apostles' Creed": 20,
    'The Prayers': 21,
    'The Suffrages': 21,
    "A Collect for Strength to Await Christ's Return": 22,
    'A Collect for the Renewal of Life': 22,
    'A Collect for Peace': 23,
    'A Collect for Grace': 23,
    'A Collect for Guidance': 23,
    'A Collect for Endurance': 23,
    'A Collect for Sabbath Rest': 24,
    'A Prayer for Mission': 24,
    'Intercessions, Thanksgivings, and Praise': 25,
    'The General Thanksgiving': 25,
    'A Prayer of St. John Chrysostom': 26,
    'Dismissal and Grace': 26,
  },
  midday_prayer: {
    Invitatory: 33,
    'The Psalms': 33,
    'Psalm 119:105-112': 33,
    'Psalm 121': 34,
    'Psalm 124': 35,
    'Psalm 126': 35,
    'The Reading': 36,
    'The Prayers': 37,
    'The Dismissal': 38,
  },
  evening_prayer: {
    'Opening Sentence': 41,
    'Confession of Sin': 41,
    'The Preces': 43,
    'The Psalm Appointed': 44,
    'The Psalms Appointed': 44,
    'The Psalms or Canticle Appointed': 44,
    'The First Lesson': 44,
    'The Second Lesson': 44,
    'The Third Lesson': 44,
    "The Apostles' Creed": 46,
    'The Prayers': 47,
    'The Suffrages': 47,
    'A Collect for Resurrection Hope': 49,
    'A Collect for Peace': 49,
    'A Collect for Aid against Perils': 49,
    'A Collect for Protection': 50,
    'A Collect for the Presence of Christ': 50,
    'A Collect for Faith': 50,
    'A Collect for the Eve of Worship': 50,
    'A Prayer for Mission': 51,
    'Intercessions, Thanksgivings, and Praise': 51,
    'The General Thanksgiving': 51,
    'A Prayer of St. John Chrysostom': 52,
    'Dismissal and Grace': 52,
  },
  compline: {
    'Opening Sentence': 57,
    'Confession of Sin': 57,
    Invitatory: 58,
    'The Psalms': 58,
    'Psalm 4': 58,
    'Psalm 31:1-6': 59,
    'Psalm 91': 59,
    'Psalm 134': 60,
    'The Reading': 61,
    'The Prayers': 62,
    'Nunc Dimittis': 64,
    'The Dismissal': 65,
  },
  family_morning_prayer: {
    'Opening Sentence': 67,
    'Psalm 51:10-12': 67,
    'A Reading from Holy Scripture': 67,
    Praise: 68,
    Intercessions: 68,
    "The Lord's Prayer": 68,
    'The Collect': 68,
    "The Apostles' Creed": 75,
  },
  family_midday_prayer: {
    'Opening Sentence': 69,
    'Psalm 113:1-4': 69,
    'A Reading from Holy Scripture': 69,
    Intercessions: 70,
    "The Lord's Prayer": 70,
    'The Collect': 70,
    'The Collects': 70,
    "The Apostles' Creed": 75,
  },
  family_early_evening_prayer: {
    'Opening Sentence': 71,
    'Phos Hilaron': 71,
    'A Reading from Holy Scripture': 71,
    Praise: 72,
    Intercessions: 72,
    "The Lord's Prayer": 72,
    'The Collect': 72,
    "The Apostles' Creed": 75,
  },
  family_close_of_day_prayer: {
    'Opening Sentence': 73,
    'Psalm 134': 73,
    'A Reading from Holy Scripture': 73,
    Praise: 73,
    Intercessions: 73,
    "The Lord's Prayer": 74,
    'The Collect': 74,
    'Nunc Dimittis': 74,
    'Closing Sentence': 74,
    "The Apostles' Creed": 75,
  },
};

// Family Prayer may take its collects from the daily offices.
const COLLECTS_FROM = {
  family_morning_prayer: 'morning_prayer',
  family_early_evening_prayer: 'evening_prayer',
  family_close_of_day_prayer: 'evening_prayer',
};

// Texts that any office may have.
const ANY_OFFICE = {
  Venite: 14,
  Jubilate: 15,
  'Pascha Nostrum': 16,
  'Te Deum Laudamus': 17,
  'Benedictus es, Domine': 18,
  Benedictus: 19,
  'Phos Hilaron': 44,
  Magnificat: 45,
  'Nunc Dimittis': 46,
  'Magna et Mirabilia': 79,
  'Surge, Illuminare': 80,
  'Kyrie Pantokrator': 81,
  'Quaerite Dominum': 82,
  'Cantemus Domino': 83,
  'Dignus Es': 84,
  'Cantate Domino': 84,
  'Ecce, Deus': 85,
  'Deus Misereatur': 86,
  'Benedicite, Omnia Opera Domini': 87,
  'The Great Litany': 91,
  'The Supplication': 97,
};

// "BENEDICTUS ES, DOMINE" and "Benedictus es, Domine" are the same heading.
const key = (text) =>
  String(text ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

const keyed = (table) =>
  new Map(Object.entries(table).map(([title, page]) => [key(title), page]));

const offices = Object.fromEntries(
  Object.entries(OFFICES).map(([office, table]) => [office, keyed(table)])
);
const anyOffice = keyed(ANY_OFFICE);
const openingSentences = new Map(Object.entries(pages.openingSentences));

// Its words alone, without any HTML
const words = (text) =>
  ` ${String(text ?? '')
    .replace(/<[^>]*>/g, ' ')
    .normalize('NFKD')
    .toLowerCase()
    .replace(/['’]|\p{M}/gu, '')
    .replace(/[^a-z]+/g, ' ')
    .trim()} `;

const collects = Object.entries(pages.collects).map(([phrase, page]) => [
  words(phrase),
  page,
]);

const occasionalPrayers = new Map(
  Object.entries(pages.occasionalPrayers).map(([title, openings]) => [
    title,
    Object.entries(openings).map(([opening, page]) => [words(opening), page]),
  ])
);

// The page of an occasional prayer, from its title and its text
function occasionalPrayerPage(title, text) {
  const said = words(text);
  return occasionalPrayers
    .get(key(title))
    ?.find(([opening]) => said.startsWith(opening))?.[1];
}

function collectPage(text) {
  const said = words(text);
  return collects.find(([phrase]) => said.includes(phrase))?.[1];
}

// The page of a prayer on the Collects page: an occasional prayer or a collect
// of the Christian year. The rest, from other services, have none here.
export function libraryPage({ title, text, tags }) {
  return (
    occasionalPrayerPage(title, text) ??
    (tags?.some((tag) => tag.key === 'year') ? collectPage(text) : undefined)
  );
}

// Last page first
const psalter = Object.entries(pages.psalmPages)
  .map(([page, first]) => [Number(page), ...first.split(':').map(Number)])
  .sort((a, b) => b[0] - a[0]);

// The page where a psalm, or the first verse asked for ("119:73-88"), begins.
function psalmPage(heading) {
  const [, psalm, verse = 1] =
    /^psalm (\d+)(?::(\d+))?/i.exec(String(heading ?? '').trim()) || [];
  if (!psalm || psalm < 1 || psalm > 150) return undefined;
  return psalter.find(
    ([, firstPsalm, firstVerse]) =>
      firstPsalm < psalm || (firstPsalm == psalm && firstVerse <= verse)
  )?.[0];
}

const SPOKEN = [
  'leader',
  'congregation',
  'leader_dialogue',
  'congregation_dialogue',
];

// `lines` are those under the heading, as far as the next one.
function headingPage(heading, lines, office) {
  const title = key(heading);
  const opening = lines.find((line) => SPOKEN.includes(line.line_type));
  if (title === 'openingsentence') {
    const citation = lines.find((line) => line.line_type === 'citation');
    const page = openingSentences.get(key(citation?.content));
    if (page) return page;
  }
  // The other suffrages of Evening Prayer are on the next page.
  if (
    office === 'evening_prayer' &&
    title === 'thesuffrages' &&
    words(opening?.content).startsWith(' that this evening ')
  ) {
    return 48;
  }
  return (
    offices[office]?.get(title) ??
    psalmPage(heading) ??
    anyOffice.get(title) ??
    offices[COLLECTS_FROM[office]]?.get(title) ??
    occasionalPrayerPage(heading, opening?.content) ??
    collectPage(opening?.content)
  );
}

// What ends the text under each kind of title
const ENDS = {
  heading: ['heading'],
  subheading: ['heading', 'subheading'],
};

// The office's modules, with `book_page` on each heading that has a page, and
// on the subheadings over occasional prayers, unless the one before it already
// gave the same page. `office` is a key of
// OFFICES.
export function withBookPages(modules, office) {
  if (!modules || !offices[office]) return modules;
  let last = null;
  return modules.map((module) => {
    const lines = module.lines || [];
    return {
      ...module,
      lines: lines.map((line, index) => {
        const ends = ENDS[line.line_type];
        if (!ends) return line;
        const rest = lines.slice(index + 1);
        const next = rest.findIndex((l) => ends.includes(l.line_type));
        const under = next < 0 ? rest : rest.slice(0, next);
        const page =
          line.line_type === 'heading'
            ? headingPage(line.content, under, office)
            : occasionalPrayerPage(
                line.content,
                under.find((l) => SPOKEN.includes(l.line_type))?.content
              );
        if (!page || page === last) return line;
        last = page;
        return { ...line, book_page: page };
      }),
    };
  });
}
