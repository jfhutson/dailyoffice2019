/*
  TEST SITE ONLY. The Daily Examen setting is a server feature
  (office/migrations/0040_daily_examen.py, DailyExamen in
  office/api/views/index.py), but the test site talks to the live server,
  which doesn't have it yet. Until it does, this adds the setting in the app
  and, after Evening Prayer or Compline loads, puts the examen before the
  Confession of Sin, or in its place, reading the same text file the server
  reads. The office audio, made by the live server, has the confession and not
  the examen. Once the server
  sends the setting itself, none of this runs.
*/
import examenText from '../../../site/office/api/texts/daily_examen.csv?raw';

const NAME = 'daily_examen';

// As in office/migrations/0040_daily_examen.py.
const SETTING = {
  title: 'Daily Examen',
  description:
    'Add a daily examen to Evening Prayer, Compline, or both, before the Confession of Sin or in its place: a review of the day in thanksgiving, repentance and resolve, compiled by Fr. Ben Jefferies for the St. Bernard Breviary and published by <a href="https://anglicancompass.com/a-daily-examen/" target="_blank" rel="noopener noreferrer">Anglican Compass</a>.',
  options: [
    ['Off', 'off', 'No examen, as in the Prayer Book'],
    ['Evening Prayer', 'evening_prayer', 'The examen at Evening Prayer'],
    ['Compline', 'compline', 'The examen at Compline'],
    [
      'Evening Prayer and Compline',
      'both',
      'The examen at both Evening Prayer and Compline',
    ],
  ],
};

// Shown inside Daily Examen, each under its office.
const CONFESSION_SETTINGS = {
  evening_prayer_examen_confession:
    'Confession after the examen at Evening Prayer',
  compline_examen_confession: 'Confession after the examen at Compline',
};
const CONFESSION_OPTIONS = [
  ['Include', 'on', 'The examen, then the Confession of Sin'],
  ['Leave out', 'off', 'The examen in place of the Confession of Sin'],
];

// The module each office's confession comes in, by the server's name for it.
const CONFESSION = {
  evening_prayer: 'Confession of Sin',
  compline: 'Confession',
};

export function serverHasExamen(available) {
  return (available || []).some(
    (s) => s.name === NAME && !s.uuid?.startsWith('test-site-')
  );
}

/*
  The available settings with Daily Examen added below Absolution Style.
  Call it after withLectionarySettings, so the lectionary stand-in's share
  link order stays as it was.
*/
export function withExamenSetting(available) {
  if (!Array.isArray(available) || serverHasExamen(available)) {
    return available;
  }
  const absolution = available.find((s) => s.name === 'absolution');
  if (!absolution) return available;
  const stringOrder = Math.max(
    ...available.map((s) => s.setting_string_order || 0)
  );
  const setting = {
    ...absolution,
    uuid: `test-site-${NAME}`,
    name: NAME,
    title: SETTING.title,
    description: SETTING.description,
    order: absolution.order,
    // Appended, so older share links still read.
    setting_string_order: stringOrder + 1,
    ui_category: 'Prayer',
    ui_priority: 205,
    ui_keywords: [
      'examen',
      'evening prayer',
      'compline',
      'confession',
      'examination of conscience',
    ],
    ui_help_short: null,
    options: SETTING.options.map(([optionName, value, description], i) => ({
      uuid: `test-site-${NAME}-${value}`,
      name: optionName,
      description,
      value,
      order: i,
      abbreviation: 'ABCD'[i],
    })),
  };
  const rest = available.filter((s) => s.name !== NAME);
  const index = rest.indexOf(absolution);
  return [...rest.slice(0, index + 1), setting, ...rest.slice(index + 1)];
}

/*
  The available settings with the two that keep or leave out the confession
  after the examen. Call it last, so that share links made before they were
  added still read.
*/
export function withExamenConfessionSettings(available) {
  if (!Array.isArray(available) || serverHasExamen(available)) {
    return available;
  }
  const examen = available.find((s) => s.name === NAME);
  if (!examen) return available;
  const others = available.filter((s) => !CONFESSION_SETTINGS[s.name]);
  const stringOrder = Math.max(
    ...others.map((s) => s.setting_string_order || 0)
  );
  const added = Object.entries(CONFESSION_SETTINGS).map(([name, title], i) => ({
    ...examen,
    uuid: `test-site-${name}`,
    name,
    title,
    description: '',
    setting_string_order: stringOrder + 1 + i,
    ui_priority: examen.ui_priority + 1 + i,
    ui_keywords: ['examen', 'confession'],
    options: CONFESSION_OPTIONS.map(
      ([optionName, value, description], order) => ({
        uuid: `test-site-${name}-${value}`,
        name: optionName,
        description,
        value,
        order,
        abbreviation: 'AB'[order],
      })
    ),
  }));
  return [...others, ...added];
}

// One row of the text file: quoted fields separated by commas.
export function fields(row) {
  const out = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < row.length; i += 1) {
    const char = row[i];
    if (quoted) {
      if (char === '"' && row[i + 1] === '"') {
        field += '"';
        i += 1;
      } else if (char === '"') {
        quoted = false;
      } else {
        field += char;
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === ',') {
      out.push(field.trim());
      field = '';
    } else {
      field += char;
    }
  }
  out.push(field.trim());
  return out;
}

// The examen's lines, as the server's DailyExamen module sends them.
export function examenLines(text = examenText) {
  const rows = text
    .split(/\r?\n/)
    .filter((row) => row.trim())
    .map(fields);
  const lines = [
    ['Daily Examen', 'heading'],
    ...rows.map(([content, lineType, , , before, after]) => [
      content.trim(),
      lineType || 'congregation',
      Number(before) || null,
      Number(after) || null,
    ]),
  ];
  return lines.map(([content, lineType, before, after], index) => ({
    content,
    line_type: lineType,
    indented: false,
    preface: null,
    extra_space_before: false,
    audio_heading_content: null,
    silence_before: before ?? null,
    silence_after: after ?? null,
    id: `dailyexamen_${index}_test-site`,
  }));
}

export function usesExamen(settings, office) {
  const choice = settings?.[NAME] || 'off';
  return choice === 'both' || choice === office;
}

/*
  Evening Prayer's or Compline's modules with the examen before the
  confession, or in its place if the reader leaves that out there, when the reader chose it and the server can't do it; otherwise
  null.
*/
export function withDailyExamen(modules, { office, settings, available }) {
  if (serverHasExamen(available) || !Array.isArray(modules)) return null;
  const confession = CONFESSION[office];
  if (!confession || !usesExamen(settings, office)) return null;
  const index = modules.findIndex((m) => m?.name === confession);
  if (index === -1) return null;
  const leftOut = settings[`${office}_examen_confession`] === 'off';
  return [
    ...modules.slice(0, index),
    { name: 'Daily Examen', lines: examenLines() },
    ...modules.slice(leftOut ? index + 1 : index),
  ];
}
