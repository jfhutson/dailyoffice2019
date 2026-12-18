<template>
  <div class="page midday-supplement">
    <header class="page-header">
      <p class="eyebrow">Alternative Lectionaries</p>
      <h1 class="page-title">Midday Supplement to the 1979 Lectionary</h1>
      <p class="page-lede">
        Readings at Midday Prayer that, beside the 1979 Daily Office Lectionary
        at Morning and Evening Prayer, complete the whole Bible in two years.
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
          lectionary never appoints, or appoints only in the weeks that some
          years skip (the Fifth to Eighth Sundays after the Epiphany and Propers
          1 to 6). Read beside the 1979 lectionary at Morning and Evening
          Prayer, it brings you through the entire Bible in two years.
        </p>
      </section>

      <section>
        <h2 class="section-title">How it is arranged</h2>
        <ul>
          <li>
            The readings are appointed from Monday to Saturday in the weeks that
            every year reaches. Like the 1979 lectionary, they are keyed to the
            weeks of the church year and so move with Easter.
          </li>
          <li>
            Year One begins on the First Sunday of Advent before an odd-numbered
            year, and Year Two before an even-numbered year, as in the 1979
            lectionary.
          </li>
          <li>
            A few verses that the lectionary skips beside one of its lessons are
            read with that lesson's verses as one continuous passage.
          </li>
          <li>
            On Sundays, and on the few days without a supplementary reading,
            Midday Prayer keeps one of its own three short passages, divided
            across the week as the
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
          Alternative Lectionaries and choose the Midday Supplement to the 1979
          Lectionary for the Midday Prayer Lectionary. It is meant to be read
          with the 1979 lectionary chosen for Morning and Evening Prayer.
        </p>
      </section>

      <section v-for="year in years" :key="year.key" class="year">
        <h2 class="section-title">{{ year.title }}</h2>
        <div v-for="week in year.weeks" :key="week.name" class="week">
          <h3 class="week__name">{{ week.name }}</h3>
          <dl class="week__days">
            <template v-for="day in week.days" :key="day.day">
              <dt>{{ day.day }}</dt>
              <dd>{{ day.passages.join('; ') }}</dd>
            </template>
          </dl>
        </div>
      </section>
    </div>

    <div class="divider">
      <Ornament glyph="v" />
    </div>
  </div>
</template>

<script setup>
import middayData from '../../../site/office/data/midday_1979.json';

/*
  The readings of the Midday supplement to the 1979 Daily Office Lectionary
  (site/office/data/midday_1979.json, read by office/lectionary_1979.py
  midday), by year and week. Linked from the Midday Prayer Lectionary setting.
*/
function byWeek(entries) {
  const weeks = [];
  for (const entry of entries) {
    let week = weeks[weeks.length - 1];
    if (!week || week.name !== entry.week) {
      week = { name: entry.week, days: [] };
      weeks.push(week);
    }
    week.days.push({ day: entry.day, passages: entry.passages });
  }
  return weeks;
}

const years = [
  { key: 'year_one', title: 'Year One', weeks: byWeek(middayData.year_one) },
  { key: 'year_two', title: 'Year Two', weeks: byWeek(middayData.year_two) },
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
  margin-top: var(--space-4);
  break-inside: avoid;
}

.week__name {
  font-variant-caps: all-small-caps;
  letter-spacing: 0.04em;
  color: var(--ink-soft);
}

.week__days {
  display: grid;
  grid-template-columns: max-content 1fr;
  column-gap: var(--space-4);
  row-gap: var(--space-1);
  margin-top: var(--space-1);
}

.week__days dt {
  font-style: italic;
  color: var(--ink-soft);
}

.week__days dd {
  margin: 0;
  overflow-wrap: break-word;
}
</style>
