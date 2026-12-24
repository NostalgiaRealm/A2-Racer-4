// The Help button with real clicks, in a fresh profile per edition: Hunny drawn below her balloon, a
// link of the balloon to its topic, the Index and back, both closed again, and the icon of the error
// dialog. Nothing may answer 4xx. Needs `npm start` (A2R4_URL, default http://127.0.0.1:4180/).
//   node tools/check-help.mjs [--out DIR]
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const base = process.env.A2R4_URL || 'http://127.0.0.1:4180/';
const outArg = process.argv.indexOf('--out');
const out = outArg > 0 ? process.argv[outArg + 1] : 'evidence/help';
mkdirSync(out, { recursive: true });
const results = [];
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });

async function run(ed) {
  const check = (name, ok, info) => {
    results.push({ edition: ed, name, ok: !!ok, info });
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${ed}: ${name} ${JSON.stringify(info ?? '').slice(0, 300)}`);
  };
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  const form = () => page.evaluate(() => {
    const m = window.__app?.menu;
    const f = m && (m.modals.at(-1) || m.screen);
    return f ? f.constructor.className || (f.panel ? 'HelpWindow' : f.constructor.name) : 'none';
  }).catch(() => 'none');
  const waitForm = async (...names) => {
    for (const t0 = Date.now(); Date.now() - t0 < 60000; await page.waitForTimeout(100)) {
      const f = await form();
      if (names.includes(f)) return f;
    }
    throw new Error(`${ed}: waited for ${names}, on ${await form()}`);
  };
  /** Clicks the middle of a component of the top form, found by expression. */
  const click = async (expr) => {
    const p = await page.evaluate((e) => {
      const m = window.__app.menu;
      const f = m.modals.at(-1) || m.screen;
      const c = new Function('f', 'return ' + e)(f);
      return m.toScreenRect(f, c.x + Math.min(c.w / 2, 30), c.y + c.h / 2, 1, 1);
    }, expr);
    await page.mouse.click(p.x, p.y);
  };
  try {
    await page.goto(`${base}?edition=${ed}`);
    if ((await waitForm('TfrmIntro', 'TfrmNewPlayer')) === 'TfrmIntro') {
      await page.waitForTimeout(1500);
      await page.keyboard.press('Enter');
      await waitForm('TfrmNewPlayer');
    }
    await page.waitForTimeout(800);
    await page.keyboard.type('Help');
    await page.keyboard.press('Enter');
    await waitForm('TfrmMainScreen');
    await page.waitForTimeout(800);

    await click('f.btnHelp');
    await waitForm('TBalloonForm');
    await page.waitForTimeout(2500);
    const hunny = await page.evaluate(() => {
      const f = window.__app.menu.modals.at(-1);
      // Her own pixels, drawn by the form itself on an empty canvas.
      const c = document.createElement('canvas');
      c.width = f.width;
      c.height = f.height;
      const g = c.getContext('2d');
      f.draw(g);
      const d = g.getImageData(0, f.balloonH + 6, 75, 150).data;
      let pixels = 0;
      for (let k = 3; k < d.length; k += 4) if (d[k]) pixels++;
      return { sheet: f.sheet && [f.sheet.width, f.sheet.height], pixels, links: f.components.length - 2 };
    });
    await page.screenshot({ path: join(out, `${ed}-hunny.png`) });
    check('the Help button shows the balloon with its links, and Hunny', hunny.sheet && hunny.pixels > 1000 && hunny.links > 0, hunny);

    await click('f.components[2]');
    await waitForm('HelpWindow', 'TfrmException2');
    const topic = await page.evaluate(() => { const f = window.__app.menu.modals.at(-1); return { title: f.titleBar?.textContent, chars: f.body?.textContent.length }; });
    await page.screenshot({ path: join(out, `${ed}-topic.png`) });
    check('a link of the balloon opens its topic', topic.title && topic.chars > 50, topic);
    await page.getByRole('button', { name: 'Index', exact: true }).click();
    const index = await page.evaluate(() => window.__app.menu.modals.at(-1).body.querySelectorAll('button').length);
    check('Index lists the keywords', index > 10, { index });
    await page.keyboard.press('Escape');
    await waitForm('TBalloonForm');
    await click('f.components[1]');
    await waitForm('TfrmMainScreen');
    check('the help text and Hunny close, back on the main screen', true);

    await page.evaluate(() => { window.__app.data.flow.unexpectedError(window.__app.menu, new Error('check-help')); });
    await waitForm('TfrmException2');
    await page.waitForTimeout(500);
    const icon = await page.evaluate(() => { const i = document.querySelector('[role=alertdialog] img'); return { src: i.src, width: i.naturalWidth }; });
    check('the error dialog has its icon', icon.width > 0, icon);
  } catch (e) {
    check('ran to the end', false, e.message);
  }
  check('no page errors, nothing missing', !errors.length, errors);
}

await Promise.all(['nl', 'de'].map(run));
await browser.close();
writeFileSync(join(out, 'summary.json'), JSON.stringify({ base, date: new Date().toISOString(), results }, null, 1));
const passed = results.filter((r) => r.ok).length;
console.log(`${passed} of ${results.length} checks passed`);
process.exit(passed === results.length ? 0 : 1);
