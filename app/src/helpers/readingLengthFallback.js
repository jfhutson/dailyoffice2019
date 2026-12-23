/*
  TEST SITE ONLY. The live server shortens the lessons of Morning and Evening
  Prayer together (reading_length "full" or "abbreviated"), not of one alone
  (site/office/migrations/0041_reading_length_by_office.py). Until it does,
  this adds the two choices to its settings and asks for each office with the
  one of the server's own values that suits it.

  It also puts right the lessons of the Eucharist on Sundays and holy days
  (the "mass-readings" lectionary), where the live server gives the short ones
  for "full" and the long ones for "abbreviated", and sometimes the psalm for
  the second lesson. The audio, made by the live server, keeps its own.
*/
const NAME = 'reading_length';
// As site/office/migrations/0041_reading_length_by_office.py.
const DESCRIPTION =
  'Read the lessons in full, or in the suggested abbreviations, where there are any, at Morning Prayer, Evening Prayer, or both.';
const OPTIONS = [
  ['Morning Prayer', 'morning_prayer'],
  ['Evening Prayer', 'evening_prayer'],
];
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LESSON = /^(First|Second|Third) Reading$/;

export function serverHasOfficeLengths(available) {
  return (available || []).some(
    ({ name, options }) =>
      name === NAME &&
      options.some(
        ({ value, uuid }) =>
          value === OPTIONS[0][1] && !uuid?.startsWith('test-site-')
      )
  );
}

export function withReadingLengthOptions(available) {
  if (!Array.isArray(available)) return available;
  return available.map((setting) => {
    if (
      setting.name !== NAME ||
      setting.options.some(({ value }) => value === OPTIONS[0][1])
    )
      return setting;
    const used = setting.options.map(({ abbreviation }) => abbreviation);
    const free = [...LETTERS].filter((letter) => !used.includes(letter));
    return {
      ...setting,
      description: DESCRIPTION,
      options: [
        ...setting.options,
        ...OPTIONS.map(([title, value], i) => ({
          uuid: `test-site-${NAME}-${value}`,
          name: `Abbreviated at ${title}`,
          description: `Suggested abbreviations, when available, at ${title} alone.`,
          value,
          order: setting.options.length + i,
          abbreviation: free[i],
        })),
      ],
    };
  });
}

// The settings with the length for this office as the live server takes it.
export function withOfficeLength(settings, office) {
  const length = settings?.[NAME];
  if (!OPTIONS.some(([, value]) => value === length)) return settings;
  return { ...settings, [NAME]: length === office ? 'abbreviated' : 'full' };
}

const citation = (module) =>
  module?.lines.find(({ line_type }) => line_type === 'subheading')?.content;
const size = (module) =>
  module.lines.reduce((sum, { content }) => sum + (content || '').length, 0);

/*
  An office's data with the Eucharist's lessons of the length chosen.
  officeUrl(date, changedSettings) is its address with other settings.
*/
export async function withEucharistLessons(
  data,
  { office, date, settings: chosen, available, get, officeUrl }
) {
  const settings = withOfficeLength(chosen, office);
  const feast = data?.modules?.some(
    ({ name, lines }) => name === 'Third Reading' && lines?.length
  );
  if (
    !feast ||
    settings?.lectionary !== 'mass-readings' ||
    !['morning_prayer', 'evening_prayer'].includes(office) ||
    serverHasOfficeLengths(available)
  )
    return data;
  const shorter = settings[NAME] === 'abbreviated';
  let other;
  try {
    const url = officeUrl(date, { [NAME]: shorter ? 'full' : 'abbreviated' });
    other = (await get(url)).data.modules;
  } catch {
    return data;
  }
  const isPsalm = (module) => /^Psalm/.test(citation(module) || '');
  const pick = (module) => {
    const alternative =
      LESSON.test(module.name) &&
      other.find(({ name }) => name === module.name);
    if (!alternative || isPsalm(alternative)) return module;
    if (isPsalm(module)) return alternative;
    const better = shorter
      ? size(alternative) < size(module)
      : size(alternative) > size(module);
    return better ? alternative : module;
  };
  return { ...data, modules: data.modules.map(pick) };
}
