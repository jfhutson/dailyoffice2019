import { beforeEach, describe, expect, it, vi } from 'vitest';
import OfficeNav from '@/components/OfficeNav.vue';
import {
  HOURS,
  composeHour,
  hourAt,
  hourPsalms,
  hoursState,
  isEveningOffice,
  loadHours,
  setEightHours,
  sourceOffice,
  withPointing,
} from '@/helpers/hours';
import { DynamicStorage } from '@/helpers/storage';

vi.mock('@/helpers/storage', () => {
  const kept = {};
  return {
    DynamicStorage: {
      getItem: async (key) => kept[key] ?? null,
      setItem: async (key, value) => {
        kept[key] = value;
      },
    },
  };
});

const line = (line_type, content) => ({ line_type, content });
const module = (name, ...lines) => ({ name, lines });
const psalms = Array.from({ length: 150 }, (_, i) => ({
  number: i + 1,
  latin_title: `Latin ${i + 1}`,
  verses: Array.from({ length: i === 118 ? 176 : 60 }, (_, v) => ({
    number: v + 1,
    section_heading: i === 118 && v % 8 === 0 ? `Letter ${v / 8 + 1}` : '',
    first_half: ` you ${v + 1}`,
    second_half: ' new',
    first_half_tle: ` thou ${v + 1}`,
    second_half_tle: ' old',
  })),
}));

const morning = [
  module('Confession of Sin', line('heading', 'Confession of Sin')),
  module(
    'Preces',
    line('heading', 'The Preces'),
    line('leader_dialogue', 'O Lord, open our lips;'),
    line('congregation_dialogue', 'And our mouth shall proclaim your praise.'),
    line('leader_dialogue', 'O God, make speed to save us;'),
    line('congregation_dialogue', 'O Lord, make haste to help us.')
  ),
  module(
    'Psalms',
    line('heading', 'Psalm 5'),
    line('congregation', 'Glory be, as this office has it *'),
    line('congregation', 'for ever.')
  ),
  module('First Reading', line('heading', 'The First Lesson')),
  module('First Canticle', line('heading', 'TE DEUM LAUDAMUS')),
  module('Second Reading', line('heading', 'The Second Lesson')),
  module('Second Canticle', line('heading', 'BENEDICTUS')),
  module(
    'Dismissal',
    line('leader_dialogue', 'Let us bless the Lord. Alleluia.'),
    line('congregation_dialogue', 'Thanks be to God. Alleluia.'),
    line('leader', 'The grace')
  ),
];
const midday = [
  module('Invitatory', line('leader_dialogue', 'O God, make speed')),
  module('Psalms', line('heading', 'Psalm 121')),
  module('Scripture', line('citation', 'JOHN 12:31-32')),
  module(
    'Prayers',
    line('leader_dialogue', 'Let us pray.'),
    line('leader', 'Blessed Savior, at this hour'),
    line('congregation', 'Amen.')
  ),
  module('Additional Collects', line('leader', 'Chosen for midday')),
  module('Conclusion', line('leader_dialogue', 'Let us bless the Lord.')),
];
const sunday = new Date(2026, 11, 27);
const compose = (hour, modules, more = {}) =>
  composeHour(hour, { modules, psalms, date: sunday, settings: {}, ...more });
const names = (modules) => modules.map((m) => m.name);
const text = (modules) =>
  modules.flatMap((m) => m.lines.map((l) => l.content)).join('\n');

describe('the eight hours', () => {
  beforeEach(() => setEightHours(false));

  it('divides Morning Prayer without losing or repeating a part', () => {
    const matins = compose('matins', morning);
    const lauds = compose('lauds', morning);
    expect(names(matins)).toEqual([
      'Confession of Sin',
      'Preces',
      'Psalms',
      'First Reading',
      'First Canticle',
      'Dismissal',
    ]);
    expect(names(lauds)).toEqual([
      'Preces',
      'Psalms',
      'Second Reading',
      'Second Canticle',
      'Dismissal',
    ]);
    expect(text(matins)).toContain('Let us bless the Lord. Alleluia.');
    expect(text(lauds)).not.toContain('open our lips');
    expect(text(lauds)).toContain('make speed');
    expect(text(lauds)).toContain('Psalm 148\n');
    expect(text(lauds)).toContain('Glory be, as this office has it *');
  });

  it('gives each little hour its own psalms, lesson and collect', () => {
    const terce = compose('terce', midday);
    expect(names(terce)).toEqual([
      'Invitatory',
      'Psalms',
      'Scripture',
      'Prayers',
      'Conclusion',
    ]);
    expect(text(terce)).toContain('Psalm 119:33-56');
    expect(text(terce)).toContain('ACTS 2:15-17');
    expect(text(terce)).not.toContain('Blessed Savior');
    expect(text(compose('none', midday))).toContain('MARK 15:34, 37');
    const tuesday = { date: new Date(2026, 11, 29) };
    expect(text(compose('none', midday, tuesday))).toContain('ACTS 3:1');
  });

  it('keeps Midday Prayer’s lesson and collects at Sext', () => {
    const sext = compose('sext', midday);
    expect(names(sext)).toEqual(names(midday));
    expect(text(sext)).toContain('JOHN 12:31-32');
    expect(text(sext)).toContain('Blessed Savior');
    expect(text(sext)).toContain('Psalm 119:57-80');
  });

  it('leaves the Confession and the Nunc Dimittis to Compline', () => {
    const vespers = compose('vespers', [
      module('Confession of Sin', line('heading', 'Confession of Sin')),
      module('First Canticle', line('heading', 'MAGNIFICAT')),
      module('Second Canticle', line('heading', 'NUNC DIMITTIS')),
    ]);
    expect(names(vespers)).toEqual(['First Canticle', 'Second Canticle']);
    expect(text(vespers)).toContain('MAGNIFICAT');
    expect(text(vespers)).toContain('DEUS MISEREATUR');
    expect(text(vespers)).not.toContain('NUNC');
    // Another canticle, from the reader's rotation, stays.
    const other = [module('Second Canticle', line('heading', 'DIGNUS ES'))];
    expect(text(compose('vespers', other))).toBe('DIGNUS ES');
  });

  it('follows the reader’s language and psalm style', () => {
    const lines = (settings) =>
      compose('prime', midday, { settings }).find((m) => m.name === 'Psalms')
        .lines;
    const types = (settings) =>
      lines(settings)
        .filter((l) => l.indented)
        .slice(0, 4)
        .map((l) => l.line_type);
    const [l, c] = ['leader', 'congregation'];
    expect(types({})).toEqual([l, l, c, c]);
    expect(types({ psalm_style: 'half_verse' })).toEqual([l, c, l, c]);
    expect(types({ psalm_style: 'unison' })).toEqual([c, c, c, c]);
    const traditional = {
      language_style: 'traditional',
      psalm_translation: 'traditional',
    };
    expect(text(compose('prime', midday, { settings: traditional }))).toMatch(
      /thou 1 \*[^]*Holy Ghost[^]*who hast safely brought us/
    );
    // Verses with no traditional text are left out, as the API does.
    const short = psalms.map((p) => ({
      ...p,
      verses: p.verses.map((v) =>
        v.number > 2 ? { ...v, first_half_tle: null, second_half_tle: null } : v
      ),
    }));
    const lauds = compose('lauds', morning, {
      psalms: short,
      settings: traditional,
    });
    expect(text(lauds)).toContain('thou 2 *');
    expect(text(lauds)).not.toContain('null');
  });

  it('points its psalms for chant, where the pointing can be had', async () => {
    const mark = (t) => [{ t, r: 'pointed' }];
    const getPsalm = vi.fn(async (number) => {
      if (number === 149) throw new Error('offline');
      const psalm = psalms[number - 1];
      const chant = { first_half: mark('you'), second_half: mark('new') };
      return { ...psalm, verses: psalm.verses.map((v) => ({ ...v, chant })) };
    });
    const pointed = await withPointing(psalms, 'lauds', sunday, getPsalm);
    expect(getPsalm.mock.calls.flat()).toEqual([148, 149, 150]);
    const verses = (settings) =>
      compose('lauds', morning, { psalms: pointed, settings })
        .find((m) => m.name === 'Psalms')
        .lines.filter((l) => l.indented);
    const modern = verses({});
    expect(modern[0].chant).toEqual(mark('you'));
    expect(modern[1].chant).toEqual(mark('new'));
    // Psalms 148 and 150, not 149.
    expect(modern.filter((l) => l.chant)).toHaveLength(240);
    expect(modern).toHaveLength(360);
    // The traditional text has no pointing.
    const traditional = verses({ psalm_translation: 'traditional' });
    expect(traditional.some((l) => l.chant)).toBe(false);
  });

  it('takes the psalms from the chosen psalter, whatever the language', () => {
    const vespers = [
      module('Second Canticle', line('heading', 'NUNC DIMITTIS')),
    ];
    const modern = {
      language_style: 'traditional',
      psalm_translation: 'contemporary',
    };
    const old = {
      language_style: 'contemporary',
      psalm_translation: 'traditional',
    };
    const prime = (settings) => text(compose('prime', midday, { settings }));
    expect(prime(modern)).toMatch(/you 1 \*[^]*who hast safely brought us/);
    expect(prime(old)).toMatch(/thou 1 \*[^]*you have brought us safely/);
    // Deus misereatur is a canticle at Vespers, so it follows the language.
    const canticle = (settings) =>
      text(compose('vespers', vespers, { settings }));
    expect(canticle(modern)).toContain('thou 1 *');
    expect(canticle(old)).toContain('you 1 *');
  });

  it('reads all of Psalm 119 on Sunday and Monday, once', () => {
    const verses = [0, 1]
      .flatMap((day) =>
        ['prime', 'terce', 'sext', 'none'].flatMap((h) => hourPsalms(h, day))
      )
      .filter((citation) => citation.startsWith('119:'))
      .flatMap((citation) => {
        const [first, last] = citation.slice(4).split('-').map(Number);
        return Array.from({ length: last - first + 1 }, (_, i) => first + i);
      });
    expect(verses).toEqual(Array.from({ length: 176 }, (_, i) => i + 1));
  });

  it('knows each hour’s time, source and color of the day', () => {
    expect([1, 5, 6, 8, 9, 12, 15, 17, 21].map(hourAt)).toEqual([
      'compline',
      ...HOURS.map((hour) => hour.name),
    ]);
    expect(sourceOffice('lauds')).toBe('morning_prayer');
    expect(sourceOffice('evening_prayer')).toBe('evening_prayer');
    expect(isEveningOffice('vespers')).toBe(true);
    expect(isEveningOffice('none')).toBe(false);
  });

  it('is off until chosen, and remembers the choice', async () => {
    expect(hoursState.eight).toBe(false);
    const tabs = async (selectedOffice) => {
      const context = {
        calendarDate: sunday,
        selectedOffice,
        currentServiceType: 'office',
      };
      await OfficeNav.created.call(context);
      return context.links.map((link) => link.name);
    };
    expect(await tabs('compline')).toHaveLength(4);
    // A shared link to an hour shows the hours beside it.
    expect(await tabs('terce')).toHaveLength(8);
    await setEightHours(true);
    expect(await tabs('compline')).toHaveLength(8);
    hoursState.eight = false;
    await loadHours();
    expect(hoursState.eight).toBe(true);
    expect(await DynamicStorage.getItem('dailyHours')).toBe('eight');
  });
});
