# Autobahn Raser III – Die Polizei schlägt zurück!, the German edition

Since 2026-12-20 the German edition is part of the A2 Racer 4 port: one site, one set of downloads, and a choice of language before play. Players pick *Deutsch* on the first page, which asks on every visit, or later in Options, tab Browser. How the two editions share code and files: the port's [README](../../README.md) and [AGENTS.md](../../AGENTS.md). Old saves of the separate German port on games.nostalgiarealm.com stay readable: the German edition keeps their storage names.

This folder holds what is the German edition's own:

| Path | What |
|---|---|
| [`original-game-decompiled/`](original-game-decompiled/README.md) | The decompile of the German game: generated C and assembly, resources, Ghidra projects, the game's own files |
| `large-files/` | The German `rcs.img` in two pieces, restored on `npm ci` |
| `prepared/` | What `tools/prepare-assets.py --edition de` makes from the original. `tools/share-editions.mjs` serves it from `public/editions/de/`, storing only what differs from the Dutch files |
| [`tools/recomp/`](tools/recomp/) | The recompiler configuration for the German `spel.dat`, its owner fixes and how it was derived from the Dutch addresses. `tools/recomp/build.py --edition de` reads it |
| `tools/match/`, `tools/wine/`, `tools/reference-wine/`, `tools/port-text/` | Research tools of the German port: address matching against A2 Racer 4, the original under Wine, text extraction |
| `docs/`, `evidence/`, `CHANGELOG.md` | The separate port's documents, measurements and history up to its last release, 1.0.2 of 2026-12-17 |

The separate repositories, [GitHub](https://github.com/NostalgiaRealm/Autobahn-Raser-III) and [GitLab](https://gitlab.com/Nostalgia_Realm/Autobahn-Raser-III), keep that history and its releases 1.0.0 to 1.0.2; this folder was merged with it, so `git log -- editions/de` shows it.

The text below is the separate port's README at 1.0.2. Its commands describe that repository, not this one.

## The separate port's README at 1.0.2

Tested: etappe 0 (Amsterdam) from the German menu through a whole race to the results and save, set against the original under Wine, in headless Chromium and on the live site; all 10 etappes boot with all 8 cars; the Linux package launched. Not tested: Firefox, WebKit, a real phone, the Windows and macOS packages started. Not every etappe was played through. See [what was checked](docs/validation.md) and [the feature status](docs/feature-parity.md).

A port of the German racing game by Davilex (2000, version 1.01, with both official updates) to desktop and mobile browsers. The race is the original code: `spel.dat` is recompiled from x86 to WebAssembly at build time, and the browser runs that translated code live while you drive, so handling, AI, police, traffic, collisions, checkpoints and HUD are the original's. The menu is the A2 Racer 4 port's reconstruction of the same `menu.exe` code, on Autobahn's German forms, texts, art and speech. All artwork, music, speech and text are the German originals.

**Play it: <https://games.nostalgiarealm.com/autobahnraser3/>**

Version 1.0.2. [Changelog](CHANGELOG.md), [release notes](docs/releases/1.0.2.md). Downloads: [GitHub](https://github.com/NostalgiaRealm/Autobahn-Raser-III/releases/latest), [GitLab](https://gitlab.com/Nostalgia_Realm/Autobahn-Raser-III/-/releases). Repositories: [GitHub](https://github.com/NostalgiaRealm/Autobahn-Raser-III), [GitLab](https://gitlab.com/Nostalgia_Realm/Autobahn-Raser-III). Desktop builds for Linux, Windows and macOS: `npm run desktop:linux`, `npm run desktop:win`, macOS from `.github/workflows/macos-release.yml`; releases: [`docs/releasing.md`](docs/releasing.md).

The engineering base is the A2 Racer 4 port in `/home/rick/Documents/Rebuilds/A2 Racer 4/`: the same game in its Dutch edition. What matched and what was adapted: [`docs/reuse-map.md`](docs/reuse-map.md).

### Documents

| Document | Content |
|---|---|
| [`docs/request.txt`](docs/request.txt) | The brief |
| [`docs/LLM_GUIDE.md`](docs/LLM_GUIDE.md) | Folder map, entry points, how to continue |
| [`docs/provenance.md`](docs/provenance.md) | Disc, installation, what each update adds, hashes |
| [`docs/content-inventory.md`](docs/content-inventory.md) | Etappes, characters, cars, modes, unlocks, German names |
| [`docs/feature-parity.md`](docs/feature-parity.md) | Features, implemented and verified apart |
| [`docs/reuse-map.md`](docs/reuse-map.md) | A2 component, Autobahn counterpart, evidence, adaptation |
| [`docs/recompiler.md`](docs/recompiler.md) | How `spel.dat` becomes WebAssembly, input binding |
| [`docs/intentional-differences.md`](docs/intentional-differences.md) | What differs from the original on purpose, the owner's fixes |
| [`docs/validation.md`](docs/validation.md) | Checks, results, limits |
| [`evidence/reference-wine/results.md`](evidence/reference-wine/results.md) | The original under Wine against the port on Amsterdam |
| [`docs/hosting.md`](docs/hosting.md) | The live site and how it is updated |
| [`docs/releasing.md`](docs/releasing.md), [`CHANGELOG.md`](CHANGELOG.md), [`docs/releases/`](docs/releases/) | Releases |
| [`original-game-decompiled/README.md`](original-game-decompiled/README.md) | The complete decompilation, with its own `LLM_GUIDE.md` and `COVERAGE_REPORT.md` |

## Folders

| Folder | Content |
|---|---|
| `source/` | Editable source: `host/` (Win32, DirectX, memory, virtual file system), `render/`, `audio/`, `input/`, `menu/`, `ui/`, `dev/` (test bot) |
| `tools/` | Asset preparation, recompiler (`recomp/`), matching against A2 (`match/`), Wine (`wine/` installation, `reference-wine/` reference runs), checks, server, build, deploy |
| `original-game-decompiled/` | Originals (read-only), extractions, the decompilation, its documents |
| `public/` | Generated: what the browser loads (`game/spel.wasm`, `assets/`, the bundle) |
| `dist/` | Generated: the static site |
| `evidence/` | Output of the checks |
| `work/` | Scratch: the Wine prefix, trace builds, logs (not part of the deliverable) |

## Commands

Node.js 24 and Python 3 are needed. `npm ci` installs the dependencies and restores `rcs.img` from `large-files/`; the recompiler and the decompilation scripts use the reverse-engineering Python at `~/.local/share/reverse-engineering/python-analysis/bin/python` (`capstone`, `pefile`), Ghidra 12.1.4, 7-Zip, NASM, Wine and Xvfb on the host. From the distrobox, host tools run through `distrobox-host-exec`.

### 1. Extract and install

```bash
cd original-game-decompiled && scripts/reproduce_all.sh
```

That script extracts the ISO and the two updates from the 7z archives in the media folder. The installation itself, in the project's Wine prefix `work/wine/prefix`:

```bash
distrobox-host-exec "$PWD/tools/wine/prepare.sh"
```

```bash
distrobox-host-exec "$PWD/tools/wine/install-base.sh"
```

```bash
distrobox-host-exec "$PWD/tools/wine/install-update.sh" car_update.exe
```

```bash
distrobox-host-exec "$PWD/tools/wine/install-update.sh" track_update.exe
```

The installers hang after copying under Wine and are stopped by their timeout; `docs/provenance.md` says how the base snapshot and the update delta were taken.

### 2. Decompile

`original-game-decompiled/scripts/reproduce_all.sh` (above) also runs the inventory, Ghidra over every Davilex module, the format checks and the coverage report. `spel.dat` alone needs about 12 GB of free memory.

### 3. Match against A2 Racer 4 and derive the build configuration

```bash
~/.local/share/reverse-engineering/python-analysis/bin/python -I tools/match/match_functions.py "/home/rick/Documents/Rebuilds/A2 Racer 4/original-game-decompiled/original/install/spel.dat" "/home/rick/Documents/Rebuilds/A2 Racer 4/original-game-decompiled/decompiled/game__spel.dat/functions.csv" original-game-decompiled/original/install/spel.dat original-game-decompiled/decompiled/game__spel.dat/functions.csv tools/match/out/spel
```

```bash
~/.local/share/reverse-engineering/python-analysis/bin/python -I tools/recomp/derive_config.py "/home/rick/Documents/Rebuilds/A2 Racer 4"
```

```bash
~/.local/share/reverse-engineering/python-analysis/bin/python -I tools/recomp/owner-fixes/port_autobahn.py "/home/rick/Documents/Rebuilds/A2 Racer 4"
```

The outputs (`tools/match/out/`, `tools/recomp/config/`, `tools/recomp/owner-fixes/*autobahn*`) are kept in the project, so these are needed only to redo them.

### 4. Prepare assets

```bash
python3 tools/prepare-assets.py
```

```bash
python3 tools/convert-dfm.py
```

### 5. Recompile

```bash
~/.local/share/reverse-engineering/python-analysis/bin/python -I tools/recomp/build.py --no-ret-store
```

```bash
node tools/build-race-lists.mjs
```

### 6. Run and build

```bash
npm start
```

Open <http://127.0.0.1:4180/>. `npm run bundle` after editing `source/`. A race without the menu: `?race=1&etappe=0&car=0`.

```bash
npm run build
```

### 7. Check

The commands and results of every check: [`docs/validation.md`](docs/validation.md).

### 8. Deploy

```bash
tools/deploy-website.sh
```

## Controls

| Action | Keyboard | Gamepad | Touch |
|---|---|---|---|
| Steer | Left, Right | Left stick, D-pad | Wheel left and right |
| Gas | Up | RT or A | Wheel, upper half |
| Brake, then reverse | Down | LT, B, D-pad down | Wheel, lower half |
| Turbo, Handbremse, Hupe | Ctrl, Alt, Space | X, RB, Y | Buttons; the handbrake is the pedal, without a word |
| Zurücksetzen | Enter | L3 | Gear, then Auto zurücksetzen |
| Pause, quit | P; Esc, then J or N | Start; Back | Gear, then Rennen beenden |
| Settings | F9 in a race; Optionen, Erweitert, tab Browser in the menu | | Gear |

The keys are the German game's defaults and can be changed under Optionen. There is no reverse gear: holding brake at a standstill reverses, as in the original.

## Rights

The game, its code, media and fonts retain their owners' rights. This project is not affiliated with Davilex. Code in `original-game-decompiled/decompiled/` is generated pseudocode, not the developers' source.
