#!/usr/bin/env node
// The radio lines the original never sends, made playable by the port (source/host/radio-lines.js,
// setting radioLines). Node, no renderer and no sound: it reads the communicator's memory.
//   1. communi.ini: the five categories have lines, the five racers' sections map to cars 0..4.
//   2. Every line of those categories is sent by name and lands in the game's queue; each moment
//      (lead of the player and of a racer, chase, escape, damage, both answers to Harry) picks a
//      line that fits it and that racer.
//   3. A race with the bot and the option on: the port's lines come on screen through the game.
//   4. The same race with the option off: the port sends nothing.
//   A2R4_EDITION=de node tools/check-radio-lines.mjs [--etappe 3] [--seconds 150] [--json out.json]
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Vfs } from '../source/host/vfs.js';
import { Race } from '../source/host/race.js';
import { pinRace } from '../source/host/race-setup.js';
import { GameInput } from '../source/input/keyboard.js';
import { Bot } from '../source/dev/bot.js';
import { parseCommuni, RESTORED } from '../source/host/radio-lines.js';
import { EDITION } from './edition-url.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const opt = (name, def) => {
  const k = process.argv.indexOf('--' + name);
  return k < 0 ? def : process.argv[k + 1];
};
const DE = EDITION === 'de';
const gameDir = join(ROOT, DE ? 'public/editions/de/game' : 'public/game');
const installDir = join(ROOT, DE ? 'editions/de/prepared/game' : 'public/assets/game');
const etappe = Number(opt('etappe', 3));
const seconds = Number(opt('seconds', 150));
const dt = 1 / 60;
const meta = JSON.parse(readFileSync(join(gameDir, 'spel.meta.json'), 'utf8'));
const wasm = new WebAssembly.Module(readFileSync(join(gameDir, 'spel.wasm')));

// The communicator, as radio-lines.js reads it: clock +0x260, on screen +0x2c4, queue +0x2d0
// (entries of 12 bytes: message, expiry, object) with its length at +0x360.
const COMM = __at(0x0071278c);
const failures = [];
const check = (ok, what) => {
  console.log((ok ? 'ok   ' : 'FAIL ') + what);
  if (!ok) failures.push(what);
};

async function boot(radioOn) {
  const vfs = new Vfs();
  for (const name of readdirSync(installDir)) {
    const p = join(installDir, name);
    if (statSync(p).isFile()) vfs.addLazy(name, statSync(p).size, () => readFileSync(p));
  }
  pinRace(vfs, { etappe, car: 0 });
  const noop = () => {};
  const host = {
    vfs, render: new Proxy({}, { get: () => noop }), audio: null, input: null,
    screen: { width: 640, height: 480 }, tickSeconds: dt, clockStart: 1, fixedDate: 971434016000,
    onFlip: noop, onMessageBox: (c, t) => console.log('MessageBox:', c, t), onStdout: noop,
    radioLines: () => radioOn,
  };
  const race = new Race(meta, host);
  await race.instantiate(wasm);
  const input = new GameInput(race.m);
  host.input = input;
  race.boot();
  return { race, input, bot: new Bot(race, input) };
}

function nameOf(m, msg) {
  const v = m.view;
  const chars = v.getInt32(msg + 0x20, true);
  const n = v.getInt32(msg + 0x24, true);
  let s = '';
  for (let k = 0; k < n && k < 64; k++) s += String.fromCharCode(m.u8[chars + k]);
  return s;
}

/** Runs the race with the bot; the names that come on screen, by second. */
function drive({ race, input, bot }, ticks) {
  const { m } = race;
  const v = m.view;
  const shown = [];
  let last = 0;
  for (let n = 0; n < ticks; n++) {
    bot.tick();
    if (!race.tick(dt)) {
      console.log('race ended at', (n * dt).toFixed(1), 's, game state', v.getInt32(__at(0x006fb8a0), true));
      break;
    }
    input.endTick();
    const comm = v.getInt32(COMM, true);
    const msg = comm ? v.getInt32(comm + 0x2c4, true) : 0;
    if (msg !== last && msg) shown.push({ s: +(n * dt).toFixed(1), name: nameOf(m, msg) });
    last = msg;
  }
  return shown;
}

const report = { edition: EDITION, etappe, seconds };

// 1. The data.
const { byName, byId } = parseCommuni(readFileSync(join(installDir, 'communi.ini'), 'latin1'));
report.lines = {};
for (const category of RESTORED) {
  const lines = byName.get(category) || [];
  report.lines[category] = lines.map((l) => l.name);
  check(lines.length > 0, `${category}: ${lines.length} lines`);
}
const cars = new Map();
for (const l of byId.values()) if (l.car !== null) cars.set(l.section, l.car);
check([0, 1, 2, 3, 4].every((c) => [...cars.values()].includes(c)), `racer sections by car: ${JSON.stringify(Object.fromEntries(cars))}`);

// 2. Each line lands in the game's queue (cleared after each, so none waits on another).
const a = await boot(true);
drive(a, 12 * 60);
{
  const { m } = a.race;
  const v = m.view;
  const comm = v.getInt32(COMM, true);
  const r = a.race.radioLines;
  const missing = [];
  let sent = 0;
  for (const category of RESTORED) {
    for (const l of byName.get(category) || []) {
      v.setInt32(comm + 0x360, 0, true);
      r.send(l.name);
      sent++;
      const queued = v.getInt32(comm + 0x360, true) === 1 && nameOf(m, v.getInt32(comm + 0x2d0, true)) === l.name;
      if (!queued) missing.push(l.name);
    }
  }
  v.setInt32(comm + 0x360, 0, true);
  report.queuedByName = { sent, missing };
  check(sent > 0 && !missing.length, `${sent} lines sent by name, all queued${missing.length ? '; missing ' + missing.join(' ') : ''}`);

  // Each moment, as tick() would send it once the radio is free. The player drives car 0.
  const inRace = new Set(r.opponents().map((o) => o.car).filter((c) => c !== 0));
  const rival = [...inRace][0];
  const moments = [
    [{ kind: 'lead', category: 'game_position_01', speaker: -1 }, (l) => l.car === null],
    [{ kind: 'lead', category: 'game_position_01', speaker: rival }, (l) => l.car === rival],
    [{ kind: 'chase', category: 'warning_about_harry', filter: (l) => !/^cpo/i.test(l.id) }, (l) => !/^cpo/i.test(l.id) && (l.car === null || inRace.has(l.car))],
    [{ kind: 'escape', category: 'warning_about_harry', filter: (l) => /^cpo/i.test(l.id) }, (l) => /^cpo/i.test(l.id)],
    [{ kind: 'damage', category: 'a_lotta_damage' }, () => true],
    [{ kind: 'reaction', category: 'reactions_on_warnings', racersOnly: true }, (l) => inRace.has(l.car)],
    [{ kind: 'reaction', category: 'reactions_on_challenge', racersOnly: true }, (l) => inRace.has(l.car)],
  ];
  report.moments = [];
  for (const [event, fits] of moments) {
    v.setInt32(comm + 0x360, 0, true);
    const sentBefore = r.sent.length;
    const ok = r.try(event, inRace);
    const name = v.getInt32(comm + 0x360, true) ? nameOf(m, v.getInt32(comm + 0x2d0, true)) : '';
    const line = byId.get(name);
    report.moments.push({ event: event.kind + (event.speaker !== undefined ? ' ' + event.speaker : ''), category: event.category, name });
    check(ok && r.sent.length === sentBefore + 1 && line && line.names.includes(event.category) && fits(line), `${event.kind}${event.speaker !== undefined ? ` (car ${event.speaker})` : ''}: ${name || 'nothing'} queued`);
  }
  v.setInt32(comm + 0x360, 0, true);
}

// 3. A race with the option on.
const on = await boot(true);
const shownOn = drive(on, seconds * 60);
const port = new Set(on.race.radioLines.sent.map((s) => s.name));
const heard = shownOn.filter((s) => port.has(s.name));
report.on = { sent: on.race.radioLines.sent, shown: shownOn };
check(on.race.radioLines.sent.length > 0, `option on: ${on.race.radioLines.sent.length} lines sent: ${on.race.radioLines.sent.map((s) => `${s.kind} ${s.name}`).join(', ')}`);
check(heard.length > 0, `option on: ${heard.length} of them on screen: ${heard.map((s) => `${s.s}s ${s.name}`).join(', ')}`);

// 4. The same race with the option off.
const off = await boot(false);
const shownOff = drive(off, seconds * 60);
report.off = { sent: off.race.radioLines.sent, shown: shownOff };
const restored = new Set(RESTORED.flatMap((c) => (byName.get(c) || []).map((l) => l.name)));
check(off.race.radioLines.sent.length === 0 && !shownOff.some((s) => restored.has(s.name)), `option off: nothing sent, ${shownOff.length} game messages, none from the restored categories`);

if (opt('json', null)) writeFileSync(opt('json'), JSON.stringify(report, null, 1));
console.log(failures.length ? `${failures.length} failed` : 'all passed');
process.exit(failures.length ? 1 : 0);
