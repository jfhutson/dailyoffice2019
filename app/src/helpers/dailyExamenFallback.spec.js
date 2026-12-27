import { describe, expect, it } from 'vitest';
import {
  examenLines,
  fields,
  serverHasExamen,
  withDailyExamen,
  withExamenConfessionSettings,
  withExamenSetting,
} from './dailyExamenFallback';

const available = [
  { uuid: 'a', name: 'confession', order: 2, setting_string_order: 0 },
  {
    uuid: 'b',
    name: 'absolution',
    site: 1,
    setting_type: 2,
    order: 3,
    setting_string_order: 3,
  },
  { uuid: 'c', name: 'morning_prayer_invitatory', order: 4 },
];

const evening = [
  { name: 'Opening Sentence', lines: [] },
  { name: 'Confession of Sin', lines: [{ content: 'Let us confess' }] },
  { name: 'Preces', lines: [] },
];

describe('Daily Examen stand-in', () => {
  it('adds the setting below Absolution Style, appended to share links', () => {
    const settings = withExamenSetting(available);
    expect(settings.map((s) => s.name)).toEqual([
      'confession',
      'absolution',
      'daily_examen',
      'morning_prayer_invitatory',
    ]);
    const examen = settings[2];
    expect(examen.setting_string_order).toBe(4);
    expect(examen.site).toBe(1);
    expect(examen.setting_type).toBe(2);
    expect(examen.ui_category).toBe('Prayer');
    expect(examen.options.map((o) => o.value)).toEqual([
      'off',
      'evening_prayer',
      'compline',
      'both',
    ]);
    expect(serverHasExamen(settings)).toBe(false);
    // Running it twice doesn't add it twice.
    expect(withExamenSetting(settings)).toHaveLength(4);
  });

  it('switches itself off once the server sends the setting', () => {
    const server = [...available, { uuid: 'real', name: 'daily_examen' }];
    expect(withExamenSetting(server)).toBe(server);
    expect(
      withDailyExamen(evening, {
        office: 'evening_prayer',
        settings: { daily_examen: 'both' },
        available: server,
      })
    ).toBeNull();
  });

  it('reads the server’s text file, starting with the pause', () => {
    const lines = examenLines();
    expect(lines[0]).toMatchObject({
      content: 'Daily Examen',
      line_type: 'heading',
    });
    expect(lines[1].content).toMatch(
      /^Begin with a pause and five slow, deep breaths\./
    );
    expect(lines[1].silence_after).toBe(15);
    expect(
      lines.filter((l) => l.line_type === 'subheading').map((l) => l.content)
    ).toEqual([
      'Thanksgiving for Gifts and Consolations',
      'Inquiry into Sins and Desolations',
      'Looking Ahead To Tomorrow',
    ]);
    expect(lines.at(-1).content).toBe(
      'Pray for the Holy Spirit to transform your will.'
    );
  });

  it('parses quoted fields with commas and doubled quotes', () => {
    expect(fields('"a, b","leader","",""')).toEqual(['a, b', 'leader', '', '']);
    expect(fields('"say ""Amen""" ,"rubric"')).toEqual([
      'say "Amen"',
      'rubric',
    ]);
  });

  it('adds the examen only at the offices chosen', () => {
    const at = (office, choice, modules = evening) =>
      withDailyExamen(modules, {
        office,
        settings: { daily_examen: choice },
        available,
      });
    expect(at('evening_prayer', 'evening_prayer')[1].name).toBe('Daily Examen');
    expect(at('evening_prayer', 'both')[1].name).toBe('Daily Examen');
    expect(at('evening_prayer', 'compline')).toBeNull();
    expect(at('evening_prayer', 'off')).toBeNull();
    expect(at('morning_prayer', 'both')).toBeNull();
    const compline = [
      { name: 'Opening Sentence', lines: [] },
      { name: 'Confession', lines: [] },
    ];
    expect(at('compline', 'compline', compline)[1].name).toBe('Daily Examen');
    expect(at('compline', 'evening_prayer', compline)).toBeNull();
    // The original list is left alone.
    expect(evening[1].name).toBe('Confession of Sin');
  });

  it('keeps the confession after it, unless left out at that office', () => {
    const at = (settings) =>
      withDailyExamen(evening, {
        office: 'evening_prayer',
        settings: { daily_examen: 'both', ...settings },
        available,
      }).map((m) => m.name);
    const kept = [
      'Opening Sentence',
      'Daily Examen',
      'Confession of Sin',
      'Preces',
    ];
    expect(at({})).toEqual(kept);
    expect(at({ evening_prayer_examen_confession: 'on' })).toEqual(kept);
    expect(at({ compline_examen_confession: 'off' })).toEqual(kept);
    expect(at({ evening_prayer_examen_confession: 'off' })).toEqual([
      'Opening Sentence',
      'Daily Examen',
      'Preces',
    ]);
  });

  it('adds the choice to keep the confession last, included by default', () => {
    const before = withExamenSetting(available);
    const settings = withExamenConfessionSettings(before);
    expect(settings.slice(0, before.length)).toEqual(before);
    expect(
      settings
        .slice(before.length)
        .map((s) => [s.name, s.setting_string_order, s.options[0].value])
    ).toEqual([
      ['evening_prayer_examen_confession', 5, 'on'],
      ['compline_examen_confession', 6, 'on'],
    ]);
    expect(withExamenConfessionSettings(settings)).toEqual(settings);
    const server = [...available, { uuid: 'real', name: 'daily_examen' }];
    expect(withExamenConfessionSettings(server)).toBe(server);
  });
});
