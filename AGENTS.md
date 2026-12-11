# Working on A2 Racer 4

This is the Dutch browser and Electron port of *A2 Racer 4 – De politie slaat terug!*. A build-time recompiler translates the original race program, `spel.dat`, to WebAssembly. Its physics, competitors, police, rules and HUD logic execute in the browser. The browser launcher and menus were reconstructed from the original Delphi forms and handlers. Keep the two paths in mind when tracking a bug from the menu into a race.

## Find the code and evidence

| Task | Start here |
|---|---|
| Startup, menus, saves or transition to a race | [source/main.js](source/main.js) starts [the app](source/app.js). Form handlers and data live in [source/menu/](source/menu/README.md). [source/race-runner.js](source/race-runner.js) handles loading, input devices, timing and returning to the menu. |
| Race behavior, native calls or drawing | [source/host/race.js](source/host/race.js) boots and ticks the Wasm. Its neighboring modules supply memory, Win32, DirectX and virtual files. [source/render/d3d-renderer.js](source/render/d3d-renderer.js) presents the Direct3D and indexed 8-bit paths. |
| Translate a routine or change an original-game fix | [tools/recomp/build.py](tools/recomp/build.py) builds `public/game/spel.wasm` and its metadata. [Recompiler notes](docs/recompiler.md) and [the owner's fixes](tools/recomp/owner-fixes/README.md) identify native addresses and deliberate changes. |
| Trace an original asset or version | Use [the decompilation guide](original-game-decompiled/LLM_GUIDE.md) and [provenance](docs/provenance.md). The base install predates the two official updates. [tools/prepare-assets.py](tools/prepare-assets.py) overlays their changed files when creating `public/assets/`. Preserve those inputs and their hashes. |

[The handoff guide](docs/LLM_GUIDE.md) has debug routes and the complete file map. Consult [original behavior](docs/original-behavior.md), [known differences](docs/intentional-differences.md) and [feature parity](docs/feature-parity.md) before changing an apparent discrepancy. The dated entries in [CHANGELOG.md](CHANGELOG.md) and the version in [package.json](package.json) identify release-specific changes.

## Build, run and check a change

Use Node.js 24. From this directory run `npm ci`, then `npm start`. Installation restores the large race archive from `large-files/`. The server normally listens on port 4180. Edit `source/` and run `npm run bundle` after an edit while the server is running, then reload. The browser loads the resulting `public/src/`. `npm run build` assembles the static site in `dist/`. The desktop wrapper lives in [electron/](electron/).

Changes to the translator need `npm run recompile` with Python and Capstone available to that script (`A2R4_PYTHON` selects the interpreter). The [README](README.md) gives the separate forms, media and race-list regeneration commands.

Use `npm run test:headless` for a race logic smoke check. For input or menus, start the server, install the Playwright browser with `npx playwright install chromium` if needed, and run `node tools/check-race-ui.mjs`. [Validation](docs/validation.md) describes the representative Amsterdam route, the Wine comparison and the Windows 98 comparison for the software renderer. Use those records when reporting what ran. Keep this guide current when entry points or commands change.
