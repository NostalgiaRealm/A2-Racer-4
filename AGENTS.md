# Working on A2 Racer 4

This is the browser and Electron port of *A2 Racer 4 – De politie slaat terug!* and its German edition, *Autobahn Raser III – Die Polizei schlägt zurück!*. A build-time recompiler translates each edition's race program, `spel.dat`, to WebAssembly. Its physics, competitors, police, rules and HUD logic execute in the browser. The browser launcher and menus were reconstructed from the original Delphi forms and handlers. Keep the two paths in mind when tracking a bug from the menu into a race.

## Two editions, one port

The Dutch edition is the base: `public/`, `original-game-decompiled/`, `large-files/`. The German one lives in [editions/de/](editions/de/README.md): its decompile, prepared files, recompiler configuration, history and evidence. The separate Autobahn Raser III port was merged here on 2026-12-20 with its history. The page asks for the edition before play and remembers it; Options, tab Browser, changes it. [source/edition.js](source/edition.js) settles the edition before any game module loads. It maps each native address from the Dutch `spel.dat` to the German one with `at()`, gives each edition its texts, save database and settings key, and resolves asset paths with `assetUrl()`. Write native addresses as the Dutch ones and wrap them in `at()`. A German address missing from its table throws.

The German edition stores only what differs. [tools/share-editions.mjs](tools/share-editions.mjs) runs on `npm ci`. It writes `public/editions/de/assets.json`, which maps each German path to a Dutch file with the same bytes or to its own copy. The German `rcs.img` is read member by member from the Dutch archive and `rcs.img.own`. The tool rebuilds and checks every German file. Its report shows what is shared. Tools take `A2R4_EDITION=de` for the German edition, and `prepare-assets.py` and `recomp/build.py` take `--edition de`. Run the checks for both editions after a change that can touch either.

## Public source builds and independent hosting

For each release, verify a fresh clone of the public GitHub tag can build a playable browser export and personal Windows, Linux and macOS packages using its documented public inputs. Keep the GitLab mirror equivalent. Include the required runtime assets, dependency locks, packaging configuration and restoration steps. Check large inputs by hash. Document any missing public inputs or unverified platforms. Keep personal packaging independent of maintainer credentials, signing and upload steps.

Document how to serve the complete browser export on a separate website. Record the output directory, base path and required MIME types, HTTPS, ranges, headers and cache settings. Test the export from a separate origin with a clean profile through a real gameplay action with sound and save/reopen where supported. Verify the same files are served without depending on the maintainer’s site or original CD. Link the build commands, hosting steps and evidence from README.md and the release notes. [Shared porting rule](/home/rick/Documents/Work/Ports/preferences/source-builds-and-self-hosting.md)

## Standing rules for port changes

Fix every bug you find in the port, including defects inherited from the original game. Correct behavior takes priority over reproducing a native bug. Cover visual glitches, audio, video and synchronization problems, input, gameplay, saves, crashes, deadlocks and softlocks. Preserve intended mechanics and keep the original files unchanged.

Record every difference you find between the original and the port in the parity report, even outside planned tests. Describe both behaviors, the affected edition and platform, the player impact and the reason if known. Include intentional changes, additions, omissions, fixes to original bugs and unresolved discrepancies. Link existing evidence, flag uncertain comparisons and update the status after fixes and retests. For each bug, include reproduction steps, the intended outcome and the verified fix. Add a regression check and replay the failing path through the next milestone, including save and reload where applicable. Verify that play can continue. Keep unresolved defects open even when the original has the same problem.

### Testing scope

[The shared testing rule](/home/rick/Documents/Work/Ports/preferences/functional-parity.md) (Rick, 2026-12-20) decides how much testing this port needs and overrides older requests for full functional parity. A change or release is done when no known crash, hang, softlock or progression blocker is open and these pass:

- **Shared layers:** `npm run test:headless`, `node tools/check-race-ui.mjs` and the other existing checks for loading, rendering, audio, input, saves and settings.
- **Representative level:** etappe 0 (Amsterdam) from a fresh profile with real inputs. Finish a race, lose one and retry, then check the results, garage and saved player after exit and relaunch.
- **Editions:** each from the chooser in a fresh profile, a switch to the other and back in Options, tab Browser, and the German edition's Amsterdam race with its own text and speech.
- **Smoke test:** enter the other etappes briefly, including the Country etappe with the truck: loads, renders, sound, input, no crash.
- **Configurations:** Playwright Chromium, Firefox and WebKit; Android Chrome (touch, both orientations, resize during play); each desktop package to its menu, Windows in a fresh Wine prefix; fullscreen and resize; the cogwheel at representative scale stops and each MSAA level.
- **Website releases:** the upgrade below and `node tools/check-rate-limit.mjs`. **Memory and speed:** heap headroom and the slow Android CPU check on Amsterdam.

Not required: every etappe, mode or the Tour played through, a case per level, long campaign jobs. Deeper testing only when Rick asks. README and release notes state plainly what was tested; never claim full parity.

### In-game settings for 3D play

- Put all applicable gameplay and graphics settings added by the port in one in-game cogwheel menu. Press **F9** to hide or show the cogwheel once per press. Ignore key repeat and consume the key so gameplay gets no stray action. A hidden cogwheel must stop intercepting input. Let players open settings and restore the cogwheel with touch or a controller without a keyboard.
- Offer Auto/native and preset rendering resolutions, a **0.25× to 5× render-scale slider in 0.25× steps** (20 stops including 0.75×), and independent **MSAA Off, 2×, 4× and 8×**. At the default 1×, use the viewport size times device pixel ratio for Auto, or the selected preset at the current aspect ratio. Scale both internal 3D dimensions. Render above native and downsample to the viewport while keeping the HUD, text and input coordinates aligned.
- Apply and remember choices without losing progress. Show the effective resolution, scale and sample count. Explain unsupported combinations and keep a working configuration if allocation fails. Test a representative set of stops, each MSAA level, F9 visibility, touch and controller access, live resize, rotation, fullscreen and relaunch.

### Website upgrades for returning players and open tabs

Before publication, rehearse the upgrade from the previous release on the same HTTPS origin and release URLs. Simulate an update locally for a first release. Use separate disposable persistent browser profiles with real HTTP and disk caching. Protect real saves. Test three paths on staging and again across the authorized live switch. Prepare the returning profiles and open tabs before switching. Keep local-only tasks on staging.

1. Launch the new build in a clean profile as a control.
2. Play the old build, create a guest where supported, change settings, earn progress and save. Partially cache media through gameplay. Close the browser before the switch and reopen the same profile and URL afterwards.
3. Repeat the setup in another profile. Leave the old tab and its workers running through the switch. Continue without reloading. Clearing or disabling caches, injecting saves or mocking responses alone cannot prove an upgrade.

Enter previously unvisited content, read new ranges of partially cached archives where applicable, play media, advance, save, exit and restart on the new version. Verify settings and progress. Leave the old tab at the Dutch menu. Enter an unvisited track, finish a race and check the results, garage and saved player after relaunch.

In staging, change validators on byte-identical media. Record `Range`, `If-Range`, `ETag`, `Last-Modified`, status, `Content-Range` and actual transferred bytes. Verify exact `206` ranges and lengths on range hosts. Handle legitimate full `200` responses safely without mixing versions. Fail stale or mixed code or media, worker crashes, stalls, lost state and unnecessary full downloads even when play continues.

Use versioned URLs or equivalent and retain assets needed by old tabs. Preserve validators only for verified byte-identical media on independent staging copies when needed. Never reuse validators for changed bytes. `node tools/check-upgrade.mjs` runs the three paths and the validator change in persistent Chromium profiles, against staging through a browser-only host mapping or against the live site. Record reproducible per-version evidence, gaps, fixes and retests in `docs/validation.md`, section Website update, and differences in `docs/parity/host.md`. Distinguish staged results from live verification.

## Find the code and evidence

| Task | Start here |
|---|---|
| Startup, menus, saves or transition to a race | [source/main.js](source/main.js) starts [the app](source/app.js). Form handlers and data live in [source/menu/](source/menu/README.md). [source/race-runner.js](source/race-runner.js) handles loading, input devices, timing and returning to the menu. |
| Race behavior, native calls or drawing | [source/host/race.js](source/host/race.js) boots and ticks the Wasm. Its neighboring modules supply memory, Win32, DirectX and virtual files. [source/render/d3d-renderer.js](source/render/d3d-renderer.js) presents the Direct3D and indexed 8-bit paths. |
| Translate a routine or change an original-game fix | [tools/recomp/build.py](tools/recomp/build.py) builds `public/game/spel.wasm` and its metadata. [Recompiler notes](docs/recompiler.md) and [the owner's fixes](tools/recomp/owner-fixes/README.md) identify native addresses and deliberate changes. |
| Edition choice, German addresses, texts or file locations | [source/edition.js](source/edition.js), the chooser in [source/ui/edition-chooser.js](source/ui/edition-chooser.js), the shared files from [tools/share-editions.mjs](tools/share-editions.mjs). German originals, docs and evidence: [editions/de/](editions/de/README.md) |
| Trace an original asset or version | Use [the decompilation guide](original-game-decompiled/LLM_GUIDE.md) and [provenance](docs/provenance.md). The base install predates the two official updates. [tools/prepare-assets.py](tools/prepare-assets.py) overlays their changed files when creating `public/assets/`. Preserve those inputs and their hashes. |

[The handoff guide](docs/LLM_GUIDE.md) has debug routes and the complete file map. Consult [original behavior](docs/original-behavior.md), [known differences](docs/intentional-differences.md) and [feature parity](docs/feature-parity.md) before changing an apparent discrepancy. The dated entries in [CHANGELOG.md](CHANGELOG.md) and the version in [package.json](package.json) identify release-specific changes.

## Build, run and check a change

Use Node.js 24. From this directory run `npm ci`, then `npm start`. Installation restores the large race archive from `large-files/`. The server normally listens on port 4180. Edit `source/` and run `npm run bundle` after an edit while the server is running, then reload. The browser loads the resulting `public/src/`. `npm run build` assembles the static site in `dist/`. The desktop wrapper lives in [electron/](electron/).

Changes to the translator need `npm run recompile` and `npm run recompile:de` with Python and Capstone available to that script (`A2R4_PYTHON` selects the interpreter). Both must stay byte-identical to the committed `spel.wasm` files unless the change is meant to alter them. The [README](README.md) gives the separate forms, media and race-list regeneration commands.

Use `npm run test:headless` and `A2R4_EDITION=de npm run test:headless` for a race logic smoke check. For input or menus, start the server, install the Playwright browser with `npx playwright install chromium` if needed, and run `node tools/check-race-ui.mjs`. [Validation](docs/validation.md) describes the representative Amsterdam route, the Wine comparison and the Windows 98 comparison for the software renderer. Use those records when reporting what ran. Keep this guide current when entry points or commands change.

## Tools archive

Game-specific readers and converters are archived with each original, as the [shared rule](/home/rick/Documents/Work/Ports/preferences/archiving-tools.md) asks: `/mnt/Storage/Cloud/YouTube/Games/A2 Racer - De Politie Slaat Terug! (2000, PC)/Tools/` for the Dutch edition, and `/mnt/Storage/Cloud/YouTube/Games/Autobahn Raser III - Die Polizei Schlägt Zurück! (2000, PC)/Tools/` for the German one. Each README states the source revision it was taken from and how its example was tested. Both archives were refreshed from commit 47e29706c on 2026-12-21 (the German guide uses the merged layout, `editions/de/` and `--edition de`; `convert-dfm.py` is shared from `Programs/Davilex racing tools/`), and `prepare-assets.py` again from the 1.3.1 commit on 2026-12-22, when it learned to extract the Hammer Fat font. Update an archive when a tool in it changes, and test its example from a fresh working copy.
