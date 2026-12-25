#!/usr/bin/env node
// Arrested in the Tour, with the setting Arrestaties on, in headless Chromium: a new player, the
// Tour's first chase, three arrests, Enter. The Tour's track screen must follow, as in the original
// menu (0x48a6ac: game.ini has no flag for an arrest, so the lose screen is skipped), and the same etappe
// must start again with the player's money and place unchanged. The first etappes have no police, so
// this throwaway player's Tour place is moved to the chase in memory. The arrests are begun on a police
// car of the race through the port's own Arrests.setState; the natural way: tools/check-arrests-ui.mjs.
//   A2R4_EDITION=de node tools/check-arrests-tour.mjs [--url http://127.0.0.1:4180/] [--out DIR]
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { EDITION } from './edition-url.mjs';

const opt = (name, def) => {
  const k = process.argv.indexOf('--' + name);
  return k < 0 ? def : process.argv[k + 1];
};
const out = opt('out', `evidence/arrests/${EDITION}`);
mkdirSync(out, { recursive: true });
const results = {};
const errors = [];
const record = (name, ok, detail) => {
  results[name] = { ok: !!ok, detail };
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}`, detail === undefined ? '' : JSON.stringify(detail).slice(0, 400));
};
const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--use-angle=vulkan', '--enable-features=Vulkan,DefaultANGLEVulkan,VulkanFromANGLE', '--ignore-gpu-blocklist'] });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 300)); });
  const form = () => page.evaluate(() => {
    const m = window.__app?.menu;
    const top = m && (m.modals.at(-1) || m.screen);
    return window.__app?.mode === 'race' ? 'race' : top ? top.constructor.className : 'none';
  });
  const waitForm = async (names, ms = 60000) => {
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
      const f = await form();
      if ([].concat(names).includes(f)) return f;
      await page.waitForTimeout(100);
    }
    throw new Error(`waited for ${names}, on ${await form()}`);
  };
  const click = async (name) => {
    const q = await page.evaluate((n) => {
      const m = window.__app.menu;
      const f = m.modals.at(-1) || m.screen;
      const c = f[n];
      if (!c) return null;
      for (let dy = 0.5; dy > 0.05; dy -= 0.1) for (let dx = 0.5; dx > 0.05; dx -= 0.1) {
        const [fx, fy] = [c.x + c.w * dx, c.y + c.h * dy];
        if (c.hit(fx, fy) && f.topAt(fx, fy) === c) {
          const r = m.toScreenRect(f, fx, fy, 1, 1);
          return { x: r.x, y: r.y };
        }
      }
      return null;
    }, name);
    if (!q) return false;
    await page.mouse.click(q.x, q.y);
    await page.waitForTimeout(400);
    return true;
  };
  const toRace = async () => {
    const seen = [];
    for (let k = 0; k < 16 && (await form()) !== 'race'; k++) {
      const f = await form();
      if (seen.at(-1) !== f) seen.push(f);
      if (/^TfrmStartInfo/i.test(f)) (await click('btnOk1')) || (await click('btnOk'));
      else await click('btnNext');
      await page.waitForTimeout(700);
    }
    await page.waitForFunction(() => window.__race && !window.__race.ended && document.getElementById('loading').hidden, null, { timeout: 60000 });
    return seen;
  };
  const player = () => page.evaluate(() => {
    const p = window.__app.data.player;
    return { name: p.name, euro: p.euro, trackToDrive: p.trackToDrive, tourTrack: p.tourTrack?.index, reached: p.result?.trackReached };
  });

  await page.goto(`${opt('url', 'http://127.0.0.1:4180/')}?edition=${EDITION}&bot=1&bench=1&speed=3`);
  await waitForm('TfrmIntro');
  await page.waitForTimeout(1000);
  await page.keyboard.press('Enter');
  await waitForm('TfrmNewPlayer');
  await page.waitForTimeout(500);
  await page.keyboard.type('Tourrijder');
  await page.keyboard.press('Enter');
  await waitForm('TfrmMainScreen');
  await page.waitForTimeout(600);
  await click('optTour');
  await page.evaluate(() => {
    const p = window.__app.data.player;
    for (let k = 0; k < 10; k++) {
      p.tour.trackIx = k;
      for (const res of p.tour.results) res.trackReached = k;
      if (p.tourTrack.isChase) return;
    }
    throw new Error('no chase in the Tour');
  });
  const seen = await toRace();
  const before = await player();
  await page.mouse.move(640, 300);
  await page.click('#race-settings');
  await page.click('#set-arrests');
  await page.click('#set-close');
  record('the Tour race starts, the setting on', before.tourTrack !== undefined, { seen, before });
  const i32 = (a) => page.evaluate((x) => window.__race.m.view.getInt32(window.__at(x), true), a);
  // g_times_caught, 0x006c35c0: only this check reads it, so it is not in source/edition.js.
  const caught = () => page.evaluate((a) => window.__race.m.view.getInt32(a, true), EDITION === 'de' ? 0x71e370 : 0x6c35c0);
  const holds = [];
  for (let k = 0; k < 3; k++) {
    await page.waitForFunction(() => window.__race.m.view.getInt32(window.__at(0x6fb8a0), true) === 0 && window.__race.clock.seconds > 12, null, { timeout: 60000 });
    await page.waitForTimeout(600);
    const began = await page.evaluate(() => {
      const race = window.__race;
      const at = window.__at;
      const v = race.m.view;
      for (let s = 6; s <= 16; s++) {
        const slot = at(0x5ce9e8) + s * 0x294;
        if (v.getInt32(slot, true) === -1) continue;
        v.setInt32(slot + 0x4c, v.getInt32(at(0x6fba58), true), true);
        race.arrests.setState(slot, 5);
        return s;
      }
      return -1;
    });
    if (began < 0) throw new Error('no police car on this etappe');
    await page.waitForFunction(() => [6, 8].includes(window.__race.m.view.getInt32(window.__at(0x6fb8a0), true)), null, { timeout: 15000 });
    holds.push({ slot: began, count: await caught(), state: await i32(0x6fb8a0) });
  }
  record('three arrests, the third the game over', holds.map((h) => h.count).join() === '1,2,3' && holds[2].state === 6, holds);
  await page.waitForTimeout(500);
  await page.screenshot({ path: join(out, 'tour-game-over.png') });
  for (let k = 0; k < 20 && (await form()) === 'race'; k++) {
    await page.keyboard.press('Enter', { delay: 120 });
    await page.waitForTimeout(500);
  }
  const back = await waitForm(['TfrmTrack', 'TfrmLoseChase', 'TfrmResults', 'TfrmLoseNormal', 'TfrmQualify'], 30000);
  await page.waitForTimeout(800);
  await page.screenshot({ path: join(out, 'tour-back-in-menu.png') });
  const after = await player();
  record('back at the Tour with the same etappe, nothing lost', back === 'TfrmTrack' && JSON.stringify(after) === JSON.stringify(before), { back, after });
  await toRace();
  record('the etappe starts again', (await caught()) === 0, { count: await caught() });
} catch (e) {
  record('ran to the end', false, String(e.stack || e).slice(0, 500));
}
record('no page or console errors', !errors.length, errors.slice(0, 5));
await browser.close();
writeFileSync(join(out, 'tour.json'), JSON.stringify({ edition: EDITION, results }, null, 1) + '\n');
const failed = Object.values(results).filter((x) => !x.ok).length;
console.log(`${Object.keys(results).length - failed} of ${Object.keys(results).length} checks passed`);
process.exit(failed ? 1 : 0);
