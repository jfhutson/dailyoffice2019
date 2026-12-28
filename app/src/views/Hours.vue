<template>
  <div class="page hours-page">
    <header class="page-header">
      <p class="eyebrow">Hours of Prayer</p>
      <h1 class="page-title">The Eight Hours</h1>
      <p class="page-lede">
        Where the eight hours on this site come from, and how they compare with
        the older ways of praying the office.
      </p>
    </header>

    <div class="hours-text">
      <section>
        <h2>Are they in the Prayer Book?</h2>
        <p>
          No. The <cite>Book of Common Prayer</cite> (2019) has four daily
          offices: Morning Prayer, Midday Prayer, Evening Prayer and Compline.
          It calls Morning and Evening Prayer “the established rites (offices)”
          by which God’s people read the whole of Scripture, confess their sins
          and praise God each day.
        </p>
        <p>
          The eight hours are an arrangement made for this site. They divide
          those four offices into the hours that came before them, and add
          psalms, a few short lessons and three collects. The added texts are
          from Scripture and the Prayer Book.
        </p>
        <p>
          Matins and Lauds together are the whole of Morning Prayer. Vespers and
          Compline together have all of Evening Prayer. So if you can’t pray all
          eight, those four still give you the Prayer Book’s two chief offices.
        </p>
      </section>

      <section>
        <h2>From eight hours to two</h2>
        <p>
          Christians prayed at fixed hours from early on. The Acts of the
          Apostles mentions the third, sixth and ninth hours of the day (2:15,
          10:9, 3:1). Morning and evening services came first; Terce, Sext and
          None became public services toward the end of the fourth century, at
          first only in monastic communities, and Prime and Compline followed.
        </p>
        <p>
          In the sixth century the Rule of St. Benedict set out a night office
          and seven hours of the day, after two verses of Psalm 119: “Seven
          times a day do I praise you” and “At midnight I will rise to give you
          thanks”. Cathedrals and parish churches had a similar pattern. In
          England the best known was the Use of Sarum, from Salisbury.
        </p>
        <p>
          By the sixteenth century this had become hard to follow. In the
          preface to the first Prayer Book (1549), Thomas Cranmer complained
          that a few psalms were said daily and the rest left out, that books of
          the Bible were begun and never finished, and that the rules were many
          and hard. He made two services in English out of the old hours, for
          the whole Church and not only the clergy:
        </p>
        <dl class="hours-origins">
          <div>
            <dt>Morning Prayer</dt>
            <dd>
              From Matins, the Venite, the psalms in course, the long lessons
              and the Te Deum. From Lauds, the Benedictus and the Collect for
              Peace. From Prime, the Collect for Grace.
            </dd>
          </div>
          <div>
            <dt>Evening Prayer</dt>
            <dd>
              From Vespers, the psalms in course, the Magnificat and the Collect
              for Peace. From Compline, the Nunc Dimittis and the Collect for
              Aid against Perils.
            </dd>
          </div>
        </dl>
        <p>
          Terce, Sext and None had no place in it. Later Prayer Books brought
          back prayers for midday and Compline, as the 2019 book does.
        </p>
      </section>

      <section>
        <h2>How each hour is made</h2>
        <p>
          This site divides the offices again, mostly along the same seams. The
          time is when Pray opens each hour; you can pray any of them at any
          time.
        </p>
        <dl class="hours-list">
          <div v-for="hour in hours" :key="hour.name">
            <dt>
              <UiIcon :name="hour.icon" />
              {{ hour.text }}
              <span class="hours-list__time">from {{ hour.from }}</span>
            </dt>
            <dd>
              <span class="hours-list__old">{{ hour.old }}</span>
              {{ hour.made }}
            </dd>
          </div>
        </dl>
      </section>

      <section>
        <h2>The psalms of the day hours</h2>
        <p>
          Prime, Terce, Sext and None have the psalms that St. Benedict gave
          them (chapter 18 of the Rule). In the numbering of our Bibles and the
          Prayer Book, they are:
        </p>
        <table class="hours-psalms">
          <caption>
            Prime
          </caption>
          <tbody>
            <tr v-for="{ day, psalms } in prime" :key="day">
              <th scope="row">{{ day }}</th>
              <td>{{ psalms }}</td>
            </tr>
          </tbody>
        </table>
        <table class="hours-psalms">
          <caption>
            Terce, Sext and None
          </caption>
          <thead>
            <tr>
              <td></td>
              <th scope="col">Sunday</th>
              <th scope="col">Monday</th>
              <th scope="col">Other days</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="{ text, psalms } in littleHours" :key="text">
              <th scope="row">{{ text }}</th>
              <td v-for="each in psalms" :key="each">{{ each }}</td>
            </tr>
          </tbody>
        </table>
        <p>
          The Prayer Book leaves room for this: for Midday Prayer it suggests,
          besides the psalms it prints, “one or more sections of Psalm 119, or a
          selection from Psalms 120 through 133”.
        </p>
      </section>

      <section>
        <h2>What is different from the older hours</h2>
        <ul>
          <li>
            <strong>The Psalter.</strong> St. Benedict had all 150 psalms sung
            every week, with twelve at the night office. Here Matins and Vespers
            keep the psalms of Morning and Evening Prayer, on the cycle you
            choose in Settings, so they are much shorter. The psalms of the
            other hours are said besides.
          </li>
          <li>
            <strong>Psalm 119.</strong> St. Benedict spread it over Sunday and
            Monday, as here. The English hours before the Reformation were
            different: Terce, Sext and None each had six of its sections, the
            same ones every day.
          </li>
          <li>
            <strong>Lauds.</strong> It keeps Psalms 148, 149 and 150, the
            “psalms of praise” said there every day. St. Benedict also had
            Psalms 67 and 51, two more that changed with the day, and an Old
            Testament canticle.
          </li>
          <li>
            <strong>The lessons.</strong> In the older office the long lessons
            were read at night, and the other hours had only a verse or so of
            Scripture. Here Lauds and Vespers have the full lessons of Morning
            and Evening Prayer.
          </li>
          <li>
            <strong>Vespers.</strong> The Confession and the Nunc Dimittis are
            left to Compline, so that they aren’t said twice. In place of the
            Nunc Dimittis is Psalm 67, Deus misereatur, which the 1662 Prayer
            Book gives as an alternative to it.
          </li>
          <li>
            <strong>The Confession.</strong> It opens Matins because it opens
            Morning Prayer, where it has stood since 1552. Before that, a
            confession was said at Prime and Compline.
          </li>
          <li>
            <strong>The music.</strong> There are no antiphons or responsories.
            Each hour has its own hymn, in English from the Sarum books, if you
            turn on Office hymns under Additional Readings and Hymns in
            Settings.
          </li>
        </ul>
      </section>

      <section>
        <h2>The hours today</h2>
        <p>
          There has never been only one way to pray them. Many Benedictine
          houses still follow the Rule, or an arrangement based on it. In the
          Roman Catholic Church, the Second Vatican Council made Lauds and
          Vespers the chief hours, let Matins be said at any time of day, ended
          Prime, and allowed those who don’t pray in choir to choose one of
          Terce, Sext and None.
        </p>
        <p>
          St. Benedict himself said that anyone displeased with his order of the
          psalms “should arrange them otherwise, in whatever way he considers
          better”, so long as the whole Psalter was sung every week.
        </p>
        <p>
          <router-link to="/settings">Choose the eight hours</router-link> in
          Settings, or
          <router-link to="/matins">begin with Matins</router-link>.
        </p>
      </section>

      <section class="hours-sources">
        <h2>Sources</h2>
        <ul>
          <li v-for="source in SOURCES" :key="source.url">
            <a :href="source.url" target="_blank" rel="noopener noreferrer">{{
              source.title
            }}</a
            >{{ source.part }}
          </li>
        </ul>
      </section>
    </div>

    <div class="divider">
      <Ornament glyph="v" />
    </div>
  </div>
</template>

<script setup>
/*
  How the eight hours (helpers/hours.js) were made, and how they compare with
  the older offices. The setting Hours of Prayer links here. The times and
  psalms come from the helper, so they can't differ from what is prayed.
*/
import { HOURS, hourAt, hourPsalms } from '@/helpers/hours';

const ABOUT = {
  matins: {
    old: 'The night office, about 2 a.m. in St. Benedict’s Rule.',
    made: 'Morning Prayer from its beginning through the first lesson and canticle.',
  },
  lauds: {
    old: 'Daybreak.',
    made: 'Psalms 148, 149 and 150, then the rest of Morning Prayer, from the second lesson to the end.',
  },
  prime: {
    old: 'The first hour, about 6 a.m.',
    made: 'The order of Midday Prayer, with St. Benedict’s psalms, a lesson from Lamentations 3 and the Collect for Grace, which was Prime’s before it was Morning Prayer’s.',
  },
  terce: {
    old: 'The third hour, 9 a.m., when the Holy Spirit came at Pentecost.',
    made: 'The order of Midday Prayer, with St. Benedict’s psalms, a lesson from Acts 2 and a collect asking for the Spirit’s guidance (Proper 19).',
  },
  sext: {
    old: 'The sixth hour, noon, when Jesus hung upon the Cross.',
    made: 'Midday Prayer, with St. Benedict’s psalms.',
  },
  none: {
    old: 'The ninth hour, 3 p.m., when Jesus died.',
    made: 'The order of Midday Prayer, with St. Benedict’s psalms, a lesson from Mark 15 or Acts 3 and the Collect of Good Friday.',
  },
  vespers: {
    old: 'Sunset.',
    made: 'Evening Prayer, without the Confession, and with Psalm 67 in place of the Nunc Dimittis.',
  },
  compline: {
    old: 'Before bed.',
    made: 'Compline as the Prayer Book has it.',
  },
};

const CLOCK = Array.from({ length: 24 }, (_, hour) => hour);
// Compline runs past midnight, so an hour begins where the one before it ends.
const beginning = (name) =>
  CLOCK.find(
    (hour) => hourAt(hour) === name && hourAt((hour + 23) % 24) !== name
  );
const clock = (hour) =>
  hour === 12 ? 'noon' : `${hour % 12} ${hour < 12 ? 'a.m.' : 'p.m.'}`;

const hours = HOURS.map(({ name, text, icon }) => ({
  name,
  text,
  icon,
  from: clock(beginning(name)),
  ...ABOUT[name],
}));

const listed = (hour, weekday) =>
  hourPsalms(hour, weekday).join(', ').replace(/-/g, '–');
const prime = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
].map((day, weekday) => ({ day, psalms: listed('prime', weekday) }));
const littleHours = HOURS.filter(({ name }) =>
  ['terce', 'sext', 'none'].includes(name)
).map(({ name, text }) => ({
  text,
  psalms: [0, 1, 2].map((weekday) => listed(name, weekday)),
}));

const SOURCES = [
  {
    title: 'The Book of Common Prayer (2019)',
    url: 'https://bcp2019.anglicanchurch.net/index.php/downloads/',
    part: ', “Concerning the Divine Service of the Church” and the directions for the daily offices.',
  },
  {
    title: 'St. Benedict’s Rule for Monasteries',
    url: 'https://www.gutenberg.org/ebooks/50040',
    part: ', translated by Leonard J. Doyle, chapters 8 to 18.',
  },
  {
    title: 'The preface to the Book of Common Prayer (1549)',
    url: 'http://justus.anglican.org/resources/bcp/1549/front_matter_1549.htm',
    part: '.',
  },
  {
    title: 'A New History of the Book of Common Prayer',
    url: 'http://justus.anglican.org/resources/bcp/Procter&Frere/ch10.htm',
    part: ', by Francis Procter and Walter Howard Frere, chapter 10.',
  },
  {
    title: 'Sacrosanctum Concilium',
    url: 'https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19631204_sacrosanctum-concilium_en.html',
    part: ', the Second Vatican Council on the liturgy (1963), sections 88 and 89.',
  },
];
</script>

<style scoped>
.hours-text {
  font-family: var(--font-reading);
  font-size: max(
    17px,
    calc(var(--main-font-size) * var(--reading-scale) * 0.8)
  );
  line-height: 1.6;
  color: var(--ink);
  overflow-wrap: break-word;
}

.hours-text section + section {
  margin-top: 2.2em;
}

.hours-text h2 {
  margin-bottom: 0.6em;
  padding-bottom: 0.35em;
  border-bottom: 1px solid var(--rule);
  font-size: 1.05em;
  font-weight: 400;
  font-variant-caps: all-small-caps;
  letter-spacing: 0.12em;
}

.hours-text p + p,
.hours-text dl,
.hours-text dl + p,
.hours-text table,
.hours-text table + p {
  margin-top: 0.75em;
}

.hours-text strong {
  font-weight: 600;
}

.hours-text ul {
  display: flex;
  flex-direction: column;
  gap: 0.6em;
  padding-left: 1.2em;
  list-style: disc;
}

.hours-text li::marker {
  color: var(--accent);
}

.hours-text dl {
  display: flex;
  flex-direction: column;
  gap: 0.9em;
}

.hours-text dt {
  font-style: italic;
}

.hours-origins {
  padding-left: 1em;
  border-left: 2px solid var(--accent);
}

.hours-list dt {
  display: flex;
  align-items: center;
  gap: 0.4em;
  font-size: 1.08em;
}

.hours-list .ui-icon {
  color: var(--accent);
}

.hours-list__time {
  margin-left: auto;
  font-size: var(--text-sm);
  color: var(--ink-soft);
}

.hours-list__old {
  color: var(--ink-soft);
}

.hours-psalms {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.92em;
  line-height: 1.35;
}

.hours-psalms + .hours-psalms {
  margin-top: 1.4em;
}

.hours-psalms caption {
  padding-bottom: 0.3em;
  text-align: left;
  font-style: italic;
}

.hours-psalms th,
.hours-psalms td {
  padding: 0.35em 0.6em 0.35em 0;
  border-top: 1px solid var(--rule);
  text-align: left;
  vertical-align: top;
  font-weight: 400;
}

.hours-psalms th {
  color: var(--ink-soft);
}

.hours-sources {
  font-size: 0.88em;
}
</style>
