/*
  TEST SITE ONLY. Puts right the lessons of the Eucharist on Sundays and holy
  days (the "mass-readings" lectionary), where the live server gives the short
  ones for reading_length "full" and the long ones for "abbreviated", and
  sometimes the psalm for the second lesson. Fixed in get_mass_reading
  (site/office/api/views/index.py); once the live server has that, this finds
  nothing to change and can go. The audio, made by the live server, keeps the
  lessons it had.
*/
import { sourced } from './readingSources';

const NAME = 'reading_length';
const LESSON = /^(First|Second|Third) Reading$/;

// Settings saved while the test site offered a length for one office alone.
export function migratedReadingLength(settings) {
  if (!['morning_prayer', 'evening_prayer'].includes(settings?.[NAME]))
    return null;
  return { ...settings, [NAME]: 'abbreviated' };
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
  { office, date, settings, get, officeUrl }
) {
  const feast = data?.modules?.some(
    ({ name, lines }) => name === 'Third Reading' && lines?.length
  );
  if (
    !feast ||
    settings?.lectionary !== 'mass-readings' ||
    !['morning_prayer', 'evening_prayer'].includes(office)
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
    const found =
      LESSON.test(module.name) &&
      other.find(({ name }) => name === module.name);
    if (!found || isPsalm(found)) return module;
    // The same Eucharist's, so of the same source.
    const { source } = module.lines[0] || {};
    const alternative = source
      ? { ...found, lines: sourced(found.lines, source) }
      : found;
    if (isPsalm(module)) return alternative;
    const better = shorter
      ? size(alternative) < size(module)
      : size(alternative) > size(module);
    return better ? alternative : module;
  };
  return { ...data, modules: data.modules.map(pick) };
}
