# Working on Autobahn Raser III

This project ports the German 1.01 edition of *Autobahn Raser III – Die Polizei schlägt zurück!* with its official car and track updates. The build recompiles the German `spel.dat` into WebAssembly. The reconstructed Delphi menu uses the German forms and content. The Dutch A2 Racer 4 project supplied the engineering base. German file identities, native addresses and verification results are maintained here.

## Public source builds and independent hosting

For each release, verify a fresh clone of the public GitHub tag can build a playable browser export and personal Windows, Linux and macOS packages using its documented public inputs. Keep the GitLab mirror equivalent. Include the required runtime assets, dependency locks, packaging configuration and restoration steps. Check large inputs by hash. Document any missing public inputs or unverified platforms. Keep personal packaging independent of maintainer credentials, signing and upload steps.

Document how to serve the complete browser export on a separate website. Record the output directory, base path and required MIME types, HTTPS, ranges, headers and cache settings. Test the export from a separate origin with a clean profile through a real gameplay action with sound and save/reopen where supported. Verify the same files are served without depending on the maintainer’s site or original CD. Link the build commands, hosting steps and evidence from README.md and the release notes. [Shared porting rule](/home/rick/Documents/Work/Ports/preferences/source-builds-and-self-hosting.md)

## Standing rules for port changes

Fix every bug you find in the port, including defects inherited from the original game. Correct behavior takes priority over reproducing a native bug. Cover visual glitches, audio, video and synchronization problems, input, gameplay, saves, crashes, deadlocks and softlocks. Preserve intended mechanics and keep the original files unchanged.

Record every difference you find between the original and the port in the parity report, even outside planned tests. Describe both behaviors, the affected edition and platform, the player impact and the reason if known. Include intentional changes, additions, omissions, fixes to original bugs and unresolved discrepancies. Link existing evidence, flag uncertain comparisons and update the status after fixes and retests. For each bug, include reproduction steps, the intended outcome and the verified fix. Add a regression check and replay the failing path through the next milestone, including save and reload where applicable. Verify that play can continue. Keep unresolved defects open even when the original has the same problem.

### Testing scope

[The shared testing rule](/home/rick/Documents/Work/Ports/preferences/functional-parity.md) (Rick, 2026-12-20) decides how much testing this port needs and overrides older requests for full functional parity. A change or release is done when no known crash, hang, softlock or progression blocker is open and these pass:

- **Shared layers:** `npm run test:headless`, `node tools/check-race-ui.mjs`, `node tools/check-phone-flow.mjs` and the other existing checks for loading, rendering, audio, input, saves and settings.
- **Representative level:** etappe 0 (Amsterdam) from a fresh profile with real inputs, through the German menu. Finish a race, lose one and retry, then check the results, garage and `savegame0.rcr` after exit and relaunch.
- **Smoke test:** `node tools/build-race-lists.mjs` boots all 10 etappes with all 8 cars, including etappe 9 and the truck.
- **Configurations:** Playwright Chromium, Firefox and WebKit; Android Chrome (touch, both orientations, resize during play); each desktop package to its menu, Windows in a fresh Wine prefix; fullscreen and resize; the render settings at representative scale stops and each MSAA level.
- **Website releases:** the upgrade below and `node tools/check-rate-limit.mjs`. **Memory and speed:** heap headroom and `tools/benchmark.mjs` at the slow Android CPU setting on Amsterdam.

Not required: every etappe, chase mode, Supercop or the Tour played through, a case per level, long campaign jobs. Deeper testing only when Rick asks. README and release notes state plainly what was tested; never claim full parity.

### In-game settings for 3D play

- Put all applicable gameplay and graphics settings added by the port in one in-game cogwheel menu. Press **F9** to hide or show the cogwheel once per press. Ignore key repeat and consume the key so gameplay gets no stray action. A hidden cogwheel must stop intercepting input. Let players open settings and restore the cogwheel with touch or a controller without a keyboard.
- Offer Auto/native and preset rendering resolutions, a **0.25× to 5× render-scale slider in 0.25× steps** (20 stops including 0.75×), and independent **MSAA Off, 2×, 4× and 8×**. At the default 1×, use the viewport size times device pixel ratio for Auto, or the selected preset at the current aspect ratio. Scale both internal 3D dimensions. Render above native and downsample to the viewport while keeping the HUD, text and input coordinates aligned.
- Apply and remember choices without losing progress. Show the effective resolution, scale and sample count. Explain unsupported combinations and keep a working configuration if allocation fails. Test every stop, MSAA support, F9 visibility, touch and controller access, live resize, rotation, fullscreen and relaunch.

### Website upgrades for returning players and open tabs

Before publication, rehearse the upgrade from the previous release on the same HTTPS origin and release URLs. Simulate an update locally for a first release. Use separate disposable persistent browser profiles with real HTTP and disk caching. Protect real saves. Test three paths on staging and again across the authorized live switch. Prepare the returning profiles and open tabs before switching. Keep local-only tasks on staging.

1. Launch the new build in a clean profile as a control.
2. Play the old build, create a guest where supported, change settings, earn progress and save. Partially cache media through gameplay. Close the browser before the switch and reopen the same profile and URL afterwards.
3. Repeat the setup in another profile. Leave the old tab and its workers running through the switch. Continue without reloading. Clearing or disabling caches, injecting saves or mocking responses alone cannot prove an upgrade.

Enter previously unvisited content, read new ranges of partially cached archives where applicable, play media, advance, save, exit and restart on the new version. Verify settings and progress. Leave the German menu open, start an unvisited stage and play through results. Include the official update content and check the player’s garage and Tour progress.

In staging, change validators on byte-identical media. Record `Range`, `If-Range`, `ETag`, `Last-Modified`, status, `Content-Range` and actual transferred bytes. Verify exact `206` ranges and lengths on range hosts. Handle legitimate full `200` responses safely without mixing versions. Fail stale or mixed code or media, worker crashes, stalls, lost state and unnecessary full downloads even when play continues.

Use versioned URLs or equivalent and retain assets needed by old tabs. Preserve validators only for verified byte-identical media on independent staging copies when needed. Never reuse validators for changed bytes. Record reproducible per-version evidence, gaps, fixes and retests in `docs/functional-parity.md`. Distinguish staged results from live verification.

## Follow a change through the port

| Area | Files and responsibilities |
|---|---|
| App and race flow | [source/app.js](source/app.js) handles startup and launching. [source/menu/](source/menu/) contains the menu forms and state. [source/race-runner.js](source/race-runner.js) takes the selected race through the host and back to the menu. |
| Race and browser services | [source/host/race.js](source/host/race.js) boots and ticks the translated race. Nearby modules implement Windows, DirectX and file access. [source/render/d3d-renderer.js](source/render/d3d-renderer.js) draws the output. |
| Recompiler and edition matching | [tools/recomp/](tools/recomp/) translates the binary using [the German build configuration](tools/recomp/config/autobahn-1.01-de.json). Consult [the A2 reuse map](docs/reuse-map.md) and [address translator](tools/match/translate.py) when carrying an address, hook or fix across editions. |
| Original data and evidence | [The decompilation guide](original-game-decompiled/LLM_GUIDE.md) locates functions and resources. [Provenance](docs/provenance.md) records the source disc and update deltas. [Content inventory](docs/content-inventory.md) records German characters, cars and etappes. `work/` holds local Wine and trace scratch files. |

Use [the full handoff](docs/LLM_GUIDE.md) for asset regeneration, debug routes and behavior that depends on the selected renderer. Prepared browser assets and Wasm live under `public/`. Edit the source and build tools that produce them. `dist/` is the assembled site and [electron/](electron/) wraps it for desktop.

## Run and verify locally

With Node.js 24, run `npm ci` in the project root and then `npm start`. The install restores the split archive in `large-files/`. Open the local server on port 4180. To start Amsterdam directly, use `/?race=1&etappe=0&car=0`. After changing `source/`, run `npm run bundle` and reload. `npm run build` creates the static distribution. For native-code changes use `npm run recompile` with a Capstone-capable Python selected by `AR3_PYTHON`. The [README](README.md) gives exact commands to prepare German assets and rebuild the file lists.

Use `npm run test:headless` for headless race startup and ticking. For the German menu-to-results path, keep the server running, install Chromium with `npx playwright install chromium` if needed, and run `node tools/check-flow.mjs --speed 8 --timeout 400`. [Validation](docs/validation.md) records which checks reached gameplay on Amsterdam, including the comparison to the German original under Wine. Keep this guide aligned with the actual entry points and build configuration.
