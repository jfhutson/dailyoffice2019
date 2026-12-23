/*
  TEST SITE ONLY. The Gloria Patri setting is a server feature
  (site/office/gloria_patri.py), but the test site talks to the live server,
  which doesn't have it yet. Until it does, this adds the setting in the app
  and, with "After each psalm", repeats the Gloria the server sends after the
  last psalm. The office audio, made by the live server, says it once.
*/
const NAME = 'gloria_patri';
// Shown right below this setting.
const AFTER = 'psalm_style';
const OFFICES = [
  'morning_prayer',
  'midday_prayer',
  'evening_prayer',
  'compline',
];
// As site/office/migrations/0040_gloria_patri.py.
const DESCRIPTION =
  'Where to say the Gloria Patri (“Glory be to the Father…”) in the psalms of Morning, Midday and Evening Prayer and Compline.';
const OPTIONS = [
  ['After the last psalm', 'last', 'Once, when all the psalms have been read'],
  [
    'After each psalm',
    'each',
    'After every psalm, and after each section of Psalm 119, as in the <a href="https://saint-aelfric-customary.org/table-of-contents/" target="_blank" rel="noopener noreferrer">Saint Aelfric Customary</a>',
  ],
];
const GLORIA = /^(Glory be to the Father|Gloria al Padre|但願榮耀歸於聖父)/;

export function serverHasGloriaPatri(available) {
  return (available || []).some(
    ({ name, uuid }) => name === NAME && !uuid?.startsWith('test-site-')
  );
}

// Call it after the other stand-ins, so their share link order stays as it was.
export function withGloriaPatriSetting(available) {
  if (!Array.isArray(available)) return available;
  const after = available.findIndex(({ name }) => name === AFTER);
  if (after < 0 || available.some(({ name }) => name === NAME))
    return available;
  const setting = {
    ...available[after],
    uuid: `test-site-${NAME}`,
    name: NAME,
    title: 'Gloria Patri',
    description: DESCRIPTION,
    setting_string_order:
      Math.max(...available.map((s) => s.setting_string_order || 0)) + 1,
    ui_category: 'Readings',
    ui_priority: 14,
    ui_keywords: ['psalms', 'doxology', 'glory be'],
    ui_help_short: null,
    options: OPTIONS.map(([name, value, description], i) => ({
      uuid: `test-site-${NAME}-${value}`,
      name,
      description,
      value,
      order: i,
      abbreviation: 'AB'[i],
    })),
  };
  return available.toSpliced(after + 1, 0, setting);
}

const type = (line) => String(line?.line_type || '').trim();

// As after_each_psalm in site/office/gloria_patri.py.
export function withGloriaAfterEachPsalm(lines, gloria) {
  const out = [];
  let verses = false;
  for (const line of lines) {
    const t = type(line);
    if (t === 'heading' || (t === 'subheading' && verses)) {
      if (verses) out.push(...gloria);
      verses = false;
    } else if (['congregation', 'leader'].includes(t)) {
      verses = true;
    }
    out.push(line);
  }
  return [...out, ...gloria];
}

// The office's modules with the Gloria after each psalm, or null when nothing changes.
export function withGloriaPatri(modules, { office, settings, available }) {
  if (
    settings?.[NAME] !== 'each' ||
    !Array.isArray(modules) ||
    !OFFICES.includes(office) ||
    serverHasGloriaPatri(available)
  )
    return null;
  return modules.map((module) => {
    if (module.name !== 'Psalms') return module;
    const at = module.lines.findLastIndex(({ content }) =>
      GLORIA.test(String(content || '').trim())
    );
    if (at < 1) return module;
    const spaced = type(module.lines[at - 1]) === 'spacer';
    const gloria = module.lines.slice(at);
    return {
      ...module,
      lines: withGloriaAfterEachPsalm(
        module.lines.slice(0, spaced ? at - 1 : at),
        [{ content: '', line_type: 'spacer' }, ...gloria]
      ),
    };
  });
}
