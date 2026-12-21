// A player of the separate Autobahn Raser III port follows the redirect: staging with both folders
// (server2.mjs), the real address through a browser-only host mapping, a persistent profile.
//   node ar3-carry.mjs old|after PROFILE OUT
import { chromium } from '/home/rick/Documents/Rebuilds/A2 Racer 4/node_modules/playwright/index.mjs';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
const [step, profile, out] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const spki = readFileSync(new URL('./spki.txt', import.meta.url), 'utf8').trim();
const ctx = await chromium.launchPersistentContext(profile, { headless: true, viewport: { width: 1280, height: 720 }, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required', '--host-resolver-rules=MAP games.nostalgiarealm.com 127.0.0.1:8446', `--ignore-certificate-errors-spki-list=${spki}`] });
const page = ctx.pages()[0] || await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
const results = [];
const check = (name, ok, info) => { results.push({ name, ok: !!ok, info }); console.log(`${ok ? 'ok  ' : 'FAIL'} ${step}: ${name} ${JSON.stringify(info ?? '').slice(0, 400)}`); };
const form = () => page.evaluate(() => { const m = window.__app?.menu; if (!m) return 'none'; const t = m.modals.at(-1) || m.screen; return window.__app.mode === 'race' ? 'race' : t ? t.constructor.className || t.constructor.name : 'none'; });
const waitForm = async (names, ms = 120000) => { const w = [].concat(names); const t0 = Date.now(); while (Date.now() - t0 < ms) { const f = await form().catch(() => 'none'); if (w.includes(f)) return f; await page.waitForTimeout(150); } throw new Error('waited for ' + w + ', on ' + await form()); };
const click = async (n) => { const r = await page.evaluate((n) => { const m = window.__app.menu; const f = m.modals.at(-1) || m.screen; const c = f[n]; if (!c) return { missing: true }; for (let dy = 0.5; dy > 0.05; dy -= 0.1) for (let dx = 0.5; dx > 0.05; dx -= 0.1) { const fx = c.x + c.w * dx, fy = c.y + c.h * dy; if (c.hit(fx, fy) && f.topAt(fx, fy) === c) { const q = m.toScreenRect(f, fx, fy, 1, 1); return { x: q.x, y: q.y }; } } return { blocked: true }; }, n); if (r.missing || r.blocked) throw new Error('click ' + n + JSON.stringify(r)); await page.mouse.click(r.x, r.y); await page.waitForTimeout(400); };
const player = () => page.evaluate(() => { const p = window.__app.data.player; return { name: p.name, euro: p.euro, trackToDrive: p.trackToDrive }; });
try {
  if (step === 'old') {
    await page.goto('https://games.nostalgiarealm.com/autobahnraser3/?bot=1&speed=8');
    await waitForm('TfrmIntro'); await page.waitForTimeout(1500); await page.keyboard.press('Enter');
    await waitForm('TfrmNewPlayer'); await page.waitForTimeout(800); await page.keyboard.type('Altspieler'); await page.keyboard.press('Enter');
    await waitForm('TfrmMainScreen'); await page.waitForTimeout(800);
    await click('optQuickRace'); await click('btnNext'); await waitForm('TfrmDifficulty'); await click('btnNext'); await waitForm('TfrmQuickRace');
    for (let k = 0; k < 12 && (await page.evaluate(() => window.__app.data.player.trackToDrive)) !== 0; k++) await click('btnNextTrack');
    await click('btnNext'); await page.waitForTimeout(600);
    if (/^TfrmStartInfo/i.test(await form())) await click('btnOk1').catch(() => click('btnOk'));
    await page.waitForFunction(() => window.__race && !window.__race.ended && window.__bot && document.getElementById('loading').hidden, null, { timeout: 240000 });
    await page.waitForTimeout(1500);
    await page.click('#race-settings'); await page.waitForSelector('#set-fps', { state: 'visible' }); if (!(await page.isChecked('#set-fps'))) await page.click('#set-fps'); await page.click('#set-close');
    await page.evaluate(() => { window.__app.runner.speed = 8; });
    while ((await form()) === 'race') await page.waitForTimeout(500);
    let f = await waitForm(['TfrmResults', 'TfrmHighScoreDlg', 'TfrmQuickRace'], 60000);
    if (f === 'TfrmHighScoreDlg') { await page.keyboard.press('Enter'); f = await waitForm(['TfrmResults', 'TfrmQuickRace']); }
    await page.screenshot({ path: join(out, 'old-results.png') });
    if (f === 'TfrmResults') { await click('btnNext'); await waitForm('TfrmQuickRace'); }
    const p = await player();
    const lang = await page.evaluate(() => document.documentElement.lang);
    const settings = await page.evaluate(() => JSON.parse(localStorage.getItem('autobahnraser3.settings') || '{}'));
    check('old Autobahn Raser III port: new player, Amsterdam to its results, FPS counter on', p.name === 'Altspieler' && settings.showFps === true, { p, lang, settings, url: page.url() });
    writeFileSync(join(out, 'old-player.json'), JSON.stringify(p));
  } else {
    await page.goto('https://games.nostalgiarealm.com/autobahnraser3/');
    const f0 = await Promise.race([page.waitForSelector('#edition-chooser .edition-card', { timeout: 60000 }).then(() => 'chooser'), waitForm(['TfrmIntro', 'TfrmMainScreen']).then(() => 'menu')]);
    const url = page.url();
    const lang = await page.evaluate(() => document.documentElement.lang);
    check('the old address lands on the German edition of A2 Racer 4, without the chooser', url === 'https://games.nostalgiarealm.com/a2racer4/?edition=de' && lang === 'de' && f0 === 'menu', { url, lang, f0 });
    let f = await waitForm(['TfrmIntro', 'TfrmMainScreen', 'TfrmPlayer', 'TfrmNewPlayer']);
    if (f === 'TfrmIntro') { await page.waitForTimeout(1500); await page.keyboard.press('Enter'); f = await waitForm(['TfrmMainScreen', 'TfrmPlayer', 'TfrmNewPlayer']); }
    await page.waitForTimeout(1000);
    await page.screenshot({ path: join(out, 'after-main.png') });
    const before = JSON.parse(readFileSync(join(out, 'old-player.json'), 'utf8'));
    const p = await player();
    const fps = await page.evaluate(() => window.__app.settings.get('showFps'));
    check('the old port\'s German player and setting are there', f !== 'TfrmNewPlayer' && p.name === before.name && p.euro === before.euro && fps === true, { f, p, before, fps });
  }
} catch (e) { check('ran to the end', false, String(e.stack || e).slice(0, 500)); await page.screenshot({ path: join(out, step + '-error.png') }); }
check('no page errors', errors.length === 0, errors.slice(0, 5));
writeFileSync(join(out, step + '.json'), JSON.stringify({ step, results }, null, 1));
await ctx.close();
process.exit(results.some((r) => !r.ok) ? 1 : 0);
