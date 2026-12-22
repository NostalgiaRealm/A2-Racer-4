// Radio lines the original recorded but never sends: a port addition, setting `radioLines`
// (cogwheel, and Options, tab Browser). docs/intentional-differences.md, docs/parity/audio.md.
//
// communi.ini files lines under 19 categories. spel.dat sends a category with `~name` through
// SendMessage 0x0048a910, but five categories that hold lines are never sent: game_position_01
// has a sender (0x00456050, trigger 62) that no etappe places, and warning_about_harry,
// a_lotta_damage, reactions_on_warnings and reactions_on_challenge have no sender at all
// (docs/research/gameplay-systems.md section 20). The original gives no moment for them, so the
// moments below are the port's, chosen by what the lines say:
//
//   game_position_01         someone takes the lead after the start: Honney's line when it is the
//                            player, the racer's own "I'm first" line when it is that racer
//   warning_about_harry      a police chase of the player starts; its two "you lost them" lines
//                            (ids cpo..) when that chase ends before the finish
//   a_lotta_damage           the player's damage passes half, and again at the damage warning
//                            light (bar 0.8, 0x00489c10)
//   reactions_on_warnings    a racer answers when a warning_from_harry line shows
//   reactions_on_challenge   a racer answers when an attack line shows
//
// Lines are sent by their id, as the game sends its system messages: no random number of the game
// is drawn, so the race itself runs as without this. The game's queue, panel, sample and lifetime
// apply as to every other message. The lines and categories come from communi.ini as the game
// reads it, so an edited file is followed. A racer speaks only when it is in the race and is not
// the player's own car.
import { at } from '../edition.js';

const A = {
  SEND: at(0x0048a910), COMMUNICATOR: at(0x004891a0),
  GAME_STATE: at(0x006fb8a0), PLAYER_OBJ: at(0x006fba58), PLAYER_CAR: at(0x006fba5c),
  PLAYER_POS: at(0x006fbaa4), FINISHED: at(0x006fba98),
  OPPONENTS_ON: at(0x006fb964), NR_OPPONENTS: at(0x005d2ab0), RACERS: at(0x005973c0),
  SLOTS: at(0x005ce9e8), DAMAGE: at(0x005d3460), COMMUNICATOR_OBJ: at(0x0071278c),
};
// The communicator (0x0048a230): its clock in ms +0x260, the message on screen +0x2c4 and the
// time it goes +0x2c8, the queue length +0x360 (at most 10, 0x00489ec0). A message's name string
// at +0x1c: characters +0x20, length +0x24 (0x0049dd90).
const CLOCK = 0x260;
const SHOWN = 0x2c4;
const SHOWN_UNTIL = 0x2c8;
const QUEUED = 0x360;
// Racer table 0x5973c0: car index +0, rank +8 (docs/research/hud-overlay.md).
const RACER_STRIDE = 0x58;
// FSM slots 0x5ce9e8: object +0, state +4, target +0x4c. Cops use slots 6 to 16, as the count of
// chasers in 0x0040d6f0 does.
const SLOT_STRIDE = 0x294;
const COP_SLOTS = [6, 16];
// Cop states that chase (FSM table 0x00413250): FOLLOW_TACTIC 0x18, BREAK_FREE 10, HANDBRAKE_TURN
// 0x12. After them come GIVE_UP 0xf, ACT_LIKE_TRAFFIC 0x19, KILL_COP 8 and the wreck 0x1b.
const CHASING = new Set([0x18, 10, 0x12]);
// Damage table 0x5d3460, 250 entries of 0x14: object at +0x10, damage at +0x1c (0x00426f60,
// 0x00425300). Game over above 1098.
const DAMAGE_ENTRIES = 250;
const DAMAGE_LEVELS = [550, 880];
// The game sends ~racer%dpassing, ~racer%dpassed and ~racer%dcollision with the car index from
// the racer table (0x00412aa0, 0x0041a5b0): the section whose lines are in those categories speaks
// for that car. So it holds in both editions, whose sections are named differently (EDGAR, ERIC).
const RACER_CATEGORY = /^racer(\d+)(?:collision|passing|passed)$/;
/** The categories with lines that no code of the original sends (tools/check-radio-lines.mjs). */
export const RESTORED = ['game_position_01', 'warning_about_harry', 'a_lotta_damage', 'reactions_on_warnings', 'reactions_on_challenge'];

const SECOND = 60;
// A message shows 11 s and a queued one is dropped after its lifetime, 10 s (communi.ini
// [CONFIG]). A line of the port is sent only when the queue is empty and the message on screen
// has at most 8 s left, so it is shown and the game's own messages queue behind it as usual.
// Until then it waits, and it is dropped when the moment has passed: soon for a lead, which goes
// stale, long for an answer to Harry, whose lines often fill the queue for half a minute.
const FREE_WITHIN_MS = 8000;
const WAIT = { lead: 10 * SECOND, chase: 20 * SECOND, escape: 15 * SECOND, damage: 30 * SECOND, reaction: 30 * SECOND };
const COOLDOWN = { lead: 30 * SECOND, chase: 45 * SECOND, escape: 30 * SECOND, damage: 20 * SECOND, reaction: 30 * SECOND };
// The grid settles before a lead counts; a racer answers Harry once his line has been heard.
const LEAD_AFTER = 10 * SECOND;
const REACTION_DELAY = 6 * SECOND;
const ESCAPE_AFTER = 5 * SECOND;

/** communi.ini: the lines of each category, by category name, with the racer that speaks them. */
export function parseCommuni(text) {
  const names = new Map();
  const lines = [];
  let section = '';
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith(';')) continue;
    const head = /^\[([^\]]+)\]/.exec(line);
    if (head) {
      section = head[1].trim().toUpperCase();
      continue;
    }
    if (section === 'CATEGORIES') {
      const c = /^(\d+)\s*=\s*(\S+)/.exec(line);
      if (c) names.set(Number(c[1]), c[2].toLowerCase());
      continue;
    }
    const msg = /^\d+\s*=\s*([^,\s]+)\s*,\s*\[([^\]]*)\]/.exec(line);
    if (!msg) continue;
    const cats = msg[2].split(',').map((s) => Number(s.trim())).filter(Number.isInteger);
    // The game names a message by its section and id, HONNEY_CKO07_03: so the communicator holds
    // them (read at +0x1c during a race), and so SendMessage finds one.
    lines.push({ id: msg[1], name: `${section}_${msg[1]}`.toUpperCase(), cats, section, car: null });
  }
  const carOf = new Map();
  for (const l of lines) {
    l.names = l.cats.map((c) => names.get(c)).filter(Boolean);
    for (const name of l.names) {
      const r = RACER_CATEGORY.exec(name);
      if (r) carOf.set(l.section, Number(r[1]));
    }
  }
  const byName = new Map();
  const byId = new Map();
  for (const l of lines) {
    if (carOf.has(l.section)) l.car = carOf.get(l.section);
    byId.set(l.name, l);
    for (const name of l.names) {
      if (!byName.has(name)) byName.set(name, []);
      byName.get(name).push(l);
    }
  }
  return { byName, byId };
}

export class RadioLines {
  /** enabled(): the setting, read every tick. onLine(kind, id): for checks. */
  constructor(m, host, enabled, onLine = null) {
    this.m = m;
    this.host = host;
    this.enabled = enabled;
    this.onLine = onLine;
    this.t = 0;
    this.cooldown = {};
    this.pending = [];
    this.lastId = {};
    this.armed = DAMAGE_LEVELS.map(() => true);
    this.leader = undefined;
    this.chasers = 0;
    this.chaseFrom = 0;
    this.racing = 0;
    this.shown = 0;
    this.damageEntry = -1;
    this.lines = null;
    this.buffer = 0;
    this.sent = [];
    // ?bench=1 (fixed date) repeats a race exactly: the choice of line repeats too.
    let seed = 1;
    this.random = host.fixedDate ? () => ((seed = (Math.imul(seed, 1103515245) + 12345) >>> 0) / 4294967296) : Math.random;
  }

  /** The categories from the game's communi.ini, read once. */
  load() {
    if (this.lines) return this.lines;
    const data = this.host.vfs && this.host.vfs.read('communi.ini');
    let text = '';
    if (data) for (let k = 0; k < data.length; k++) text += String.fromCharCode(data[k]);
    this.lines = parseCommuni(text);
    return this.lines;
  }

  i32(addr) {
    return this.m.view.getInt32(addr, true);
  }

  /** Car indices of the racers in this race, the player's left out. */
  opponents() {
    const n = this.i32(A.OPPONENTS_ON) ? this.i32(A.NR_OPPONENTS) : 0;
    const cars = [];
    for (let k = 0; k < n && k < 6; k++) cars.push({ car: this.i32(A.RACERS + k * RACER_STRIDE), rank: this.i32(A.RACERS + k * RACER_STRIDE + 8) });
    return cars;
  }

  playerDamage() {
    const obj = this.i32(A.PLAYER_OBJ);
    if (this.damageEntry < 0 || this.i32(A.DAMAGE + this.damageEntry * 0x14 + 0x10) !== obj) {
      this.damageEntry = -1;
      for (let k = 0; k < DAMAGE_ENTRIES; k++) {
        if (this.i32(A.DAMAGE + k * 0x14 + 0x10) === obj) {
          this.damageEntry = k;
          break;
        }
      }
      if (this.damageEntry < 0) return 0;
    }
    return this.i32(A.DAMAGE + this.damageEntry * 0x14 + 0x1c);
  }

  chaseCount() {
    const player = this.i32(A.PLAYER_OBJ);
    let n = 0;
    for (let s = COP_SLOTS[0]; s <= COP_SLOTS[1]; s++) {
      const base = A.SLOTS + s * SLOT_STRIDE;
      if (this.i32(base) !== -1 && this.i32(base + 0x4c) === player && CHASING.has(this.i32(base + 4))) n++;
    }
    return n;
  }

  /** One pass, after the game's own. */
  tick() {
    this.t++;
    const { t } = this;
    if (this.i32(A.GAME_STATE) !== 0 || this.i32(A.FINISHED)) return;
    this.racing++;
    const racers = this.opponents();
    const playerCar = this.i32(A.PLAYER_CAR);
    const inRace = new Set(racers.map((r) => r.car).filter((c) => c !== playerCar));

    // Lead: the player (rank 0x6fbaa4 = 0) or the racer with rank 0.
    let leader = this.i32(A.PLAYER_POS) === 0 ? -1 : null;
    if (leader === null) for (const r of racers) if (r.rank === 0) leader = r.car;
    if (this.racing < LEAD_AFTER) this.leader = leader;
    else if (leader !== null && leader !== this.leader) {
      if (this.leader !== undefined) this.queue(t, { kind: 'lead', category: 'game_position_01', speaker: leader });
      this.leader = leader;
    }

    // A chase of the player starts, or ends before the finish.
    const chasers = this.chaseCount();
    if (chasers && !this.chasers) {
      this.chaseFrom = t;
      this.queue(t, { kind: 'chase', category: 'warning_about_harry', filter: (l) => !/^cpo/i.test(l.id) });
    } else if (!chasers && this.chasers) {
      this.drop('chase');
      if (t - this.chaseFrom >= ESCAPE_AFTER) this.queue(t, { kind: 'escape', category: 'warning_about_harry', filter: (l) => /^cpo/i.test(l.id) });
    }
    this.chasers = chasers;

    // Damage passes a level; repaired below it, the level counts again.
    const damage = this.playerDamage();
    DAMAGE_LEVELS.forEach((level, k) => {
      if (damage >= level && this.armed[k]) {
        this.armed[k] = false;
        this.queue(t, { kind: 'damage', category: 'a_lotta_damage' });
      } else if (damage < level - 100) {
        this.armed[k] = true;
      }
    });

    // A line of warning_from_harry or attack comes on screen: a racer answers a little later. The
    // game sends those categories (from the Supercop), so the line may be Harry's or Shadow's.
    const said = this.shownLine();
    if (said) {
      if (said.names.includes('warning_from_harry')) this.queue(t + REACTION_DELAY, { kind: 'reaction', category: 'reactions_on_warnings', racersOnly: true });
      else if (said.names.includes('attack')) this.queue(t + REACTION_DELAY, { kind: 'reaction', category: 'reactions_on_challenge', racersOnly: true });
    }

    this.pending = this.pending.filter((p) => t < p.at + WAIT[p.event.kind]);
    if (!this.enabled()) {
      this.pending = [];
      return;
    }
    if (!this.radioFree()) return;
    for (const p of this.pending) {
      if (p.at > t || t < (this.cooldown[p.event.kind] ?? 0)) continue;
      this.pending = this.pending.filter((q) => q !== p);
      if (this.try(p.event, inRace)) break;
    }
  }

  /** Nothing queued, and what is on screen goes within FREE_WITHIN_MS. */
  radioFree() {
    const comm = this.i32(A.COMMUNICATOR_OBJ);
    if (!comm || this.i32(comm + QUEUED) > 0) return false;
    return !this.i32(comm + SHOWN) || this.i32(comm + SHOWN_UNTIL) - this.i32(comm + CLOCK) <= FREE_WITHIN_MS;
  }

  /** The line that has just come on screen, if it is one from communi.ini. */
  shownLine() {
    const comm = this.i32(A.COMMUNICATOR_OBJ);
    const msg = comm ? this.i32(comm + SHOWN) : 0;
    if (msg === this.shown) return null;
    this.shown = msg;
    if (!msg) return null;
    const chars = this.i32(msg + 0x20);
    const n = this.i32(msg + 0x24);
    if (!chars || n <= 0 || n > 64) return null;
    let id = '';
    for (let k = 0; k < n; k++) id += String.fromCharCode(this.m.u8[chars + k]);
    return this.load().byId.get(id.toUpperCase()) || null;
  }

  /** One waiting event of a kind: a newer one takes the place of the older. */
  queue(at, event) {
    this.drop(event.kind);
    this.pending.push({ at, event });
  }

  drop(kind) {
    this.pending = this.pending.filter((p) => p.event.kind !== kind);
  }

  /** Sends a line for the event; false when none fits, as when its speaker is not in the race. */
  try(e, inRace) {
    const { t } = this;
    const all = this.load().byName.get(e.category) || [];
    let pick = all.filter((l) => (e.filter ? e.filter(l) : true));
    if (e.kind === 'lead') pick = pick.filter((l) => (e.speaker === -1 ? l.car === null : l.car === e.speaker));
    pick = pick.filter((l) => (l.car === null ? !e.racersOnly : inRace.has(l.car)));
    if (!pick.length) return false;
    if (pick.length > 1) pick = pick.filter((l) => l.id !== this.lastId[e.category]);
    const line = pick[Math.floor(this.random() * pick.length)];
    this.lastId[e.category] = line.id;
    this.send(line.name);
    if (COOLDOWN[e.kind]) this.cooldown[e.kind] = t + COOLDOWN[e.kind];
    this.sent.push({ t, kind: e.kind, name: line.name });
    if (this.onLine) this.onLine(e.kind, line.name);
    return true;
  }

  /** SendMessage(name, -1) with the name as the game's string: { 0, chars, length }. */
  send(name) {
    const { m } = this;
    if (!this.buffer) this.buffer = this.host.heap.alloc(64, true);
    const p = this.buffer;
    const chars = p + 16;
    const text = name.slice(0, 44);
    for (let k = 0; k < text.length; k++) m.u8[chars + k] = text.charCodeAt(k);
    m.u8[chars + text.length] = 0;
    m.u32[p >> 2] = 0;
    m.u32[(p + 4) >> 2] = chars;
    m.u32[(p + 8) >> 2] = text.length;
    m.call(A.SEND, [p, 0xffffffff], m.call(A.COMMUNICATOR));
  }
}
