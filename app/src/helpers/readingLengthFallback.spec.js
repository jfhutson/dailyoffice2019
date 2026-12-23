import { describe, expect, it, vi } from 'vitest';
import {
  migratedReadingLength,
  withEucharistLessons,
} from './readingLengthFallback';

describe('Reading Length stand-in', () => {
  it('takes a length saved for one office as for both', () => {
    expect(
      migratedReadingLength({ psalter: '30', reading_length: 'evening_prayer' })
    ).toEqual({ psalter: '30', reading_length: 'abbreviated' });
    expect(migratedReadingLength({ reading_length: 'full' })).toBeNull();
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
      const get = vi.fn(async (url) => ({ data: { modules: lengths[url] } }));
      const data = await withEucharistLessons(
        { modules: lengths[reading_length] },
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
      expect((await run('abbreviated'))[0]).toEqual([
        first,
        second,
        'Luke 2:1-14',
      ]);
    });

    it('stay as they are when the others can’t be loaded', async () => {
      const get = vi.fn().mockRejectedValue(new Error('offline'));
      expect((await run('full', { get }))[0][2]).toBe('Luke 2:1-14');
    });
  });
});
