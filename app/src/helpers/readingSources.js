/*
  Where the psalms and lessons come from: the lectionary, with its year and day.
  The server gives each its `source` (site/office/reading_sources.py): on the
  line of its heading in an office (components/ReadingSource.vue), and in each
  format on the Readings page, which says it once at the top.
*/
const NAMES = [
  'BCP 2019 Daily Office Lectionary',
  'BCP 2019 Sunday, Holy Day, and Commemoration Lectionary',
];
// Why the 1979 lectionary's Evening Prayer has a lesson of the other year.
export const OTHER_YEAR_RULE =
  'The 1979 lectionary gives three lessons a day in each year, but Morning and Evening Prayer with two lessons each need four. So Evening Prayer takes its first lesson, from the Old Testament, from the other year (1979 Prayer Book, p. 934).';
const OTHER_YEAR_NOTE = / \(at Evening Prayer .*\)$/;

/*
  The sources of a service of the Readings page, for its head: the lectionary,
  the year and day that its lessons are of, and the readings that are of
  others ("The First Lesson: Year Two", as Evening Prayer has by the 1979),
  each with the rule for it, if there is one.
*/
export function serviceSource(service, psalmCycle) {
  const shown = (service?.readings || [])
    .map(({ full }) => full)
    .filter(({ cycle }) => !cycle || String(cycle) === String(psalmCycle))
    .map((format) => ({
      name: format.name,
      source: (format.source || '').replace(OTHER_YEAR_NOTE, ''),
      rule: OTHER_YEAR_NOTE.test(format.source || '') ? OTHER_YEAR_RULE : '',
    }))
    .filter(({ source }) => source);
  // The last lesson is always of the day's own year.
  const main = shown[shown.length - 1]?.source || '';
  const lectionary =
    service?.lectionary || NAMES.find((name) => main.startsWith(name)) || '';
  const within = (source) =>
    lectionary && source.startsWith(lectionary)
      ? source.slice(lectionary.length).replace(/^[,:] /, '')
      : source;
  const day = within(main);
  const ofDay = day.match(/(?:^|: )([^:]*)$/)?.[1];
  const others = shown
    .filter(({ source }) => source !== main)
    .map(({ name, source, rule }) => {
      const own = within(source);
      // The day is the same, so only the year or table is said.
      const short =
        ofDay && own.endsWith(`: ${ofDay}`)
          ? own.slice(0, -ofDay.length - 2)
          : own;
      return { text: `${name}: ${short}`, rule };
    })
    .filter(
      ({ text }, index, list) =>
        list.findIndex((other) => other.text === text) === index
    );
  return { lectionary, day, others };
}
