/*
  The eight hours
  ===============
  Praying the 2019 Prayer Book's four daily offices as the eight historic
  hours: Matins, Lauds, Prime, Terce, Sext, None, Vespers and Compline.

  Cranmer made Morning Prayer from Matins, Lauds and Prime, and Evening
  Prayer from Vespers and Compline, so this mostly divides what is there. No
  hour needs anything new from the API: each is put together here from an
  office the API already sends, and the Psalter. Both are kept for offline
  use, so the hours work offline too.

    Matins    Morning Prayer through the first canticle
    Lauds     the rest of Morning Prayer, after Psalms 148-150
    Prime     Midday Prayer's order, with psalms, a lesson and a collect
    Terce     of the hour. Sext keeps Midday Prayer's own lesson and
    Sext      collects, which are about noon and the Cross.
    None
    Vespers   Evening Prayer. The Confession and the Nunc Dimittis are left
              to Compline; Deus misereatur, the 1662 book's alternative,
              takes the Nunc Dimittis's place.
    Compline  as printed

  The psalms of Prime, Terce, Sext and None are the Rule of St. Benedict's
  (chapter 18), in this Psalter's numbering. They follow the Psalms
  Translation setting; the rest, canticles included, follows Language Style.

  views/Hours.vue explains all this to readers: change them together.
*/
import { reactive } from 'vue';
import { DynamicStorage } from '@/helpers/storage';

const STORAGE_KEY = 'dailyHours';

export const HOURS = [
  {
    name: 'matins',
    text: 'Matins',
    icon: 'star',
    source: 'morning_prayer',
    family: 'morning_prayer',
  },
  {
    name: 'lauds',
    text: 'Lauds',
    icon: 'sunrise',
    source: 'morning_prayer',
    family: 'morning_prayer',
  },
  {
    name: 'prime',
    text: 'Prime',
    icon: 'sun',
    source: 'midday_prayer',
    family: 'morning_prayer',
  },
  {
    name: 'terce',
    text: 'Terce',
    icon: 'sun',
    source: 'midday_prayer',
    family: 'midday_prayer',
  },
  {
    name: 'sext',
    text: 'Sext',
    icon: 'sun',
    source: 'midday_prayer',
    family: 'midday_prayer',
  },
  {
    name: 'none',
    text: 'None',
    icon: 'sun',
    source: 'midday_prayer',
    family: 'midday_prayer',
  },
  {
    name: 'vespers',
    text: 'Vespers',
    icon: 'sunset',
    source: 'evening_prayer',
    family: 'early_evening_prayer',
  },
  {
    name: 'compline',
    text: 'Compline',
    icon: 'moon',
    source: 'compline',
    family: 'close_of_day_prayer',
  },
];

// The hours that are not also offices of the Prayer Book.
const COMPOSED = HOURS.filter((hour) => hour.name !== hour.source);
export const COMPOSED_HOURS = COMPOSED.map((hour) => hour.name);
const byName = new Map(COMPOSED.map((hour) => [hour.name, hour]));

export const isComposedHour = (office) => byName.has(office);
export const hourTitle = (office) => byName.get(office)?.text || null;

// The Prayer Book office that an hour is taken from (or the office itself).
export const sourceOffice = (office) => byName.get(office)?.source || office;

// The Family Prayer service nearest to an hour.
export const familyOfficeForHour = (office) =>
  byName.get(office)?.family || null;

const HOUR_FOR_OFFICE = {
  morning_prayer: 'matins',
  midday_prayer: 'sext',
  evening_prayer: 'vespers',
};
export const hourForOffice = (office) => HOUR_FOR_OFFICE[office] || office;

// Whether an office belongs to the evening, and so to the next day's eve.
export const isEveningOffice = (office) =>
  ['evening_prayer', 'compline'].includes(sourceOffice(office));

/* The reader's choice, kept on this device */

export const hoursState = reactive({ eight: false });

export async function loadHours() {
  hoursState.eight = (await DynamicStorage.getItem(STORAGE_KEY)) === 'eight';
}

export async function setEightHours(on) {
  hoursState.eight = Boolean(on);
  await DynamicStorage.setItem(STORAGE_KEY, on ? 'eight' : 'four');
}

// Shown like the API's settings; the first option is the default.
export const HOURS_SETTING = {
  name: 'daily_hours',
  title: 'Hours of Prayer',
  description:
    'Pray the Prayer Book’s four daily offices, or divide them into the eight historic hours.',
  keywords: ['matins', 'lauds', 'prime', 'terce', 'sext', 'none', 'vespers'],
  options: [
    {
      value: 'four',
      name: 'Four offices',
      description:
        'The daily offices of the Book of Common Prayer (2019): Morning Prayer, Midday Prayer, Evening Prayer and Compline.',
    },
    {
      value: 'eight',
      name: 'Eight hours',
      description:
        'Matins, Lauds, Prime, Terce, Sext, None, Vespers and Compline, made from the Prayer Book’s offices with psalms from the Rule of St. Benedict. In English, and without audio except at Compline. <a href="/hours">How the hours were made</a>',
    },
  ],
};

// The hour to pray at a time of day. Compline is handled by the caller after
// midnight, when it is the day before's.
export function hourAt(clockHour) {
  if (clockHour < 4) return 'compline';
  if (clockHour < 6) return 'matins';
  if (clockHour < 7) return 'lauds';
  if (clockHour < 9) return 'prime';
  if (clockHour < 12) return 'terce';
  if (clockHour < 15) return 'sext';
  if (clockHour < 17) return 'none';
  if (clockHour < 20) return 'vespers';
  return 'compline';
}

/* The psalms */

export const LAUDS_PSALMS = ['148', '149', '150'];

// Index 0 is Sunday.
const PRIME = [
  ['119:1-32'],
  ['1', '2', '6'],
  ['7', '8', '9'],
  ['10', '11', '12'],
  ['13', '14', '15'],
  ['16', '17', '18:1-25'],
  ['18:26-52', '19', '20'],
];
const LITTLE_HOURS = {
  terce: [['119:33-56'], ['119:105-128'], ['120', '121', '122']],
  sext: [['119:57-80'], ['119:129-152'], ['123', '124', '125']],
  none: [['119:81-104'], ['119:153-176'], ['126', '127', '128']],
};

// The psalms appointed for an hour on a weekday (0 is Sunday), or null for
// the hours that keep the Prayer Book's own.
export function hourPsalms(hour, weekday) {
  if (hour === 'lauds') return LAUDS_PSALMS;
  if (hour === 'prime') return PRIME[weekday];
  return LITTLE_HOURS[hour]?.[Math.min(weekday, 2)] || null;
}

/*
  The Psalter with the hour's psalms pointed for chant. The API's list of
  psalms leaves the pointing out; `getPsalm(number)` gets a psalm with it. One
  that can't be had (offline, say) stays as it is, without pointing.
*/
export async function withPointing(psalms, hour, date, getPsalm) {
  const citations = hourPsalms(hour, date.getDay()) || [];
  const numbers = [...new Set(citations.map((c) => parseInt(c, 10)))];
  const pointed = new Map();
  await Promise.all(
    numbers.map(async (number) => {
      try {
        pointed.set(number, await getPsalm(number));
      } catch {
        // Shown without pointing.
      }
    })
  );
  return psalms.map((psalm) => pointed.get(psalm.number) || psalm);
}

/* The texts of the little hours. Each is [contemporary, traditional]. */

const LESSONS = {
  prime: () => ({
    text: [
      'The steadfast love of the Lord never ceases; his mercies never come to an end; they are new every morning; great is your faithfulness.',
      'It is of the Lord’s mercies that we are not consumed, because his compassions fail not. They are new every morning: great is thy faithfulness.',
    ],
    citation: 'LAMENTATIONS 3:22-23',
  }),
  terce: () => ({
    text: [
      'For these people are not drunk, as you suppose, since it is only the third hour of the day. But this is what was uttered through the prophet Joel: “And in the last days it shall be, God declares, that I will pour out my Spirit on all flesh.”',
      'For these are not drunken, as ye suppose, seeing it is but the third hour of the day. But this is that which was spoken by the prophet Joel; And it shall come to pass in the last days, saith God, I will pour out of my Spirit upon all flesh.',
    ],
    citation: 'ACTS 2:15-17',
  }),
  none: (weekday) =>
    [2, 4, 6].includes(weekday)
      ? {
          text: [
            'Now Peter and John were going up to the temple at the hour of prayer, the ninth hour.',
            'Now Peter and John went up together into the temple at the hour of prayer, being the ninth hour.',
          ],
          citation: 'ACTS 3:1',
        }
      : {
          text: [
            'And at the ninth hour Jesus cried with a loud voice, “Eloi, Eloi, lema sabachthani?” which means, “My God, my God, why have you forsaken me?” And Jesus uttered a loud cry and breathed his last.',
            'And at the ninth hour Jesus cried with a loud voice, saying, Eloi, Eloi, lama sabachthani? which is, being interpreted, My God, my God, why hast thou forsaken me? And Jesus cried with a loud voice, and gave up the ghost.',
          ],
          citation: 'MARK 15:34, 37',
        },
};

// Collects of the 2019 book. Prime has the Collect for Grace, which was the
// collect of Prime before it was Morning Prayer's.
const COLLECTS = {
  prime: {
    title: 'A Collect for Grace',
    text: [
      'O Lord, our heavenly Father, almighty and everlasting God, you have brought us safely to the beginning of this day: Defend us by your mighty power, that we may not fall into sin nor run into any danger; and that, guided by your Spirit, we may do what is righteous in your sight; through Jesus Christ our Lord.',
      'O Lord, our heavenly Father, Almighty and everlasting God, who hast safely brought us to the beginning of this day; Defend us in the same with thy mighty power; and grant that this day we fall into no sin, neither run into any kind of danger; but that all our doings, being ordered by thy governance, may be righteous in thy sight; through Jesus Christ our Lord.',
    ],
  },
  terce: {
    title: 'The Collect of Proper 19',
    text: [
      'O God, because without you we are not able to please you, mercifully grant that your Holy Spirit may in all things direct and rule our hearts; through Jesus Christ our Lord, who lives and reigns with you and the Holy Spirit, one God, now and for ever.',
      'O God, forasmuch as without thee we are not able to please thee: Mercifully grant, that thy Holy Spirit may in all things direct and rule our hearts; through Jesus Christ thy Son our Lord, who liveth and reigneth with thee, in the unity of the Holy Ghost, ever one God, world without end.',
    ],
  },
  none: {
    title: 'The Collect of Good Friday',
    text: [
      'Almighty God, we beseech you graciously to behold this your family, for whom our Lord Jesus Christ was willing to be betrayed and given into the hands of sinners, and to suffer death upon the Cross; who now lives and reigns with you and the Holy Spirit, one God, for ever and ever.',
      'Almighty God, we beseech thee graciously to behold this thy family, for which our Lord Jesus Christ was contented to be betrayed, and given up into the hands of wicked men, and to suffer death upon the Cross; who now liveth and reigneth with thee, in the unity of the Holy Ghost, ever one God, world without end.',
    ],
  },
};

const GLORIA = [
  [
    'Glory be to the Father, and to the Son, and to the Holy Spirit; *',
    'as it was in the beginning, is now, and ever shall be, world without end. Amen.',
  ],
  [
    'Glory be to the Father, and to the Son, and to the Holy Ghost; *',
    'as it was in the beginning, is now, and ever shall be, world without end. Amen.',
  ],
];

/* Putting an hour together */

const line = (line_type, content, extra = {}) => ({
  line_type,
  content,
  ...extra,
});
const isTraditional = (settings) => settings?.language_style === 'traditional';
const styled = (pair, settings) => pair[isTraditional(settings) ? 1 : 0];
const named = (modules, name) => modules.find((m) => m.name === name);

// Array.findLastIndex needs iOS 15.4, and the app runs on 15.0.
function lastIndexOf(lines, test) {
  let index = lines.length - 1;
  while (index >= 0 && !test(lines[index])) index -= 1;
  return index;
}

// The verses of a psalm as the API's office lines (psalter/utils.py).
function verseLines(verses, settings) {
  const suffix = settings?.psalm_translation === 'traditional' ? '_tle' : '';
  const style = settings?.psalm_style || 'whole_verse';
  // The two texts divide some psalms differently, so one can have a verse fewer.
  const present = verses.filter((verse) => verse[`first_half${suffix}`]);
  return present.flatMap((verse, index) => {
    // Only the contemporary text is pointed for chant.
    const chant = suffix ? null : verse.chant;
    const whole =
      style === 'none' || style === 'unison' || index % 2
        ? 'congregation'
        : 'leader';
    const half = style === 'half_verse';
    const lines = [
      line(
        half ? 'leader' : whole,
        `${verse[`first_half${suffix}`].trim()} *`,
        {
          preface: verse.number,
          indented: 'hangingIndent',
          ...(chant && { chant: chant.first_half }),
        }
      ),
      line(
        half ? 'congregation' : whole,
        (verse[`second_half${suffix}`] || '').trim(),
        { indented: 'indent', ...(chant && { chant: chant.second_half }) }
      ),
    ];
    return verse.section_heading
      ? [
          line('subheading', verse.section_heading, { psalm_section: true }),
          ...lines,
        ]
      : lines;
  });
}

function versesOf(citation, psalms) {
  const [number, range] = citation.split(':');
  const psalm = psalms.find((p) => p.number === Number(number));
  if (!psalm) throw new Error(`Psalm ${number} is missing from the Psalter`);
  const [first, last] = (range || '1-999').split('-').map(Number);
  return {
    psalm,
    verses: psalm.verses.filter((v) => v.number >= first && v.number <= last),
  };
}

// The Gloria Patri as the office's own psalms end with it.
function gloriaOf(modules, settings) {
  const lines = named(modules, 'Psalms')?.lines || [];
  const start = lastIndexOf(lines, (l) => /^\s*Glory\b/.test(l.content || ''));
  if (start >= 0) return lines.slice(start);
  const [first, second] = styled(GLORIA, settings);
  return [
    line('congregation', first, { indented: 'hangingIndent' }),
    line('congregation', second, { indented: 'indent' }),
  ];
}

function psalmsModule(citations, { modules, psalms, settings }) {
  return {
    name: 'Psalms',
    lines: [
      line('heading', 'The Psalms'),
      ...citations.flatMap((citation) => {
        const { psalm, verses } = versesOf(citation, psalms);
        return [
          line('heading', `Psalm ${citation}`),
          line('subheading', psalm.latin_title),
          ...verseLines(verses, settings),
        ];
      }),
      line('spacer', ''),
      ...gloriaOf(modules, settings),
    ],
  };
}

// Morning Prayer is divided after the first canticle, or after the first
// lesson where there is none.
function divideMorningPrayer(modules) {
  const last = (name) => modules.findIndex((m) => m.name === name);
  const at = Math.max(
    last('Psalms'),
    last('First Reading'),
    last('First Canticle')
  );
  return [modules.slice(0, at + 1), modules.slice(at + 1)];
}

function matins({ modules }) {
  const [first] = divideMorningPrayer(modules);
  const blessing = (named(modules, 'Dismissal')?.lines || []).filter((l) =>
    ['leader_dialogue', 'congregation_dialogue'].includes(l.line_type)
  );
  return [
    ...first,
    {
      name: 'Dismissal',
      lines: [
        line('heading', 'The Conclusion'),
        ...(blessing.length
          ? blessing.slice(0, 2)
          : [
              line('leader_dialogue', 'Let us bless the Lord.'),
              line('congregation_dialogue', 'Thanks be to God.'),
            ]),
      ],
    },
  ];
}

function lauds(context) {
  const { modules } = context;
  const [, rest] = divideMorningPrayer(modules);
  const preces = named(modules, 'Preces');
  // "O Lord, open our lips" and its answer are for the day's first office.
  const lips = (preces?.lines || []).findIndex(
    (l) => l.line_type === 'leader_dialogue'
  );
  const opening = preces && {
    ...preces,
    lines: preces.lines.filter((_, i) => i !== lips && i !== lips + 1),
  };
  return [
    ...(opening ? [opening] : []),
    psalmsModule(hourPsalms('lauds'), context),
    ...rest,
  ];
}

function littleHour(hour, context) {
  const { modules, settings, date } = context;
  const weekday = date.getDay();
  const psalms = psalmsModule(hourPsalms(hour, weekday), context);
  if (hour === 'sext') {
    return modules.map((m) => (m.name === 'Psalms' ? psalms : m));
  }
  const lesson = LESSONS[hour](weekday);
  const collect = COLLECTS[hour];
  const prayers = named(modules, 'Prayers');
  // The collects follow the last versicle ("Let us pray").
  const lastVersicle = lastIndexOf(
    prayers.lines,
    (l) => l.line_type === 'leader_dialogue'
  );
  return [
    named(modules, 'Invitatory'),
    psalms,
    {
      name: 'Scripture',
      lines: [
        line('heading', 'The Reading'),
        line('leader', styled(lesson.text, settings)),
        line('citation', lesson.citation),
        line('leader_dialogue', 'The Word of the Lord.'),
        line('congregation_dialogue', 'Thanks be to God.'),
      ],
    },
    {
      ...prayers,
      lines: [
        ...prayers.lines.slice(0, lastVersicle + 1),
        line('spacer', ''),
        line('subheading', collect.title),
        line('leader', styled(collect.text, settings)),
        line('congregation', 'Amen.'),
      ],
    },
    named(modules, 'Conclusion'),
  ].filter(Boolean);
}

function vespers({ modules, psalms, settings }) {
  const isNuncDimittis = (m) =>
    m.name === 'Second Canticle' &&
    m.lines.some(
      (l) => l.line_type === 'heading' && /^nunc dimittis$/i.test(l.content)
    );
  return modules
    .filter((m) => m.name !== 'Confession of Sin')
    .map((m) =>
      isNuncDimittis(m)
        ? {
            ...m,
            lines: [
              line('heading', 'DEUS MISEREATUR'),
              line('subheading', 'Psalm 67'),
              ...m.lines.filter((l) => l.line_type === 'rubric').slice(0, 1),
              ...verseLines(versesOf('67', psalms).verses, {
                ...settings,
                psalm_style: 'unison',
                // A canticle here, so in the language of the Magnificat.
                psalm_translation: settings?.language_style,
              }).map((l) => ({ ...l, preface: null })),
              line('spacer', ''),
              ...gloriaOf(modules, settings),
            ],
          }
        : m
    );
}

/*
  An hour's modules, from the modules of its source office.
    modules   the office's, as the API sent them
    psalms    the Psalter (/api/v1/psalms)
    date      the office's day
    settings  the reader's settings
*/
export function composeHour(hour, context) {
  if (hour === 'matins') return matins(context);
  if (hour === 'lauds') return lauds(context);
  if (hour === 'vespers') return vespers(context);
  return littleHour(hour, context);
}
