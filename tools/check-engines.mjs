// Firefox and WebKit (Playwright's builds): in each edition the chooser clicked to its card and the
// intro reached, then a race on Amsterdam driven by the bot, with the car moving and sound running.
// Needs `npm start`. Chromium is covered by the other checks.
//   node tools/check-engines.mjs [--url http://127.0.0.1:4180/] [--out evidence/engines]
import { firefox, webkit } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const opt = (name, d) => { const k = process.argv.indexOf('--' + name); return k > 0 ? process.argv[k + 1] : d; };
const base = opt('url', 'http://127.0.0.1:4180/');
const out = opt('out', 'evidence/engines');
mkdirSync(out, { recursive: true });
const results = [];
const check = (name, ok, info) => {
  results.push({ name, ok: !!ok, info });
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name} ${JSON.stringify(info ?? '').slice(0, 260)}`);
};
const form = (page) => page.evaluate(() => {
  const m = window.__app?.menu;
  const t = m && (m.modals.at(-1) || m.screen);
  return t ? t.constructor.className || t.constructor.name : 'none';
});

for (const [engine, type] of [['firefox', firefox], ['webkit', webkit]]) {
  const browser = await type.launch();
  for (const ed of ['nl', 'de']) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    try {
      await page.goto(base);
      await page.waitForSelector('#edition-chooser .edition-card', { timeout: 60000 });
      await page.waitForTimeout(1200);
      await page.screenshot({ path: join(out, `${engine}-chooser.png`) }).catch(() => {});
      await page.click(`.edition-card[lang=${ed}]`);
      const t0 = Date.now();
      let f = 'none';
      while (Date.now() - t0 < 90000 && !['TfrmIntro', 'TfrmNewPlayer'].includes((f = await form(page).catch(() => 'none')))) await page.waitForTimeout(200);
      const lang = await page.evaluate(() => document.documentElement.lang);
      check(`${engine} ${ed}: the chooser card opens its edition`, ['TfrmIntro', 'TfrmNewPlayer'].includes(f) && lang === ed, { f, lang });
      await page.goto(`${base}?edition=${ed}&race=1&bot=1`);
      await page.waitForFunction(() => window.__race && window.__bot && document.getElementById('loading').hidden, null, { timeout: 180000 });
      await page.mouse.click(640, 360);
      await page.waitForTimeout(9000);
      const s = await page.evaluate(() => ({ speed: Math.round(window.__bot.state?.speed ?? 0), audio: window.__app.masterGain?.context?.state, lang: document.documentElement.lang }));
      await page.screenshot({ path: join(out, `${engine}-${ed}-race.png`) }).catch(() => {});
      check(`${engine} ${ed}: Amsterdam, the car drives, sound runs`, s.speed > 3 && s.audio === 'running' && s.lang === ed && errors.length === 0, { ...s, errors: errors.slice(0, 3) });
    } catch (e) {
      check(`${engine} ${ed}: ran to the end`, false, String(e.message).split('\n')[0]);
    }
    await ctx.close();
  }
  await browser.close();
}
const passed = results.filter((r) => r.ok).length;
console.log(`${passed} of ${results.length} checks passed`);
writeFileSync(join(out, 'summary.json'), JSON.stringify({ base, results }, null, 1) + '\n');
process.exit(passed === results.length ? 0 : 1);
