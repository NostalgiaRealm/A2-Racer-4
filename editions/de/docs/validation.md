# Validation

What was checked on the final build, how, and what each check does not cover. Gameplay and performance are verified on one route only, etappe 0 (Amsterdam), including the menu flow into and out of it, as the brief asks. Everything else is implemented and at most boot-checked: `docs/feature-parity.md`.

Build checked: `public/game/spel.wasm` SHA-256 `0934b4518cbe003ebf41ced8d13fecec49f9cb3984a44f3c18a509e41b5b1d6d`, from `spel.dat` `b44ca812adbf73213bf6e022af4a5e3fc938377ea6a8e8b736ffe2ede6dc9915`, with the owner's fixes (`docs/recompiler.md`). Browser checks: headless Chromium 145 (Playwright 1.58) on an AMD Radeon RX 6700 XT through ANGLE Vulkan, AMD Ryzen 9 5950X, Fedora; the server was `node tools/serve.mjs` on a fresh bundle. Date 2026-12-01.

## Results

| Check | Command | Result | Covers, and its limit |
|---|---|---|---|
| First playable proof | `node tools/proof-first-race.mjs` (trace build: `build.py --no-ret-store --trace 0046f930,0046fbc0 --out work/proof-wasm`) | German menu by clicks into Quick Race on Amsterdam with the menu's default character Jan (car 1), 3D path; arrow keys reach the translated gas/brake step `FUN_0046F930` and steering ramp `FUN_0046FBC0` every tick; gas 0→100, steer −100, brake 100 in game memory; speed 0→32.6 m/s in 4 s of gas, HUD speed 0→116; turn, release and brake follow; 0 console errors. `evidence/first-playable/summary.json`, `trace.json` (per tick), screenshots | Trace build `c276cb1e…` of the final code (with the fixes), served in place of the shipped `0934b451…` |
| Menu, race, results | `node tools/check-flow.mjs --speed 8 --timeout 400` | On the 3D path (installation option C). Intro, new player, Quick Race on Amsterdam (`trackToDrive` 0), keyboard start screen, a whole bot race, `TfrmResults`, back to `TfrmQuickRace`, save `savegame0.rcr`; 0 console errors or warnings. `evidence/flow/` | The bot drives on the keyboard device at 8 ticks per frame |
| Race UI | `node tools/check-race-ui.mjs` | 75 of 75 named checks: touch, keyboard, touch setting, results, game over, gamepad, failure, intro. `evidence/race-ui/summary.json` | Touch through CDP, pad through a stand-in for `navigator.getGamepads`. Two console errors are from the check that breaks a load on purpose |
| Host with a request limit | `node tools/check-rate-limit.mjs` (`--limit 0` counts only) | 2026-12-16, limit 60 in 10 s, etappe 0, car 0: 6 of 6. 40 requests refused, started after 32.4 s, 47 archive parts equal to the files. The 1.0.1 bundle does not start at the same limit. The menu behind a server that answers 503 past 60 in 10 s: up after 28.4 s, no errors. `evidence/rate-limit/` | A local stand-in for the host, not a real limited one |
| Phone flow | `node tools/check-phone-flow.mjs` | 7 of 7: menus by tap at 844x390 and 390x844, Quick Race on Amsterdam, a race on the wheel (31.5 m/s), Stop and Ja, the Tour's screens up to the Garage, 0 console errors. `evidence/flow-phone/` | Emulated touch in Chromium, not a phone |
| Mobile performance | `node tools/benchmark.mjs --gpu --throttle 8 --seconds 60 --warm 12 --out evidence/performance/final-8x.json` | 800x360 CSS px, DPR 2, 8x CPU throttle, Auto resolution, 100% render scale, drawing buffer **1600x720**. **60 FPS mean, every second 60** over 60 s after 12 s warm-up; frame 16.7 ms median, 16.8 ms max; game tick 8.87 ms mean, 13.6 ms p99, 17.3 ms max; bot on chunks up to 193 | A desktop GPU, which the CPU throttle does not slow: nothing about a phone's GPU |
| Driving, Node | `node tools/check-driving.mjs --json evidence/driving/amsterdam-no-opponents.json` | Regime 22222: 6.26 m/s at 1 s, 17.29 at 4 s, 23.70 at 8 s; brake to standstill 1.28 s; −27.69 m/s after 4 s of reverse; cornering and a wall hit with damage 33→61 | No opponents, no renderer |
| Original against port | `tools/reference-wine/sequence.sh 8`, `compare_sequence.py` | Per regime the launch speeds agree within 0.05 to 0.15 m/s, distance at 5 s within 0.8%, heading change in the turn within 1.7 to 2.4°, brake to standstill 1.22 s against 1.20 s. Frames at GO+4 s show the same scene. `evidence/reference-wine/results.md` | After the turn the car meets the street edge and runs scatter on both sides |
| Owner's fixes | `node tools/check-owner-fixes.mjs --out evidence/owner-fixes/races-with-fixes.json` | Whole bot races on all 10 etappes (car 0): no fatal message or error; tick share 0.4167 (25/60); camera factors set; hung-car resets fired on etappes 0, 1 and 8; speed-camera flash seen on 1, 2, 3, 9 | Reads the added code's state; it does not judge whether a race looks right |
| Boot of every race | `node tools/build-race-lists.mjs` | All 10 etappes with all 8 cars, including etappe 9 (track update) and car 7 (the truck, car update), boot and run 2 s; all 10 at `RESOLUTION` 0 and 1 (8-bit path) | Not a gameplay check |
| German assets | sha256 of `public/assets/game/*` and the menu WAVs | `rcs.img`, `language.ini`, `overlay0.ini` equal Autobahn's (A2's differ); 90 menu WAVs equal Autobahn's `MenuRcs.img` members, `start.wav` and `trin.wav` come from Autobahn's `Menu.exe` forms | Static: which files are loaded, not how they sound |
| Live site | `tools/deploy-website.sh`; `node tools/check-live.mjs` | `https://games.nostalgiarealm.com/autobahnraser3/` over HTTPS, 200 on first load and reload; German menu into Quick Race on Amsterdam on the 3D path and 5 s of gas (36.1 m/s); Wasm, race archives (151 range reads in the last run, 206), race files, menu sound and audio from the deployed build; live `index.html`, `main.js`, `spel.wasm` equal the build. `evidence/live/`, `docs/hosting.md` | From the owner's machine and network, headless Chromium |
| Updates, static | `original-game-decompiled/original/updates/delta.csv`, `docs/provenance.md` | 35 of the 37 changed or new files are in `public/assets/game` with their recorded hashes (the readmes included); the other two are the track update's uninstaller `Trkuinst.exe` and its `trkuinst.ini`, which the race does not read and the port leaves out; `static.ini` lists etappe 9 and the download car; the menu's availability rules are the same code as A2's | Etappe 9 and the truck are not driven beyond the boot check |

## The T key's remarks (1.0.1)

Part 19 of the owner's `A2-Racer-4-Fixes` 1.5.8 in the port's form: `tools/recomp/owner-fixes/README.md`. Checked on 2026-12-14, on Amsterdam, on `spel.wasm` `e5671e444a86c982c563732e8258243b98e500029cff204b5ee5b892d042b876`. The checks of the table above were made on the 1.0.0 build and were not rerun.

| Check | Covers | Result |
|---|---|---|
| Original data: `CPAnn_mm.WAV` names in `rcs.img` (`original-game-decompiled/extracted/game-archives/rcs/_manifest.csv`) | Which passing remarks exist | Racer 0: 00 to 04. Racer 1: 00 01 04 05. Racer 2: 00 03 04 07. Racer 3: 00 to 05. Racer 4: 03 04 05. None for 5 and 6. The same as A2 Racer 4 |
| Original code: `FUN_0041bec0` disassembled next to A2's `FUN_0041bde0` | The loop and its exit | The same instructions, 0xE0 higher; `75 EA` at `0x0041BF20`, file offset `0x1BF20`. `derive_config.py` checks the site before it writes the patch |
| `tools/check-voices.mjs` on the 1.0.0 build | Passing remarks per racer 0 to 4, and T as Ariane (car 4) | 5, 2, 1, 6, 0 with 385 sound types; the radio stays at state 0 on every press. With `--opponents 0`: 5, 0, 0, 0, 0 |
| The same after the change, `--car 4` | | 5, 4, 4, 6, 3 with 393 sound types. Four presses give radio states `0x16`, `0xa`, 0 and list entries 0, 1, 2, 0. `evidence/voices/car4.json` |
| `--car 4 --opponents 0` | A stage without opponents, made by the setting, not a real chase stage | 5, 0, 0, 0, 3; T plays entries 1, 2, 0, 1. `evidence/voices/car4opponents0.json` |
| `--car 1`, `--car 2`, `--car 3`, `--car 0`, `--car 0 --opponents 0` | Jan, Hagen, Noa, Eric | Each T press plays the next entry, 4 for Jan and Hagen. Eric's 5, Noa's 6 and their entries are as before the change |
| `--car 5`, `--car 6 --opponents 0`, `--car 7 --etappe 9` | Cars without remarks | The radio stays at 0, as before |
| One-off script in headless Chromium, `?race=1&etappe=0&car=4&bench=1`, key T three times | The same in the browser, with Web Audio running | Sizes 5, 4, 4, 6, 3; the radio stays in state `0x16` for 1.47, 1.54 and 1.48 s, read every 25 ms, with list entries 0, 1, 2. No console errors or warnings |
| Not checked | | Nobody has listened. A real chase stage. The packages started |

## Not verified

- Real phones and tablets, a mobile GPU, safe-area insets on a device, real gamepads, joysticks, wheels.
- Browsers other than Chromium; Safari's prefixed full-screen path.
- Sound by ear, in race or menu.
- Every etappe other than Amsterdam beyond the boot check, chase etappes, the Tour played through, Supercop, the download car and etappe 9 in a race.
- The 8-bit path (`3D karte` off) beyond the boot check: A2's `check-software.mjs` and its 86Box reference runs were not repeated for this build.
- The menu-to-race handoff under Wine (the race was started directly there).
