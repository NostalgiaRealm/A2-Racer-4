#!/usr/bin/env node
// The representative level of the testing scope (AGENTS.md) from a fresh browser profile: the
// edition chooser by click, a new player, a Quick race on etappe 0, Amsterdam, to its results. Then
// the Tour, whose first etappe is fixed (7 in both editions, not Amsterdam): a race below the
// qualifying place gives the lose screen and the same race again. Races are driven by the bot through
// the keyboard device at --speed. Then the browser closes and opens on the same profile: the
// edition, the saved player with its money and Tour place, and the Tour to the Garage.
//   A2R4_EDITION=de node tools/check-representative.mjs [--out evidence/representative/de] [--speed 8] [--url http://127.0.0.1:4180/]
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { EDITION } from './edition-url.mjs';

const opt = (name, def) => {
  const k = process.argv.indexOf('--' + name);
  return k < 0 ? def : process.argv[k + 1];
};
const out = opt('out', `evidence/representative/${EDITION}`);
const speed = Number(opt('speed', 8));
// --truck: the way of the 2026-12-25 crash report instead of the Tour: a new player, Quick race, De Schaduw's truck
// (car 7) on the Country etappe (9), a police chase after nine logged sections with rising damage
// (tools/check-truck-log.mjs), the race driven to its end (finished with
// results, out of time or wrecked), relaunch, the player kept.
const truck = process.argv.includes('--truck');
const base = opt('url', 'http://127.0.0.1:4180/');
mkdirSync(out, { recursive: true });
const profile = mkdtempSync(join(tmpdir(), 'a2r4-representative-'));
const args = ['--autoplay-policy=no-user-gesture-required', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'];
const results = {};
const record = (name, ok, detail) => {
  results[name] = { ok: !!ok, detail };
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}`, detail === undefined ? '' : JSON.stringify(detail).slice(0, 400));
};
const errors = [];

async function open() {
  const context = await chromium.launchPersistentContext(profile, { headless: true, args, viewport: { width: 1280, height: 720 } });
  const page = context.pages()[0] || (await context.newPage());
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 300)); });
  page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  return { context, page };
}

function helpers(page) {
  const form = () => page.evaluate(() => {
    const m = window.__app?.menu;
    if (!m) return 'none';
    const top = m.modals.at(-1) || m.screen;
    return window.__app.mode === 'race' ? 'race' : top ? top.constructor.className || top.constructor.name : 'none';
  });
  const waitForm = async (names, ms = 90000) => {
    const want = [].concat(names);
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
      const f = await form();
      if (want.includes(f)) return f;
      await page.waitForTimeout(150);
    }
    throw new Error(`waited for ${want.join('/')}, on ${await form()}`);
  };
  const click = async (name) => {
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
  };
  // Pictures are evidence, not checks: a capture Chromium refuses (seen under heavy machine load) is
  // tried once more after a moment, then noted and skipped.
  const shot = async (name) => {
    for (let k = 0; k < 2; k++) {
      try {
        return await page.screenshot({ path: join(out, name + '.png') });
      } catch (e) {
        if (k) console.log(`(no picture ${name}: ${String(e.message).split('\n')[0]})`);
        else await page.waitForTimeout(800);
      }
    }
  };
  const player = () => page.evaluate(() => {
    const p = window.__app.data.player;
    return { name: p.name, euro: p.euro, trackToDrive: p.trackToDrive, tourTrack: p.tourTrack?.index, reached: p.result?.trackReached, resultEuro: p.result?.euro };
  });
  return { form, waitForm, click, shot, player };
}

/** Drives one race to its end with the bot, then returns the screen after the results. With hold
 *  the bot leaves the car on the grid for that many real seconds first, so the race is lost. */
const TICK_SECONDS_CHECK = 1 / 60; // source/race-runner.js TICK_SECONDS
async function race(page, h, label, hold = 0) {
  // window.__race and window.__bot still hold the previous race until the new one has booted.
  await page.waitForFunction(() => window.__race && !window.__race.ended && window.__bot && window.__bot.m === window.__race.m && document.getElementById('loading').hidden, null, { timeout: 180000 }).catch(async (e) => {
    await h.shot(`${label}-no-start`);
    console.log('  no race start:', JSON.stringify(await page.evaluate(() => ({ loading: !document.getElementById('loading').hidden, text: document.getElementById('loading').innerText.slice(0, 200), mode: window.__app.mode }))));
    throw e;
  });
  await page.evaluate((s) => {
    const r = window.__app.runner;
    r.speed = s;
  }, speed);
  if (hold) {
    // Counted in game ticks (the runner calls bot.tick once per tick): hold real seconds at the run's
    // speed, as an unloaded machine plays them. Every key is let go on each held tick: the bot's last
    // tick may have left the throttle down, and the car then drove on. With real seconds and the keys
    // left as they were, a busy machine (2026-12-22, load 34) let the car qualify. 16 s (128 game seconds
    // at 8×) was still too few once: the opponents' rubber band let the held car finish third in
    // 748.8 s (1.3.2's run, load 27), so the hold is 32 s.
    const ticks = Math.round(hold * speed / TICK_SECONDS_CHECK);
    await page.evaluate(() => {
      const b = window.__bot;
      b.held = b.tick;
      b.heldTicks = 0;
      b.tick = () => {
        b.input.dik.fill(0);
        b.heldTicks++;
      };
    });
    await page.waitForFunction((n) => window.__bot.heldTicks >= n, ticks, { timeout: 300000, polling: 250 });
    await page.evaluate(() => { const b = window.__bot; b.tick = b.held; });
  }
  await page.waitForTimeout(2500);
  if (truck) {
    await page.waitForFunction(() => window.__race.clock.seconds > 20, null, { timeout: 120000 });
    await page.evaluate(() => {
      const { m } = window.__race;
      const at = window.__at;
      const i32 = (a) => m.i32[a >> 2];
      const player = i32(at(0x006fba58)), done = at(0x006fbab4);
      const length = i32(at(0x00715f04)) * i32(at(0x006fb8fc));
      const damage = m.call(at(0x00426f60), [player], at(0x005d3460)) + 0xc;
      const was = [i32(done), i32(damage)];
      m.u8.fill(0xff, at(0x005d2cb0), at(0x005d3110)); // nobody was here yet: the truck in front
      for (let s = 0; s < 9; s++) {
        m.i32[done >> 2] = Math.ceil(((s + 0.5) * length) / 20);
        m.i32[damage >> 2] = 60 + 13 * s;
        m.call(at(0x004128a0));
      }
      [m.i32[done >> 2], m.i32[damage >> 2]] = was;
      m.call(at(0x0041be70), [1, player, -1], at(0x005d3118));
    });
  }
  await h.shot(`${label}-race`);
  const t0 = Date.now();
  let shown = Date.now();
  while ((await h.form()) === 'race') {
    if (Date.now() - t0 > 900000) {
      await h.shot(`${label}-timeout`);
      throw new Error('race did not end in time');
    }
    if (Date.now() - shown > 60000) {
      shown = Date.now();
      console.log(`  ${label}: ${Math.round((shown - t0) / 1000)} s`, JSON.stringify(await page.evaluate(() => {
        const r = window.__race;
        const m = r?.m;
        const car = m && m.u32[window.__at(0x715e50) >> 2] + m.i32[window.__at(0x6fba58) >> 2] * 0xF0;
        return { loading: !document.getElementById('loading').hidden, bot: window.__bot?.state && { chunk: window.__bot.state.chunk, speed: Math.round(window.__bot.state.speed), stuck: window.__bot.stuck, attempts: window.__bot.attempts }, speed: m && Math.round(m.view.getFloat32(car + 0xC4, true)), clock: Math.round(r?.clock?.seconds), pause: r?.pause?.kind ?? 0, ended: r?.ended, suspended: window.__app.runner.suspended };
      })));
      await h.shot(`${label}-progress-${Math.round((shown - t0) / 1000)}`);
    }
    await page.waitForTimeout(500);
  }
  const ini = await page.evaluate(() => {
    const g = (k) => window.__app.vfs.parsedIni('game.ini').get('PLAYER', k);
    return { finished: g('FINISHED'), position: g('POSITION'), money: g('MONEY'), time: g('TRACKTIME'), outOfTime: g('Out_Of_Time'), wrecked: g('Total_Loss') };
  });
  // Out of time or wrecked: a Quick race goes straight back to the choice.
  if (truck && ini.finished !== '1') return { outcome: await h.waitForm('TfrmQuickRace', 60000), rank: null, ini, seconds: Math.round((Date.now() - t0) / 1000) };
  let f = await h.waitForm(['TfrmResults', 'TfrmHighScoreDlg', 'TfrmLoseChase', 'TfrmLoseNormal', 'TfrmQualify', 'TfrmWinNormal', 'TfrmTrack'], 60000);
  if (f === 'TfrmHighScoreDlg') {
    await page.keyboard.press('Enter');
    f = await h.waitForm(['TfrmResults', 'TfrmLoseNormal', 'TfrmQualify', 'TfrmWinNormal'], 30000);
  }
  let rank = null;
  if (f === 'TfrmResults') {
    await page.waitForTimeout(1200);
    rank = await page.evaluate(() => window.__app.data.playerPos);
    await h.shot(`${label}-results`);
    await h.click('btnNext');
    f = await h.waitForm(['TfrmLoseNormal', 'TfrmQualify', 'TfrmWinNormal', 'TfrmQuickRace', 'TfrmTrack'], 30000);
  }
  await page.waitForTimeout(1200);
  await h.shot(`${label}-outcome`);
  return { outcome: f, rank, ini, seconds: Math.round((Date.now() - t0) / 1000) };
}

/** From the Tour's screens to the race: Next until the race loads. */
async function toRace(page, h, label) {
  const seen = [];
  for (let k = 0; k < 12; k++) {
    const f = await h.form();
    seen.push(f);
    if (f === 'race') return seen;
    await h.shot(`${label}-${k}-${f}`);
    if (/^TfrmStartInfo/i.test(f)) await h.click('btnOk1').catch(() => h.click('btnOk'));
    else await h.click('btnNext');
    await page.waitForTimeout(900);
  }
  throw new Error('no race after ' + seen.join(' > '));
}

// --- First run: chooser, new player, the Tour's first race until a loss and its retry -----------
{
  const { context, page } = await open();
  const h = helpers(page);
  await page.goto(`${base}?bot=1&bench=1&speed=${speed}`);
  await page.waitForSelector('#edition-chooser .edition-card', { timeout: 60000 });
  await h.shot('01-chooser');
  await page.click(`.edition-card[lang=${EDITION}]`);
  await h.waitForm('TfrmIntro');
  await page.waitForTimeout(1500);
  const lang = await page.evaluate(() => document.documentElement.lang);
  record('chooser: the card opens its edition', lang === EDITION, { lang });
  await page.keyboard.press('Enter');
  await h.waitForm('TfrmNewPlayer');
  await page.waitForTimeout(600);
  await page.keyboard.type('Testrijder');
  await page.keyboard.press('Enter');
  await h.waitForm('TfrmMainScreen');
  await page.waitForTimeout(800);
  await h.shot('02-main');
  if (truck) {
    await h.click('optQuickRace');
    await h.click('btnNext');
    await h.waitForm('TfrmDifficulty');
    await h.click('btnNext');
    await h.waitForm('TfrmQuickRace');
    const chosen = () => page.evaluate(() => {
      const p = window.__app.data.player;
      return { track: p.qrTrack.indexInGame, car: p.qrChar.indexInGame };
    });
    for (let k = 0; k < 12 && (await chosen()).track !== 9; k++) await h.click('btnNextTrack');
    for (let k = 0; k < 12 && (await chosen()).car !== 7; k++) await h.click('btnNextChar');
    const choice = await chosen();
    await h.shot('02-truck-country');
    await h.click('btnNext');
    await page.waitForTimeout(600);
    if (/^TfrmStartInfo/i.test(await h.form())) await h.click('btnOk1').catch(() => h.click('btnOk'));
    const r = await race(page, h, '02-truck');
    record('the truck on the Country etappe: a chase in the lead, the race goes on to a real ending and back to the choice', choice.track === 9 && choice.car === 7 && (r.ini.finished === '1' ? r.rank !== null : r.ini.outOfTime === '1' || r.ini.wrecked === '1') && r.outcome === 'TfrmQuickRace', { choice, ...r });
    const kept = await h.player();
    await context.close();
    const again = await open();
    const h2 = helpers(again.page);
    await again.page.goto(`${base}?edition=${EDITION}`);
    await h2.waitForm('TfrmIntro');
    await again.page.keyboard.press('Enter');
    const after = await h2.waitForm(['TfrmMainScreen', 'TfrmPlayer', 'TfrmNewPlayer']);
    await again.page.waitForTimeout(1000);
    const reloaded = await h2.player();
    record('relaunch: the saved player comes back', after !== 'TfrmNewPlayer' && JSON.stringify(reloaded) === JSON.stringify(kept), { after, kept, reloaded });
    await again.context.close();
    finish();
  }
  // Quick race on Amsterdam: step through the track list until etappe 0.
  await h.click('optQuickRace');
  await h.click('btnNext');
  await h.waitForm('TfrmDifficulty');
  await h.click('btnNext');
  await h.waitForm('TfrmQuickRace');
  for (let k = 0; k < 12 && (await page.evaluate(() => window.__app.data.player.trackToDrive)) !== 0; k++) await h.click('btnNextTrack');
  const quickTrack = await page.evaluate(() => window.__app.data.player.trackToDrive);
  await h.shot('02-quick-amsterdam');
  await h.click('btnNext');
  await page.waitForTimeout(600);
  if (/^TfrmStartInfo/i.test(await h.form())) await h.click('btnOk1').catch(() => h.click('btnOk'));
  const quick = await race(page, h, '02-quick');
  record('Quick race on Amsterdam: finished, results shown, back to the track list', quickTrack === 0 && quick.ini.finished === '1' && quick.rank !== null && quick.outcome === 'TfrmQuickRace', { quickTrack, ...quick });
  await h.click('btnPrevious');
  await h.waitForm('TfrmDifficulty');
  await h.click('btnPrevious');
  await h.waitForm('TfrmMainScreen');
  await page.waitForTimeout(600);
  await h.click('optTour');
  await h.click('btnNext');
  await page.waitForTimeout(900);
  const route = await toRace(page, h, '03-tour');
  const first = await race(page, h, '04-first', 32);
  const before = await h.player();
  record('Tour, first etappe, the car held on the grid: the race ends with results and the lose screen', first.ini.finished === '1' && first.outcome === 'TfrmLoseNormal', { route, ...first, player: before });
  let retry = null;
  if (first.outcome === 'TfrmLoseNormal') {
    // Below the qualifying place: Next goes back to this etappe, the same race once more.
    await h.click('btnNext');
    await h.waitForm('TfrmTrack');
    const again = await h.player();
    await page.waitForTimeout(800);
    await toRace(page, h, '05-retry');
    retry = await race(page, h, '06-retry');
    record('lose and retry: the lose screen leads back to the same etappe and the race runs again', again.trackToDrive === before.trackToDrive && again.tourTrack === before.tourTrack && retry.ini.finished === '1', { again, ...retry });
  } else {
    record('lose and retry: the bot qualified, so no lose screen came up this run', false, first);
  }
  const lastOutcome = (retry || first).outcome;
  // On to the menu: the outcome screen's Next leads into the Tour, its Close to the main screen.
  if (lastOutcome !== 'TfrmTrack') await h.click('btnNext');
  await page.waitForTimeout(1200);
  const kept = await h.player();
  await h.shot('07-after');
  writeFileSync(join(out, 'player-before-exit.json'), JSON.stringify(kept, null, 1));
  // Qualifying on the Tour's current etappe opens the next one (ProcessQualify 0x49f100); a loss does not.
  const qualified = ['TfrmQualify', 'TfrmWinNormal'].includes(lastOutcome);
  record('the Tour moves on after qualifying only', kept.reached === (qualified ? 1 : 0), { lastOutcome, reached: kept.reached });
  await context.close();
  // --- Relaunch on the same profile ---------------------------------------------------------------
  const second = await open();
  const h2 = helpers(second.page);
  await second.page.goto(`${base}`);
  // The chooser asks on every visit, with the last edition picked in advance: Enter takes it.
  await second.page.waitForSelector('#edition-chooser .edition-card', { timeout: 60000 });
  const focused = await second.page.evaluate(() => document.activeElement?.lang);
  await second.page.keyboard.press('Enter');
  await h2.waitForm('TfrmIntro');
  record('relaunch: the chooser asks again with the last edition picked; Enter takes it', focused === EDITION && (await second.page.evaluate(() => document.documentElement.lang)) === EDITION, { focused });
  await second.page.keyboard.press('Enter');
  const after = await h2.waitForm(['TfrmMainScreen', 'TfrmPlayer', 'TfrmNewPlayer']);
  await second.page.waitForTimeout(1000);
  await h2.shot('08-relaunch');
  const reloaded = await h2.player();
  record('relaunch: the saved player comes back with its money and Tour place', after !== 'TfrmNewPlayer' && JSON.stringify(reloaded) === JSON.stringify(kept), { after, kept, reloaded });
  if (after === 'TfrmMainScreen') {
    await h2.click('optTour');
    await h2.click('btnNext');
    const seen = [];
    for (let k = 0; k < 8; k++) {
      await second.page.waitForTimeout(900);
      const f = await h2.form();
      seen.push(f);
      if (f === 'TfrmGarage') break;
      await h2.click('btnNext').catch((e) => seen.push(String(e.message).slice(0, 60)));
    }
    await h2.shot('09-garage');
    record('relaunch: the Tour reaches the Garage', seen.includes('TfrmGarage'), { seen });
  }
  await second.context.close();
}
function finish() {
  record('no page errors, console errors or failed requests', errors.filter((e) => !/Failed to load resource/.test(e) || /\b[45]\d\d\b/.test(e)).length === 0, errors.slice(0, 10));
  rmSync(profile, { recursive: true, force: true });
  writeFileSync(join(out, 'summary.json'), JSON.stringify({ edition: EDITION, speed, results }, null, 1));
  const failed = Object.values(results).filter((r) => !r.ok).length;
  console.log(`${Object.keys(results).length - failed} of ${Object.keys(results).length} checks passed`);
  process.exit(failed ? 1 : 0);
}
finish();
