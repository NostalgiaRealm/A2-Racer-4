// Before play, on every visit: which edition, each in its own language. Added by the port
// (docs/intentional-differences.md); the originals were separate discs. Mouse, touch, keyboard
// (arrows, Enter) and a gamepad (left and right, A) all work. Options, tab Browser, also switches.
import { EDITIONS } from '../edition.js';

// Each edition by its own police car from the Quick Race chooser (qr_ch06.png: the Dutch POLITIE car,
// the German green and white POLIZEI one), with the spot of its light bar for the flashing siren.
const CARDS = [
  { id: 'nl', art: 'assets/menu/qr_ch06.png', note: 'Nederlandse versie', siren: ['63%', '20%'] },
  { id: 'de', art: 'editions/de/assets/menu/qr_ch06.png', note: 'Deutsche Version', siren: ['59%', '17%'] },
];

/** Resolves with the id of the edition picked. `preferred` (the last choice) has the focus first. */
export function chooseEdition(root = document.body, preferred = null) {
  return new Promise((resolve) => {
    const box = document.createElement('div');
    box.id = 'edition-chooser';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-labelledby', 'edition-chooser-title');
    // As Laura's Happy Adventures: the scene on a stage of the game's own art, a blurred copy behind.
    // The stage has the stripes of the menu screens and the start of a race (quick.png).
    box.innerHTML = `<div class="edition-stage"><img class="edition-start" alt="" draggable="false" src="assets/menu/quick.png"><h1 id="edition-chooser-title">Kies je taal · Sprache wählen</h1><div class="edition-cards"></div></div>`;
    const list = box.querySelector('.edition-cards');
    const buttons = CARDS.map((c, i) => {
      const e = EDITIONS[c.id];
      const b = document.createElement('button');
      b.className = 'edition-card';
      b.lang = e.lang;
      b.style.setProperty('--sx', c.siren[0]);
      b.style.setProperty('--sy', c.siren[1]);
      b.innerHTML = `<span class="edition-car"><img alt="" draggable="false"><i class="edition-siren"></i></span><span class="edition-plate"><strong></strong><span></span></span>`;
      b.querySelector('img').src = c.art;
      b.querySelector('strong').textContent = e.fullTitle;
      b.querySelector('.edition-plate span').textContent = `${e.language} · ${c.note}`;
      b.addEventListener('click', () => done(c.id));
      b.addEventListener('focus', () => (focus = i));
      // Pointing at a car picks it, so only one car at a time drives its siren.
      b.addEventListener('pointerenter', () => b.focus({ preventScroll: true }));
      list.append(b);
      return b;
    });
    let focus = Math.max(0, CARDS.findIndex((c) => c.id === preferred));
    let finished = false;
    const move = (d) => {
      focus = (focus + d + buttons.length) % buttons.length;
      buttons[focus].focus();
    };
    const onKey = (e) => {
      if (['ArrowLeft', 'ArrowUp'].includes(e.key)) move(-1);
      else if (['ArrowRight', 'ArrowDown'].includes(e.key)) move(1);
      else return;
      e.preventDefault();
    };
    box.addEventListener('keydown', onKey);
    // A gamepad: the stick or d-pad picks, A (button 0) starts. Edges only, so a held stick moves once.
    let last = { x: 0, a: true };
    const poll = () => {
      if (finished) return;
      const pad = [...(navigator.getGamepads?.() || [])].find(Boolean);
      if (pad) {
        const x = (pad.axes[0] || 0) < -0.5 || pad.buttons[14]?.pressed ? -1 : (pad.axes[0] || 0) > 0.5 || pad.buttons[15]?.pressed ? 1 : 0;
        const a = !!pad.buttons[0]?.pressed;
        if (x && x !== last.x) move(x);
        if (a && !last.a) return done(CARDS[focus].id);
        last = { x, a };
      }
      requestAnimationFrame(poll);
    };
    function done(id) {
      if (finished) return;
      finished = true;
      box.remove();
      resolve(id);
    }
    // The chooser's text is in Hammer Fat (style.css): show it once the font is there, or after a
    // second without it, so a slow line never shows the fallback first.
    const shown = Promise.race([document.fonts?.load("1em 'Hammer Fat'"), new Promise((r) => setTimeout(r, 1000))]);
    shown.catch(() => {}).then(() => {
      if (finished) return;
      root.append(box);
      buttons[focus].focus();
      requestAnimationFrame(poll);
    });
  });
}
