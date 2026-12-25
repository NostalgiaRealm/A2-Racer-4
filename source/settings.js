// Port settings kept in localStorage: render resolution, render scale, volumes, full screen and
// controls. Original settings live in the player's save, as they did. See
// docs/intentional-differences.md.
import { edition } from './edition.js';
const DEFAULTS = { resolution: 'auto', renderScale: 100, msaa: 0, volume: 100, showFps: false, fullscreen: true, touch: 'auto', deadzone: 0.18, showCog: true, radioLines: true, arrests: false };

/** Render scale: 0.25× to 5× in steps of 0.25×, 20 stops, kept as percent. */
export const SCALE_MIN = 25;
export const SCALE_MAX = 500;
export const SCALE_STEP = 25;
/** Multisample anti-aliasing of the 3D view: off, 2×, 4×, 8×. */
export const MSAA_LEVELS = [0, 2, 4, 8];

export function snapScale(percent) {
  const v = Math.round(Number(percent) / SCALE_STEP) * SCALE_STEP;
  return Number.isFinite(v) ? Math.min(SCALE_MAX, Math.max(SCALE_MIN, v)) : 100;
}

/** A scale as the player reads it: 0,25× … 5× (decimal comma in Dutch and German). */
export function scaleText(percent) {
  return String(percent / 100).replace('.', ',') + '×';
}

/**
 * Bytes of GPU memory the 3D view's own buffers may take: colour and depth per sample, plus the
 * resolved image. Beyond this a large scale with MSAA would make the browser drop the whole GPU
 * context, so the scale or the samples come down instead, and the panel says so. A phone gets less.
 */
export function memoryBudget() {
  const coarse = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
  return (coarse ? 320 : 1024) * 1024 * 1024;
}

/** Whether on-screen controls apply: the player's choice, or by default a touch screen as main pointer. */
export function useTouch(settings) {
  const choice = settings.get('touch');
  if (choice === 'on') return true;
  if (choice === 'off') return false;
  const coarse = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
  return coarse && navigator.maxTouchPoints > 0;
}

/** The element in full screen, with Safari's prefix. An iPhone has neither, and stays silent. */
export function fullscreenElement() {
  return document.fullscreenElement || document.webkitFullscreenElement || null;
}

/** RESOLUTION 0 and 1, the 8-bit path: the mode's size, FUN_00447870. Null for the others. */
export function softwareMode(resolution) {
  if (resolution === 0) return { width: 320, height: 200 };
  if (resolution === 1) return { width: 640, height: 480 };
  return null;
}

/** That mode's pixels on a view of this shape, one for one with the original at 4:3. */
export function modeGrid(width, height, aspect) {
  return aspect >= 4 / 3
    ? { width: Math.round(width * 0.75 * aspect), height }
    : { width, height: Math.round((height * (4 / 3)) / aspect) };
}

export class Settings {
  constructor() {
    this.values = { ...DEFAULTS };
    try {
      Object.assign(this.values, JSON.parse(localStorage.getItem(edition.settingsKey) || '{}'));
      // Saved before the 0.25× steps (5% steps up to 2×): the nearest stop.
      this.values.renderScale = snapScale(this.values.renderScale);
      if (!MSAA_LEVELS.includes(this.values.msaa)) this.values.msaa = 0;
    } catch {
      // Blocked storage: defaults for this session.
    }
    this.listeners = new Set();
  }

  get(k) {
    return this.values[k];
  }

  set(k, v) {
    this.values[k] = v;
    try {
      localStorage.setItem(edition.settingsKey, JSON.stringify(this.values));
    } catch {
      // As above.
    }
    for (const l of this.listeners) l(k, v);
  }

  /**
   * Drawing-buffer size of the 3D view. 'auto' is the native size: CSS size times DPR, or, in the
   * 8-bit modes, the mode's own pixels (grid). Explicit presets give the base height, keeping the
   * viewport's aspect. Render scale multiplies both. caps: { maxSamples, budget, indexed } of the
   * GPU; the answer then also gives the MSAA samples that fit, and why fewer than asked (reason:
   * 'gpu' size or sample limit, 'memory' budget, 'indexed' for the 8-bit modes, which have none).
   */
  renderSize(cssW, cssH, dpr, maxSize = Infinity, grid = null, caps = {}) {
    const res = this.values.resolution;
    let w;
    let h;
    if (res === 'auto' && grid) {
      w = grid.width;
      h = grid.height;
    } else if (res === 'auto') {
      w = cssW * dpr;
      h = cssH * dpr;
    } else {
      h = Number(res);
      w = (h * cssW) / cssH;
    }
    const wanted = this.values.renderScale / 100;
    let s = Math.min(wanted, maxSize / w, maxSize / h);
    let reason = s < wanted ? 'gpu' : null;
    const budget = caps.budget || Infinity;
    // One sample: colour and depth, 8 bytes a pixel.
    if (w * s * h * s * 8 > budget) {
      s = Math.sqrt(budget / (w * h * 8));
      reason = 'memory';
    }
    const width = Math.max(16, Math.round(w * s));
    const height = Math.max(16, Math.round(h * s));
    const askedSamples = this.values.msaa || 0;
    let samples = askedSamples;
    let samplesReason = null;
    if (samples && caps.indexed) {
      samples = 0;
      samplesReason = 'indexed';
    }
    if (samples && caps.maxSamples !== undefined && samples > caps.maxSamples) {
      samples = MSAA_LEVELS.filter((n) => n <= caps.maxSamples).pop() || 0;
      samplesReason = 'gpu';
    }
    while (samples && width * height * (samples * 8 + 4) > budget) {
      samples = samples > 2 ? samples / 2 : 0;
      samplesReason = 'memory';
    }
    return { width, height, limited: s < wanted, reason, scale: s, samples, askedSamples, samplesReason };
  }
}
