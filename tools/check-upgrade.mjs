#!/usr/bin/env node
// Website upgrade rehearsal (AGENTS.md, "Website upgrades for returning players and open tabs").
// Chromium with a persistent disposable profile (real HTTP and disk cache) on the real address,
// https://games.nostalgiarealm.com/a2racer4/. With --map the host goes to a local staging server
// (a browser-only host rule; its throwaway certificate trusted by SPKI, so the cache works as on
// the real site); without --map it is the live site. Real clicks and keys; races are driven by the
// bot through the keyboard device (?bot=1, at --speed). No injected saves, no mocked answers.
//
//   --step old     old build: new player "Upgrade", render scale 145% (1.5× from 1.3.0, MSAA 4×) and the FPS counter set in the
//                  race's settings panel, a Quick race on Amsterdam to its results (part of rcs.img
//                  cached); the browser closes
//   --step return  same profile after the switch: the new build, the language chooser, the
//                  player and settings kept (1.2.4's 145% becomes the nearest stop, 1.5×), the Tour's first
//                  etappe (unvisited) to its results; the browser closes and reopens: the chooser
//                  (every visit since 1.3.1), the player kept, the Tour to the Garage
//   --step tab     old build: player "Tab", a race on Amsterdam, back to the Dutch menu, then kept
//                  open through the switch (--wait-file). Without a reload: the Tour's first etappe (unvisited) to
//                  its results, from the old build's files only. Then closed and reopened: the new
//                  build, the player kept, the Tour to the Garage. With --unraced it has not raced
//                  before the switch
//   --step clean   a clean profile on the new build: Dutch and German Quick races on Amsterdam
//   --step relaunch  --player NAME: the profile opens on the new build at the chooser, its player kept
//   --step validators  a profile that raced on the new build, after the server gave rcs.img new
//                  validators on the same bytes: Amsterdam again; every range an exact 206, none
//                  sent with If-Range (read the server log for that), no whole-file answer
//
//   node tools/check-upgrade.mjs --step S --profile DIR --old-main HEX --new-main HEX
//        [--out DIR] [--map 127.0.0.1:8444 --spki B64] [--wait-file F] [--speed 8]
// --old-main and --new-main: the start of the SHA-256 of each build's src/main.js; a page's build is
// told by the main.js it received.
import { chromium } from 'playwright';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const opt = (name, def) => {
  const k = process.argv.indexOf('--' + name);
  return k < 0 ? def : process.argv[k + 1];
};
const step = opt('step');
const profile = opt('profile');
const out = opt('out', 'evidence/upgrade/staging');
const map = opt('map');
const spki = opt('spki');
const waitFile = opt('wait-file');
const oldMain = opt('old-main');
const newMain = opt('new-main');
const speed = Number(opt('speed', 8));
if (!['old', 'return', 'tab', 'clean', 'validators', 'relaunch'].includes(step) || !profile || !oldMain || !newMain) {
  console.error('usage: --step old|return|tab|clean|validators --profile DIR --old-main HEX --new-main HEX');
  process.exit(2);
}
const base = 'https://games.nostalgiarealm.com/a2racer4/';
const raceUrl = `${base}?bot=1&speed=${speed}`;
mkdirSync(out, { recursive: true });
const report = { step, profile, map: map || 'live', started: new Date().toISOString(), checks: [], notes: [], phases: {} };
const check = (name, ok, info) => {
  report.checks.push({ name, ok: !!ok, info });
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${step}: ${name} ${JSON.stringify(info ?? '')}`.slice(0, 500));
};

let ctx;
let page;
let requests = [];
let mains = [];
const errors = [];
async function launch() {
  const args = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'];
  if (map) args.push(`--host-resolver-rules=MAP games.nostalgiarealm.com ${map}`, `--ignore-certificate-errors-spki-list=${spki}`);
  ctx = await chromium.launchPersistentContext(profile, { headless: true, viewport: { width: 1280, height: 720 }, args });
  page = ctx.pages()[0] || (await ctx.newPage());
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push('console: ' + m.text().slice(0, 300)); });
  page.on('requestfinished', async (req) => {
    const r = await req.response().catch(() => null);
    if (!r) return;
    const url = req.url().replace(base, '/');
    const h = r.headers();
    const entry = { url, status: r.status(), range: req.headers().range, contentRange: h['content-range'], etag: h.etag, cached: r.fromServiceWorker() ? 'sw' : undefined };
    try { entry.size = (await req.sizes()).responseBodySize; } catch {}
    requests.push(entry);
    if (/\/src\/main\.js(\?|$)/.test(req.url())) {
      const body = await r.body().catch(() => null);
      if (body) mains.push(createHash('sha256').update(body).digest('hex'));
    }
  });
  page.on('requestfailed', (req) => { if (!/net::ERR_ABORTED/.test(req.failure()?.errorText || '')) requests.push({ url: req.url().replace(base, '/'), failed: req.failure()?.errorText }); });
}
const build = () => {
  const last = mains.at(-1) || '';
  return last.startsWith(oldMain) ? 'old' : last.startsWith(newMain) ? 'new' : last ? 'other:' + last.slice(0, 16) : 'none';
};
/** Requests since the last call, summed up, for the report. */
function phase(name) {
  const list = requests;
  requests = [];
  const summary = {
    requests: list.length,
    status: list.reduce((a, r) => ((a[r.status ?? 'failed'] = (a[r.status ?? 'failed'] || 0) + 1), a), {}),
    ranges: list.filter((r) => r.range).length,
    rangeNot206: list.filter((r) => r.range && r.status !== 206).map((r) => `${r.status} ${r.url} ${r.range}`),
    bytes: list.reduce((a, r) => a + (r.size || 0), 0),
    editionFiles: list.filter((r) => r.url.startsWith('/editions/')).length,
    notFound: list.filter((r) => r.status === 404 || r.failed).map((r) => r.url),
  };
  report.phases[name] = { ...summary, list };
  return { ...summary, list };
}
const shot = (name) => page.screenshot({ path: join(out, `${step}-${name}.png`) }).catch(() => {});

const form = () => page.evaluate(() => {
  const m = window.__app?.menu;
  if (!m) return 'none';
  const top = m.modals.at(-1) || m.screen;
  return window.__app.mode === 'race' ? 'race' : top ? top.constructor.className || top.constructor.name : 'none';
});
async function waitForm(names, ms = 120000) {
  const want = [].concat(names);
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    const f = await form().catch(() => 'none');
    if (want.includes(f)) return f;
    await page.waitForTimeout(150);
  }
  throw new Error(`waited for ${want.join('/')}, on ${await form()}`);
}
async function click(name) {
  const r = await page.evaluate((n) => {
    const m = window.__app.menu;
    const f = m.modals.at(-1) || m.screen;
    const c = f[n];
    if (!c) return { missing: Object.keys(f).filter((k) => /^(btn|opt|rb)/.test(k)) };
    for (let dy = 0.5; dy > 0.05; dy -= 0.1) for (let dx = 0.5; dx > 0.05; dx -= 0.1) {
      const fx = c.x + c.w * dx;
      const fy = c.y + c.h * dy;
      if (c.hit(fx, fy) && f.topAt(fx, fy) === c) {
        const q = m.toScreenRect(f, fx, fy, 1, 1);
        return { x: q.x, y: q.y };
      }
    }
    return { blocked: true };
  }, name);
  if (r.missing || r.blocked) throw new Error(`click ${name}: ${JSON.stringify(r)}`);
  await page.mouse.click(r.x, r.y);
  await page.waitForTimeout(400);
}
const player = () => page.evaluate(() => {
  const p = window.__app.data.player;
  return { name: p.name, euro: p.euro, trackToDrive: p.trackToDrive, tourTrack: p.tourTrack?.index, reached: p.result?.trackReached };
});
const storedSettings = () => page.evaluate(() => JSON.parse(localStorage.getItem('a2racer4.settings') || '{}'));

/** From the page's start to the Dutch main screen: the chooser if it asks, the intro, the player. */
async function toMain(newName) {
  const first = await Promise.race([
    page.waitForSelector('#edition-chooser .edition-card', { timeout: 120000 }).then(() => 'chooser'),
    waitForm(['TfrmIntro', 'TfrmMainScreen', 'TfrmPlayer', 'TfrmNewPlayer']).then(() => 'menu'),
  ]);
  let chooser = false;
  if (first === 'chooser') {
    chooser = true;
    await shot('chooser');
    await page.click('.edition-card[lang=nl]');
  }
  let f = await waitForm(['TfrmIntro', 'TfrmMainScreen', 'TfrmPlayer', 'TfrmNewPlayer']);
  if (f === 'TfrmIntro') {
    await page.waitForTimeout(1500);
    await page.keyboard.press('Enter');
    f = await waitForm(['TfrmMainScreen', 'TfrmPlayer', 'TfrmNewPlayer']);
  }
  const asked = f;
  if (f === 'TfrmNewPlayer' && newName) {
    await page.waitForTimeout(800);
    await page.keyboard.type(newName);
    await page.keyboard.press('Enter');
    f = await waitForm(['TfrmMainScreen']);
  } else if (f === 'TfrmPlayer') {
    // The player list: the saved player is selected; Next takes it.
    await page.waitForTimeout(800);
    await click('btnNext');
    f = await waitForm(['TfrmMainScreen']);
  }
  await page.waitForTimeout(800);
  return { chooser, asked, lang: await page.evaluate(() => document.documentElement.lang) };
}

/** Quick race on the given etappe (or the next one on the list), driven to its results. */
async function quickRace(label, etappe, settings) {
  await click('optQuickRace');
  await click('btnNext');
  await waitForm('TfrmDifficulty');
  await click('btnNext');
  await waitForm('TfrmQuickRace');
  const startTrack = await page.evaluate(() => window.__app.data.player.trackToDrive);
  if (etappe === 'next') await click('btnNextTrack');
  else for (let k = 0; k < 12 && (await page.evaluate(() => window.__app.data.player.trackToDrive)) !== etappe; k++) await click('btnNextTrack');
  const track = await page.evaluate(() => window.__app.data.player.trackToDrive);
  await click('btnNext');
  await page.waitForTimeout(600);
  if (/^TfrmStartInfo/i.test(await form())) await click('btnOk1').catch(() => click('btnOk'));
  await page.waitForFunction(() => window.__race && !window.__race.ended && window.__bot && window.__bot.m === window.__race.m && document.getElementById('loading').hidden, null, { timeout: 240000 });
  await page.waitForTimeout(1500);
  const audio = await page.evaluate(() => window.__app.masterGain?.context?.state ?? null).catch(() => null);
  let applied = null;
  if (settings) applied = await settings();
  await page.evaluate((s) => { window.__app.runner.speed = s; }, speed);
  await page.waitForTimeout(2000);
  await shot(`${label}-race`);
  const t0 = Date.now();
  while ((await form()) === 'race') {
    if (Date.now() - t0 > 900000) throw new Error(`${label}: the race did not end in time`);
    await page.waitForTimeout(500);
  }
  const ini = await page.evaluate(() => {
    const g = (k) => window.__app.vfs.parsedIni('game.ini').get('PLAYER', k);
    return { finished: g('FINISHED'), position: g('POSITION'), time: g('TRACKTIME') };
  });
  let f = await waitForm(['TfrmResults', 'TfrmHighScoreDlg', 'TfrmQuickRace'], 60000);
  if (f === 'TfrmHighScoreDlg') {
    await page.keyboard.press('Enter');
    f = await waitForm(['TfrmResults', 'TfrmQuickRace'], 30000);
  }
  let rank = null;
  if (f === 'TfrmResults') {
    await page.waitForTimeout(1200);
    rank = await page.evaluate(() => window.__app.data.playerPos);
    await shot(`${label}-results`);
    await click('btnNext');
    f = await waitForm(['TfrmQuickRace'], 30000);
  }
  // Back to the main screen.
  await click('btnPrevious');
  await waitForm('TfrmDifficulty');
  await click('btnPrevious');
  await waitForm('TfrmMainScreen');
  await page.waitForTimeout(800);
  return { startTrack, track, finished: ini.finished === '1', rank, ini, audio, applied, seconds: Math.round((Date.now() - t0) / 1000) };
}

/** The Tour's first etappe (7, not Amsterdam: a new player's Quick Race offers only Amsterdam),
 *  driven to its end; then the outcome screen's Next. */
async function tourRace(label) {
  await click('optTour');
  await click('btnNext');
  const seen = [];
  for (let k = 0; k < 12; k++) {
    await page.waitForTimeout(900);
    const f = await form();
    seen.push(f);
    if (f === 'race') break;
    if (/^TfrmStartInfo/i.test(f)) await click('btnOk1').catch(() => click('btnOk'));
    else await click('btnNext');
  }
  const track = await page.evaluate(() => window.__app.data.player.trackToDrive);
  await page.waitForFunction(() => window.__race && !window.__race.ended && window.__bot && window.__bot.m === window.__race.m && document.getElementById('loading').hidden, null, { timeout: 240000 });
  await page.waitForTimeout(1500);
  const audio = await page.evaluate(() => window.__app.masterGain?.context?.state ?? null).catch(() => null);
  await page.evaluate((s) => { window.__app.runner.speed = s; }, speed);
  await page.waitForTimeout(2000);
  await shot(`${label}-race`);
  const t0 = Date.now();
  while ((await form()) === 'race') {
    if (Date.now() - t0 > 900000) throw new Error(`${label}: the race did not end in time`);
    await page.waitForTimeout(500);
  }
  const finished = await page.evaluate(() => window.__app.vfs.parsedIni('game.ini').get('PLAYER', 'FINISHED'));
  let f = await waitForm(['TfrmResults', 'TfrmHighScoreDlg', 'TfrmLoseNormal', 'TfrmLoseChase', 'TfrmQualify', 'TfrmWinNormal', 'TfrmTrack'], 60000);
  if (f === 'TfrmHighScoreDlg') {
    await page.keyboard.press('Enter');
    f = await waitForm(['TfrmResults', 'TfrmLoseNormal', 'TfrmQualify', 'TfrmWinNormal'], 30000);
  }
  let rank = null;
  if (f === 'TfrmResults') {
    await page.waitForTimeout(1200);
    rank = await page.evaluate(() => window.__app.data.playerPos);
    await shot(`${label}-results`);
    await click('btnNext');
    f = await waitForm(['TfrmLoseNormal', 'TfrmLoseChase', 'TfrmQualify', 'TfrmWinNormal', 'TfrmTrack'], 30000);
  }
  await page.waitForTimeout(1000);
  await shot(`${label}-outcome`);
  return { seen, track, finished: finished === '1', rank, outcome: f, audio, seconds: Math.round((Date.now() - t0) / 1000) };
}

/**
 * In the race: the gear, the render scale by the arrow keys to the first stop at or above 145% (145%
 * in 1.2.4's 5% steps, 150% in the 0.25× steps since 1.3.0), MSAA 4× where the build has it, the FPS
 * counter by a click.
 */
async function setSettings() {
  await page.click('#race-settings');
  await page.waitForSelector('#set-scale', { state: 'visible', timeout: 10000 });
  await page.focus('#set-scale');
  for (let k = 0; k < 40 && Number(await page.inputValue('#set-scale')) < 145; k++) await page.keyboard.press('ArrowRight');
  if (await page.locator('#set-msaa').count()) await page.selectOption('#set-msaa', '4');
  const fps = await page.isChecked('#set-fps');
  if (!fps) await page.click('#set-fps');
  await page.click('#set-close');
  await page.waitForTimeout(500);
  return { scaleShown: await page.inputValue('#set-scale'), stored: await storedSettings() };
}

async function toGarage() {
  await click('optTour');
  await click('btnNext');
  const seen = [];
  for (let k = 0; k < 8; k++) {
    await page.waitForTimeout(900);
    const f = await form();
    seen.push(f);
    if (f === 'TfrmGarage') break;
    await click('btnNext').catch((e) => seen.push(String(e.message).slice(0, 60)));
  }
  await shot('garage');
  return seen;
}

async function relaunchCheck(name, before) {
  await ctx.close();
  mains = [];
  await launch();
  await page.goto(base);
  const start = await toMain(null);
  const p = await player();
  // Since 1.3.1 the chooser asks on every visit (before, only in a profile that had not chosen yet).
  check(`relaunch: new build, the chooser, the player "${name}" kept`, build() === 'new' && start.chooser && start.asked !== 'TfrmNewPlayer' && p.name === name && (!before || p.euro === before.euro), { build: build(), start, player: p, before });
  const seen = await toGarage();
  check('relaunch: the Tour reaches the Garage', seen.includes('TfrmGarage'), { seen });
  phase('relaunch');
}

try {
  await launch();
  if (step === 'old') {
    await page.goto(raceUrl);
    const start = await toMain('Upgrade');
    check('old build, fresh profile: a new player at the Dutch main screen', build() === 'old' && start.asked === 'TfrmNewPlayer', { build: build(), start });
    phase('start');
    const race = await quickRace('amsterdam', 0, setSettings);
    const p = await player();
    check('old build: Quick race on Amsterdam to its results, settings set in the race panel', race.track === 0 && race.finished && race.rank !== null && [145, 150].includes(race.applied?.stored?.renderScale) && race.applied?.stored?.showFps === true, { race, player: p });
    const net = phase('amsterdam');
    check('old build: the race read parts of rcs.img by ranges', net.ranges > 0 && net.rangeNot206.length === 0, { ranges: net.ranges, rangeNot206: net.rangeNot206 });
    report.player = p;
    report.settings = await storedSettings();
  } else if (step === 'return') {
    await page.goto(base);
    const start = await toMain(null);
    const p = await player();
    const stored = await storedSettings();
    const live = await page.evaluate(() => ({ renderScale: window.__app.settings.get('renderScale'), showFps: window.__app.settings.get('showFps'), msaa: window.__app.settings.get('msaa') }));
    check('returning profile: the new build at the same address', build() === 'new', { build: build(), mains });
    check('returning profile: the language chooser, then the Dutch menu', start.chooser && start.lang === 'nl', start);
    check('returning profile: the player from the old build, no new-player form', start.asked !== 'TfrmNewPlayer' && p.name === 'Upgrade', { start, player: p });
    // 1.2.4's 145% reads as the nearest stop, 1.5×; 1.3.0's 150% and MSAA stay as they were.
    check('returning profile: settings kept; render scale 1.5×, MSAA as saved', stored.showFps === true && live.showFps === true && live.renderScale === 150 && live.msaa === (stored.msaa ?? 0), { stored, live });
    phase('open');
    await page.goto(raceUrl);
    await toMain(null);
    const race = await tourRace('unvisited');
    const net = phase('unvisited');
    check('returning profile: an unvisited etappe (the Tour\'s first) to its results, with sound', race.track !== 0 && race.finished && race.rank !== null && race.audio === 'running', race);
    check('returning profile: exact 206 for each range, nothing missing', net.rangeNot206.length === 0 && net.notFound.length === 0, { ranges: net.ranges, rangeNot206: net.rangeNot206, notFound: net.notFound });
    await relaunchCheck('Upgrade', await player());
  } else if (step === 'tab') {
    await page.goto(raceUrl);
    const start = await toMain('Tab');
    check('old build, fresh profile: a new player', build() === 'old' && start.asked === 'TfrmNewPlayer', { build: build(), start });
    // --unraced: the tab fetches the race program only after the switch, and has to get the old one.
    if (!process.argv.includes('--unraced')) {
      const before = await quickRace('amsterdam', 0);
      check('old build: a race on Amsterdam, back to the Dutch menu', before.finished && (await form()) === 'TfrmMainScreen', before);
    }
    phase('before');
    await shot('waiting');
    // A mark on this document: still there after the switch means the tab was never reloaded.
    await page.evaluate(() => { window.__sameDocument = true; });
    if (waitFile) {
      writeFileSync(waitFile + '.ready', 'ready\n');
      console.log(`tab: waiting at the Dutch menu for ${waitFile}`);
      while (!existsSync(waitFile)) await new Promise((r) => setTimeout(r, 1000));
      await page.waitForTimeout(2000);
    }
    const race = await tourRace('unvisited');
    const net = phase('after-switch');
    // The old build is the main.js this page received (window.__at told 1.2.4 from 1.3.0, but every
    // build since 1.3.0 has it), and the document is the one marked before the switch.
    const stillOld = build() === 'old' && (await page.evaluate(() => window.__sameDocument === true));
    check('open tab, without a reload: still the old build; an unvisited etappe to its results', stillOld && race.track !== 0 && race.finished && race.rank !== null && race.audio === 'running', { stillOld, race });
    check('open tab: only the old build\'s files, exact 206 ranges, nothing missing', net.editionFiles === 0 && !net.list.some((r) => /\/src\/main\.js/.test(r.url)) && net.rangeNot206.length === 0 && net.notFound.length === 0, { requests: net.requests, ranges: net.ranges, status: net.status, notFound: net.notFound });
    await relaunchCheck('Tab', await player());
  } else if (step === 'relaunch') {
    await relaunchCheck(opt('player'), null);
  } else if (step === 'validators') {
    await page.goto(raceUrl);
    await toMain(null);
    const race = await quickRace('validators', 0);
    const net = phase('validators');
    check('after new validators on the same bytes: Amsterdam to its results; exact 206 ranges, no whole archive', race.finished && net.rangeNot206.length === 0 && !net.list.some((r) => /rcs\.img/.test(r.url) && r.status === 200), { race, requests: net.requests, ranges: net.ranges, bytes: net.bytes });
  } else if (step === 'clean') {
    await page.goto(raceUrl);
    const start = await toMain('Schoon');
    check('clean profile: the new build, the chooser, a new player', build() === 'new' && start.chooser && start.asked === 'TfrmNewPlayer', { build: build(), start });
    const nl = await quickRace('nl-amsterdam', 0);
    check('clean profile: Dutch Quick race on Amsterdam to its results', nl.track === 0 && nl.finished && nl.rank !== null, nl);
    phase('nl');
    await page.goto(`${base}?edition=de&bot=1&speed=${speed}`);
    const de = await toMain('Sauber');
    const deRace = await quickRace('de-amsterdam', 0);
    check('clean profile: German edition, its own new player, Quick race on Amsterdam to its results', de.lang === 'de' && de.asked === 'TfrmNewPlayer' && deRace.finished && deRace.rank !== null, { de, deRace });
    const net = phase('de');
    check('clean profile: the German race read its files and the Dutch shared ones, exact 206 ranges', net.editionFiles > 0 && net.rangeNot206.length === 0 && net.notFound.length === 0, { requests: net.requests, editionFiles: net.editionFiles, ranges: net.ranges });
  }
} catch (e) {
  check('ran to the end', false, String(e.stack || e).slice(0, 600));
  await shot('error');
}
check('no page errors', errors.length === 0, errors.slice(0, 8));
report.finished = new Date().toISOString();
report.mains = mains;
writeFileSync(join(out, `${step}.json`), JSON.stringify(report, null, 1));
await ctx?.close().catch(() => {});
const failed = report.checks.filter((c) => !c.ok).length;
console.log(`${step}: ${report.checks.length - failed} of ${report.checks.length} checks passed`);
process.exit(failed ? 1 : 0);
