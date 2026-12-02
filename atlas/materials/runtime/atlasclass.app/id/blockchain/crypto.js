// Blockchain kit: the real cryptography every chapter quotes and draws, small enough to run in the page (and in node,
// for the practice checks). SHA-256 (FIPS 180-4) over UTF-8 text or bytes, hex and bit helpers, a toy proof-of-work
// search, Merkle roots, and arithmetic on small elliptic curves y² = x³ + 7 (mod p), secp256k1's equation over a
// field small enough to draw. Every digest the book shows is computed here, never typed.

const K = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3,
  0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
  0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,
  0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
export const H0 = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
export const ROUNDS = 64, BLOCK_BITS = 512, DIGEST_BITS = 256, WORD_BITS = 32;
const rotr = (x, n) => (x >>> n) | (x << (32 - n));
export const utf8 = s => typeof s === 'string' ? new TextEncoder().encode(s) : s;
// the message padded to whole 512-bit blocks: a 1 bit, zeros, then the length in bits as 64 bits
export function pad(bytes) {
  const n = bytes.length, total = Math.ceil((n + 9) / 64) * 64, out = new Uint8Array(total);
  out.set(bytes); out[n] = 0x80;
  const bits = n * 8; for (let i = 0; i < 8; i++) out[total - 1 - i] = Math.floor(bits / 2 ** (8 * i)) & 0xff;
  return out;
}
export const blocksOf = s => pad(utf8(s)).length / 64;
// the compression function on one 64-byte block from the chaining value h (8 words): returns the next chaining value
export function compress(h, blk) {
  const w = new Array(64);
  for (let i = 0; i < 16; i++) w[i] = (blk[4 * i] << 24 | blk[4 * i + 1] << 16 | blk[4 * i + 2] << 8 | blk[4 * i + 3]) >>> 0;
  for (let i = 16; i < 64; i++) {
    const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3), s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
    w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
  }
  let [a, b, c, d, e, f, g, hh] = h;
  for (let i = 0; i < 64; i++) {
    const t1 = (hh + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) >>> 0;
    const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) >>> 0;
    hh = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
  }
  return [a, b, c, d, e, f, g, hh].map((x, i) => (x + h[i]) >>> 0);
}
const hexW = ws => ws.map(x => x.toString(16).padStart(8, '0')).join('');
// every chaining value, from H0 to the digest (one more than the number of blocks)
export function chainOf(s) {
  const p = pad(utf8(s)), hs = [H0];
  for (let i = 0; i < p.length; i += 64) hs.push(compress(hs.at(-1), p.subarray(i, i + 64)));
  return hs.map(hexW);
}
export const sha256 = s => chainOf(s).at(-1);
// SHA-256 of raw bytes given as hex (for hashing a digest again, as Bitcoin does)
export const fromHex = h => Uint8Array.from(h.match(/../g).map(x => parseInt(x, 16)));
export const sha256hex = h => sha256(fromHex(h));

// ---------- bits ----------
export const bitsOf = hex => [...hex].map(c => parseInt(c, 16).toString(2).padStart(4, '0')).join('');
export const bitDiff = (a, b) => { const x = bitsOf(a), y = bitsOf(b); let n = 0; for (let i = 0; i < x.length; i++) n += x[i] !== y[i]; return n; };
export const leadingZeros = hex => hex.match(/^0*/)[0].length;   // hex digits
export const short = (hex, n = 8) => `${hex.slice(0, n)}…${hex.slice(-4)}`;

// ---------- a toy proof of work: the first nonce whose SHA-256 of `${data}${nonce}` starts with `zeros` hex zeros ----------
export function mine(data, zeros, from = 0) {
  const want = '0'.repeat(zeros);
  for (let n = from; ; n++) { const h = sha256(`${data}${n}`); if (h.startsWith(want)) return { nonce: n, hash: h, tries: n - from + 1 }; }
}

// ---------- Merkle trees: pairs hashed upward (an odd one out is paired with itself, as in Bitcoin) ----------
export function merkleLevels(leaves) {
  const L = [leaves.map(x => sha256(x))];
  while (L.at(-1).length > 1) {
    const a = L.at(-1), up = [];
    for (let i = 0; i < a.length; i += 2) up.push(sha256(a[i] + (a[i + 1] ?? a[i])));
    L.push(up);
  }
  return L;
}
// the sibling hashes from leaf i to the root: [hash, 'L' | 'R'] (which side the sibling sits on)
export const merkleProof = (L, i) => L.slice(0, -1).map((lv, d) => { const j = i >> d, s = j ^ 1; return [lv[s] ?? lv[j], s < j ? 'L' : 'R']; });
export const merkleVerify = (leaf, proof, root) => proof.reduce((h, [s, side]) => sha256(side === 'L' ? s + h : h + s), sha256(leaf)) === root;

// ---------- small elliptic curves y² = x³ + 7 (mod p) ----------
export const mod = (a, m) => ((a % m) + m) % m;
export function inv(a, m) {   // extended Euclid; m prime
  let [r0, r1, s0, s1] = [mod(a, m), m, 1, 0];
  while (r1) { const q = Math.floor(r0 / r1); [r0, r1] = [r1, r0 - q * r1]; [s0, s1] = [s1, s0 - q * s1]; }
  return mod(s0, m);
}
// a curve: its points (null is the point at infinity, the identity), addition and scalar multiplication
export function curve(p, b = 7) {
  const on = ([x, y]) => mod(y * y - x * x * x - b, p) === 0;
  const pts = []; for (let x = 0; x < p; x++) for (let y = 0; y < p; y++) if (on([x, y])) pts.push([x, y]);
  const eq = (P, Q) => P && Q && P[0] === Q[0] && P[1] === Q[1];
  function add(P, Q) {
    if (!P) return Q; if (!Q) return P;
    if (P[0] === Q[0] && mod(P[1] + Q[1], p) === 0) return null;
    const l = eq(P, Q) ? mod(3 * P[0] * P[0] * inv(2 * P[1], p), p) : mod((Q[1] - P[1]) * inv(Q[0] - P[0], p), p);
    const x = mod(l * l - P[0] - Q[0], p);
    return [x, mod(l * (P[0] - x) - P[1], p)];
  }
  const mul = (k, P) => { let R = null, A = P; for (; k > 0; k >>= 1) { if (k & 1) R = add(R, A); A = add(A, A); } return R; };
  const order = P => { let n = 1, R = P; while (R) { R = add(R, P); n++; } return n; };
  return { p, b, pts, on, add, mul, order, eq, N: pts.length + 1 };
}
