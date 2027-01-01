// One run of spel.dat: the original starts the process anew for every race, and so
// does this: a new Race means a new wasm instance. Replaces WinMain 0x00458270, whose
// loop would block the browser: tick() is one pass of that loop.
import { Machine, GameExit } from './machine.js';
import { at, edition } from '../edition.js';
import { installWin32, VirtualClock } from './win32.js';
import { installDirectX } from './directx.js';
import { installCoreHooks } from './hooks.js';
import { RadioLines } from './radio-lines.js';
import { Arrests } from './arrests.js';

class BootDone extends Error {}

const FN = {
  SETTINGS: at(0x00448cd0), INIT_MAIN: at(0x004580e0), START_GAME: at(0x0044cf60),
  HANDLE_GAME: at(0x0044cb80), FOG_ZOOM: at(0x004517f0), COUNT_FRAME: at(0x0044e180),
  PUMP: at(0x00458020), COP_RADIO: at(0x0041c150), EXIT_MAIN: at(0x00458210),
};
const DATA = { RUNNING: at(0x006fb89c), COP_RADIO_OBJ: at(0x005d3118), SETTINGS_OBJ: at(0x006fa558), PAUSE_KIND: at(0x006fb8d8), OVERLAY_STATE: at(0x0071277c), CLOCK: at(0x007128b0), CLOCK_RING: at(0x00712868), CLOCK_INDEX: at(0x007128c0), TRAFFIC_SHARE: 0x003f1000, PLAYER_CAR: at(0x006fba5c), NR_OPPONENTS: at(0x005d2ab0) };
// The radio's lists of passing remarks, CPAnn_mm.WAV: 7 of 16 bytes at +0xec of the radio object.
const PASSING_LISTS = 0xec;
const VOICE_LISTS = 7;
// Vehicles on a fixed path, hook pathGuide: a climb is a point this far above the car, before which
// the nose (forward.y) is held up to CLIMB_NOSE by a push of CLIMB_PUSH per unit of mass and height,
// CLIMB_ARM ahead of the middle. Only at CLIMB_SPEED or faster with the gas under CLIMB_GAS: a car that
// stands or pulls away would rear up and go over. The values of the owner's patch.
const CLIMB = 20, CLIMB_NOSE = 0.2, CLIMB_PUSH = 40, CLIMB_ARM = 15, CLIMB_SPEED = 10, CLIMB_GAS = 50;
const UPRIGHT = Math.fround(0.9);
// Hook cornerOnEdge: a track triangle whose normal has at least this vertical part is ground.
const SEAM_FLOOR = Math.fround(0.7);
// The ring's first two samples: the counter's value at clock init (0x004581c1, after the level
// load at 0x004581aa), and the time from init to the first tick, 8.4 ms in the reference runs of
// the original (evidence/reference-wine/results.md). Ticks 1 to 3 then read 0.1 and tick 4 does
// not, as measured there.
const INIT_TO_FIRST_TICK = 0.0084;
// The three race clocks a dialog stops: FUN_0044ca80.
const PAUSED_CLOCKS = [0, 3, 0xb];
const VK = { P: 0x50, ESC: 0x1b, J: 0x4a, Y: 0x59, N: 0x4e };

export class Race {
  /** host: { vfs, render, audio, input, screen, onMessageBox, onStdout } */
  constructor(meta, host) {
    this.meta = meta;
    this.host = host;
    this.m = new Machine(meta);
    this.clock = new VirtualClock();
    host.clock = this.clock;
    this.ended = false;
    this.exitCode = null;
    this.tickSeconds = host.tickSeconds || 1 / 60;
    // GetTickCount seeds rand: start the clock at a varying offset. Tests pass a fixed one.
    this.clock.seconds = host.clockStart ?? (Date.now() % 100000) / 1000 + 1;
  }

  async instantiate(wasm) {
    const { m, host } = this;
    await m.instantiate(wasm);
    m.f32[DATA.TRAFFIC_SHARE >> 2] = Math.min(1, this.tickSeconds * 25);
    installWin32(m, host);
    installDirectX(m, host);
    installCoreHooks(m, host);
    m.bindRaw('hook!WinMain', 16, (esp) => {
      this.winMain = [m.u32[(esp + 4) >> 2], m.u32[(esp + 16) >> 2]];
      throw new BootDone();
    });
    this.installPause();
    // FUN_004a6700 under the fixed tick: see tools/recomp/replacements.py. The 4-entry ring is
    // kept, so the start of a race (dt capped at 0.1 for 3 ticks, by the two samples above) and
    // the return from a dialog read as in the original. Every sample after that is exactly one
    // tick. A steady ring gives dt one tick in its last bit either way, alternating: clock noise
    // puts the original's dt*300 just under or over 5 at 60 ticks per second, so the truncating
    // gas step of FUN_0046f2a0 mixes +4 and +5, and full gas takes 21 to 23 ticks, measured.
    const tick32 = Math.fround(this.tickSeconds);
    const tickBelow = new Float32Array([tick32]);
    new Uint32Array(tickBelow.buffer)[0]--;
    let samples = 0;
    let lowBit = false;
    m.bindRaw('hook!updateClock', 0, () => {
      const { f32 } = m;
      const c = DATA.CLOCK >> 2;
      f32[c + 2] = this.clock.seconds;
      const ring = m.u32[DATA.CLOCK_RING >> 2] >> 2;
      let k = m.i32[DATA.CLOCK_INDEX >> 2];
      m.i32[DATA.CLOCK_INDEX >> 2] = (k + 1) & 3;
      f32[ring + k] = samples === 0 ? this.clock.seconds : samples === 1 ? INIT_TO_FIRST_TICK : tick32;
      samples++;
      let steady = f32[ring + k] === tick32;
      let dt = Math.fround(f32[ring + k] * 0.5);
      let scale = 0.5;
      for (let n = 1; n <= 3; n++) {
        k = (k + 3) & 3;
        if (n < 3) scale *= 0.5;
        if (f32[ring + k] !== tick32) steady = false;
        dt = Math.fround(scale * f32[ring + k] + dt);
      }
      lowBit = !lowBit;
      f32[c + 3] = steady ? (lowBit ? tickBelow[0] : tick32) : dt;
      return 0;
    });
    m.bindRaw('hook!hudDraw', 0, (esp, ecx, edx, eax) => {
      const r = host.render;
      if (r) r.hud = true;
      if (host.hudLayout) host.hudLayout.apply();
      const out = m.__call(at(0x00484fc0), esp, eax, ecx, edx);
      if (host.hudLayout) host.hudLayout.restore();
      if (r) r.hud = false;
      return out;
    });
    // FUN_00443770 builds the player's shadow in world space from the car's pose at +0x10 of its
    // object (copied at 0x443ab8), the matrix the car is drawn with in the same tick.
    const shadowPose = new Float32Array(16);
    m.bindRaw('hook!playerShadow', 0, (esp, ecx, edx, eax) => {
      const r = host.render;
      if (r && r.beginPlayerShadow) {
        const car = m.u32[at(0x715e50) >> 2] + m.u32[(esp + 4) >> 2] * 0xf0;
        const obj = m.u32[at(0x73b0d0) >> 2] + m.view.getInt32(car + 0x24, true) * 0xa9 + 0x10;
        for (let k = 0; k < 16; k++) shadowPose[k] = m.view.getFloat32(obj + k * 4, true);
        r.beginPlayerShadow(shadowPose);
      }
      const out = m.__call(at(0x00443770), esp, eax, ecx, edx);
      if (r && r.endPlayerShadow) r.endPlayerShadow();
      return out;
    });
    // FUN_0041bde0 makes the radio's voice lists for the racers 0 to NrOpponents. A chase has no
    // opponents, so there only racer 0 got lists and the T key was silent for the other four. As
    // passing_voices does in the owner's patch 1.5.8, part 19: when that loop left the player's
    // racer out, make its list of passing remarks the way the loop does, FUN_0041c660 for 16
    // entries, then FUN_0041b9d0 for the numbers 0 to 15. Cars from 7 up have no list of their own.
    m.bindRaw('hook!voiceLists', 0, (esp, ecx, edx, eax) => {
      const out = m.__call(at(0x0041bde0), esp, eax, ecx, edx);
      const car = m.view.getInt32(DATA.PLAYER_CAR, true);
      if (car >= 0 && car < VOICE_LISTS && car > m.view.getInt32(DATA.NR_OPPONENTS, true)) {
        m.call(at(0x0041c660), [16], ecx + PASSING_LISTS + car * 16);
        for (let number = 0; number < 16; number++) m.call(at(0x0041b9d0), [car, number, 1], ecx);
      }
      return out;
    });
    // FUN_00415e40 pushes the cars of a road block or a ramp along their path. They drift off the line
    // to their next point, and once they hold their speed the nose drops and catches the foot of a
    // ramp. As path_guide does in the owner's patch 1.5.10, part 21: before those pushes, take away the
    // speed across the line at the car's middle, and hold the nose up while the next point is a climb.
    const bits = new DataView(new ArrayBuffer(4));
    const push = (car, force, ahead) => m.call(at(0x004a9830), [...force, 0, 0, ahead].map((x) => {
      bits.setFloat32(0, x);
      return bits.getUint32(0);
    }), car);
    m.bindRaw('hook!pathGuide', 0, (esp, ecx, edx, eax) => {
      const v = m.view, f32 = (a) => v.getFloat32(a, true), i32 = (a) => v.getInt32(a, true);
      const car = i32(at(0x00715e50)) + i32(esp + 4) * 0xf0, controls = i32(esp + 8);
      const obj = i32(at(0x0073b0d0)) + i32(car + 0x24) * 0xa9;
      const path = at(0x00709f10) + i32(controls - 0x10) * 0x340, next = i32(controls - 0x14);
      if (next < i32(path + 0xc) && f32(obj + 0x24) >= UPRIGHT) {
        const point = path + 0x14 + next * 16;
        const dx = f32(point) - f32(obj + 0x50), dz = f32(point + 8) - f32(obj + 0x58), length2 = dx * dx + dz * dz;
        if (length2 >= 1) {
          const speed = (axis) => [0, 1, 2].reduce((sum, k) => sum + f32(car + 0xbc + k * 4) * f32(obj + 0x10 + k * 16 + axis * 4), 0);
          // The push routine applies a tenth of what it gets. +0xb0 is 1 / mass.
          const share = m.f32[DATA.TRAFFIC_SHARE >> 2] / f32(car + 0xb0);
          const across = (-10 * share * (speed(2) * dx - speed(0) * dz)) / length2;
          const low = CLIMB_NOSE - f32(obj + 0x34);
          const holds = f32(car + 0xc4) >= CLIMB_SPEED && f32(controls + 4) < CLIMB_GAS;
          const lift = holds && low > 0 && f32(point + 4) - f32(obj + 0x54) >= CLIMB ? low * CLIMB_PUSH * share : 0;
          push(car, [-dz * across, 0, dx * across], 0);
          if (lift) {
            push(car, [0, -lift, 0], -CLIMB_ARM);
            push(car, [0, lift, 0], CLIMB_ARM);
          }
        }
      }
      return m.__call(at(0x00415e40), esp, eax, ecx, edx);
    });
    // FUN_005055c0 works out the contact of a body's corner with an edge: its direction runs from the edge
    // to the corner. Every triangle of the track is a loose plate to the engine, so a car that slides over
    // the seam of two triangles in one plane runs into an edge that is not there, and can go over. As
    // seam_normal does in the owner's patch 1.5.11, part 22: for an edge of a fixed body, when its triangle
    // is ground and the corner is not under it, take the direction straight into that triangle.
    m.bindRaw('hook!cornerOnEdge', 20, (esp, ecx, edx, eax) => {
      const v = m.view, f32 = (a) => v.getFloat32(a, true), u32 = (a) => v.getUint32(a, true);
      const edge = u32(esp + 8), frame = u32(esp + 12), result = u32(esp + 16);
      const out = m.__call(at(0x005055c0), esp, eax, ecx, edx);
      // The kinds of the two parts, 0 a corner and 1 an edge, and whether the second body can move.
      if (m.u8[ecx + 0x16] !== 0 || m.u8[ecx + 0x2a] !== 1 || !(m.u8[u32(u32(ecx + 0x24) + 0xa4)] & 0x0c)) return out;
      const saved = m.esp, corner = (saved - 96) & ~7;
      m.esp = corner;
      const [p, q, r] = [4, 8, 12].map((k) => {
        m.call(at(0x0050a110), [(edge & ~15) + k, frame, corner]);
        return [0, 8, 16].map((o) => v.getFloat64(corner + o, true));
      });
      m.esp = saved;
      const a = q.map((x, k) => x - p[k]), b = r.map((x, k) => x - p[k]);
      const n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
      const length = Math.hypot(...n);
      if (!(Math.abs(n[1]) >= SEAM_FLOOR * length) || length === 0) return out;
      // The engine's y axis points down, and so does the direction of a body that lies on the ground.
      const down = n.map((x) => x / (n[1] < 0 ? -length : length));
      const depth = down.reduce((sum, x, k) => sum + x * (v.getFloat64(result + 0x20 + k * 8, true) - p[k]), 0);
      if (depth > 0) return out;
      // The first friction direction at +0x80 stays square to it; the engine brings it back to length 1.
      const along = down.reduce((sum, x, k) => sum + x * f32(result + 0x80 + k * 4), 0);
      down.forEach((x, k) => {
        v.setFloat32(result + k * 4, x, true);
        v.setFloat32(result + 0x80 + k * 4, f32(result + 0x80 + k * 4) - along * x, true);
      });
      return out;
    });
    // FUN_0048a010 takes the communicator's next message, also while the panel slides away (state 0x1000002).
    // It only slides back in from "away", so that message stayed out of sight for its whole time and held up
    // the rest. As msg_wait does in the owner's patch 1.6.1, part 24: leave it in the queue until then.
    m.bindRaw('hook!communicatorNext', 0, (esp, ecx, edx, eax) =>
      m.i32[(ecx + 0x360) >> 2] !== 0 && m.i32[(ecx + 0x34) >> 2] === 0x1000002 ? 0 : m.__call(at(0x0048a010), esp, eax, ecx, edx));
    // FUN_0048a230 shows the sender's photo once per message; the dashboard key, 5, hides it and brings back
    // only the panel. As photo_back does there: show it while its message is up. With the dashboard off the
    // caller, FUN_0048abe0, hides it again right after this.
    m.bindRaw('hook!communicatorPhoto', 0, (esp, ecx, edx, eax) => {
      const out = m.__call(at(0x0048a230), esp, eax, ecx, edx);
      const photo = m.u32[(ecx + 0x250) >> 2];
      if (photo && !m.u8[ecx + 0x218] && m.i32[(ecx + 0x34) >> 2] === 2) m.call(m.u32[(m.u32[photo >> 2] + 0x20) >> 2], [1], photo);
      return out;
    });
    // The radio lines the original never sends, while the setting is on (host.radioLines()).
    if (host.radioLines) this.radioLines = new RadioLines(m, host, host.radioLines, host.onRadioLine);
    // The police arresting a player who stops, while the setting is on (host.arrests()).
    if (host.arrests) this.arrests = new Arrests(m, host.arrests, this.tickSeconds);
    if (host.installHooks) host.installHooks(m, this);
    return this;
  }

  /** FUN_0044ca80 up to the point where the original spins on the keyboard. */
  installPause() {
    const { m } = this;
    m.bindRaw('hook!pauseBegin', 0, () => {
      const kind = m.u32[DATA.PAUSE_KIND >> 2];
      const volume = m.call(at(0x004ce0d0), [4]);
      m.call(at(0x004ce030), [4, 0]);
      for (const c of PAUSED_CLOCKS) m.call(at(0x00448330), [c]);
      m.call(at(0x0042e440));
      this.pause = { kind, volume, stage: 0, key: -1, scan: 0, seen: false };
      if (this.host.onPauseChange) this.host.onPauseChange(kind);
      return 0;
    });
  }

  /** The keyboard waits of FUN_0044c990 and FUN_0044c9f0, one step per tick. */
  pollPause() {
    const { pause: p } = this;
    const { vk } = this.host.input;
    // FUN_004c5e40: every key reads as up while Shift is down, so Shift alone resumes nothing.
    const down = (k) => vk[k] !== 0 && !vk[0x10];
    if (p.kind === 1) {
      if (p.stage === 0) {
        if (!down(VK.P)) p.stage = 1;
        return;
      }
      if (p.stage === 2) {
        if (down(p.key)) return;
        p.stage = 1;
        p.scan = p.key + 1;
      }
      // One sweep over all VKs waits for each key found down, and the first key ends the pause
      // when its sweep is over. VK 1, 2 and 4 are the mouse buttons.
      for (let k = p.scan; k < 256; k++) {
        if (down(k)) {
          p.key = k;
          p.stage = 2;
          p.seen = true;
          return;
        }
      }
      p.scan = 0;
      if (p.seen) this.endPause();
      return;
    }
    if (p.stage === 0) {
      if (!down(VK.ESC)) p.stage = 1;
    } else if (p.stage === 1) {
      const quit = down(VK.J) || down(VK.Y);
      if (quit) this.m.call(at(0x0044cda0), [4]);
      if (down(VK.ESC) || down(VK.N)) p.stage = 2;
      else if (quit) this.endPause();
    } else if (!down(VK.ESC)) {
      // Only Esc is waited for here, also after N.
      this.endPause();
    }
  }

  /** The rest of FUN_0044ca80 after its wait. */
  endPause() {
    const { m, pause } = this;
    m.u32[DATA.OVERLAY_STATE >> 2] = 1;
    for (const c of PAUSED_CLOCKS) m.call(at(0x004483a0), [c]);
    m.call(at(0x0042e4a0));
    m.call(at(0x004ce030), [4, pause.volume]);
    m.call(at(0x004a6840), [], DATA.CLOCK);
    this.pause = null;
    if (this.host.onPauseChange) this.host.onPauseChange(0);
  }

  /** What the HUD shows, and which keys the screen waits for: hud-overlay.md section 8. */
  get overlayState() {
    return this.m.u32[DATA.OVERLAY_STATE >> 2];
  }

  /** CRT start-up, then the part of WinMain before its loop. Blocks until loaded. */
  boot() {
    const { m } = this;
    try {
      m.__call(this.meta.entry, m.layout.STACK_TOP - 64, 0, 0, 0);
    } catch (e) {
      if (!(e instanceof BootDone)) throw e;
    }
    m.esp = m.layout.STACK_TOP - 0x100;
    m.call(FN.SETTINGS, [1], DATA.SETTINGS_OBJ);
    m.call(FN.INIT_MAIN, this.winMain);
    m.call(FN.START_GAME);
    this.m.esp = m.layout.STACK_TOP - 0x100;
  }

  /** One pass of the original main loop. dt is game time in seconds. */
  tick(dt) {
    const { m } = this;
    if (this.ended) return false;
    try {
      if (this.pause) {
        // Only the race clocks stop: FUN_0044ca80. GetTickCount runs on through the blocking dialog,
        // so every other timer expires as it did and the resume moves the stopped ones forward.
        this.clock.advance(dt);
        this.pollPause();
        return true;
      }
      this.clock.advance(dt);
      if (!m.u32[DATA.RUNNING >> 2]) return this.finish();
      m.call(FN.HANDLE_GAME);
      m.call(FN.FOG_ZOOM);
      m.call(FN.COUNT_FRAME);
      if (m.call(FN.PUMP) !== 0) return this.finish();
      m.call(FN.COP_RADIO, [], DATA.COP_RADIO_OBJ);
      if (this.radioLines) this.radioLines.tick();
      if (this.arrests) this.arrests.tick();
    } catch (e) {
      if (e instanceof GameExit) {
        this.ended = true;
        this.exitCode = e.code;
        return false;
      }
      throw e;
    }
    return true;
  }

  finish() {
    const { m } = this;
    this.ended = true;
    try {
      m.call(FN.EXIT_MAIN);
    } catch (e) {
      if (!(e instanceof GameExit)) throw e;
      this.exitCode = e.code;
    }
    return false;
  }
}
