// @vitest-environment jsdom
import { flushPromises } from '@vue/test-utils';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DEVICE_SETTINGS } from '@/helpers/deviceSettings';
import { displayState } from '@/helpers/displayPreferences';
import { hoursState, setEightHours } from '@/helpers/hours';
import { createNormalizedApiSetting } from '@/helpers/settingsUiMetadata';
import Office from '@/views/Office.vue';

/*
  The eight hours beside the other features of the test site: what those change
  in an office is changed before the office is divided into hours.
*/
vi.mock('@/helpers/storage', () => ({
  DynamicStorage: { getItem: vi.fn(async () => null), setItem: vi.fn() },
}));

const line = (line_type, content) => ({ line_type, content });
const GLORIA = 'Glory be to the Father, and to the Son; *';
const psalms = [148, 149, 150, 67, 123, 124, 125].map((number) => ({
  number,
  latin_title: `Latin ${number}`,
  verses: [{ number: 1, first_half: `First ${number}`, second_half: 'half' }],
}));
const POINTING = {
  first_half: [{ t: 'First', r: 'pointed' }],
  second_half: [{ t: 'half', r: 'final' }],
};
const day = new Date(2026, 11, 29);
const OFFICES = {
  morning_prayer: [
    { name: 'Preces', lines: [line('heading', 'The Preces')] },
    {
      name: 'Psalms',
      lines: [
        line('heading', 'Psalm 1'),
        line('leader', 'Blessed is the man *'),
        line('heading', 'Psalm 2'),
        line('leader', 'Why do the nations rage *'),
        line('congregation', GLORIA),
      ],
    },
    { name: 'First Canticle', lines: [line('heading', 'TE DEUM LAUDAMUS')] },
    { name: 'Dismissal', lines: [line('heading', 'Dismissal')] },
  ],
  midday_prayer: [
    { name: 'Psalms', lines: [line('congregation', GLORIA)] },
    { name: 'Prayers', lines: [line('leader_dialogue', 'Let us pray.')] },
    { name: 'Conclusion', lines: [line('heading', 'The Dismissal')] },
  ],
  evening_prayer: [
    {
      name: 'Confession of Sin',
      lines: [line('heading', 'Confession of Sin')],
    },
    { name: 'Psalms', lines: [line('congregation', GLORIA)] },
  ],
};

async function load(office, settings = {}) {
  const get = vi.fn(async (url) => {
    if (url.endsWith('/psalms')) return { data: psalms };
    const number = Number(url.match(/psalms\/(\d+)\/$/)?.[1]);
    if (number) {
      const psalm = psalms.find((p) => p.number === number);
      const verses = psalm.verses.map((v) => ({ ...v, chant: POINTING }));
      return { data: { ...psalm, verses } };
    }
    const name = url.match(/office\/(\w+)\//)[1];
    return {
      data: {
        modules: structuredClone(OFFICES[name]),
        calendar_day: { commemorations: [], evening_commemorations: [] },
      },
    };
  });
  const page = {
    ...Office.methods,
    office,
    serviceType: 'office',
    calendarDate: day,
    officeSettings: settings,
    $http: { get },
    $store: { state: { availableSettings: [] } },
    applySeasonAccentFromCard: vi.fn(),
    donateOffice: vi.fn(),
  };
  await page.loadOffice();
  await flushPromises();
  expect(page.error).toBe(false);
  return page;
}
const text = ({ modules }) =>
  modules.flatMap((m) => m.lines.map((l) => l.content)).join('\n');
const glorias = (page) => text(page).split(GLORIA).length - 1;
const computed = (name, office) =>
  Office.computed[name].call({
    office,
    serviceType: 'office',
    isEnglish: true,
    calendarDate: day,
    card: { primary_feast: 'Day', primary_evening_feast: 'Eve' },
    hasPrayers: Office.computed.hasPrayers.call({ office }),
    $store: { state: { settings: { additional_readings: 'hymns' } } },
  });

describe('the eight hours beside the test site’s other features', () => {
  beforeEach(() => setEightHours(false));

  it('says the Gloria after each psalm of an hour, once each', async () => {
    expect(glorias(await load('lauds'))).toBe(1);
    const each = { gloria_patri: 'each' };
    expect(glorias(await load('morning_prayer', each))).toBe(2);
    expect(glorias(await load('matins', each))).toBe(2);
    expect(glorias(await load('lauds', each))).toBe(3);
    expect(glorias(await load('sext', each))).toBe(3);
  });

  it('points an hour’s own psalms when they are pointed for chant', async () => {
    const pointed = async (settings) =>
      (await load('lauds', settings)).modules
        .flatMap((m) => m.lines)
        .filter((l) => l.chant).length;
    expect(await pointed()).toBe(0);
    displayState.chantMode = true;
    try {
      expect(await pointed()).toBe(6);
      expect(await pointed({ psalm_translation: 'traditional' })).toBe(0);
    } finally {
      displayState.chantMode = false;
    }
  });

  it('keeps an examen chosen for Evening Prayer at Vespers', async () => {
    expect(text(await load('vespers'))).not.toContain('Confession of Sin');
    const examen = await load('vespers', { daily_examen: 'evening_prayer' });
    expect(examen.modules[0].name).toBe('Daily Examen');
  });

  it('has the rubric for other intercessions at Sext, as at Midday', async () => {
    expect(text(await load('sext'))).toContain('other intercessions');
  });

  it('gives each hour its hymn, and an office’s intercessions to one of its hours', () => {
    const HOURS = [
      'matins',
      'lauds',
      'prime',
      'terce',
      'sext',
      'none',
      'vespers',
      'compline',
    ];
    expect(HOURS.map((office) => computed('hymnFor', office).office)).toEqual(
      HOURS
    );
    expect(HOURS.filter((office) => computed('hasPrayers', office))).toEqual([
      'lauds',
      'sext',
      'vespers',
      'compline',
    ]);
    expect(computed('hymnFor', 'lauds').feast).toBe('Day');
    expect(computed('hymnFor', 'vespers').feast).toBe('Eve');
    expect(computed('intercessionsOffice', 'lauds')).toBe(
      'office/morning_prayer'
    );
  });

  it('is chosen under Prayers, for the Daily Office only', async () => {
    const setting = DEVICE_SETTINGS.find(({ name }) => name === 'daily_hours');
    const { tab, group, services } = createNormalizedApiSetting(
      setting,
      () => {}
    );
    expect([tab, group, services]).toEqual([
      'prayers',
      'throughout',
      ['Daily Office'],
    ]);
    expect(setting.active).toBe('four');
    await setting.save('eight');
    expect(hoursState.eight).toBe(true);
    expect(setting.active).toBe('eight');
  });
});
