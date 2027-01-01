# Changelog

## 1.4.3 — 2027-01-01

- **Fixed:** pressing 5 twice during a radio message, dashboard off and on again, brought the message back without the sender's photo. The photo now comes back too.
- **Fixed:** a radio message that arrived while the communicator was sliding away was never shown or spoken, and held up the next ones for 11 seconds. It now waits until the panel is away and then comes in as usual.
- Both are faults of the original, in both editions, found for the Windows patch ([issue 3](https://github.com/NostalgiaRealm/A2-Racer-4-Fixes/issues/3)). [Intentional differences](docs/intentional-differences.md#picture). `tools/check-communicator.mjs` is new.

[Release notes](docs/releases/1.4.3.md).

## 1.4.2 — 2027-01-01

- **Fixed:** on the highway stage the two police cars that should jump off a ramp towards you often stopped at its foot or fell over beside it. They now stay on their path and get over the ramp. A fault of the original, in both editions. It applies to every car on a fixed path, on all stages; on stages 1 and 2 two such cars can now tip over where they did not before. Reported by GamerXYZ2 for the Windows patch ([issue 5](https://github.com/NostalgiaRealm/A2-Racer-4-Fixes/issues/5)). [Intentional differences](docs/intentional-differences.md#time).
- **Fixed:** traffic fell over on a straight, empty road. A car that slid over the seam between two pieces of the road ran into an edge that is not there, lost speed and could tip over. That now happens less than half as often; cars still trip over real faults in a level. Also a fault of the original, in both editions, and part of the same report. [Intentional differences](docs/intentional-differences.md#time).
- **Changed:** the website names the race program after its contents, `game/spel-<hash>.wasm`. A tab left open during an update could otherwise fetch the new program at its first race and stop with an error, because the new program needs the new code. Your own copy of the site: keep the old `spel*` files next to the new ones ([hosting](docs/hosting.md)).
- The macOS packages are zips from now on, made and signed (ad hoc) on Linux: `npm run desktop:mac-on-linux`.
- `tools/check-path-cars.mjs` and `tools/check-road-seams.mjs` are new, for both editions. `tools/check-upgrade.mjs --unraced` covers the open tab that has not raced yet.

[Release notes](docs/releases/1.4.2.md).

## 1.4.1 — 2026-12-27

- **Fixed:** when a download ended early or the connection broke, loading could stop or ask you to try again. In Firefox it could stay on the loading screen. The game now waits and asks again by itself.

[Release notes](docs/releases/1.4.1.md).

## 1.4.0 — 2026-12-25

The police can arrest you, if you want. [Release notes](docs/releases/1.4.0.md).

### Added

- **Arrestaties** (German: Festnahmen), a setting in the gear's panel and in Opties, Geavanceerd, tab Browser, off by default. Stop beside a police car that is chasing you and it arrests you: two warnings of 4 seconds, and the third arrest ends the race with GEARRESTEERD. The original has the texts, speech and game over but never starts them. [Intentional differences](docs/intentional-differences.md#arrestaties-german-festnahmen).

### Checks

- `tools/check-arrests.mjs`, `tools/check-arrests-ui.mjs` and `tools/check-arrests-tour.mjs` are new, for both editions.

## 1.3.4 — 2026-12-25

De Schaduw's truck no longer crashes the race. [Release notes](docs/releases/1.3.4.md).

### Fixed

- **A race with De Schaduw's truck could stop with an error**, reported on the Country etappe. A fault of the original, in both editions: the race logs position and damage per twentieth of the race for seven racers, and the truck of the official car update is number eight. With the truck in front, its damage was written into the police radio's sample lists, and the next police chase could end the race with `Value out of range`. The truck is no longer logged; only a debug report of the developers read that log. [Intentional differences](docs/intentional-differences.md#sound).

### Checks

- `tools/check-truck-log.mjs` is new: the log written with rising damage for the truck and three other cars, the memory behind it unchanged, and the race running on after police calls. The build before the fix fails it with the game's own error.
- `tools/check-representative.mjs --truck`: a new player, Quick race, the truck on the Country etappe with that chase, the race to its end, relaunch.

## 1.3.3 — 2026-12-24

The help agent works again. [Release notes](docs/releases/1.3.3.md).

### Fixed

- **Hunny is back.** The Help button showed only the balloon since 1.3.1: rebuilding the menu's images for the chooser's font wrote a new index without her picture. `tools/prepare-assets.py --only menu` now keeps it.
- **The links in Hunny's balloon open their help text again.** Since 1.3.0 they ended in the error dialog, because the port asked for `menu/menu-help.json` instead of `assets/menu/menu-help.json`. The error dialog's icon had the same fault. A help text that fails to load is now asked for again at the next click.

### Checks

- `tools/check-help.mjs` is new: in each edition the Help button, Hunny drawn, a balloon link to its topic, the Index, closing both, and the error dialog's icon.
- `tools/check-android.mjs` dismisses Chrome's own notifications prompt, which covered the page on a freshly booted emulator.

## 1.3.2 — 2026-12-22

The radio's unused lines can be heard: a new setting, on by default. [Release notes](docs/releases/1.3.2.md).

### Added

- **Ongebruikte radioberichten** (German: Unbenutzte Funksprüche), a setting in the gear's panel and in Opties, Geavanceerd, tab Browser, on by default. `communi.ini` holds 36 recorded lines, with text and speech, that the original never sends: `game_position_01` has a sender that no etappe places, and `warning_about_harry`, `a_lotta_damage`, `reactions_on_warnings` and `reactions_on_challenge` have no sender at all. With the setting on, the port sends them through the game's own Communicator at moments that fit what they say: someone takes the lead (Honney when it is the player, otherwise that racer), a police chase of the player starts or ends, the player's damage passes half and the damage light, and a racer answers Harry's warnings and attacks. These moments are the port's, not the original's. Only racers in the race speak, never the player's own. Both editions. [Intentional differences](docs/intentional-differences.md#sound).
- In Opties, Geavanceerd, tab Browser, Beeldjes per seconde tonen and Volledig scherm share a row, so the new box fits.

### Checks

- `tools/check-radio-lines.mjs` is new: the lines of the five categories and their speakers, every line sent by name into the game's queue, each moment picking a fitting line, a race with the setting on that shows one, and one with it off that sends none.
- `tools/check-representative.mjs` holds the car on the grid for 32 s' worth of ticks instead of 16 before the race it must lose: in one run the opponents' rubber band let the held car finish third and qualify.
- `tools/check-upgrade.mjs` tells the open tab's build by the `main.js` it received and a mark on its page from before the switch. `window.__at`, which it used, is in every build since 1.3.0.
- `tools/publish-release.sh` rewrites links to `../file.md#anchor` in the release notes too; its check refused them before.
- `tools/check-android.mjs` taps up to three times to find where the page lies on the screen: on a freshly booted emulator the first tap after Chrome started never reached the page.

## 1.3.1 — 2026-12-22

The language chooser asks on every visit and is set in the game's own art and font. [Release notes](docs/releases/1.3.1.md).

### Changed

- The language chooser asks on every visit, as Laura's Happy Adventures does, with the last choice picked in advance; Enter or A takes it. Until now the first choice was remembered and later visits went straight into that edition, so going back from German to Dutch needed Options, Geavanceerd, tab Browser. An address with `?edition=` (the old `/autobahnraser3` link) and that switch in Options still go straight in. Check: `tools/check-edition-chooser.mjs`.
- The chooser is set in the game's own art, as in Laura's Happy Adventures: the menu screens' stripes, the race start from the Quick Race menu, and each edition as its own police car (the Dutch POLITIE car, the German POLIZEI one) that drives in and flashes its siren when picked. Its text is in Hammer Fat, the font of the menu's titles, taken from `menu.exe` where the game embeds it. Mouse, touch, keyboard and gamepad as before; portrait screens stack the cars.

### Checks

- `tools/check-edition-chooser.mjs` (the chooser on every visit, the Options switch) and `tools/check-engines.mjs` (Firefox and WebKit, both editions, chooser to a race) are new.
- `tools/check-representative.mjs`: the "lose" race holds the car on the grid in game ticks with every key let go, for 16 seconds' worth; on a busy machine the old hold of 8 real seconds left the bot's throttle down and the car qualified. A refused screenshot is tried once more instead of ending the run.
- `tools/check-upgrade.mjs` works with 1.3.0 as the old build (its render scale in 0.25× steps, MSAA) and expects the chooser on every visit.

## 1.3.0 — 2026-12-21

The German edition, Autobahn Raser III, joins this port; MSAA and a wider render scale for the 3D view. [Release notes](docs/releases/1.3.0.md).

### Added

- The German edition, *Autobahn Raser III – Die Polizei schlägt zurück!*, in this port. The separate Autobahn Raser III port is merged in with its history (`editions/de/`). The first page asks for the language, *Nederlands* or *Deutsch*, and remembers it; Options, Geavanceerd, tab Browser, changes it. Each edition keeps its own recompiled `spel.dat`, texts, speech, players and settings. The German players and settings of the separate port, saved on games.nostalgiarealm.com, carry over: same database and key names.
- The German edition stores only what differs: `tools/share-editions.mjs` maps each German file to the Dutch one with the same bytes and reads the German race archive member by member from the Dutch one. Of its 201.5 MB, 139.4 MB come from the Dutch files, 62.1 MB are its own.
- MSAA off, 2×, 4× and 8× for the 3D view, in the race's settings panel and in Geavanceerd, tab Browser.
- Tandwiel tonen: F9 or the setting hides or shows the gear in a race. A pause or quit prompt always shows it. On a gamepad Y opens the settings in a pause, and the D-pad, A and B work the panel.
- `docs/hosting.md`: how to put the built site on another web server, with the MIME types, byte ranges and caching it needs and an Nginx example. `npm run desktop:mac` for a personal macOS package. `tools/check-representative.mjs`: the representative Amsterdam route from a fresh profile, with a lost race, its retry and a relaunch.
- `.recomp.json`: what the project is, from which release and how far along, in the format of [recomp.fyi](https://recomp.fyi/spec), so lists such as recomp.board show it as the project describes itself ([#2](https://github.com/NostalgiaRealm/A2-Racer-4/issues/2)).

### Fixed

- Web version: after an update of the site, a race read the browser had partly cached could download the whole race archive, 114 MB, instead of a part of a few hundred KB. The browser asked with the cached part's `ETag`, and each update gave every file a new one, even files whose bytes stayed the same. Range reads now skip the browser's HTTP cache, and `tools/deploy-website.sh` leaves unchanged files, and so their `ETag`s, alone.
- A player made at the first start could be gone after the browser was closed right away: the next start asked for a new name. The game now records the new or chosen player at once, not only when the page closes.

### Changed

- The handbrake touch button shows only its pedal, in both editions; the word Handrem or Handbremse ran over the edge of the button on a small phone in landscape. The note before a race names it as the pedal.
- Renderschaal now goes from 0.25× to 5× in steps of 0.25× (was 25 to 200% in steps of 5%). Above 1× each screen pixel averages all pixels rendered for it. The panel shows the 3D picture's size, scale and samples, and says what came down and why: the GPU's limits, a memory budget, or the 8-bit modes. A size the GPU cannot make leaves the last working one in place.
- F9 in a race hides or shows the gear instead of opening the panel; the gear opens it.

## 1.2.4 — 2026-12-16

Loading on a web host with a request limit, refined. [Release notes](docs/releases/1.2.4.md).

### Changed

- On a web host with a request limit: after a first refusal only three downloads run at a time. Before, all waiting downloads went out again together, and a host that counts refused requests could keep refusing them.

## 1.2.3 — 2026-12-16

Races start on web hosts with a request limit, and the Windows version installs and runs under Wine. [Release notes](docs/releases/1.2.3.md).

### Fixed

- On a web host with a request limit a race started for a moment and fell back to the menu with "De race kon niet starten: assets/game/rcs.img: HTTP 429". The download before a race took the host's error page for game data, so the game then asked for the missing parts again and stopped. Every download now checks the answer, and on HTTP 429 or 503 all of them wait, as long as `Retry-After` asks up to 30 s a time, and go on. Reported by a player who hosts their own copy.
- Windows version under Wine: the installer and uninstaller said the game was still running when it was not, the game could stop at startup on a console stream Node cannot open, and the picture could stay on the old frame after a change of window size. F11 and Beeld, Volledig scherm now go through the game's own fullscreen setting there. On Windows nothing changes.
- `tools/deploy-website.sh` reported a difference after every upload once the web server added link preview tags to `index.html`. It now compares that file on the server.

### Changed

- A race start on a fresh page makes 135 requests instead of 266: parts of `rcs.img` that lie close together come in one request, for about 1 MB more on 16, and the sounds that follow during the race come in pieces of 2 MB. The loading bar follows bytes instead of files.

### Added

- `tools/check-rate-limit.mjs`: a race start on a server that refuses requests past a limit.

## 1.2.2 — 2026-12-13

The T key (Roepen) works when you play as Barbarally. [Release notes](docs/releases/1.2.2.md).

### Fixed

- The T key (Roepen) did nothing when you play as Barbarally, as in the original game: it collects a racer's remarks by number and stopped at the first missing one, and hers are numbered 03 to 05. All remarks are now found, so Tommy and James have theirs complete too, and on the chase stages the key works for every racer. The same fix as part 19 of `A2-Racer-4-Fixes` 1.5.8. Checked with `tools/check-voices.mjs` and by key in headless Chromium; not listened to.

## 1.2.1 — 2026-12-04

The note before a race names the touch buttons of 1.2.0. [Release notes](docs/releases/1.2.1.md).

### Fixed

- The note before a race on a touch screen still named the buttons that 1.2.0 removed. It now names Claxon, Turbo, Handrem, Roepen and Terugkijken, and the two entries under the gear.
- Documents: the touch rows in `docs/feature-parity.md`, `docs/validation.md`, `docs/reuse.md` and the README follow the 1.2.0 buttons.

## 1.2.0 — 2026-11-16

The race fills the whole screen on a phone held upright, and the touch buttons are fewer. [Release notes](docs/releases/1.2.0.md).

### Changed

- Portrait: the 3D view fills the whole screen. Until now it took the top 62 percent, with the touch controls on a black panel below. The wheel and the action buttons lie over the view, and the Speedometer and the Communicator stand above them.
- Touch buttons: Camera, Pauze, Dashboard, Detail and Meer are gone. Roepen is a round button beside Claxon, Turbo and Handrem. Reset and Stop are in the gear's panel as Auto terugzetten and Race stoppen. Terugkijken stays.
- Menu and loading screen: what the 4:3 picture leaves open is filled with the same picture, blurred and dimmed, instead of black. Movies keep black beside them.

Checked in headless Chromium at phone sizes: `tools/check-race-ui.mjs` 75 of 75, `tools/check-phone-flow.mjs` 7 of 7. Not run on a phone.

## 1.1.7 — 2026-11-06

The shadows under the other cars no longer jump. [Release notes](docs/releases/1.1.7.md).

### Fixed

- The blob shadows of the other cars are one shape rewritten for each car. Between ticks the renderer matched each with the shadow of the tick before by draw order, which shifts when a car comes within range, so a shadow was matched with another car's and drawn a tick ahead of its car: the same fault as the tail lights in 1.1.6. They now pair with the nearest shadow.

### Added

- `tools/check-pairing.mjs`: every draw's pairing between ticks against the nearest free one, per mesh.

## 1.1.6 — 2026-11-06

The tail lights no longer flicker. [Release notes](docs/releases/1.1.6.md).

### Fixed

- Car lights, and cars of one model, share a mesh. Between ticks the renderer paired each draw with the same draw of the tick before by order, which shifts when a car or light comes into view. A tail light was then blended from another light, or drawn a tick ahead of its car. A shared mesh whose draws move now pairs each draw with the nearest one of the tick before.

### Added

- `tools/check-lights.mjs` and `tools/check-tail-glow.mjs`: the pairing of the lights, and the glow against its car per presented frame.

## 1.1.5 — 2026-11-04

The HUD no longer vanishes in a dense mud or water spray. [Release notes](docs/releases/1.1.5.md).

### Fixed

- Each spray particle takes a world-matrix row in the renderer, and there were 1,024 per tick. A dense spray used them up before the HUD, whose draws then all took the last row and landed off screen. Now 4,096, more than the game's spray can take.

### Added

- `tools/check-hud-spray.mjs`: the HUD in every frame with rows taken as a dense spray would.

## 1.1.4 — 2026-11-04

No more black road and sky in Chromium on native Wayland. [Release notes](docs/releases/1.1.4.md).

### Fixed

- The game's canvas is now opaque. three.js gave it an alpha channel and the game's draws leave alpha below 1, which a native Wayland compositor shows as see-through: black road, ground and sky, and shifted colours. Windows, XWayland and headless browsers ignored it.

## 1.1.3 — 2026-11-03

The wheels no longer pulse. [Release notes](docs/releases/1.1.3.md).

### Fixed

- Each car's wheels have their own matrix and turn about 60 degrees per tick at speed. Blending that matrix element by element between ticks shrank and skewed the wheels halfway, by up to a third. A matrix turning more than 20 degrees in a tick now keeps the latest tick's rotation and blends its position only.

### Added

- `tools/check-wheels.mjs`: the size of the wheels as drawn between ticks.

## 1.1.2 — 2026-11-03

The player's shadow no longer jitters under the car. [Release notes](docs/releases/1.1.2.md).

### Fixed

- The game cuts the player's shadow into new polygons every tick, which the port could not pair between ticks, so it drew the shadow at the latest tick under a car drawn between two ticks: the shadow slid back and forth by up to a tick of motion. It now moves with the car, as the original draws both from the same tick.

### Added

- `tools/check-shadow.mjs`: the shadow's place in the car's frame per presented frame.

## 1.1.1 — 2026-11-03

The original game icon, from `A2Racer4.exe`, as the browser tab's icon. [Release notes](docs/releases/1.1.1.md).

### Added

- `favicon.ico`: the icon resource of `A2Racer4.exe` (32x32, 256 colours) put together as an icon file without conversion, by `tools/prepare-desktop-icons.mjs`. The web build and every desktop build carry it. The desktop packages already used the same icon for the app.

## 1.1.0 — 2026-11-03

The race now runs the owner's fixes from `A2-Racer-4-Fixes` 1.5.4 that matter at its 60 ticks per second: his own added code, lifted to WebAssembly with the rest of `spel.dat`. Details and checks: [release notes](docs/releases/1.1.0.md).

### Changed

- **Hung cars** (his part 11): a car that stands still for 3 s with an axle off the ground or tipped over goes back on the road.
- **Cars that lift up or float** (part 12): body contacts end when they leave their triangle, so a car no longer climbs an invisible plane nose first.
- **The reset** (part 12): no more `Illegal chunk` at the last section, no landing under the road on etappes 5 and 6 or on a tunnel on 7, lanes freed, and Enter waits only after Enter.
- **Frame rate** (part 13): police brake, Supercop, chase camera, car lighting, skid marks, smoke, mud and water, pickups, animated objects, debris, the speed camera flash and the turbo tank behave as at 25 FPS. The camera lags more and skid marks last longer than in 1.0.0.

### Recompiler

- `tools/recomp/owner-fixes/`: his source, bytes and hook table. `pushad`, `popad`, `pause`, x87 arguments for added functions, tail jumps into inlined helpers, spliced hooks.
- `tools/check-owner-fixes.mjs`: whole bot races on every etappe, reading the state his code keeps.

## 1.0.0 — 2026-11-01

First public release: the browser and desktop port, and the decompile of the original game. Details and what was and was not checked: [release notes](docs/releases/1.0.0.md).

### Port

- The race is the original `spel.dat` (version 1.01), recompiled from x86 to WebAssembly, on a JavaScript host for its Win32 and DirectX 5 calls. Three.js draws its captured Direct3D calls.
- The menu is `menu.exe` rewritten by hand from its forms and code. All artwork, music, speech and text are the originals, in Dutch.
- Davilex's two official updates are in: track 9, the Country etappe, and car 7, the truck De Schaduw.
- Both of the race's paths run: with a 3D card, and with `3D kaart` off the 8-bit software path at 640x480 and 320x200.
- Adaptations, all listed in [intentional differences](docs/intentional-differences.md): any screen shape, render scale, touch controls, gamepad, the traffic fix from `A2-Racer-4-Fixes`.

### Decompile

- `original-game-decompiled/`: all game modules in generated C and assembly (`spel.dat`, `menu.exe`, `setdebug.exe`, `rsc.dll`, `A2Racer4.exe`), `bonus.dso` decoded, unpacked game resources, Ghidra projects, format documents, the game's own files and the two updates. What is left out and why: [releasing](docs/releasing.md#what-is-published).

### Builds

- Desktop packages for Linux x64, Windows x64, macOS Intel and macOS Apple Silicon, in Electron. Static web build. Source archive, decompile archive with manifest, checksums.
