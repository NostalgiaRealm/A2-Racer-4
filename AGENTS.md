# Working on Autobahn Raser III

This project ports the German 1.01 edition of *Autobahn Raser III – Die Polizei schlägt zurück!* with its official car and track updates. The build recompiles the German `spel.dat` into WebAssembly. The reconstructed Delphi menu uses the German forms and content. The Dutch A2 Racer 4 project supplied the engineering base. German file identities, native addresses and verification results are maintained here.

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
