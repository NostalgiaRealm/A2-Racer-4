#!/usr/bin/env node
// Being arrested by the police (source/host/arrests.js, setting arrests). Node, no renderer and no
// sound, real key input:
//   on    The bot drives until police chase the player, then the player stops. The arrests count
//         1, 2, 3; the first two last 4 s, the race goes on and the police car leaves; the third is
//         the game over GEARRESTEERD, and game.ini says not finished, no total loss.
//   off   The same drive: the police car stands next to the stopped player, and nothing happens.
//   A2R4_EDITION=de node tools/check-arrests.mjs [--etappe 3] [--json out.json]
// The chase clock is set to 300 s, and the megaphone is asked to speak whenever police are near, as
// its tactic does by chance (event 5): the arrest speech must come through a busy radio.
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Vfs } from '../source/host/vfs.js';
import { Race } from '../source/host/race.js';
import { pinRace } from '../source/host/race-setup.js';
import { GameInput } from '../source/input/keyboard.js';
import { Bot } from '../source/dev/bot.js';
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
const limit = Number(opt('seconds', 260));
const dt = 1 / 60;
const meta = JSON.parse(readFileSync(join(gameDir, 'spel.meta.json'), 'utf8'));
const wasm = new WebAssembly.Module(readFileSync(join(gameDir, 'spel.wasm')));
// g_times_caught, only read here: 0x0043a910 adds one per arrest.
const CAUGHT = DE ? 0x0071e370 : 0x006c35c0;
const RADIO = __at(0x005d3118);
const DIK_UP = 0xc8, DIK_DOWN = 0xd0, VK_ENTER = 0x0d;
// Units, 10 to a metre: a player who wants to be arrested stops when the police are this near.
const STOP_AT = Number(opt('stop-at', 150));
const failures = [];
const check = (ok, what) => {
  console.log((ok ? 'ok   ' : 'FAIL ') + what);
  if (!ok) failures.push(what);
};

async function run(on) {
  const vfs = new Vfs();
  for (const name of readdirSync(installDir)) {
    const p = join(installDir, name);
    if (statSync(p).isFile()) vfs.addLazy(name, statSync(p).size, () => readFileSync(p));
  }
  pinRace(vfs, { etappe });
  // The menu's 92, 71 or 62 s would mostly end the race before the third arrest.
  vfs.iniSet('game.ini', 'PLAYER', 'CHECKPOINT_SPEED', '300');
  // No rivals, as on the chase tracks: they would draw the police.
  vfs.iniSet('game.ini', 'OPTIONS', 'OPPONENTS', '0');
  const noop = () => {};
  const messages = [];
  // Without sound every sample would end at once. Here each plays 3 s, so the radio is busy as with
  // sound: the megaphone line of the nearby police must give way to the arrest speech.
  const until = new Map();
  let clock = 0;
  const audio = new Proxy({
    play: (b, loop) => until.set(b, loop ? Infinity : clock + 3), stop: (b) => until.delete(b), isPlaying: (b) => (until.get(b) || 0) > clock,
  }, { get: (t, k) => t[k] || (() => 0) });
  const host = {
    vfs, render: new Proxy({}, { get: () => noop }), audio, input: null, screen: { width: 640, height: 480 },
    tickSeconds: dt, clockStart: 1, fixedDate: 971434016000, onFlip: noop, onStdout: noop,
    onMessageBox: (c, t) => messages.push(`${c}: ${t}`), arrests: () => on,
  };
  const race = new Race(meta, host);
  await race.instantiate(wasm);
  const input = new GameInput(race.m);
  host.input = input;
  race.boot();
  const bot = new Bot(race, input);
  const v = race.m.view;
  const i32 = (a) => v.getInt32(a, true);
  const state = () => i32(__at(0x006fb8a0));
  const player = i32(__at(0x006fba58));
  const speed = () => v.getFloat32(i32(__at(0x00715e50)) + player * 0xf0 + 0xc4, true);
  const place = (c) => {
    const o = i32(__at(0x0073b0d0)) + i32(i32(__at(0x00715e50)) + c * 0xf0 + 0x24) * 0xa9;
    return [v.getFloat32(o + 0x50, true), v.getFloat32(o + 0x58, true)];
  };
  const distance = (s) => {
    const [a, b] = [place(i32(s)), place(player)];
    return Math.hypot(a[0] - b[0], a[1] - b[1]);
  };
  const slots = () => Array.from({ length: 11 }, (_, k) => __at(0x005ce9e8) + (k + 6) * 0x294).filter((s) => i32(s) !== -1 && i32(s + 0x4c) === player);
  const r = { on, arrests: [], beside: 0, chases: 0, left: 0, frozen: 0, messages, speech: [] };
  let stopping = 0;
  let last = state();
  let n = 0;
  for (; n < limit * 60; n++) {
    const now = state();
    const chasing = now === 0 && slots().some((s) => i32(s + 4) === 0x18 && distance(s) < STOP_AT);
    // Stop for up to 6 s once a chasing car is near, then drive on for 3 s and look again.
    if (chasing) race.m.call(__at(0x0041be70), [5, player, -1], RADIO);
    if (stopping <= -180 && chasing) {
      stopping = 360;
      r.chases++;
    }
    if (now === 6) {
      // Enter ends the game over screen, after its first second.
      input.dik.fill(0);
      if (n % 60 === 0) input.pulseVk(VK_ENTER);
    } else if (stopping > 0 || now === 8) {
      input.dik.fill(0);
      if (speed() > 1) input.dik[DIK_DOWN] = 0x80;
      else if (speed() < -1) input.dik[DIK_UP] = 0x80;
    } else bot.tick();
    stopping--;
    clock = n * dt;
    const radioBefore = i32(RADIO + 0x1d8) ? i32(RADIO + 0x1dc) : 0;
    if (!race.tick(dt)) break;
    input.endTick();
    const after = state();
    if (after === 8 && last !== 8) r.arrests.push({ at: +(n * dt).toFixed(1), caught: i32(CAUGHT), overlay: race.overlayState, radioBefore });
    // Samples 101 to 105 of sound.ini: ARREST_1A, 1B, 2A, 3A, 3B.
    if (after !== 0 && i32(CAUGHT) && i32(RADIO + 0x1dc) === 3 && i32(RADIO + 0x1d8) === 10) r.speech[i32(CAUGHT) - 1] = i32(RADIO + 0x1cc);
    if (last === 8 && after !== 8 && r.arrests.length) {
      r.arrests.at(-1).seconds = +(n * dt - r.arrests.at(-1).at).toFixed(1);
      stopping = 0;
    }
    if (after === 6 && last !== 6) r.over = { at: +(n * dt).toFixed(1), mode: i32(__at(0x0059a190)), overlay: race.overlayState, caught: i32(CAUGHT) };
    if (now === 0 && slots().some((s) => race.arrests.closeAndStopped(s, player) && i32(s + 4) === 0x18)) r.beside++;
    // An arrested cop must go back to driving: nobody stays in ARREST past its 4 s.
    const held = slots().filter((s) => i32(s + 4) === 6).length;
    r.frozen = held ? r.frozen + 1 : 0;
    r.longestHold = Math.max(r.longestHold || 0, r.frozen);
    if (slots().some((s) => i32(s + 4) === 0x19 && i32(s + 8) === 6)) r.left++;
    last = after;
  }
  const ini = vfs.parsedIni('game.ini');
  r.seconds = +(n * dt).toFixed(1);
  r.ended = race.ended;
  r.besideSeconds = +(r.beside * dt).toFixed(1);
  r.saved = Object.fromEntries(['FINISHED', 'Out_Of_Time', 'Total_Loss'].map((k) => [k, ini.get('PLAYER', k)]));
  return r;
}

const [on, off] = [await run(true), await run(false)];
console.log(JSON.stringify(on));
console.log(JSON.stringify(off));
check(on.arrests.length >= 2 && on.arrests.every((a, k) => a.caught === k + 1), `on: arrests ${on.arrests.map((a) => `${a.caught} at ${a.at} s for ${a.seconds} s`).join(', ')}`);
check(on.arrests.slice(0, 2).every((a) => a.seconds >= 3.9 && a.seconds <= 4.2), 'on: the first two last 4 s, then the race goes on');
check(on.over && on.over.mode === 2 && on.over.overlay === 7 && on.over.caught === 3, `on: the third is the game over, overlay ${on.over?.overlay}, mode ${on.over?.mode}`);
check(on.left > 0 && on.longestHold < 4.3 * 60, `on: arresting cars drive on, held at most ${(on.longestHold * dt).toFixed(1)} s`);
check(on.ended && Number(on.saved.FINISHED) === 0 && Number(on.saved.Total_Loss) === 0, `on: race ended, game.ini ${JSON.stringify(on.saved)}`);
const SPEECH = [[101, 102], [103], [104, 105]];
check(SPEECH.every((ids, k) => ids.includes(on.speech[k])) && on.arrests.some((a) => a.radioBefore === 5), `on: speech samples ${on.speech.join(', ')}; the radio was busy with event ${on.arrests.map((a) => a.radioBefore).join(', ')}`);
check(off.besideSeconds > 1 && !off.arrests.length && off.over?.mode !== 2, `off: ${off.besideSeconds} s stopped beside a chasing police car, no arrest`);
check(!on.messages.length && !off.messages.length, 'no error message of the game');
if (opt('json', null)) writeFileSync(opt('json'), JSON.stringify({ edition: EDITION, etappe, on, off }, null, 1));
console.log(failures.length ? `${failures.length} failed` : 'all passed');
process.exit(failures.length ? 1 : 0);
