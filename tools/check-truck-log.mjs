#!/usr/bin/env node
// De Schaduw's truck (car 7) and the race's section log. The original keeps, for each of 7 racers and
// each twentieth of the race, the position and the damage (0x005d2cb0 and 0x005d2ee0, 7 x 20 each).
// The truck of the car update is racer 7: its damage went past the end, into the flag that pauses the
// opponents' thinking and the police radio's sample lists, and the next police call ended the race.
// Per car this drives the log's own writer through the 20 sections with rising damage, checks that
// nothing behind the tables changes, and has the police call on the way and at the end.
// Node, no renderer and no sound.
//   node tools/check-truck-log.mjs [--etappe 9] [--wasm DIR] [--json out.json]      A2R4_EDITION=de for German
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
const de = process.env.A2R4_EDITION === 'de';
const gameDir = opt('wasm', join(ROOT, de ? 'public/editions/de/game' : 'public/game'));
const installDir = join(ROOT, de ? 'editions/de/prepared/game' : 'public/assets/game');
const etappe = Number(opt('etappe', 9));
const dt = 1 / 60;

const LOG_WRITER = __at(0x004128a0), FIND_DAMAGE = __at(0x00426f60), RADIO_EVENT = __at(0x0041be70);
const POSITIONS = __at(0x005d2cb0), DAMAGES = __at(0x005d2ee0), BEHIND = __at(0x005d3110);
const DAMAGE_TABLE = __at(0x005d3460), RADIO = __at(0x005d3118), PLAYER_OBJ = __at(0x006fba58);
const DONE = __at(0x006fbab4), LAPS = __at(0x00715f04), WAYPOINTS = __at(0x006fb8fc);
const ROWS = 7, SECTIONS = 20;
const damageAt = (s) => 60 + 13 * s;
const PURSUIT = 1, BLOCKADE = 4, CHECK = 5;

const meta = JSON.parse(readFileSync(join(gameDir, 'spel.meta.json'), 'utf8'));
const module = new WebAssembly.Module(readFileSync(join(gameDir, 'spel.wasm')));
const render = new Proxy({}, { get: () => () => {} });

async function run(car) {
  const vfs = new Vfs();
  for (const name of readdirSync(installDir)) {
    const p = join(installDir, name);
    if (statSync(p).isFile()) vfs.addLazy(name, statSync(p).size, () => readFileSync(p));
  }
  pinRace(vfs, { etappe, car });
  let race;
  const messages = [];
  const input = { mouseX: 0, mouseY: 0, keyDown: () => false, fillDeviceState(kind, p, size) { race.m.u8.fill(0, p, p + size); } };
  race = new Race(meta, {
    vfs, render, input, audio: null, screen: { width: 640, height: 480 }, tickSeconds: dt, clockStart: 1,
    fixedDate: 971434016000, onFlip() {}, onMessageBox: (c, t) => messages.push(c + ' | ' + t), onStdout() {},
  });
  const r = { car, messages, error: null };
  try {
    await race.instantiate(module);
    const m = race.m;
    race.boot();
    for (let i = 0; i < 120; i++) race.tick(dt);
    const i32 = (a) => m.i32[a >> 2];
    // An undamaged log: whoever gets to a section first writes it.
    m.u8.fill(0xff, POSITIONS, DAMAGES + ROWS * SECTIONS * 4);
    const damage = m.call(FIND_DAMAGE, [i32(PLAYER_OBJ)], DAMAGE_TABLE) + 0xc;
    const behind = () => Buffer.from(m.u8.slice(BEHIND, BEHIND + 0x60)).toString('hex');
    const length = i32(LAPS) * i32(WAYPOINTS);
    r.tableIntact = true;
    const log = (s) => {
      const before = behind(), done = i32(DONE), damageWas = i32(damage);
      m.i32[damage >> 2] = damageAt(s);
      m.i32[DONE >> 2] = Math.ceil(((s + 0.5) * length) / SECTIONS);
      m.call(LOG_WRITER);
      m.i32[DONE >> 2] = done;
      m.i32[damage >> 2] = damageWas;
      if (behind() !== before) r.tableIntact = false;
    };
    r.ticks = 0;
    const police = (event) => {
      m.call(RADIO_EVENT, [event, i32(PLAYER_OBJ), -1], RADIO);
      for (let i = 0; i < 180; i++, r.ticks++) if (!race.tick(dt)) throw new Error(`the race ended ${i} ticks after police call ${event}`);
    };
    // First past nine sections, more damaged in each, then a chase: where the original stops.
    for (let s = 0; s < 9; s++) log(s);
    police(PURSUIT);
    for (let s = 9; s < SECTIONS; s++) log(s);
    const cell = (k, s) => i32(DAMAGES + (k * SECTIONS + s) * 4);
    const sections = Array.from({ length: SECTIONS }, (_, s) => s);
    r.rowFilled = car < ROWS ? sections.every((s) => cell(car, s) === damageAt(s)) : null;
    r.othersEmpty = Array.from({ length: ROWS }, (_, k) => k).filter((k) => k !== car)
      .every((k) => sections.every((s) => cell(k, s) === -1 || (k < 6 && s === 0)));
    for (const event of [BLOCKADE, CHECK, PURSUIT]) police(event);
  } catch (e) {
    r.error = e.message;
  }
  r.ok = !r.error && !messages.length && r.tableIntact && r.rowFilled !== false && r.othersEmpty;
  return r;
}

const results = [];
for (const car of [7, 0, 4, 6]) results.push(await run(car));
for (const r of results) {
  console.log(`${r.ok ? 'ok  ' : 'FAIL'} car ${r.car}: memory behind the log ${r.tableIntact ? 'intact' : 'overwritten'}, ` +
    `own row ${r.rowFilled === null ? 'none' : r.rowFilled ? 'filled' : 'wrong'}, others ${r.othersEmpty ? 'untouched' : 'written'}, ` +
    `${r.ticks ?? 0} ticks after the police calls${r.error ? ', ' + r.error : ''}${r.messages.length ? ', ' + r.messages.join(' / ') : ''}`);
}
if (opt('json')) writeFileSync(opt('json'), JSON.stringify({ edition: de ? 'de' : 'nl', etappe, results }, null, 1) + '\n');
process.exit(results.every((r) => r.ok) ? 0 : 1);
