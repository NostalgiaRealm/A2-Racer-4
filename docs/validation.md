# Validation

What was tested, how, against what, and with what result. State of 2026-11-01, on the final build, with the game's two installed updates and the 8-bit path in it. Every result below except the original's half of the reference runs was measured again after those came in; which runs are from which date is in `evidence/`.

Scope comes from the brief: verification stays on one level, **etappe 0, Amsterdam**, with no full campaign, no browser or device matrix and no final review. Implemented and verified are kept apart: what exists is in [feature-parity.md](feature-parity.md), and this file says what was checked. A check covers only what it says here. Everything else, including every other level beyond a boot, is listed under [Not verified](#not-verified).

## Environments

| Item | Value |
|---|---|
| Host | Fedora 44, Linux 7.2.13, AMD Ryzen 9 5950X (32 threads), 32 GB, AMD Radeon RX 6700 XT. Tools run in a Debian distrobox |
| Browser | Headless Chromium 145.0.7632.6 through Playwright 1.58.2, on the real GPU: `--use-angle=vulkan --enable-features=Vulkan,DefaultANGLEVulkan,VulkanFromANGLE`. `ANGLE (AMD, Vulkan 1.3.230 (AMD Radeon RX 6700 XT (RADV NAVI22)), radv)` |
| Node | 24.13.1, for the headless checks: same source files and wasm, no renderer |
| Original, reference runs | `spel.dat` (SHA-256 `ccd1b034...`, same bytes as the install and the disc) under Wine 11.20 Staging, Xvfb, llvmpipe, throwaway prefix, with the data of disc 1.01. The updates do not change that data for etappe 0, car 0: [provenance.md](provenance.md#installed-updates). Details in [`evidence/reference-wine/results.md`](../evidence/reference-wine/results.md) |
| Original, 8-bit path | `spel.dat`, the same bytes, on a throwaway copy of the owner's 86Box machine: Windows 98 SE, DirectX 9 with its Ramp rasteriser, an emulated Voodoo3 3000, Pentium MMX 266 or K6-2 550, disc 1.01's data. Wine cannot run this path. Details in [provenance.md](provenance.md#reference-runs-of-the-8-bit-path), [`evidence/reference-86box/results.md`](../evidence/reference-86box/results.md) |
| Desktop package, launch check | Electron 44.9.2 (Chromium 152), Linux package, private Xvfb, SwiftShader. No GPU figures come from this |
| Not used | A real phone or tablet, a real gamepad, joystick or wheel, Firefox, Safari, real Windows, macOS, period hardware. Touch is CDP or Playwright emulation, the pad a stand-in for `navigator.getGamepads`, sound checked by state and never by ear |

## Criteria

Set before looking at the results of each comparison. They were not loosened afterwards.

| System | Criterion | Why this tolerance |
|---|---|---|
| Mobile performance | At least 30 FPS at 800x360 CSS, DPR 2, 8x CPU throttle, Auto, 100%, drawing buffer 1600x720, in every whole second of the window, and frame times recorded | The brief's goal. Worst second, because a mean can hide a slow stretch |
| Frame-rate independence | The state of every physics object identical at the same tick between rendering profiles | The tick is fixed and the game code does not see the frame rate, so any difference would be a bug |
| Player car against the original, same movement state | Plateau within 3%. Speed at 1, 4 and 8 s within 5%. Reverse limit within 3% | Same machine code, so the shape must match. The rest allows for clock noise and x87 precision, which the port does not have |
| Traffic against the owner's table | Highest nose rise within 0.05 of his value | His table has 3 to 7 starts per rate, and traffic differs from start to start |
| Controls, flow, settings | Named behaviour observed in the running page, no console error | Pass or fail |
| Picture | No anomaly seen in the screenshots of the checks; at 4:3 the same framing, HUD and colours as the original's screenshots at the same moment | By eye, one level, plus mean colour within 5 levels per channel. Not a pixel comparison: motion and a software rasteriser under Wine make per-pixel differences large |
| Picture, 8-bit path | With the camera at rest: at least 85% of the whole picture and 90% of the world identical to the original's, in RGB | Set after the first comparison, unlike the others, at 57.5%, when the two sampling rules were still unknown. Pixel-exact is possible here, since both sides copy palette indices and neither filters. Not 100%: two rasterisers differ on polygon edges |

## Results

### Mobile performance (brief, section 9)

`tools/benchmark.mjs`. Level etappe 0, Amsterdam, with opponents and traffic. Route: the bot drives the AI's waypoint links from the start grid with the keyboard device, chunks 114 to 194, fixed seeds through `?bench=1`. Measured for 60 s after 12 s of warm-up, so the countdown and shader warm-up are behind it.

| | Before: dynamic track vertices (`?nostatic=1`) | After: final build |
|---|---:|---:|
| Viewport, DPR | 800x360, 2 | 800x360, 2 |
| Drawing buffer, read from the context | 1600x720 | 1600x720 |
| Resolution, render scale | Auto, 100% | Auto, 100% |
| CPU throttle | 8x | 8x |
| FPS, mean | 60 | 60 |
| FPS, worst whole second | 60 | 60 |
| Frame time p50, p95, p99, max, ms | 16.7, 16.7, 16.8, 16.8 | 16.7, 16.7, 16.8, 16.8 |
| Simulation per tick, mean, p99, max, ms | 7.88, 12.2, 16.0 | 7.41, 11.7, 15.1 |
| Present per frame, mean, max, ms | 0.88, 6.6 | 0.66, 2.9 |
| Vertices uploaded per frame | 31770 | 4070 |

Goal met, and it was met before any optimisation. The only optimisation is the static track vertices. Frame rate is capped by the display's 60 Hz: tick plus present takes about 8 ms of the 16.7 ms frame at 8x throttle. Without throttle at 1280x720: tick mean 1.20 ms, present 0.08 ms.

This is an emulated profile. CPU throttling does not slow the GPU, and this is a desktop GPU, so the result says nothing about a phone's GPU. It also depends on the host being free: with another job on the machine, Wine physics tests of the owner's patch project at load average 17, the same run gave a mean of 35.3 FPS and a worst second of 10.5, and tick means doubled in every profile, the unthrottled one too. The numbers above are from a quiet machine, load average about 4. Files: `evidence/performance/final-8x.json`, `final-before-static-8x.json`, with a screenshot each, and `under-load-*.json`.

The 8-bit path on the same route and profile, not part of the brief's goal, with the drawing buffer at 1600x720 and the world on the mode's grid:

| | `RESOLUTION` 1, world 1067x480 | `RESOLUTION` 0, world 533x200 |
|---|---:|---:|
| FPS, mean, worst whole second | 60, 58.1 | 60, 60 |
| Frame time p50, p95, p99, max, ms | 16.7, 16.7, 16.8, 33.4 | 16.7, 16.8, 16.8, 16.8 |
| Simulation per tick, mean, p99, max, ms | 7.61, 12.8, 18.3 | 8.89, 12.9, 17.1 |
| Present per frame, mean, max, ms | 0.77, 3.7 | 0.96, 3.2 |

Files: `final-8bit-8x.json`, `final-8bit-low-8x.json`.

### Frame-rate independence (brief, section 6)

`tools/benchmark.mjs` with `tools/compare-traces.mjs`. One repeatable sequence: same seeds, same bot. Once per game second `RaceRunner.traceTick` takes a checksum over every object with a physics body (485 on Amsterdam: the player, racers, traffic, police, scenery bodies): object record and 3D object with its world matrix.

| Run | Viewport, DPR | Buffer | Throttle | FPS | Result against the normal run |
|---|---|---|---|---:|---|
| Normal | 1280x720, 1 | 1280x720 | none | 60 | |
| Mobile profile | 800x360, 2 | 1600x720 | 8x | 60 | Checksums equal at all 71 samples; position and speed difference 0 |
| Half rate | 1280x720, 1 | 1280x720 | none | 30, every second display frame | Checksums equal at all 71 samples; position and speed difference 0 |

Interpolation is rendering only. Display rates above 60 Hz were tried through a timer standing in for `requestAnimationFrame`, one-off when the camera blend was fixed: 144 Hz stand-in over 28 s of driving, 4031 presents, none with the view unblended.

Original rendering behaviour, measured separately: nothing in the program limits the rate except `Flip`. Under Xvfb with llvmpipe, where `Flip` does not wait, it runs at 317 to 393 ticks per second, and at that rate the gas pedal hardly rises on a clean clock (highest speed 1.25 to 12.7 m/s in 12 s). That is game code, and it is why the port does not run the game code at the display rate. The reasoning for 60 ticks: [original-behavior.md](original-behavior.md).

### The original against the port

`tools/reference-wine/`, full report and raw samples in [`evidence/reference-wine/`](../evidence/reference-wine/results.md). The original under Wine, held to 60 ticks per second from outside the process with `SIGSTOP` and `SIGCONT`, game bytes unchanged, on a clean clock; 22 launches. Memory read at each tick. The port: same key scripts, headless, its half run again on the final build. Car 0, the INI files of disc 1.01 on the original's side; the port's are the installation's, with the race keys pinned to the same values (`source/host/race-setup.js`).

| Movement state at 1 s (chassis, wheels 0 to 3) | Launches, original / port | +1 s, m/s | +4 s, m/s | +8 s, m/s | Last 2 s, m/s |
|---|---|---:|---:|---:|---:|
| 11111 | 7 / 7 | 6.65 / 6.67 | 20.67 / 20.69 | 27.73 / 27.72 | 27.73 / 27.72 |
| 22222 | 9 / 3 | 6.35 / 6.37 | 17.33 / 17.34 | 23.71 / 23.72 | 25.71 / 25.70 |
| 21111 | 5 / 3 | 6.46 / 6.59 | 19.13 / 19.22 | 27.73 / 27.68 | 27.70 / 27.71 |
| 12222 | 1 / 3 | 6.45 / 6.53 | 18.61 / 18.65 | 26.72 / 26.77 | 27.69 / 27.68 |

| Quantity | Original | Port | Verdict |
|---|---|---|---|
| Plateau, 11111 | 27.73 m/s | 27.72 m/s | Pass, 3% |
| Speed at 1, 4, 8 s by state, means | | At most +2.05%, +0.44%, 0.18% | Pass, 5% |
| The same, any one launch against any other, 1 s | | Two pairs were 5.1% and 5.3% before the gas ramp fix, not recomputed per pair since | Reported, see Known discrepancies |
| Reverse limit | -27.79 (22222), -27.91 (11111) | -27.79, -27.90 | Pass, 3% |
| Brake from 24.1 m/s, zero at | 1.73 s | 1.73 s; 10.42 against 10.24 m/s at 1 s | Same shape |
| `dt` ticks 1 to 6 | 0.1, 0.1, 0.1, 0.0158, 0.0185, 0.0166 | 0.1, 0.1, 0.1, 0.0156, 0.0167, 0.0167 | Same |
| Gas 0 to 100 | 0.35 to 0.38 s | 0.367 s | Same |
| Countdown states 8, 9, 10, 11 | 0.92, 0.90, 0.92, 1.02 s | 0.92, 0.92, 0.92, 1.02 s | Same |
| GO at pass | 280 to 282 | 283 | Within 3 ticks, since the original's `dt` has noise |
| Racers' path over 30 s after GO | 6811 to 6907, 7797 to 7845, 6673 to 6765, 6771 to 6781 | 6904, 7842, 6766, 6750 | Within 1.8%, one original outlier left out |
| Car height | 1.26 to 1.37 | Same range | Same |

**Launch regimes.** The car's acceleration depends on Ipion's movement state of each core, latched in the first 0.2 s of a launch (`FUN_00500820`, `FUN_004f4f30`, `FUN_004f3d20`). These exist in the original: 119 launches, no change after 1 s in any of them. The same key script six times on the original gave 22222, 11111, 22222, 11111, 21111, 11111. So 17.3 against 20.7 m/s at 4 s is the game's own spread and not a port effect, and any comparison of two runs must first compare the state.

**What this does not cover.** Windows, period hardware, real vsync. Steering, turbo, damage, collisions and race end were not measured on the original.

### The 8-bit path against the original

`tools/reference-86box/`, full report in [`evidence/reference-86box/results.md`](../evidence/reference-86box/results.md). Etappe 0, car 0, the car waiting on its grid with no keys, port at the view distance the slow machine had fallen to (`?chunks=15`). Pixel by pixel in RGB. Rank portraits differ by the opponents' order.

| | Whole picture identical | World identical | HUD text identical | Verdict |
|---|---:|---:|---:|---|
| `RESOLUTION` 1, 640x480 | 88.1% | 92.2% | 81.7% | Pass |
| `RESOLUTION` 0, 320x200 | 85.5% | 93.3% | 63.6% | Pass |

What remains: single-pixel lines on polygon edges, single texels on far surfaces, rows of HUD glyphs. Smoke and skid marks were compared by eye and by reading palette indices, in frames at 320x200 on the K6-2 550: `evidence/reference-86box/side-320-smoke.png`. These settled rules the code cannot show: [research/render-8bit.md](research/render-8bit.md).

The race is not affected by the path. On fixed seeds a whole race by the bot gives `TRACKTIME` 603433, laps 307617, 295816 at `RESOLUTION` 1 and with the 3D card. Against a normal run at 3, by `compare-traces`, the player's position and speed differ by 0 at all 71 samples at `RESOLUTION` 1, while the checksums differ from the first sample. A side-by-side run in Node at tick 600 shows why: over 485 bodies every world matrix and every speed is equal, and what differs is heap pointers and object indices (`+4`, `+0x10`, `+0x24`, `+0x7c` to `+0x9c`), one lower from the sky mesh this path does not create.

**What this does not cover.** A real machine. The flash and the pause dialog against the guest. `gfx_bwlk`. Other levels. Wider and taller views, which the original does not have.

### Traffic against the owner's measurements

`tools/check-traffic.mjs`, `evidence/traffic/nose-rise.jsonl`, against `A2-Racer-4-Fixes/README_technical_spel.dat.md` part 9, under Wine. Peak y of a traffic vehicle's forward vector in the 3 s after a start, 110 s of the bot driving.

| | Port: mean, highest | Owner: mean, highest |
|---|---:|---:|
| 60 ticks, whole pushes (as unpatched) | 0.295, 0.742 | 0.51, 0.74 |
| 30 ticks, whole pushes (as unpatched) | 0.102, 0.327 | 0.19, 0.30 |
| 60 ticks, with the traffic share (the port, 1.0.0) | 0.087, 0.208 | 0.08, 0.18 |
| 30 ticks, with the traffic share (1.0.0) | 0.064, 0.193 | 0.11, 0.19 |
| 60 ticks, with the traffic share and the owner's parts 11 to 13 (1.1.0) | 0.125, 0.615 | 0.08, 0.18 |
| 30 ticks, the same | 0.055, 0.185 | 0.11, 0.19 |

Highest values passed, within 0.03, up to 1.0.0. With the owner's parts 11 to 13 the bot's race takes another course after its first hit, so other traffic starts: one of 12 at 60 ticks peaked at 0.615. Over 600 s of the same check, highest values above 0.5 come with and without those parts, often for two vehicles in the same tick, which points to collisions: mean 0.165 and highest 0.662 over 71 starts with them, mean 0.179 and highest 0.988 over 56 without (`evidence/owner-fixes/traffic-600s-*.log`). Means are over more starts of more kinds than his, so they are not comparable. This table is why the port scales traffic pushes: unscaled at 60 ticks, traffic lifts its nose by about 48 degrees, as the owner found and fixed. It is an intentional difference from unpatched behaviour at that rate: [intentional-differences.md](intentional-differences.md).

### Driving, the brief's list (section 6)

`tools/check-driving.mjs`, `evidence/driving/amsterdam-no-opponents.json`. Headless, fixed seeds, keyboard device, car 0, no opponents, regime 22222 in this run. Touch and pad reach the same controls: see the next section.

| Item | Result |
|---|---|
| Acceleration | 6.26, 10.85, 14.44, 17.29, 19.51, 21.22, 22.62, 23.70 m/s at 1 to 8 s |
| Representative collision, ramp | Straight on at 25.2 m/s into an object at about (-14946, 6362), inferred to be the truck ramp: 15.5 m/s, thrown to height 50, damage 28 |
| Representative collision, wall | Turn into the buildings at 19.5 m/s: 9.4 m/s in one step, then stopped and bouncing back, damage 28 |
| Reset | Enter puts the car back on the road, about 7 m/s after 1 s of gas |
| Cornering | Full left at 17.4 m/s: 23.8 degrees per second, 14.2 m/s out, side speed 1.05 m/s. Steering reads -100 |
| Braking | From 16.9 m/s to zero in 1.3 s |
| Reversing from a standstill | Holding brake past zero drives it backward: -12.45 m/s at 1 s, -21.7 at 2 s |
| Sustained reverse | -27.89 m/s at 3 s. The limit is the same wheel limit, 69.44 rad/s. There is no reverse gear in the game |
| Steering while reversing | At -27 m/s with full left the car spins: yaw 1.73 rad in 1 s |
| Forward again | Gas after reversing drives it forward, from -3.5 to 2.65 m/s in 3 s out of the spin |

### Flow, input, focus, settings

| Check | What it does | Result |
|---|---|---|
| `tools/check-flow.mjs` | Real clicks: intro, new player, main screen, Quick Race, Amsterdam, start info, a race by the bot at speed 8 to the end, `TfrmResults`, back to `TfrmQuickRace`, save file | Pass, 0 console errors or warnings. The game wrote `FINISHED=1`, `TRACKTIME=603433`, `LAP_1_TIME=307617`, `LAP_2_TIME=295816`. `evidence/flow/` |
| `tools/check-phone-flow.mjs` | Taps on an 844x390 touch profile, then 390x844: same menus, a race on the wheel, Stop and Ja, back to the menu, Tour screens to the Garage without a race | 7 of 7, 0 console errors. `evidence/flow-phone/` |
| `tools/check-rate-limit.mjs` | A race start behind a server that answers 429 past 60 requests in 10 s, etappe 0, car 0 | 2026-12-16: 6 of 6. 51 requests refused, started after 31.8 s, 37 archive parts equal to the files. The 1.2.2 bundle at 150 in 10 s does not start. `evidence/rate-limit/` |
| `tools/check-rate-limit.mjs`, three downloads at a time after a refusal (1.2.4) | The same race start | 2026-12-16: 6 of 6 at 60 in 10 s, 32 requests refused (51 in 1.2.3), started after 32.3 s. `evidence/rate-limit/` holds this run. Without a limit: 135 requests, as in 1.2.3. The menu behind a server that answers 503 past 20 in 10 s: up after 59.6 s, no errors |
| `tools/check-race-ui.mjs` | 75 named checks since 1.2.0 (76 before): touch wheel, simultaneous inputs, cancel, reset through the gear's panel, look back, Roepen; focus loss and hidden tab; settings during a race and after a restart, GPU limit; orientation; layout at 8 sizes; keyboard, pointer, pause, quit, browser chords; gamepad stand-in with deadzone, connect and disconnect; full screen; finish and game-over screens; menu input after a race; load failure; intro in a hidden tab | 75 of 75. `evidence/race-ui/summary.json` |
| `tools/build.mjs`, launch | `npm run build`, then `dist/` served on its own port and `?race=1&bench=1` opened, at `RESOLUTION` 3, 1 and 0 | Built, 199 MB; a race running at each, 0 console errors; screenshots `evidence/smoke/dist-race.png`, `dist-race-640.png`, `dist-race-320.png` |
| `tools/check-software.mjs` | The 8-bit path by real clicks at 1280x720: Opties with and without `3D kaart`, `Weergave` greyed, a whole race by the bot at `RESOLUTION` 1 to its results, render scale halves the world and leaves the HUD, the flitser's palette in the port, a save at 1 shown again, a race at 0 ended by Esc and J, back to `RESOLUTION` 3 in the same page | 17 of 17, 0 console errors. It reads state, not pictures. `evidence/software/flow/` |
| `tools/build-race-lists.mjs` | All 10 etappes with all 8 cars, 2 s each, then all 10 at `RESOLUTION` 0 and 1, Node, no renderer, to record which files a race reads | No fault. A boot check only: it ends inside the countdown |
| Launch of the Country etappe, one-off | Headless Chromium, real clicks: Quick Race, position 9, character position 7, a race on the keyboard, 6 s of gas | `game.ini` had etappe 9, british 1, car 7. 31.24 m/s after 6 s, 0 console errors. By eye: "Country etappe", "De Schaduw", the truck, its HUD, driving on the left. `evidence/smoke/download-*.png`. A launch only: no lap, no end of a race, no sound, no comparison with the original |

Focus and suspension, from `check-race-ui`: on blur or a hidden tab the virtual clock stands still (difference 0 over 2 s), the audio context is suspended and the input is cleared; after a return 1 s of waiting advances the clock by 0.98 s, so there is no jump.

Settings, from `check-race-ui`: Auto at 100% gives 1600x720 at 800x360 DPR 2; 480p at 50% gives 533x240 at once, with the drawing buffer staying native for the HUD; it survives a reload; Auto at 200% gives 3200x1440; a GPU limit of 2048 gives 2048x922 with a note.

### Sound

By state only. Nobody has listened to the port. From one-off scripts when the fixes were made, on Amsterdam: 12 voices playing with their own gain chains, 3 of them duplicates; volume and pan per voice; the race's music decoded equal to the archive member, no zero fill, for the tracks tried; an analyser on the master output above 0 in play and 0 during a pause; menu music, voices and effects reaching the master output; the intro pausing in a hidden tab.

### Picture

**Against the original.** The port at 640x480 against the unpatched game's screenshots from the reference run, same key script, frozen at the same moments: `evidence/reference-wine/side-ov8.png`, `side-go4.png`, `side-go8.png`. At GO+8.5 s the car stands within 0.4 m of the original's place at the same speed. By eye the framing, camera, textures, vertex colours, lamps, countdown digit, HUD positions and sizes are the same. Mean colour of the whole picture differs by at most 3 levels per channel. That is a mean and not a pixel comparison: motion and llvmpipe's filtering make per-pixel differences large. On Amsterdam only, at 4:3.

**Other shapes.** By eye, on the checks' screenshots on Amsterdam: `evidence/flow/`, `evidence/flow-phone/`, `evidence/race-ui/`, `evidence/performance/`: 16:9 at 1280x720, 800x360, 844x390, portrait at 360x800 and 390x844. No anomaly is known on these. No reference exists for them: the original has only 4:3.

### The player's shadow

`tools/check-shadow.mjs`, `evidence/shadow/`. The bot drives Amsterdam in a browser, and per presented frame the centre of the player's shadow is put in the car's frame as drawn. In 1.1.1 the shadow showed the latest tick while its car was blended between two ticks. Checked on 2026-11-03, 20 s at a 144 Hz stand-in for `requestAnimationFrame` and 15 s at the headless display's own rate.

| | Within one tick, mean and highest | All frames, mean and 95th percentile |
|---|---:|---:|
| 1.1.1, 144 Hz | 2.87, 3.67 units | 0.97, 3.32 |
| 1.1.2, 144 Hz | 0, 0 | 0.045, 0.34 |
| 1.1.1, headless display | no two frames in one tick | 0.023, 0.039 |
| 1.1.2, headless display | the same | 0.016, 0.030 |

What is left from frame to frame is the game rebuilding the shadow on the next tick, as the original does. Headless Chromium presents nearly in step with the 60 Hz tick, at alpha 0.94 to 0.98, which hid the slide. A real display at 60 Hz drifts against the tick, and one above 60 Hz always shows it. No real display was used. The original was not compared: it draws car and shadow from the same tick, which this now does too. check-flow and check-race-ui pass on the change.

### Pairing between ticks, all draws

`tools/check-pairing.mjs`, `evidence/pairing/`. After the tail lights, every draw was checked for the same fault: per tick, the draw of the tick before that the renderer blends each world matrix and each set of moving vertices from, against the nearest draw of the same mesh that no other draw took. Lights switched off in both ticks are left out. 12 s of the bot per etappe, 2026-11-06.

| | 1.1.6 | 1.1.7 |
|---|---|---|
| Etappe 0, 2, 7 | 44, 12, 17 wrong, all blob shadows of other cars (one 4-vertex mesh rewritten per car, moving vertices) | 0, 0, 0 |
| Etappes 1, 3, 4, 5, 6, 8, 9 | not run | 0 on each, 108,000 to 180,000 draws per etappe |

A wrong shadow pair was beyond 30 units every time, so the shadow was drawn at the latest tick while its car was drawn between ticks. Since 1.1.7 moving vertices of one mesh pair by the nearest centre, as world matrices do since 1.1.6. `check-tail-glow` on etappe 7 still finds a few glow samples off by more than 0.1 units (10 of 3,316 in 15 s); with no wrong pairing left they have another cause, not traced. check-wheels, check-shadow, check-hud-spray, check-flow, check-race-ui and check-software pass on the change.

### The tail lights

Reported on 2026-11-06: the player's tail lights flicker while driving. The game's state for them does not change: size, colour and texture were the same in all 600 ticks of 10 s on Amsterdam. All car lights are one 6-vertex mesh (about 22 draws per tick), and car models share meshes too. The renderer paired each draw with the tick before by mesh and draw order, and that order shifts when a car or a light enters or leaves the view, or when the alpha queue sorts differently. Then a tail light was paired with a light far away, taken for a teleport and drawn at the latest tick while its car was drawn between ticks: it jumped up to a tick of motion, about 3 units, against the car.

| Check | 1.1.5 | 1.1.6 |
|---|---:|---:|
| `tools/check-lights.mjs`, 8 s: lights paired with another light, etappe 0 / 7 | 17 / 278 | 0 / 0 |
| `tools/check-tail-glow.mjs`, 20 s at a 165 Hz stand-in: glow samples more than 0.1 units off where its own two ticks put it, etappe 0 / 7 | 28 / 72 of 3,308 / 4,142 | 2 / 8 of 3,310 / 4,141 |

The few left were not traced. check-wheels, check-shadow, check-hud-spray, check-flow, check-race-ui and check-software pass on the change. Tick time at 1280x720 on this machine: 1.27 ms against 1.22. No real display above 60 Hz was used. `evidence/lights/`.

### The HUD under spray

Reported on 2026-11-04: in a river on etappe 7, in a dense water spray, the HUD vanished for a moment. Each spray particle is drawn with its own world matrix, and the renderer had 1,024 rows for them per tick. The HUD's 87 draws come after the last particle in every tick with particles (472 of 472 measured on etappe 7), so from about 940 rows on they all shared row 1023, held the last particle's matrix and landed off screen. The game makes up to 100 spray systems of 9 or 29 particles each at 60 ticks, so a dense spray goes well past 1,000. The bot on its route peaked at 689 rows and never showed it.

`tools/check-hud-spray.mjs` takes rows at the start of each tick as a spray would and samples the HUD's SCHADE box in every frame, `evidence/hud/`:

| Extra rows | 1.1.4 | 1.1.5, 4,096 rows |
|---:|---:|---:|
| 0 | 240 of 240 frames | 240 of 240 |
| 900 | 0 of 240 | 240 of 240 |
| 3,000 | not run | 240 of 240 |

A real spray as dense as the owner's was not driven in a check: the bot reached the river on etappe 7 with up to 80 particle draws. check-flow, check-race-ui and check-software pass on the change.

### Chromium on native Wayland

Reported on 2026-11-04: black textures in Fedora's Chromium 156 on KDE Plasma (Wayland). Reproduced with that binary, a throwaway profile and the RX 6700 XT: in a window on native Wayland the road, the ground and the sky were black and the colours shifted, with default flags and with ANGLE on Vulkan alike. Headless, and in a window through XWayland, the same binary drew correctly. `evidence/wayland/`.

Cause: three.js r186 creates its WebGL context with an alpha channel whatever it is asked, and the game's draws leave alpha below 1, the road at 0. Read back from the drawing buffer the pixels were the same on both paths; the compositor of a native Wayland window blends the canvas by that alpha, XWayland does not. Since 1.1.4 `D3DRenderer` creates the context itself with `alpha: false` and hands it to three.js. After the change: no black on native Wayland, and check-flow, check-race-ui and check-software pass.

Left: a warm shift of saturated colours in Chromium's own screenshots on native Wayland. It is KDE's night light, not the game. Measured on 2026-11-04 at 00:35, night light running at 2500 K (`org.kde.KWin.NightLight`, `currentTemperature` 2500), with HDR, wide colour gamut and an ICC profile off and the output's colour source sRGB (`kscreen-doctor -o`):

| Colour | Plain HTML on native Wayland | WebGL on native Wayland | XWayland | Computed: sRGB to sRGB primaries with a 2500 K white, Bradford adaptation |
|---|---|---|---|---|
| Red 255,0,0 | 212,0,0 | 212,0,0 | 255,0,0 | 213,0,0 |
| Green 0,255,0 | 148,255,0 | 149,255,0 | 0,255,0 | 151,255,0 |
| Blue 0,0,255 | 51,37,255 | 51,37,255 | 0,0,255 | 47,32,255 |
| Grey 128 | 127 | 127 | 128 | 128 |

KWin implements night light as a change of the output's white point and tells colour-managed Wayland clients about it. Chromium on native Wayland then converts every page, plain HTML as well as WebGL, into that space, adapting white to white, so greys stay grey and saturated colours move. KWin applies the warming to the whole screen afterwards. XWayland windows are not colour-managed by the client, so their pixels stay sRGB and KWin applies the same warming at the end: on screen both look the same, warm. Only screenshots differ, because Chromium captures its pixels before KWin. Without adaptation the computation gives grey as 91,144,255, which was not seen. With night light off the conversion should not happen; that was not tried, since it is the owner's setting. The game needs nothing for it.

### The wheels

`tools/check-wheels.mjs`, `evidence/wheels/`. Each car's four wheels have their own world matrix, which turns 63 degrees per tick on average with the bot on Amsterdam. Per presented frame, at a 144 Hz stand-in for 15 s, the check reads the matrices drawn for every pair turning more than 20 degrees in a tick and measures their rows against the latest tick's: 1 is the wheel at its size and shape.

| | Matrices | Shortest row, lowest | Shortest row, mean |
|---|---:|---:|---:|
| 1.1.2, element by element | 26,320 | 0.658 | 0.924 |
| 1.1.3, rotation of the latest tick | 26,338 | 1.000 | 1.000 |

So in 1.1.2 a wheel shrank and skewed between ticks and pulsed with the display. check-flow, check-race-ui and check-shadow pass on the change. No real display above 60 Hz was used.

### The T key's remarks

The owner's `A2-Racer-4-Fixes` 1.5.8, part 19, in the port's form: `tools/recomp/owner-fixes/README.md`. Checked on 2026-12-13, on Amsterdam.

| Check | Covers | Result |
|---|---|---|
| `tools/check-voices.mjs` on the build before the change | Passing remarks per racer 0 to 4, and T as Barbarally | 5, 2, 1, 6, 0 with 385 sound types; the radio stays at state 0 on every press. With `--opponents 0`: 5, 0, 0, 0, 0. The numbers of the owner's notes for his game before 1.5.8 |
| The same after it, `--car 4` | | 5, 4, 4, 6, 3 with 393 sound types. Four presses give radio states `0x16`, `0xa`, 0 and list entries 0, 1, 2, 0. `evidence/voices/car4.json` |
| `--car 4 --opponents 0` | A stage without opponents, made by the setting, not a real chase stage | 5, 0, 0, 0, 3; T plays entries 1, 2, 0, 1. `evidence/voices/car4opponents0.json` |
| `--car 1`, `--car 2`, `--car 0`, `--car 0 --opponents 0` | Tommy, James, Edgar | Each T press plays the next entry, 4 for Tommy and James. Edgar's 5 and his entries are as before the change |
| `--car 5`, `--car 6 --opponents 0`, `--car 7 --etappe 9` | Cars without remarks | The radio stays at 0, as before |
| One-off script in headless Chromium, `?race=1&car=4&bench=1`, key T three times | The same in the browser, with Web Audio | Sizes 5, 4, 4, 6, 3; the radio stays in state `0x16` for 1.32, 1.01 and 1.89 s, read every 25 ms, for samples that last 1.46, 1.16 and 2.04 s. No console errors or warnings |
| Not checked | | Nobody has listened. A real chase stage. The other checks of this document were not rerun on this build |

### Unused radio lines

The setting Ongebruikte radioberichten (`source/host/radio-lines.js`, `docs/intentional-differences.md`, Sound). Checked on 2026-12-22, not released yet.

| Check | Covers | Result |
|---|---|---|
| `tools/check-radio-lines.mjs`, Dutch and German | Lines and speakers of the five categories; each line sent by name; each moment's pick; a bench race on Wenen (etappe 3, car 0, bot, 150 s) with the setting on and off | All passed in both. 36 lines, 10 + 15 + 3 + 6 + 2; speakers by `racer%d` category, cars 0 to 4 in both (`EDGAR`/`ERIC` 0 and so on). All 36 land in the game's queue. Lead of the player picks `HONNEY_CGP07_10`, of car 1 Tommy's (Jan's) line, chase Honney's or a racer's warning, escape a `cpo` line, damage a `cko07` line, answers James's and Kat's. Setting on: Kat's (Noa's) `CRC03_00` sent at Harry's attack and on screen at 66.3 s. Setting off: nothing sent, the game's own 3 messages as before. `evidence/radio-lines/nl.json`, `de.json` |
| Probe races, headless, bot, setting on, random clock | Which moments come in real driving | Dutch etappe 0 (200 s): leads by Barbarally, Tommy, James on screen. Etappe 1 (180 s): a chase line (Tommy's `CWA01_01`) and a lead on screen; Honney's escape line and an answer sent but pushed out by the game's own lines. Etappe 3 (150 to 180 s): answers by James and Kat and Honney's damage lines on screen. German etappes 1 and 3: leads, Hagen's and Noa's answers and Honney's damage line on screen. As car 2, James never speaks |
| Headless Chromium, both editions | The setting in Opties, Geavanceerd, tab Browser, and in the gear's panel | The box is ticked by default, a click stores `radioLines: false` in the edition's settings key, the gear's panel shows it unticked, ticking it there turns the running race's lines on at once. A Dutch bot race on Amsterdam sent Tommy's lead line within 60 s. No page errors. `evidence/radio-lines/*.png` |
| `npm run test:headless` both editions, `tools/check-race-ui.mjs` both editions, `tools/check-edition-chooser.mjs` | Shared layers after the change | Pass; 78 of 78 each; 10 of 10 |
| Not checked | | Nobody has listened. A player leading on purpose (the bot never led), a chase escape shown on screen, Android, the desktop packages, Firefox and WebKit |

### Arrestaties

The setting Arrestaties (`source/host/arrests.js`, `docs/intentional-differences.md`, Port settings). Checked on 2026-12-25, released in 1.4.0.

| Check | Covers | Result |
|---|---|---|
| `tools/check-arrests.mjs`, Dutch and German, Vienna (etappe 3), key input, no rivals, chase clock 300 s, megaphone kept busy by the check | Arrests with the setting on; none with it off | All passed in both. Arrests at 16.3 and 59.3 s, 4 s each, then the race goes on; the third at 117.2 s is game over mode 2, overlay 7. `FINISHED`, `Out_Of_Time` and `Total_Loss` 0. Speech samples 101, 103, 105 with the radio busy. Police cars drive on after 4.0 s. Off: 66.6 s beside chasing police, no arrest. `evidence/arrests/nl.json`, `de.json` |
| `tools/check-arrests-ui.mjs`, headless Chromium, both editions | Both settings places, Annuleren, a Quick race on Vienna to the arrest game over, Enter, the next race, relaunch. Vienna's lock and clock changed in memory | 11 of 11 each. `evidence/arrests/nl/`, `de/` |
| `tools/check-arrests-tour.mjs`, headless Chromium, both editions | The first chase of the Tour: three arrests begun on one of its police cars, the game over, Enter, the menu. Tour place and arrests set in memory | 5 of 5 each. The Tour's track screen with the same etappe, money and place unchanged, and it starts again. The original menu does the same with these `game.ini` values (`0x0048a6ac`). `evidence/arrests/*/tour.json` |
| `npm run test:headless`, `tools/check-radio-lines.mjs`, `tools/check-race-ui.mjs`, both editions | Shared layers after the change | 300 ticks each; all passed; 78 of 78 each |
| Earlier runs with other clocks | Other etappes | On 1 and 4 two arrests came, then the clock or total loss ended the race first |
| Not checked | | Nobody has listened. An arrest in Firefox, WebKit, Android and the desktop packages: there only the general checks of 1.4.0 ran, with the setting off. An arrest by chance in the Tour |

### The owner's fixes

`A2-Racer-4-Fixes` 1.5.4 parts 11, 12 and 13 in `spel.wasm` since 1.1.0: `tools/recomp/owner-fixes/README.md`. Checked on 2026-11-03.

| Check | Covers | Result |
|---|---|---|
| Build | His added code assembled from `spel_patch.asm` with nasm against the bytes in his patcher | Identical, 2764 bytes. Every hook site checked against the original bytes before it is written |
| Lift | The same 10 functions fail to lift as before, all outside the race's paths. 26 more functions lifted: his and the ones they call through a register | `out/report.json` |
| `tools/check-owner-fixes.mjs`, whole races by the bot on all 10 etappes, 800 s at most, against a build without the fixes | The state his code keeps: the 25 Hz tick, the camera factors, the colour sequence, the flash timer, `hung_check` | Every race to its end or the time limit, no error, no message box. The tick falls in 25 of 60 ticks, 0.4167, on every etappe. `hung_check` put back 6 cars: five racers on etappes 0, 1 and 8, the player once on 0. Without the fixes: none. `evidence/owner-fixes/races-*.json` |
| check-driving against its record | Launch, brake, reverse, corner, wall, reset | Speeds at 1, 4 and 8 s, the basis of the comparison with the original under Wine, unchanged. After the first hit the runs part, as contacts now end |
| check-flow, check-race-ui, check-software, check-phone-flow | As above | Pass: whole race to the results, 76 of 76, 17 of 17, 7 of 7, no console errors. `TRACKTIME` 603433 on both paths |
| repeat-trace | 8x throttle twice, normal once | Checksums over all 485 physics bodies equal for 71 s |
| Benchmark, alternating with and without, same machine, same hour | 8x CPU throttle profile | Mean tick about 0.8 ms more: 9.64 and 11.67 against 8.71 and 10.93 ms. The machine was busier than on 2026-11-01: even without the fixes the worst second was 45 to 59 FPS. Normal profile 1.29 ms, 60 FPS |
| Not checked | | The reset fixes one by one (last section, etappes 5, 6, 7, Enter after a racer's reset), the police and the Supercop, contacts past their triangle counted as his notes count them. His notes measure these on his game under Wine; the port runs the same code |

### Packages

Package content and launch are separate checks, and neither is gameplay testing: the flow checks above ran in a browser and not on a package.

| Check | Covers | Result |
|---|---|---|
| Package content, `tools/verify-desktop-package.mjs` | Linux and Windows x64 here, macOS on GitHub Actions: every game file equals `dist/` byte for byte, `app.asar` holds the wrapper only | 774 game files, 5 wrapper files, same tree hash on Linux and Windows. Written to `integrity-*.json` in the release |
| Launch, `tools/check-desktop.mjs` | Linux package: the first screen of the menu, then a race on etappe 0 by the bot for 30 s, read through the app's own protocol with byte ranges. Also the app extracted from the AppImage, 20 s | Pass, no console errors or failed requests, on 1.0.0 and again on 1.1.0: bot at chunk 151, 16.2 m/s. `evidence/desktop/linux/` |
| Launch under Wine, by hand through the remote debugging port | 1.0.0's Windows package, `win-unpacked/a2racer4.exe`, Wine on Linux with a throwaway prefix. Not Windows. Menu, then a race on etappe 0 by the bot for 20 s | Pass, no console errors. `evidence/desktop/wine/` |
| Source, from a fresh clone of the tag | `npm ci` restores `rcs.img`, `npm run recompile`, `npm run build` | `spel.wasm` and every file of `dist/` byte-identical to the working copy's |
| Launch with both editions, 2026-12-21, `tools/check-desktop.mjs` | Linux package built from the working copy (`dist/` from the same steps as `npm run build`, then `electron-builder --linux --x64`): the chooser, each edition's first screen, a race on Amsterdam by the bot for 30 s through the app's protocol with byte ranges, a temporary profile | Pass in both editions, 0 console errors or failed requests; bot at chunk 151, 16.0 m/s. `evidence/merge/desktop-linux-nl/`, `desktop-linux-de/` |
| Launch under Wine with both editions, 2026-12-21 | Windows package `win-unpacked/a2racer4.exe` from the same build, Wine 11.23 Staging, a fresh prefix, private Xvfb, read through the remote debugging port: the chooser, the Dutch and the German first screen, a German race on Amsterdam by the bot for 15 s | 5 of 5, 0 console errors; ANGLE on Direct3D 11, bot at 25 m/s, sound `running`. Not Windows. `evidence/merge/desktop-wine/` |
| Not run | Windows package on Windows, macOS packages (no Mac here; `npm run desktop:mac` is documented, not run). `npm run prepare:assets` from a fresh clone | Not started |

Download sizes with both editions in one package, against the two separate ports' last releases (A2 Racer 4 1.2.4 and Autobahn Raser III 1.0.2):

| Package | Both editions | Dutch alone | German alone | Both separately | Saved |
|---|---:|---:|---:|---:|---:|
| Linux `.tar.gz` | 275,291,990 | 233,254,950 | 241,372,403 | 474,627,353 | 199.3 MB, 42 % |
| Linux AppImage | 286,024,623 | 242,918,256 | 249,814,746 | 492,733,002 | 206.7 MB, 42 % |
| Windows installer | 253,440,954 | 214,699,846 | 220,060,906 | 434,760,752 | 181.3 MB, 42 % |
| macOS DMG | not built here | 244,613,690 (arm64) | 252,670,783 (arm64) | | |

A Dutch player downloads about 40 MB more than before for the German edition inside.

### The representative route, 2026-12-21

The testing scope in `AGENTS.md`: one level played for real from a fresh profile, not every etappe. `tools/check-representative.mjs`, headless Chromium with SwiftShader, a fresh persistent profile per edition, real clicks and keys; the races are driven by the bot through the keyboard device at speed 8. The Tour cannot start on Amsterdam: its first etappe is fixed, 7 (Bodensee) in German and the Dutch Tour's first in Dutch, so Amsterdam is played as a Quick Race and the loss and retry happen on the Tour's first etappe.

| Step | Dutch | German |
|---|---|---|
| Chooser: the card opens its edition | pass | pass |
| Quick Race on Amsterdam: finished, `TfrmResults`, back to `TfrmQuickRace` | pass, 5th, `FINISHED=1` | pass, 5th |
| Tour, first etappe, the car held on the grid for 8 s: results, then `TfrmLoseNormal` | pass | pass |
| Lose and retry: `TfrmLoseNormal` leads back to the same etappe, the race runs again | pass, then qualified (4th): `TfrmQualify` | pass, lost again |
| The Tour moves on only after qualifying (`ProcessQualify` 0x49f100) | pass, `trackReached` 1 | pass, `trackReached` 0 |
| Browser closed and opened on the same profile: no chooser, the same edition | pass | pass |
| The saved player: name, money, Tour place, progress equal before and after | pass | pass |
| The Tour again to the Garage | pass | pass |
| Page errors, console errors, failed requests | none | none |

Evidence: `evidence/representative/nl/`, `evidence/representative/de/`, screenshots of each screen and `summary.json`. A German run before the final one stalled in the Tour's first race under a load average of 70 from other jobs; the check then read the previous race's objects, so whether that race was still loading is not known. The check now waits for the new race and logs the loading state; the stall did not come back in the reruns.

### Two editions, 2026-12-21

| Check | Result |
|---|---|
| `npm run test:headless`, both editions | Dutch 300 ticks, mean 0.90 ms; German 0.94 ms |
| `tools/check-race-ui.mjs`, both editions | 78 of 78 in each, after the scale-stop check was corrected to accept fewer samples where the memory budget says so (8× at 3× came down to 2×, with the reason shown). New checks in this round: F9 hides and shows the gear once per press with no key for the race; the scale stops 0.25×, 0.75×, 1×, 1.5×, 3×, 5× with MSAA off, 2×, 4×, 8×; gamepad Y, D-pad, A and B in the panel |
| `tools/check-new-player-close.mjs`, both editions | 2 of 2 each, after the fix of the lost new player |
| Smoke of all etappes, headless Chromium, both editions | 20 of 20: etappes 0 to 9, etappe 9 with car 7 (the truck), each loaded in about 2 s from the local server, the car driven by the bot (speed 10 to 20 m/s after 8 s), the clock running, sound `running`, 0 console errors. Screenshots `evidence/merge/smoke/` |
| Firefox and WebKit (Playwright builds), menu and Amsterdam, both editions | 4 of 4: the intro, then a race driving with sound, 0 errors |
| `tools/check-phone-flow.mjs`, emulated touch 844x390 and 390x844, both editions | 7 of 7 each (the German run first failed in the check itself: its Quick Race list starts at another etappe; the check now steps to Amsterdam) |
| `tools/check-android.mjs`, Android emulator (Medium Phone, Android 16, 1080x2400, 420 dpi), Chrome 158 | 9 of 9: a real tap on the chooser's Dutch card; in each edition a race on Amsterdam held on the touch wheel with `adb shell input swipe` (16.4 m/s, sound `running`, the drawing buffer at the device pixels 1079x2189), rotated to landscape during the race (2399x869, wheel visible, driving again at 17.5 m/s), back to portrait, 0 errors. Emulated x86 phone with SwiftShader, not a real phone. `evidence/merge/android/` |
| `tools/check-touch-labels.mjs`, both editions, 4 phone sizes | The handbrake shows its pedal and no word, its name kept for screen readers; Roepen/Rufen, Claxon/Hupe and Turbo inside their round buttons. The Android run had shown the German `Handbremse` over the rim in landscape; Rick chose no label on the handbrake |
| `tools/check-software.mjs`, Dutch | 17 of 17 |
| `tools/benchmark.mjs`, slow-phone profile: 800x360 CSS, DPR 2, 8x CPU throttle, GPU, Amsterdam by the bot, 12 s warm-up, 60 s | Dutch: 60.0 FPS mean, worst second 57, frame max 50 ms, tick mean 9.86 ms (p99 15.1). German, twice: 59.4 and 59.5 FPS, worst second 35 then 50.2, tick mean 9.86 and 10.74 ms (p99 15.8, max 21.6). Memory after a forced GC: JS heap 7.2 to 7.5 MB used, 8.4 to 10.3 MB total; Wasm memory 256 MB, the size it starts at, not grown. Run in a quiet window (load average 3.4 to 6 at the start; 14 at the end of the second German run). The one 35 FPS second did not come back in the rerun, and its tick max stayed under 20 ms, so the dip was in presenting, not in the game; source not found. Ticks match the round with the owner's fixes (9.6 to 11.7 ms) and are above 2026-11-01's 7.4 ms by those fixes. `evidence/merge/bench-*.json` |
| `tools/share-editions.mjs --check` | 806 German files rebuilt and compared by hash; 801 byte for byte, 5 chapter videos as conversions of byte-identical AVI files |

What the German edition costs, from `public/editions/de/sharing.json`:

| | Bytes |
|---|---:|
| German files, unshared | 201,473,982 (201.5 MB) |
| Read from the Dutch files: 353 equal files (31.8 MB), 5 same-source videos (2.2 MB), `rcs.img` members (101.7 MB), `rc.img` (1.3 MB) | 136,988,943 |
| Equal to another German file, stored once | 2,423,278 |
| Stored for the German edition: 430 files and `rcs.img.own` (25.8 MB) | 62,061,761 (62.1 MB) |
| Its game code (`public/editions/de/game/`) | 7.3 MB |
| Saving against two separate copies | 139,412,221 (139.4 MB), 69 % of the German files |

Browser transfers, from the copy on another site below (Chromium, one fresh profile, bytes as encoded on the wire): first visit with the chooser and a Dutch player 8.6 MB; the Dutch race on Amsterdam 54.0 MB; the switch to German in Options to its menu 1.3 MB; the German race on Amsterdam 54.7 MB; back to Dutch 0.06 MB. The German race did not profit from the Dutch race's archive parts: 34.9 MB of them came again (open finding in [host](parity/host.md#files-and-the-virtual-file-system)).

### A copy on another site, 2026-12-21

The export served without this project's server or the maintainer's site: the bundle built as `npm run build` builds it, copied with all of `public/` to a scratch folder, served by a separate small static server (Node `http`, written for this test: MIME types from `docs/hosting.md`, single byte ranges, `ETag` and `Last-Modified`, no `Cache-Control` except `no-cache` on HTML, JS and CSS) at `http://127.0.0.1:4391/a2racer4/`, a subfolder on another origin. A fresh Chromium profile, real clicks and keys, every request logged by that server.

| Step | Result |
|---|---|
| MIME types, by curl | `text/html`, `text/javascript`, `application/wasm`; `Range: bytes=100-199` on `rcs.img` gives `206` with `Content-Range: bytes 100-199/114235152` and 100 bytes |
| Chooser, Nederlands, a new player, Quick Race on Amsterdam through the menu, Up held 4 s | the car at 32 m/s, sound `running` |
| Browser closed and opened again | no chooser, player `Gast` on the main screen (this step found the lost new player, fixed the same day) |
| Opties, Geavanceerd, tab Browser, Deutsch | the page opens in German, choice stored; a German player of its own, Quick Race on Amsterdam, 30 m/s, sound `running` |
| Optionen, Erweitert, Browser, Nederlands | back in Dutch, player `Gast` still there |
| Requests | all 7 of 7 checks; every request to the copy's own origin; archive reads all `206` with exact ranges; 0 page or console errors |

Not covered: HTTPS (the copy ran on plain HTTP on 127.0.0.1, which browsers treat as secure), a real web server such as Nginx or Apache, a host with a request limit (that is `tools/check-rate-limit.mjs`), Firefox and WebKit on the copy.

### Website update 1.2.4 → 1.3.0 (staging), 2026-12-21

The live 1.2.4 folder copied with its file times (`rsync -a` from the server: 775 files, `main.js` SHA-256 `73f1bf55…` equal to live, `spel.wasm` `ETag` `"6b22d207-630137"` equal to live), served by a stand-in for the live Nginx (HTTPS, `ETag` "mtime-size" in hex, `Last-Modified`, `Cache-Control: no-cache`, `304`, ranges with `If-Range`; no gzip, which the live server adds to text and wasm) at the real address, `https://games.nostalgiarealm.com/a2racer4/`, through a browser-only host mapping; its throwaway certificate trusted by SPKI, so the disk cache works as on the real site. Chromium 145.0.7632.6, persistent disposable profiles, real clicks and keys; races driven by the bot through the keyboard device at 8× (`?bot=1&speed=8` on the page address only). `node tools/check-upgrade.mjs`, `--old-main 73f1bf55ca8287c6 --new-main a8f99297ae9e3c91`. Evidence: `evidence/upgrade/staging-1.3.0/`, with the server log (`server-log.jsonl`).

The switch: the deploy script's rsync with the fixed options (below), a dry run first. Changed existing files: `index.html`, `src/main.js`, `src/style.css`; 437 new files (the German edition, `editions/de/`, and the touch pictures); none removed. Afterwards every other 1.2.4 file had its time and size, so its `ETag`, unchanged.

| Path | Before the switch | After |
|---|---|---|
| Returning player | 1.2.4, fresh profile: new player "Upgrade"; in a race, the gear: Renderschaal 145% by the arrow keys, the FPS counter on; Quick Race on Amsterdam to its results (37 ranges, all `206`); browser closed | Same profile, same address: 1.3.0 (`main.js` `a8f99297…`); the language chooser once, Nederlands; player "Upgrade" on the main screen, no new-player form; FPS kept, 145% read as the nearest stop, 1,5×, MSAA off. The Tour's first etappe (unvisited; Quick Race offers a new player only Amsterdam) to its results and the Qualify screen, sound running, 39 ranges, all `206`. Browser closed and opened: no chooser, the player and Tour place kept, the Tour to the Garage. 9 of 9, 0 page errors |
| Open tab | 1.2.4, fresh profile: player "Tab", Quick Race on Amsterdam, back to the Dutch main screen; left open through the switch | Without a reload: still 1.2.4; the Tour's first etappe (unvisited) to its results, sound running, 68 requests (7 ranges, all `206` against the unchanged `ETag`), no request for `main.js` or `editions/`, no `404`. Closed and opened: 1.3.0, the chooser once (this profile never chose), the player "Tab" and Tour place kept, the Tour to the Garage; opened once more: no chooser. 0 page errors |
| Clean control | — | 1.3.0, new profile: chooser, new player, Dutch Quick Race on Amsterdam to its results; then `?edition=de`: a German player of its own, Amsterdam to its results, sound running, 124 requests to `editions/de/`, 111 ranges, all `206`. 5 of 5, 0 page errors |
| Same bytes, new validators | `rcs.img` touched on staging after the switch (SHA-256 unchanged, `ETag` `"6b22d207-6cf1710"` → `"6b2931ed-6cf1710"`) | The clean profile, which had raced on 1.3.0: Amsterdam to its results, 37 ranges, 0 with `If-Range`, 37 exact `206`, no `200` to a range |

Server log over the whole rehearsal (2,956 requests): 404 Range requests, 397 answered with an exact `206` (`Content-Range` and length equal to the range asked), 7 revalidated with `304` (5 of them the intro film's own `bytes=0-`); no `200` to a Range request; every `If-Range` matched the current `ETag`; no `404`. 7 `rcs.img` answers were cut off by the browser, all when a profile closed during a background read.

Found and fixed on the way ([host: A range read after the site's update](parity/host.md#files-and-the-virtual-file-system)): the first switch used the deploy's old `rsync -a`, which gave all 772 unchanged files new times and so new `ETag`s; 1.2.4 reads its cached ranges with `If-Range` (71 of 95 ranges in one session), which after such a deploy gets the whole 114 MB archive. `tools/deploy-website.sh` now uses `rsync -rlp` (no `-t`), and 1.3.0 reads ranges past the HTTP cache. The rehearsal above was then run again from the 1.2.4 state.

Not covered here: the live switch (below, once deployed), Firefox and WebKit, gzip as the live server sends it.

### Website update 1.2.4 → 1.3.0, live switch, 2026-12-21

The same steps on <https://games.nostalgiarealm.com/a2racer4/>, without a host mapping, Chromium 145.0.7632.6, persistent disposable profiles (`evidence/upgrade/live-1.3.0/`). Before the deploy, on live 1.2.4: the returning profile made player "Upgrade", set Renderschaal 145% and the FPS counter in the race's panel, and raced Amsterdam to its results (37 ranges, all `206`), then closed; the open-tab profile made player "Tab", raced Amsterdam and stayed open at the Dutch main screen. `tools/deploy-website.sh --dry-run` listed `index.html`, `src/main.js` and `src/style.css` as changed and only new files otherwise, nothing removed; the deploy (15:26 CET) found the live `index.html`, `main.js`, both `spel.wasm` and `editions/de/assets.json` equal to the build. `rcs.img` kept its `ETag` `"6b22d207-6cf1710"` across the deploy. After the switch:

- **Open tab:** still 1.2.4 without a reload; the Tour's first etappe to its results with sound, 69 requests, 7 ranges all `206`, none to `main.js` or `editions/`, no `404`. Closed and opened: 1.3.0, the chooser once, player "Tab" with its 500 euro and Tour place, the Tour to the Garage. 7 of 7, 0 page errors.
- **Returning player:** 1.3.0 (`main.js` `a8f99297…`), the chooser once, player "Upgrade" without a new-player form, FPS kept and 145% read as 1,5×; the Tour's first etappe to its results and the Qualify screen with sound, 39 ranges all `206`; closed and opened: no chooser, the player with its 50 euro and Tour place, the Tour to the Garage. 9 of 9, 0 page errors.
- **Clean control:** 1.3.0 in a new profile, Dutch and German Quick Races on Amsterdam to their results, sound running, the German one with 124 requests to `editions/de/` and 111 ranges all `206`. 5 of 5, 0 page errors.

The live server's log was not read; the validator change on the same bytes was tested on staging only.

### The old Autobahn Raser III address, 2026-12-21

`tools/server-redirect-autobahnraser3.sh` ran on the server at 16:05 CET (backup `games.nostalgiarealm.com.bak-2026-12-21-160529-autobahnraser3-redirect`, `nginx -t` passed). Its own check asked right after the reload, still met an old worker and reported `301` to `/autobahnraser3/`; the check now asks again for up to 20 s. Read afterwards with curl: `/autobahnraser3`, `/autobahnraser3/`, `/autobahnraser3/index.html` and `/autobahnraser3/?x=1` answer `301` to `https://games.nostalgiarealm.com/a2racer4/?edition=de`; `/autobahnraser3/src/main.js` still `200` for open tabs; following the redirect ends on `/a2racer4/?edition=de` with `200`.

German saves across it, on staging (the live `/autobahnraser3/` folder, `main.js` `7511c4f3…` equal to live, and the 1.3.0 folder side by side at the real address through a host mapping, `evidence/upgrade/staging-ar3-redirect/`, scripts beside the evidence): a fresh profile played the separate port at `/autobahnraser3/`, made player "Altspieler", set the FPS counter and raced Amsterdam to its results; then the redirect was switched on. The same profile at `/autobahnraser3/` landed on `/a2racer4/?edition=de` in German without the chooser, and the main screen had "Altspieler" with the same money and the FPS counter on. 0 page errors. Not tested live: a real player's save.

Later that day the old folder's files were removed: `/autobahnraser3/src/main.js` and `/autobahnraser3/assets/game/rcs.img` answer 404, the three redirects still 301 to `/a2racer4/?edition=de`, and `/a2racer4/` and `/a2racer4/editions/de/assets.json` 200.

### Request limits, 1.3.0

`node tools/check-rate-limit.mjs` on the release bundle, Amsterdam, car 0, a local server that answers 429 past 60 requests in 10 s (`evidence/rate-limit/1.3.0-*.json`):

| Edition | Without a limit | 60 per 10 s |
|---|---|---|
| Dutch | 135 requests by the race's 15th second, as in 1.2.4 | starts after 33.0 s, 33 of 157 refused; archive parts equal to the file, 0 synchronous reads, 0 errors |
| German | 209 requests: its archive is read from the Dutch `rcs.img` and its own `rcs.img.own` | starts after 48.3 s, 59 of 247 refused; 47 parts equal to the German archive, 0 synchronous reads, 0 errors |

The check compared German reads with the Dutch `rcs.img` until this release and reported 45 wrong parts; it now compares them with the German archive that `npm ci` restores into `editions/de/prepared/game/`.

### Release 1.3.1, 2026-12-22

The chooser on every visit, in the game's art and the Hammer Fat font of `menu.exe`. Under a load average of 12 to 34 from other jobs, local server on port 4377, both editions unless noted.

| Check | Result |
|---|---|
| `npm run test:headless` | Ran, 300 ticks each |
| `tools/check-race-ui.mjs` | 78 of 78 in each edition |
| `tools/check-new-player-close.mjs`, `check-touch-labels.mjs`, `check-phone-flow.mjs` | 2 of 2; ran; 7 of 7 |
| `tools/check-edition-chooser.mjs`, new | 10 of 10 (`evidence/edition-chooser/`); the look in Chromium at five sizes, Firefox and WebKit by screenshot (`evidence/edition-chooser/look/`) |
| `tools/check-representative.mjs` | 9 of 9 in each edition. First runs: the Dutch one ended on a refused screenshot of the chooser (now tried again; the chooser's backdrop no longer runs a live blur), and the held "lose" race qualified (Dutch third in 775.7 s, German third too) because the bot's throttle stayed down and a busy machine played too few ticks in 8 real seconds; the hold now counts 16 seconds' worth of ticks with every key let go |
| `tools/check-engines.mjs`, new, Firefox and WebKit | 8 of 8: each chooser card to the intro, Amsterdam driving at 18 to 22 m/s with sound running, 0 errors (`evidence/engines/`) |
| `tools/check-android.mjs`, emulator, Android 16, Chrome 158 | 9 of 9 (`evidence/android/1.3.1/`). Chrome's data on the emulator had been reset and showed its first-run sign-in screen; the `--disable-fre` flag file was put back (`/data/local/tmp/chrome-command-line`), nothing signed in or accepted |

Not run, at the owner's request: the other etappes, the packages started, the website update rehearsal and the live switch check, the request limit, the speed check.

Deployed 2026-12-22 with `tools/deploy-website.sh`: the dry run listed only the font, the menu indexes, the edition map, `src/main.js` and `src/style.css`; the script's own check found `index.html`, `src/main.js` and both `spel.wasm` live and matching. `assets/menu/hammerfat.ttf` is served `200`, `font/ttf`, 38,784 bytes; `/autobahnraser3/` still answers `301` to `/a2racer4/?edition=de`. No game was played on the live site for this release.

Published 2026-12-22 with `A2R4_SKIP_MAC=1 tools/publish-release.sh 1.3.1` (the owner chose not to wait for the macOS runner): 9 files on GitHub and GitLab, each downloaded without signing in and matching `SHA256SUMS.txt`; tag `v1.3.1` at `cb7ec1ebb1b6` on both hosts. The macOS workflow (run 50930415912) was still queued then; it adds the `.dmg` files to the GitHub release when it runs. They are not in `SHA256SUMS.txt`. The Intel job had been cancelled after GitHub found no macOS runner ("not acquired ... after multiple attempts"); rerun, it passed. Both `.dmg` files and their integrity reports went to GitLab too, with `SHA256SUMS-macos.txt` on both hosts: 14 files on each, the five new ones downloaded without signing in and matching. All four packages report the same game tree hash, `8dfddd84…`.

### Release 1.3.2, 2026-12-22

The setting Ongebruikte radioberichten (above, Unused radio lines). Local server on port 4377, both editions unless noted, load average 3 to 28 from other jobs.

| Check | Result |
|---|---|
| `npm run test:headless`, `tools/check-race-ui.mjs`, `tools/check-edition-chooser.mjs`, `tools/check-radio-lines.mjs` | 300 ticks each; 78 of 78 in each edition; 10 of 10; all passed in each edition (`evidence/radio-lines/`) |
| Node, every etappe with the setting on, the bot, 120 s each, etappe 9 with car 7 | 20 of 20 without an error; lines sent on 15 of them (leads on most, answers to Harry on etappe 4, damage on German etappe 5) |
| Node, the same bench race (etappe 7, car 0, `fixedDate`) with the setting off and on, 150 s | Every car's state the same at each second; two lines sent with it on. The idle remarks, the only draw of random numbers in the message system, need messages of priority 100 or more (`0x0048ae80` files them, `0x0048a010` draws); neither `communi.ini` has one |
| `tools/check-representative.mjs` | German 9 of 9. Dutch first 7 of 9: the car held on the grid for 16 s' worth of ticks (128 game seconds at 8×) still finished third, in 748.8 s, and qualified; with 32 s it finished fourth in 991.7 s: 9 of 9 |
| Smoke of all etappes, headless Chromium (`smoke-etappes.mjs`, as in 1.3.0) | 20 of 20: each loaded in 0.9 to 1.5 s, the bot at 10 to 19 m/s, the clock running, sound `running`, 0 errors |
| `tools/check-engines.mjs`, Firefox and WebKit | 8 of 8 |
| `tools/check-android.mjs`, emulator, Android 16, Chrome 158 | 9 of 9 (`evidence/android/1.3.2/`). The emulator had booted without its saved state: the `--disable-fre` flag file was put back, and the first tap after Chrome started never reached the page, so the check's calibration now taps up to three times |
| `tools/check-desktop.mjs`, the Linux package (`release/linux-unpacked`, Electron 44.9.2) under a private Xvfb, temporary profile | Each edition: the chooser, `TfrmIntro`, a race on Amsterdam by the bot through the app's protocol, 0 errors (`evidence/release-1.3.2/desktop-linux-*/`) |
| The Windows package (`release/win-unpacked`) under Wine 11.23 Staging, a fresh prefix (removed afterwards), private Xvfb, read through the debugging port | 5 of 5, 0 console errors: the chooser, the Dutch and German menus, a German race on Amsterdam, bot at 25 m/s, sound `running`, ANGLE on Direct3D 11. Not Windows (`evidence/release-1.3.2/desktop-wine/`) |
| `tools/check-rate-limit.mjs`, 60 requests per 10 s | Dutch: 36 of 160 requests refused, the race started after 32.9 s and ran on, 37 archive parts right. German: 58 of 246 refused, started after 47.0 s, 47 parts right. No synchronous reads, no page errors |
| `tools/benchmark.mjs`, slow-phone profile (800x360 CSS, DPR 2, 8× CPU throttle, GPU), Amsterdam by the bot, 60 s | Dutch 60.0 FPS mean, worst second 60, frame max 16.8 ms, tick mean 8.19 ms (p99 13.1). German 59.8, worst second 54, frame max 33.4 ms, tick mean 8.42 ms (p99 14.5). JS heap 7.5 and 7.7 MB used, Wasm 256 MB, not grown. Load average 3 (`evidence/performance/1.3.2-slowphone-*.json`) |

Packages: Linux and Windows built here from the release commit, macOS by GitHub's runners from tag `v1.3.2` (run 50949188718, both jobs passed first time); all four report the same game tree hash. Published 2026-12-22 with `tools/publish-release.sh 1.3.2`: 13 files on GitHub and GitLab, tag `v1.3.2` at `43ef98ca2e6a` on both hosts. The script checks GitLab's downloads itself (13 of 13 matching); GitHub's were downloaded without signing in and all matched `SHA256SUMS.txt`. Its first run stopped before uploading anything: its link rewriter left `../validation.md#…` links with an anchor alone and its own check refused them. Fixed, rerun.

### Website update 1.3.1 → 1.3.2 (staging), 2026-12-22

The live 1.3.1 folder copied with its file times (`rsync -a`: 1,213 files, `main.js` `4439dbb2…` as live) and served by the stand-in for the live Nginx described under 1.3.0, at the real address through a browser-only host mapping. `node tools/check-upgrade.mjs`, `--old-main 4439dbb2ba2cb6ff --new-main 281b73b5bb8c0e13`, evidence and the server log in `evidence/upgrade/staging-1.3.2/`. The switch with the deploy's rsync options: a dry run listed `src/main.js` only, and afterwards no other file had a new time or size.

| Path | Result |
|---|---|
| Returning player | On 1.3.1: a new player, Renderschaal and the FPS counter set in the race's panel, Amsterdam to its results (37 ranges, all `206`), browser closed: 4 of 4. After the switch: 1.3.2 at the same address, the chooser, the player and settings kept, the Tour's first etappe (unvisited) to its results with sound, every range an exact `206`; closed and opened, the Tour to the Garage: 9 of 9 |
| Open tab | On 1.3.1: player "Tab", Amsterdam, back at the Dutch main screen, left open through the switch. Without a reload: the Tour's first etappe to its results with sound, 68 requests, none for `main.js`, 7 ranges all `206`, no `404`; closed and opened: 1.3.2, the player kept, the Tour to the Garage: 7 of 7. The first run gave 6 of 7: the check took `window.__at` as the sign of a new build, and 1.3.1 has it too. It now uses the `main.js` the page received and a mark on the document set before the switch; the path was run again from 1.3.1 |
| Clean control | 1.3.2 in a new profile: Dutch and German Quick Races on Amsterdam to their results with sound: 5 of 5 |
| Same bytes, new validators | `rcs.img` touched (SHA-256 unchanged, new `ETag`); the clean profile on Amsterdam again: 35 ranges, all exact `206`, none with `If-Range`: 2 of 2 |

Server log over the rehearsal: 2,939 requests; 359 with `Range`, 354 answered with an exact `206` and 5 revalidated with `304`; no `200` to a range, no `If-Range` sent, no `404`.

### Website update 1.3.1 → 1.3.2, live switch, 2026-12-22

The same steps on <https://games.nostalgiarealm.com/a2racer4/>, without a host mapping, persistent disposable profiles (`evidence/upgrade/live-1.3.2/`). Before the deploy, on live 1.3.1 (`main.js` `4439dbb2…`): the returning profile made player "Upgrade", set Renderschaal and the FPS counter in the race's panel and raced Amsterdam to its results (37 ranges, all `206`), then closed: 4 of 4; the open-tab profile made player "Tab", raced Amsterdam and stayed open at the Dutch main screen. `tools/deploy-website.sh --dry-run` listed `src/main.js` only. The deploy (03:05 CET) uploaded that one file, and the script found `index.html`, `src/main.js`, both `spel.wasm` and `editions/de/assets.json` live and matching; the live `main.js` is `281b73b5…`, the staging build's.

- **Open tab:** still 1.3.1 without a reload; the Tour's first etappe to its results with sound, 68 requests, 7 ranges all `206`, none to `main.js`, no `404`. Closed and opened: 1.3.2, the chooser, player "Tab" with its 600 euro and Tour place, the Tour to the Garage. 7 of 7, 0 page errors.
- **Returning player:** 1.3.2 at the same address, the chooser, player "Upgrade" without a new-player form, render scale 1.5×, MSAA 4× and the FPS counter kept; the Tour's first etappe to its results and the lose screen with sound, 39 ranges all `206`; closed and opened: the player with its 700 euro and Tour place, the Tour to the Garage. 9 of 9, 0 page errors.
- **Clean control:** 1.3.2 in a new profile, Dutch and German Quick Races on Amsterdam to their results, sound running, the German one with 124 requests to its own files and 111 ranges all `206`. 5 of 5, 0 page errors.

The live server's log was not read; the validator change on the same bytes was tested on staging only. Afterwards `/autobahnraser3/` still answered `301` to `/a2racer4/?edition=de`, and `/kao/` and `/redcatsuperkarts/` `200`.

### Help button, 2026-12-24

Reported by the owner: the help agent no longer worked in the browser version. On live 1.3.2, in both editions, the Help button showed the balloon without Hunny, and a balloon link ended in the error dialog. Two regressions: the links since 1.3.0 (`menu/menu-help.json` asked for without `assets/`, `404`; the error dialog's icon too), Hunny since 1.3.1 (`hunny_agent.png` gone from both menu indexes). Found by comparing the tags' source and index files; 1.3.0 and 1.3.1 were not run. `tools/check-help.mjs`, new: 12 of 12 on the fixed build, 0 of 8 on live 1.3.2 (`evidence/help/`). `tools/check-edition-chooser.mjs` 10 of 10. `prepare-assets.py --only menu`, run for both editions, now changes nothing but Hunny's entry.

### Release 1.3.3, 2026-12-24

The help agent (above, Help button). Local server on port 4377, both editions unless noted, several checks at once, load average up to 31.

| Check | Result |
|---|---|
| `tools/check-help.mjs`, `npm run test:headless`, `tools/check-race-ui.mjs`, `tools/check-edition-chooser.mjs` | 12 of 12; 300 ticks each; 78 of 78 in each edition; 10 of 10 |
| `tools/check-representative.mjs` | 9 of 9 in each edition |
| Smoke of all etappes, headless Chromium | 20 of 20 |
| `tools/check-engines.mjs` | 6 of 8 and 7 of 8 beside other checks, 8 of 8 alone. Each failure was WebKit only, with the car driving and sound running: an error for `menumsc.wav` (once also a menu image) "due to access control checks". The check leaves the menu for the race while those load, so this is taken to be the cancelled request (inferred). No loading code changed since 1.3.2 |
| `tools/check-android.mjs`, emulator, Android 16, Chrome 158 | 9 of 9 (`evidence/android/1.3.3/`), on the third run: Chrome's own notifications prompt covered the page in the first two. The check now taps No thanks |
| `tools/check-rate-limit.mjs`, 60 requests per 10 s | Dutch 35 refused, German 60 refused; the race started and ran on in each, no page errors |
| `tools/benchmark.mjs`, slow-phone profile, Amsterdam by the bot, 60 s | 60 FPS mean, worst second 60, frame max 16.8 ms in each; tick mean 7.65 and 7.74 ms; JS heap 7.5 and 7.7 MB (`evidence/performance/1.3.3-slowphone-*.json`) |

Packages: Linux and Windows built here from the release commit. `tools/check-desktop.mjs` on the Linux package under a private Xvfb: each edition's chooser, menu and a race on Amsterdam, 0 errors. The Windows package under Wine, a fresh prefix (removed afterwards): 5 of 5, 0 errors (`evidence/release-1.3.3/`). Published 2026-12-24 with `tools/publish-release.sh 1.3.3`, without the macOS packages: 9 files on GitHub and GitLab, each downloaded without signing in and matching, tag `v1.3.3` at `c9eec025a5d5` on both hosts. The macOS workflow (run 51548485335) was cancelled because GitHub had no macOS runner ("not acquired by Runner of type hosted even after multiple attempts") and was restarted; the second restart passed. Both `.dmg` files and their integrity reports were then added to both hosts with `SHA256SUMS-macos.txt`: 14 files on each, the five new ones downloaded without signing in and matching. All four packages report the same game tree hash, `0641ec04…`. The macOS packages were not started.

A fresh clone of tag `v1.3.3` from GitHub (`--depth 1`), `npm ci`, `npm run build`: 1,213 files, every one with the hash of the deployed `dist/`. No desktop package was built from the clone.

### Website update 1.3.2 → 1.3.3 (staging), 2026-12-24

The live 1.3.2 folder with its file times, served by the stand-in for the live Nginx at the real address through a browser-only host mapping (`evidence/upgrade/staging-1.3.3/`). The switch with the deploy's rsync options changed `src/main.js`, both `menu/index.json` files and `editions/de/sharing.json`. Returning player 4 of 4 before and 9 of 9 after; open tab 7 of 7 without a reload; clean profile 5 of 5; new validators on the same bytes 2 of 2. Then Help in the returning profile, which had the old menu index cached: Hunny there, her first link opened its text, no `404`. A tab left open keeps the 1.3.2 faults until it is reloaded. Server log: 2,508 requests, every range an exact `206` (310) or a `304` (5), no `If-Range`, no `404`.

### Website update 1.3.2 → 1.3.3, live switch, 2026-12-24

The same steps on <https://games.nostalgiarealm.com/a2racer4/> (`evidence/upgrade/live-1.3.3/`). The profiles were made on live 1.3.2 (`main.js` `281b73b5…`); the deploy (09:50 CET) uploaded the four files the staging switch had listed; the live `main.js` is `6f359c2e…`, the staging build's. Open tab 7 of 7, returning player 9 of 9, clean profile 5 of 5. Then Help in the returning profile: Hunny and her text, no `404`. `tools/check-help.mjs` on the live site: 12 of 12. Afterwards `/autobahnraser3/` still answered `301`, `/kao/` and `/redcatsuperkarts/` `200`. The live server's log was not read.

### The truck's crash, 2026-12-25

Reported by a player: a Quick race with De Schaduw's truck (car 7) on the Country etappe (9) stopped "out of the blue". The owner remembers the same on Windows 10 with the original, same car and track. The text of the error is not known.

**Confirmed.** `FUN_004128a0` writes the player's position and damage per twentieth of the race into `0x005d2cb0` and `0x005d2ee0`, 7 rows of 20, with the car number as the row and no bound (`0x00412bf0`). Row 7 of the second table is `0x005d3110` to `0x005d315f`: the flag that pauses the opponents' thinking and lists 0 to 4 of the cop radio at `0x005d3118`. The write happens when the truck reaches a section before racer 0. In 44 bot races with the truck the radio's memory was overwritten 61 times. A chase of the player (`0x0040d6f0`) then sends radio event 1, which picks from those lists.

| Check | Before the fix | After |
|---|---|---|
| `tools/check-truck-log.mjs`, each edition: nine sections logged with damage 60, 73, 86..., then a chase | `Value out of range`, `csslist.cpp` line 147, the race ends (`evidence/truck-log/` holds the runs after the fix) | The memory behind the log unchanged, 720 ticks on after four police calls. Cars 0, 4 and 6 as before |
| Sweep: 5 stages of the log, 3 start damages, 5 rises, chase or roadblock | 12 of 150 end the race | 0 of 150 |
| `tools/check-representative.mjs --truck`, each edition, headless Chromium | not run | 4 of 4: the chase, the race on to its end (the bot ran out of time and wrecked the truck), relaunch with the player kept |
| Four whole bot races with the truck to the finish, invulnerable, no countdown, Node | finished | finished, the same times |

**Inferred.** That the report is this crash: same car, same symptom, and it explains the etappe, whose three police cars start a chase at any speed. On Windows a damage value used as a pointer is an access violation; the port's memory can be read there, so the port stops less often than the original would.

**Not reached.** The crash in a whole race driven by the bot, about 110 with real damage: it seldom keeps the truck in front.

### Release 1.4.0, 2026-12-25

The setting Arrestaties ([above](#arrestaties)), off in all of these checks but its own. Local server on port 4377, both editions unless noted, several checks at once, sound on a private audio server without speakers.

| Check | Result |
|---|---|
| `tools/check-arrests.mjs`, `tools/check-arrests-ui.mjs`, `tools/check-arrests-tour.mjs` | All passed; 11 of 11; 5 of 5, in each edition |
| `npm run test:headless`, `tools/check-race-ui.mjs`, `tools/check-edition-chooser.mjs`, `tools/check-help.mjs`, `tools/check-radio-lines.mjs`, `tools/check-truck-log.mjs` | 300 ticks each; 78 of 78 in each edition; 10 of 10; 12 of 12; all passed; all passed |
| `tools/check-representative.mjs` | 9 of 9 in each edition |
| Smoke of all etappes, headless Chromium | 20 of 20 |
| `tools/check-engines.mjs` | 8 of 8 |
| `tools/check-android.mjs`, emulator, Android 16 | 9 of 9 (`evidence/android/1.4.0/`) |
| `tools/check-rate-limit.mjs`, 60 requests per 10 s | Dutch 37 refused, German 62 refused; the race starts in each |
| `tools/benchmark.mjs --gpu`, slow-phone profile, Amsterdam by the bot, 40 s | 60 and 60 FPS mean, worst second 60 and 60, frame max 16.8 and 16.8 ms; tick mean 9.69 and 9.55 ms; JS heap 7.5 and 7.7 MB (`evidence/performance/1.4.0-slowphone-*.json`) |

Packages: Linux and Windows built here from the release commit. `tools/check-desktop.mjs` on the Linux package under a private Xvfb: each edition's chooser, menu and a race on Amsterdam, 0 errors. The Windows package under Wine, a fresh prefix: 5 of 5, 0 errors (`evidence/release-1.4.0/`). Published 2026-12-25 with `tools/publish-release.sh 1.4.0`, tag `v1.4.0` at `80f439c4ce27` on both hosts. The macOS packages come from workflow run 51851485874 and were added with `SHA256SUMS-macos.txt`; they were not started on a Mac. All 14 files on GitHub and GitLab were downloaded without signing in and match. The Linux, Windows and macOS packages hold the same game files (one tree hash).

A fresh clone of tag `v1.4.0` from GitHub (`--depth 1`), `npm ci`, `npm run build`: 1,213 files, every one with the bytes of the deployed `dist/`. No desktop package was built from the clone.

### Website update 1.3.4 → 1.4.0 (staging), 2026-12-25

The live 1.3.4 folder, copied with its file times, served by the stand-in for the live Nginx at the real address through a browser-only host mapping (`evidence/upgrade/staging-1.4.0/`). The switch with the deploy's rsync options changed `src/main.js` only. Returning player 4 of 4 before and 9 of 9 after; open tab 7 of 7 without a reload; clean profile 5 of 5; new validators on the same bytes 2 of 2. Server log: 2,382 requests, 312 exact `206`, no `If-Range`, no `404`.

### Website update 1.3.4 → 1.4.0, live switch, 2026-12-25

The same steps on <https://games.nostalgiarealm.com/a2racer4/> (`evidence/upgrade/live-1.4.0/`). The profiles were made on live 1.3.4 (`main.js` `7de9c606…`); the deploy (22:39 CET) replaced `src/main.js`, now `56645844…`, the staging build's. Open tab 7 of 7, returning player 9 of 9, clean profile 5 of 5. Whole files, exact ranges, and `404` and `416` with `no-store` pass on `rc.img` and `main.js` (`evidence/release-1.4.0/nginx-*.json`). Afterwards `/autobahnraser3/` answered `301`, `/kao/`, `/redcatsuperkarts/` and `/a2racer3/` `200`. The live server's log was not read.

### Release 1.3.4, 2026-12-25

The truck's crash (above). Local server on port 4377, both editions unless noted, several checks at once.

| Check | Result |
|---|---|
| `npm run test:headless`, `tools/check-race-ui.mjs`, `tools/check-edition-chooser.mjs`, `tools/check-help.mjs`, `tools/check-radio-lines.mjs`, `tools/check-voices.mjs --car 7 --etappe 9` | 300 ticks each; 78 of 78 in each edition; 10 of 10; 12 of 12; all passed; lists 5, 4, 4, 6, 3 |
| `tools/check-representative.mjs` | 9 of 9 in each edition |
| Smoke of all etappes, headless Chromium | 20 of 20 |
| `tools/check-engines.mjs` | 8 of 8 |
| `tools/check-android.mjs`, emulator, Android 16 | 9 of 9 (`evidence/android/1.3.4/`) |
| `tools/check-rate-limit.mjs`, 60 requests per 10 s | Dutch 31 refused, German 58 refused; no page errors. The first Dutch run failed on its own port, taken by the German one beside it |
| `tools/benchmark.mjs --gpu`, slow-phone profile, Amsterdam by the bot, 40 s | 60 FPS mean, worst second 60, frame max 16.8 ms in each; tick mean 9.48 and 9.40 ms; JS heap 7.5 and 7.7 MB (`evidence/performance/1.3.4-slowphone-*.json`) |

Packages: Linux and Windows built here from the release commit. `tools/check-desktop.mjs` on the Linux package under a private Xvfb: each edition's chooser, menu and a race on Amsterdam, 0 errors. The Windows package under Wine, a fresh prefix: 5 of 5, 0 errors (`evidence/release-1.3.4/`). Published 2026-12-25 with `tools/publish-release.sh 1.3.4`, without waiting for the macOS packages: 9 files on GitHub and GitLab, downloaded without signing in and matching, tag `v1.3.4` at `84939fd881f3` on both hosts. The macOS packages come from workflow run 51796705431. GitHub had no free Intel runner for the first five attempts; the sixth succeeded. Both `.dmg` files, their integrity files and `SHA256SUMS-macos.txt` were then added to both hosts and matched when downloaded. Their game files have the same tree hash as the Linux and Windows packages. They were not started on a Mac.

A fresh clone of tag `v1.3.4` from GitHub (`--depth 1`), `npm ci`, `npm run build`: 1,213 files, every one with the hash of the deployed `dist/`. No desktop package was built from the clone.

### Website update 1.3.3 → 1.3.4 (staging), 2026-12-25

The 1.3.3 build, whose `main.js` is the live one, served by the stand-in for the live Nginx at the real address through a browser-only host mapping (`evidence/upgrade/staging-1.3.4/`). The switch with the deploy's rsync options changed `src/main.js`, both `spel.wasm` files and `editions/de/game/spel.meta.json`. Returning player 4 of 4 before and 9 of 9 after; open tab 7 of 7 without a reload; clean profile 5 of 5; new validators on the same bytes 2 of 2. Server log: 2,379 requests, 309 exact `206`, no `If-Range`, no `404`.

### Website update 1.3.3 → 1.3.4, live switch, 2026-12-25

The same steps on <https://games.nostalgiarealm.com/a2racer4/> (`evidence/upgrade/live-1.3.4/`). The profiles were made on live 1.3.3 (`main.js` `6f359c2e…`); the deploy (15:04 CET) uploaded the four files the staging switch had listed; the live `main.js` is `7de9c606…`, the staging build's. Open tab 7 of 7, returning player 9 of 9, clean profile 5 of 5. Afterwards `/autobahnraser3/` still answered `301`, `/kao/` and `/redcatsuperkarts/` `200`. The live server's log was not read.

### Live site

Run on 2026-11-01 from this machine against <https://games.nostalgiarealm.com/a2racer4/>, on the build of tag `v1.0.0`. The server's files have the same tree hash as `dist/`. This covers the server and the build, from a desktop browser on the server's own network. It does not say how fast the game loads for a player elsewhere.

| Check | Result |
|---|---|
| `tools/check-flow.mjs --url`, real clicks: intro, new player, Quick Race on Amsterdam, a whole race by the bot, results, back to the menu | Pass, 0 console errors or warnings. `TRACKTIME` 593233, laps 289450 and 303783, the same as locally. `evidence/live-flow/` |
| A race opened directly, watched for 20 s | 317 responses, 142 by byte range, none outside the folder, no errors |
| By `curl` | `/a2racer4` 301 to `/a2racer4/`. `rcs.img` answers ranges with 206. `spel.wasm` has `application/wasm`, gzip. A dotfile path gives 404 |
| `tools/check-flow.mjs --url` again on 2026-11-03, on 1.1.0, after `tools/deploy-website.sh` | Pass, 0 console errors or warnings. `TRACKTIME` 603433, laps 307617 and 295816, the same as locally. 1.1.1 only adds `favicon.ico` and its link, and was deployed without a check, at the owner's request: the deploy script compared the live `index.html`, `src/main.js` and `spel.wasm` with the build |
| Other games on the host after the change | `redcatsuperkarts`, `kao`, `bookwormdutch`, `redcatspookkasteel` answer 200. Not played |

### Cars on a fixed path

Hook `pathGuide`, 2027-01-01, released in 1.4.2. Node, no renderer, the port's 60 ticks per second unless noted. Measured with hook `cornerOnEdge` in, except the column "First rule": the nose push of the owner's 1.5.10, measured on 2026-12-31 before that hook. The port has the rule of 1.5.11, which pushes only at a speed of 10 or more with the gas under 50.

| Check | Without the hook | First rule | The port |
|---|---|---|---|
| `tools/check-path-cars.mjs`, etappe 8, the two ramp cars, 5 start moments each: over the top on their wheels. Both editions | 2 of 10 | 10 of 10 | 10 of 10, also at 20, 25 and 30 ticks |
| The same, etappe 1, paths 0 and 2, 3 trigger sections, at full gas: on their wheels | 6 of 6 | 0 of 6, measured with `cornerOnEdge` in | 6 of 6 in both editions, also at 20, 25 and 30 ticks |
| Path 5 of etappe 8, level ground: distance from the last point at the end | 25 to 32 units, before `cornerOnEdge` | 1 to 7 units | 4 to 6 units |
| Sweep, all paths of etappes 0 to 4, 8 and 9 set off together, 10 start moments, 650 cars: never at the end of their path | 65 | 23 | 16 |
| The same: tipped over on the path, tipped over after it | 51, 35 | 31, 68 | 21, 46 |
| Sweep of etappe 1, 20 other start moments, tipped or never at the end: paths 0, 2, 6, 15 | 3, 0, 0, 4 | 14, 20, 20, 8 | 2, 1, 8, 2 |
| The same, etappe 8 paths 6 and 7, tipping after the landing included | 20, 13 | 4, 11 | 3, 16 |
| Etappe 2 path 2, of 10: it hits something 25 units past its last point | 0 | 7 | 4 |

With the first rule, only the line push got 6 of 10 ramp cars over (path 6 fails 4 of 5) and only the nose push 7 of 10 (path 7 fails 3 of 5). The sweeps start the cars by hand, in the Dutch edition, not by driving into their section, so their rates are not those of a race.

### Traffic on road seams

Hook `cornerOnEdge`, 2027-01-01, released in 1.4.2. `tools/check-road-seams.mjs`: the player stands still at twelve start sections, traffic drives by itself. A jolt is an upright car, no other within 100 units, that loses 3.5 or more of its speed in 0.1 s. Car-seconds count cars that drive.

| Etappe, ticks, seconds per start | Jolts without the hook, per 1000 car-seconds | With it | Cars that fell over, without and with |
|---|---|---|---|
| 7, Bodensee, 60, 120 s, the same in both editions | 29, 6.3 | 14, 2.8 | 6 of 290, 2 of 297 |
| 7, Bodensee, 30, 120 s, the same in both editions | 58, 12.1 | 16, 3.1 | 4 of 293, 1 of 302 |
| The other nine, 60, 60 s, Dutch | 102 | 46 | 46 of 1455, 25 of 1466 |

The owner measured 7.5 and 2.7 on Bodensee under Wine at 240 FPS. Per stage the jolts went down or stayed equal; falls went up by one on etappes 5 and 9, which is within chance at these numbers. Most of what was left on Bodensee in a shorter run was at sections 65, 324 and 325, real faults in the level by the owner's notes. Processor time per tick on Bodensee with the autopilot: 0.93 and 0.97 ms with the hook, 0.99 and 1.25 without, so no measurable cost.

Also run with both hooks: `npm run test:headless`, `check-truck-log`, `check-arrests` and `check-radio-lines` in both editions, `check-voices`, `check-owner-fixes`, `check-driving` and `check-traffic` for the Dutch one, and the autopilot for up to 240 s on all ten etappes in both editions: pass. `check-race-ui` in both editions, every section but `failure`: 77 of 77. `failure` times out, on the build before these hooks as well. Not run: other browsers, Android, the desktop packages, a race driven by hand.

### The communicator's photo and late messages

Hooks `communicatorPhoto` and `communicatorNext`, 2027-01-01, released in 1.4.3. `tools/check-communicator.mjs` writes a message into the game's queue on Amsterdam, presses 5 twice while it shows, and sends a second one a second after the panel starts to leave. Without the hooks (`--original`) the photo stays away and the second message never comes on screen with its photo; with them all 8 steps pass. The same in both editions.

In Chromium, both editions: the photo is there, gone with the dashboard, and back (`evidence/communicator/dashboard-key.png`, Dutch above, German below). Also run in both editions: `run-headless`, `check-radio-lines`, `check-arrests`, `check-truck-log`, and `check-race-ui` sections touch, keyboard, results, gameover and gamepad, 73 of 73; `check-voices` for the Dutch one. Not run: other browsers, Android, the desktop packages, listening to the speech, a race driven by hand. Whether the first fault is the one in the report's screenshot is not known: the reporter said no key was pressed.

### Website update 1.4.1 → 1.4.2 (staging), 2027-01-01

The live 1.4.1 folder, copied with its file times, served by the stand-in for the live Nginx at the real address through a browser-only host mapping (`evidence/upgrade/staging-1.4.2/`), Chromium. The switch with the deploy's rsync options changed `src/main.js` and added the four `spel-2c968d159d.*` files; the old `spel.wasm` and `spel.meta.json` stayed. Returning player 4 of 4 before and 9 of 9 after; open tab 7 of 7 without a reload; open tab that had not raced yet (`--unraced`) 6 of 6, on the old race program; clean profile 5 of 5. Server log: 2,651 requests, 316 exact `206`, no `If-Range`, no `404`.

Why the name changed: 1.4.1's code with the new `spel.wasm` stops with an error at the first race (Node), because the new program calls two hooks the old code does not have. A tab reads the program at its first race, so one opened before the update would have hit it. New validators on the same bytes were not tried again.

Live switch, 2027-01-01, `tools/deploy-website.sh`, same five files (`evidence/upgrade/live-1.4.2/`), Chromium: a tab opened on 1.4.1 that had not raced stayed open through the switch, then raced an unvisited etappe to its results on the old program and kept its player after relaunch on 1.4.2, 6 of 6. Clean profile, both editions: 5 of 5. The returning player was not repeated live.

### Website update 1.4.2 → 1.4.3 (live), 2027-01-01

Live switch with `tools/deploy-website.sh`, Chromium (`evidence/upgrade/live-1.4.3/`): `src/main.js` changed and four `spel-7fe0a1b66d.*` files were added; the files of 1.4.2 and 1.4.1 stayed. A tab opened on 1.4.2 that had not raced stayed open through the switch, raced an unvisited etappe to its results on the old program and kept its player after relaunch on 1.4.3, 6 of 6. Clean profile, both editions: 5 of 5. Not run: a rehearsal on a local copy, a returning player with a partly filled cache, new validators on the same bytes. No media file changed.

## Known discrepancies

| Item | Against | Size | Status |
|---|---|---|---|
| Speed at 1 s, by state | Original under Wine | Up to +2.05% in mean; the two states with one or few launches are the largest. Under 0.5% at 4 s and after | Within the criterion. Causes not separated: when in the first 0.17 s the states flip, a tick of uncertainty in time 0 |
| Share of each launch regime | Original under Wine | The samples are too small to say | Not established |
| GO one to three ticks later | Original | 283 against 280 to 282 | Follows from `dt` without noise |
| Traffic nose rise at 60 ticks | Unpatched original at 60 FPS | 0.208 against 0.74, on purpose | Follows the owner's patched behaviour: [intentional-differences.md](intentional-differences.md) |
| Rate-dependent cosmetics | A period machine at 25 to 30 FPS | Chase camera, skid marks, smoke, flash and the rest of the owner's part 13 run as at 25 FPS. Copalert decay is still half | On purpose: [intentional-differences.md](intentional-differences.md) |
| Numerics | A native run | f64 instead of the x87 stack, last bits only; not bit-equal | [recompiler.md](recompiler.md) |
| 8-bit path, polygon edges, far texels, HUD glyph rows | Original on an emulated machine | 7 to 8% of world pixels, 18 to 36% of HUD text pixels, at rest | Two rasterisers. No rule found that closes it |
| 8-bit path, view distance and smoke | The same machine, at the rates it reached | Port: 25 chunks and smoke, since its tick is 60 per second. Guest: fell to 15 chunks and had no smoke at 640x480 | The game's own gates, on a slow machine: [intentional-differences.md](intentional-differences.md) |

Every other partial or missing row is in [feature-parity.md](feature-parity.md), under Known incomplete.

## Not verified

- Every level except Amsterdam beyond the boot check. That includes chase and highway modes, Supercop, checkpoints, path objects, and the Tour played through. The Tour's result screens were only reached with a faked `game.ini`. The Country etappe and the truck have the boot check and one launch.
- The original with the updates. Its reference runs used disc 1.01's data, so track 9 and car 7 have nothing to be set against.
- Sound by ear, on any device.
- Any real phone, tablet, gamepad, joystick or wheel, or safe-area inset. Android Chrome ran on the emulator only; Firefox and WebKit as Playwright builds on Linux (menu and Amsterdam). Safari on a Mac and iOS are not checked.
- Performance on a real mobile GPU.
- Steering, turbo, damage, collisions and the end of a race against the original itself: those ran on the port only.
- Period hardware: the only runs of the original are under Wine with software rendering, and on an emulated Windows 98 machine for the 8-bit path.
- The 8-bit path beyond its frames at rest and one race: other levels boot only, the flash and pause dialog were not compared with the guest, and its sound was not checked apart.

## How to repeat

The dev server must run: `npm start`. All from the project root.

```bash
node tools/check-flow.mjs
```

```bash
node tools/check-phone-flow.mjs
```

```bash
node tools/check-race-ui.mjs
```

```bash
node tools/check-software.mjs
```

```bash
node tools/check-driving.mjs --json evidence/driving/amsterdam-no-opponents.json
```

```bash
node tools/check-traffic.mjs --hz 60
```

```bash
node tools/benchmark.mjs --gpu --throttle 8 --seconds 60 --warm 12 --out evidence/performance/final-8x.json
```

```bash
node tools/benchmark.mjs --gpu --throttle 1 --size 1280x720 --dpr 1 --seconds 60 --warm 12 --out evidence/performance/final-normal.json
```

```bash
node tools/compare-traces.mjs evidence/performance/final-normal.json evidence/performance/final-8x.json
```

The reference runs of the original: [`tools/reference-wine/README.md`](../tools/reference-wine/README.md), and for the 8-bit path [`tools/reference-86box/README.md`](../tools/reference-86box/README.md). They use a private Xvfb and a throwaway copy, and never touch `~/.wine`, the owner's 86Box machine or the original files.
