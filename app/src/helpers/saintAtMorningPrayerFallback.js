/*
  TEST SITE ONLY. With the Eucharistic lectionary at Morning Prayer, the server
  gives the Readings page the psalm and lessons of a lesser saint there, as the
  Office has them (lesser_saint_service in site/office/api/views/index.py), but
  the live server doesn't yet. Until it does, this takes them from the saint's
  Eucharist in the same answer. The live server would read the weekday's lessons
  aloud, so the service is marked `imitated` and has no audio.
*/
import { isLesserSaint, principal } from './eucharistAtMorningPrayerFallback';
import { chosen } from './lectionary1979Fallback';
import { withLectionaryOf } from './principalLiturgyFallback';

const LESSONS = ['The First Lesson', 'The Second Lesson', 'The Third Lesson'];

const isPsalm = ({ full }) => /^(The|A) (Psalm|Canticle)/.test(full.name);

function eucharistsOf(services, name) {
  return Object.values(services).filter(
    (service) =>
      service.type === 'mass' &&
      (service.name.trim() === name || service.name.startsWith(`${name} (`))
  );
}

/*
  The readings with the lectionary chosen (withReadingsLectionary). `live` is
  the same day with the 2019 lectionary's, which the Office has at the Eucharist
  with every other lectionary but the 1979.
*/
export function withSaintAtMorningPrayer(data, live, { date, settings }) {
  const commemorations = data?.calendarDate?.commemorations || [];
  const { lectionary } =
    withLectionaryOf(settings, 'morning_prayer', date) || {};
  if (
    lectionary !== 'mass-readings' ||
    !data.services ||
    !commemorations.length ||
    commemorations[0].rank.precedence <= 4
  )
    return data;
  const saint = commemorations.find(isLesserSaint);
  const name = saint && `Morning Prayer (${saint.name})`;
  // Once the server has the feature, its own.
  if (!saint || data.services[name]) return data;

  let readings = [];
  let named = null;
  if (chosen(settings, 'mp').startsWith('1979')) {
    const day = new Date(
      Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
    );
    const sets = eucharistsOf(data.services, saint.name);
    const set = principal(saint, { ...sets }, day);
    readings = set.readings || [];
    named = set.lectionary || null;
  }
  if (!readings.length) {
    named = null;
    readings = eucharistsOf(live.services, saint.name).flatMap(
      (service) => service.readings
    );
  }
  // One for each place: of alternatives, the first.
  const places = new Map();
  for (const reading of readings) {
    const { reading_number: number } = reading.full;
    if (!places.has(number)) places.set(number, reading);
  }
  const each = [...places.keys()]
    .sort((a, b) => a - b)
    .map((number) => places.get(number));
  const lessons = each.filter((reading) => !isPsalm(reading)).slice(0, 3);
  if (!lessons.length) return data;

  const placed = (reading, title, number) => ({
    full: { ...reading.full, name: title, reading_number: number },
    abbreviated: {
      ...reading.abbreviated,
      name: title,
      reading_number: number,
    },
  });
  const morning = {
    collects: [],
    traditional_collects: [],
    type: 'daily_office',
    name,
    lectionary: named,
    imitated: true,
    readings: [
      ...each
        .filter(isPsalm)
        .slice(0, 1)
        .map((psalm) => placed(psalm, 'The Psalm', 0)),
      ...lessons.map((lesson, i) => placed(lesson, LESSONS[i], i + 1)),
    ],
  };
  const others = Object.values(data.services).filter(
    (service) =>
      service.type !== 'daily_office' ||
      !service.name.startsWith('Morning Prayer')
  );
  return {
    ...data,
    services: Object.fromEntries(
      [morning, ...others].map((service) => [service.name, service])
    ),
  };
}
