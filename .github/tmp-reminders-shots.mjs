// TEMPORARY: drives the built app posing as a phone, and photographs the reminders.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const BASE = 'http://localhost:5190';
const browser = await chromium.launch();

async function open({ platform, display = 'granted', exact = 'granted', width = 390, height = 844, theme }) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 2,
    serviceWorkers: 'block',
  });
  // Nothing but the app and reading the API; no analytics, no writes.
  await context.route('**/*', (route) => {
    const request = route.request();
    const { hostname } = new URL(request.url());
    const allowed =
      hostname === 'localhost' || (hostname === 'api.dailyoffice2019.com' && request.method() === 'GET');
    return allowed ? route.continue() : route.abort();
  });
  await context.addInitScript(
    ({ platform, display, exact, theme }) => {
      if (theme) localStorage.setItem('CapacitorStorage.user-theme', theme);
      if (!platform) return;
      window.calls = [];
      window.listeners = {};
      const answers = {
        checkPermissions: () => ({ display }),
        requestPermissions: () => ({ display }),
        checkExactNotificationSetting: () => ({ exact_alarm: exact }),
        changeExactNotificationSetting: () => {
          exact = 'granted';
          return { exact_alarm: exact };
        },
        createChannel: () => ({}),
        cancel: () => ({}),
        schedule: ({ notifications }) => ({ notifications }),
      };
      window.CapacitorCustomPlatform = { name: platform, plugins: {} };
      window.Capacitor = {
        PluginHeaders: [
          {
            name: 'LocalNotifications',
            methods: [
              ...Object.keys(answers).map((name) => ({ name, rtype: 'promise' })),
              { name: 'addListener', rtype: 'callback' },
              { name: 'removeListener', rtype: 'callback' },
            ],
          },
        ],
        nativePromise: async (plugin, method, options) => {
          window.calls.push([method, JSON.parse(JSON.stringify(options ?? null))]);
          return answers[method](options);
        },
        nativeCallback: (plugin, method, options, callback) => {
          if (method === 'addListener') window.listeners[options.eventName] = callback;
          return '1';
        },
      };
    },
    { platform, display, exact, theme }
  );
  const page = await context.newPage();
  page.on('pageerror', (error) => console.log('page error:', error.message));
  await page.goto(`${BASE}/settings`);
  await page.getByRole('heading', { name: 'Settings', exact: true }).waitFor({ timeout: 45000 });
  return page;
}

async function shot(page, name) {
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${name}.png` });
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  console.log(name, 'sideways overflow:', overflow);
  assert.ok(overflow <= 0, `${name} scrolls sideways`);
}

const card = (page) => page.getByRole('button', { name: /Prayer reminders/ });
const lastSchedule = (page) =>
  page.evaluate(() => window.calls.filter(([method]) => method === 'schedule').at(-1)?.[1]);

async function check(name, run) {
  try {
    await run();
    console.log('ok  ', name);
  } catch (error) {
    process.exitCode = 1;
    console.log('FAIL', name, '\n', error.stack);
  }
}

await check('iPhone: turn on, change the time, tap', async () => {
  const page = await open({ platform: 'ios' });
  await shot(page, 'ios-settings-off');
  await card(page).click();
  await page.getByRole('switch', { name: /Evening Prayer/ }).click();
  await page.getByRole('switch', { name: /Compline/ }).click();
  await page.getByLabel('Time for Evening Prayer').fill('18:05');
  await page.getByLabel('Time for Evening Prayer').blur();
  await shot(page, 'ios-panel-on');
  const { notifications } = await lastSchedule(page);
  console.log(JSON.stringify(notifications));
  assert.deepEqual(
    notifications.map((n) => [n.title, n.schedule.on.hour, n.schedule.on.minute]),
    [['Evening Prayer', 18, 5], ['Compline', 21, 0]]
  );
  await page.keyboard.press('Escape');
  await shot(page, 'ios-settings-on');
  await page.evaluate(
    (notification) => window.listeners.localNotificationActionPerformed({ actionId: 'tap', notification }),
    notifications[0]
  );
  await page.waitForURL(/\/evening_prayer\/\d{4}\/\d+\/\d+$/, { timeout: 15000 });
  console.log('tap opened', new URL(page.url()).pathname);
});

await check('Android at 320px, dark: exact times', async () => {
  const page = await open({ platform: 'android', exact: 'denied', width: 320, height: 640, theme: 'dark' });
  await card(page).click();
  for (const office of [/Morning Prayer/, /Midday Prayer/, /Evening Prayer/, /Compline/])
    await page.getByRole('switch', { name: office }).click();
  await shot(page, 'android-320-exact');
  await page.getByRole('button', { name: 'Allow exact times' }).click();
  await page.getByRole('button', { name: 'Allow exact times' }).waitFor({ state: 'hidden' });
  assert.ok((await lastSchedule(page)).notifications.every((n) => n.isExactNotification === true));
});

await check('notifications refused', async () => {
  const page = await open({ platform: 'android', display: 'denied' });
  await card(page).click();
  await page.getByRole('switch', { name: /Morning Prayer/ }).click();
  await page.getByText('Notifications are off for The Daily Office').waitFor();
  await shot(page, 'android-refused');
});

await check('tablet', async () => {
  const page = await open({ platform: 'ios', width: 1024, height: 768 });
  await card(page).click();
  await page.getByRole('switch', { name: /Compline/ }).click();
  await shot(page, 'tablet-panel');
});

await check('website: not offered', async () => {
  const page = await open({ platform: null });
  assert.equal(await card(page).count(), 0);
  await shot(page, 'web-settings');
});

await browser.close();
