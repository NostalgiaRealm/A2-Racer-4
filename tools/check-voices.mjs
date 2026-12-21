#!/usr/bin/env node
// The T key's remarks: which passing samples (CPAnn_mm.WAV) each racer's list holds once a race has
// loaded, and what the radio does when the player presses T. Node, no renderer and no sound: it
// reads the radio's memory, it does not hear anything.
//   node tools/check-voices.mjs [--car 4] [--etappe 0] [--opponents 0] [--presses 4] [--json out.json]
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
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
const gameDir = join(ROOT, 'public/game');
const installDir = join(ROOT, 'public/assets/game');
const car = Number(opt('car', 4));
const etappe = Number(opt('etappe', 0));
const opponents = opt('opponents', '');
const presses = Number(opt('presses', 4));
const dt = 1 / 60;

// spel.dat: the radio object (ai_radio.cpp) and what the T key reads, docs/behavior/audio.md.
const RADIO = __at(0x005d3118);
const PASSING_LISTS = 0xec;       // 7 lists of 16 bytes: capacity, count, current, entries
const RADIO_SAMPLE = 0x1cc, RADIO_STATE = 0x1d8, RADIO_EVENT = 0x1dc;
const RACE_RUNNING = __at(0x006fb8c0);  // the flag the T key is tested behind, FUN_0044ea60
const NR_OPPONENTS = __at(0x005d2ab0);
const SOUND_TYPES = __at(0x006fbb70);
const DIK_T = 0x14;

const meta = JSON.parse(readFileSync(join(gameDir, 'spel.meta.json'), 'utf8'));
const vfs = new Vfs();
for (const name of readdirSync(installDir)) {
  const p = join(installDir, name);
  if (statSync(p).isFile()) vfs.addLazy(name, statSync(p).size, () => readFileSync(p));
}
pinRace(vfs, { etappe, car });
if (opponents !== '') vfs.iniSet('game.ini', 'OPTIONS', 'OPPONENTS', opponents);

const render = {
  freeTexture() {}, fillScreen() {}, blitToScreen() {}, loadTexture() {}, setBackground() {}, clear() {}, setViewport() {},
  beginScene() {}, endScene() {}, setRenderState() {}, setLightState() {}, setTransform() {}, drawPrimitive() {}, drawIndexed() {},
};
const dikDown = new Set();
let race;
const input = {
  mouseX: 0, mouseY: 0,
  keyDown: () => false,
  fillDeviceState(kind, p, size) {
    race.m.u8.fill(0, p, p + size);
    if (kind === 'keyboard') for (const k of dikDown) race.m.u8[p + k] = 0x80;
  },
};
const messages = [];
const host = {
  vfs, render, input, audio: null, screen: { width: 640, height: 480 }, tickSeconds: dt, clockStart: 1,
  fixedDate: 971434016000,
  onFlip() {}, onMessageBox: (c, t) => messages.push(c + ' | ' + t), onStdout() {},
};
race = new Race(meta, host);
await race.instantiate(new WebAssembly.Module(readFileSync(join(gameDir, 'spel.wasm'))));
const m = race.m;
const u32 = (a) => m.u32[a >> 2];
const list = (racer) => RADIO + PASSING_LISTS + racer * 16;

race.boot();
const result = {
  car, etappe, opponents: opponents === '' ? 'as shipped' : Number(opponents),
  nrOpponents: m.view.getInt32(NR_OPPONENTS, true),
  passingCounts: [0, 1, 2, 3, 4, 5, 6].map((r) => u32(list(r) + 4)),
  soundTypes: u32(SOUND_TYPES),
  presses: [],
  messages,
};

let n = 0;
const tick = () => { n++; return race.tick(dt); };
while (n < 3000 && !u32(RACE_RUNNING) && tick());
result.raceRunningAtTick = u32(RACE_RUNNING) ? n : null;
for (let k = 0; k < presses && u32(RACE_RUNNING); k++) {
  const states = [];
  const note = () => {
    const s = u32(RADIO + RADIO_STATE);
    if (states[states.length - 1] !== s) states.push(s);
  };
  dikDown.add(DIK_T);
  for (let i = 0; i < 6 && tick(); i++) note();
  dikDown.delete(DIK_T);
  const current = m.view.getInt32(list(car) + 8, true);
  const sample = u32(RADIO + RADIO_SAMPLE);
  for (let i = 0; i < 30 && tick(); i++) note();
  result.presses.push({ radioStates: states.map((s) => '0x' + s.toString(16)), listIndex: car < 7 ? current : null, sample });
}
console.log(JSON.stringify(result));
const out = opt('json', '');
if (out) writeFileSync(out, JSON.stringify(result, null, 2) + '\n');
