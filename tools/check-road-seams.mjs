#!/usr/bin/env node
// Traffic that trips over the seams between the road's triangles (hook cornerOnEdge), measured as in the
// owner's patch notes (A2-Racer-4-Fixes, part 22): Bodensee, the player standing still at twelve start
// sections, traffic driving by itself. A jolt is a car of the normal traffic, upright and with no other
// car within 100 units, that loses 3.5 or more of its speed in 0.1 s; a fall is one that ends on its
// side or roof. Both are counted with the hook and without it, and the hook has to leave at most half of
// the jolts. Node, no renderer and no sound; six workers.
//   node tools/check-road-seams.mjs [--etappe 7] [--seconds 120] [--hz 60] [--verbose]
// A2R4_EDITION=de for German.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Vfs } from '../source/host/vfs.js';
import { Race } from '../source/host/race.js';
import { pinRace } from '../source/host/race-setup.js';
import './edition-url.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const opt = (name, def) => {
  const k = process.argv.indexOf('--' + name);
  return k < 0 ? def : process.argv[k + 1];
};
const de = process.env.A2R4_EDITION === 'de';
const etappe = Number(opt('etappe', 7)), seconds = Number(opt('seconds', 120)), hz = Number(opt('hz', 60)), dt = 1 / hz;
const TRAFFIC = de ? 0x00422050 : 0x00421f50; // the callback of a car of the normal traffic

async function run({ start, original }) {
  const gameDir = join(ROOT, de ? 'public/editions/de/game' : 'public/game');
  const installDir = join(ROOT, de ? 'editions/de/prepared/game' : 'public/assets/game');
  const vfs = new Vfs();
  for (const name of readdirSync(installDir)) {
    const p = join(installDir, name);
    if (statSync(p).isFile()) vfs.addLazy(name, statSync(p).size, () => readFileSync(p));
  }
  pinRace(vfs, { etappe, car: 0, laps: 1 });
  vfs.iniSet('game.ini', 'OPTIONS', 'STARTCHUNK', String(start));
  let race;
  const input = { mouseX: 0, mouseY: 0, keyDown: () => false, fillDeviceState(kind, p, size) { race.m.u8.fill(0, p, p + size); } };
  race = new Race(JSON.parse(readFileSync(join(gameDir, 'spel.meta.json'), 'utf8')), {
    vfs, render: new Proxy({}, { get: () => () => {} }), input, audio: null, screen: { width: 640, height: 480 }, tickSeconds: dt,
    clockStart: 1, fixedDate: 971434016000, onFlip() {}, onMessageBox: (c, t) => console.log('message', c, t), onStdout() {},
  });
  await race.instantiate(new WebAssembly.Module(readFileSync(join(gameDir, 'spel.wasm'))));
  const { m } = race, v = m.view;
  if (original) m.bindRaw('hook!cornerOnEdge', 20, (esp, ecx, edx, eax) => m.__call(__at(0x005055c0), esp, eax, ecx, edx));
  race.boot();
  const i32 = (a) => v.getInt32(a, true), f32 = (a) => v.getFloat32(a, true);
  const cars = new Map(), step = Math.round(hz / 20), out = { start, original, carSeconds: 0, cars: 0, jolts: [], falls: 0 };
  for (let k = 0; k < seconds * hz && race.tick(dt); k++) {
    if (k % step) continue;
    const at = (index) => {
      const car = i32(__at(0x00715e50)) + index * 0xf0, obj = i32(__at(0x0073b0d0)) + i32(car + 0x24) * 0xa9;
      return { index, car, x: f32(obj + 0x50), z: f32(obj + 0x58), up: f32(obj + 0x24), speed: f32(car + 0xc4) };
    };
    const now = [at(i32(__at(0x006fba58)))];
    for (let s = 0; s < 50; s++) {
      const index = i32(__at(0x005d1ba8) + s * 0x38);
      if (index > 0) now.push(at(index));
    }
    const seen = new Set();
    for (const c of now.slice(1)) {
      if (i32(c.car + 0x6c) !== TRAFFIC) continue;
      seen.add(c.index);
      let t = cars.get(c.index);
      // A slot gets its car a new place once it is out of sight.
      if (!t || Math.hypot(c.x - t.x, c.z - t.z) > 30) {
        cars.set(c.index, t = { speeds: [], quiet: 0, fell: false });
        out.cars++;
      }
      const alone = now.every((o) => o.index === c.index || Math.hypot(o.x - c.x, o.z - c.z) > 100);
      if (c.speed > 5) out.carSeconds += step * dt;
      if (--t.quiet < 0 && alone && t.speeds.length === 2 && t.up >= 0.9 && Math.max(...t.speeds) - c.speed >= 3.5) {
        out.jolts.push(i32(c.car + 0x34));
        t.quiet = 20;
      }
      if (c.up < 0.5 && !t.fell) {
        t.fell = true;
        out.falls++;
      }
      t.speeds = [...t.speeds, c.speed].slice(-2);
      Object.assign(t, { x: c.x, z: c.z, up: c.up });
    }
    for (const index of cars.keys()) if (!seen.has(index)) cars.delete(index);
  }
  return out;
}

if (!isMainThread) {
  parentPort.postMessage(await run(workerData));
} else {
  const jobs = [true, false].flatMap((original) => Array.from({ length: 12 }, (_, k) => ({ start: 15 + k * 32, original }))), results = [];
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (jobs.length) {
      results.push(await new Promise((resolve, reject) => {
        new Worker(new URL(import.meta.url), { workerData: jobs.shift(), argv: process.argv.slice(2) }).once('message', resolve).once('error', reject);
      }));
    }
  }));
  if (process.argv.includes('--verbose')) for (const r of results.sort((a, b) => a.start - b.start)) console.log(JSON.stringify(r));
  const [without, fixed] = [true, false].map((original) => {
    const runs = results.filter((r) => r.original === original), sum = (key) => runs.reduce((n, r) => n + r[key], 0);
    const jolts = runs.reduce((n, r) => n + r.jolts.length, 0);
    console.log(`${original ? 'without the hook' : 'with it'}: ${Math.round(sum('carSeconds'))} car-seconds driving, ${jolts} jolts, ` +
      `${((1000 * jolts) / sum('carSeconds')).toFixed(1)} per 1000, ${sum('falls')} of ${sum('cars')} cars fell over`);
    return jolts;
  });
  const pass = without >= 8 && fixed <= without / 2;
  console.log(pass ? 'ok   the hook leaves at most half of the jolts' : 'FAIL too many jolts left, or too few without the hook to compare');
  process.exit(pass ? 0 : 1);
}
