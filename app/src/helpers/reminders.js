/*
  Prayer reminders (iPhone and Android apps)
  ==========================================
  A notification each day at the time the reader chose for an office. The
  phone keeps the schedule itself (@capacitor/local-notifications), so
  reminders need no account, server or connection. A website can't do this
  while it's closed, so there they aren't offered.

  Each is scheduled `on` an hour and minute: every day by the phone's own
  clock, through time zones and daylight saving, and again after a restart.
  They are scheduled afresh whenever the app starts, in case the phone has
  dropped them.

  Android delivers them at the exact minute only if the reader allows it
  ("Alarms & reminders"), and up to an hour or so late otherwise.
*/
import { reactive } from 'vue';
import { App } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { DynamicStorage } from '@/helpers/storage';

const STORAGE_KEY = 'prayerReminders';
const CHANNEL_ID = 'prayer-reminders';
const TIME = /^([01]\d|2[0-3]):([0-5]\d)$/;

// `id` is the notification's number on the phone: don't change or reuse one.
export const REMINDERS = [
  {
    id: 2019001,
    name: 'morning',
    icon: 'sunrise',
    time: '07:00',
    office: { slug: 'morning_prayer', title: 'Morning Prayer' },
    family: { slug: 'morning_prayer', title: 'Family Prayer in the Morning' },
  },
  {
    id: 2019002,
    name: 'midday',
    icon: 'sun',
    time: '12:00',
    office: { slug: 'midday_prayer', title: 'Midday Prayer' },
    family: { slug: 'midday_prayer', title: 'Family Prayer at Midday' },
  },
  {
    id: 2019003,
    name: 'evening',
    icon: 'sunset',
    time: '17:30',
    office: { slug: 'evening_prayer', title: 'Evening Prayer' },
    family: {
      slug: 'early_evening_prayer',
      title: 'Family Prayer in the Early Evening',
    },
  },
  {
    id: 2019004,
    name: 'night',
    icon: 'moon',
    time: '21:00',
    office: { slug: 'compline', title: 'Compline' },
    family: {
      slug: 'close_of_day_prayer',
      title: 'Family Prayer at the Close of Day',
    },
  },
];

export const reminderState = reactive({
  // { morning: { on, time: '07:00' }, ... }
  choices: defaultChoices(),
  // Which offices they are for: the ones the reader last prayed.
  serviceType: 'office',
  // Whether the phone lets the app show notifications, and (Android) at the
  // exact minute.
  allowed: true,
  exact: true,
});

function defaultChoices() {
  return Object.fromEntries(
    REMINDERS.map(({ name, time }) => [name, { on: false, time }])
  );
}

export function remindersAvailable() {
  return (
    Capacitor.isNativePlatform() &&
    Capacitor.isPluginAvailable('LocalNotifications')
  );
}

function readChoices(raw) {
  const choices = defaultChoices();
  let stored;
  try {
    stored = JSON.parse(raw);
  } catch {
    return choices;
  }
  for (const { name } of REMINDERS) {
    const choice = stored?.[name];
    if (!choice) continue;
    choices[name].on = choice.on === true;
    if (TIME.test(choice.time)) choices[name].time = choice.time;
  }
  return choices;
}

export function activeReminders() {
  return REMINDERS.filter(({ name }) => reminderState.choices[name].on);
}

/** "Evening Prayer at 5:30 PM · Compline at 9:00 PM", for the Settings page. */
export function reminderSummary() {
  const on = activeReminders();
  if (!on.length) return 'Off. Be notified when it’s time to pray.';
  if (!reminderState.allowed) return 'Your phone has notifications turned off.';
  return on
    .map((reminder) => {
      const [hour, minute] = reminderState.choices[reminder.name].time
        .split(':')
        .map(Number);
      const time = new Date(2019, 0, 1, hour, minute).toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
      });
      return `${reminder[reminderState.serviceType].title} at ${time}`;
    })
    .join(' · ');
}

async function readPhone() {
  const { display } = await LocalNotifications.checkPermissions();
  reminderState.allowed = display === 'granted';
  if (Capacitor.getPlatform() === 'android') {
    const setting = await LocalNotifications.checkExactNotificationSetting();
    reminderState.exact = setting.exact_alarm === 'granted';
  }
}

function notificationFor(reminder) {
  const { serviceType, choices, exact } = reminderState;
  const { slug, title } = reminder[serviceType];
  const [hour, minute] = choices[reminder.name].time.split(':').map(Number);
  return {
    id: reminder.id,
    title,
    body: 'Tap to open the office.',
    // allowWhileIdle: also when the phone has been lying still for hours.
    schedule: { on: { hour, minute, second: 0 }, allowWhileIdle: true },
    extra: { serviceType, office: slug },
    ...(Capacitor.getPlatform() === 'android'
      ? // Asking for exact times without permission would open Android's
        // settings; the Reminders panel offers that instead.
        { channelId: CHANNEL_ID, isExactNotification: exact }
      : // iOS is silent unless a sound is named; this one is the phone's own.
        { sound: 'default' }),
  };
}

async function applySchedule() {
  const on = activeReminders();
  const off = REMINDERS.filter((reminder) => !on.includes(reminder));
  if (off.length) {
    await LocalNotifications.cancel({
      notifications: off.map(({ id }) => ({ id })),
    });
  }
  if (!on.length || !reminderState.allowed) return;
  if (Capacitor.getPlatform() === 'android') {
    await LocalNotifications.createChannel({
      id: CHANNEL_ID,
      name: 'Prayer reminders',
      importance: 4,
    });
  }
  await LocalNotifications.schedule({
    notifications: on.map(notificationFor),
  });
}

// One at a time, so that turning a time picker can't leave an earlier time
// scheduled last.
let queue = Promise.resolve();

function schedule() {
  const run = queue.then(applySchedule);
  queue = run.catch(() => {});
  return run;
}

async function save() {
  await DynamicStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(reminderState.choices)
  );
}

/** Turns a reminder on or off. False when the phone doesn't allow it. */
export async function setReminderOn(name, on) {
  if (on) {
    const { display } = await LocalNotifications.requestPermissions();
    reminderState.allowed = display === 'granted';
    if (!reminderState.allowed) return false;
  }
  reminderState.choices[name].on = on;
  await save();
  await schedule();
  return true;
}

export async function setReminderTime(name, time) {
  // A time field is empty while part of it is cleared.
  if (!TIME.test(time) || time === reminderState.choices[name].time) return;
  reminderState.choices[name].time = time;
  await save();
  if (reminderState.choices[name].on) await schedule();
}

/** Android's own page for "Alarms & reminders". */
export async function allowExactTimes() {
  await LocalNotifications.changeExactNotificationSetting();
  await refreshReminders();
}

/** Reads the phone's permissions again, and reschedules to match. */
export async function refreshReminders() {
  const serviceType = await DynamicStorage.getItem('serviceType');
  reminderState.serviceType = serviceType === 'family' ? 'family' : 'office';
  await readPhone();
  await schedule();
}

/*
  Where a tapped reminder goes. The date is in the address, because the app
  may still have the same office open from yesterday. Until 4 in the morning
  the night office is the day before's, as on the home page (views/Today.vue).
*/
export function reminderPath({ serviceType, office } = {}, now = new Date()) {
  const reminder = REMINDERS.find(
    (item) =>
      item[serviceType === 'family' ? 'family' : 'office'].slug === office
  );
  if (!reminder) return null;
  const date = new Date(now);
  if (reminder.name === 'night' && date.getHours() < 4)
    date.setDate(date.getDate() - 1);
  const day = `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`;
  return `${serviceType === 'family' ? '/family' : ''}/${office}/${day}`;
}

export async function installReminders(router) {
  if (!remindersAvailable()) return;
  // A tap that started the app is kept until this listens for it.
  LocalNotifications.addListener('localNotificationActionPerformed', (tap) => {
    if (tap?.actionId !== 'tap') return;
    const path = reminderPath(tap.notification?.extra);
    if (path) router.push(path).catch(() => {});
  }).catch(() => {});
  // Permissions change in the phone's settings, while the app is away.
  App.addListener('appStateChange', ({ isActive }) => {
    if (isActive) refreshReminders().catch(() => {});
  }).catch(() => {});
  reminderState.choices = readChoices(
    await DynamicStorage.getItem(STORAGE_KEY)
  );
  await refreshReminders().catch(() => {});
}
