// Stand-in for the games site with both folders: /a2racer4/ and /autobahnraser3/ under ROOT.
// With ROOT/redirect present, the old address's page answers 301 to the German edition, as
// tools/server-redirect-autobahnraser3.sh makes the live Nginx do. Same headers as server.mjs.
import { createServer } from 'node:https';
import { readFileSync, statSync, createReadStream, appendFileSync, existsSync } from 'node:fs';
import { join, extname, normalize } from 'node:path';
const [root, port, logFile] = process.argv.slice(2);
const types = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm', '.mp4': 'video/mp4', '.wav': 'audio/wav', '.png': 'image/png', '.ico': 'image/x-icon', '.svg': 'image/svg+xml' };
const log = (o) => appendFileSync(logFile, JSON.stringify({ t: Date.now(), ...o }) + '\n');
createServer({ key: readFileSync(new URL('./key.pem', import.meta.url)), cert: readFileSync(new URL('./cert.pem', import.meta.url)) }, (req, res) => {
  const u = new URL(req.url, 'https://x');
  const path = decodeURIComponent(u.pathname);
  const entry = { url: req.url, range: req.headers.range, ifRange: req.headers['if-range'] };
  if (existsSync(join(root, 'redirect')) && ['/autobahnraser3', '/autobahnraser3/', '/autobahnraser3/index.html'].includes(path)) {
    res.writeHead(301, { Location: '/a2racer4/?edition=de' }); res.end(); log({ ...entry, status: 301 }); return;
  }
  const m = /^\/(a2racer4|autobahnraser3)(\/.*)?$/.exec(path);
  if (!m) { res.writeHead(404); res.end(); log({ ...entry, status: 404 }); return; }
  if (!m[2]) { res.writeHead(301, { Location: `/${m[1]}/` + (u.search || '') }); res.end(); log({ ...entry, status: 301 }); return; }
  let file = normalize(join(root, path));
  if (path.endsWith('/')) file = join(file, 'index.html');
  if (!file.startsWith(root) || !existsSync(file)) { res.writeHead(404); res.end(); log({ ...entry, status: 404 }); return; }
  const st = statSync(file);
  const etag = `"${Math.floor(st.mtimeMs / 1000).toString(16)}-${st.size.toString(16)}"`;
  const lm = st.mtime.toUTCString();
  const h = { 'Content-Type': types[extname(file).toLowerCase()] || 'application/octet-stream', 'Accept-Ranges': 'bytes', ETag: etag, 'Last-Modified': lm, 'Cache-Control': 'no-cache' };
  const inm = req.headers['if-none-match'];
  if ((inm && inm.split(/\s*,\s*/).includes(etag)) || (!inm && req.headers['if-modified-since'] === lm)) { res.writeHead(304, h); res.end(); log({ ...entry, status: 304 }); return; }
  const ifr = req.headers['if-range'];
  const r = (!ifr || ifr === etag || ifr === lm) && /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
  if (r) {
    const start = r[1] ? +r[1] : st.size - +r[2];
    const end = r[1] && r[2] ? Math.min(+r[2], st.size - 1) : st.size - 1;
    if (start >= st.size || start > end) { res.writeHead(416, { 'Content-Range': `bytes */${st.size}` }); res.end(); return; }
    res.writeHead(206, { ...h, 'Content-Length': end - start + 1, 'Content-Range': `bytes ${start}-${end}/${st.size}` });
    createReadStream(file, { start, end }).pipe(res); log({ ...entry, status: 206 }); return;
  }
  res.writeHead(200, { ...h, 'Content-Length': st.size });
  if (req.method === 'HEAD') res.end(); else createReadStream(file).pipe(res);
  log({ ...entry, status: 200 });
}).listen(+port, '127.0.0.1', () => console.log(`staging on 127.0.0.1:${port}`));
