// The port's own settings during a race: 3D resolution, render scale, anti-aliasing, volume, frame
// counter, full screen, controls and the gear itself. The race keeps running behind it only as a
// still image: opening it stops the clock. See docs/intentional-differences.md. The menu's Options,
// tab Browser, edits the same values. Mouse, touch, keyboard and a gamepad all work it.
import { onRelease, axisDeadzone } from '../input/touch.js';
import { L } from '../edition.js';
import { SCALE_MIN, SCALE_MAX, SCALE_STEP, MSAA_LEVELS, scaleText } from '../settings.js';

export const RESOLUTIONS = [
  ['auto', L('Automatisch (scherm)', 'Automatisch (Bildschirm)')], ['360', '360p'], ['480', '480p'], ['600', '600p'], ['720', '720p'],
  ['900', '900p'], ['1080', '1080p'], ['1440', '1440p'],
];
const TOUCH_MODES = [['auto', 'Automatisch'], ['on', L('Aan', 'An')], ['off', L('Uit', 'Aus')]];
export const MSAA_CHOICES = MSAA_LEVELS.map((n) => [String(n), n ? n + '×' : L('Uit', 'Aus')]);

/**
 * What the 3D view renders at, and why it is less than asked, in the edition's language. One line for
 * the size, scale and samples, then one per limit. size: Settings.renderSize's answer.
 */
export function describeView(size, maxSize) {
  if (!size) return [];
  const msaa = size.samples ? `MSAA ${size.samples}×` : L('MSAA uit', 'MSAA aus');
  const lines = [L(`3D-beeld: ${size.width} × ${size.height} pixels · schaal ${scaleText(Math.round((size.scale || 1) * 100))} · ${msaa}`,
    `3D-Bild: ${size.width} × ${size.height} Pixel · Skalierung ${scaleText(Math.round((size.scale || 1) * 100))} · ${msaa}`)];
  if (size.reason === 'gpu') lines.push(L(`GPU-limiet: de videokaart tekent niet groter dan ${maxSize} pixels breed of hoog.`, `GPU-Limit: Die Grafikkarte zeichnet nicht größer als ${maxSize} Pixel in Breite oder Höhe.`));
  if (size.reason === 'memory') lines.push(L('Zo groot past niet in het videogeheugen: de schaal is verlaagd.', 'So groß passt nicht in den Grafikspeicher: Die Skalierung wurde verringert.'));
  if (size.samplesReason === 'indexed') lines.push(L('MSAA werkt niet in de 8-bit modi van het spel.', 'MSAA wirkt nicht in den 8-Bit-Modi des Spiels.'));
  if (size.samplesReason === 'gpu') lines.push(L(`Deze videokaart kan hooguit ${size.samples}× MSAA.`, `Diese Grafikkarte kann höchstens ${size.samples}× MSAA.`));
  if (size.samplesReason === 'memory') lines.push(L(`${size.askedSamples}× MSAA past bij deze schaal niet in het videogeheugen: ${size.samples ? size.samples + '×' : 'uit'}.`, `${size.askedSamples}× MSAA passt bei dieser Skalierung nicht in den Grafikspeicher: ${size.samples ? size.samples + '×' : 'aus'}.`));
  if (size.failed) lines.push(L(`${size.failed.width} × ${size.failed.height}${size.failed.samples ? ` met ${size.failed.samples}× MSAA` : ''} lukte niet op deze videokaart. Het vorige beeld blijft.`, `${size.failed.width} × ${size.failed.height}${size.failed.samples ? ` mit ${size.failed.samples}× MSAA` : ''} gelang auf dieser Grafikkarte nicht. Das vorige Bild bleibt.`));
  return lines;
}

export class SettingsPanel {
  constructor(root, settings, { onOpenChange, onReset, onStop, maxSize = () => Infinity }) {
    this.root = root;
    this.settings = settings;
    this.onOpenChange = onOpenChange;
    this.maxSize = maxSize;
    this.padLast = {};
    this.padWait = false;
    const options = (list) => list.map(([v, t]) => `<option value="${v}">${t}</option>`).join('');
    root.innerHTML = `
      <h2>${L('Instellingen', 'Einstellungen')}</h2>
      <label>${L('3D-resolutie', '3D-Auflösung')} <select id="set-res">${options(RESOLUTIONS)}</select></label>
      <label>${L('Renderschaal', 'Renderskalierung')} <input id="set-scale" type="range" min="${SCALE_MIN}" max="${SCALE_MAX}" step="${SCALE_STEP}"><output id="set-scale-out"></output></label>
      <label>${L('Anti-aliasing (MSAA)', 'Kantenglättung (MSAA)')} <select id="set-msaa">${options(MSAA_CHOICES)}</select></label>
      <p id="set-effective" aria-live="polite"></p>
      <label>${L('Volume', 'Lautstärke')} <input id="set-volume" type="range" min="0" max="100" step="1"><output id="set-volume-out"></output></label>
      <label>${L('Aanraakbediening', 'Touch-Steuerung')} <select id="set-touch">${options(TOUCH_MODES)}</select></label>
      <label>${L('Deadzone gamepad', 'Totzone Gamepad')} <input id="set-dead" type="range" min="0" max="50" step="1"><output id="set-dead-out"></output></label>
      <label class="check"><input id="set-fps" type="checkbox"> ${L('Beeldjes per seconde tonen', 'Bilder pro Sekunde zeigen')}</label>
      <label class="check"><input id="set-full" type="checkbox"> ${L('Volledig scherm', 'Vollbild')}</label>
      <label class="check"><input id="set-cog" type="checkbox"> ${L('Tandwiel tonen (F9)', 'Zahnrad zeigen (F9)')}</label>
      <label class="check"><input id="set-radio" type="checkbox"> ${L('Ongebruikte radioberichten', 'Unbenutzte Funksprüche')}</label>
      <label class="check"><input id="set-arrests" type="checkbox"> ${L('Arrestaties (na 3 keer race voorbij)', 'Festnahmen (die 3. beendet das Rennen)')}</label>
      <div id="set-race"><button id="set-reset">${L('Auto terugzetten', 'Auto zurücksetzen')}</button><button id="set-stop">${L('Race stoppen', 'Rennen beenden')}</button></div>
      <button id="set-close">${L('Sluiten', 'Schließen')}</button>`;
    const $ = (id) => root.querySelector('#' + id);
    this.$ = $;
    $('set-res').addEventListener('change', (e) => this.apply('resolution', e.target.value));
    $('set-scale').addEventListener('input', (e) => this.apply('renderScale', Number(e.target.value)));
    $('set-msaa').addEventListener('change', (e) => this.apply('msaa', Number(e.target.value)));
    $('set-volume').addEventListener('input', (e) => this.apply('volume', Number(e.target.value)));
    $('set-touch').addEventListener('change', (e) => this.apply('touch', e.target.value));
    $('set-dead').addEventListener('input', (e) => this.apply('deadzone', Number(e.target.value) / 100));
    $('set-fps').addEventListener('change', (e) => this.apply('showFps', e.target.checked));
    $('set-full').addEventListener('change', (e) => this.apply('fullscreen', e.target.checked));
    $('set-cog').addEventListener('change', (e) => this.apply('showCog', e.target.checked));
    $('set-radio').addEventListener('change', (e) => this.apply('radioLines', e.target.checked));
    $('set-arrests').addEventListener('change', (e) => this.apply('arrests', e.target.checked));
    // No such switch on an iPhone: the row goes, with nothing else to say about it.
    const page = document.documentElement;
    if (!page.requestFullscreen && !page.webkitRequestFullscreen) $('set-full').closest('label').hidden = true;
    onRelease($('set-close'), () => this.close());
    // Reset (Enter) and Stop (Esc) of the race: the panel closes first, so the key reaches a running game.
    onRelease($('set-reset'), () => {
      this.close();
      onReset();
    });
    onRelease($('set-stop'), () => {
      this.close();
      onStop();
    });
    for (const type of ['keydown', 'keyup']) {
      root.addEventListener(type, (e) => {
        // The up of the key that closed it still belongs to the race's key state.
        if (root.hidden) return;
        e.stopPropagation();
        if (type !== 'keydown') return;
        if (e.code === 'Escape') {
          e.preventDefault();
          if (!e.repeat) this.close(e.code);
        } else if (e.code === 'F9') {
          // As in the race: the gear goes or comes back, once per press.
          e.preventDefault();
          if (!e.repeat) this.apply('showCog', !this.settings.get('showCog'));
        }
      });
    }
  }

  apply(key, value) {
    this.settings.set(key, value);
    this.refresh();
  }

  refresh(effective = this.effective) {
    const s = this.settings;
    const $ = this.$;
    $('set-res').value = String(s.get('resolution'));
    $('set-scale').value = s.get('renderScale');
    $('set-scale-out').textContent = scaleText(s.get('renderScale'));
    $('set-msaa').value = String(s.get('msaa'));
    $('set-volume').value = s.get('volume');
    $('set-volume-out').textContent = s.get('volume') + '%';
    $('set-touch').value = s.get('touch');
    $('set-dead').value = Math.round(s.get('deadzone') * 100);
    $('set-dead-out').textContent = Math.round(s.get('deadzone') * 100) + '%';
    $('set-fps').checked = s.get('showFps');
    $('set-full').checked = s.get('fullscreen');
    $('set-cog').checked = s.get('showCog');
    $('set-radio').checked = s.get('radioLines');
    $('set-arrests').checked = s.get('arrests');
    this.effective = effective;
    if (effective) $('set-effective').textContent = describeView(effective, this.maxSize()).join(' ');
  }

  get isOpen() {
    return !this.root.hidden;
  }

  open(effective) {
    this.refresh(effective);
    this.root.hidden = false;
    // Esc and F9 reach this panel only with the focus inside it.
    this.$('set-res').focus({ preventScroll: true });
    this.padWait = true;
    this.padLast = {};
    if (this.onOpenChange) this.onOpenChange(true);
  }

  /** closedBy: the code of the key that closed it, which then is not the game's until released. */
  close(closedBy = null) {
    if (this.root.hidden) return;
    this.root.hidden = true;
    if (this.onOpenChange) this.onOpenChange(false, closedBy);
  }

  /**
   * A gamepad in the panel: up and down go from row to row, left and right change the row's value,
   * A presses a button or ticks a box, B closes. Each press once; the buttons that opened it count
   * only after their release.
   */
  pollPad(p, deadzone = 0.18) {
    if (!p || this.root.hidden) return;
    const b = (n) => (p.buttons[n] ? p.buttons[n].value : 0) > 0.5;
    const y = axisDeadzone(p.axes[1] || 0, deadzone);
    const x = axisDeadzone(p.axes[0] || 0, deadzone);
    const now = { up: b(12) || y < -0.5, down: b(13) || y > 0.5, left: b(14) || x < -0.5, right: b(15) || x > 0.5, a: b(0), b: b(1) };
    // Opened with Y, or with a button still down: nothing counts until all are up.
    if (this.padWait) {
      this.padWait = Object.values(now).some(Boolean);
      this.padLast = now;
      return;
    }
    const press = {};
    for (const k of Object.keys(now)) press[k] = now[k] && !this.padLast[k];
    this.padLast = now;
    const rows = [...this.root.querySelectorAll('select, input, button')].filter((el) => el.offsetParent !== null && !el.disabled);
    const at = Math.max(0, rows.indexOf(document.activeElement));
    const el = rows[at];
    if (press.b) return this.close();
    if (press.up || press.down) return rows[(at + (press.down ? 1 : -1) + rows.length) % rows.length].focus({ preventScroll: false });
    if (!el) return;
    if (press.left || press.right) {
      const d = press.right ? 1 : -1;
      if (el.tagName === 'SELECT') {
        el.selectedIndex = Math.max(0, Math.min(el.options.length - 1, el.selectedIndex + d));
        el.dispatchEvent(new Event('change'));
      } else if (el.type === 'range') {
        if (d > 0) el.stepUp();
        else el.stepDown();
        el.dispatchEvent(new Event('input'));
      }
    }
    if (press.a) {
      if (el.type === 'checkbox') {
        el.checked = !el.checked;
        el.dispatchEvent(new Event('change'));
      } else if (el.tagName === 'BUTTON') {
        el.click();
      }
    }
  }
}
