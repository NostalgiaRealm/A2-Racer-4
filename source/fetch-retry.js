// Downloads that survive a host with a request limit. Such a host answers 429 (or 503) for a
// while; every download then waits together and tries again, instead of taking the error page
// for game data.
const BUSY = new Set([429, 503]);
const TRIES = 7;             // waits of 1, 2, 4, 8, 16 and 30 s: about a minute
const MAX_WAIT_MS = 30000;
const SYNC_TRIES = 4;        // a synchronous read freezes the page, so it waits 1, 2 and 4 s at most
const SYNC_MAX_WAIT_MS = 4000;

let resumeAt = 0;
let busyNotice = null;

/** fn(ms) runs when a download the player is waiting for has to wait. */
export function onServerBusy(fn) {
  busyNotice = fn;
}

/** Retry-After is a number of seconds or a date. */
function waitTime(retryAfter, attempt, most) {
  const asked = retryAfter ? (/^\s*\d+\s*$/.test(retryAfter) ? Number(retryAfter) * 1000 : Date.parse(retryAfter) - Date.now()) : 0;
  return Math.min(most, Math.max(1000 * 2 ** attempt, asked || 0));
}

const sleep = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

/** fetch, but only a good answer comes back. Throws on an HTTP error. quiet: no notice. */
export async function fetchOk(url, options, { quiet = false } = {}) {
  for (let attempt = 0; ; attempt++) {
    for (let left = resumeAt - Date.now(); left > 0; left = resumeAt - Date.now()) await sleep(left);
    const r = await fetch(url, options);
    if (r.ok) return r;
    if (!BUSY.has(r.status) || attempt + 1 >= TRIES) throw new Error(`${url}: HTTP ${r.status}`);
    const ms = waitTime(r.headers.get('Retry-After'), attempt, MAX_WAIT_MS);
    resumeAt = Math.max(resumeAt, Date.now() + ms);
    if (!quiet && busyNotice) busyNotice(ms);
  }
}

/** A synchronous GET. prepare sets headers on the request. Blocks the page while it waits. */
export function syncGet(url, prepare) {
  for (let attempt = 0; ; attempt++) {
    const x = new XMLHttpRequest();
    x.open('GET', url, false);
    prepare(x);
    x.send();
    if (x.status < 400) return x;
    if (!BUSY.has(x.status) || attempt + 1 >= SYNC_TRIES) throw new Error(`${url}: HTTP ${x.status}`);
    const until = performance.now() + waitTime(x.getResponseHeader('Retry-After'), attempt, SYNC_MAX_WAIT_MS);
    while (performance.now() < until);
  }
}

/** Sets img.src. If that fails, gets the picture once more through fetchOk. failed runs when that fails too. */
export function loadImage(img, src, failed = () => {}) {
  img.onerror = async () => {
    img.onerror = failed;
    try {
      // The address stays valid: the loading bar hands its frames' src to another element.
      img.src = URL.createObjectURL(await (await fetchOk(src)).blob());
    } catch {
      failed();
    }
  };
  img.src = src;
}
