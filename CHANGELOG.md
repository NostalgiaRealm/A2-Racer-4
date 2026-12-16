# Changelog

## Unreleased

### Added

- `.recomp.json`: what the project is, from which release and how far along, in the format of [recomp.fyi](https://recomp.fyi/spec), so lists such as recomp.board show it as the project describes itself.

## 1.0.2 — 2026-12-16

The game loads on web hosts with a request limit. [Release notes](docs/releases/1.0.2.md).

### Fixed

- On a web host with a request limit the game did not load, or a race fell back to the menu with "HTTP 429": a download took the host's error page for game data. Every download now checks the answer. On HTTP 429 or 503 all of them wait, as long as `Retry-After` asks up to 30 s a time, then go on three at a time, with "Der Server ist ausgelastet. Das Laden geht gleich weiter." on the status line. The same fault was fixed in A2 Racer 4 1.2.3.

### Changed

- A race start on a fresh page makes 145 requests instead of 249: parts of `rcs.img` that lie close together come in one request, and the sounds that follow during the race come in pieces of 2 MB. The loading bar follows bytes instead of files.

### Added

- `tools/check-rate-limit.mjs`: a race start on a server that refuses requests past a limit.
- `tools/publish-release.sh` waits for a copy of the GitHub release on GitLab, as the owner's mirror makes for A2 Racer 4, and uploads there itself only if none appears. Either way it compares every file on GitLab with `SHA256SUMS.txt`.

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
