/*
  TEST SITE ONLY. The Saint Aelfric Customary's readings at Midday Prayer are a
  server feature (site/office/midday_readings.py), but the test site talks to
  the live server, which doesn't have them yet. Until it does, this gives
  lectionary1979Fallback.js the Customary's division of the three short
  passages across the week and its Supplemental Lectionary, as the server
  would. https://saint-aelfric-customary.org/customary-midday-prayer/
*/
import aelfricData from '../../../site/office/data/midday_aelfric.json';
import { easter } from './middayPsalmsFallback';

// The three short passages printed in Midday Prayer (MiddayScripture).
export const SHORT_PASSAGES = {
  john: {
    sentence:
      'Jesus said, “Now is the judgment of this world; now will the ruler of this world be cast out. And I, when I am lifted up from the earth, will draw all people to myself.”',
    traditional:
      'Jesus said, “Now is the judgment of this world: now shall the prince of this world be cast out. And I, if I be lifted up from the earth, will draw all men unto me.”',
    citation: 'JOHN 12:31-32',
  },
  corinthians: {
    sentence:
      'If anyone is in Christ, he is a new creation. The old has passed away; behold, the new has come. All this is from God, who through Christ reconciled us to himself and gave us the ministry of reconciliation.',
    traditional:
      'If any man be in Christ, he is a new creature: old things are passed away; behold, all things are become new. And all things are of God, who hath reconciled us to himself by Jesus Christ, and hath given to us the ministry of reconciliation.',
    citation: '2 CORINTHIANS 5:17-18',
  },
  malachi: {
    sentence:
      'From the rising of the sun to its setting my name will be great among the nations, and in every place incense will be offered to my name, and a pure offering. For my name will be great among the nations, says the Lord of Hosts.',
    traditional:
      'From the rising of the sun even unto the going down of the same my name shall be great among the Gentiles; and in every place incense shall be offered unto my name, and a pure offering: for my name shall be great among the heathen, saith the Lord of hosts.',
    citation: 'MALACHI 1:11',
  },
};

// Days from Easter (midday_readings.MOVEABLE).
const MOVEABLE = {
  ash_wednesday: -46,
  holy_monday: -6,
  holy_tuesday: -5,
  holy_wednesday: -4,
  maundy_thursday: -3,
  good_friday: -2,
  holy_saturday: -1,
  easter_day: 0,
  ascension_day: 39,
  pentecost: 49,
  pentecost_monday: 50,
  pentecost_tuesday: 51,
};

const asDate = (day) => {
  if (typeof day !== 'string') return day;
  const [y, m, d] = day.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};

// The short passage by the Customary's division: Saturday and Sunday John,
// Monday to Wednesday 2 Corinthians, Thursday and Friday Malachi.
export function aelfricPassage(day) {
  const weekday = asDate(day).getUTCDay();
  if (weekday === 0 || weekday === 6) return 'john';
  return weekday <= 3 ? 'corinthians' : 'malachi';
}

// The Supplemental Lectionary's passages for a date ("YYYY-MM-DD" or a UTC Date), or [].
export function aelfricSupplement(day) {
  const date = asDate(day);
  const offset = Math.round((date - easter(date.getUTCFullYear())) / 86400000);
  for (const [name, days] of Object.entries(MOVEABLE)) {
    if (days === offset) return [aelfricData.moveable[name].passage];
  }
  const key = `${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(
    date.getUTCDate()
  ).padStart(2, '0')}`;
  const entry = aelfricData.dates[key];
  return entry ? [entry.passage] : [];
}
