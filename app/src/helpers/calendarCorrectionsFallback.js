/*
  TEST SITE ONLY. The calendar's corrections to the 2019 Prayer Book (branch
  calendar-book-corrections) are made in the server's code and database, which
  the live server doesn't have yet. This corrects its answers before a page,
  or another imitation, sees them: the calendar, the offices and the readings.
  Whatever the live server already sends right is left alone. Left out: the
  audio, the podcasts and the subscribed calendars, which the server makes.
*/
import axios from 'axios';

const ASKED =
  /\/api\/v1\/(calendar|readings|office\/([a-z_]+))\/(\d{4})-(\d{1,2})(?:-(\d{1,2}))?(?=[/?]|$)/;
const COLLECTS = 'Collect(s) of the Day';
const PENTECOST = 'The Day of Pentecost';
const LISTS = ['commemorations', 'evening_commemorations'];
const ANGLICAN = {
  name: 'COMMEMORATION_ANGLICAN',
  formatted_name: 'Commemoration (Anglican)',
  precedence: 8,
};
const ECUMENICAL = {
  name: 'COMMEMORATION_ECUMENICAL',
  formatted_name: 'Commemoration (Ecumenical)',
  precedence: 8,
};
const CANADA = "All Saints' Sunday (Canada)";

/*
  What the book has and the live calendar lacks (pages 691-712), by month and
  day. The collect and lessons are those of `like`, a saint kept with the same
  common, whom the live calendar has on the day `from`.
*/
const ADDED = {
  '1-29': {
    name: 'Lesslie Newbigin, Bishop and Ecumenist, 1998',
    saint: 'Lesslie Newbigin',
    rank: ANGLICAN,
    article: 'Lesslie_Newbigin',
    like: 'William Reed Huntington',
    from: '7-27',
  },
  '2-21': {
    name: 'William “Billy” Graham, Evangelist, 2018',
    saint: 'Billy Graham',
    rank: ECUMENICAL,
    article: 'Billy_Graham',
    like: 'Philip',
    from: '10-11',
  },
  '7-14': {
    name: 'Bonaventure, Friar, Bishop, and Teacher of the Faith, 1274',
    saint: 'Bonaventure',
    rank: ECUMENICAL,
    article: 'Bonaventure',
    like: 'Thomas Aquinas',
    from: '1-28',
  },
  '8-9': {
    name: 'Mary Sumner, Founder of the Mothers’ Union and Renewer of Society, 1921',
    saint: 'Mary Sumner',
    rank: ANGLICAN,
    article: 'Mary_Sumner',
    like: 'Hannah More',
    from: '9-7',
  },
  '10-3': {
    name: 'George Bell, Advocate for the Confessing Church, Bishop and Ecumenist, 1958',
    saint: 'George Bell',
    rank: ANGLICAN,
    article: 'George_Bell_(bishop)',
    like: 'William Reed Huntington',
    from: '7-27',
  },
  '10-12': {
    name: 'Cecil Frances Alexander, Hymn-writer and Teacher of the Faith, 1895',
    saint: 'Cecil Frances Alexander',
    rank: ANGLICAN,
    article: 'Cecil_Frances_Alexander',
    like: 'Evelyn Underhill',
    from: '6-15',
  },
  // Moved from August 9, with his own collect and life.
  '11-15': { like: 'Herman', from: '8-9' },
};
const REMOVED = {
  '4-12': 'Adoniram Judson',
  '8-9': 'Herman',
  '10-12': 'Elizabeth Fry',
};

const key = (date) => `${date.getMonth() + 1}-${date.getDate()}`;
const names = (list) => (list || []).map((c) => c.name);
const starts = (name) => (item) => item.name.startsWith(name);

/*
  In Canada, All Saints' may be observed on the Sunday before it, when
  Remembrance Day observances fall on the first Sunday of November (page 688):
  the Sunday before November 11, if that is November 5 to 7.
*/
function canadaFrom(date) {
  if (date.getDay() !== 0 || date.getMonth() !== 9 || date.getDate() < 29)
    return null;
  return `11-${date.getDate() + 7 - 31}`;
}

function additionOn(date) {
  const from = canadaFrom(date);
  if (from) return { name: CANADA, like: "All Saints' Sunday", from };
  return ADDED[key(date)] || null;
}

// The feast like it, made into the one added.
function asAdded(feast, added, date) {
  if (!added.saint)
    return {
      ...feast,
      name: added.name || feast.name,
      ...(!added.name && {
        date_string: date.toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
        }),
      }),
    };
  const own = Object.fromEntries(
    Object.entries(feast).map(([field, value]) => [
      field,
      field.startsWith('ai_') ? null : value,
    ])
  );
  return {
    ...own,
    uuid: `added-${added.article}`,
    name: added.name,
    saint_name: added.saint,
    rank: added.rank,
    colors: ['white'],
    links: [`https://en.wikipedia.org/wiki/${added.article}`],
    collect: named(feast.collect, added),
    biography: null,
    image_link: null,
    images: undefined,
    date_string: date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
    }),
    previous_commemoration: null,
    next_commemoration: null,
  };
}

const named = (text, { like, saint }) =>
  saint ? String(text || '').replaceAll(like, saint) : text;

// A copy of the list with one more feast, after those of its own rank.
function withFeast(list, feast) {
  const after = list.findIndex(
    (c) => c.rank.precedence > feast.rank.precedence
  );
  return list.toSpliced(after < 0 ? list.length : after, 0, feast);
}

async function correctDay(day, date, getDay) {
  const removed = REMOVED[key(date)];
  const added = additionOn(date);
  let result = { ...day };
  for (const list of LISTS) {
    if (!day[list]) continue;
    result[list] = day[list]
      .filter((c) => !removed || !c.name.startsWith(removed))
      .map((c) =>
        c.name.startsWith('Boniface,') ? { ...c, rank: ANGLICAN } : c
      );
  }
  const lacks =
    added && !result.commemorations.some(starts(added.name || added.like));
  if (lacks) {
    const like = (await getDay(added.from))?.commemorations?.find(
      starts(added.like)
    );
    if (like) {
      const feast = asAdded(like, added, date);
      for (const list of LISTS)
        if (result[list]) result[list] = withFeast(result[list], feast);
    }
  }
  if ('major_or_minor_feast' in day)
    result.major_or_minor_feast =
      result.commemorations.find((c) => !c.rank.name.includes('FERIA'))?.name ||
      null;
  // The Easter season includes the Day of Pentecost (page 614).
  if (day.commemorations[0]?.name.startsWith(PENTECOST))
    result = { ...result, season: { name: 'Eastertide', colors: ['white'] } };
  return result;
}

const SENTENCES = {
  morning_prayer: () => [
    'You will receive power when the Holy Spirit has come upon you, and you will be my witnesses in Jerusalem and in all Judea and Samaria, and to the end of the earth.',
    'Ye shall receive power, after that the Holy Ghost is come upon you: and ye shall be witnesses unto me both in Jerusalem, and in all Judaea, and in Samaria, and unto the uttermost part of the earth.',
    'ACTS 1:8',
  ],
  evening_prayer: (year) =>
    year % 2 === 0
      ? [
          'The Spirit and the Bride say, “Come.” And let the one who hears say, “Come.” And let the one who is thirsty come; let the one who desires take the water of life without price.',
          'The Spirit and the bride say, Come. And let him that heareth say, Come. And let him that is athirst come. And whosoever will, let him take the water of life freely.',
          'REVELATION 22:17',
        ]
      : [
          'There is a river whose streams make glad the city of God, the holy dwelling place of the Most High.',
          'There is a river, the streams whereof shall make glad the city of God, the holy place of the tabernacle of the Most High.',
          'PSALM 46:4',
        ],
};
const EARTH = 'The earth is the Lord’s for he made it:';
const ADORE = 'O come, let us adore him.';
const BLESS = 'Let us bless the Lord.';
const THANKS = 'Thanks be to God.';

// The lines of these modules, changed by their content.
function change(modules, name, contents) {
  return modules.map((module) =>
    module.name === name
      ? {
          ...module,
          lines: module.lines.map((line) =>
            line.content in contents
              ? { ...line, content: contents[line.content] }
              : line
          ),
        }
      : module
  );
}

const antiphon = (modules, first, traditional, second = ADORE) =>
  // Only where the live server has the ordinary one.
  modules.some(
    (m) =>
      m.name === 'Invitatory' &&
      m.lines.some((l) => String(l.content).startsWith(EARTH))
  )
    ? change(modules, 'Invitatory', {
        [EARTH]: first,
        [`${EARTH} *`]: `${traditional} *`,
        [ADORE]: second,
      })
    : modules;

function pentecostTexts(modules, { office, date, traditional, kept, season }) {
  if (kept && SENTENCES[office]) {
    const [modern, old, citation] = SENTENCES[office](date.getFullYear());
    modules = modules.map((module) =>
      module.name === 'Opening Sentence'
        ? {
            ...module,
            lines: module.lines.map((line) => {
              if (line.line_type === 'leader')
                return { ...line, content: traditional ? old : modern };
              return line.line_type === 'citation'
                ? { ...line, content: citation }
                : line;
            }),
          }
        : module
    );
  }
  if (kept && office === 'morning_prayer')
    modules = antiphon(
      modules,
      'Alleluia. The Spirit of the Lord renews the face of the earth:',
      'Alleluia. The Spirit of the Lord filleth the world:',
      `${ADORE} Alleluia.`
    );
  // The Easter season's Alleluias.
  if (!season) return modules;
  if (office === 'midday_prayer')
    return change(modules, 'Conclusion', {
      [BLESS]: `${BLESS} Alleluia. Alleluia.`,
      [THANKS]: `${THANKS} Alleluia. Alleluia.`,
    });
  if (office === 'compline') {
    const guide =
      'Guide us waking, O Lord, and guard us sleeping; that awake we may watch with Christ, and asleep we may rest in peace.';
    return change(modules, 'Nunc Dimittis', {
      [guide]: `${guide} Alleluia, alleluia, alleluia.`,
    });
  }
  return change(modules, 'Dismissal', {
    [BLESS]: `Alleluia, alleluia. ${BLESS}`,
    [THANKS]: `Alleluia, alleluia. ${THANKS}`,
  });
}

// Each collect is a heading, its feast's name, the prayer and the Amen.
function splitCollects(lines) {
  const collects = [];
  for (const line of lines) {
    if (line.line_type === 'heading' || !collects.length) collects.push([]);
    collects[collects.length - 1].push(line);
  }
  return collects;
}

async function correctCollects(lines, before, after, added, getOffice) {
  let collects = splitCollects(lines).filter(
    ([, title]) =>
      !names(before).includes(title?.content) ||
      names(after).includes(title.content)
  );
  const index = after.findIndex((c) => !names(before).includes(c.name));
  if (index >= 0 && added) {
    const own = (await getOffice(added.from))?.modules.find(
      (m) => m.name === COLLECTS
    );
    const like = splitCollects(own?.lines || []).find(([, title]) =>
      title?.content?.startsWith(added.like)
    );
    // Some offices have no collects of commemorations.
    if (like) {
      const following = names(after.slice(index + 1));
      const place = collects.findIndex(([, title]) =>
        following.includes(title?.content)
      );
      collects = collects.toSpliced(
        place < 0 ? collects.length : place,
        0,
        like.map((line, i) => ({
          ...line,
          content: i === 1 ? after[index].name : named(line.content, added),
          id: line.id && `${line.id}-added`,
        }))
      );
    }
  }
  return collects.flat();
}

async function correctOffice(data, { office, date, traditional, getDay, get }) {
  const live = data.calendar_day;
  if (!live?.commemorations?.length) return data;
  const day = await correctDay(live, date, getDay);
  const evening = ['evening_prayer', 'compline'].includes(office);
  const list = LISTS[evening ? 1 : 0];
  const listed = live[list] || live.commemorations;

  let modules = await Promise.all(
    data.modules.map(async (module) =>
      module.name === COLLECTS &&
      names(listed).join() !== names(day[list]).join()
        ? {
            ...module,
            lines: await correctCollects(
              module.lines,
              listed,
              day[list],
              additionOn(date),
              get
            ),
          }
        : module
    )
  );
  const isPentecost = (c) => c.name.includes(PENTECOST);
  if (listed.some(isPentecost))
    modules = pentecostTexts(modules, {
      office,
      date,
      traditional,
      kept: isPentecost(listed[0]),
      // On the eve it is the live server's, but at Compline.
      season: isPentecost(live.commemorations[0]) || office === 'compline',
    });
  if (
    office === 'morning_prayer' &&
    live.commemorations[0].name === "All Saints' Day"
  ) {
    const text = 'The Lord is glorious in his saints:';
    modules = antiphon(modules, text, text);
  }
  return { ...data, modules, calendar_day: day };
}

async function correctReadings(data, { date, getDay, get }) {
  const live = data.calendarDate;
  if (!live?.commemorations?.length) return data;
  const day = await correctDay(live, date, getDay);
  const calendarDate = day;
  const present = names(day.commemorations);
  const gone = names(live.commemorations).filter((n) => !present.includes(n));
  const services = Object.values(data.services)
    .filter((service) => !gone.includes(service.name))
    .map((service) =>
      service.name.startsWith('Boniface,')
        ? { ...service, rank: ANGLICAN.name }
        : service
    );
  const added = additionOn(date);
  const feast = day.commemorations.find(
    (c) => !names(live.commemorations).includes(c.name)
  );
  if (added && feast) {
    const like = Object.values((await get(added.from))?.services || {}).find(
      (service) =>
        service.type === 'mass' && service.name.startsWith(added.like)
    );
    if (like) {
      const service = {
        ...like,
        name: feast.name,
        rank: feast.rank.name,
        collects: like.collects.map((text) => named(text, added)),
        traditional_collects: like.traditional_collects.map((text) =>
          named(text, added)
        ),
      };
      // Before the weekday's, as the server has them.
      const feria = services.findIndex((s) => s.rank?.includes('FERIA'));
      services.splice(feria < 0 ? services.length : feria, 0, service);
    }
  }
  return {
    ...data,
    calendarDate,
    services: Object.fromEntries(services.map((s) => [s.name, s])),
  };
}

const spelled = (data) => {
  const text = JSON.stringify(data);
  return text.includes('Daypsring')
    ? JSON.parse(text.replaceAll('Daypsring', 'Dayspring'))
    : data;
};

/*
  The live server's answer to this address, corrected. `get` asks it for
  another day, whose own answer is not corrected.
*/
export async function correctAnswer(url, data, get) {
  const asked = String(url || '').match(ASKED);
  if (!asked || !data) return data;
  const [address, kind, office, year, month, day] = asked;
  const { index } = asked;
  const other = (path, query = '') =>
    get(`${url.slice(0, index)}/api/v1/${path}${query}`).catch(() => null);
  const getDay = (from) => other(`calendar/${year}-${from}`);
  // The same page of another day, without the choices of feast.
  const query = url
    .slice(index + address.length)
    .replace(/([?&])alternates=[^&]*&?/, '$1')
    .replace(/[?&]$/, '');
  const context = {
    office,
    getDay,
    date: day && new Date(Number(year), Number(month) - 1, Number(day)),
    traditional: /[?&]language_style=traditional/.test(url),
    get: (from) => other(`${kind}/${year}-${from}`, query),
  };
  const right = spelled(data);
  if (kind === 'calendar') {
    if (!Array.isArray(right))
      return day && right.commemorations?.length
        ? correctDay(right, context.date, getDay)
        : right;
    return Promise.all(
      right.map((each) => {
        const [y, m, d] = String(each.date).split('-').map(Number);
        return each.commemorations?.length
          ? correctDay(each, new Date(y, m - 1, d), getDay)
          : each;
      })
    );
  }
  if (!day) return right;
  return kind === 'readings'
    ? correctReadings(right, context)
    : correctOffice(right, context);
}

export function installCalendarCorrections(instance = axios) {
  instance.interceptors.response.use(async (response) => {
    const { url, uncorrected } = response.config || {};
    if (uncorrected) return response;
    try {
      const data = await correctAnswer(url, response.data, async (address) => {
        const own = await instance.get(address, { uncorrected: true });
        return own.data;
      });
      return data === response.data ? response : { ...response, data };
    } catch {
      return response;
    }
  });
}
