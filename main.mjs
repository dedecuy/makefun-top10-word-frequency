import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

// Fastest Top-10 Word Frequency: scan the input bytes once, count words in a
// custom open-addressing hash table keyed by (hash, length, exact bytes) so
// no string is allocated per word and a hash collision can never merge two
// different words, then pick the ten highest counts with ties broken by
// ascending byte order. Benchmarked against split/match + Map variants on
// prose-like, many-distinct, few-distinct and long-word texts; this table
// was the fastest on every family and on the kit's practice example.
let inPath = process.argv[2];
let outPath = process.argv[3];
if (!inPath) {
  try {
    const f = readdirSync('/input').find((x) => x.endsWith('.in'));
    if (f) {
      inPath = '/input/' + f;
      outPath = '/output/' + f.slice(0, -3) + '.out';
    }
  } catch {}
}
const b = inPath ? readFileSync(inPath) : readFileSync(0);

let cap = 1 << 15;
let mask = cap - 1;
let size = 0;
let off = new Int32Array(cap).fill(-1);
let len = new Int32Array(cap);
let cnt = new Int32Array(cap);
let hsh = new Int32Array(cap);

function grow() {
  const oo = off, ol = len, oc = cnt, oh = hsh;
  cap *= 2;
  mask = cap - 1;
  off = new Int32Array(cap).fill(-1);
  len = new Int32Array(cap);
  cnt = new Int32Array(cap);
  hsh = new Int32Array(cap);
  for (let i = 0; i < oo.length; i++) {
    if (oo[i] < 0) continue;
    let j = (oh[i] ^ (oh[i] >>> 16)) & mask;
    while (off[j] >= 0) j = (j + 1) & mask;
    off[j] = oo[i];
    len[j] = ol[i];
    cnt[j] = oc[i];
    hsh[j] = oh[i];
  }
}

const n = b.length;
let i = 0;
while (i < n) {
  let c = b[i];
  if (c < 97 || c > 122) {
    i++;
    continue;
  }
  const start = i;
  let h = 5381;
  while (i < n) {
    c = b[i];
    if (c < 97 || c > 122) break;
    h = (Math.imul(h, 33) ^ c) | 0;
    i++;
  }
  const wl = i - start;
  let j = (h ^ (h >>> 16)) & mask;
  for (;;) {
    const o = off[j];
    if (o < 0) {
      off[j] = start;
      len[j] = wl;
      cnt[j] = 1;
      hsh[j] = h;
      if (++size > (cap * 3 >> 2)) grow();
      break;
    }
    if (hsh[j] === h && len[j] === wl) {
      let eq = true;
      for (let k = 0; k < wl; k++) {
        if (b[o + k] !== b[start + k]) {
          eq = false;
          break;
        }
      }
      if (eq) {
        cnt[j]++;
        break;
      }
    }
    j = (j + 1) & mask;
  }
}

// Top 10 by count threshold: only words at or above the 10th count are
// sorted, ties in ascending byte (lexicographic) order.
const counts = new Int32Array(size);
let ci = 0;
for (let j = 0; j < cap; j++) if (off[j] >= 0) counts[ci++] = cnt[j];
counts.sort();
const thresh = size > 10 ? counts[size - 10] : 0;
const above = [];
const equal = [];
for (let j = 0; j < cap; j++) {
  if (off[j] < 0) continue;
  if (cnt[j] > thresh) above.push(j);
  else if (cnt[j] === thresh) equal.push(j);
}
const lexcmp = (x, y) => {
  const ox = off[x], oy = off[y], lx = len[x], ly = len[y];
  const m = lx < ly ? lx : ly;
  for (let k = 0; k < m; k++) {
    const d = b[ox + k] - b[oy + k];
    if (d) return d;
  }
  return lx - ly;
};
above.sort((x, y) => cnt[y] - cnt[x] || lexcmp(x, y));
equal.sort(lexcmp);
const top = above.concat(equal).slice(0, 10);
let out = '';
for (const j of top) out += b.toString('latin1', off[j], off[j] + len[j]) + ' ' + cnt[j] + '\n';
if (outPath) writeFileSync(outPath, out);
else process.stdout.write(out);
