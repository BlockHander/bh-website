// Values, names and types: every program the pages quote comes from programs.js, run in real Python (traces.js), so no
// output is typed by hand. What the special figures draw (the number line of floor division, the floats near 0.3, the
// characters of a string) is computed here, and problems/pyvalues.check.mjs holds each against Python's own answer.
// Each scene reads one clock (seconds) through U(s, key), its place in its loop.
import { TRACES } from './traces.js';
import { frac, ss, loopU, runFor } from '../run.js';
export { frac, ss, smooth, gb, stepAt, shown, traceAt } from '../run.js';
export const T = TRACES;

export const RUN = { names: runFor(T.names, 1.5), crash: runFor(T.crash, 1.6), types: runFor(T.types, 1.3), floor: 20, floats: 18, tiles: 20, input: runFor(T.input, 1.4), format: runFor(T.format, 1.3) };
export const STILL = { names: RUN.names * 0.8, crash: RUN.crash * 0.84, types: RUN.types * 0.8, floor: 8.5, floats: 13.5, tiles: 9.5, input: RUN.input * 0.8, format: RUN.format * 0.84 };
export const U = loopU(RUN, STILL);

// ---------- 1.3 floor division and remainder on the number line: a // b counts whole hops of b, always rounding down ----------
export const fdiv = (a, b) => Math.floor(a / b);            // Python's //: the floor of the quotient, toward −∞
export const fmod = (a, b) => a - b * fdiv(a, b);           // Python's %: what is left, with the sign of b
export const FLOOR = { b: 5, cases: [17, -17] };
FLOOR.rows = FLOOR.cases.map(a => ({ a, q: fdiv(a, FLOOR.b), r: fmod(a, FLOOR.b) }));
FLOOR.trunc = Math.trunc(-17 / FLOOR.b);                    // what truncating toward zero would give (Java, C): −3
// the loop: the first half hops out to 17, the second to −17; each hop lands at u, the remainder after
export function floorAt(u) {
  const half = Math.min(1, Math.floor(u * 2)), v = frac(u * 2), R = FLOOR.rows[half], n = Math.abs(R.q);
  const t = ss(0.06, 0.6, v) * n;                           // hops done so far (fractional while one is in the air)
  return { half, R, hops: t, n, rem: ss(0.64, 0.78, v), show: 1 - ss(0.93, 0.99, v) };
}

// ---------- 1.4 the floats near 0.3: each double is a binary fraction; the ones near 0.3 are 2⁻⁵⁴ apart ----------
const bits = x => { const d = new DataView(new ArrayBuffer(8)); d.setFloat64(0, x); return d.getBigUint64(0); };
const fromBits = b => { const d = new DataView(new ArrayBuffer(8)); d.setBigUint64(0, b); return d.getFloat64(0); };
export const nextUp = x => fromBits(bits(x) + 1n), nextDown = x => fromBits(bits(x) - 1n);
// a positive double's exact value as a decimal, cut to `digits` places (every double is a whole number over a power of 2)
export function exact(x, digits = 30) {
  const b = bits(x), e = Number((b >> 52n) & 0x7ffn) - 1075, m = (b & ((1n << 52n) - 1n)) | (1n << 52n);
  const num = e >= 0 ? m << BigInt(e) : m, den = e >= 0 ? 1n : 1n << BigInt(-e), whole = num / den;
  const fr = ((num % den) * 10n ** BigInt(digits)) / den;
  return `${whole}.${fr.toString().padStart(digits, '0')}`;
}
export const FL = { a: 0.1, b: 0.2, near: 0.3 };
FL.sum = FL.a + FL.b;                                       // the double that 0.1 + 0.2 rounds to
FL.grid = [nextDown(FL.near), FL.near, FL.sum, nextUp(FL.sum)];
FL.gap = FL.sum - FL.near;                                  // one step of the grid here: 2⁻⁵⁴
FL.gapExp = Math.log2(FL.gap);
FL.isNext = nextUp(FL.near) === FL.sum;
// where the real number 0.3 sits between the double 0.3 is stored as (0) and the next one up (1), from their exact values
const big = x => BigInt(exact(x, 40).replace('.', ''));       // the double × 10⁴⁰, exactly
FL.truthAt = Number((3n * 10n ** 39n - big(FL.near)) * 10000n / (big(FL.sum) - big(FL.near))) / 10000;
// the loop: 0.1 and 0.2 drawn, added, then the magnifier opens on where the sum lands
export function floatsAt(u) { return { a: ss(0.04, 0.16, u), b: ss(0.16, 0.28, u), add: ss(0.3, 0.46, u), zoom: ss(0.5, 0.66, u), mark: ss(0.68, 0.8, u), show: 1 - ss(0.93, 0.99, u) }; }

// ---------- 1.5 a string's characters, indexed from the front (0 …) and from the back (−1 …) ----------
export const WORD = "Python";
export const idx = i => WORD.at(i);
// the lookups the figure walks through, then the one assignment Python refuses
export const LOOKS = [{ code: 'word[0]', i: 0 }, { code: 'word[-1]', i: -1 }, { code: 'word[2]', i: 2 }, { code: 'word[5]', i: 5 }, { code: 'len(word)', len: true }, { code: "word[0] = \"J\"", set: 'J' }];
LOOKS.forEach(L => { L.res = L.len ? String(WORD.length) : L.set ? 'TypeError' : `'${idx(L.i)}'`; L.at = L.len ? null : L.set ? 0 : (L.i + WORD.length) % WORD.length; });
export function tilesAt(u) { const t = u * LOOKS.length, i = Math.min(LOOKS.length - 1, Math.floor(t)), v = frac(t); return { i, L: LOOKS[i], v, on: ss(0.08, 0.3, v) - ss(0.85, 0.97, v) }; }
