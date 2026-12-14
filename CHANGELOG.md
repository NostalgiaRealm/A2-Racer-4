# Changelog

## 1.0.1 — 2026-12-14

The T key (Rufen) works when you play as Ariane. [Release notes](docs/releases/1.0.1.md).

### Fixed

- The T key (Rufen) did nothing when you play as Ariane (car 4, Barbarally in A2 Racer 4), as in the original game: it collects a racer's remarks by number and stopped at the first missing one, and hers are numbered 03 to 05. All remarks are now found, so Jan (car 1) and Hagen (car 2) have theirs complete too, and on the chase stages the key works for every racer. The same fix as part 19 of `A2-Racer-4-Fixes` 1.5.8 and A2 Racer 4 1.2.2, at this build's own addresses. Checked with `tools/check-voices.mjs` and by key in headless Chromium; not listened to.

## 1.0.0 — 2026-12-01

First release: the browser and desktop port of Autobahn Raser III – Die Polizei schlägt zurück! (German, 1.01) with both official updates, and the complete decompilation it is built on. [Release notes](docs/releases/1.0.0.md).

### Added

- The race: the German `spel.dat` recompiled from x86 to WebAssembly at build time, bound to its input by hash, and run live in the browser.
- The menu, host, renderer, sound, input and tools of the A2 Racer 4 port (the Dutch edition of the same game), adapted to the German build through a function and data match of the two editions.
- German everywhere, including the port's own texts.
- The owner's `A2-Racer-4-Fixes` 1.5.4 parts the A2 port runs (9, 11, 12, 13) and no-CD, translated to this build and checked site by site.
- The installer's 3D-Karte display choice as the shipped setting.
- Desktop builds for Linux, Windows and macOS.
- The decompilation of every Davilex module: `original-game-decompiled/`.
