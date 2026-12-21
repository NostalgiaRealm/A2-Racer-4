// The edition chooser on every visit (since 1.3.1, as Laura's Happy Adventures asks for its language):
// a fresh profile, German picked, the page opened again (the chooser asks, German picked in advance),
// Dutch picked by mouse, again (Dutch in advance, Enter takes it), `?edition=de` straight in, and the
// switch in Options, Geavanceerd, tab Browser, straight into the other edition after its reload; the
// visit after that asks again. Needs `npm start` (A2R4_URL, default http://127.0.0.1:4180/).
//   node tools/check-edition-chooser.mjs [--out DIR]
import { chromium } from 'playwright';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const base = process.env.A2R4_URL || 'http://127.0.0.1:4180/';
const outArg = process.argv.indexOf('--out');
const out = outArg > 0 ? process.argv[outArg + 1] : 'evidence/edition-chooser';
mkdirSync(out, { recursive: true });
const profile = mkdtempSync(join(tmpdir(), 'a2r4-chooser-'));
const ctx = await chromium.launchPersistentContext(profile, { headless: true, viewport: { width: 1280, height: 720 }, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
const page = ctx.pages()[0] || (await ctx.newPage());
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
const results = [];
const check = (name, ok, info) => {
  results.push({ name, ok: !!ok, info });
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name} ${JSON.stringify(info ?? '').slice(0, 300)}`);
};
const form = () => page.evaluate(() => {
  const m = window.__app?.menu;
  const t = m && (m.modals.at(-1) || m.screen);
  return t ? t.constructor.className || t.constructor.name : 'none';
});
const waitForm = async (names, ms = 90000) => {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    const f = await form().catch(() => 'none');
    if (names.includes(f)) return f;
    await page.waitForTimeout(150);
  }
  throw new Error(`waited for ${names}, on ${await form()}`);
};
/** What the page shows first: the chooser (with the focused card) or the game's menu. */
const arrival = async () => {
  const first = await Promise.race([
    page.waitForSelector('#edition-chooser .edition-card', { timeout: 90000 }).then(() => 'chooser'),
    waitForm(['TfrmIntro', 'TfrmNewPlayer', 'TfrmMainScreen', 'TfrmPlayer', 'TfrmDisplaySettings']).then(() => 'menu'),
  ]);
  const focused = first === 'chooser' ? await page.evaluate(() => document.activeElement?.lang || null) : null;
  return { first, focused };
};
/** Pictures for the record only: a failed capture is noted, not a failed check. */
const shot = (name) => page.screenshot({ path: join(out, name + '.png') }).catch((e) => console.log(`(no picture ${name}: ${String(e.message).split('\n')[0]})`));
const lang = () => page.evaluate(() => document.documentElement.lang);
const afterChoice = async () => {
  await waitForm(['TfrmIntro', 'TfrmNewPlayer', 'TfrmMainScreen', 'TfrmPlayer']);
  return lang();
};

try {
  await page.goto(base);
  let a = await arrival();
  check('fresh profile: the chooser, Nederlands picked in advance', a.first === 'chooser' && a.focused === 'nl', a);
  await shot('1-fresh');
  await page.click('.edition-card[lang=de]');
  check('a click on Deutsch opens the German edition', (await afterChoice()) === 'de');

  await page.goto(base);
  a = await arrival();
  check('next visit: the chooser asks again, Deutsch picked in advance', a.first === 'chooser' && a.focused === 'de', a);
  await shot('2-again-de');
  await page.click('.edition-card[lang=nl]');
  check('a click on Nederlands opens the Dutch edition', (await afterChoice()) === 'nl');

  await page.reload();
  a = await arrival();
  check('a reload asks again, Nederlands picked in advance', a.first === 'chooser' && a.focused === 'nl', a);
  await page.keyboard.press('Enter');
  check('Enter takes the card picked in advance', (await afterChoice()) === 'nl');

  await page.goto(base + '?edition=de');
  a = await arrival();
  check('?edition=de goes straight into the German edition', a.first === 'menu' && (await lang()) === 'de', a);

  // Options' switch: Geavanceerd, tab Browser, the German radio, clicked with the mouse.
  await page.goto(base + '?form=TfrmDisplaySettings&edition=nl');
  await waitForm(['TfrmDisplaySettings']);
  await page.evaluate(() => {
    const m = window.__app.menu;
    (m.modals.at(-1) || m.screen).PageControl.select(2);
  });
  await page.waitForTimeout(400);
  const at = await page.evaluate(() => {
    const m = window.__app.menu;
    const f = m.modals.at(-1) || m.screen;
    const c = f.editionChoices.find((r) => r.value === 'de');
    const q = m.toScreenRect(f, c.x + c.w / 2, c.y + c.h / 2, 1, 1);
    return { x: q.x, y: q.y };
  });
  await shot('3-options-browser');
  await Promise.all([page.waitForEvent('load', { timeout: 60000 }), page.mouse.click(at.x, at.y)]);
  a = await arrival();
  check('Options, tab Browser, Deutsch: the page opens anew in German without the chooser', a.first === 'menu' && (await lang()) === 'de', { ...a, url: page.url() });

  await page.goto(base);
  a = await arrival();
  check('the visit after the switch asks again, Deutsch picked in advance', a.first === 'chooser' && a.focused === 'de', a);
  await shot('4-after-switch');
} catch (e) {
  check('ran to the end', false, String(e.stack || e).slice(0, 500));
  await page.screenshot({ path: join(out, 'error.png') }).catch(() => {});
}
check('no page errors', errors.length === 0, errors.slice(0, 5));
await ctx.close();
rmSync(profile, { recursive: true, force: true });
const passed = results.filter((r) => r.ok).length;
console.log(`${passed} of ${results.length} checks passed`);
writeFileSync(join(out, 'result.json'), JSON.stringify({ base, results }, null, 1) + '\n');
process.exit(passed === results.length ? 0 : 1);
