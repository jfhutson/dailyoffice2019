// TEMPORARY: installs the test app in an emulator, turns on the fork's features,
// and checks that each works inside the real app, with a screenshot of each.
// Usage: node tmp-try-app.mjs <apk> <folder for the screenshots>
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';

const [apk, out] = process.argv.slice(2);
const PKG = 'com.dailyoffice2019.app.test';
// Today: past days aren't kept offline.
const DAY = new Date().toISOString().slice(0, 10).split('-').map(Number).join('/');
const adb = (...args) => execFileSync('adb', args, { encoding: 'utf8', maxBuffer: 1 << 28 });
const sh = (command) => adb('shell', command);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
fs.mkdirSync(out, { recursive: true });

const results = [];
const note = (name, ok, detail = '') => {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `: ${detail}` : ''}`);
};
// The emulator's own home screen often hangs at first. Its message covers the
// app and takes the Back key, so it is closed; the same about our app is a failure.
async function uncover() {
  for (let i = 0; i < 6; i += 1) {
    const message = (sh('dumpsys window windows').match(/Application (?:Not Responding|Error): [\w.]+/) || [])[0];
    if (!message) return;
    if (message.includes(PKG)) throw new Error(message);
    console.log(`      (closed the emulator's own message: ${message})`);
    sh(`am force-stop ${message.split(': ')[1]}`);
    await sleep(3000);
  }
  throw new Error('the emulator keeps covering the app');
}
let last = null;
async function shot(name) {
  await uncover();
  let picture;
  // The emulator draws slowly: wait for a picture that is not the last one.
  for (let i = 0; i < 6; i += 1) {
    picture = execFileSync('adb', ['exec-out', 'screencap', '-p'], { maxBuffer: 1 << 28 });
    if (!last || !picture.equals(last)) break;
    await sleep(2000);
  }
  last = picture;
  fs.writeFileSync(`${out}/${name}.png`, picture);
}
const front = () =>
  sh('dumpsys activity activities').split('\n').filter((l) => /topResumedActivity/.test(l)).join(' ').trim();
// One feature failing must not hide the others.
async function step(name, run) {
  // [widget only] in the commit message: just these (tmp-android-test-app.yml).
  if (process.env.WIDGET_ONLY === 'true' && !/^(Opens|Widget|No crashes)/.test(name)) return;
  try {
    await run();
  } catch (error) {
    note(name, false, String(error?.message || error).slice(0, 300));
    try {
      await shot(`failed-${name.replace(/\W+/g, '-').toLowerCase()}`);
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
  await sleep(4000);
  await shot(name);
}

sh('settings put global hide_error_dialogs 1');
sh('cmd uimode night yes'); // A change of any kind makes that setting count.
sh('cmd uimode night no');
await uncover();
await sleep(8000);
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
  await shot('01-first-start');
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
    const when = new Date(Date.now() + 9 * 60000);
    const time = `${String(when.getHours()).padStart(2, '0')}:${String(when.getMinutes()).padStart(2, '0')}`;
    const field = document.querySelector('.reminder__time');
    field.value = time;
    field.dispatchEvent(new Event('change', { bubbles: true }));
    when.setSeconds(0, 0);
    return when.getTime();
  });
  await sleep(5000);
  await shot('02-reminders');
  const { notifications } = await evaluate(() => window.Capacitor.Plugins.LocalNotifications.getPending());
  const screen = await evaluate(() => {
    const row = [...document.querySelectorAll('.reminder')].find((r) => /Evening/.test(r.textContent));
    return { on: row.querySelector('[role=switch]').getAttribute('aria-checked'), time: row.querySelector('.reminder__time').value };
  });
  const { hour, minute } = notifications[0]?.schedule?.on || {};
  const set = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
  note('Reminder can be set', notifications.length === 1 && screen.on === 'true' && screen.time === set, `switch on: ${screen.on}, shows ${screen.time}, phone has ${set}`);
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

await step('Office audio plays', async () => {
  // Recordings reach from three days ago to nine days ahead, and a day whose
  // feast the test site imitates (feast_imitated in Office.vue) has none.
  let found = null;
  for (const offset of [2, -2, 3, 1]) {
    const day = new Date(Date.now() + offset * 86400000).toISOString().slice(0, 10).split('-').map(Number).join('/');
    await open(`/office/evening_prayer/${day}`);
    found = await until('the player', 45, () => /Play audio/i.test([...document.querySelectorAll('.audio-player button')].map((b) => `${b.textContent} ${b.getAttribute('aria-label')}`).join(' '))).then(() => day, () => null);
    if (found) break;
  }
  if (!found) throw new Error('no day near today has a player');
  await press('Play audio', '.audio-player button');
  const playing = () => {
    const text = sh('dumpsys media_session');
    const at = text.indexOf(`package=${PKG}`);
    return at >= 0 && /state=PLAYING|state=3/.test(text.slice(at, at + 1500));
  };
  for (let i = 0; i < 20 && !playing(); i += 1) await sleep(1000);
  const heard = playing();
  await press('Pause audio', '.audio-player button').catch(() => {});
  note('Office audio plays', heard, heard ? `the phone says it is playing ${found}` : 'the phone never said it was playing');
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
  await until('where the list is kept', 30, () => document.querySelector('.intercessions-private'));
  const kept = await evaluate(() => {
    const line = document.querySelector('.intercessions-private');
    return { text: line.innerText.replace(/\s+/g, ' ').trim(), link: line.querySelector('a')?.getAttribute('href') || '' };
  });
  note('The intercessions offer sign-in', /other devices/.test(kept.text) && kept.link.endsWith('/settings'), JSON.stringify(kept));
  await until('the page', 30, () => /Move your list to another device/.test(document.body.innerText));
  await press('Move your list to another device');
  await sleep(700);
  await press('Copy my list');
  const said = await until('its answer', 10, () => (document.body.innerText.match(/Copied\. Paste it[^\n]*|Copying was blocked[^\n]*/) || [])[0]);
  await shot('09-copy');
  await evaluate(() => document.querySelector('#intercession-import').focus());
  await sleep(1500);
  sh('input keyevent 279');
  await sleep(2000);
  const pasted = await evaluate(() => document.querySelector('#intercession-import').value);
  note('Copying the intercessions', /^Copied/.test(said) && pasted.includes('A test name'), `${said} Pasted back: ${JSON.stringify(pasted).slice(0, 90)}`);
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
  await shot('10-ebook-share');
  const menu = front();
  const file = sh(`run-as ${PKG} ls -l cache`).split('\n').find((l) => /\.epub/.test(l)) || 'no file';
  note('E-book', /Chooser|Resolver/i.test(menu) && /\.epub/.test(file), `${ready} | in front: ${menu.slice(0, 120)} | ${file.trim()}`);
  sh('input keyevent 4');
  for (let i = 0; i < 10 && !front().includes(`${PKG}/`); i += 1) await sleep(1000);
  await sleep(1500);
  await shot('10b-share-cancelled');
  const complaint = await evaluate(() => document.querySelector('.ebook .ui-alert--error')?.textContent.trim() || '');
  note('E-book, sharing cancelled', !complaint && front().includes(`${PKG}/`), complaint || 'back in the app, no error shown');
});

// Text stands at the top of a painted letter, not at its middle, and goes on
// below it, on the page and in the book view.
await step('Painted letters', async () => {
  const measure = (scope) => {
    const root = document.querySelector(scope);
    const picture = [...root.querySelectorAll('.beside-initial .painted-title__initial')].find((i) => i.naturalWidth);
    if (!picture) return null;
    const box = picture.getBoundingClientRect();
    const title = picture.closest('.painted-title').querySelector('.painted-title__latin').getBoundingClientRect();
    const words = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let blank = Infinity;
    for (let text = words.nextNode(); text; text = words.nextNode()) {
      const range = document.createRange();
      range.selectNodeContents(text);
      for (const line of range.getClientRects()) {
        if (line.width > 4 && line.left < box.right - 5 && line.right > box.left && line.top > box.bottom - 8) blank = Math.min(blank, line.top - box.bottom);
      }
    }
    return { width: window.innerWidth, letter: Math.round(box.height), titleBelowTop: Math.round(title.top - box.top), blankUnder: Math.round(blank) };
  };
  // Titles are centered when the text is pointed for chant.
  const chant = (value) => evaluate((v) => window.Capacitor.Plugins.Preferences.set({ key: 'chantMode', value: v }).then(() => {
    localStorage.setItem('officeChantRole', v === 'true' ? 'book' : 'off');
    return true;
  }), value);
  await chant('false');
  await open('/psalm/1');
  const psalm = await until('the letter of Psalm 1', 60, measure, '#main');
  await photograph('14-psalm-1', '.painted-title__initial');
  await open(`/office/evening_prayer/${DAY}`);
  await until('a letter in the office', 60, measure, '#main');
  await photograph('15-office-psalm', '.painted-title__initial');
  await press('Book view');
  await sleep(6000);
  const book = await until('a letter in the book view', 30, measure, '.reader__flow');
  for (let i = 0; i < 12; i += 1) {
    const shown = await evaluate(() => [...document.querySelectorAll('.reader__flow .painted-title__initial')].some((image) => {
      const { left, right } = image.getBoundingClientRect();
      return left >= 0 && right <= window.innerWidth;
    }));
    if (shown) break;
    await evaluate(() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })));
    await sleep(1500);
  }
  const argumenta = await evaluate(() => document.querySelectorAll('.reader__flow .argumentum').length);
  await sleep(2500);
  await shot('16-book-view');
  const good = (m) => m.titleBelowTop < 25 && m.blankUnder < 45;
  await chant('true');
  note('Painted letters', good(psalm) && good(book) && argumenta > 0, JSON.stringify({ psalm, book, argumenta }));
});

// New on 28 December.
await step('Newest features', async () => {
  await open('/settings');
  await until('the search field', 60, () => document.querySelector('#settings-search'));
  // Searches, goes to the tab that has the setting, and opens it.
  const show = async (title, words) => {
    await evaluate((text) => {
      const field = document.querySelector('#settings-search');
      field.value = text;
      field.dispatchEvent(new Event('input', { bubbles: true }));
    }, title);
    await until(`the setting ${title}`, 30, (text) => {
      const row = [...document.querySelectorAll('.setting-row')].find((r) => r.querySelector('.setting-row__title')?.textContent.trim().startsWith(text));
      if (!row) {
        document.querySelector('.settings-elsewhere__tab')?.click();
        return false;
      }
      if (!row.classList.contains('is-open')) row.querySelector('.setting-row__summary').click();
      row.scrollIntoView({ block: 'center' });
      return true;
    }, title);
    await until(`"${words}" in ${title}`, 15, (text) => document.body.innerText.includes(text), words);
    await sleep(1500);
  };
  await show('Holy Days on Sundays', 'the holy day moves to Monday');
  await shot('17-holy-days-on-sundays');
  await show('Substitute Sunday/Holy Day', 'Holy Days & Sundays');
  await shot('18-eucharistic-lectionary');
  await open(`/office/evening_prayer/${DAY}`);
  const at = await until('the day and its name', 60, () => {
    const top = (s) => document.querySelector(s)?.getBoundingClientRect().top;
    const [date, feast, office] = ['.day-line__date', '.office-title__feast', '.office-title__name'].map(top);
    return feast !== undefined && office !== undefined && { date, feast, office };
  });
  await sleep(2000);
  await shot('19-day-name');
  note('Newest features', at.date < at.feast && at.feast < at.office, JSON.stringify(at));
});

// The emulator has no Google account, so this goes only as far as Google's window.
await step('Google sign-in opens', async () => {
  await open('/settings');
  await until('the sign-in button', 60, () => [...document.querySelectorAll('.account-card button')].some((b) => /Sign in with Google/.test(b.textContent)));
  await sleep(3000);
  await press('Sign in with Google', '.account-card button');
  let window = '';
  for (let i = 0; i < 25 && !/com\.google\.android\.gms/.test(window); i += 1) {
    await sleep(1000);
    window = front();
  }
  await sleep(4000);
  await shot('20-google-sign-in');
  const opened = /com\.google\.android\.gms/.test(window);
  const said = await evaluate(() => document.querySelector('.account-card')?.innerText || '').catch(() => '');
  for (let i = 0; i < 6 && !front().includes(`${PKG}/com.dailyoffice2019.app.MainActivity`); i += 1) {
    sh('input keyevent 4');
    await sleep(2000);
  }
  await until('the button again', 30, () => [...document.querySelectorAll('.account-card button')].some((b) => /Sign in with Google/.test(b.textContent) && !b.disabled));
  await sleep(1500);
  await shot('21-sign-in-closed');
  const complaint = await evaluate(() => document.querySelector('.account-card').ownerDocument.body.innerText.match(/That didn.t work|couldn.t sign you in/)?.[0] || '');
  note('Google sign-in opens', opened && !complaint, `${complaint} in front: ${window.slice(0, 160)} | ${said.replace(/\s+/g, ' ')}`);
});

await step('Icon shortcuts', async () => {
  // The phone lists every app's; ours and the real app's are the ones that matter.
  const theirs = [...new Set(sh('dumpsys shortcut').match(/cmp=com\.dailyoffice2019\.[\w.]+\/[\w.]+/g) || [])];
  sh(`am start -W -a android.intent.action.VIEW -d dailyoffice2019://open/family -n ${PKG}/com.dailyoffice2019.app.MainActivity`);
  const path = await until('Family Prayer', 30, () => window.location.pathname.startsWith('/family') && window.location.pathname);
  note('Icon shortcuts', theirs.length > 0 && theirs.every((c) => c.startsWith(`cmp=${PKG}/`)), `${theirs.join(', ')}; the link opened ${path}`);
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
  await shot('12-reminder');
  sh('uiautomator dump /sdcard/window.xml');
  const spot = sh('cat /sdcard/window.xml').match(/text="Tap to open the office\."[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/);
  if (spot) {
    const [, x1, y1, x2, y2] = spot.map(Number);
    sh(`input tap ${Math.round((x1 + x2) / 2)} ${Math.round((y1 + y2) / 2)}`);
    await sleep(5000);
  }
  const opened = await evaluate(() => window.location.pathname);
  await shot('13-reminder-opened');
  note('Reminder arrives', /evening_prayer/.test(opened) && Boolean(spot), `shown ${late} s after its time; tapping it opened ${opened}`);
});

await step('Reminder is set for tomorrow', async () => {
  const wanted = await evaluate((ms) => {
    const d = new Date(ms + 86400000);
    const two = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())} ${two(d.getHours())}:${two(d.getMinutes())}`;
  }, reminderAt);
  const alarms = sh('dumpsys alarm').split(/\n(?=\s+\w+ #\d+: )/).filter((a) => a.includes(PKG) && a.includes('TimedNotificationPublisher'));
  const times = [...new Set(alarms.map((a) => (a.match(/origWhen=([\d-]+ [\d:]+)/) || [])[1]).filter(Boolean))];
  note('Reminder is set for tomorrow', times.some((t) => t.startsWith(wanted)), `wanted ${wanted}, the phone has ${times.join(', ') || 'none'}`);
});

// The calendar widget names the feast kept by default, or the one chosen in the
// app. December 28, 2026 has two: the Holy Innocents, and John from the Sunday.
await step('Widget names the feast kept', async () => {
  sh('settings put global auto_time 0');
  sh('su 0 date 122814002026.00');
  const screen = () => {
    sh('uiautomator dump /sdcard/window.xml');
    return sh('cat /sdcard/window.xml');
  };
  const tap = (node) => {
    const [x1, y1, x2, y2] = node.match(/bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/).slice(1).map(Number);
    sh(`input tap ${Math.round((x1 + x2) / 2)} ${Math.round((y1 + y2) / 2)}`);
  };
  const title = () => {
    const node = (screen().match(/<node[^>]*:id\/widget_title"[^>]*>/) || [])[0];
    return node && node.match(/ text="([^"]*)"/)[1];
  };
  const home = async (wanted) => {
    sh('input keyevent 3');
    let seen = null;
    for (let i = 0; i < 15; i += 1) {
      await sleep(2000);
      await uncover();
      seen = title() || seen;
      if (wanted.test(seen || '')) break;
      // The widget may have been put on the next page.
      if (!seen && i % 4 === 3) sh('input swipe 950 1200 100 1200 200');
    }
    return seen;
  };
  const start = async () => {
    socket.close();
    sh(`am force-stop ${PKG}`);
    sh(`am start -W -n ${PKG}/com.dailyoffice2019.app.MainActivity`);
    await connect();
    await until('the start page', 90, () => document.querySelectorAll('main a, main button').length > 3);
    await sleep(8000);
  };
  await start();
  sh(`su 0 am start -n ${PKG}/com.dailyoffice2019.app.voice.PinWidgetActivity`);
  let add = null;
  for (let i = 0; i < 10 && !add; i += 1) {
    await sleep(2000);
    add = (screen().match(/<node[^>]* text="Add(?: automatically| to home screen)?"[^>]*>/i) || [])[0];
  }
  await shot('22-add-widget');
  if (!add) throw new Error('the home screen never offered to add the widget');
  tap(add);
  await sleep(4000);
  const byDefault = await home(/Innocents/);
  await shot('23-widget-default');
  const choose = async (name) => {
    sh(`am start -W -n ${PKG}/com.dailyoffice2019.app.MainActivity`);
    await sleep(2000);
    await open('/day/2026/12/28/');
    await until('the two feasts', 60, () => document.querySelectorAll('.feast-choice__option').length === 2);
    await press(name, '.feast-choice__option');
    await sleep(3000);
  };
  await choose('John');
  const chosen = await home(/John/);
  await shot('24-widget-chosen');
  await choose('Innocents');
  const back = await home(/Innocents/);
  await shot('25-widget-back');
  note('Widget names the feast kept', /Innocents/.test(byDefault) && /John/.test(chosen) && /Innocents/.test(back), JSON.stringify({ byDefault, chosen, back }));
});

// It shows the feast's picture at its usual size, and larger when made taller.
await step('Widget shows the picture', async () => {
  const bounds = (id) => {
    sh('uiautomator dump /sdcard/window.xml');
    const node = (sh('cat /sdcard/window.xml').match(new RegExp(`<node[^>]*:id/${id}"[^>]*>`)) || [])[0];
    return node && node.match(/bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/).slice(1).map(Number);
  };
  const picture = () => {
    for (const place of ['beside', 'below']) {
      const at = bounds(`widget_image_${place}`);
      if (at) return { place, width: at[2] - at[0], height: at[3] - at[1] };
    }
    return null;
  };
  let usual = null;
  for (let i = 0; i < 15 && !usual; i += 1) {
    await sleep(2000);
    await uncover();
    usual = picture();
  }
  await shot('26-widget-picture');
  const [x1, y1, x2, y2] = bounds('widget_root');
  const x = Math.round((x1 + x2) / 2);
  let after = [x1, y1, x2, y2];
  // The home screen's handle is hard to grip by script: as a finger would, at a few points.
  for (const grip of [4, -12, 16, -30]) {
    sh(`input swipe ${x} ${y1 + 60} ${x} ${y1 + 60} 1200`);
    await sleep(1500);
    await shot('27-widget-resizing');
    const moves = [40, 120, 200, 300, 400, 500, 560].map((by) => `input motionevent MOVE ${x} ${y2 + by}; sleep 0.1`).join('; ');
    sh(`input motionevent DOWN ${x} ${y2 + grip}; sleep 0.3; ${moves}; sleep 0.5; input motionevent UP ${x} ${y2 + 560}`);
    await sleep(5000);
    after = bounds('widget_root') || after;
    console.log(`grip ${grip}: ${after}`);
    if (after[3] - after[1] > y2 - y1) break;
    sh('input keyevent 4');
    await sleep(1500);
  }
  const tall = picture();
  await shot('28-widget-taller');
  note('Widget shows the picture', !!usual, JSON.stringify({ widget: [x2 - x1, y2 - y1], usual }));
  note('Taller widget shows it larger', !!tall && after[3] - after[1] > y2 - y1 && tall.width * tall.height > (usual ? usual.width * usual.height : 0), JSON.stringify({ widget: after, tall }));
});

// December 29, 2026 is Becket's by default, in red; the weekday, chosen in the
// app, is white, which the widget draws as gold.
await step('Widget follows the commemoration', async () => {
  sh('su 0 date 122910002026.00');
  const node = (id) => {
    sh('uiautomator dump /sdcard/window.xml');
    return (sh('cat /sdcard/window.xml').match(new RegExp(`<node[^>]*:id/${id}"[^>]*>`)) || [])[0];
  };
  // The season colors in TodayWidget.kt, light and dark.
  const COLORS = { red: ['a8241c', 'e4776d'], gold: ['9a7a22', 'dcbc66'], purple: ['5b2b84', 'bb9cdb'] };
  const bar = () => {
    const [x1, y1, , y2] = node('widget_root').match(/bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/).slice(1).map(Number);
    const raw = execFileSync('adb', ['exec-out', 'screencap'], { maxBuffer: 1 << 28 });
    const [width, height] = [raw.readUInt32LE(0), raw.readUInt32LE(4)];
    const start = raw.length - width * height * 4;
    const line = Math.round((y1 + y2) / 2);
    for (let x = x1; x < x1 + 40; x += 1) {
      const at = start + (line * width + x) * 4;
      const hex = raw.subarray(at, at + 3).toString('hex');
      const found = Object.keys(COLORS).find((name) => COLORS[name].includes(hex));
      if (found) return found;
    }
    return 'none known';
  };
  const home = async (wanted) => {
    sh('input keyevent 3');
    let seen = null;
    for (let i = 0; i < 15; i += 1) {
      await sleep(2000);
      await uncover();
      const found = node('widget_title');
      seen = found ? found.match(/ text="([^"]*)"/)[1] : seen;
      if (wanted.test(seen || '')) break;
      if (!found && i % 4 === 3) sh('input swipe 950 1200 100 1200 200');
    }
    await sleep(2000);
    return `${seen}: ${bar()}`;
  };
  const choose = async (name) => {
    sh(`am start -W -n ${PKG}/com.dailyoffice2019.app.MainActivity`);
    await sleep(2000);
    await open('/day/2026/12/29/');
    await until('the commemoration and the weekday', 60, () => document.querySelectorAll('.feast-choice__option').length === 2);
    await press(name, '.feast-choice__option');
    await sleep(3000);
  };
  socket.close();
  sh(`am force-stop ${PKG}`);
  sh(`am start -W -n ${PKG}/com.dailyoffice2019.app.MainActivity`);
  await connect();
  await until('the start page', 90, () => document.querySelectorAll('main a, main button').length > 3);
  await sleep(8000);
  const byDefault = await home(/Becket/);
  await shot('29-widget-becket');
  await choose('Tuesday');
  const weekday = await home(/Tuesday/);
  await shot('30-widget-weekday');
  await choose('Becket');
  const back = await home(/Becket/);
  await shot('31-widget-becket-again');
  note('Widget follows the commemoration', /Becket.*: red$/.test(byDefault) && /Tuesday.*: gold$/.test(weekday) && /Becket.*: red$/.test(back), JSON.stringify({ byDefault, weekday, back }));
});

await step('No crashes', async () => {
  const log = adb('logcat', '-d');
  fs.writeFileSync(`${out}/log.txt`, log.split('\n').filter((l) => l.includes('dailyoffice') || / (E|F) /.test(l) || /Capacitor|chromium/.test(l)).join('\n'));
  // Google's sign-in window logs its own page's end as a crash: only our app's count.
  const ours = new Set([...log.matchAll(new RegExp(`Start proc (\\d+):${PKG.replace(/\./g, '\\.')}/`, 'g'))].map((m) => m[1]));
  if (!ours.size) throw new Error('the log does not show the app starting');
  const crashes = log.split('\n').filter((l) => (l.includes(PKG) && /ANR in |Process: /.test(l)) || (/[Rr]enderer.*crash/.test(l) && ours.has(l.trim().split(/\s+/)[2])));
  note('No crashes', !crashes.length, crashes.slice(0, 3).join(' | '));
});

console.log(`\nscript errors in the page (${pageErrors.length}):`);
[...new Set(pageErrors)].slice(0, 12).forEach((e) => console.log('  ', e.split('\n').slice(0, 2).join(' ')));
fs.writeFileSync(`${out}/results.json`, JSON.stringify({ results, pageErrors }, null, 1));
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length} of ${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
