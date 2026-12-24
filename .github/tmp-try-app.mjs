// TEMPORARY: installs the test app in an emulator, turns on the fork's features,
// and checks that each works inside the real app, with a screenshot of each.
// Usage: node tmp-try-app.mjs <apk> <folder for the screenshots>
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';

const [apk, out] = process.argv.slice(2);
const PKG = 'com.dailyoffice2019.app.test';
const DAY = '2026/12/24';
const adb = (...args) => execFileSync('adb', args, { encoding: 'utf8', maxBuffer: 1 << 28 });
const sh = (command) => adb('shell', command);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
fs.mkdirSync(out, { recursive: true });

const results = [];
const note = (name, ok, detail = '') => {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `: ${detail}` : ''}`);
};
const shot = (name) =>
  fs.writeFileSync(`${out}/${name}.png`, execFileSync('adb', ['exec-out', 'screencap', '-p'], { maxBuffer: 1 << 28 }));
// One feature failing must not hide the others.
async function step(name, run) {
  try {
    await run();
  } catch (error) {
    note(name, false, String(error?.message || error).slice(0, 300));
    try {
      shot(`failed-${name.replace(/\W+/g, '-').toLowerCase()}`);
    } catch {
      // The emulator itself is gone.
    }
  }
}

// The app's web view, through its debugging port.
let socket;
let sent = 0;
const waiting = new Map();
const pageErrors = [];
function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    sent += 1;
    waiting.set(sent, { resolve, reject });
    socket.send(JSON.stringify({ id: sent, method, params }));
  });
}
async function connect() {
  for (let i = 0; i < 90; i += 1) {
    const pid = spawnSync('adb', ['shell', 'pidof', PKG], { encoding: 'utf8' }).stdout.trim();
    if (pid) {
      try {
        adb('forward', 'tcp:9222', `localabstract:webview_devtools_remote_${pid}`);
        const pages = await (await fetch('http://127.0.0.1:9222/json/list')).json();
        const page = pages.find((p) => p.type === 'page' && p.url.startsWith('https://localhost'));
        if (page) {
          socket = new WebSocket(page.webSocketDebuggerUrl);
          await new Promise((resolve, reject) => {
            socket.onopen = resolve;
            socket.onerror = () => reject(new Error('debugging connection refused'));
          });
          socket.onmessage = ({ data }) => {
            const message = JSON.parse(data);
            if (message.method === 'Runtime.exceptionThrown') {
              const { exception, text } = message.params.exceptionDetails;
              pageErrors.push(String(exception?.description || text).slice(0, 300));
            }
            const call = waiting.get(message.id);
            if (!call) return;
            waiting.delete(message.id);
            if (message.error) call.reject(new Error(message.error.message));
            else call.resolve(message.result);
          };
          await send('Runtime.enable');
          return;
        }
      } catch {
        // Not ready yet.
      }
    }
    await sleep(1000);
  }
  throw new Error('the app never showed its page');
}
async function evaluate(fn, ...args) {
  const { result, exceptionDetails } = await send('Runtime.evaluate', {
    expression: `(${fn})(...${JSON.stringify(args)})`,
    awaitPromise: true,
    returnByValue: true,
    userGesture: true,
  });
  if (exceptionDetails) throw new Error(exceptionDetails.exception?.description || exceptionDetails.text);
  return result.value;
}
async function until(what, seconds, fn, ...args) {
  const end = Date.now() + seconds * 1000;
  while (Date.now() < end) {
    try {
      const value = await evaluate(fn, ...args);
      if (value) return value;
    } catch {
      // Between two pages.
    }
    await sleep(700);
  }
  throw new Error(`waited ${seconds} s for ${what}`);
}
async function open(path) {
  await evaluate((to) => {
    window.__left = true;
    setTimeout(() => {
      window.location.href = to;
    }, 50);
  }, path);
  await until(`${path} to load`, 60, () => !window.__left && document.readyState === 'complete');
}
const press = (words, scope = 'button, summary, [role=button]') =>
  evaluate(
    (text, selector) => {
      const found = [...document.querySelectorAll(selector)].find((el) =>
        new RegExp(text, 'i').test(`${el.textContent} ${el.getAttribute('aria-label') || ''}`)
      );
      if (!found) throw new Error(`no button for "${text}"`);
      found.scrollIntoView({ block: 'center' });
      found.click();
      return true;
    },
    words,
    scope
  );
async function photograph(name, selector) {
  await evaluate((s) => {
    const el = document.querySelector(s);
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 180);
  }, selector);
  await sleep(1500);
  shot(name);
}

adb('install', '-r', apk);
sh(`pm grant ${PKG} android.permission.POST_NOTIFICATIONS`);
adb('logcat', '-c');
sh(`am start -W -n ${PKG}/com.dailyoffice2019.app.MainActivity`);

await step('Opens', async () => {
  await connect();
  await until('the start page', 90, () => document.querySelectorAll('main a, main button').length > 3 && document.body.innerText.length > 300);
  const about = await evaluate(() => ({
    platform: window.Capacitor.getPlatform(),
    address: window.location.origin,
    engine: (navigator.userAgent.match(/Chrome\/\S+/) || ['?'])[0],
  }));
  await sleep(1500);
  shot('01-first-start');
  note('Opens', about.platform === 'android', JSON.stringify(about));
});

await step('Settings are kept', async () => {
  await evaluate(async () => {
    const { Preferences } = window.Capacitor.Plugins;
    const values = {
      dropCaps: 'true', signOfTheCross: 'true', psalmArgumenta: 'true', chantMode: 'true',
      displayCardDismissed: 'true', bookViewSeen: 'true', offline_days: '3',
    };
    for (const [key, value] of Object.entries(values)) await Preferences.set({ key, value });
    localStorage.setItem('officeHymns', 'true');
    localStorage.setItem('officeChantRole', 'book');
    localStorage.setItem('myIntercessions', JSON.stringify({ show: true, items: [{ id: 'a1', name: 'A test name', offices: [] }] }));
  });
  await sleep(8000);
  // A real restart, as when the phone closes the app.
  socket.close();
  sh(`am force-stop ${PKG}`);
  sh(`am start -W -n ${PKG}/com.dailyoffice2019.app.MainActivity`);
  await connect();
  const kept = await until('settings after a restart', 60, async () => {
    const { value } = await window.Capacitor.Plugins.Preferences.get({ key: 'signOfTheCross' });
    return value && { cross: value, list: JSON.parse(localStorage.getItem('myIntercessions') || '{}').items?.[0]?.name };
  });
  note('Settings are kept', kept.cross === 'true' && kept.list === 'A test name', JSON.stringify(kept));
});

// Set first, so it can go off while the rest is tried.
let reminderAt = null;
await step('Reminder can be set', async () => {
  sh(`appops set ${PKG} SCHEDULE_EXACT_ALARM allow`);
  await open('/settings');
  await until('the reminders card', 40, () => /Prayer reminders/.test(document.body.innerText));
  await press('Prayer reminders', '.settings-offline-card');
  await until('the reminders panel', 15, () => document.querySelectorAll('.reminder').length === 4);
  await evaluate(() => {
    const row = [...document.querySelectorAll('.reminder')].find((r) => /Evening/.test(r.textContent));
    row.querySelector('button[role=switch], input[type=checkbox], .ui-switch').click();
  });
  await until('its time', 15, () => document.querySelector('.reminder__time'));
  reminderAt = await evaluate(() => {
    const when = new Date(Date.now() + 4 * 60000);
    const time = `${String(when.getHours()).padStart(2, '0')}:${String(when.getMinutes()).padStart(2, '0')}`;
    const field = document.querySelector('.reminder__time');
    field.value = time;
    field.dispatchEvent(new Event('change', { bubbles: true }));
    when.setSeconds(0, 0);
    return when.getTime();
  });
  await sleep(1500);
  shot('02-reminders');
  const { notifications } = await evaluate(() => window.Capacitor.Plugins.LocalNotifications.getPending());
  note('Reminder can be set', notifications.length === 1, JSON.stringify(notifications).slice(0, 200));
});

await step('Offices show every feature', async () => {
  await open(`/office/evening_prayer/${DAY}`);
  const count = () => {
    const n = (s) => document.querySelectorAll(s).length;
    return {
      paintedInitials: n('.painted-title__initial'), dropCaps: n('.drop-cap'), staves: n('.staff'), hymn: n('.office-hymn'),
      tune: n('.hymn-tune svg'), argumenta: n('.argumentum'), intercessions: n('.my-intercessions'), pictures: n('.saint-portraits__figure img'),
    };
  };
  let seen = {};
  for (let i = 0; i < 60; i += 1) {
    seen = await evaluate(count).catch(() => ({}));
    if (Object.keys(seen).length && Object.values(seen).every(Boolean)) break;
    await sleep(1500);
  }
  await sleep(2500);
  const page = await evaluate(() => ({
    crosses: (document.body.textContent.match(/✠/g) || []).length,
    sideways: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    brokenPictures: [...document.images].filter((i) => i.complete && !i.naturalWidth && i.src).length,
  }));
  const all = Object.keys(seen).length && Object.values(seen).every(Boolean);
  note('Offices show every feature', all && page.sideways <= 0 && !page.brokenPictures && page.crosses > 0, JSON.stringify({ ...seen, ...page }));
  await photograph('03-evening-top', '.saint-portraits');
  await photograph('04-cross-and-initial', '.drop-cap');
  await photograph('05-painted-psalm', '.painted-title__initial');
  await photograph('06-hymn', '.office-hymn');
  await photograph('07-intercessions', '.my-intercessions');
});

await step('Chant plays', async () => {
  await photograph('08-chant', '.staff');
  await evaluate(() => document.querySelector('.staff .audition').click());
  await until('the chant to start', 25, () => document.querySelector('.staff .audition[aria-pressed=true]'));
  await sleep(700);
  const players = sh('dumpsys audio').split('\n').filter((l) => /AudioPlaybackConfiguration/.test(l) && /state:started/.test(l)).length;
  const unavailable = await evaluate(() => /Audio is unavailable/.test(document.body.innerText));
  await until('the chant to end', 60, () => !document.querySelector('.staff .audition[aria-pressed=true]'));
  note('Chant plays', !unavailable, `${players} sound playing on the phone, and it stopped by itself`);
});

await step('Hymn tune plays', async () => {
  await press('Play the (chant|tune)', '.hymn-tune button');
  await until('the tune to start', 25, () => /Stop/.test(document.querySelector('.hymn-tune').textContent));
  await sleep(1500);
  const lit = await evaluate(() => !/can.t play the music/.test(document.body.innerText));
  await press('Stop', '.hymn-tune button');
  note('Hymn tune plays', lit);
});

await step('Copying the intercessions', async () => {
  await open('/intercessions');
  await until('the page', 30, () => /Move your list to another device/.test(document.body.innerText));
  await press('Move your list to another device');
  await sleep(700);
  await press('Copy my list');
  const said = await until('its answer', 10, () => (document.body.innerText.match(/Copied\. Paste it[^\n]*|Copying was blocked[^\n]*/) || [])[0]);
  shot('09-copy');
  note('Copying the intercessions', /^Copied/.test(said), said);
});

await step('E-book', async () => {
  await open('/ebook');
  await until('the seasons', 90, () => document.querySelectorAll('#ebook-season option').length > 1);
  await evaluate(() => {
    const season = document.querySelector('#ebook-season');
    season.value = [...season.options].find((o) => /christmas/i.test(o.textContent)).value;
    season.dispatchEvent(new Event('change', { bubbles: true }));
    // Morning Prayer only, to go easy on the server.
    for (const box of document.querySelectorAll('.ebook-prayers input[type=checkbox]')) {
      const label = (box.closest('label') || box.parentElement).textContent.trim();
      if (box.checked !== (label === 'Morning Prayer')) box.click();
    }
  });
  await sleep(500);
  await press('Make the e-book');
  const ready = await until('the book', 120, () => document.querySelector('.ebook-ready')?.innerText.split('\n').slice(0, 2).join(' '));
  await press('Save e-book');
  await sleep(5000);
  shot('10-ebook-share');
  const front = sh('dumpsys activity activities').split('\n').filter((l) => /topResumedActivity|mResumedActivity/.test(l)).join(' ').trim();
  const file = sh(`run-as ${PKG} ls -l cache`).split('\n').find((l) => /\.epub/.test(l)) || 'no file';
  note('E-book', /Chooser|Resolver/i.test(front) && /\.epub/.test(file), `${ready} | in front: ${front.slice(0, 120)} | ${file.trim()}`);
  sh('input keyevent 4');
  await sleep(2500);
  const complaint = await evaluate(() => document.querySelector('.ebook .ui-alert--error')?.textContent.trim() || '');
  note('E-book, sharing cancelled', !complaint, complaint || 'no error shown');
});

await step('Offline', async () => {
  await open(`/office/evening_prayer/${DAY}`);
  await until('the office online', 60, () => document.querySelectorAll('.staff').length > 5);
  await sleep(3000);
  sh('cmd connectivity airplane-mode enable');
  await sleep(4000);
  await open(`/office/evening_prayer/${DAY}`);
  const seen = await until('the office offline', 60, () => {
    const n = (s) => document.querySelectorAll(s).length;
    return n('.staff') > 5 && { staves: n('.staff'), paintedInitials: n('.painted-title__initial'), hymn: n('.office-hymn'), argumenta: n('.argumentum'), intercessions: n('.my-intercessions') };
  });
  await photograph('11-offline', '.painted-title__initial');
  note('Offline', Object.values(seen).every(Boolean), JSON.stringify(seen));
});
sh('cmd connectivity airplane-mode disable');

await step('Reminder arrives', async () => {
  if (!reminderAt) throw new Error('none was set');
  // Only the evening reminder itself, by its number, not the app's player.
  const posted = () => {
    const text = sh('dumpsys notification --noredact');
    const at = text.search(new RegExp(`NotificationRecord\\([^\\n]*pkg=${PKG.replace(/\./g, '\\.')} [^\\n]*id=2019003`));
    if (at < 0) return null;
    return Number((text.slice(at, at + 20000).match(/mCreationTimeMs=(\d+)/) || [])[1]) || Date.now();
  };
  // Elsewhere first, so that opening the office is the tap's doing.
  await open('/settings');
  sh('input keyevent 3');
  let arrived = posted();
  while (!arrived && Date.now() < reminderAt + 120000) {
    await sleep(3000);
    arrived = posted();
  }
  if (!arrived) throw new Error('no notification two minutes after its time');
  const late = Math.round((arrived - reminderAt) / 1000);
  sh('cmd statusbar expand-notifications');
  await sleep(2500);
  shot('12-reminder');
  sh('uiautomator dump /sdcard/window.xml');
  const spot = sh('cat /sdcard/window.xml').match(/text="Tap to open the office\."[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/);
  if (spot) {
    const [, x1, y1, x2, y2] = spot.map(Number);
    sh(`input tap ${Math.round((x1 + x2) / 2)} ${Math.round((y1 + y2) / 2)}`);
    await sleep(5000);
  }
  const opened = await evaluate(() => window.location.pathname);
  shot('13-reminder-opened');
  note('Reminder arrives', /evening_prayer/.test(opened) && Boolean(spot), `shown ${late} s after its time; tapping it opened ${opened}`);
});

await step('No crashes', async () => {
  const log = adb('logcat', '-d');
  fs.writeFileSync(`${out}/log.txt`, log.split('\n').filter((l) => l.includes('dailyoffice') || / (E|F) /.test(l) || /Capacitor|chromium/.test(l)).join('\n'));
  const crashes = log.split('\n').filter((l) => /FATAL EXCEPTION|ANR in/.test(l) || (/Process: /.test(l) && l.includes(PKG)));
  note('No crashes', !crashes.length, crashes.slice(0, 3).join(' | '));
});

console.log(`\nscript errors in the page (${pageErrors.length}):`);
[...new Set(pageErrors)].slice(0, 12).forEach((e) => console.log('  ', e.split('\n').slice(0, 2).join(' ')));
fs.writeFileSync(`${out}/results.json`, JSON.stringify({ results, pageErrors }, null, 1));
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length} of ${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
