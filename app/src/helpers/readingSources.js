/*
  The names of the lectionaries that psalms and lessons come from, with their
  years and days (as site/office/reading_sources.py). Each psalm or lesson is
  given its `source` where it is built: on the line of its heading in an office
  (components/ReadingSource.vue), and in each format on the Readings page, which
  says it once at the top (serviceSource).
*/
export const OFFICE_2019 = 'BCP 2019 Daily Office Lectionary';
export const EUCHARIST_2019 =
  'BCP 2019 Sunday, Holy Day, and Commemoration Lectionary';
export const OFFICE_1979 = '1979 Daily Office Lectionary';
export const MIDDAY = 'BCP 2019, Midday Prayer';
export const COMPLINE = 'BCP 2019, Compline';
export const CUSTOMARY = 'Saint Aelfric Customary';
const MONTHS = {
  Jan: 'January',
  Feb: 'February',
  Mar: 'March',
  Apr: 'April',
  May: 'May',
  Jun: 'June',
  Jul: 'July',
  Aug: 'August',
  Sep: 'September',
  Oct: 'October',
  Nov: 'November',
  Dec: 'December',
};

export const yearName = (number) => (number === 1 ? 'Year One' : 'Year Two');

export function withDay(source, day) {
  const plain = String(day || '').replace(/<[^>]*>/g, '');
  return plain ? `${source}: ${plain}` : source;
}

// A table's own name for a day: "Thursday, Week of 3 Advent", or "December 29"
// for its "Dec 29".
export function rowName(week, day) {
  const [month, number] = String(day).split(' ');
  if (MONTHS[month] && number) return `${MONTHS[month]} ${number}`;
  return week ? `${day}, ${week}` : '';
}

export const psalterSource = (cycle, dayOfMonth) =>
  String(cycle) === '60'
    ? 'BCP 2019 Psalter, 60-day cycle'
    : `BCP 2019 Psalter, 30-day cycle: day ${dayOfMonth}`;

// With its year, where the lessons are of the three-year cycle: on Sundays,
// and the weekdays after them.
export function eucharistSource(name, rank, yearLetter, commemoration) {
  const threeYears = /BCP|1979/.test(name) && /SUNDAY|FERIA/.test(rank || '');
  return withDay(
    threeYears ? `${name}, Year ${yearLetter}` : name,
    commemoration
  );
}

// An office's lines, with the source on the first heading.
export function sourced(lines, source) {
  const at = lines.findIndex(({ line_type }) => line_type === 'heading');
  return at < 0 ? lines : lines.with(at, { ...lines[at], source });
}

const NAMES = [OFFICE_2019, EUCHARIST_2019];

/*
  The sources of a service of the Readings page, for its head: the lectionary,
  the year and day that its lessons are of, and the readings that are of
  others ("The First Lesson: Year Two", as Evening Prayer has by the 1979).
*/
export function serviceSource(service, psalmCycle) {
  const shown = (service?.readings || [])
    .map(({ full }) => full)
    .filter(({ cycle }) => !cycle || String(cycle) === String(psalmCycle))
    // The note on a lesson of the other year: "(at Evening Prayer ...)".
    .map((format) => ({
      name: format.name,
      source: (format.source || '').replace(/ \(at .*\)$/, ''),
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
    .map(({ name, source }) => {
      const own = within(source);
      // The day is the same, so only the year or table is said.
      const short =
        ofDay && own.endsWith(`: ${ofDay}`)
          ? own.slice(0, -ofDay.length - 2)
          : own;
      return `${name}: ${short}`;
    });
  return { lectionary, day, others: [...new Set(others)] };
}
