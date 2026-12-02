// Kinematics of a particle: every path drawn and every number printed in the chapter comes from here.
// Pure functions of time, SI units (m, s), no three.js (the question bank's checks can import it).

// ---------- the clock: each scene loops on its own run (seconds); u = the fraction of the run gone ----------
export const RUN = { open: 12, rect: 14, brake: 10, erratic: 14, proj: 9, nt: 12, polar: 12, pulley: 10, rel: 10 };
// the still a reader with reduced motion sees: the moment that best shows each idea
export const STILL = { open: 0.15, rect: 0.42, brake: 0.45, erratic: 0.7, proj: 0.38, nt: 0.3, polar: 0.2, pulley: 0.3, rel: 0.55 };
export const frac = x => x - Math.floor(x);
export const phase = (scene, s) => s.reduced ? STILL[scene] : frac(s.c / RUN[scene]);
export const smooth = (a, b, u) => { const x = Math.min(Math.max((u - a) / (b - a), 0), 1); return x * x * (3 - 2 * x); };
export const sweep = u => (1 - Math.cos(2 * Math.PI * u)) / 2;            // 0 → 1 → 0 over a run
export const head = u => smooth(0.03, 0.8, u);                              // a motion played once per run, then a rest
export const G = 9.81;                                                      // m/s²
const TAU = 2 * Math.PI;

// ---------- opener: a particle on an ellipse, x = 4 cos θ, y = 2.2 sin θ, θ = 2π u ----------
// with θ uniform in time the acceleration is −(x, y)·ω²: always toward the center, seldom across the path
export const OPEN = { a: 4, b: 2.2 };
export const opos = th => [OPEN.a * Math.cos(th), OPEN.b * Math.sin(th)];
export const ovel = th => [-OPEN.a * Math.sin(th), OPEN.b * Math.cos(th)];   // per unit dθ/dt
export const oacc = th => [-OPEN.a * Math.cos(th), -OPEN.b * Math.sin(th)];

// ---------- 1.1 rectilinear motion: s(t) = t³ − 9t² + 15t (m), 0 ≤ t ≤ 6 s ----------
export const s1 = t => t ** 3 - 9 * t * t + 15 * t;
export const v1 = t => 3 * t * t - 18 * t + 15;                              // 3(t − 1)(t − 5)
export const a1 = t => 6 * t - 18;
export const T1 = 6, STOPS1 = [1, 5];                                       // v = 0 at t = 1 s and t = 5 s
export const DISP1 = s1(T1) - s1(0);                                        // −18 m
export const DIST1 = Math.abs(s1(1) - s1(0)) + Math.abs(s1(5) - s1(1)) + Math.abs(s1(6) - s1(5));   // 7 + 32 + 7 = 46 m
export const t1 = u => T1 * head(u);

// ---------- 1.2 constant acceleration: a car brakes from 25 m/s at 5 m/s² ----------
export const BRAKE = { v0: 25, a: -5 };
export const T_STOP = BRAKE.v0 / -BRAKE.a;                                  // 5 s
export const S_STOP = BRAKE.v0 ** 2 / (2 * -BRAKE.a);                       // 62.5 m
export const bv = t => Math.max(BRAKE.v0 + BRAKE.a * t, 0);
export const bs = t => { const u = Math.min(t, T_STOP); return BRAKE.v0 * u + BRAKE.a * u * u / 2; };
export const vOfS = s => Math.sqrt(Math.max(BRAKE.v0 ** 2 + 2 * BRAKE.a * s, 0)); // v² = v₀² + 2a(s − s₀)
export const tb = u => T_STOP * 1.1 * head(u);                              // the stop, then a moment stopped
export const S_HALF = S_STOP * 3 / 4;                                        // where the speed has halved: v₀²/4 = v₀² + 2as

// ---------- 1.3 erratic motion: a v–t graph in three straight pieces ----------
// 0 → 20 m/s in 10 s, 20 m/s for 20 s, 20 → 0 in 5 s
export const ER = [[0, 0], [10, 20], [30, 20], [35, 0]];
export const T_ER = 35;
export const ve = t => { for (let i = 1; i < ER.length; i++) if (t <= ER[i][0]) { const [ta, va] = ER[i - 1], [tb2, vb] = ER[i]; return va + (vb - va) * (t - ta) / (tb2 - ta); } return 0; };
export const ae = t => { for (let i = 1; i < ER.length; i++) if (t < ER[i][0]) { const [ta, va] = ER[i - 1], [tb2, vb] = ER[i]; return (vb - va) / (tb2 - ta); } return 0; };
// s(t): the area under v from 0 to t, exactly (trapezoids, since v is straight on each piece)
export const se = t => { let s = 0; for (let i = 1; i < ER.length; i++) { const [ta] = ER[i - 1], tb2 = Math.min(ER[i][0], t); if (tb2 <= ta) break; s += (ve(ta) + ve(tb2)) / 2 * (tb2 - ta); } return s; };
export const S_ER = se(T_ER);                                               // 100 + 400 + 50 = 550 m
export const te = u => T_ER * head(u);

// ---------- 1.4 projectile: 20 m/s at 30° above level ground ----------
export const PROJ = { v0: 20, deg: 30 };
const th0 = PROJ.deg * Math.PI / 180;
export const VX0 = PROJ.v0 * Math.cos(th0), VY0 = PROJ.v0 * Math.sin(th0);  // 17.32, 10 m/s
export const T_FLIGHT = 2 * VY0 / G;                                       // 2.04 s
export const RANGE = VX0 * T_FLIGHT;                                        // 35.3 m
export const H_MAX = VY0 ** 2 / (2 * G);                                    // 5.10 m
export const T_TOP = VY0 / G;
export const px = t => VX0 * t, py = t => VY0 * t - G * t * t / 2;
export const pvx = () => VX0, pvy = t => VY0 - G * t;
export const tp = u => T_FLIGHT * head(u);

// ---------- 1.5 normal and tangential components ----------
// worked: on a curve of radius ρ = 50 m, at 20 m/s and gaining speed at 3 m/s²
export const NT = { rho: 50, v: 20, at: 3 };
export const AN = NT.v ** 2 / NT.rho;                                       // 8 m/s²
export const A_NT = Math.hypot(NT.at, AN);                                  // 8.54 m/s²
// the figure: a car on a circle of 50 m, its angle θ(u) = 2πu − 0.3 sin 2πu, so it speeds up and slows within a lap
export const NT_R = 50, NT_K = 0.3;
export const ntTh = u => TAU * u - NT_K * Math.sin(TAU * u);
// speed and tangential acceleration in real seconds, for one lap in NT_LAP seconds
export const NT_LAP = 16;
export const ntV = u => NT_R * TAU * (1 - NT_K * Math.cos(TAU * u)) / NT_LAP;
export const ntAt = u => NT_R * TAU * TAU * NT_K * Math.sin(TAU * u) / (NT_LAP * NT_LAP);
export const ntAn = u => ntV(u) ** 2 / NT_R;

// ---------- 1.6 polar coordinates: a collar sliding on a turning arm ----------
// worked instant: r = 1.5 m, ṙ = 0.6 m/s, r̈ = 0.4 m/s², θ̇ = 2 rad/s, θ̈ = 0
export const PO = { r: 1.5, rd: 0.6, rdd: 0.4, thd: 2, thdd: 0 };
export const VR = PO.rd, VTH = PO.r * PO.thd;                               // 0.6, 3 m/s
export const AR = PO.rdd - PO.r * PO.thd ** 2;                              // −5.6 m/s²
export const ATH = PO.r * PO.thdd + 2 * PO.rd * PO.thd;                     // 2.4 m/s²
export const V_PO = Math.hypot(VR, VTH), A_PO = Math.hypot(AR, ATH);
// the figure: θ = 2πu (one turn a run), r = 1.5 + 0.5 sin 4πu; rates per second for a run of PO_RUN seconds
export const PO_RUN = 6;
export const poTh = u => TAU * u, poR = u => 1.5 + 0.5 * Math.sin(2 * TAU * u);
const w = TAU / PO_RUN;                                                     // θ̇, rad/s
export const poRates = u => {
  const r = poR(u), rd = 0.5 * 2 * w * Math.cos(2 * TAU * u), rdd = -0.5 * 4 * w * w * Math.sin(2 * TAU * u);
  return { r, th: poTh(u), rd, thd: w, vr: rd, vth: r * w, ar: rdd - r * w * w, ath: 2 * rd * w };
};

// ---------- 1.7 dependent motion: block A on a cord that runs under a movable pulley carrying B ----------
// cord: ceiling → down around the movable pulley → up over the fixed pulley → down to A.  2 s_B + s_A = L (lengths
// measured down from the ceiling), so v_A = −2 v_B: pull A down 2 m/s and B rises 1 m/s
export const PU = { vA: 2 };
export const VB = -PU.vA / 2;
export const puA = u => 1.2 * Math.sin(TAU * u);                            // how far A has moved down, m (the figure's)
export const puB = u => -puA(u) / 2;

// ---------- 1.8 relative motion: car A east at 20 m/s, car B north at 15 m/s ----------
export const REL = { vA: [20, 0], vB: [0, 15] };
export const VBA = [REL.vB[0] - REL.vA[0], REL.vB[1] - REL.vA[1]];           // ⟨−20, 15⟩
export const VBA_MAG = Math.hypot(...VBA);                                  // 25 m/s
export const VBA_DEG = Math.atan2(REL.vB[1], REL.vA[0]) * 180 / Math.PI;    // 36.87° north of west
export const relT = u => -1.5 + 3 * head(u);                                  // s, crossing at t = 0
