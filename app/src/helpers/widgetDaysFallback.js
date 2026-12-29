/*
  TEST SITE ONLY. Android's calendar widget reads the day from the server,
  which moves feasts by the reader's choices, but the live server doesn't yet.
  Until it does, this gives the widget the days of this month and the next as
  the app shows them (observanceFallback.js), with the saints' pictures
  (saintPicturesFallback.js), when the app opens and when a
  choice changes. Once the server sends feast_choices, it gives none and the
  widget reads the server's.
*/
import axios from 'axios';
import { Capacitor, registerPlugin } from '@capacitor/core';
import { keptAlternates } from '@/helpers/feastChoice';
import { observedMonth } from '@/helpers/observanceFallback';
import { fallbackImages } from '@/helpers/saintPicturesFallback';
import { onStorageChange } from '@/helpers/storage';
import { monthUrl } from '@/offline/urls';

const KEYS = [
  'keptOtherFeasts',
  'keptOnWeekdays',
  'keptOtherFeastsSundaysFirst',
  'sundayHolyDays',
];

// What the widget reads of a day (CalendarDay in LiturgicalCalendar.kt).
const brief = (list) =>
  (list || []).map((commemoration) => ({
    name: commemoration.name,
    saint_name: commemoration.saint_name,
    rank: commemoration.rank,
    images: (commemoration.images || fallbackImages(commemoration)).map(
      ({ url, artist, license }) => ({ url, artist, license })
    ),
  }));
const forWidget = (day) => ({
  season: day.season,
  fast: day.fast,
  commemorations: brief(day.commemorations),
  evening_commemorations: brief(day.evening_commemorations),
  primary_color: day.primary_color,
  primary_evening_color: day.primary_evening_color,
  primary_feast: day.primary_feast,
  primary_evening_feast: day.primary_evening_feast,
});

// By date (2026-12-28), or null if they couldn't be worked out.
export async function widgetDays(today, get) {
  const alternates = await keptAlternates();
  const month = async (offset) => {
    const first = new Date(today.getFullYear(), today.getMonth() + offset, 1);
    const url = monthUrl(first.getFullYear(), first.getMonth() + 1, alternates);
    return (await get(url)).data;
  };
  const live = (await Promise.all([month(0), month(1)])).flat();
  if (live.some((day) => 'feast_choices' in day)) return {};
  const days = await observedMonth(live, get);
  if (days === live) return null;
  return Object.fromEntries(days.map((day) => [day.date, forWidget(day)]));
}

let latest = 0;
async function send() {
  const token = (latest += 1);
  try {
    const days = await widgetDays(new Date(), (url) => axios.get(url));
    if (days && token === latest)
      await registerPlugin('VoiceLaunch').showDays({ days });
  } catch {
    // Offline: the widget keeps the days it has.
  }
}

export function installWidgetDays() {
  if (Capacitor.getPlatform() !== 'android') return;
  let timer;
  onStorageChange((key) => {
    if (!KEYS.includes(key)) return;
    // Settings that arrive from the reader's account are saved one by one.
    window.clearTimeout(timer);
    timer = window.setTimeout(send, 300);
  });
  send();
}
