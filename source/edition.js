// The two editions this port plays: the Dutch A2 Racer 4 – De politie slaat terug! and the German
// Autobahn Raser III – Die Polizei schlägt zurück!, Davilex 2000, both v1.01 with the official car
// and track updates. Same game, built separately: the German spel.dat has its own addresses, the
// menu its own forms, texts, voices and pictures (editions/de/docs/provenance.md).
//
// The edition is fixed before the rest of the port loads (main.js): `?edition=nl` or `?edition=de`
// in the address, or the edition Options switched to just before this load; otherwise the chooser
// asks on every visit, with the last choice on this device picked in advance. Node tools set
// A2R4_EDITION. Native addresses in the host are written as the Dutch ones and go through at():
// for de the table below gives the German address, translated and checked when the German port
// was made (editions/de/tools/recomp/config/autobahn-1.01-de.json, editions/de/docs/reuse-map.md).

const CHOICE_KEY = 'a2racer4.edition';
// Set by switchTo() for the one load that follows, so Options' switch skips the chooser.
const NEXT_KEY = 'a2racer4.edition.next';

const DE_ADDR = {
  // race.js: entry points
  0x00458270: 0x00458750, 0x00448cd0: 0x004490d0, 0x004580e0: 0x004585c0, 0x0044cf60: 0x0044d440,
  0x0044cb80: 0x0044d060, 0x004517f0: 0x00451cd0, 0x0044e180: 0x0044e660, 0x00458020: 0x00458500,
  0x0041c150: 0x0041c230, 0x00458210: 0x004586f0,
  // race.js: hooks and the functions they call
  0x00484fc0: 0x00485db0, 0x00443770: 0x00443b70, 0x0041bde0: 0x0041bec0, 0x0041c660: 0x0041c740,
  0x0041b9d0: 0x0041bab0, 0x004ce0d0: 0x004e9fd0, 0x004ce030: 0x004e9f30, 0x00448330: 0x00448730,
  0x0042e440: 0x0042e550, 0x0044cda0: 0x0044d280, 0x004483a0: 0x004487a0, 0x0042e4a0: 0x0042e5b0,
  0x004a6840: 0x004aa210, 0x00415e40: 0x00415f10, 0x004a9830: 0x004ad8d0, 0x00709f10: 0x00764cc0,
  0x005055c0: 0x00540700, 0x0050a110: 0x00545ef0, 0x0048a010: 0x0048b910, 0x0048a230: 0x0048bb30,
  // hooks.js: the two setjmp guards (function, jmp_buf, resume) and the char * type descriptor
  0x0051e7a0: 0x00565360, 0x0074c514: 0x007a72c4, 0x0051e837: 0x005653f7,
  0x005251c0: 0x0056e070, 0x0074c57c: 0x007a732c, 0x005251dd: 0x0056e08d, 0x0057d508: 0x005d0de8,
  // the guarded function whose thunk the renderer watches (d3d-renderer.js)
  0x0045dce0: 0x0045e210,
  // data
  0x006fb89c: 0x0075664c, 0x005d3118: 0x0062dec8, 0x006fa558: 0x00755308, 0x006fb8d8: 0x00756688,
  0x0071277c: 0x0076d52c, 0x007128b0: 0x0076d660, 0x00712868: 0x0076d618, 0x007128c0: 0x0076d670,
  0x00715e50: 0x00770c00, 0x0073b0d0: 0x00795e80, 0x007126ec: 0x0076d49c, 0x007126fc: 0x0076d4ac,
  // arrests.js: StopSpeed, the siren, and the radio's reset and sound stop
  0x005d1b20: 0x0062c8d0, 0x00423990: 0x00423a90, 0x0041c0d0: 0x0041c1b0, 0x0049eb50: 0x004a1630,
  0x0049e570: 0x004a1050, 0x006fbb5c: 0x0075690c,
  0x006f5090: 0x0074fe40, 0x006fa298: 0x00755048, 0x006c4208: 0x0071efb8, 0x006c9410: 0x007241c0,
  0x006c9468: 0x00724218, 0x006cbee8: 0x00726c98, 0x00599c80: 0x005ef8dc,
  // radio-lines.js: SendMessage, the communicator, positions, racers, FSM slots, options, finish
  0x0048a910: 0x0048c210, 0x004891a0: 0x0048aaa0, 0x006fbaa4: 0x00756854, 0x005973c0: 0x005ed0b0,
  0x005ce9e8: 0x00629798, 0x006fb964: 0x00756714, 0x006fba98: 0x00756848, 0x0071278c: 0x0076d53c,
  // tools/check-*.mjs: what the browser checks read and call, through window.__at
  0x00426f60: 0x00427070,
  0x00448470: 0x00448870,
  0x0059a190: 0x005efdd8,
  0x005d1b00: 0x0062c8b0,
  0x005d1ba8: 0x0062c958,
  0x005d3460: 0x0062e210,
  0x006fb8a0: 0x00756650,
  0x006fb8c0: 0x00756670,
  0x006fb924: 0x007566d4,
  0x006fba64: 0x00756814,
  0x006fbabc: 0x0075686c,
  0x006fbb70: 0x00756920,
  0x00712784: 0x0076d534,
  // tools/check-truck-log.mjs: the section log and what lies behind it
  0x004128a0: 0x00412970, 0x0041be70: 0x0041bf50, 0x005d2cb0: 0x0062da60, 0x005d2ee0: 0x0062dc90,
  0x005d3110: 0x0062dec0, 0x006fbab4: 0x00756864, 0x00715f04: 0x00770cb4, 0x006fb8fc: 0x007566ac,
  // dev/bot.js
  0x006fba5c: 0x0075680c, 0x005d2ab0: 0x0062d860,
  0x00715eb8: 0x00770c68, 0x004aac20: 0x004af940, 0x006fba58: 0x00756808,
};

const NL = {
  id: 'nl',
  lang: 'nl',
  language: 'Nederlands',
  title: 'A2 Racer 4',
  fullTitle: 'A2 Racer 4 – De politie slaat terug!',
  // Where the game's own files sit in the original install, and what it calls its player folder.
  gameDir: 'C:\\A2Racer4',
  vfsPrefix: 'a2racer4/',
  appName: 'A2RACER',
  playerDir: 'speler',
  newPlayer: 'Speler',
  db: 'a2racer4',
  settingsKey: 'a2racer4.settings',
  // raser.ini as shipped: the Dutch one has RESOLUTION=3, so the pinned test races leave it alone.
  pinResolution: null,
  game: 'game/',
  text: {
    serverBusy: 'De server heeft het druk. Het laden gaat zo verder.',
    raceFailed: 'De race kon niet starten: ',
    padNextRace: 'Gamepad werkt vanaf de volgende race',
    raceError: 'Race gestopt door een fout: ',
    touchNextRace: 'Aanraakbediening werkt vanaf de volgende race',
    soundNote: 'Klik of druk op een toets voor geluid',
    noInternet: 'De website van A2 Racer 4 bestaat niet meer. Daarom kun je hier niet naar het internet.',
    touchNote: 'Op een aanraakscherm: het stuur links op het scherm stuurt naar links en rechts, boven op het stuur is gas, onder is remmen en achteruit. Knoppen: Claxon, Turbo, Handrem (het pedaal), Roepen en Terugkijken. Onder het tandwiel: Auto terugzetten en Race stoppen.',
    back: 'Terug',
    close: 'Sluiten',
    unexpected: 'Er is een onverwachte fout opgetreden.',
    // The Dutch menu.ini has no button texts for the error dialog.
    errClose: 'Afsluiten',
    errIgnore: 'Negeren',
    errDetails: 'Foutmelding (Toets Ctrl+C om de melding naar het klembord te kopiëren)',
  },
  page: {
    'touch-controls': { label: 'Aanraakbediening' },
    'touch-wheel': { label: 'Stuur: links en rechts sturen, boven gas geven, onder remmen en achteruit' },
    'touch-wheel-reverse': { text: 'Achteruit ▼' },
    'touch-wheel-help': { text: 'Houd het stuur vast. Beweeg je vinger naar links of rechts om te sturen, naar boven om gas te geven en naar beneden om te remmen en achteruit te rijden.' },
    'touch-taunt': { label: 'Roepen', text: 'Roepen' },
    'touch-horn': { label: 'Claxon', text: 'Claxon' },
    'touch-handbrake': { label: 'Handrem' },
    'touch-lookback': { label: 'Terugkijken, zolang je vasthoudt', text: 'Terugkijken' },
    'dlg-no': { text: 'Nee' },
    'dlg-go': { text: 'Verder' },
    'dlg-results': { text: 'Verder' },
    'race-settings': { label: 'Instellingen' },
    'race-stop': { label: 'Stoppen' },
  },
};

const DE = {
  id: 'de',
  lang: 'de',
  language: 'Deutsch',
  title: 'Autobahn Raser III',
  fullTitle: 'Autobahn Raser III – Die Polizei schlägt zurück!',
  gameDir: 'C:\\ARaser3',
  vfsPrefix: 'araser3/',
  appName: 'ARASER3',
  playerDir: 'spieler',
  newPlayer: 'Spieler',
  // The saves of the separate Autobahn Raser III port, on the same site, stay where they were.
  db: 'autobahnraser3',
  settingsKey: 'autobahnraser3.settings',
  // The German raser.ini ships RESOLUTION=0 from the silent install; the menu writes the player's
  // setting before every race, a new player's being static.ini [DEFAULTSETTINGS] RESOLUTION=3.
  pinResolution: 3,
  game: 'editions/de/game/',
  text: {
    serverBusy: 'Der Server ist ausgelastet. Das Laden geht gleich weiter.',
    raceFailed: 'Das Rennen konnte nicht starten: ',
    padNextRace: 'Das Gamepad funktioniert ab dem nächsten Rennen',
    raceError: 'Rennen wegen eines Fehlers beendet: ',
    touchNextRace: 'Die Touch-Steuerung funktioniert ab dem nächsten Rennen',
    soundNote: 'Klicken oder eine Taste drücken für Ton',
    noInternet: 'Die Website von Autobahn Raser III gibt es nicht mehr. Deshalb können Sie hier nicht ins Internet.',
    touchNote: 'Auf einem Touchscreen: Das Lenkrad links auf dem Bildschirm lenkt nach links und rechts, oben auf dem Lenkrad ist Gas, unten Bremse und rückwärts. Tasten: Hupe, Turbo, Handbremse (das Pedal), Rufen, Zurückschauen. Das Zahnrad öffnet die Einstellungen mit Auto zurücksetzen und Rennen beenden.',
    back: 'Zurück',
    close: 'Schließen',
    unexpected: 'Es ist ein unerwarteter Fehler aufgetreten.',
    // The German menu.ini has them: [ERRORSTRINGS] close and ignore.
    errClose: null,
    errIgnore: null,
    errDetails: 'Fehlermeldung (Strg+C kopiert die Meldung in die Zwischenablage)',
  },
  page: {
    'touch-controls': { label: 'Touch-Steuerung' },
    'touch-wheel': { label: 'Lenkrad: links und rechts lenken, oben Gas geben, unten bremsen und rückwärts fahren' },
    'touch-wheel-reverse': { text: 'Rückwärts ▼' },
    'touch-wheel-help': { text: 'Halten Sie das Lenkrad fest. Bewegen Sie den Finger nach links oder rechts, um zu lenken, nach oben, um Gas zu geben, und nach unten, um zu bremsen und rückwärts zu fahren.' },
    'touch-taunt': { label: 'Rufen', text: 'Rufen' },
    'touch-horn': { label: 'Hupe', text: 'Hupe' },
    'touch-handbrake': { label: 'Handbremse' },
    'touch-lookback': { label: 'Zurückschauen, solange Sie gedrückt halten', text: 'Zurückschauen' },
    'dlg-no': { text: 'Nein' },
    'dlg-go': { text: 'Weiter' },
    'dlg-results': { text: 'Weiter' },
    'race-settings': { label: 'Einstellungen' },
    'race-stop': { label: 'Rennen beenden' },
  },
};

export const EDITIONS = { nl: NL, de: DE };

function initial() {
  const env = globalThis.process?.env?.A2R4_EDITION;
  if (env) return env;
  if (typeof location === 'undefined') return 'nl';
  const asked = new URLSearchParams(location.search).get('edition');
  if (asked in EDITIONS) return asked;
  try {
    const next = sessionStorage.getItem(NEXT_KEY);
    sessionStorage.removeItem(NEXT_KEY);
    if (next in EDITIONS) return next;
  } catch {
    // Storage blocked: the chooser asks.
  }
  return null;
}

const first = initial();
/** The edition in play. Set once, before the game modules load. */
export const edition = { ...EDITIONS[first || 'nl'], chosen: first !== null };
let assetMap = null;

/** Text the port adds, in the edition's language: L('Dutch', 'German'). */
export const L = (nl, de) => (edition.id === 'de' ? de : nl);

/** The address in this edition of what is `nl` in the Dutch spel.dat. */
export function at(nl) {
  if (edition.id === 'nl') return nl;
  const a = DE_ADDR[nl];
  if (a === undefined) throw new Error(`no ${edition.id} address for 0x${nl.toString(16)}`);
  return a;
}

/**
 * URL of a file under assets/, e.g. 'menu/forms.json'. The German edition stores only what differs
 * from the Dutch one: its map names, for every path, the Dutch file with the same bytes or its own
 * copy under editions/de/assets/ (tools/share-editions.mjs).
 */
export function assetUrl(path) {
  if (edition.id === 'nl') return 'assets/' + path;
  const url = assetMap && assetMap[path];
  if (!url) throw new Error(`${edition.id}: no asset ${path}`);
  return url;
}

/** The German layout of rcs.img over the Dutch archive and its own part, or null. */
export function archiveLayout(name) {
  return edition.layouts?.[name.toLowerCase()] || null;
}

/** The edition last chosen on this device, or null: the chooser's card picked in advance. */
export function storedChoice() {
  try {
    const v = localStorage.getItem(CHOICE_KEY);
    return v in EDITIONS ? v : null;
  } catch {
    return null;
  }
}

/** Makes `id` the edition in play and remembers it on this device for the chooser. */
export function choose(id) {
  Object.assign(edition, EDITIONS[id], { chosen: true });
  try {
    localStorage.setItem(CHOICE_KEY, id);
  } catch {
    // Private mode: the choice holds for this page only.
  }
}

/** Loads what the edition needs before anything else: the German asset map and archive layout. */
export async function prepare(fetchJson) {
  if (edition.id === 'nl') return;
  const map = await fetchJson('editions/de/assets.json');
  assetMap = map.files;
  edition.layouts = map.archives;
}

/** Puts the edition's language on the page shell (source/index.html is Dutch). */
export function applyPage(doc = document) {
  doc.documentElement.lang = edition.lang;
  doc.title = edition.title;
  // The edition's own program icon: ARaser3.exe's for the German one (public/editions/de/favicon.ico).
  const icon = doc.querySelector('link[rel=icon]');
  if (icon && edition.id === 'de') icon.href = 'editions/de/favicon.ico';
  for (const [id, t] of Object.entries(edition.page)) {
    const el = doc.getElementById(id) || doc.querySelector('.' + id);
    if (!el) continue;
    if (t.label) el.setAttribute('aria-label', t.label);
    if (t.text) el.textContent = t.text;
  }
}

/** Opens the port in the other edition: a new page, so nothing of this one's game state carries over. */
export function switchTo(id) {
  choose(id);
  try {
    sessionStorage.setItem(NEXT_KEY, id);
  } catch {
    // Storage blocked: the chooser asks after the reload, with `id` picked in advance.
  }
  const url = new URL(location.href);
  url.searchParams.delete('edition');
  location.href = url.toString();
}
