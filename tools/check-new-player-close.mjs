#!/usr/bin/env node
// Regression check for a new player lost on a closed browser (fixed 2026-12-21): a player made
// at the first start, then (A) the browser closed at once, or (B) a race page opened before the
// close. On the next start the player must be the current one, so the intro leads to the main
// screen and not to the name dialog. Before the fix menu.ini kept CURRENTPLAYER=-1, because the
// port wrote it on pagehide only, and that write did not always land before the browser ended.
//   [A2R4_EDITION=de] node tools/check-new-player-close.mjs [--url http://127.0.0.1:4180/]
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { ed } from './edition-url.mjs';

const k = process.argv.indexOf('--url');
const base = k < 0 ? 'http://127.0.0.1:4180/' : process.argv[k + 1];
const args = ['--autoplay-policy=no-user-gesture-required', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'];
const form = (page) => page.evaluate(() => {
  const m = window.__app?.menu;
  if (!m) return 'none';
  const t = m.modals.at(-1) || m.screen;
  return window.__app.mode === 'race' ? 'race' : t ? t.constructor.className : 'none';
});
const waitForm = async (page, want) => {
  for (let i = 0; i < 600; i++) {
    const f = await form(page);
    if (want.includes(f)) return f;
    await page.waitForTimeout(150);
  }
  return 'timeout on ' + (await form(page));
};
const currentPlayer = (page) => page.evaluate(() => /CURRENTPLAYER=(-?\d+)/.exec(new TextDecoder().decode(window.__app.vfs.read('menu.ini')))?.[1]);
let failed = 0;
for (const mode of ['A: closed at once', 'B: a race page before the close']) {
  const dir = mkdtempSync(join(tmpdir(), 'a2r4-new-player-'));
  let ctx = await chromium.launchPersistentContext(dir, { headless: true, args });
  let page = ctx.pages()[0];
  await page.goto(ed(base));
  await waitForm(page, ['TfrmIntro']);
  await page.keyboard.press('Enter');
  await waitForm(page, ['TfrmNewPlayer']);
  await page.waitForTimeout(500);
  await page.keyboard.type('Gast');
  await page.keyboard.press('Enter');
  await waitForm(page, ['TfrmMainScreen']);
  const made = await currentPlayer(page);
  if (mode.startsWith('B')) {
    await page.goto(ed(base + '?race=1&etappe=0&car=0'));
    await page.waitForFunction(() => window.__race && document.getElementById('loading').hidden, null, { timeout: 120000 });
    await page.waitForTimeout(2000);
  }
  await ctx.close();
  ctx = await chromium.launchPersistentContext(dir, { headless: true, args });
  page = ctx.pages()[0];
  await page.goto(ed(base));
  await waitForm(page, ['TfrmIntro']);
  await page.keyboard.press('Enter');
  const after = await waitForm(page, ['TfrmMainScreen', 'TfrmNewPlayer', 'TfrmPlayer']);
  const name = after === 'TfrmMainScreen' ? await page.evaluate(() => window.__app.data.player?.name) : null;
  const ok = made === '0' && after === 'TfrmMainScreen' && name === 'Gast';
  if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${mode}: the new player is current after a restart`, JSON.stringify({ menuIniAfterCreate: made, after, name }));
  await ctx.close();
  rmSync(dir, { recursive: true, force: true });
}
console.log(`${2 - failed} of 2 checks passed`);
process.exit(failed ? 1 : 0);
