#!/usr/bin/env node
// Cars on a fixed path (FUN_004161d0), on the highway stage: the two police cars that jump off a ramp
// (paths 6 and 7 of etappe8.pth) have to get past the top of it, height 188, on their wheels, and a car on level ground
// (path 5) has to end near its last point. On etappe 1 two cars that start close to their ramps (paths 0
// and 2) have to stay on their wheels. The player coasts from section 334, or drives from section 158 at full gas; the paths are set to
// start at a section on the way, so the cars have come to rest or, for the early ones, are just loaded.
// Node, no renderer and no sound.
//   node tools/check-path-cars.mjs [--hz 60] [--original] [--verbose]      A2R4_EDITION=de for German
// --original leaves the pathGuide hook out, for the game's own behaviour.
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
const original = process.argv.includes('--original'), verbose = process.argv.includes('--verbose');
const de = process.env.A2R4_EDITION === 'de';
const gameDir = join(ROOT, de ? 'public/editions/de/game' : 'public/game');
const installDir = join(ROOT, de ? 'editions/de/prepared/game' : 'public/assets/game');
const hz = Number(opt('hz', 60)), dt = 1 / hz;
const RAMP_TOP = 188, SECONDS = 8;
const SLOTS = __at(0x005d1ba8), CARS = __at(0x00715e50), OBJECTS = __at(0x0073b0d0), PATHS = __at(0x00709f10);

const meta = JSON.parse(readFileSync(join(gameDir, 'spel.meta.json'), 'utf8'));
const module = new WebAssembly.Module(readFileSync(join(gameDir, 'spel.wasm')));
const render = new Proxy({}, { get: () => () => {} });

/** Drives `paths` from the moment the player enters `section`; returns what each car did. */
async function run(section, etappe = 8, start = 338, paths = [5, 6, 7], gas = false) {
  const vfs = new Vfs();
  for (const name of readdirSync(installDir)) {
    const p = join(installDir, name);
    if (statSync(p).isFile()) vfs.addLazy(name, statSync(p).size, () => readFileSync(p));
  }
  pinRace(vfs, { etappe, car: 0, laps: 1 });
  vfs.iniSet('game.ini', 'OPTIONS', 'STARTCHUNK', String(start));
  let race;
  const input = { mouseX: 0, mouseY: 0, keyDown: () => false, fillDeviceState(kind, p, size) {
    race.m.u8.fill(0, p, p + size);
    if (gas && size === 256) race.m.u8[p + 0xc8] = 0x80; // the up arrow
  } };
  race = new Race(meta, {
    vfs, render, input, audio: null, screen: { width: 640, height: 480 }, tickSeconds: dt, clockStart: 1,
    fixedDate: 971434016000, onFlip() {}, onMessageBox: (c, t) => console.log('message', c, t), onStdout() {},
  });
  await race.instantiate(module);
  const { m } = race, v = m.view;
  if (original) m.bindRaw('hook!pathGuide', 0, (esp, ecx, edx, eax) => m.__call(__at(0x00415e40), esp, eax, ecx, edx));
  race.boot();
  const i32 = (a) => v.getInt32(a, true), f32 = (a) => v.getFloat32(a, true);
  const cars = new Map();
  for (const path of paths) {
    v.setInt32(PATHS + path * 0x340 - 8, section, true);
    cars.set(path, { path, started: -1, highest: -Infinity, distance: Infinity, upright: true, jumped: false });
  }
  for (let k = 0; k < 40 * hz && race.tick(dt); k++) {
    for (let s = 0; s < 50; s++) {
      const slot = SLOTS + s * 0x38, r = cars.get(i32(slot + 0x18));
      if (i32(slot) < 0 || !r || i32(slot + 0x14) < 1) continue;
      const car = i32(CARS) + i32(slot) * 0xf0, obj = i32(OBJECTS) + i32(car + 0x24) * 0xa9;
      if (r.started < 0 && f32(slot + 0x2c) + f32(slot + 0x30) > 0) r.started = k;
      if (r.started < 0 || k > r.started + SECONDS * hz) continue;
      const path = PATHS + r.path * 0x340, last = path + 0x14 + (i32(path + 0xc) - 1) * 16;
      r.highest = Math.max(r.highest, f32(obj + 0x54));
      r.distance = Math.hypot(f32(obj + 0x50) - f32(last), f32(obj + 0x58) - f32(last + 8));
      r.upright = f32(obj + 0x24) > 0.5;
      r.jumped ||= r.upright && f32(obj + 0x54) > RAMP_TOP;
      if (verbose && (k - r.started) % Math.round(hz / 4) === 0) {
        console.log(`  path ${r.path} t+${((k - r.started) * dt).toFixed(2)} at ${[0x50, 0x54, 0x58].map((o) => f32(obj + o).toFixed(1)).join(' ')}` +
          ` up ${f32(obj + 0x24).toFixed(2)} nose ${f32(obj + 0x34).toFixed(3)} speed ${f32(car + 0xc4).toFixed(1)} sideways ${f32(car + 0xbc).toFixed(2)}`);
      }
    }
  }
  return [...cars.values()];
}

let ok = true;
for (const section of String(opt('sections', '335,336,337,338,339')).split(',').map(Number)) {
  for (const r of await run(section)) {
    const pass = r.started >= 0 && (r.path === 5 ? r.distance < 20 : r.jumped);
    ok &&= pass;
    console.log(`${pass ? 'ok  ' : 'FAIL'} section ${section} path ${r.path}: ` + (r.started < 0 ? 'never started'
      : (r.path === 5 ? '' : r.jumped ? 'over the ramp, ' : 'not over the ramp, ') + `started at ${(r.started * dt).toFixed(1)} s, highest ${r.highest.toFixed(1)}, ${r.distance.toFixed(1)} from the last point, ${r.upright ? 'upright' : 'tipped over'}`));
  }
}
if (!process.argv.includes('--sections')) {
  for (const section of [158, 159, 160]) {
    for (const r of await run(section, 1, 162, [0, 2], true)) {
      const pass = r.started >= 0 && r.upright;
      ok &&= pass;
      console.log(`${pass ? 'ok  ' : 'FAIL'} etappe 1 section ${section} path ${r.path}: ${r.started < 0 ? 'never started' : r.upright ? 'on its wheels' : 'tipped over'}`);
    }
  }
}
process.exit(ok ? 0 : 1);
