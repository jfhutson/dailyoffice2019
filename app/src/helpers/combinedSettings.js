/*
  Settings shown together, in one row of the Settings page
  =========================================================
  Each row here opens to a section for each of its settings, in this order and
  under these titles. Every setting keeps its own name and value, so the API
  sees no difference. A setting the server doesn't send is left out, and one
  alone (Family Prayer's, when only its settings are shown) is a row of its own.
*/
import { isSettingChanged, settingLabel } from '@/helpers/settingsUiMetadata';

const COMBINED_SETTINGS = [
  {
    name: 'opening_sentences',
    title: 'Opening Sentence',
    parts: {
      office_opening_sentence: 'At Morning & Evening Prayer',
      'family-opening-sentence': 'At Family Prayer',
    },
  },
  {
    name: 'all_collects',
    title: 'Collects',
    parts: {
      collects: 'At Morning & Evening Prayer',
      prayer_for_mission: 'Prayer for Mission',
      occasional_prayers: 'Occasional Prayers',
      midday_collect: 'At Midday Prayer',
      compline_prayers: 'At Compline',
      family_collect: 'At Family Prayer',
      national_holidays: 'On National Holidays',
      pandemic_prayers: 'In Time of Pandemic',
    },
  },
  {
    name: 'great_litany',
    title: 'Great Litany',
    parts: {
      great_litany_offices: 'Where to Pray It',
      great_litany_days: 'On Which Days',
      great_litany_ending: 'How to End It',
    },
    // The others wait for an office.
    summary: ([offices]) => offices,
  },
];

function summaryOf({ summary }, parts, changed, valueOf) {
  const labels = parts.map((part) => settingLabel(part, valueOf(part)));
  if (summary) return summary(labels);
  if (parts.length === 2) return labels.join(' · ');
  return changed.length ? `${changed.length} changed` : 'Default';
}

/** The rows for these settings; valueOf gives the value a setting has now. */
export function withCombinedSettings(settings, valueOf) {
  const rows = new Map(settings.map((setting) => [setting.name, setting]));
  for (const combined of COMBINED_SETTINGS) {
    const parts = Object.entries(combined.parts)
      .filter(([name]) => rows.has(name))
      .map(([name, partTitle]) => ({ ...rows.get(name), partTitle }));
    if (parts.length < 2) continue;
    parts.forEach(({ name }) => rows.delete(name));
    // A part that is hidden changes nothing.
    const changed = parts.filter(
      (part) => !part.hidden && isSettingChanged(part, valueOf(part))
    );
    const { tab, group, place, order, priority } = parts[0];
    rows.set(combined.name, {
      name: combined.name,
      title: combined.title,
      ...{ tab, group, place, order, priority },
      services: [...new Set(parts.flatMap(({ services }) => services))],
      parts,
      summary: summaryOf(combined, parts, changed, valueOf),
      changed: changed.length > 0,
    });
  }
  return [...rows.values()];
}

/*
  The Great Litany
  ----------------
  The API has a setting for each office, of whether and when it is prayed:
  "mp_litany_off", "mp_litany_w_f_s" or "mp_litany_everyday". The page has a
  checkbox for each office, and one choice of days for both.
*/
const LITANY = {
  morning_prayer: ['mp_great_litany', 'mp_litany_', 'Morning Prayer'],
  evening_prayer: ['ep_great_litany', 'ep_litany_', 'Evening Prayer'],
};
const OFFICES = Object.keys(LITANY);
const DAYS = {
  w_f_s: [
    'Wednesday, Friday & Sunday',
    'The traditional days',
    'on Wednesday, Friday and Sunday',
  ],
  everyday: ['Every Day', '', 'every day'],
};

/*
  The settings with those two as offices and days, when both are there.
  `values` are the reader's; `save` takes the new values of the two settings.
*/
export function withGreatLitany(settings, { values, save } = {}) {
  const [morning, evening] = OFFICES.map((office) =>
    settings.find(({ name }) => name === LITANY[office][0])
  );
  if (!morning || !evening) return settings;

  const days = Object.fromEntries(
    [morning, evening].map((setting, i) => {
      const value =
        values?.[setting.name] ?? setting.active ?? setting.options[0].value;
      return [OFFICES[i], value.replace(LITANY[OFFICES[i]][1], '')];
    })
  );
  const chosen = OFFICES.filter((office) => days[office] !== 'off');
  const mixed = chosen.length === 2 && days[chosen[0]] !== days[chosen[1]];
  const saved = (dayOf) =>
    Object.fromEntries(
      OFFICES.map((office) => {
        const [name, prefix] = LITANY[office];
        return [name, prefix + dayOf(office)];
      })
    );
  // An office just checked takes the days of the other.
  const forOffices = (value) =>
    saved((office) => {
      if (!value.split('-').includes(office)) return 'off';
      return days[office] !== 'off'
        ? days[office]
        : days[chosen[0]] || Object.keys(DAYS)[0];
    });
  const forDays = (day) =>
    saved((office) => (chosen.includes(office) ? day : 'off'));
  const joined = (name, title, joins, rest) => ({
    ...morning,
    uuid: name,
    name,
    title,
    joins,
    persist: (value) => save(joins(value)),
    ...rest,
  });

  const offices = joined('great_litany_offices', 'Great Litany', forOffices, {
    description:
      'Pray the Great Litany after the collects of these offices. It takes the place of the Prayer for Mission.',
    active: chosen.join('-') || 'off',
    options: [[], ['morning_prayer'], ['evening_prayer'], OFFICES].map(
      (set) => ({
        value: set.join('-') || 'off',
        name: set.map((office) => LITANY[office][2]).join(' & ') || 'Off',
      })
    ),
  });
  const which = joined('great_litany_days', 'Great Litany Days', forDays, {
    description: mixed
      ? `Now ${chosen.map((office) => `${DAYS[days[office]][2]} at ${LITANY[office][2]}`).join(', and ')}. A choice here is for both.`
      : '',
    active: mixed ? null : days[chosen[0]],
    hidden: !chosen.length,
    options: Object.entries(DAYS).map(([value, [name, description]]) => ({
      value,
      name,
      description,
    })),
  });
  return settings.flatMap((setting) => {
    if (setting === morning) return [offices, which];
    if (setting === evening) return [];
    if (setting.name !== 'great_litany_ending') return [setting];
    return [{ ...setting, hidden: !chosen.length }];
  });
}
