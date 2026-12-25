// Being arrested by the police: a port addition, setting `arrests`, off by default (cogwheel, and
// Options, tab Browser). docs/intentional-differences.md, docs/parity/race-rules.md.
//
// spel.dat holds the whole arrest: the FSM handlers for INIT_ARREST 5 (0x00409160) and ARREST 6
// (0x00409230), the count, camera, warning texts, samples and the game over GEARRESTEERD after the
// third (0x0043a910, 0x0043a980). Nothing reaches it, because the cops' transition table
// (0x00413250) has no row to state 5. The table of A2 Racer III, the game before it, does
// (its spel.dat, calls of 0x00405f60):
//
//   FOLLOW_TACTIC 0x18 -> INIT_ARREST 5         the target is close and stopped
//   INIT_ARREST 5      -> ARREST 6              always; here 0x00409160 does it itself
//   ARREST 6           -> ACT_LIKE_TRAFFIC 0x19 after 4 s
//   ROADBLOCK 0x1a     -> INIT_ARREST 5         state 0x1a never occurs in this game
//
// So the first and third row are what is missing. Their conditions are this game's own, which it
// never calls: RacerCloseAndStopped 0x004043dc and ArrestReady 0x0040452f. The recompiler leaves
// uncalled functions out, so they are written out here. The rest is the original's code.
//
// Only the player is arrested. A racer would go to UNDER_ARREST 7, and the racers' table has no
// row out of it: it would stand still for the rest of the race.
import { at } from '../edition.js';

const A = {
  GAME_STATE: at(0x006fb8a0), PLAYER_OBJ: at(0x006fba58), CARS: at(0x00715e50), OBJECTS: at(0x0073b0d0),
  SLOTS: at(0x005ce9e8), STOP_SPEED: at(0x005d1b20), SET_SIREN: at(0x00423990),
  RADIO: at(0x005d3118), RADIO_EVENT: at(0x0041be70), RADIO_RESET: at(0x0041c0d0),
  SOUNDS: at(0x006fbb5c), GET_SOUND: at(0x0049eb50), STOP_SOUND: at(0x0049e570),
};
// FSM slot: object +0, state +4, state before +8, time in state +0xc, state changed +0x10 (as
// 0x0040d470 writes them), target +0x4c, arrest timer +0x68. Cops use slots 6 to 16.
const SLOT_STRIDE = 0x294;
const FIRST_COP = 6;
const LAST_COP = 16;
const CAR_STRIDE = 0xf0;
const OBJECT_STRIDE = 0xa9;
const FOLLOW_TACTIC = 0x18;
const INIT_ARREST = 5;
const ARREST = 6;
const ACT_LIKE_TRAFFIC = 0x19;
// 0x004043dc: squared distance on the ground, 70.7 units, about 7 m.
const CLOSE = 5000;
// 0x0040452f
const ARREST_SECONDS = 4;
// The police radio: sample +0x1cc, state +0x1d8 (10: one sample plays), event +0x1dc. Event 3 is
// the arrest speech.
const RADIO_SAMPLE = 0x1cc;
const RADIO_STATE = 0x1d8;
const RADIO_KIND = 0x1dc;
const RADIO_PLAYING = 10;
const ARREST_SPEECH = 3;
const RACING = 0;

export class Arrests {
  /** enabled(): the setting, read every tick. */
  constructor(m, enabled, tickSeconds) {
    this.m = m;
    this.enabled = enabled;
    this.tickSeconds = tickSeconds;
    this.arresting = false;
  }

  i32(addr) {
    return this.m.view.getInt32(addr, true);
  }

  f32(addr) {
    return this.m.view.getFloat32(addr, true);
  }

  /** 0x0040d470 */
  setState(slot, state) {
    const { view } = this.m;
    view.setInt32(slot + 8, view.getInt32(slot + 4, true), true);
    view.setInt32(slot + 4, state, true);
    view.setInt32(slot + 0xc, 0, true);
    view.setUint8(slot + 0x10, 1);
  }

  /** 0x004043dc for the player as target: StopSpeed is intel.ini's, 7. */
  closeAndStopped(slot, player) {
    const cars = this.i32(A.CARS);
    const car = cars + player * CAR_STRIDE;
    if (!(Math.abs(this.f32(car + 0xbc)) + Math.abs(this.f32(car + 0xc4)) < this.f32(A.STOP_SPEED))) return false;
    const objects = this.i32(A.OBJECTS);
    const mine = objects + this.i32(car + 0x24) * OBJECT_STRIDE;
    const cop = objects + this.i32(cars + this.i32(slot) * CAR_STRIDE + 0x24) * OBJECT_STRIDE;
    const dx = this.f32(cop + 0x50) - this.f32(mine + 0x50);
    const dz = this.f32(cop + 0x58) - this.f32(mine + 0x58);
    return dx * dx + dz * dz < CLOSE;
  }

  /**
   * The radio takes no event while it is busy (0x0041be70), and next to a stopped player it mostly
   * is: the cops' megaphone, event 5. The arrest speech would be lost, so it cuts the other line off.
   */
  speak(player) {
    if (this.i32(A.RADIO + RADIO_KIND) === ARREST_SPEECH) return;
    const { m } = this;
    if (this.i32(A.RADIO + RADIO_STATE) === RADIO_PLAYING) {
      m.call(A.STOP_SOUND, [], m.call(A.GET_SOUND, [this.i32(A.RADIO + RADIO_SAMPLE)], A.SOUNDS));
    }
    m.call(A.RADIO_RESET, [], A.RADIO);
    m.call(A.RADIO_EVENT, [ARREST_SPEECH, player, -1], A.RADIO);
  }

  /** One pass, after the game's own. */
  tick() {
    const player = this.i32(A.PLAYER_OBJ);
    // The pass after the one that began an arrest: 0x00409160 has run, and has sent its speech.
    if (this.arresting) {
      this.arresting = false;
      if (this.i32(A.GAME_STATE) !== RACING) this.speak(player);
    }
    // The arrest itself runs in game state 8, and only starts in 0, racing: 0x00409160.
    let free = this.enabled() && this.i32(A.GAME_STATE) === RACING;
    for (let k = FIRST_COP; k <= LAST_COP; k++) {
      const slot = A.SLOTS + k * SLOT_STRIDE;
      if (this.i32(slot) === -1) continue;
      const state = this.i32(slot + 4);
      if (state === ARREST) {
        // Also with the setting just switched off, or the cop would stay there.
        const { view } = this.m;
        const t = this.f32(slot + 0x68);
        if (t < ARREST_SECONDS) {
          view.setFloat32(slot + 0x68, t + this.tickSeconds, true);
          continue;
        }
        view.setFloat32(slot + 0x68, 0, true);
        this.m.call(A.SET_SIREN, [this.i32(slot), 0]);
        this.setState(slot, ACT_LIKE_TRAFFIC);
      } else if (free && state === FOLLOW_TACTIC && this.i32(slot + 0x4c) === player && this.closeAndStopped(slot, player)) {
        this.setState(slot, INIT_ARREST);
        this.arresting = true;
        // One cop makes the arrest; 0x00409160 takes the player's other cops along.
        free = false;
      }
    }
  }
}
