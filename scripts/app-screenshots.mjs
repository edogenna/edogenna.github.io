// Screenshots of Daily Facts and Gym Log for their cards on the home page.
// Opens the live apps in a throwaway headless Chrome profile, fills them with sample data and saves
// screenshots to src/assets/apps/. The screen is 390 x 640, a little shorter than a phone, so they fit the cards.
// Run with: npm run shots (needs Google Chrome).
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'assets', 'apps');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const profile = mkdtempSync(join(tmpdir(), 'shots-'));
const chrome = spawn(CHROME, ['--headless', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--hide-scrollbars', 'about:blank']);
const wsUrl = await new Promise((ok, fail) => {
  let buf = '';
  chrome.stderr.on('data', (d) => { buf += d; const m = buf.match(/ws:\/\/\S+/); if (m) ok(m[0]); });
  setTimeout(() => fail(new Error('Chrome did not start')), 15000);
});
const ws = new WebSocket(wsUrl);
await new Promise((r) => ws.addEventListener('open', r));
let n = 0; const pending = new Map(); const waiters = [];
ws.addEventListener('message', (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) { const { ok, fail } = pending.get(msg.id); pending.delete(msg.id); msg.error ? fail(new Error(JSON.stringify(msg.error))) : ok(msg.result); }
  else waiters.filter((w) => w.method === msg.method && w.sessionId === msg.sessionId).forEach((w) => { waiters.splice(waiters.indexOf(w), 1); w.ok(msg.params); });
});
const send = (method, params = {}, sessionId) => new Promise((ok, fail) => { const id = ++n; pending.set(id, { ok, fail }); ws.send(JSON.stringify({ id, method, params, sessionId })); });
const once = (method, sessionId) => new Promise((ok) => waiters.push({ method, sessionId, ok }));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- sample data ----------
const iso = (d) => d.toISOString().slice(0, 10);
const dayOffset = (k) => { const d = new Date(); d.setDate(d.getDate() + k); return iso(new Date(d.getTime() - d.getTimezoneOffset() * 60000)); };
const today = dayOffset(0);

const foods = {
  yogurt: ['Greek yogurt 0%', { kcal: 57, p: 10.3, c: 3.6, f: 0.2, sat: 0.1, sug: 3.6, fib: 0, salt: 0.1 }],
  oats: ['Rolled oats', { kcal: 379, p: 13.2, c: 60, f: 6.5, sat: 1.1, sug: 1, fib: 10, salt: 0.01 }],
  banana: ['Banana', { kcal: 89, p: 1.1, c: 22.8, f: 0.3, sat: 0.1, sug: 12.2, fib: 2.6, salt: 0 }],
  rice: ['Basmati rice, cooked', { kcal: 130, p: 2.7, c: 28, f: 0.3, sat: 0.1, sug: 0.1, fib: 0.4, salt: 0 }],
  chicken: ['Chicken breast, cooked', { kcal: 165, p: 31, c: 0, f: 3.6, sat: 1, sug: 0, fib: 0, salt: 0.18 }],
  broccoli: ['Broccoli', { kcal: 35, p: 2.4, c: 7.2, f: 0.4, sat: 0.1, sug: 1.4, fib: 3.3, salt: 0.1 }],
  oil: ['Extra virgin olive oil', { kcal: 884, p: 0, c: 0, f: 100, sat: 14, sug: 0, fib: 0, salt: 0 }],
  almonds: ['Almonds', { kcal: 579, p: 21, c: 22, f: 50, sat: 3.8, sug: 4.4, fib: 12.5, salt: 0 }],
};
const r1 = (x) => Math.round(x * 10) / 10;
let t = Date.now() - 6 * 3600e3;
const entry = (meal, key, grams) => {
  const [name, per100] = foods[key];
  const k = grams / 100; const e = { id: `e${++t}`, date: today, meal, foodId: null, name, brand: '', unit: 'g', grams, servings: null, servingG: null, per100, createdAt: t };
  for (const m of ['kcal', 'p', 'c', 'f', 'sat', 'sug', 'fib']) e[m] = r1(per100[m] * k);
  e.salt = Math.round(per100.salt * k * 100) / 100;
  return e;
};
const dailyFacts = {
  version: 4, foods: [], recipes: [], tipDismissed: true, theme: 'auto', summaryDays: 7, backupAt: Date.now(), backupLater: 0,
  entries: [entry('breakfast', 'yogurt', 200), entry('breakfast', 'oats', 50), entry('breakfast', 'banana', 120),
    entry('lunch', 'rice', 200), entry('lunch', 'chicken', 150), entry('lunch', 'broccoli', 150), entry('lunch', 'oil', 10),
    entry('snacks', 'almonds', 30)],
};

const ex = (id, name) => ({ id, name, unit: 'kg', perSide: false, setup: '' });
const exercises = Object.fromEntries([
  ex('bench', 'Bench press'), ex('ohp', 'Overhead press'), ex('incline', 'Incline dumbbell press'), ex('lateral', 'Lateral raise'), ex('pushdown', 'Triceps pushdown'),
  ex('row', 'Barbell row'), ex('pulldown', 'Lat pulldown'), ex('curl', 'Dumbbell curl'),
  ex('squat', 'Back squat'), ex('rdl', 'Romanian deadlift'), ex('legpress', 'Leg press'),
].map((e) => [e.id, e]));
const item = (exerciseId, sets, reps) => ({ exerciseId, sets, reps, restSec: null });
const days = [
  { id: 'push', name: 'Push', items: [item('bench', 3, '6-8'), item('ohp', 3, '8'), item('incline', 3, '10'), item('lateral', 3, '12-15'), item('pushdown', 3, '12')] },
  { id: 'pull', name: 'Pull', items: [item('row', 3, '8'), item('pulldown', 3, '10'), item('curl', 3, '12')] },
  { id: 'legs', name: 'Legs', items: [item('squat', 3, '5'), item('rdl', 3, '8'), item('legpress', 3, '12')] },
];
const done = (w, reps) => reps.map((r) => ({ weight: w, reps: r, done: true }));
const sessEx = (exerciseId, sets) => ({ id: `s-${exerciseId}`, exerciseId, name: exercises[exerciseId].name, unit: 'kg', perSide: false, targetSets: 3, targetReps: '', restSec: null, skipped: false, sets, note: '' });
const session = (dayId, k, list) => ({ id: `w-${dayId}`, date: dayOffset(k), dayId, dayName: days.find((d) => d.id === dayId).name, startedAt: Date.now() + k * 864e5, finishedAt: Date.now() + k * 864e5 + 3600e3, exercises: list });
const gymLog = {
  version: 1, settings: { unit: 'kg', restSec: 120, stepKg: 2.5, stepLbs: 5, sound: true }, exercises,
  program: { name: 'Push Pull Legs', days }, active: null, timer: null, cardio: [],
  sessions: [
    session('legs', -2, [sessEx('squat', done(100, [5, 5, 5])), sessEx('rdl', done(80, [8, 8, 8])), sessEx('legpress', done(160, [12, 12, 10]))]),
    session('pull', -4, [sessEx('row', done(70, [8, 8, 7])), sessEx('pulldown', done(60, [10, 10, 9])), sessEx('curl', done(14, [12, 12, 10]))]),
    session('push', -6, [sessEx('bench', done(80, [8, 7, 6])), sessEx('ohp', done(50, [8, 8, 7])), sessEx('incline', done(26, [10, 10, 9])), sessEx('lateral', done(10, [15, 14, 12])), sessEx('pushdown', done(30, [12, 12, 12]))]),
  ],
};

// ---------- capture ----------
async function shot(name, url, key, data, after) {
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const s = (m, p) => send(m, p, sessionId);
  await s('Page.enable');
  await s('Emulation.setDeviceMetricsOverride', { width: 390, height: 640, deviceScaleFactor: 2, mobile: true });
  await s('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }] });
  let loaded = once('Page.loadEventFired', sessionId); await s('Page.navigate', { url }); await loaded;
  await s('Runtime.evaluate', { expression: `localStorage.setItem(${JSON.stringify(key)}, ${JSON.stringify(JSON.stringify(data))})` });
  loaded = once('Page.loadEventFired', sessionId); await s('Page.reload'); await loaded; await sleep(1500);
  if (after) { await s('Runtime.evaluate', { expression: after, awaitPromise: true }); await sleep(800); }
  const { data: png } = await s('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(out, `${name}.png`), Buffer.from(png, 'base64'));
  console.log('saved', name);
}

try {
  await shot('daily-facts', 'https://edogenna.me/daily-facts/', 'dailyfacts:v1', dailyFacts);
  // Start the workout that is up next and tick the first set, so the rest timer shows.
  await shot('gym-log', 'https://edogenna.me/gym-planner/', 'gymlog.v1', gymLog,
    `(async () => { [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Start workout')?.click();
      await new Promise((r) => setTimeout(r, 400));
      document.querySelector('.check-btn')?.click(); })()`);
} finally {
  ws.close(); chrome.kill(); await sleep(300); rmSync(profile, { recursive: true, force: true });
}
