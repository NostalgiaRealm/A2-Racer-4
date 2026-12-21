// Before play, the first time on a device: which edition, each in its own language. Added by the
// port (docs/intentional-differences.md); the originals were separate discs. Mouse, touch, keyboard
// (arrows, Enter) and a gamepad (left and right, A) all work. Options, tab Browser, changes it later.
import { EDITIONS } from '../edition.js';

const CARDS = [
  { id: 'nl', art: 'assets/loading/e00.png', note: 'Nederlandse versie' },
  { id: 'de', art: 'editions/de/assets/loading/e00.png', note: 'Deutsche Version' },
];

/** Resolves with the id of the edition picked. */
export function chooseEdition(root = document.body) {
  return new Promise((resolve) => {
    const box = document.createElement('div');
    box.id = 'edition-chooser';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-labelledby', 'edition-chooser-title');
    box.innerHTML = `<h1 id="edition-chooser-title">Kies je taal · Sprache wählen</h1><div class="edition-cards"></div>`;
    const list = box.querySelector('.edition-cards');
    const buttons = CARDS.map((c, i) => {
      const e = EDITIONS[c.id];
      const b = document.createElement('button');
      b.className = 'edition-card';
      b.lang = e.lang;
      b.innerHTML = `<img alt="" draggable="false"><strong></strong><span></span>`;
      b.querySelector('img').src = c.art;
      b.querySelector('strong').textContent = e.fullTitle;
      b.querySelector('span').textContent = `${e.language} · ${c.note}`;
      b.addEventListener('click', () => done(c.id));
      b.addEventListener('focus', () => (focus = i));
      list.append(b);
      return b;
    });
    let focus = 0;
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
    root.append(box);
    buttons[0].focus();
    requestAnimationFrame(poll);
  });
}
