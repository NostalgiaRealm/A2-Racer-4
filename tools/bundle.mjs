#!/usr/bin/env node
// Bundles source/ into public/src/ and copies the page shell.
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const out = join(ROOT, 'public');
mkdirSync(join(out, 'src'), { recursive: true });
const site = process.argv.includes('--minify');
const hash = createHash('sha256');
for (const dir of ['game', 'editions/de/game']) for (const name of ['spel.meta.json', 'spel.wasm']) hash.update(readFileSync(join(out, dir, name)));
export const raceBuild = site ? '-' + hash.digest('hex').slice(0, 10) : '';
await build({
  entryPoints: [join(ROOT, 'source/main.js')],
  bundle: true,
  format: 'esm',
  target: 'es2022',
  sourcemap: true,
  minify: site,
  define: { RACE_BUILD: JSON.stringify(raceBuild) },
  outfile: join(out, 'src/main.js'),
  legalComments: 'none',
  logLevel: 'warning',
});
cpSync(join(ROOT, 'source/index.html'), join(out, 'index.html'));
cpSync(join(ROOT, 'source/style.css'), join(out, 'src/style.css'));
console.log('bundled source/ to public/src/');
