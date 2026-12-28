import { describe, expect, it, vi } from 'vitest';

import { nativeAudioRequests } from './nativeAudioRequests';
import { withHistoricLectionaries } from './historicLectionariesFallback';
import { withLectionary1979 } from './lectionary1979Fallback';
import {
  hasEucharistLessons,
  withLectionaryOf,
  withPrincipalLiturgyOption,
} from './principalLiturgyFallback';
import { createNormalizedApiSetting } from './settingsUiMetadata';
import { officeUrl } from '@/offline/urls';

vi.mock('./storage', () => ({
  DynamicStorage: { getItem: vi.fn(), setItem: vi.fn() },
}));

const STANDARD = 'daily-office-readings';
const HOLY_DAYS = 'mass-readings-holy-days';
const ALL = 'mass-readings';
const SUNDAY = new Date(2026, 11, 27);
const MONDAY = new Date(2026, 11, 28);

const live = () => [
  { name: 'psalter', uuid: 'p', options: [] },
  {
    name: 'lectionary',
    uuid: 'l',
    title: 'Substitute',
    site_name: 'Daily Office',
    description: 'Old',
    ui_keywords: ['sunday'],
    options: [
      { uuid: 'a', value: STANDARD, abbreviation: 'A', order: 0 },
      { uuid: 'b', value: ALL, abbreviation: 'B', order: 1 },
    ],
  },
];

describe('Eucharistic lectionary at Morning Prayer', () => {
  it('adds the choice only until the server has it', () => {
    const added = withPrincipalLiturgyOption(live());
    expect(added[0]).toEqual(live()[0]);
    expect(added[1].description).toMatch(
      /^When Morning Prayer is the principal liturgy on a Sunday or Holy Day/
    );
    // The letters of share links made before keep their meaning.
    expect(
      added[1].options.map((o) => [o.name, o.value, o.abbreviation, o.uuid])
    ).toEqual([
      ['Standard', STANDARD, 'A', 'a'],
      ['Holy Days', HOLY_DAYS, 'C', `test-site-lectionary-${HOLY_DAYS}`],
      ['Holy Days & Sundays', ALL, 'B', 'b'],
    ]);
    expect(withPrincipalLiturgyOption(added)[1]).toBe(added[1]);
    expect(createNormalizedApiSetting(added[1]).usedIn).toBe('Morning Prayer');
  });

  it('asks for the lectionary of each office and day', () => {
    const asked = (lectionary, office, date) =>
      withLectionaryOf({ lectionary }, office, date).lectionary;
    expect(asked(HOLY_DAYS, 'morning_prayer', MONDAY)).toBe(ALL);
    expect(asked(HOLY_DAYS, 'morning_prayer', SUNDAY)).toBe(STANDARD);
    expect(asked(ALL, 'morning_prayer', SUNDAY)).toBe(ALL);
    expect(asked(ALL, 'evening_prayer', SUNDAY)).toBe(STANDARD);
    expect(asked(HOLY_DAYS, 'evening_prayer', MONDAY)).toBe(STANDARD);
    expect(asked(STANDARD, 'morning_prayer', MONDAY)).toBe(STANDARD);
    const url = officeUrl({
      serviceType: 'office',
      office: 'evening_prayer',
      date: MONDAY,
      settings: { lectionary: ALL },
    });
    expect(url).toContain(`lectionary=${STANDARD}&`);
  });

  it('leaves the day to the server where one address serves every day', async () => {
    const { offices } = await nativeAudioRequests(
      { lectionary: HOLY_DAYS },
      { extraCollects: null }
    );
    expect(offices['office/morning_prayer']).toContain(
      `lectionary=${HOLY_DAYS}&`
    );
  });

  it('keeps the Eucharist’s psalm and lessons whatever lectionary is chosen', async () => {
    const modules = [
      { name: 'Psalms', lines: [{ content: 'Psalm 92' }] },
      { name: 'First Reading', lines: [{ content: 'Exodus 33:18-23' }] },
      { name: 'Third Reading', lines: [{ content: 'John 21:9-25' }] },
    ];
    expect(hasEucharistLessons(modules, { lectionary: ALL })).toBe(true);
    expect(hasEucharistLessons(modules, { lectionary: STANDARD })).toBe(false);
    for (const [change, table] of [
      [withLectionary1979, '1979-2'],
      [withLectionary1979, '1979-3'],
      [withHistoricLectionaries, '1928'],
      [withHistoricLectionaries, '1945'],
      [withHistoricLectionaries, 'rec-2005'],
    ]) {
      expect(
        await change(modules, {
          office: 'morning_prayer',
          date: MONDAY,
          settings: {
            lectionary: ALL,
            alternative_lectionaries: 'on',
            morning_evening_prayer_lectionary: table,
          },
          available: [],
        })
      ).toBeNull();
    }
  });
});
