#!/usr/bin/env node
// Builds the static site in dist/: minified bundle plus everything under public/.
import { cpSync, rmSync, mkdirSync, renameSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
process.argv.push('--minify');
const { raceBuild } = await import('./bundle.mjs');
const dist = join(ROOT, 'dist');
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
cpSync(join(ROOT, 'public'), dist, {
  recursive: true,
  filter: (p) => !p.endsWith('.map') && !p.endsWith('files-read.txt'),
});
for (const dir of ['game', 'editions/de/game']) for (const end of ['.meta.json', '.wasm']) renameSync(join(dist, dir, 'spel' + end), join(dist, dir, 'spel' + raceBuild + end));
console.log('dist/ ready. Serve it with: node tools/serve.mjs --dist');
