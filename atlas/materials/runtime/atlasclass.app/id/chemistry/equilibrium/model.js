// Equilibrium model: every number the pages quote and the figure draws. Pure functions and tables made once at load;
// each scene of the figure reads one clock (seconds) through loop() below.
const TAU = 2 * Math.PI;

// a run of `run` seconds, held at its end for `rest` seconds, then started again: the clock within the run
export const loop = (c, run, rest) => Math.min(c % (run + rest), run);
// 0 → 1 smoothly over [a, b]
export const smooth = (a, b, x) => { const u = Math.min(Math.max((x - a) / (b - a), 0), 1); return u * u * (3 - 2 * u); };
// a seeded random number generator, so the figure is the same on every load
export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
// y′ = f(y) integrated by RK4 from y0 over [0, T]; returns t → y (linear between steps)
export function tabulate(f, y0, T, dt = 0.005) {
  const n = Math.ceil(T / dt), ys = [y0.slice()];
  let y = y0.slice();
  const add = (a, b, h) => a.map((v, i) => v + h * b[i]);
  for (let k = 0; k < n; k++) {
    const k1 = f(y), k2 = f(add(y, k1, dt / 2)), k3 = f(add(y, k2, dt / 2)), k4 = f(add(y, k3, dt));
    y = y.map((v, i) => v + dt / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
    ys.push(y);
  }
  return t => { const u = Math.min(Math.max(t / dt, 0), n), i = Math.min(Math.floor(u), n - 1), w = u - i; return ys[i].map((v, j) => v + (ys[i + 1][j] - v) * w); };
}
const sig = (x, n = 3) => +x.toPrecision(n);

// ---------- opener, 7.1, 7.2, 7.3: A ⇌ B, first order both ways ----------
// forward rate kf[A], reverse rate kr[B] (M/s); K = kf/kr
export const AB = { kf: 0.30, kr: 0.10, run: 18, rest: 2.5, N: 40, total: 1.0 };
export const K_AB = +(AB.kf / AB.kr).toFixed(9);                                  // 3
export function abConc(a0, b0, t) {
  const k = AB.kf + AB.kr, tot = a0 + b0, aE = tot * AB.kr / k, a = aE + (a0 - aE) * Math.exp(-k * t);
  return [a, tot - a];
}
export const rateF = a => AB.kf * a, rateR = b => AB.kr * b;
export const AB_EQ = abConc(AB.total, 0, Infinity);                   // [0.25, 0.75]
export const RATE_EQ = rateF(AB_EQ[0]);                               // 0.075 M/s both ways
export const boxT = c => loop(c, AB.run, AB.rest);
// the box: N molecules, all A at t = 0; each flips A → B with probability kf·dt and B → A with kr·dt
export const FLIPS = (() => {
  const r = rng(7), dt = 0.02, out = [];
  for (let i = 0; i < AB.N; i++) {
    const f = []; let b = false;
    for (let t = 0; t < AB.run; t += dt) if (r() < (b ? AB.kr : AB.kf) * dt) { b = !b; f.push(t); }
    out.push(f);
  }
  return out;
})();
export const isB = (i, t) => { let n = 0; for (const x of FLIPS[i]) { if (x > t) break; n++; } return n % 2 === 1; };
export const countB = t => FLIPS.reduce((s, _, i) => s + isB(i, t), 0);
// 7.2: two runs of the same reaction, from opposite sides
export const DIR = { run: 12, rest: 2.5, starts: [[0.95, 0.05], [0.05, 0.95]] };
export const dirT = c => loop(c, DIR.run, DIR.rest);
export const Qab = ([a, b]) => b / a;

// ---------- 7.4, 7.7: H₂(g) + I₂(g) ⇌ 2HI(g), Kc = 54.3 at 430 °C ----------
export const HI = { K: 54.3, kf: 20, run: 10, rest: 2.5, exps: [[0.100, 0.100, 0], [0.200, 0.100, 0], [0, 0, 0.150]] };
// the extent ξ at equilibrium: (c + 2ξ)² = K(h − ξ)(i − ξ), the root that keeps every concentration positive
export function hiEq([h, i, c]) {
  const K = HI.K, A = 4 - K, B = 4 * c + K * (h + i), C = c * c - K * h * i, d = Math.sqrt(B * B - 4 * A * C);
  const x = [(-B + d) / (2 * A), (-B - d) / (2 * A)].find(x => h - x >= -1e-12 && i - x >= -1e-12 && c + 2 * x >= -1e-12);
  return [h - x, i - x, c + 2 * x];
}
export const HI_EQ = HI.exps.map(hiEq);
export const HI_TABLE = HI_EQ.map(r => r.map(v => sig(v)));            // what a student would be given, 3 s.f.
export const kFrom = ([h, i, c]) => c * c / (h * i);
export const HI_RUNS = HI.exps.map(e => {
  const [h, i, c] = e, kr = HI.kf / HI.K;
  const x = tabulate(([x]) => [HI.kf * (h - x) * (i - x) - kr * (c + 2 * x) ** 2], [0], HI.run);
  return t => { const [xi] = x(t); return [h - xi, i - xi, c + 2 * xi]; };
});
export const hiT = c => loop(c, HI.run, HI.rest);
// 7.7: experiment 1 by ICE. Equal starts make both sides perfect squares: 2x/(0.100 − x) = √K
export const ICE = { h: HI.exps[0][0], rootK: Math.sqrt(HI.K) };
ICE.x = ICE.h * ICE.rootK / (2 + ICE.rootK);
// 7.7: a small K, N₂O₄(g) ⇌ 2NO₂(g) with Kc = 4.6 × 10⁻³ from 1.00 M N₂O₄: 4x²/(1.00 − x) ≈ 4x²/1.00
export const SMALL = { K: 4.6e-3, n0: 1.00 };
SMALL.xApprox = Math.sqrt(SMALL.K * SMALL.n0 / 4);
SMALL.xExact = (-SMALL.K + Math.sqrt(SMALL.K ** 2 + 16 * SMALL.K * SMALL.n0)) / 8;
SMALL.pct = 100 * SMALL.xApprox / SMALL.n0;

// ---------- 7.5: three boxes of A ⇌ B with K = 9, 1, 1/9 ----------
export const MAG = { Ks: [9, 1, 1 / 9], N: 30, period: 24, swaps: 9 };
export const magB = K => Math.round(MAG.N * K / (1 + K));             // 27, 15, 3 molecules of B
// dynamic: every so often one A becomes B and, at the same moment, one B becomes A, so the counts never change
export const MAG_SWAPS = MAG.Ks.map((K, k) => {
  const r = rng(11 + k), nb = magB(K), st = Array.from({ length: MAG.N }, (_, i) => i < nb), ev = [];
  for (let s = 0; s < MAG.swaps; s++) {
    const t = (s + 0.5) * MAG.period / MAG.swaps;
    const bs = st.flatMap((b, i) => b ? [i] : []), as = st.flatMap((b, i) => b ? [] : [i]);
    if (!bs.length || !as.length) continue;
    const i = as[Math.floor(r() * as.length)], j = bs[Math.floor(r() * bs.length)];
    st[i] = true; st[j] = false; ev.push([t, i, j]);
  }
  return { nb, ev };
});
export function magState(k, i, c) {
  const { nb, ev } = MAG_SWAPS[k], t = c % MAG.period;
  let b = i < nb;
  for (const [te, a, z] of ev) { if (te > t) break; if (a === i) b = true; if (z === i) b = false; }
  return b;
}
export const magFlash = (k, i, c) => { const t = c % MAG.period; for (const [te, a, z] of MAG_SWAPS[k].ev) if ((a === i || z === i) && t >= te && t < te + 0.8) return 1 - (t - te) / 0.8; return 0; };

// ---------- 7.6: combining equilibria, on a log scale ----------
export const PROPS = { K1: 4.0e2, K2: 5.0e-4, n: 2, phase: 5 };       // (1) A ⇌ B, (2) B ⇌ C
export const K_SUM = PROPS.K1 * PROPS.K2;                             // A ⇌ C
export const K_REV = 1 / PROPS.K1;                                    // B ⇌ A
export const K_POW = PROPS.K1 ** PROPS.n;                             // 2A ⇌ 2B
export const propPhase = c => Math.floor(c / PROPS.phase) % 3;        // 0 add, 1 reverse, 2 multiply
export const propU = c => smooth(0.4, 2.2, c % PROPS.phase);          // how far the current change has gone

// ---------- 7.8: A₂ + B₂ ⇌ 2AB in a closed box, counted molecule by molecule ----------
export const PART = { boxes: [[6, 6, 0], [3, 3, 6], [2, 2, 8]], period: 20 };   // [A₂, B₂, AB]
export const qPart = ([a, b, ab]) => ab * ab / (a * b);               // Δn = 0: the volume cancels
export const K_PART = qPart(PART.boxes[1]);                           // 4

// ---------- 7.9, 7.10: N₂O₄(g) ⇌ 2NO₂(g), ΔH° = +57.2 kJ/mol, three stresses in turn ----------
export const NO = { K1: 0.20, K2: 0.60, kf: 0.1, start: [0.45, 0.30], add: 0.30, run: 27, rest: 2.5, at: { add: 3, vol: 11, heat: 19 } };
// from [N₂O₄] = n, [NO₂] = d, the shift x toward N₂O₄ that restores (d − 2x)² = K(n + x)  (negative: toward NO₂)
export function noShift(n, d, K) {
  const b = 4 * d + K, c = d * d - K * n;
  return (b - Math.sqrt(b * b - 16 * c)) / 8;
}
const settle = ([n, d], K) => { const x = noShift(n, d, K); return [n + x, d - 2 * x]; };
export const NO_STEPS = (() => {
  const s0 = NO.start, s1in = [s0[0], s0[1] + NO.add], s1 = settle(s1in, NO.K1);
  const s2in = [2 * s1[0], 2 * s1[1]], s2 = settle(s2in, NO.K1), s3 = settle(s2, NO.K2);
  return { s0, s1in, s1, s2in, s2, s3 };
})();
const noRun = (() => {
  const { at } = NO, pieces = [];
  const piece = (t0, t1, y0, K) => { const kr = NO.kf / K; const f = tabulate(([n, d]) => { const r = NO.kf * n - kr * d * d; return [-r, 2 * r]; }, y0, t1 - t0); pieces.push({ t0, t1, f, K }); return f(t1 - t0); };
  let y = piece(0, at.add, NO.start, NO.K1);
  y = piece(at.add, at.vol, [y[0], y[1] + NO.add], NO.K1);
  y = piece(at.vol, at.heat, [2 * y[0], 2 * y[1]], NO.K1);
  piece(at.heat, NO.run, y, NO.K2);
  return pieces;
})();
// [N₂O₄], [NO₂] and K at time t of the run
export function noAt(t) {
  const p = noRun.find(p => t < p.t1) || noRun.at(-1);
  const [n, d] = p.f(Math.min(t, p.t1) - p.t0);
  return [n, d, p.K];
}
export const Qno = (n, d) => d * d / n;
export const noT = c => loop(c, NO.run, NO.rest);

// ---------- 7.11, 7.12: AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq), Ksp = 1.8 × 10⁻¹⁰ at 25 °C ----------
export const KSP = { AgCl: 1.8e-10, Ag2CrO4: 1.1e-12, NaCl: 0.10 };
export const S_AGCL = Math.sqrt(KSP.AgCl);                            // 1.34 × 10⁻⁵ M
export const S_AG2CRO4 = Math.cbrt(KSP.Ag2CrO4 / 4);                  // 6.50 × 10⁻⁵ M: (2s)²s = 4s³
export const S_COMMON = KSP.AgCl / KSP.NaCl;                          // 1.8 × 10⁻⁹ M in 0.10 M NaCl (s ≪ 0.10)
// the beakers: one period for every ion's wander, so the motion loops
export const SAT = { period: 30 };
export const wave = (c, n, ph = 0) => Math.sin(TAU * n * c / SAT.period + ph);
// one traveller's cycle: seated in the crystal for the first part of each turn, then out in the water and back
export const away = (c, per, ph) => { const u = ((c / per + ph) % 1 + 1) % 1; return smooth(0.18, 0.32, u) * (1 - smooth(0.78, 0.92, u)); };

// ---------- worked numbers the pages quote ----------
export const KP_EX = { pNO2: 0.24, pN2O4: 0.36 };                    // 7.4: a flask of N₂O₄ and NO₂ at equilibrium, atm
KP_EX.Kp = KP_EX.pNO2 ** 2 / KP_EX.pN2O4;
// 7.5: K at 25 °C from ΔG° (kJ per mole of reaction as written): K = e^(−ΔG°/RT)
export const R_GAS = 8.314, T25 = 298.15;
export const BIG = [
  { eq: "2H<sub>2</sub>(g) + O<sub>2</sub>(g) ⇌ 2H<sub>2</sub>O(g)", dG: -457.2 },
  { eq: "N<sub>2</sub>(g) + O<sub>2</sub>(g) ⇌ 2NO(g)", dG: 173.2 },
].map(r => ({ ...r, log10K: -r.dG * 1000 / (R_GAS * T25) / Math.LN10 }));
export const COMMON_RATIO = S_AGCL / S_COMMON;                        // how many times less soluble in 0.10 M NaCl
