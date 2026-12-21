// Every round touch button keeps its label inside the circle, both editions, phone sizes in portrait
// and landscape, and the handbrake shows its pedal with no word (Rick, 2026-12-21; the German
// 'Handbremse' had run over the rim).
//   node tools/check-touch-labels.mjs [--url http://127.0.0.1:4180/]
import { chromium } from 'playwright';
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const url = arg('url', 'http://127.0.0.1:4180/');
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
let bad = 0;
for (const ed of ['nl', 'de']) for (const [w, h] of [[411, 834], [914, 331], [360, 740], [740, 360]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, deviceScaleFactor: 2.625 });
  const p = await ctx.newPage();
  await p.goto(`${url}?edition=${ed}&race=1&etappe=0&car=0`);
  await p.waitForFunction(() => window.__race && document.getElementById('loading').hidden, null, { timeout: 120000 });
  await p.waitForTimeout(1500);
  const hb = await p.evaluate(() => { const x = document.getElementById('touch-handbrake'); return { text: x.innerText.trim(), name: x.getAttribute('aria-label'), pedal: !!x.querySelector('img') }; });
  if (hb.text || !hb.name || !hb.pedal) { bad++; console.log('FAIL handbrake shows a word or lost its pedal or name', JSON.stringify(hb)); }
  const r = await p.evaluate(() => [...document.querySelectorAll('.touch-actions button')].filter((x) => x.offsetParent && x.innerText.trim()).map((x) => {
    const bb = x.getBoundingClientRect(); const t = x.querySelector('span') || x; const range = document.createRange(); range.selectNodeContents(t); const tb = range.getBoundingClientRect();
    const cx = bb.x + bb.width / 2, cy = bb.y + bb.height / 2, rr = bb.width / 2 - 2;
    const worst = Math.max(...[[tb.left, tb.top], [tb.right, tb.top], [tb.left, tb.bottom - 3], [tb.right, tb.bottom - 3]].map(([x, y]) => Math.hypot(x - cx, y - cy)));
    return { id: x.id, text: t.textContent, size: Math.round(bb.width), font: getComputedStyle(t).fontSize, inside: worst <= rr, over: Math.round(worst - rr) };
  }));
  for (const x of r) if (!x.inside) bad++;
  console.log(ed, w + 'x' + h, 'handbrake', JSON.stringify(hb), 'labels', r.map((x) => x.text + (x.inside ? '' : ' OUTSIDE')).join(', '));
  await ctx.close();
}
await b.close();
console.log(bad ? `FAIL ${bad} labels outside their button` : 'ok   all labels inside their button');
process.exitCode = bad ? 1 : 0;
