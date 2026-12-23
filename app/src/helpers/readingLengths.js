/*
  The length of the readings at every service, in one row of the Settings page
  =============================================================================
  The API has two settings for it: reading_length for Morning and Evening
  Prayer, and family_readings for Family Prayer. The page shows them together,
  with one checkbox for each service, and saves each choice to its own setting.
  The value of the joined setting is the services checked ("morning_prayer-
  family_prayer"), or "off" (MULTI_CHOICE_SETTINGS in settingsUiMetadata.js).
*/
import { settingBoxes } from '@/helpers/settingsUiMetadata';

const SERVICES = [
  [
    'morning_prayer',
    'Morning Prayer',
    'The suggested abbreviations of the lessons, where there are any.',
  ],
  [
    'evening_prayer',
    'Evening Prayer',
    'The suggested abbreviations of the lessons, where there are any.',
  ],
  [
    'family_prayer',
    'Family Prayer',
    'A verse or two for the time of day, in place of one of the day’s lessons.',
  ],
];

const joinedValue = (length, family) =>
  [
    ...settingBoxes('reading_length', length),
    ...(family === 'long' ? [] : ['family_prayer']),
  ].join('-') || 'off';

function savedValues(value) {
  const boxes = settingBoxes('reading_lengths', value);
  const office = boxes.filter((box) => box !== 'family_prayer');
  return {
    reading_length: ['full', office[0], 'abbreviated'][office.length],
    family_readings: boxes.includes('family_prayer') ? 'brief' : 'long',
  };
}

function summary(names) {
  if (!names.length) return 'Full';
  if (names.length === SERVICES.length) return 'Shorter at every service';
  return `Shorter at ${names.join(' and ')}`;
}

// A choice for each set of services: those of one service are the checkboxes.
function options(familyOnly) {
  return SERVICES.reduce(
    (sets, service) => [...sets, ...sets.map((set) => [...set, service])],
    [[]]
  ).map((set) => ({
    value: set.map(([value]) => value).join('-') || 'off',
    name: set.length === 1 ? set[0][1] : '',
    description: set.length === 1 ? set[0][2] : '',
    summary: summary(set.map(([, name]) => name)),
    hidden: familyOnly && set[0]?.[0] !== 'family_prayer',
  }));
}

/*
  The settings with those two joined, when both are there and the server can
  shorten one office alone. `values` are the reader's; `save` takes the new
  values of the two settings. With familyOnly, only that checkbox shows.
*/
export function withReadingLengths(settings, { values, save, familyOnly }) {
  const length = settings.find(({ name }) => name === 'reading_length');
  const family = settings.find(({ name }) => name === 'family_readings');
  if (
    !family ||
    !length?.options?.some(({ value }) => value === 'morning_prayer')
  )
    return settings;
  const valueOf = (setting) =>
    values?.[setting.name] ?? setting.active ?? setting.options[0].value;
  const joined = {
    ...length,
    name: 'reading_lengths',
    uuid: 'reading_lengths',
    services: [...length.services, ...family.services],
    description:
      'Choose each service whose readings you want shorter; the others are read in full. The readings the Prayer Book prints in Midday Prayer and Compline are short already.',
    keywords: [...length.keywords, ...family.keywords, 'brief', 'shorter'],
    options: options(familyOnly),
    active: joinedValue(valueOf(length), valueOf(family)),
    defaultValue: joinedValue(length.options[0].value, family.options[0].value),
    joins: savedValues,
    persist: (value) => save(savedValues(value)),
  };
  return settings.flatMap((setting) =>
    setting === length ? [joined] : setting === family ? [] : [setting]
  );
}
