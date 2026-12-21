// Page entry point. The edition is settled first (edition.js): the game modules read its addresses,
// texts and file locations when they load, so they are imported only after that.
import { edition, storedChoice, choose, prepare, applyPage, at } from './edition.js';
import { chooseEdition } from './ui/edition-chooser.js';
import { fetchOk } from './fetch-retry.js';

async function main() {
  // Every visit asks, as Laura's Happy Adventures does, so another edition is one click away; the
  // last choice is picked in advance. `?edition=` and Options' switch go straight in.
  if (!edition.chosen) choose(await chooseEdition(document.body, storedChoice()));
  applyPage();
  await prepare(async (url) => (await fetchOk(url)).json());
  const { App } = await import('./app.js');
  const app = new App();
  window.__app = app;
  // For the checks in tools/: native addresses as the Dutch spel.dat has them, in this edition.
  window.__at = at;
  await app.start();
}

main().catch((e) => {
  document.getElementById('status').textContent = String(e && e.stack ? e.stack : e);
  console.error(e);
});
