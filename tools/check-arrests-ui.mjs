#!/usr/bin/env node
// The setting for arrests (source/host/arrests.js) in the real page, fresh browser profiles, by
// mouse and keyboard; only Vienna's lock for a new player and its clock are changed in memory.
// Options, Geavanceerd, tab Browser: off by default, ticked, put back by Annuleren. A Quick race on
// Vienna from the menu: the gear's panel turns it on, the bot drives through the keyboard device and
// stops for the police until the game over; back to the menu and on to another race; relaunch with
// the setting and the player kept. The rules themselves: tools/check-arrests.mjs.
//   A2R4_EDITION=de node tools/check-arrests-ui.mjs [--out DIR] [--url http://127.0.0.1:4180/] [--speed 3]
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { EDITION } from './edition-url.mjs';

const opt = (name, def) => {
  const k = process.argv.indexOf('--' + name);
  return k < 0 ? def : process.argv[k + 1];
};
const out = opt('out', `evidence/arrests/${EDITION}`);
const base = opt('url', 'http://127.0.0.1:4180/');
const speed = Number(opt('speed', 3));
const KEY = EDITION === 'de' ? 'autobahnraser3.settings' : 'a2racer4.settings';
const VIENNA = 3;
mkdirSync(out, { recursive: true });
const profile = mkdtempSync(join(tmpdir(), 'a2r4-arrests-'));
const menuProfile = mkdtempSync(join(tmpdir(), 'a2r4-arrests-menu-'));
const results = {};
const errors = [];
const record = (name, ok, detail) => {
  results[name] = { ok: !!ok, detail };
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}`, detail === undefined ? '' : JSON.stringify(detail).slice(0, 400));
};

async function open(query, dir = profile) {
  const context = await chromium.launchPersistentContext(dir, {
    headless: true, viewport: { width: 1280, height: 720 },
    args: ['--autoplay-policy=no-user-gesture-required', '--use-angle=vulkan', '--enable-features=Vulkan,DefaultANGLEVulkan,VulkanFromANGLE', '--ignore-gpu-blocklist'],
  });
  const page = context.pages()[0] || (await context.newPage());
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 300)); });
  await page.goto(`${base}?edition=${EDITION}${query}`);
  const form = () => page.evaluate(() => {
    const m = window.__app?.menu;
    const top = m && (m.modals.at(-1) || m.screen);
    return window.__app?.mode === 'race' ? 'race' : top ? top.constructor.className || top.constructor.name : 'none';
  });
  const waitForm = async (names, ms = 60000) => {
    const want = [].concat(names);
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
      const f = await form();
      if (want.includes(f)) return f;
      await page.waitForTimeout(100);
    }
    throw new Error(`waited for ${want.join('/')}, on ${await form()}`);
  };
  const click = async (name) => {
    const q = await page.evaluate((n) => {
      const m = window.__app.menu;
      const f = m.modals.at(-1) || m.screen;
      const c = f[n];
      for (let dy = 0.5; dy > 0.05; dy -= 0.1) for (let dx = 0.5; dx > 0.05; dx -= 0.1) {
        const [fx, fy] = [c.x + c.w * dx, c.y + c.h * dy];
        if (c.hit(fx, fy) && f.topAt(fx, fy) === c) {
          const r = m.toScreenRect(f, fx, fy, 1, 1);
          return { x: r.x, y: r.y };
        }
      }
      return null;
    }, name);
    if (!q) throw new Error(`${name} cannot be clicked`);
    await page.mouse.click(q.x, q.y);
    await page.waitForTimeout(350);
  };
  const stored = () => page.evaluate((k) => JSON.parse(localStorage.getItem(k) || '{}').arrests, KEY);
  const shot = (name) => page.screenshot({ path: join(out, name + '.png') }).catch(() => {});
  return { context, page, form, waitForm, click, stored, shot };
}

/** Options, Geavanceerd, tab Browser, in a profile of its own beside the race. */
async function menuPart() {
  // --- The setting in the menu ---------------------------------------------------------------------
  const s = await open('&form=TfrmDisplaySettings', menuProfile);
  await s.waitForm('TfrmDisplaySettings');
  await s.page.evaluate(() => {
    const m = window.__app.menu;
    (m.modals.at(-1) || m.screen).PageControl.select(2);
  });
  await s.page.waitForTimeout(400);
  const ticked = () => s.page.evaluate(() => {
    const m = window.__app.menu;
    return (m.modals.at(-1) || m.screen).chkArrests.checked;
  });
  record('off by default', !(await ticked()) && !(await s.stored()), { stored: await s.stored() });
  await s.click('chkArrests');
  record('Options, tab Browser: a click turns it on and stores it', (await ticked()) && (await s.stored()) === true);
  await s.shot('1-options-browser');
  await s.click('btnCancel');
  await s.page.waitForTimeout(400);
  record('Annuleren puts it back', !(await s.stored()), { stored: await s.stored() });
  await s.context.close();
}

const failure = (e) => record('ran to the end', false, String(e.stack || e).slice(0, 500));
const menuDone = menuPart().catch(failure);
try {

  // --- A race from the menu ------------------------------------------------------------------------
  const g = await open('&bot=1&bench=1');
  const { page } = g;
  await g.waitForm('TfrmIntro');
  await page.waitForTimeout(1000);
  await page.keyboard.press('Enter');
  await g.waitForm('TfrmNewPlayer');
  await page.waitForTimeout(500);
  await page.keyboard.type('Testrijder');
  await page.keyboard.press('Enter');
  await g.waitForm('TfrmMainScreen');
  await page.waitForTimeout(600);
  await g.click('optQuickRace');
  await g.click('btnNext');
  await g.waitForm('TfrmDifficulty');
  // A new player gets the chase tracks through the Tour: opened here for this throwaway
  // player only, with a chase clock of 300 s, so that it cannot end the race before the police do.
  await page.evaluate(() => { window.__app.data.player.reachedInTour = () => true; window.__app.data.static.checkpointTime = [300, 300, 300]; });
  await g.click('btnNext');
  await g.waitForm('TfrmQuickRace');
  const track = () => page.evaluate(() => window.__app.data.player.qrTrack.indexInGame);
  for (let k = 0; k < 12 && (await track()) !== VIENNA; k++) await g.click('btnNextTrack');
  record('Quick race: Vienna chosen', (await track()) === VIENNA, { track: await track() });
  const startRace = async () => {
    for (let k = 0; k < 8 && (await g.form()) !== 'race'; k++) {
      const f = await g.form();
      // A click can fail while one screen makes way for the next, or for the race: look again.
      if (/^TfrmStartInfo/i.test(f)) await g.click('btnOk1').catch(() => g.click('btnOk')).catch(() => {});
      else await g.click('btnNext').catch(() => {});
      await page.waitForTimeout(700);
    }
    await page.waitForFunction(() => window.__race && !window.__race.ended && window.__bot && window.__bot.m === window.__race.m && document.getElementById('loading').hidden, null, { timeout: 45000 }).catch(async (e) => {
      await g.shot('error');
      throw new Error(`no race: ${JSON.stringify(await page.evaluate(() => ({ mode: window.__app.mode, race: Boolean(window.__race), ended: window.__race?.ended, bot: Boolean(window.__bot), loading: document.getElementById('loading').innerText.slice(0, 120) })))} on ${await g.form()}; ${e.message.split('\n')[0]}`);
    });
  };
  await startRace();
  // The gear's panel, by click: ticked, off, on again.
  await page.mouse.move(640, 300);
  await page.click('#race-settings');
  const box = page.locator('#set-arrests');
  const before = await box.isChecked();
  await box.click();
  await g.shot('2-gear-panel');
  record('the gear in the race turns it on', !before && (await g.stored()) === true, { before });
  await page.click('#set-close');
  // The bot drives; near a chasing police car it lets go and brakes, as a player would.
  await page.evaluate((spd) => {
    const race = window.__race, bot = window.__bot, app = window.__app, at = window.__at, v = race.m.view;
    const i32 = (a) => v.getInt32(a, true);
    const car = (c) => i32(at(0x715e50)) + c * 0xf0;
    const pos = (c) => { const o = i32(at(0x73b0d0)) + i32(car(c) + 0x24) * 0xa9; return [v.getFloat32(o + 0x50, true), v.getFloat32(o + 0x58, true)]; };
    const drive = bot.tick.bind(bot);
    const log = (window.__log = { states: [], samples: [], count: 0 });
    let stop = 0;
    bot.tick = () => {
      const me = i32(at(0x6fba58)), state = i32(at(0x6fb8a0));
      if (state !== log.states.at(-1)) { log.states.push(state); if (state === 8) log.count++; }
      let near = false;
      for (let k = 6; k <= 16; k++) {
        const s = at(0x5ce9e8) + k * 0x294;
        if (i32(s) === -1 || i32(s + 0x4c) !== me || i32(s + 4) !== 0x18) continue;
        const [a, b] = [pos(i32(s)), pos(me)];
        if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 150) near = true;
      }
      if (state === 0 && near && stop <= -180) stop = 360;
      stop--;
      if (state === 6 || state === 8 || stop > 0) {
        const f = v.getFloat32(car(me) + 0xc4, true);
        bot.input.dik.fill(0);
        if (state !== 6 && f > 1) bot.input.dik[0xd0] = 0x80;
        else if (state !== 6 && f < -1) bot.input.dik[0xc8] = 0x80;
      } else drive();
    };
    // One-shot sounds of 2 s and more that start during an arrest: the speech, ARREST_1A and on.
    const { audio } = app.runner;
    const play = audio.play.bind(audio);
    log.played = [];
    audio.play = (b, loop) => { if (i32(at(0x6fb8a0)) && log.count && !loop && i32(at(0x5d3118) + 0x1dc) === 3 && b.audioBuffer?.duration > 2) log.played.push(+b.audioBuffer.duration.toFixed(2)); return play(b, loop); };
    app.runner.speed = spd;
  }, speed);
  const state = () => page.evaluate(() => ({ state: window.__race.m.i32[window.__at(0x6fb8a0) >> 2], count: window.__log.count, overlay: window.__race.overlayState, played: window.__log.played, clock: Math.round(window.__race.clock.seconds) }));
  let pictured = false;
  let end = null;
  for (let k = 0; k < 900; k++) {
    const now = await state();
    if (now.state === 8 && !pictured) {
      pictured = true;
      await page.evaluate(() => { window.__app.runner.speed = 1; });
      await page.waitForTimeout(700);
      await g.shot('3-first-arrest');
      await page.evaluate((x) => { window.__app.runner.speed = x; }, speed);
    }
    if (now.state === 6) {
      end = now;
      break;
    }
    if ((await g.form()) !== 'race') break;
    await page.waitForTimeout(100);
  }
  await page.waitForTimeout(700);
  await g.shot('4-game-over');
  record('three arrests end the race', end && end.overlay === 7 && end.count >= 2, { ...end, states: await page.evaluate(() => window.__log.states) });
  // By length: arrest1a, 1b, 2a, 3a, 3b. The dispatcher may speak too.
  const speech = [4.24, 3.78, 3.24, 5.68, 3.59];
  const played = (await state()).played.filter((x) => speech.some((y) => Math.abs(x - y) < 0.02));
  record('the arrest speech plays at each arrest', played.length === 3, { seconds: played });
  // Enter leaves the game over after its first second.
  for (let k = 0; k < 20 && (await g.form()) === 'race'; k++) {
    await page.keyboard.press('Enter', { delay: 120 });
    await page.waitForTimeout(500);
  }
  const back = await g.waitForm(['TfrmQuickRace', 'TfrmTrack', 'TfrmResults', 'TfrmLoseChase'], 30000);
  await page.waitForTimeout(800);
  await g.shot('5-back-in-menu');
  record('Enter goes back to the menu', back === 'TfrmQuickRace', { back });
  const player = () => page.evaluate(() => { const p = window.__app.data.player; return { name: p.name, euro: p.euro }; });
  const kept = await player();
  // Vienna is locked again for this player: on to a track that is open.
  for (let k = 0; k < 12 && (await track()) !== 0; k++) await g.click('btnNextTrack');
  await startRace();
  record('the next race starts, with no arrests yet', (await page.evaluate(() => window.__race.m.i32[window.__at(0x6fb8a0) >> 2])) !== 6);
  await g.context.close();

  // --- Relaunch ------------------------------------------------------------------------------------
  const r = await open('');
  await r.waitForm('TfrmIntro');
  await r.page.waitForTimeout(800);
  await r.page.keyboard.press('Enter');
  const f = await r.waitForm(['TfrmMainScreen', 'TfrmPlayer', 'TfrmNewPlayer']);
  await r.page.waitForTimeout(500);
  const again = await r.page.evaluate(() => { const p = window.__app.data.player; return { name: p.name, euro: p.euro }; });
  record('relaunch: the player and the setting are kept', f !== 'TfrmNewPlayer' && JSON.stringify(again) === JSON.stringify(kept) && (await r.stored()) === true, { f, kept, again });
  await r.context.close();
} catch (e) {
  failure(e);
}
await menuDone;
record('no page or console errors', !errors.length, errors.slice(0, 5));
for (const dir of [profile, menuProfile]) rmSync(dir, { recursive: true, force: true });
writeFileSync(join(out, 'summary.json'), JSON.stringify({ edition: EDITION, speed, results }, null, 1) + '\n');
const failed = Object.values(results).filter((x) => !x.ok).length;
console.log(`${Object.keys(results).length - failed} of ${Object.keys(results).length} checks passed`);
process.exit(failed ? 1 : 0);
