// Keys and signatures: every number the pages quote and the figure draws. Elliptic-curve arithmetic is done on
// y² = x³ + 7 (secp256k1's equation) over the field of 43 elements, small enough to draw; every point, key, signature and
// recovered key is computed by ../crypto.js, never typed. Message hashes are SHA-256 reduced mod the group order, as
// ECDSA does. The real curve's constants (p, n) are quoted from SEC 2 and checked with BigInt here.
import { sha256, curve, mod, inv } from '../crypto.js';
export { sha256 };

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);
export const sweep = (u, lo, hi) => lo + (hi - lo) * (0.5 - 0.5 * Math.cos(2 * Math.PI * u));

export const RUN = { pair: 16, real: 20, field: 24, ecdsa: 24, reuse: 20, addr: 18, seed: 18 };
export const STILL = { pair: 11, real: 6, field: 14, ecdsa: 20, reuse: 16, addr: 15, seed: 14 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

// ---------- secp256k1, the real curve (SEC 2): checked here, quoted on the pages ----------
export const P256 = 2n ** 256n - 2n ** 32n - 977n;
export const N256 = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141n;
export const sci = (big, d = 3) => { const [m, e] = Number(big).toExponential(d).split('e+'); return `${m} × 10<sup>${e}</sup>`; };
export const N256_SCI = sci(N256);
export const KEY_BYTES = 32, PUB_COMPRESSED = 33, PUB_FULL = 65;

// ---------- the opener: a key pair, a signature, a check ----------
export const pairAt = t => { const u = t / RUN.pair; return { u, derive: ss(0.04, 0.2, u), sign: ss(0.26, 0.48, u), send: ss(0.5, 0.66, u), check: ss(0.7, 0.84, u), fade: gb(u, 0, 0.03, 0.95, 0.99) }; };

// ---------- 2.2 point addition on the real curve y² = x³ + 7 ----------
export const B = 7;
export const yOf = x => Math.sqrt(x * x * x + B);
export const XP = -1.5;                                  // P is fixed; Q slides along the upper branch
export const Q_RANGE = [-0.6, 2.8];
export function addReal([x1, y1], [x2, y2]) {
  const l = (y2 - y1) / (x2 - x1), x3 = l * l - x1 - x2, y3 = l * (x3 - x1) + y1;   // (x3, y3) is the third point on the line
  return { l, third: [x3, y3], sum: [x3, -y3] };
}
export const realAt = t => { const u = t / RUN.real, xq = sweep(u, Q_RANGE[0], Q_RANGE[1]); const P = [XP, yOf(XP)], Q = [xq, yOf(xq)]; return { u, P, Q, ...addReal(P, Q) }; };

// ---------- 2.3 the same equation over the field of 43 elements ----------
export const C = curve(43);
export const FP = C.p, NPTS = C.pts.length, ORDER = C.N;   // 30 points and the point at infinity: a group of 31
export const G = C.pts.find(p => p[0] > 0);               // the generator (2, 12); every point but O generates, as 31 is prime
export const GORD = C.order(G);
export const kG = k => C.mul(k, G);
export const MULTS = Array.from({ length: ORDER }, (_, k) => C.mul(k, G));   // 0·G (= O), 1·G, …, 30·G
export const PRIV = 9, PUB = kG(PRIV);
// the hops k·G for k = 1 … PRIV, then (2.3's point) brute force: how many tries until k·G = PUB
export const fieldAt = t => { const u = t / RUN.field; return { u, k: Math.min(PRIV, Math.max(0, Math.floor(ss(0.06, 0.7, u) * PRIV + 1e-9))), fade: gb(u, 0, 0.03, 0.95, 0.99) }; };
export const ptText = P => (P ? `(${P[0]}, ${P[1]})` : 'O');

// ---------- 2.4 ECDSA on the toy curve ----------
export const n = ORDER;
export const zOf = msg => Number(BigInt('0x' + sha256(msg)) % BigInt(n));   // the message hash, reduced mod n
export function sign(msg, d, k) {
  const z = zOf(msg), R = kG(k), r = mod(R[0], n), s = mod(inv(k, n) * (z + r * d), n);
  return { z, k, R, r, s };
}
export function verify(msg, Q, { r, s }) {
  const z = zOf(msg), w = inv(s, n), u1 = mod(z * w, n), u2 = mod(r * w, n), X = C.add(kG(u1), C.mul(u2, Q));
  return { z, w, u1, u2, X, ok: !!X && mod(X[0], n) === r };
}
export const MSG = "Alice paga a Bob 5";
export const NONCE = 7;
export const SIG = sign(MSG, PRIV, NONCE);
export const VER = verify(MSG, PUB, SIG);
export const FORGED = "Alice paga a Bob 50";
export const VER_FORGED = verify(FORGED, PUB, SIG);       // the same signature on a changed message
export const ECDSA_LINES = [
  ["clave privada", `d = ${PRIV}`], ["clave pública", `Q = d·G = ${ptText(PUB)}`], ["hash del mensaje", `z = ${SIG.z}`], ['nonce', `k = ${NONCE}`],
  ["R = k·G", ptText(SIG.R)], ["r = R.x mod n", `${SIG.r}`], ["s = k⁻¹(z + r·d) mod n", `${SIG.s}`],
  ["verificar: u₁ = z·s⁻¹, u₂ = r·s⁻¹", `${VER.u1}, ${VER.u2}`], ["X = u₁·G + u₂·Q", ptText(VER.X)], ["¿X.x mod n = r?", VER.ok ? `${mod(VER.X[0], n)} = ${SIG.r} ✓` : '✗']];
export const ecdsaAt = t => { const u = t / RUN.ecdsa; return { u, lines: Math.round(ss(0.04, 0.8, u) * ECDSA_LINES.length), fade: gb(u, 0, 0.03, 0.95, 0.99) }; };

// ---------- 2.5 the same nonce twice: the private key falls out ----------
export const MSG2 = "Alice paga a Carol 3";
export const SIG2 = sign(MSG2, PRIV, NONCE);
// k = (z₁ − z₂)/(s₁ − s₂), then d = (s₁·k − z₁)/r, all mod n
export const K_REC = mod((SIG.z - SIG2.z) * inv(SIG.s - SIG2.s, n), n);
export const D_REC = mod((SIG.s * K_REC - SIG.z) * inv(SIG.r, n), n);
export const REUSE_LINES = [
  ["firma 1", `r = ${SIG.r}, s₁ = ${SIG.s}, z₁ = ${SIG.z}`], ["firma 2", `r = ${SIG2.r}, s₂ = ${SIG2.s}, z₂ = ${SIG2.z}`],
  ["mismo r: mismo nonce", SIG.r === SIG2.r ? 'yes' : 'no'], ["k = (z₁ − z₂)/(s₁ − s₂)", `${K_REC}`], ["d = (s₁·k − z₁)/r", `${D_REC}`]];
export const reuseAt = t => { const u = t / RUN.reuse; return { u, lines: Math.round(ss(0.06, 0.75, u) * REUSE_LINES.length), fade: gb(u, 0, 0.03, 0.95, 0.99) }; };

// ---------- 2.6 from public key to address ----------
// [step, bytes out, what it is]; Bitcoin's legacy (P2PKH) address, then Ethereum's
export const BTC_STEPS = [["clave pública", PUB_COMPRESSED, "comprimida: prefijo 02/03 y x"], ['SHA-256', 32, 'hash'], ['RIPEMD-160', 20, "el hash de la clave pública"],
  ["+ byte de versión", 21, "0x00 para una dirección de mainnet"], ["+ suma de verificación", 25, "primeros 4 bytes de SHA-256(SHA-256(…))"], ['Base58', 34, "empieza con 1"]];
export const ETH_STEPS = [["clave pública", 64, "x e y, sin prefijo"], ['Keccak-256', 32, 'hash'], ["últimos 20 bytes", 20, "la dirección"], ["0x + hex", 42, 'characters']];
export const addrAt = t => { const u = t / RUN.addr; return { u, step: ss(0.05, 0.8, u) * (BTC_STEPS.length - 1), fade: gb(u, 0, 0.03, 0.95, 0.99) }; };

// ---------- 2.7 a recovery phrase: 128 random bits, a 4-bit checksum, 12 words of 11 bits ----------
export const ENT = 128, CS = ENT / 32, WORD_BITS = 11, WORDS = (ENT + CS) / WORD_BITS, WORDLIST = 2 ** WORD_BITS;
let seed = 20261114; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const ENT_BYTES = Uint8Array.from({ length: ENT / 8 }, () => Math.floor(rand() * 256));   // a fixed example, not a wallet's
export const ENT_HEX = [...ENT_BYTES].map(b => b.toString(16).padStart(2, '0')).join('');
export const CHECK_BITS = parseInt(sha256(ENT_BYTES).slice(0, 1), 16).toString(2).padStart(CS, '0');
export const ALL_BITS = [...ENT_BYTES].map(b => b.toString(2).padStart(8, '0')).join('') + CHECK_BITS;
export const WORD_IDX = Array.from({ length: WORDS }, (_, i) => parseInt(ALL_BITS.slice(i * WORD_BITS, (i + 1) * WORD_BITS), 2));
export const seedAt = t => { const u = t / RUN.seed; return { u, words: Math.round(ss(0.1, 0.8, u) * WORDS), fade: gb(u, 0, 0.03, 0.95, 0.99) }; };
