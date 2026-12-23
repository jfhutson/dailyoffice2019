import { describe, expect, it, vi } from 'vitest';
import { officeUrl } from '@/offline/urls';
import {
  withEucharistLessons,
  withOfficeLength,
  withReadingLengthOptions,
} from './readingLengthFallback';

const available = () => [
  {
    name: 'reading_length',
    options: [
      { value: 'full', abbreviation: 'A' },
      { value: 'abbreviated', abbreviation: 'B' },
    ],
  },
];

describe('Reading Length stand-in', () => {
  it('adds a choice for each office once', () => {
    const settings = withReadingLengthOptions(available());
    expect(
      settings[0].options.map(({ value, abbreviation }) => value + abbreviation)
    ).toEqual(['fullA', 'abbreviatedB', 'morning_prayerC', 'evening_prayerD']);
    expect(withReadingLengthOptions(settings)).toEqual(settings);
  });

  it('asks the live server for each office with the length it knows', () => {
    const lengthIn = (office, reading_length) =>
      officeUrl({
        serviceType: 'office',
        office,
        date: new Date(2026, 11, 25),
        settings: { reading_length },
      }).match(/reading_length=(\w+)/)[1];
    expect(lengthIn('morning_prayer', 'morning_prayer')).toBe('abbreviated');
    expect(lengthIn('evening_prayer', 'morning_prayer')).toBe('full');
    expect(lengthIn('evening_prayer', 'evening_prayer')).toBe('abbreviated');
    expect(lengthIn('morning_prayer', 'abbreviated')).toBe('abbreviated');
    const settings = { reading_length: 'full' };
    expect(withOfficeLength(settings, 'morning_prayer')).toBe(settings);
  });

  describe('the lessons of the Eucharist', () => {
    const lesson = (name, citation, size) => ({
      name,
      lines: [
        { content: 'The Lesson', line_type: 'heading' },
        { content: citation, line_type: 'subheading' },
        { content: 'x'.repeat(size), line_type: 'html' },
      ],
    });
    // As the live server sends them: the wrong way round.
    const FULL = [
      lesson('First Reading', 'Isaiah 60:1-9', 90),
      lesson('Second Reading', 'Ephesians 3:1-13', 130),
      lesson('Third Reading', 'Luke 2:1-14', 140),
    ];
    const ABBREVIATED = [
      FULL[0],
      lesson('Second Reading', 'Psalms 72', 200),
      lesson('Third Reading', 'Luke 2:1-20', 200),
    ];
    const run = async (reading_length, context = {}) => {
      const lengths = { full: FULL, abbreviated: ABBREVIATED };
      const settings = { lectionary: 'mass-readings', reading_length };
      const own = withOfficeLength(settings, 'morning_prayer').reading_length;
      const get = vi.fn(async (url) => ({ data: { modules: lengths[url] } }));
      const data = await withEucharistLessons(
        { modules: lengths[own] },
        {
          office: 'morning_prayer',
          settings,
          get,
          officeUrl: (_, changed) => changed.reading_length,
          ...context,
        }
      );
      return [data.modules.map(({ lines }) => lines[1].content), get];
    };

    it('are long when full, short when shortened, and never the psalm', async () => {
      const [first, second] = ['Isaiah 60:1-9', 'Ephesians 3:1-13'];
      expect((await run('full'))[0]).toEqual([first, second, 'Luke 2:1-20']);
      for (const choice of ['abbreviated', 'morning_prayer'])
        expect((await run(choice))[0]).toEqual([first, second, 'Luke 2:1-14']);
      expect((await run('evening_prayer'))[0][2]).toBe('Luke 2:1-20');
    });

    it('stay as they are when the others can’t be loaded, or the server is right', async () => {
      const get = vi.fn().mockRejectedValue(new Error('offline'));
      expect((await run('full', { get }))[0][2]).toBe('Luke 2:1-14');
      const [, asked] = await run('full', {
        available: [
          {
            name: 'reading_length',
            options: [{ value: 'morning_prayer', uuid: 'real' }],
          },
        ],
      });
      expect(asked).not.toHaveBeenCalled();
    });
  });
});
