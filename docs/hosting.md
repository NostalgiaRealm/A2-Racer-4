# Hosting

The game is live at <https://games.nostalgiarealm.com/a2racer4/>. It is a static site: the server only hands out files, and the game runs in the player's browser. It needs no game server, database or running Node.js.

## On the server

| Item | Value |
|---|---|
| Server | `Debian` in `~/.ssh/config`, Nginx |
| Web folder | `/var/www/games.nostalgiarealm.com/a2racer4`, owned by `rick`, so updates need no sudo |
| Nginx site | `/etc/nginx/sites-available/games.nostalgiarealm.com`, locations `/a2racer4` and `/a2racer4/`. The certificate and DNS name are the site's own |

The game asks only for files relative to its page, so the address must end in `/`. Nginx redirects `/a2racer4` to it.

What the game needs from the server:

- Byte ranges on `assets/game/rcs.img` and `rc.img`. The race reads pieces of them.
- `application/wasm` for `game/spel-<hash>.wasm`. Debian's `mime.types` has it. With another type the game falls back to a slower compile.
- `.wav` as `audio/wav`, from the site's own `types` block.
- Keep gzip off `application/octet-stream` in this location: `rcs.img` and `rc.img` have that type.
- HTTPS. Browsers allow the gamepad API only on a secure page.

## Update

```bash
tools/deploy-website.sh --dry-run
```

```bash
tools/deploy-website.sh
```

It builds `dist/`, sends what changed with rsync and compares the live `index.html`, `src/main.js` and the race programs with the build. The race program is named by its contents, `game/spel-<hash>.wasm` with its `.meta.json`, since 1.4.2. The ones of earlier builds stay on the server: a tab left open fetches its own at its first race, and another build's crashes it. A browser keeps a player's saves per host name, in the origin `games.nostalgiarealm.com`, so moving the game to another name would leave them behind. Moving to another folder on this host would not.

## First setup

Done once, on 2026-11-01. It needs root, and it is safe to repeat. Upload a build to a folder ending in `/a2racer4`, copy the script over, and run it on the server:

```bash
A2R4_DEPLOY_PATH=/home/rick/a2racer4-upload/a2racer4 A2R4_DEPLOY_URL= tools/deploy-website.sh
```

```bash
scp tools/server-setup-website.sh Debian:a2racer4-upload/
```

```bash
ssh -t Debian 'sudo bash /home/rick/a2racer4-upload/server-setup-website.sh --from /home/rick/a2racer4-upload/a2racer4'
```

`tools/server-setup-website.sh` creates the web folder, moves the build into it and adds the locations to the site with a backup, `games.nostalgiarealm.com.bak-<date>-a2racer4`. If `nginx -t` refuses the result it restores the backup and does not reload.

To remove the game: restore that backup or delete the `a2racer4` locations, reload Nginx, and delete the web folder.

## The old Autobahn Raser III address

The separate German port at `/autobahnraser3/` is now this port's German edition. Since 2026-12-21 (1.3.0) its page sends visitors there; this is how it was done:

```bash
scp tools/server-redirect-autobahnraser3.sh Debian:
```

```bash
ssh -t Debian 'sudo bash server-redirect-autobahnraser3.sh'
```

`/autobahnraser3`, `/autobahnraser3/` and `/autobahnraser3/index.html` then answer 301 with `/a2racer4/?edition=de`. The old port's other files stay served, so a tab still open on it keeps working. German saves and settings come along without a step: same host name, and the port keeps their old names (`autobahnraser3`). The script refuses to run while `/a2racer4/editions/de/assets.json` is missing, backs up the site as `games.nostalgiarealm.com.bak-<date>-autobahnraser3-redirect`, and restores that backup if `nginx -t` fails. The old folder's files were removed the same day (2026-12-21, on Rick's word); other `/autobahnraser3/` addresses now answer 404, so a tab still open on the old port could no longer load new files. The empty folder was then removed with sudo (`/var/www/games.nostalgiarealm.com` belongs to root). The old build can be rebuilt from the archived Autobahn Raser III repository (v1.0.1).

## Other hosts

The complete browser game, both editions, is one folder of static files. A copy on another website runs on its own: it loads every file from that site, keeps its saves in the visitor's browser for that site, and needs no service, account or token of the maintainer, and no CD.

### Build the export

From a clone of a release tag, with Node.js 24 and Git:

```bash
npm ci
```

```bash
npm run build
```

`npm ci` installs the locked dependencies, rebuilds both editions' `rcs.img` from `large-files/` and `editions/de/large-files/` and checks them against `SHA256SUMS`, then writes the German edition's own files and map with `tools/share-editions.mjs`, which checks that every German file rebuilds byte for byte. `npm run build` writes the export to `dist/`, about 270 MB:

| Path in `dist/` | What |
|---|---|
| `index.html`, `favicon.ico`, `src/` | The page, the bundled code and styles |
| `game/spel-<hash>.wasm`, `game/spel-<hash>.meta.json` | The Dutch race program, recompiled |
| `assets/` | The Dutch game files, menus, media and the race archives `assets/game/rcs.img` and `rc.img` |
| `editions/de/` | Autobahn Raser III: its race program, `assets.json` and its own files. It reads every file it shares with the Dutch edition from `assets/`, the race archive member by member |

### Put it on a server

Upload all of `dist/` as it is, to the domain root or to any folder. Every path in the game is relative to its page, so the address must end in `/`: `https://example.org/a2racer4/`, with a redirect from `/a2racer4` to it. There is no base-path setting to change.

The server must:

- Send `Content-Type` by extension: `.html` `text/html`, `.js` `text/javascript`, `.css` `text/css`, `.json` `application/json`, `.wasm` `application/wasm`, `.png` `image/png`, `.svg` `image/svg+xml`, `.ico` `image/x-icon`, `.wav` `audio/wav`, `.mp4` `video/mp4`, `.ttf` `font/ttf` (the chooser's font; browsers also take it as `application/octet-stream`; this site's Nginx sends `font/ttf` from its stock `mime.types`), everything else `application/octet-stream`. Without `application/wasm` the game still runs, with a slower compile.
- Answer single byte ranges with `206 Partial Content` and `Content-Range`, without compression, on `assets/game/rcs.img`, `assets/game/rc.img` and `editions/de/assets/game/rcs.img.own`, and on the videos. A race start reads about 40 pieces of them. Compressing text, JSON and `.wasm` is fine.
- Serve HTTPS, or `localhost` for a test. Browsers allow the gamepad on secure pages only.
- Allow at least 150 requests in a few seconds from one visitor, see below.

No cross-origin isolation headers are needed: the game uses no `SharedArrayBuffer` and no workers.

Caching: `index.html` and `src/` should be revalidated on each visit (`Cache-Control: no-cache`, with `ETag` or `Last-Modified`). Other files may be cached by validators too. Upload a release as a whole, so a visitor never gets the code of one release with the files of another: copy `dist/` to a new folder and switch the site's folder or symlink to it in one step, or let rsync put the files in place at the end (`--delay-updates`). Keep the old `game/spel*` and `editions/de/game/spel*` files in place for tabs that are still open. Keep a validator only while the bytes stay the same; a server that derives `ETag` from size and time, as Nginx and Apache do, does that by itself.

A minimal Nginx location, as on the live site:

```nginx
location = /a2racer4 { return 301 /a2racer4/$is_args$args; }
location /a2racer4/ {
    root /var/www/example.org;          # dist/ copied to /var/www/example.org/a2racer4
    index index.html;
    try_files $uri $uri/ =404;
    gzip on;
    gzip_types application/json text/javascript text/css image/svg+xml application/wasm;
    location ~ \.(html|js|css)$ { add_header Cache-Control no-cache; }
}
```

Nginx serves byte ranges of static files by default, and its `mime.types` has `application/wasm`; add `audio/wav wav;` if it lacks it. Apache needs `AddType application/wasm .wasm` where its `mime.types` is old. GitHub Pages, Netlify and similar static hosts work as they are.

It does not run from `file://`. For a local test of the export alone:

```bash
node tools/serve.mjs --dist
```

### Request limits

Some hosts limit how many requests one visitor may make and answer HTTP 429 past that. A race start on a fresh page makes 135 requests in a few seconds, 37 of them ranges of `rcs.img` and `rc.img`; up to 1.2.2 it was 266. The German edition makes a few more, because its race archive comes from two files. The game waits and goes on when it is refused, so a low limit makes loading slow. If it is too slow, or loading still ends in "HTTP 429", ask the host to raise the limit for the game's folder.

### Tested

On 2026-12-21 a copy of the export ran on another origin, in a subfolder, from a plain static server (MIME types and byte ranges as above, no project code), in a fresh Chromium profile: chooser, a new player, a race through the menu with sound, a browser restart with the player kept, the switch to German and back in Options. Every request went to that origin and every archive read came back as an exact `206`. Not tested there: HTTPS, Nginx or Apache themselves, other browser engines. Details: [validation, a copy on another site](validation.md#a-copy-on-another-site).
