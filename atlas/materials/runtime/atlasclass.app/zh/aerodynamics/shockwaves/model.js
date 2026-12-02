// Chapter 5 model: compressible flow. Sound waves from a moving source and the Mach cone; the isentropic relations;
// the normal shock; the converging–diverging nozzle (area–Mach relation); the oblique shock on a wedge (θ–β–M).
// Calorically perfect air, γ = 1.4. Sources: Anderson, Modern Compressible Flow (3rd ed.) ch. 3–5; NACA Report 1135
// (Ames Research Staff, 1953), whose tables these formulas reproduce.
import { GAMMA, R_AIR, isa } from '../flow.js';
export { GAMMA, R_AIR, isa };
const g = GAMMA;

const clamp = (x, a, b) => Math.min(Math.max(x, a), b);
export const smooth = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(2 * Math.PI * c / p)) / 2;
// ∫₀ᵗ sweep(c, a, b, p) dc, for things carried along at a swept speed
export const sweepInt = (t, a, b, p) => (a + b) / 2 * t - (b - a) / 2 * p / (2 * Math.PI) * Math.sin(2 * Math.PI * t / p);
export const DEG = Math.PI / 180;
const bisect = (fn, lo, hi, n = 100) => { const s = Math.sign(fn(lo)); for (let i = 0; i < n; i++) { const m = (lo + hi) / 2; if (Math.sign(fn(m)) === s) lo = m; else hi = m; } return (lo + hi) / 2; };

// ---------- 0 · a source of sound moving at Mach M: the Mach angle ----------
export const machAngle = M => M > 1 ? Math.asin(1 / M) : NaN;
export const CONE = { T: 24, lo: 0.5, hi: 2.2, every: 0.5, n: 14 };   // M swept 0.5 → 2.2; a wave every 0.5 s
export const coneM = c => sweep(c, CONE.lo, CONE.hi, CONE.T);

// ---------- 1 · the isentropic relations: stagnation over static ----------
export const T0T = M => 1 + (g - 1) / 2 * M * M;
export const p0p = M => T0T(M) ** (g / (g - 1));
export const r0r = M => T0T(M) ** (1 / (g - 1));
// at Mach 2 in the stratosphere: the air brought to rest on the nose
export const NOSE = { M: 2, h: 11000 };
NOSE.T = isa(NOSE.h).T; NOSE.T0 = NOSE.T * T0T(NOSE.M); NOSE.V = NOSE.M * isa(NOSE.h).a;
export const ISEN_T = 20;
export const isenM = c => sweep(c, 0, 3, ISEN_T);

// ---------- 2 · the normal shock ----------
export const shock = M1 => {
  const M2 = Math.sqrt((1 + (g - 1) / 2 * M1 * M1) / (g * M1 * M1 - (g - 1) / 2));
  const p = 1 + 2 * g / (g + 1) * (M1 * M1 - 1), r = (g + 1) * M1 * M1 / (2 + (g - 1) * M1 * M1), T = p / r;
  return { M1, M2, p, r, T, u: 1 / r, p0: p * p0p(M2) / p0p(M1) };   // ratios downstream / upstream; u from ρu = const
};
export const NORMAL = { M1: 2, T1: 216.65, k: 0.004 };   // the scene's shock (stratosphere air); dots drawn at 4 mm per m/s
NORMAL.s = shock(NORMAL.M1); NORMAL.u1 = NORMAL.M1 * Math.sqrt(g * R_AIR * NORMAL.T1); NORMAL.u2 = NORMAL.u1 * NORMAL.s.u;
export const SHOCK_TABLE = [1.2, 1.5, 2, 3, 5];

// ---------- 3 · the converging–diverging nozzle: A/A* = 1 + 2x² from x = −1 (inlet, 3 A*) to the exit (2.5 A*) ----------
export const areaRatio = M => 1 / M * (2 / (g + 1) * T0T(M)) ** ((g + 1) / (2 * (g - 1)));
export const machFromArea = (AR, supersonic) => supersonic ? bisect(M => areaRatio(M) - AR, 1, 20) : bisect(M => areaRatio(M) - AR, 1e-4, 1);
export const NOZ = { x0: -1, k: 2, exit: 2.5, T0: 300 };       // a reservoir at 300 K
NOZ.x1 = Math.sqrt((NOZ.exit - 1) / NOZ.k);
export const nozA = x => 1 + NOZ.k * x * x;                  // A/A*
export const nozM = x => machFromArea(nozA(x), x > 0);
export const nozU = x => { const M = nozM(x); return M * Math.sqrt(g * R_AIR * NOZ.T0 / T0T(M)); };
NOZ.Mi = nozM(NOZ.x0); NOZ.Me = nozM(NOZ.x1); NOZ.ue = nozU(NOZ.x1); NOZ.Te = NOZ.T0 / T0T(NOZ.Me); NOZ.pe = 1 / p0p(NOZ.Me);
// the time a parcel takes from the inlet to x (∫ dx/u, with the nozzle 1 m per unit x), tabulated for the dots
export const NOZ_TAB = (() => { const n = 2000, xs = [], ts = []; let t = 0;
  for (let i = 0; i <= n; i++) { const x = NOZ.x0 + (NOZ.x1 - NOZ.x0) * i / n; if (i) { const xm = x - (NOZ.x1 - NOZ.x0) / n / 2; t += (NOZ.x1 - NOZ.x0) / n / nozU(xm); } xs.push(x); ts.push(t); }
  return { xs, ts, T: t }; })();
export const nozX = t => { const { xs, ts } = NOZ_TAB; if (t <= 0) return xs[0]; if (t >= ts.at(-1)) return null; let a = 0, b = ts.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (ts[m] <= t) a = m; else b = m; } return xs[a] + (xs[b] - xs[a]) * (t - ts[a]) / (ts[b] - ts[a]); };

// ---------- 4 · the oblique shock on a 10° wedge ----------
export const thetaOf = (M, beta) => Math.atan(2 / Math.tan(beta) * (M * M * Math.sin(beta) ** 2 - 1) / (M * M * (g + Math.cos(2 * beta)) + 2));
// the weak-shock wave angle β for deflection θ at Mach M (null if the shock would detach)
export function betaWeak(M, theta) {
  let bMax = Math.asin(1 / M), best = -1;
  for (let i = 0; i <= 2000; i++) { const b = Math.asin(1 / M) + (Math.PI / 2 - Math.asin(1 / M)) * i / 2000, t = thetaOf(M, b); if (t > best) { best = t; bMax = b; } }
  if (theta > best) return null;
  return bisect(b => thetaOf(M, b) - theta, Math.asin(1 / M) + 1e-9, bMax);
}
export const oblique = (M, theta) => { const b = betaWeak(M, theta); if (b === null) return null;
  const n = shock(M * Math.sin(b)); return { beta: b, M2: n.M2 / Math.sin(b - theta), p: n.p, r: n.r, T: n.T }; };
export const WEDGE = { theta: 10 * DEG, T: 20, lo: 1.6, hi: 3.5 };
export const wedgeM = c => sweep(c, WEDGE.lo, WEDGE.hi, WEDGE.T);
