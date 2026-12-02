// Trigonometric and polar functions model: every function drawn and every number printed in the chapter comes from here.
// Pure functions, no three.js (the question bank may import this too).
export const PI = Math.PI, TAU = 2 * Math.PI;

// ---------- the clock ----------
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const k = Math.min(Math.max((u - a) / (b - a), 0), 1); return k * k * (3 - 2 * k); };
// a smooth back-and-forth from a to b and back, once per p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a whole turn, once per run: closes on itself
export const turn = (c, run) => TAU * frac(c / run);
// fade at both ends of a run u ∈ [0, 1], for a point that must jump back to its start
export const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
// seconds per loop, per scene
export const RUN = { open: 12, per: 14, rad: 14, val: 16, graph: 16, sinu: 14, trans: 18, model: 16, tan: 12, inv: 12, eqn: 14, recip: 16, ident: 12, coord: 16, rose: 16, prate: 16 };

// a multiple of π as it is written: 3π/4, −π/2, 2π
export function piStr(v) {
  for (const d of [1, 2, 3, 4, 6, 12]) {
    const n = Math.round(v / PI * d);
    if (Math.abs(n * PI / d - v) > 1e-9) continue;
    if (n === 0) return '0';
    const s = n < 0 ? '−' : '', a = Math.abs(n), top = a === 1 ? 'π' : `${a}π`;
    return d === 1 ? s + top : `${s}${top}/${d}`;
  }
  return (v < 0 ? '−' : '') + Math.abs(v).toFixed(2);
}

// ---------- opener: a point turning on the unit circle, and the sine of its angle ----------
export const unitPt = th => [Math.cos(th), Math.sin(th)];

// ---------- 3.1 periodic phenomena: g(x) = 2 sin(πx/2) + sin(πx), period 4 ----------
export const PER = { P: 4, X0: -4, X1: 4 };
export const g1 = x => 2 * Math.sin(PI * x / 2) + Math.sin(PI * x);
export const G1MAX = 3 * Math.sqrt(3) / 2, G1MAX_X = 2 / 3;     // g′ = 0 where cos(πx/2) = 1/2

// ---------- 3.2 radians: a ray at angle θ, on circles of radius 1 and R ----------
export const RAD = { R: 2.5, EX: 2 };                              // the worked angle: 2 radians
export const deg = th => th * 180 / PI;
export const arc = (r, th) => r * th;

// ---------- 3.3 values on the unit circle ----------
export const SPECIAL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(k => k * PI / 6).concat([1, 3, 5, 7].map(k => k * PI / 4)).sort((a, b) => a - b);
export const VAL_EX = 5 * PI / 6;                                  // the worked angle, in quadrant II
// the reference angle: the acute angle to the x-axis
export function refAngle(th) { const t = ((th % TAU) + TAU) % TAU; return t <= PI / 2 ? t : t <= PI ? PI - t : t <= 3 * PI / 2 ? t - PI : TAU - t; }

// ---------- 3.5 a sinusoid with max 7 and min 1, period 6: 3 sin(πx/3) + 4 ----------
export const SIN5 = { max: 7, min: 1, P: 6 };
SIN5.A = (SIN5.max - SIN5.min) / 2; SIN5.D = (SIN5.max + SIN5.min) / 2; SIN5.B = TAU / SIN5.P;
export const s5 = x => SIN5.A * Math.sin(SIN5.B * x) + SIN5.D;
export const ds5 = x => SIN5.A * SIN5.B * Math.cos(SIN5.B * x);

// ---------- 3.6 transformations: sin x → a sin(b(x − c)) + d ----------
export const BASE6 = { a: 1, b: 1, c: 0, d: 0 }, EX6 = { a: 2, b: 2, c: PI / 4, d: 1 };
export const f6 = (p, x) => p.a * Math.sin(p.b * (x - p.c)) + p.d;
// the loop: a, then b, then c, then d move to the example's values; hold; all four ease back together
const STAGE6 = { a: [0.04, 0.15], b: [0.18, 0.29], c: [0.32, 0.43], d: [0.46, 0.57] }, BACK6 = [0.8, 0.96];
export function trans6(u) {
  const p = {};
  for (const k of ['a', 'b', 'c', 'd']) p[k] = BASE6[k] + (EX6[k] - BASE6[k]) * (smooth(...STAGE6[k], u) - smooth(...BACK6, u));
  return p;
}
export const TRANS6_STILL = 0.7;

// ---------- 3.7 a Ferris wheel: centre 22 m up, radius 20 m, one turn in 8 min, boarding at the bottom ----------
export const WHEEL = { C: 22, R: 20, P: 8, T1: 16, EX: 3, LEVEL: 32 };
export const h7 = t => WHEEL.C - WHEEL.R * Math.cos(TAU * t / WHEEL.P);
// above LEVEL while cos(2πt/P) < (C − LEVEL)/R: from t = P/3 to 2P/3 for LEVEL = 32
export const ABOVE7 = [WHEEL.P / TAU * Math.acos((WHEEL.C - WHEEL.LEVEL) / WHEEL.R), WHEEL.P - WHEEL.P / TAU * Math.acos((WHEEL.C - WHEEL.LEVEL) / WHEEL.R)];

// ---------- 3.8 tangent ----------
export const TAN = { TH: 1.25 };                                   // the ray sweeps −1.25 … 1.25 rad
export const TAN_EX = PI / 3;

// ---------- 3.9 inverse functions ----------
export const INV_EX = 0.5;                                          // arcsin(1/2) = π/6

// ---------- 3.10 equations and inequalities: sin x = k on [0, 2π) ----------
export const EQ = { K: 0.85, EX: 0.5 };
export function solve10(k) {                                        // the two solutions of sin x = k in [0, 2π), |k| < 1
  const a = Math.asin(k);
  return [a < 0 ? a + TAU : a, PI - a].sort((p, q) => p - q);
}
export function above10(k) {                                        // where sin x ≥ k in [0, 2π]
  const a = Math.asin(k);
  return k >= 0 ? [[a, PI - a]] : [[0, PI - a], [TAU + a, TAU]];
}

// ---------- 3.11 secant, cosecant, cotangent ----------
export const sec = x => 1 / Math.cos(x), csc = x => 1 / Math.sin(x), cot = x => Math.cos(x) / Math.sin(x);
export const REC_EX = PI / 3;                                       // sec(π/3) = 2

// ---------- 3.12 identities: a worked angle in quadrant II with sin θ = 3/5 ----------
export const ID = { s: 3 / 5 };
ID.c = -Math.sqrt(1 - ID.s * ID.s);                                 // −4/5: cos is negative in quadrant II
ID.s2 = 2 * ID.s * ID.c; ID.c2 = 1 - 2 * ID.s * ID.s;               // sin 2θ = −24/25, cos 2θ = 7/25
export const SIN75 = Math.sin(PI / 4) * Math.cos(PI / 6) + Math.cos(PI / 4) * Math.sin(PI / 6);

// ---------- 3.13 polar coordinates: a point at r = 3, and one at r = −2 on the same angle ----------
export const POL = { R: 3, NEG: -2, EX: 2 * PI / 3 };
export const toXY = (r, th) => [r * Math.cos(th), r * Math.sin(th)];
export const toPolar = (x, y) => { const r = Math.hypot(x, y), th = Math.atan2(y, x); return [r, th < 0 ? th + TAU : th]; };
export const RECT13 = [-2, 2];                                      // converted to polar in the text

// ---------- 3.14 the rose r = 3 sin 2θ ----------
export const ROSE = { A: 3, K: 2, TAIL: 1.1 };
export const rRose = th => ROSE.A * Math.sin(ROSE.K * th);
export const ROSE_TH = [0, PI / 12, PI / 4, 5 * PI / 12, PI / 2, 3 * PI / 4];

// ---------- 3.15 rates of change: the limaçon r = 1 + 2 cos θ ----------
export const LIM = { a: 1, b: 2 };
export const rLim = th => LIM.a + LIM.b * Math.cos(th);
export const drLim = th => -LIM.b * Math.sin(th);
export const avgRate = (f, a, b) => (f(b) - f(a)) / (b - a);
export const PR_IV = [0, PI / 2], PR_IV2 = [2 * PI / 3, PI];       // the two worked intervals
// the distance from the pole, |r|, grows when r and dr/dθ have the same sign
export const away = th => Math.sign(rLim(th)) * drLim(th);

// ---------- every scene's driving value at this moment (reduced motion: a chosen still) ----------
export function stateOf(c, reduced) {
  const S = reduced
    ? { open: 2.2, per: -1, rad: RAD.EX, val: VAL_EX, graph: 1, sinu: 2.2, trans: TRANS6_STILL, model: WHEEL.EX, tan: 0.9, inv: 0.6, eqn: EQ.EX, recip: 0.7, ident: 1, coord: POL.EX, rose: 2.4, prate: 2.4 }
    : {
      open: turn(c, RUN.open), per: sweep(c, PER.X0, PER.X1, RUN.per), rad: sweep(c, 0.35, 5.8, RUN.rad), val: turn(c, RUN.val),
      graph: sweep(c, -TAU, TAU, RUN.graph) , sinu: sweep(c, 0, 2 * SIN5.P, RUN.sinu), trans: frac(c / RUN.trans),
      model: WHEEL.T1 * frac(c / RUN.model), tan: -TAN.TH * Math.cos(TAU * c / RUN.tan), inv: -PI / 2 * Math.cos(TAU * c / RUN.inv),
      eqn: EQ.K * Math.sin(TAU * c / RUN.eqn), recip: sweep(c, -TAU + 0.15, TAU - 0.15, RUN.recip), ident: sweep(c, 0, TAU, RUN.ident),
      coord: turn(c, RUN.coord), rose: turn(c, RUN.rose), prate: turn(c, RUN.prate),
    };
  // how far the 3.7 graph's point (and the 3.14, 3.15 graph points) are through their runs, to fade at the wrap
  S.fade = reduced ? { model: 1, rose: 1, prate: 1 } : { model: ends(frac(c / RUN.model)), rose: ends(frac(c / RUN.rose)), prate: ends(frac(c / RUN.prate)) };
  return S;
}
