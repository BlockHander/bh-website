// Second-order linear equations model: every equation, solution and number in the chapter comes from here.
// Pure functions of the clock, no three.js.

// ---------- the clock (as in chapter 1) ----------
export const RUN = 12;
export const frac = (c, p = RUN) => (((c % p) + p) % p) / p;
export const sweep = (c, a, b, p = RUN) => a + (b - a) * (1 - Math.cos(2 * Math.PI * c / p)) / 2;
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const STILL = { spring: 5, real: 9, complex: 9, repeated: 4, basis: 2, damping: 9 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const grow = (c, end) => end * smooth(frac(c) / 0.8);

// ---------- my″ + cy′ + ky = 0, y(0) = y0, y′(0) = v0, solved by the characteristic equation mr² + cr + k = 0 ----------
// returns { y, dy, kind, roots } (roots as [re, im] pairs)
export function solve2(m, c, k, y0, v0) {
  const D = c * c - 4 * m * k, a = -c / (2 * m);
  if (D > 1e-12) {
    const s = Math.sqrt(D) / (2 * m), r1 = a + s, r2 = a - s, B = (v0 - r1 * y0) / (r2 - r1), A = y0 - B;
    return { kind: 'over', roots: [[r1, 0], [r2, 0]], A, B, y: t => A * Math.exp(r1 * t) + B * Math.exp(r2 * t), dy: t => A * r1 * Math.exp(r1 * t) + B * r2 * Math.exp(r2 * t) };
  }
  if (D < -1e-12) {
    const w = Math.sqrt(-D) / (2 * m), A = y0, B = (v0 - a * y0) / w;
    return { kind: 'under', roots: [[a, w], [a, -w]], A, B, w, y: t => Math.exp(a * t) * (A * Math.cos(w * t) + B * Math.sin(w * t)),
      dy: t => Math.exp(a * t) * ((a * A + w * B) * Math.cos(w * t) + (a * B - w * A) * Math.sin(w * t)) };
  }
  const A = y0, B = v0 - a * y0;
  return { kind: 'critical', roots: [[a, 0], [a, 0]], A, B, y: t => (A + B * t) * Math.exp(a * t), dy: t => (B + a * (A + B * t)) * Math.exp(a * t) };
}

// ---------- opener and 3.1 · a mass on a spring ----------
export const MS = 1, KS = 4, CS = 0.5;                            // kg, N/m, N·s/m
export const SPRING = solve2(MS, CS, KS, 1, 0);
export const SPRING_T = 12;

// ---------- 3.2 · distinct real roots: y″ + 5y′ + 6y = 0, y(0) = 1, y′(0) = 0 ----------
export const REAL = solve2(1, 5, 6, 1, 0);                       // r = −2, −3: y = 3e^(−2t) − 2e^(−3t)
export const REAL_T = 4;

// ---------- 3.3 · complex roots: y″ + 2y′ + 5y = 0, y(0) = 1, y′(0) = 0 ----------
export const CPX = solve2(1, 2, 5, 1, 0);                        // r = −1 ± 2i: y = e^(−t)(cos 2t + ½ sin 2t)
export const CPX_T = 5;
export const CPX_AMP = Math.hypot(CPX.A, CPX.B);                  // √5/2: the envelope ±(√5/2)e^(−t)

// ---------- 3.4 · a repeated root: y″ + 4y′ + 4y = 0 ----------
export const REP = solve2(1, 4, 4, 1, 0);                        // r = −2 twice: y = (1 + 2t)e^(−2t)
export const repFamily = b => t => (1 + b * t) * Math.exp(-2 * t);   // y(0) = 1, y′(0) = b − 2
export const repB = c => sweep(c, -3, 6);
export const REP_T = 4;

// ---------- 3.5 · superposition: y″ + 4y = 0, y = c₁ cos 2t + c₂ sin 2t = R cos(2t − δ) ----------
export const W0 = 2;
export const basis = c => { const th = 2 * Math.PI * frac(c); return [1.2 * Math.cos(th), 0.8 * Math.sin(th)]; };   // (c₁, c₂) round an ellipse
export const comb = (c1, c2) => t => c1 * Math.cos(W0 * t) + c2 * Math.sin(W0 * t);
export const WRONSK = W0;                                         // W[cos 2t, sin 2t] = 2
export const EX5 = [3, 4], EX5_R = 5, EX5_D = Math.atan2(4, 3);   // 3 cos 2t + 4 sin 2t = 5 cos(2t − 0.927)
export const BASIS_T = 2 * Math.PI;

// ---------- 3.6 · three dampings of m = 1, k = 4 from y(0) = 1, y′(0) = 0 ----------
export const DAMP = [['under', 1], ['critical', 4], ['over', 6]].map(([name, c]) => ({ name, c, ...solve2(1, c, 4, 1, 0) }));
export const C_CRIT = 2 * Math.sqrt(1 * 4);                       // c² = 4mk
export const DAMP_T = 8;
