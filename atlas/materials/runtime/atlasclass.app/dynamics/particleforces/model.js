// Kinetics of a particle, force and acceleration: every force, motion and number in the chapter comes from here.
// Pure functions, SI units (m, s, kg, N), no three.js.

export const RUN = { open: 10, pull: 10, incline: 10, pair: 10, drag: 14, bank: 12, collar: 8, orbit: 16 };
export const STILL = { open: 0.4, pull: 0.5, incline: 0.55, pair: 0.55, drag: 0.6, bank: 0.25, collar: 0.6, orbit: 0.15 };
export const frac = x => x - Math.floor(x);
export const phase = (scene, s) => s.reduced ? STILL[scene] : frac(s.c / RUN[scene]);
export const smooth = (a, b, u) => { const x = Math.min(Math.max((u - a) / (b - a), 0), 1); return x * x * (3 - 2 * x); };
export const sweep = u => (1 - Math.cos(2 * Math.PI * u)) / 2;
export const head = u => smooth(0.04, 0.82, u);
export const G = 9.81;
const rad = d => d * Math.PI / 180;

// ---------- opener: a crate sliding down a rough ramp (the incline of 2.2) ----------

// ---------- 2.1 a crate pulled across a rough floor: 20 kg, P = 100 N at 30° above level, μk = 0.25 ----------
export const PULL = { m: 20, P: 100, deg: 30, mu: 0.25 };
export const W1 = PULL.m * G;                                              // 196.2 N
export const PX = PULL.P * Math.cos(rad(PULL.deg)), PY = PULL.P * Math.sin(rad(PULL.deg));   // 86.60, 50 N
export const N1 = W1 - PY;                                                 // 146.2 N: the pull lifts part of the weight
export const F1 = PULL.mu * N1;                                            // 36.55 N
export const A1 = (PX - F1) / PULL.m;                                      // 2.50 m/s²
export const pullX = u => A1 * (3 * head(u)) ** 2 / 2;                     // m moved in the figure's 3 s

// ---------- 2.2 a crate released on a 30° ramp, μk = 0.2, 10 kg; it slides 5 m ----------
export const INC = { m: 10, deg: 30, mu: 0.2, d: 5 };
export const SIN = Math.sin(rad(INC.deg)), COS = Math.cos(rad(INC.deg));
export const N2 = INC.m * G * COS;                                         // 84.96 N
export const F2 = INC.mu * N2;                                             // 16.99 N
export const A2 = G * (SIN - INC.mu * COS);                                // 3.206 m/s²
export const V2 = Math.sqrt(2 * A2 * INC.d);                               // 5.66 m/s after 5 m
export const T2 = Math.sqrt(2 * INC.d / A2);                               // 1.77 s
export const MU_TIP = Math.tan(rad(INC.deg));                              // it slides at all only if μs < tan 30° = 0.577
export const incS = u => INC.d * head(u) ** 2;                             // distance down the slope in the figure (constant a)

// ---------- 2.3 two blocks: A (8 kg) on a rough table, μk = 0.1, tied over a pulley to B (2 kg) hanging ----------
export const PAIR = { mA: 8, mB: 2, mu: 0.1 };
export const A3 = (PAIR.mB * G - PAIR.mu * PAIR.mA * G) / (PAIR.mA + PAIR.mB);   // 1.177 m/s²
export const T3 = PAIR.mB * (G - A3);                                       // 17.27 N
export const T3_CHECK = PAIR.mA * A3 + PAIR.mu * PAIR.mA * G;                 // the same tension, from A's equation
export const pairS = u => 1.4 * head(u) ** 2;                               // m moved in the figure

// ---------- 2.4 a variable force: a skydiver with drag F = cv², 80 kg, c = 0.27 kg/m ----------
export const DRAG = { m: 80, c: 0.27 };
export const VT = Math.sqrt(DRAG.m * G / DRAG.c);                           // 53.9 m/s
export const dv = t => VT * Math.tanh(G * t / VT);                          // v(t) from rest
export const ds = t => VT * VT / G * Math.log(Math.cosh(G * t / VT));       // distance fallen
export const T95 = VT / G * Math.atanh(0.95);                               // 10.1 s to reach 95% of v_t
export const T_DR = 20;                                                     // the figure's 20 s of fall
export const dragT = u => T_DR * head(u);

// ---------- 2.5 a car on a banked curve: 20°, R = 100 m ----------
export const BANK = { deg: 20, R: 100, mu: 0.3, m: 1500 };
export const BS = Math.sin(rad(BANK.deg)), BC = Math.cos(rad(BANK.deg));
export const V_DESIGN = Math.sqrt(G * BANK.R * BS / BC);                    // 18.9 m/s: no friction needed
export const V_MAX = Math.sqrt(G * BANK.R * (BS + BANK.mu * BC) / (BC - BANK.mu * BS));   // 27.0 m/s before it slides up
export const V_MIN = Math.sqrt(Math.max(G * BANK.R * (BS - BANK.mu * BC) / (BC + BANK.mu * BS), 0));   // 7.5 m/s before it slides down
// at speed v: friction along the slope (+ down the slope) and the normal force, per kg
export const bankF = v => v * v / BANK.R * BC - G * BS;
export const bankN = v => G * BC + v * v / BANK.R * BS;
export const bankV = u => 8 + 22 * sweep(u);                                // the figure's speed, 8 → 30 → 8 m/s

// ---------- 2.6 polar: a frictionless collar on an arm turning in a horizontal plane at 3 rad/s ----------
// no radial force, so r̈ = rθ̇²: r = r₀ cosh(θ̇t). The arm pushes it sideways with F_θ = m(2ṙθ̇)
export const COL = { m: 0.5, w: 3, r0: 0.2, t: 0.5 };
export const colR = t => COL.r0 * Math.cosh(COL.w * t), colRd = t => COL.r0 * COL.w * Math.sinh(COL.w * t);
export const colF = t => COL.m * 2 * colRd(t) * COL.w;
export const R6 = colR(COL.t), RD6 = colRd(COL.t), F6 = colF(COL.t);        // 0.4705 m, 1.278 m/s, 3.83 N
export const T_OFF = Math.acosh(1 / COL.r0) / COL.w;                        // leaves a 1 m arm after 0.766 s
export const colT = u => T_OFF * head(u);

// ---------- 2.7 central force: a circular orbit 400 km up ----------
export const ORB = { GM: 3.986e14, Re: 6.371e6, h: 4.0e5 };
export const R7 = ORB.Re + ORB.h;
export const V7 = Math.sqrt(ORB.GM / R7);                                   // 7.67 km/s
export const P7 = 2 * Math.PI * R7 / V7;                                    // 5545 s, 92.4 min
export const G7 = ORB.GM / R7 ** 2;                                         // 8.69 m/s²: gravity there, not zero
export const VESC = Math.sqrt(2 * ORB.GM / R7);                             // 10.85 km/s to escape from that height
// an ellipse for the figure: perigee 1.4, apogee 3.0 (drawing units); r(θ) = p/(1 + e cos θ), θ advanced with h = r²θ̇ constant
export const ELL = { rp: 1.4, ra: 3.0 };
export const E7 = (ELL.ra - ELL.rp) / (ELL.ra + ELL.rp), P_ELL = ELL.rp * (1 + E7);
export const rOf = th => P_ELL / (1 + E7 * Math.cos(th));
// θ(u) for one orbit per run with equal areas in equal times (Kepler's second law): solve M = E − e sin E
export function orbTh(u) {
  const Mn = 2 * Math.PI * u; let E = Mn;
  for (let i = 0; i < 12; i++) E -= (E - E7 * Math.sin(E) - Mn) / (1 - E7 * Math.cos(E));
  return 2 * Math.atan2(Math.sqrt(1 + E7) * Math.sin(E / 2), Math.sqrt(1 - E7) * Math.cos(E / 2));
}
