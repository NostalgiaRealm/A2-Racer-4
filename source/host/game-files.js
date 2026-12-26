// Fetches the race's files for the virtual file system. INI and small files load at start.
// Track files and archive members load per race, from the lists in race-files.json, so a
// race downloads only what it reads. The game reads synchronously, so everything it needs
// must be in memory before it boots; a member missing from the lists falls back to one
// synchronous request.
import { fetchBytes, fetchJson, fetchWith, SHORT, syncGet } from '../fetch-retry.js';
import { assetUrl, archiveLayout } from '../edition.js';

const url = (name) => assetUrl('game/' + name);
// fread fills its buffer with at most this many bytes. Anything it reads into the caller's
// memory directly is exactly what the caller asked for: FUN_00558b35, FUN_0055fb61.
const CRT_BUFFER = 4096;
const MERGE_GAP = 64 << 10;
const LATE_PIECE = 2 << 20;

function syncRange(url, start, length) {
  const x = syncGet(url, (request) => {
    request.overrideMimeType('text/plain; charset=x-user-defined');
    request.setRequestHeader('Range', `bytes=${start}-${start + length - 1}`);
    // Past the browser's HTTP cache, as fetchRange below.
    request.setRequestHeader('Cache-Control', 'no-cache');
  }, (request) => request.responseText.length >= (request.status === 206 ? length : start + length));
  const s = x.responseText;
  // The server ignored the range: use the part we asked for.
  const from = x.status === 206 ? 0 : start;
  const out = new Uint8Array(Math.max(0, Math.min(length, s.length - from)));
  for (let k = 0; k < out.length; k++) out[k] = s.charCodeAt(from + k) & 0xFF;
  return out;
}

/**
 * Range reads skip the browser's HTTP cache. From a cached part it would ask with If-Range and the
 * part's ETag; once the server's ETag differs (new file times on the same bytes, a restored backup)
 * the answer is the whole file, 114 MB for rcs.img, for a read of a few hundred KB. The files are
 * no-cache, so the cache only revalidated these parts anyway. docs/parity/host.md.
 */
async function fetchRange(url, start, length, how) {
  return fetchWith(url, { cache: 'no-store', headers: { Range: `bytes=${start}-${start + length - 1}` } }, async (r) => {
    const all = new Uint8Array(await r.arrayBuffer());
    // The server ignored the range: use the part we asked for.
    const part = r.status === 206 ? all : all.subarray(start, start + length);
    if (part.length > length) throw new Error(`${url}: ${part.length} bytes for a range of ${length}`);
    return part.length < length ? SHORT : part;
  }, how);
}

/**
 * Joins ranges of one file that lie at most MERGE_GAP apart. A race's lists name about 110 parts
 * of rcs.img, and a host with a request limit refuses that many at once. The bytes in between
 * come along: about 1 MB on 16.
 */
export function mergeRanges(ranges, gap = MERGE_GAP) {
  const out = [];
  for (const r of [...ranges].sort((a, b) => (a.file < b.file ? -1 : a.file > b.file ? 1 : a.start - b.start))) {
    const last = out[out.length - 1];
    if (last && last.file === r.file && r.start - (last.start + last.len) <= gap) {
      last.len = Math.max(last.len, r.start + r.len - last.start);
    } else {
      out.push({ file: r.file, start: r.start, len: r.len });
    }
  }
  return out;
}

/** rcs.ind: i16 count, then name[20] and u32 start (FUN_004c5e90). rc.ind: u16 count, then u32 start (FUN_004cc0b0). */
function memberStarts(name, ind) {
  const v = new DataView(ind.buffer, ind.byteOffset, ind.byteLength);
  const [record, at] = /^rcs/i.test(name) ? [24, 20] : [4, 0];
  const starts = [];
  for (let k = 0, n = v.getUint16(0, true); k < n; k++) starts.push(v.getUint32(2 + k * record + at, true));
  return starts;
}

/**
 * Where the bytes of an archive are: [{ start, end, url, at }], sorted. One piece for a plain file. The
 * German rcs.img has the members it shares byte for byte with the Dutch one read from the Dutch file,
 * and the rest from its own part (edition.js, tools/share-editions.mjs).
 */
function pieces(name, size) {
  const layout = archiveLayout(name);
  if (!layout) return [{ start: 0, end: size, url: url(name), at: 0 }];
  return layout.segments.map(([start, len, file, at]) => ({ start, end: start + len, url: file, at }));
}

/** The parts of start..start+length, each with where to fetch it. */
function split(segments, start, length) {
  const out = [];
  for (const s of segments) {
    const a = Math.max(start, s.start);
    const b = Math.min(start + length, s.end);
    if (a < b) out.push({ url: s.url, from: s.at + a - s.start, length: b - a, to: a - start });
  }
  return out;
}

async function fetchPieces(segments, start, length, how) {
  const parts = split(segments, start, length);
  if (parts.length === 1) return fetchRange(parts[0].url, parts[0].from, length, how);
  const out = new Uint8Array(length);
  await Promise.all(parts.map(async (p) => out.set(await fetchRange(p.url, p.from, p.length, how), p.to)));
  return out;
}

function syncPieces(segments, start, length) {
  const out = new Uint8Array(length);
  let got = 0;
  for (const p of split(segments, start, length)) {
    const bytes = syncRange(p.url, p.from, p.length);
    out.set(bytes, p.to);
    got = p.to + bytes.length;
  }
  return got === length ? out : out.subarray(0, got);
}

/** Sparse view of a big archive. Spans are sorted by start and may overlap: [start, end, bytes]. */
class SparseFile {
  constructor(name, size, starts) {
    this.segments = pieces(name, size);
    this.size = size;
    this.starts = starts;
    this.spans = [];
    this.misses = 0;
  }

  has(start, end) {
    return this.spans.some((s) => s.start <= start && s.end >= end);
  }

  addSpan(start, bytes) {
    this.spans.push({ start, end: start + bytes.length, bytes });
    this.spans.sort((a, b) => a.start - b.start);
  }

  /** A member ends where the next starts, or at the end of the file: FUN_004c5e90. */
  memberEnd(pos) {
    let lo = 0;
    let hi = this.starts.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (this.starts[mid] <= pos) lo = mid + 1;
      else hi = mid;
    }
    return lo < this.starts.length ? this.starts[lo] : this.size;
  }

  /** The parts of start..end that no span holds. */
  gaps(start, end) {
    const out = [];
    let p = start;
    for (const s of this.spans) {
      if (s.end <= p) continue;
      if (s.start >= end) break;
      if (s.start > p) out.push([p, s.start]);
      p = s.end;
    }
    if (p < end) out.push([p, end]);
    return out;
  }

  /**
   * A buffer fill can run past its member. Each member is opened with a seek, which drops the
   * buffer (FUN_004c62c0, FUN_004cc0b0, FUN_0055a06b), so the game never looks at those bytes
   * and they stay 0. All else must be here when the call returns: the game keeps what it read.
   */
  read(pos, n, dst, at) {
    const end = pos + n;
    const wanted = n > CRT_BUFFER ? end : Math.min(end, this.memberEnd(pos));
    for (const [a, b] of this.gaps(pos, wanted)) {
      // The lists missed this member. The game reads on, so one request takes the rest of it.
      this.misses++;
      this.addSpan(a, syncPieces(this.segments, a, this.memberEnd(b - 1) - a));
    }
    dst.fill(0, at, at + n);
    for (const s of this.spans) {
      if (s.end <= pos) continue;
      if (s.start >= end) break;
      const a = Math.max(pos, s.start);
      const b = Math.min(end, s.end);
      dst.set(s.bytes.subarray(a - s.start, b - s.start), at + a - pos);
    }
  }
}

export class GameFiles {
  constructor(vfs) {
    this.vfs = vfs;
    this.list = [];
    this.lists = null;
    this.sparse = new Map();
  }

  /** Loads the INI files and everything else small and shared. */
  async loadBase(progress) {
    this.list = await fetchJson(url('files.json'));
    const eager = this.list.filter((f) => !/^etappe\d\./i.test(f.name) && !/^(rcs|rc)\.img$/i.test(f.name));
    let done = 0;
    const queue = [...eager];
    await Promise.all(Array.from({ length: 12 }, async () => {
      while (queue.length) {
        const f = queue.shift();
        this.vfs.add(f.name, await fetchBytes(url(f.name), undefined, { size: f.size }));
        progress(++done, eager.length);
      }
    }));
    for (const f of this.list) {
      if (/^(rcs|rc)\.img$/i.test(f.name)) {
        const ind = this.vfs.read(f.name.replace(/img$/i, 'ind'));
        const sf = new SparseFile(f.name, f.size, memberStarts(f.name, ind));
        this.sparse.set(f.name.toLowerCase(), sf);
        this.vfs.files.set(f.name.toLowerCase(), {
          name: f.name, data: null, size: f.size,
          rangeRead: (pos, n, u8, at) => sf.read(pos, n, u8, at),
        });
      }
    }
    try {
      this.lists = await fetchJson(url('race-files.json'));
    } catch {
      this.lists = null;
    }
  }

  /** The track this boot will choose, as FUN_0044ad40: [MUSIC] LAST+1, or 0 once that is past COUNT. */
  raceMusic() {
    const ini = this.vfs.parsedIni('raser.ini');
    const int = (key) => parseInt(ini.get('MUSIC', key), 10) || 0;
    const k = int('LAST') + 1;
    return ini.get('MUSIC', String(k >= 0 && k < int('COUNT') ? k : 0));
  }

  /** Everything one race reads: track files and archive members. etappe and car from game.ini. */
  async prepareRace(etappe, car, progress) {
    const want = this.list.filter((f) => new RegExp(`^etappe${etappe}\\.`, 'i').test(f.name) && !this.vfs.stat(f.name)?.data);
    let total = want.reduce((sum, f) => sum + f.size, 0);
    let done = 0;
    const tick = (bytes) => {
      done += bytes;
      if (progress) progress(done, total);
    };
    const jobs = want.map(async (f) => {
      this.vfs.add(f.name, await fetchBytes(url(f.name), undefined, { size: f.size }));
      tick(f.size);
    });
    const ranges = [];
    if (this.lists) {
      const add = (file, list) => {
        for (const [start, len] of list || []) ranges.push({ file, start, len });
      };
      // The 8-bit modes read PCX and low fonts where the others read TGA: tools/build-race-lists.mjs.
      const resolution = String(parseInt(this.vfs.parsedIni('raser.ini').get('PROGRAM', 'RESOLUTION'), 10));
      const soft = this.lists.soft && this.lists.soft[resolution];
      for (const [file, sets] of Object.entries(this.lists.files)) {
        const main = soft ? soft[file] : sets;
        add(file, main.common);
        add(file, main.etappe[etappe]);
        add(file, sets.car[car]);
        add(file, sets.pair[`${etappe}/${car}`]);
      }
      add('rcs.img', this.lists.music?.[this.raceMusic()]);
    } else {
      for (const [name, sf] of this.sparse) ranges.push({ file: name, start: 0, len: sf.size });
    }
    const todo = mergeRanges(ranges.filter((r) => !this.sparse.get(r.file).has(r.start, r.start + r.len)));
    total += todo.reduce((sum, r) => sum + r.len, 0);
    const queue = [...todo];
    const workers = Array.from({ length: 8 }, async () => {
      while (queue.length) {
        const r = queue.shift();
        const sf = this.sparse.get(r.file);
        sf.addSpan(r.start, await fetchPieces(sf.segments, r.start, r.len));
        tick(r.len);
      }
    });
    await Promise.all([...jobs, ...workers]);
    this.fetchLate();
    return { misses: 0 };
  }

  /** Sounds a race loads while running: fetched quietly so they are there when asked for. */
  async fetchLate() {
    if (!this.lists || this.lateStarted) return;
    this.lateStarted = true;
    for (const [file, list] of Object.entries(this.lists.late || {})) {
      const sf = this.sparse.get(file);
      // In pieces: a sound that arrived need not wait for the rest, or it costs a synchronous read.
      const queue = [];
      for (const [start, len] of list) {
        for (let p = start; p < start + len; p += LATE_PIECE) {
          const piece = Math.min(LATE_PIECE, start + len - p);
          if (!sf.has(p, p + piece)) queue.push([p, piece]);
        }
      }
      await Promise.all(Array.from({ length: 2 }, async () => {
        while (queue.length) {
          const [start, len] = queue.shift();
          try {
            sf.addSpan(start, await fetchPieces(sf.segments, start, len, { quiet: true }));
          } catch {
            // The next race tries again.
            this.lateStarted = false;
            return;
          }
        }
      }));
    }
  }
}
