<template>
  <div class="page midday-supplement">
    <header class="page-header">
      <p class="eyebrow">Alternative Lectionaries</p>
      <h1 class="page-title">Midday Supplement to the 1979 Lectionary</h1>
      <p class="page-lede">
        Readings at Midday Prayer that, beside the 1979 Daily Office Lectionary
        at Morning and Evening Prayer, complete the whole Bible in two years,
        shown here beside that lectionary.
      </p>
    </header>

    <div class="prose">
      <section>
        <h2 class="section-title">What it is</h2>
        <p>
          The two-year Daily Office Lectionary of the 1979 Book of Common Prayer
          reads most, but not all, of Scripture. This supplement appoints at
          Midday Prayer every verse of the Old and New Testaments, and of the
          Apocrypha listed in Article VI of the Articles of Religion, that the
          lectionary never appoints, or appoints only on days that some years
          skip. Read beside the 1979 lectionary and its psalms at Morning and
          Evening Prayer, it brings you through the entire Bible in any two
          years in a row.
        </p>
      </section>

      <section>
        <h2 class="section-title">How it is arranged</h2>
        <ul>
          <li>
            The readings are appointed from Monday to Saturday. Like the 1979
            lectionary, they are keyed to the weeks of the church year and so
            move with Easter.
          </li>
          <li>
            Where the lectionary passes over part of a book, Midday Prayer reads
            it as soon afterwards as it can while keeping the days about the
            same length. The books that the lectionary leaves out fill the
            quieter weeks.
          </li>
          <li>
            The weeks of 4 to 8 Epiphany have the same readings as Propers 1 to
            5, because every year keeps one or the other. When a year keeps
            both, the readings are repeated.
          </li>
          <li>
            Year One begins on the First Sunday of Advent before an odd-numbered
            year, and Year Two before an even-numbered year, as in the 1979
            lectionary.
          </li>
          <li>
            Readings begin and end at natural breaks in the text. To allow this,
            there is sometimes a little overlap: where a lesson of the
            lectionary stops or starts in the middle of a paragraph, Midday
            Prayer repeats some of that lesson's verses.
          </li>
          <li>
            The lessons for Morning and Evening Prayer are listed as the Prayer
            Book prints them: Old Testament, Epistle and Gospel. With two
            readings at each Office, the Gospel is read in the evening in Year
            One and in the morning in Year Two, and Evening Prayer begins with
            the Old Testament lesson of the other year.
          </li>
          <li>
            Sundays, and a few days around Christmas and Epiphany, have no
            supplementary reading. There Midday Prayer makes up the lessons of
            the 1979 lectionary that a holy day or its eve displaced at Morning
            and Evening Prayer: up to three on the first such day that follows,
            most often the next Sunday, and any others on the next. Holy days,
            Easter Day, Pentecost and Trinity Sunday are passed over.
          </li>
          <li>
            When there is nothing to make up on those days, Midday Prayer keeps
            one of its own three short passages, divided across the week as the
            <a
              href="https://saint-aelfric-customary.org/customary-midday-prayer/"
              target="_blank"
              rel="noopener noreferrer"
              >Saint Aelfric Customary</a
            >
            directs: John 12:31-32 on Saturday and Sunday, 2 Corinthians 5:17-18
            from Monday to Wednesday, and Malachi 1:11 on Thursday and Friday.
          </li>
        </ul>
      </section>

      <section>
        <h2 class="section-title">Using it</h2>
        <p>
          In <router-link to="/settings">Settings</router-link>, turn on
          Alternative Lectionaries and choose the 1979 lectionary for Morning
          and Evening Prayer. The Midday Supplement to the 1979 Lectionary is
          then among the choices for the Midday Prayer Lectionary.
        </p>
      </section>

      <section v-for="year in years" :key="year.key" class="year">
        <h2 class="section-title">{{ year.title }}</h2>
        <table v-for="week in year.weeks" :key="week.name" class="week">
          <caption>
            {{
              week.name
            }}
          </caption>
          <thead>
            <tr>
              <th scope="col">Day</th>
              <th scope="col">Morning and Evening Prayer</th>
              <th v-if="year.midday" scope="col">Midday Prayer</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="day in week.days" :key="day.key">
              <th scope="row">
                {{ day.day }}
                <span v-if="day.title" class="week__title">{{
                  day.title
                }}</span>
              </th>
              <td>
                <div v-for="line in day.lessons" :key="line">{{ line }}</div>
                <div class="week__psalms">{{ day.psalms }}</div>
              </td>
              <td v-if="year.midday" class="week__midday">
                {{ day.midday }}
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>

    <div class="divider">
      <Ornament glyph="v" />
    </div>
  </div>
</template>

<script setup>
import lectionaryData from '../../../site/office/data/lectionary_1979.json';
import middayData from '../../../site/office/data/midday_1979.json';

/*
  The 1979 Daily Office Lectionary (site/office/data/lectionary_1979.json) and
  its Midday supplement (midday_1979.json, read by office/lectionary_1979.py
  midday), by year and week. Linked from the Midday Prayer Lectionary setting.
*/
// "II Esdras 7:1-16" in the Prayer Book's style, "2 Esdras 7:1–16".
const printed = (citation) =>
  citation
    .replace(/^I{1,3}(?= )/, (numeral) => numeral.length)
    .replace(/-/g, '–');

function lessonLine({
  first,
  altFirst,
  second,
  altSecond,
  third,
  gospel,
  altGospel,
  eveningGospel,
}) {
  // Good Friday has a Gospel for the morning and another for the evening.
  const gospels = eveningGospel
    ? [`${gospel} (morning), ${eveningGospel} (evening)`]
    : [gospel || third, altGospel];
  return [[first, altFirst], [second, altSecond], gospels]
    .map((choices) => choices.filter(Boolean).map(printed).join(' or '))
    .filter(Boolean)
    .join('; ');
}

function lessonLines(lessons) {
  const { morning, evening } = lessons;
  if (!morning && !evening) return [lessonLine(lessons)];
  return [
    morning && `Morning: ${lessonLine(morning)}`,
    evening && `Evening: ${lessonLine(evening)}`,
  ].filter(Boolean);
}

function psalmLine({ psalms, notes = [] }) {
  const offices = [
    psalms.morning && `${psalms.morning.join(', ')} (morning)`,
    psalms.evening && `${psalms.evening.join(', ')} (evening)`,
  ].filter(Boolean);
  return [`Psalms ${offices.join('; ')}.`, ...notes].join(' ');
}

function byWeek(entries, supplement = []) {
  const midday = new Map(
    supplement.map((entry) => [
      `${entry.week}|${entry.day}`,
      entry.passages.map(printed).join('; '),
    ])
  );
  const weeks = [];
  entries.forEach((entry, index) => {
    // Trinity Sunday and its eve belong to no numbered week.
    const name = entry.week || (entry.year ? 'Trinity Sunday' : 'Holy Days');
    let week = weeks[weeks.length - 1];
    if (!week || week.name !== name) {
      week = { name, days: [] };
      weeks.push(week);
    }
    week.days.push({
      key: index,
      day: entry.day,
      title: entry.title,
      lessons: lessonLines(entry.lessons),
      psalms: psalmLine(entry),
      midday: midday.get(`${entry.week}|${entry.day}`),
    });
  });
  return weeks;
}

const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
// From Saint Andrew's Day, as the church year runs; Thanksgiving Day is last.
function churchYearOrder({ day }) {
  if (!day) return Infinity;
  const [month, date] = day.split(' ');
  const order = MONTHS.indexOf(month) * 100 + Number(date);
  return order >= 1030 && month !== 'Oct' ? order - 1200 : order;
}
const holyDays = [...lectionaryData.holy_days].sort(
  (a, b) => churchYearOrder(a) - churchYearOrder(b)
);

const years = [
  {
    key: 'year_one',
    title: 'Year One',
    midday: true,
    weeks: byWeek(lectionaryData.year_one, middayData.year_one),
  },
  {
    key: 'year_two',
    title: 'Year Two',
    midday: true,
    weeks: byWeek(lectionaryData.year_two, middayData.year_two),
  },
  {
    key: 'holy_days',
    title: 'Holy Days',
    midday: false,
    weeks: byWeek(holyDays),
  },
];
</script>

<style scoped>
.prose {
  font-family: var(--font-reading);
  font-size: max(
    17px,
    calc(var(--main-font-size) * var(--reading-scale) * 0.8)
  );
  line-height: 1.6;
  color: var(--ink);
}

section + section {
  margin-top: var(--space-6);
}

.section-title {
  margin-bottom: var(--space-2);
}

p + p {
  margin-top: 0.7em;
}

ul {
  margin: 0.6em 0;
  padding-left: 1.3em;
  list-style: disc;
}

li + li {
  margin-top: 0.4em;
}

.week {
  width: 100%;
  margin-top: var(--space-5);
  border-collapse: collapse;
  text-align: left;
}

.week caption,
.week thead th {
  font-variant-caps: all-small-caps;
  letter-spacing: 0.04em;
  color: var(--ink-soft);
  text-align: left;
}

.week caption {
  font-size: 1.1em;
  color: var(--ink);
}

.week th,
.week td {
  padding: var(--space-2) var(--space-3) var(--space-2) 0;
  border-top: 1px solid var(--rule);
  vertical-align: top;
  overflow-wrap: break-word;
}

.week thead th {
  border-top: 0;
  padding-block: 0;
  font-weight: normal;
}

.week tbody th {
  width: 22%;
  font-weight: normal;
  font-style: italic;
  color: var(--ink-soft);
}

.week__midday {
  width: 32%;
}

.week__title,
.week__psalms {
  display: block;
  font-size: 0.85em;
  color: var(--ink-soft);
}

/* On a phone each day is a block: its name, its lessons, then Midday. */
@media (max-width: 600px) {
  .week thead {
    position: absolute;
    clip-path: inset(50%);
  }

  .week,
  .week caption,
  .week tbody,
  .week tr,
  .week th,
  .week td {
    display: block;
    width: auto;
  }

  .week tr {
    padding-block: var(--space-2);
    border-top: 1px solid var(--rule);
  }

  .week tbody th,
  .week td {
    width: auto;
    padding: 0;
    border-top: 0;
  }

  .week__midday:not(:empty)::before {
    content: 'Midday: ';
    font-style: italic;
    color: var(--ink-soft);
  }
}
</style>
