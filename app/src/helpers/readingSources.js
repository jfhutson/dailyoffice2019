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

// The common that a saint's lessons are from: "Common of a Martyr III (Thomas
// Becket)".
export function commonSource(kind, number, saint) {
  const text = ['Common of', kind, number].filter(Boolean).join(' ');
  return saint ? `${text} (${saint})` : text;
}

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
