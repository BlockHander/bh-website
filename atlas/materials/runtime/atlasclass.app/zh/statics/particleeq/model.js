// Equilibrium of a particle: every number the pages quote and the figure draws. SI units (N, m, kg), g = 9.81 m/s²
// as engineering statics takes it. Angles in degrees. Each scene reads one clock (seconds) through T(s, key); with
// reduced motion each holds its still. The 3D scene uses the statics convention, z up, drawn at world (x, z, −y).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const G = 9.81;
export const RUN = { ring: 14, spring: 12, pulley: 12, solve: 14, maxload: 14, threed: 14 };
export const STILL = { ring: 7, spring: 6, pulley: 6, solve: 9, maxload: 9.5, threed: 8 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
const rad = d => d * Math.PI / 180;

// ---------- opener and 2.3: a 200 kg crate hangs from a ring held by two cables, 30° and 45° above the horizontal ----------
export const RING = { m: 200, a1: 30, a2: 45 };   // cable 1 runs up and left at a1, cable 2 up and right at a2
RING.W = RING.m * G;                               // 1962 N
// ΣFx = 0: T2 cos a2 = T1 cos a1;  ΣFy = 0: T1 sin a1 + T2 sin a2 = W
export const solve2 = (W, a1, a2) => {
  const T1 = W * Math.cos(rad(a2)) / Math.sin(rad(a1 + a2));   // the same as W / (sin a1 + cos a1 tan a2)
  return { T1, T2: T1 * Math.cos(rad(a1)) / Math.cos(rad(a2)) };
};
Object.assign(RING, solve2(RING.W, RING.a1, RING.a2));   // T1 1436.3 N, T2 1759.1 N
// opener: the ring shrinks to a dot and its free-body diagram is drawn; 2.3: the force triangle closes tip to tail
export const ringAt = t => { const u = t / RUN.ring; return { fbd: gb(u, 0.12, 0.3, 0.82, 0.95) }; };
export const solveAt = t => { const u = t / RUN.solve; return { w: gb(u, 0.06, 0.16, 0.86, 0.96), t1: gb(u, 0.2, 0.34, 0.86, 0.96), t2: gb(u, 0.38, 0.52, 0.86, 0.96) }; };

// ---------- 2.1 a linear spring: F = k s ----------
export const SPR = { k: 400, l0: 0.4, m: 8 };      // N/m, unstretched m, kg
SPR.W = SPR.m * G;                                  // 78.48 N
SPR.s = SPR.W / SPR.k;                              // 0.1962 m stretch at rest
SPR.l = SPR.l0 + SPR.s;                             // 0.5962 m long
// the load is lowered onto the spring by hand and lifted off again: the hand carries what the spring doesn't
export const springAt = t => { const u = t / RUN.spring, on = gb(u, 0.1, 0.45, 0.75, 0.95); const s = SPR.s * on; return { s, F: SPR.k * s, hand: SPR.W - SPR.k * s }; };

// ---------- 2.2 a cable over a frictionless pulley: the tension is the same on both sides ----------
export const PUL = { m: 50, th: 60 };               // kg; the free end leaves the pulley at th from the vertical
PUL.W = PUL.m * G;                                  // 490.5 N, so T = 490.5 N on both sides
PUL.axle = 2 * PUL.W * Math.cos(rad(PUL.th / 2));   // the two tensions add to 849.6 N on the axle
PUL.axleA = PUL.th / 2;                             // pointing down, 30° from vertical toward the free end
// the free end swings from straight down (th 0) to 90° and back: the axle load goes from 2T to √2 T
export const pulleyAt = t => 45 - 45 * Math.cos(2 * Math.PI * t / RUN.pulley);
export const axleOf = th => 2 * PUL.W * Math.cos(rad(th / 2));

// ---------- 2.4 the largest load: each cable can carry at most CAP before it breaks ----------
export const CAP = 2000;                             // N, either cable
export const K1 = RING.T1 / RING.W, K2 = RING.T2 / RING.W;   // tension per newton of load: 0.732, 0.897
export const WMAX = CAP / Math.max(K1, K2);                 // cable 2 governs: 2230.7 N
export const MMAX = WMAX / G;                               // 227.4 kg
// the load grows from 100 kg to 260 kg and back; past MMAX cable 2 is overloaded
export const loadAt = t => 100 + 160 * (0.5 - 0.5 * Math.cos(2 * Math.PI * t / RUN.maxload));

// ---------- 2.5 a particle in 3D: a 100 kg crate hung from three cables to the ceiling ----------
export const D3 = { m: 100, A: [-2, -1, 2], B: [2, -1, 2], C: [0, 3, 4] };   // each point from the ring O, m (lengths 3, 3, 5)
D3.W = D3.m * G;                                    // 981 N
const len = v => Math.hypot(...v);
for (const k of ['A', 'B', 'C']) D3['u' + k] = D3[k].map(c => c / len(D3[k]));
// solve [uA uB uC]·[TA TB TC] = (0, 0, W) by Cramer's rule
{ const [a, b, c] = [D3.uA, D3.uB, D3.uC], rhs = [0, 0, D3.W];
  const det3 = (p, q, r) => p[0] * (q[1] * r[2] - q[2] * r[1]) - q[0] * (p[1] * r[2] - p[2] * r[1]) + r[0] * (p[1] * q[2] - p[2] * q[1]);
  const D = det3(a, b, c); D3.TA = det3(rhs, b, c) / D; D3.TB = det3(a, rhs, c) / D; D3.TC = det3(a, b, rhs) / D; }   // 441.45, 441.45, 490.5 N
export const threedAt = t => { const u = t / RUN.threed; return { on: gb(u, 0.1, 0.3, 0.82, 0.95) }; };
export const W3 = ([x, y, z], s = 1) => [x * s, z * s, -y * s];
