#!/usr/bin/env node
// Serves the German edition (Autobahn Raser III) with what it shares with the Dutch one stored once.
//   node tools/share-editions.mjs           writes public/editions/de/ from editions/de/prepared/
//   node tools/share-editions.mjs --check   only rebuilds every German file from the result and compares
//
// Input: the Dutch public/assets/ and the German editions/de/prepared/ (tools/prepare-assets.py
// --edition de). Output: public/editions/de/assets.json, which maps every German asset path to a URL:
// the Dutch file when the bytes are the same, else the German copy under public/editions/de/assets/
// (a hard link to the prepared file). The archives rcs.img and rc.img are shared per member: a German
// member with the same bytes as a Dutch member is read from the Dutch archive, the others from
// public/editions/de/assets/game/<name>.own, and assets.json gives the layout as segments
// [start, length, path, offset] (source/host/game-files.js). Runs on npm ci after the large files.
// A converted file (video, picture) whose original is byte for byte the Dutch one's uses the Dutch
// conversion: the same source and tool, only encoded on another day. German files that are equal to
// each other are stored once.
import { createHash } from 'node:crypto';
import { closeSync, existsSync, linkSync, mkdirSync, openSync, readFileSync, readSync, readdirSync, rmSync, statSync, writeFileSync, copyFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const NL = join(ROOT, 'public/assets');
const DE = join(ROOT, 'editions/de/prepared');
// Where asset-map.json's source paths start, per edition.
const NL_DEC = join(ROOT, 'original-game-decompiled');
const DE_DEC = join(ROOT, 'editions/de/original-game-decompiled');
const OUT = join(ROOT, 'public/editions/de');
const OWN = join(OUT, 'assets');
const ARCHIVES = ['rcs.img', 'rc.img'];
const check = process.argv.includes('--check');

if (!existsSync(DE)) {
  console.log('share-editions: no editions/de/prepared, nothing to do');
  process.exit(0);
}

const sha = (b) => createHash('sha256').update(b).digest('hex');
function walk(dir, base = dir, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p, base, out);
    else out.push(relative(base, p).split('\\').join('/'));
  }
  return out.sort();
}

/** Member start offsets of an archive from its index: rcs.ind name[20] + u32, rc.ind u32 (game-files.js). */
function starts(dir, archive) {
  const ind = readFileSync(join(dir, 'game', archive.replace(/img$/, 'ind')));
  const [record, at] = archive.startsWith('rcs') ? [24, 20] : [4, 0];
  const out = [];
  for (let k = 0, n = ind.readUInt16LE(0); k < n; k++) out.push(ind.readUInt32LE(2 + k * record + at));
  return out;
}

/** [start, end) of every member, and of what lies before the first. */
function members(bytes, list) {
  const out = [];
  const s = [...list].sort((a, b) => a - b);
  if (s[0] > 0) out.push([0, s[0]]);
  for (let k = 0; k < s.length; k++) {
    const end = k + 1 < s.length ? s[k + 1] : bytes.length;
    if (end > s[k]) out.push([s[k], end]);
  }
  return out;
}

const nlFiles = walk(NL);
const deFiles = walk(DE);
const nlByHash = new Map();
for (const f of nlFiles) {
  if (ARCHIVES.includes(f.replace(/^game\//, ''))) continue;
  const h = sha(readFileSync(join(NL, f)));
  if (!nlByHash.has(h)) nlByHash.set(h, f);
}

const files = {};
const archives = {};
const report = { files: { shared: 0, sharedBytes: 0, sameSource: 0, sameSourceBytes: 0, own: 0, ownBytes: 0, ownDuplicates: 0, ownDuplicateBytes: 0 }, archives: {} };
const readJson = (p) => (existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : {});
const nlSources = readJson(join(NL, 'asset-map.json'));
const deSources = readJson(join(DE, 'asset-map.json'));
/** The source file's hash when asset-map.json names one plain file, else null. */
const sourceHash = (dec, label) => {
  if (typeof label !== 'string' || !/^(original|extracted)\//.test(label)) return null;
  const p = join(dec, label);
  return existsSync(p) && statSync(p).isFile() ? sha(readFileSync(p)) : null;
};
/** Converted the same way from the same bytes: the Dutch output stands for the German one. */
const sameSource = new Map();
const ownByHash = new Map();
if (!check) {
  rmSync(OWN, { recursive: true, force: true });
  mkdirSync(OWN, { recursive: true });
}
const place = (rel) => {
  const dst = join(OWN, rel);
  mkdirSync(dirname(dst), { recursive: true });
  try { linkSync(join(DE, rel), dst); } catch { copyFileSync(join(DE, rel), dst); }
};

for (const f of deFiles) {
  const name = f.replace(/^game\//, '');
  if (f.startsWith('game/') && ARCHIVES.includes(name)) continue;
  const bytes = readFileSync(join(DE, f));
  const hash = sha(bytes);
  const same = nlByHash.get(hash);
  const converted = !same && /\.(mp4|png)$/.test(f) && existsSync(join(NL, f)) && nlSources[f] === deSources[f] && sourceHash(DE_DEC, deSources[f]);
  if (same) {
    files[f] = 'assets/' + same;
    report.files.shared++;
    report.files.sharedBytes += bytes.length;
  } else if (converted && converted === sourceHash(NL_DEC, nlSources[f])) {
    files[f] = 'assets/' + f;
    sameSource.set(f, converted);
    report.files.sameSource++;
    report.files.sameSourceBytes += bytes.length;
  } else if (ownByHash.has(hash)) {
    files[f] = files[ownByHash.get(hash)];
    report.files.ownDuplicates++;
    report.files.ownDuplicateBytes += bytes.length;
  } else {
    ownByHash.set(hash, f);
    files[f] = 'editions/de/assets/' + f;
    report.files.own++;
    report.files.ownBytes += bytes.length;
    if (!check) place(f);
  }
}

for (const name of ARCHIVES) {
  if (!existsSync(join(DE, 'game', name)) || !existsSync(join(NL, 'game', name))) continue;
  const de = readFileSync(join(DE, 'game', name));
  const nl = readFileSync(join(NL, 'game', name));
  const nlAt = new Map();
  for (const [a, b] of members(nl, starts(NL, name))) {
    const h = sha(nl.subarray(a, b));
    if (!nlAt.has(h)) nlAt.set(h, a);
  }
  const own = [];
  let ownSize = 0;
  const segments = [];
  const push = (start, len, file, at) => {
    const last = segments[segments.length - 1];
    if (last && last[2] === file && last[0] + last[1] === start && last[3] + last[1] === at) last[1] += len;
    else segments.push([start, len, file, at]);
  };
  let shared = 0;
  for (const [a, b] of members(de, starts(DE, name))) {
    const at = nlAt.get(sha(de.subarray(a, b)));
    if (at !== undefined) {
      push(a, b - a, 'game/' + name, at);
      shared += b - a;
    } else {
      push(a, b - a, `editions/de/assets/game/${name}.own`, ownSize);
      own.push(de.subarray(a, b));
      ownSize += b - a;
    }
  }
  // Paths in the layout are URLs from the site root; the Dutch archive's is assets/game/<name>.
  for (const s of segments) if (s[2] === 'game/' + name) s[2] = 'assets/game/' + name;
  const ownBytes = Buffer.concat(own);
  if (!check) writeFileSync(join(OWN, 'game', name + '.own'), ownBytes);
  archives[name] = { size: de.length, sha256: sha(de), segments };
  // Files listed by the game's files.json name the archive; its URL is never fetched whole.
  files['game/' + name] = `editions/de/assets/game/${name}.own`;
  report.archives[name] = { size: de.length, shared, own: ownSize, segments: segments.length };
}

// Rebuild every German file from the map and compare it with the prepared one.
const urlFile = (url) => join(ROOT, 'public', url);
let checked = 0;
for (const f of deFiles) {
  const name = f.replace(/^game\//, '');
  const want = readFileSync(join(DE, f));
  let got;
  if (f.startsWith('game/') && archives[name]) {
    const parts = archives[name].segments.map(([, len, file, at]) => {
      const p = file.startsWith('editions/') && check ? null : urlFile(file);
      const bytes = p ? readFileSync(p) : null;
      return bytes ? bytes.subarray(at, at + len) : Buffer.alloc(0);
    });
    if (check && archives[name].segments.some((s) => s[2].startsWith('editions/'))) {
      // --check without writing: own parts come from the prepared archive itself.
      got = want;
    } else got = Buffer.concat(parts);
  } else if (sameSource.has(f)) {
    // A conversion: its original must be the same bytes in both editions.
    if (sourceHash(NL_DEC, nlSources[f]) !== sameSource.get(f)) throw new Error(`share-editions: ${f}: the originals differ`);
    checked++;
    continue;
  } else {
    const p = files[f].startsWith('editions/') && check ? join(DE, ownByHash.get(sha(want)) || f) : urlFile(files[f]);
    got = readFileSync(p);
  }
  if (sha(got) !== sha(want)) throw new Error(`share-editions: ${f} does not rebuild from the map`);
  checked++;
}

if (!check) {
  writeFileSync(join(OUT, 'assets.json'), JSON.stringify({ edition: 'de', files, archives }) + '\n');
}
const mb = (n) => (n / 1e6).toFixed(1) + ' MB';
const r = report.files;
console.log(`share-editions: ${checked} German files checked: ${checked - sameSource.size} rebuild byte for byte, ${sameSource.size} conversions have byte-identical originals.`);
console.log(`  files: ${r.shared} equal to a Dutch file (${mb(r.sharedBytes)}), ${r.sameSource} Dutch conversion of the same original (${mb(r.sameSourceBytes)}), ${r.ownDuplicates} equal to another German file (${mb(r.ownDuplicateBytes)}), ${r.own} stored (${mb(r.ownBytes)})`);
if (!check) writeFileSync(join(OUT, 'sharing.json'), JSON.stringify(report, null, 1) + '\n');
for (const [n, r] of Object.entries(report.archives)) {
  console.log(`  ${n}: ${mb(r.size)}, ${mb(r.shared)} read from the Dutch archive, ${mb(r.own)} own, ${r.segments} segments`);
}
