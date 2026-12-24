#!/usr/bin/env node
// Android Chrome on a device or emulator over adb, with real touches from `adb shell input`, not
// synthetic events: the edition chooser in a cleared origin, a race on Amsterdam held on the touch
// wheel in portrait, a rotation to landscape during the race (the view and the controls follow the
// new size), the wheel again, and back to portrait. Both editions. The page is read through
// Playwright's Android driver. Rotation settings are put back afterwards; Chrome's other data stays.
//   node tools/check-android.mjs [--out evidence/android] [--port 4180]
// Needs adb (ADB= or the SDK's), one device online or ANDROID_SERIAL, and the dev server on --port of this machine.
import { execFileSync, spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { _android } from 'playwright';

const opt = (name, def) => {
  const k = process.argv.indexOf('--' + name);
  return k < 0 ? def : process.argv[k + 1];
};
const out = opt('out', 'evidence/android');
const port = Number(opt('port', 4180));
const base = `http://127.0.0.1:${port}/`;
const ADB = process.env.ADB || join(homedir(), 'Android/Sdk/platform-tools/adb');
mkdirSync(out, { recursive: true });
const adb = (...a) => execFileSync(ADB, a, { encoding: 'utf8' }).trim();
const sh = (cmd) => adb('shell', cmd);
const results = {};
const record = (name, ok, detail) => {
  results[name] = { ok: !!ok, detail };
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}`, JSON.stringify(detail ?? '').slice(0, 400));
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// With more than one device online, ANDROID_SERIAL picks one, for adb as well.
const devices = await _android.devices();
const device = devices.find((d) => d.serial() === process.env.ANDROID_SERIAL) || (devices.length === 1 ? devices[0] : null);
if (!device) throw new Error(devices.length ? 'more than one device: set ANDROID_SERIAL' : 'no Android device online');
const info = {
  model: device.model(), serial: device.serial(),
  android: sh('getprop ro.build.version.release'),
  chrome: (sh('dumpsys package com.android.chrome | grep versionName').split('=')[1] || '').trim(),
  screen: sh('wm size'), density: sh('wm density'),
};
console.log(JSON.stringify(info));
const saved = { auto: sh('settings get system accelerometer_rotation'), user: sh('settings get system user_rotation') };
const rotate = async (r) => {
  sh('settings put system accelerometer_rotation 0');
  sh(`settings put system user_rotation ${r}`);
  await sleep(3000);
};
adb('reverse', `tcp:${port}`, `tcp:${port}`);
await rotate(0);
await device.shell('am force-stop com.android.chrome');
const context = await device.launchBrowser();
const page = await context.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
const client = await context.newCDPSession(page);
await client.send('Storage.clearDataForOrigin', { origin: base.slice(0, -1), storageTypes: 'all' });

/** Where CSS pixel (0,0) of the page lies on the screen, found with one real tap in an empty spot. */
async function calibrate(x = 540, y = 1300) {
  await page.evaluate(() => {
    window.__tap = null;
    addEventListener('pointerdown', (e) => { window.__tap = [e.clientX, e.clientY]; }, { once: true, capture: true });
  });
  // The first tap after Chrome starts can go to Chrome itself (2026-12-22: a fresh emulator boot,
  // the page shown, the tap never reached it; the next did), so up to three taps.
  for (let k = 0; k < 3; k++) {
    sh(`input tap ${x} ${y}`);
    if (await page.waitForFunction(() => window.__tap, null, { timeout: 5000 }).then(() => true, () => false)) break;
    // Chrome's own prompt over the page ("Chrome notifications make things easier"): No thanks.
    const ui = sh('uiautomator dump /data/local/tmp/ui.xml > /dev/null 2>&1; cat /data/local/tmp/ui.xml; rm -f /data/local/tmp/ui.xml');
    const no = /text="No thanks"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/.exec(ui);
    if (no) {
      sh(`input tap ${(+no[1] + +no[3]) >> 1} ${(+no[2] + +no[4]) >> 1}`);
      await sleep(1500);
    }
  }
  await page.waitForFunction(() => window.__tap, null, { timeout: 5000 });
  const [cx, cy] = await page.evaluate(() => window.__tap);
  const dpr = await page.evaluate(() => devicePixelRatio);
  return { dpr, ox: x - cx * dpr, oy: y - cy * dpr };
}
/** In a race the first tap may enter full screen and move the page: tap again once it settles. */
async function calibrateRace(x, y) {
  await calibrate(x, y);
  await sleep(2000);
  return calibrate(x, y);
}
const toScreen = (c, x, y) => [Math.round(c.ox + x * c.dpr), Math.round(c.oy + y * c.dpr)];
const state = () => page.evaluate(() => {
  const r = window.__race;
  const a = window.__app;
  const m = r && r.m;
  const car = m && m.u32[window.__at(0x715e50) >> 2] + m.i32[window.__at(0x6fba58) >> 2] * 0xF0;
  const gl = a.runner?.renderer?.three.getContext();
  return {
    css: [innerWidth, innerHeight], lang: document.documentElement.lang,
    speed: m ? m.view.getFloat32(car + 0xC4, true) : null,
    device: a.runner?.input?.device, touch: a.runner?.input ? { ...a.runner.input.touch } : null,
    audio: a.audioContext ? a.audioContext.state : 'none',
    drawing: gl ? [gl.drawingBufferWidth, gl.drawingBufferHeight] : null,
    effective: a.runner?.effectiveSize, wheel: !!document.querySelector('#touch-wheel')?.offsetParent,
  };
});
/** Holds the top of the wheel (gas) with a real touch for ms, and reads the race while it is held. */
async function holdGas(c, ms, label) {
  const b = await page.locator('#touch-wheel').boundingBox();
  const [x, y] = toScreen(c, b.x + b.width / 2, b.y + b.height * 0.08);
  const swipe = spawn(ADB, ['shell', 'input', 'swipe', `${x}`, `${y}`, `${x}`, `${y}`, `${ms}`]);
  const released = new Promise((r) => swipe.on('exit', r));
  await sleep(ms - 800);
  const s = await state();
  await page.screenshot({ path: join(out, `${label}.png`) });
  await released;
  return s;
}
async function waitRace() {
  await page.waitForFunction(() => window.__race && window.__race.m && document.getElementById('loading').hidden, null, { timeout: 240000 });
  await page.waitForFunction(() => window.__race.m.i32[window.__at(0x6fb8a0) >> 2] === 0, null, { timeout: 90000 });
}

try {
  // Chooser, in portrait, tapped for real.
  // The same viewport rule as the game's page, or the blank page lays out 980 px wide.
  await page.setContent('<meta name="viewport" content="width=device-width, initial-scale=1"><body style="margin:0;height:100vh;background:#123"></body>');
  let c = await calibrate();
  await page.goto(base);
  await page.waitForSelector('#edition-chooser .edition-card', { timeout: 120000 });
  await page.screenshot({ path: join(out, 'chooser-portrait.png') });
  const card = await page.locator('.edition-card[lang=nl]').boundingBox();
  sh(`input tap ${toScreen(c, card.x + card.width / 2, card.y + card.height / 2).join(' ')}`);
  await page.waitForFunction(() => document.documentElement.lang === 'nl' && window.__app?.menu, null, { timeout: 120000 });
  record('chooser: a real tap on Nederlands opens the Dutch edition', true, { stored: await page.evaluate(() => localStorage.getItem('a2racer4.edition')) });
  for (const edition of ['nl', 'de']) {
    await rotate(0);
    await page.goto(`${base}?edition=${edition}&race=1&etappe=0&car=0`);
    await waitRace();
    c = await calibrateRace(540, 700);
    const p = await holdGas(c, 4500, `${edition}-portrait`);
    record(`${edition}: portrait, touch wheel held for gas, the car drives, sound runs`, p.device === 2 && p.wheel && p.css[1] > p.css[0] && p.speed > 5 && p.audio === 'running' && p.lang === edition, p);
    await rotate(1);
    const l0 = await state();
    record(`${edition}: rotated during the race, view and controls follow`, l0.css[0] > l0.css[1] && l0.wheel && Math.abs(l0.drawing[0] / l0.drawing[1] - l0.css[0] / l0.css[1]) < 0.02, l0);
    c = await calibrateRace(1200, 300);
    const l = await holdGas(c, 4500, `${edition}-landscape`);
    record(`${edition}: landscape, the wheel drives again`, l.speed > 5 && l.touch !== null, l);
    await rotate(0);
    const back = await state();
    record(`${edition}: back to portrait, no crash`, back.css[1] > back.css[0] && back.wheel && errors.length === 0, { back, errors: errors.slice(0, 3) });
    await page.screenshot({ path: join(out, `${edition}-portrait-again.png`) });
  }
} finally {
  sh(`settings put system user_rotation ${saved.user}`);
  sh(`settings put system accelerometer_rotation ${saved.auto}`);
  await context.close().catch(() => {});
  await device.shell('am force-stop com.android.chrome').catch(() => {});
  adb('reverse', '--remove', `tcp:${port}`);
  device.close();
}
writeFileSync(join(out, 'summary.json'), JSON.stringify({ info, results, errors }, null, 1));
const failed = Object.values(results).filter((r) => !r.ok).length;
console.log(`${Object.keys(results).length - failed} of ${Object.keys(results).length} checks passed`);
process.exit(failed ? 1 : 0);
