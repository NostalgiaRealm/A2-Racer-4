// Which edition the browser checks open: A2R4_EDITION=de for Autobahn Raser III, else the Dutch one.
// With ?edition= in the URL the port skips its chooser (source/edition.js), which otherwise asks on every visit.
export const EDITION = process.env.A2R4_EDITION === 'de' ? 'de' : 'nl';

// Default evidence folder of a check: the German edition's goes under editions/de/, so a German
// run never overwrites the Dutch evidence.
export const evidence = (path) => (EDITION === 'de' ? 'editions/de/' : '') + path;

export function ed(url) {
  const u = new URL(url, 'http://127.0.0.1:4180/');
  if (!u.searchParams.has('edition')) u.searchParams.set('edition', EDITION);
  return /^https?:/.test(url) ? u.toString() : u.pathname + u.search;
}

// __at(dutch address): the same place in the edition's spel.dat (source/edition.js), here and in the
// page, where source/main.js puts it on window. Checks write native addresses as the Dutch ones.
import { at } from '../source/edition.js';
globalThis.__at = at;
