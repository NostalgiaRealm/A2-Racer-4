import { firefox, webkit } from '/home/rick/Documents/Rebuilds/A2 Racer 4/node_modules/playwright/index.mjs';
const out = process.argv[2];
for (const [n, t] of [['firefox', firefox], ['webkit', webkit]]) {
  try {
    const b = await t.launch();
    const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
    await p.goto('http://127.0.0.1:4377/');
    await p.waitForSelector('#edition-chooser .edition-card');
    await p.waitForTimeout(1600);
    await p.screenshot({ path: `${out}/${n}.png` });
    const r = await p.evaluate(() => [...document.querySelectorAll('.edition-plate')].map((e) => Math.round(e.getBoundingClientRect().height)));
    console.log(n, 'ok, plate heights', r, 'focused', await p.evaluate(() => document.activeElement?.lang));
    await b.close();
  } catch (e) { console.log(n, 'not run:', String(e.message).split('\n')[0]); }
}
