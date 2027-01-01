#!/usr/bin/env node
// Two faults in the communicator (FUN_0048abe0), hooks communicatorNext and communicatorPhoto:
//   1. The sender's photo has to come back after the dashboard key, 5, is pressed twice during a message.
//   2. A message that arrives while the panel slides away has to come on screen, with its photo.
// The messages are written into the game's own queue, as FUN_00489ec0 does. Node, no renderer and no sound.
//   node tools/check-communicator.mjs [--original] [--verbose]      A2R4_EDITION=de for German
// --original leaves the hooks out, for the game's own behaviour: both parts then fail.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Vfs } from '../source/host/vfs.js';
import { Race } from '../source/host/race.js';
import { pinRace } from '../source/host/race-setup.js';
import './edition-url.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const original = process.argv.includes('--original'), verbose = process.argv.includes('--verbose');
const de = process.env.A2R4_EDITION === 'de';
const gameDir = join(ROOT, de ? 'public/editions/de/game' : 'public/game');
const installDir = join(ROOT, de ? 'editions/de/prepared/game' : 'public/assets/game');
const HZ = 60, dt = 1 / HZ, DIK_5 = 0x06, SHOWN = 2, AWAY = 3, LEAVING = 0x1000002;

const vfs = new Vfs();
for (const name of readdirSync(installDir)) {
  const p = join(installDir, name);
  if (statSync(p).isFile()) vfs.addLazy(name, statSync(p).size, () => readFileSync(p));
}
pinRace(vfs, { etappe: 0, car: 0 });
let key5 = false;
const input = { mouseX: 0, mouseY: 0, keyDown: () => false, fillDeviceState(kind, p, size) {
  race.m.u8.fill(0, p, p + size);
  if (key5 && size === 256) race.m.u8[p + DIK_5] = 0x80;
} };
const race = new Race(JSON.parse(readFileSync(join(gameDir, 'spel.meta.json'), 'utf8')), {
  vfs, render: new Proxy({}, { get: () => () => {} }), input, audio: null, screen: { width: 640, height: 480 },
  tickSeconds: dt, clockStart: 1, fixedDate: 971434016000, onFlip() {}, onMessageBox: (c, t) => console.log('message', c, t), onStdout() {},
});
await race.instantiate(new WebAssembly.Module(readFileSync(join(gameDir, 'spel.wasm'))));
const { m } = race, v = m.view;
if (original) {
  for (const [name, addr] of [['communicatorNext', 0x0048a010], ['communicatorPhoto', 0x0048a230]]) {
    m.bindRaw('hook!' + name, 0, (esp, ecx, edx, eax) => m.__call(__at(addr), esp, eax, ecx, edx));
  }
}
race.boot();

const i32 = (a) => v.getInt32(a, true), comm = () => i32(__at(0x0071278c));
let ticks = 0, last = '';
const state = () => {
  const c = comm(), photo = i32(c + 0x250);
  return { panel: i32(c + 0x34), waiting: m.u8[c + 0x218], photo: photo ? m.u8[photo + 0x2c] : 0, message: i32(c + 0x2c4), hidden: i32(__at(0x00712784)) };
};
function tick() {
  if (!race.tick(dt)) throw new Error('the race ended');
  ticks++;
  const line = JSON.stringify(state());
  if (verbose && line !== last) console.log((ticks * dt).toFixed(2), line);
  last = line;
}
/** Ticks until `done` holds; false when it does not within `seconds`. */
function until(done, seconds) {
  for (let k = 0; k < seconds * HZ; k++) {
    if (done(state())) return true;
    tick();
  }
  return false;
}
function press5() {
  key5 = true;
  for (let k = 0; k < 6; k++) tick();
  key5 = false;
  for (let k = 0; k < 6; k++) tick();
}
/** Puts message `index` in the queue, alone, about the player's car. */
function send(index) {
  const c = comm(), message = i32(i32(i32(c + 0x2ac) + 4) + index * 4);
  v.setInt32(c + 0x2d0, message, true);
  v.setInt32(c + 0x2d4, i32(c + 0x260) + 10000, true);
  v.setInt32(c + 0x2d8, i32(__at(0x006fba58)), true);
  v.setInt32(c + 0x360, 1, true);
  return message;
}
let ok = true;
const check = (pass, what) => {
  ok &&= pass;
  console.log(`${pass ? 'ok  ' : 'FAIL'} ${what}`);
};

for (let k = 0; k < 10 * HZ; k++) tick();
check(until((s) => s.panel === AWAY && !s.message, 60), 'the communicator is away, nothing to say');
const first = send(77);
check(until((s) => s.message === first && s.panel === SHOWN && s.photo === 1, 5), 'a message comes in with its photo');
press5();
check(state().hidden === 1 && state().photo === 0 && state().message === first, '5 hides the dashboard and the photo');
press5();
check(state().hidden === 0 && state().photo === 1 && state().message === first, '5 again: the photo is back');
check(until((s) => s.message !== first && s.panel === LEAVING, 15) && state().photo === 0, 'the message ends, the panel slides away without a photo');
for (let k = 0; k < HZ; k++) tick();
check(state().panel === LEAVING, 'one second later it is still sliding');
const second = send(78);
check(until((s) => s.message === second && s.panel === SHOWN && s.photo === 1 && !s.waiting, 8), 'a message sent then comes on screen with its photo');
check(until((s) => s.message !== second && s.panel === AWAY, 20) && state().photo === 0, 'and it leaves again');
process.exit(ok ? 0 : 1);
