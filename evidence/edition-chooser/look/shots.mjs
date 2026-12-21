import { chromium } from '/home/rick/Documents/Rebuilds/A2 Racer 4/node_modules/playwright/index.mjs';
const out = process.argv[2];
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
for (const [name, w, h, mobile] of [['desktop', 1280, 720], ['phone-portrait', 390, 844, true], ['phone-landscape', 844, 390, true], ['tablet', 768, 1024, true], ['wide', 1920, 800]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: !!mobile, hasTouch: !!mobile, deviceScaleFactor: mobile ? 2 : 1 });
  const p = await ctx.newPage();
  await p.goto('http://127.0.0.1:4377/');
  await p.waitForSelector('#edition-chooser .edition-card');
  if (name === 'desktop') { await p.waitForTimeout(350); await p.screenshot({ path: `${out}/${name}-arriving.png` }); }
  await p.waitForTimeout(1500);
  await p.screenshot({ path: `${out}/${name}.png` });
  if (name === 'desktop') {
    await p.waitForTimeout(250); await p.screenshot({ path: `${out}/${name}-flash2.png` });
    await p.hover('.edition-card[lang=de]'); await p.waitForTimeout(300); await p.screenshot({ path: `${out}/${name}-hover-de.png` });
  }
  await ctx.close();
}
await b.close();
