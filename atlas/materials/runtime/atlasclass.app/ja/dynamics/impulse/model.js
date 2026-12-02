// Impulse and momentum: every motion and number in the chapter comes from here. Pure functions, SI units, no three.js.

export const RUN = { open: 8, crate: 12, couple: 9, central: 9, oblique: 9, string: 12, rocket: 12 };
export const STILL = { open: 0.6, crate: 0.75, couple: 0.7, central: 0.7, oblique: 0.75, string: 0.6, rocket: 0.7 };
export const frac = x => x - Math.floor(x);
export const phase = (scene, s) => s.reduced ? STILL[scene] : frac(s.c / RUN[scene]);
export const smooth = (a, b, u) => { const x = Math.min(Math.max((u - a) / (b - a), 0), 1); return x * x * (3 - 2 * x); };
export const head = u => smooth(0.04, 0.86, u);
export const G = 9.81;
const rad = d => d * Math.PI / 180;

// ---------- opener: a bat meets a pitched baseball (0.145 kg, 40 m/s in, 50 m/s back out, 1 ms of contact) ----------
export const BAT = { m: 0.145, u: 40, v: 50, tau: 1e-3 };
export const J_BAT = BAT.m * (BAT.v + BAT.u);                               // 13.05 N·s
export const F_AVG = J_BAT / BAT.tau;                                       // 13 050 N
export const F_PK = Math.PI * J_BAT / (2 * BAT.tau);                        // a half-sine pulse with that area peaks at π/2 × the average
// the pulse and the ball's velocity during it (toward the bat is −)
export const batF = t => t <= 0 || t >= BAT.tau ? 0 : F_PK * Math.sin(Math.PI * t / BAT.tau);
export const batJ = t => t <= 0 ? 0 : t >= BAT.tau ? J_BAT : J_BAT * (1 - Math.cos(Math.PI * t / BAT.tau)) / 2;
export const batV = t => -BAT.u + batJ(t) / BAT.m;
export const batT = u => BAT.tau * (-0.6 + 2.2 * head(u));                  // −0.6 ms to 1.6 ms, slowed down for the eye

// ---------- 4.1 a crate on a rough floor pushed by P = 100t (N) for 4 s: 20 kg, μ = 0.2 ----------
export const CR = { m: 20, k: 100, T: 4, mu: 0.2 };
export const F_FR = CR.mu * CR.m * G;                                        // 39.24 N
export const T0 = F_FR / CR.k;                                               // 0.392 s: P only beats friction after this
export const crV = t => t <= T0 ? 0 : (CR.k * (t * t - T0 * T0) / 2 - F_FR * (t - T0)) / CR.m;
export const V_CR = crV(CR.T);                                               // 32.5 m/s
export const J_P = CR.k * CR.T ** 2 / 2;                                     // 800 N·s from the push over 4 s
export const crT = u => CR.T * head(u);
export const crX = t => { let x = 0; const n = 200; for (let i = 1; i <= n; i++) x += crV(t * (i - 0.5) / n) * t / n; return x; };

// ---------- 4.2 conservation: a 2000 kg rail car at 3 m/s couples to a 1500 kg one at rest ----------
export const CPL = { m1: 2000, u1: 3, m2: 1500 };
export const V_CPL = CPL.m1 * CPL.u1 / (CPL.m1 + CPL.m2);                    // 1.714 m/s
export const KE1 = 0.5 * CPL.m1 * CPL.u1 ** 2, KE2 = 0.5 * (CPL.m1 + CPL.m2) * V_CPL ** 2;
export const KE_LOST = KE1 - KE2;                                            // 3857 J, 43%
export const TC = 0.45;                                                      // fraction of the run at which they meet

// ---------- 4.3 central impact: A (1 kg, 6 m/s) hits B (2 kg, at rest), e = 0.5 ----------
export const CI = { mA: 1, uA: 6, mB: 2, uB: 0, e: 0.5 };
export function collide(m1, u1, m2, u2, e) {
  const P = m1 * u1 + m2 * u2, M = m1 + m2;
  return { v1: (P - e * m2 * (u1 - u2)) / M, v2: (P + e * m1 * (u1 - u2)) / M };
}
export const CI_OUT = collide(CI.mA, CI.uA, CI.mB, CI.uB, CI.e);             // A stops, B leaves at 3 m/s
export const CI_KE = [0.5 * CI.mA * CI.uA ** 2, 0.5 * CI.mA * CI_OUT.v1 ** 2 + 0.5 * CI.mB * CI_OUT.v2 ** 2];
export const CI_EL = collide(CI.mA, CI.uA, CI.mB, CI.uB, 1), CI_PL = collide(CI.mA, CI.uA, CI.mB, CI.uB, 0);

// ---------- 4.4 oblique impact: equal smooth disks; A at 5 m/s hits B at rest, the line of centers 30° from A's path; e = 0.8 ----------
export const OB = { u: 5, deg: 30, e: 0.8, r: 0.5 };
export const UN = OB.u * Math.cos(rad(OB.deg)), UT = OB.u * Math.sin(rad(OB.deg));   // 4.33 along the line, 2.5 across it
export const VAN = UN * (1 - OB.e) / 2, VBN = UN * (1 + OB.e) / 2;           // equal masses along n
export const VA_OB = Math.hypot(VAN, UT), VB_OB = VBN;                       // 2.537, 3.897 m/s
// unit vectors: n along the line of centers (30° below A's path), t across it; A's path is +x
export const NV = [Math.cos(rad(-OB.deg)), Math.sin(rad(-OB.deg))], TV = [-NV[1], NV[0]];
export const VA2 = [VAN * NV[0] + (OB.u - UN * NV[0]), VAN * NV[1] - UN * NV[1]];   // the t part of A's velocity is unchanged: u − (u·n)n
export const VB2 = [VBN * NV[0], VBN * NV[1]];

// ---------- 4.5 angular momentum: a 0.2 kg ball on a string through a hole, on a smooth table; pulled in from 0.5 m to 0.25 m ----------
export const ST = { m: 0.2, r1: 0.5, v1: 2, r2: 0.25 };
export const H_ST = ST.m * ST.r1 * ST.v1;                                    // 0.2 kg·m²/s about the hole
export const V2_ST = ST.r1 * ST.v1 / ST.r2;                                  // 4 m/s
export const W_ST = 0.5 * ST.m * (V2_ST ** 2 - ST.v1 ** 2);                  // 1.2 J: the pull's work
export const stR = u => ST.r1 + (ST.r2 - ST.r1) * smooth(0.25, 0.6, u) * (1 - smooth(0.85, 0.99, u));
// the angle: dθ/dt = h / r² (h = r v), integrated over the run in drawing time (one lap ≈ 3 s at r₁)
export function stTh(u) { const n = 400, dt = u / n; let th = 0; for (let i = 0; i < n; i++) { const r = stR((i + 0.5) * dt); th += dt * 12 * (ST.r1 * ST.v1 / (r * r)) * 0.35; } return th; }

// ---------- 4.6 a rocket: exhaust speed 3000 m/s, mass ratio 4, no gravity or drag ----------
export const RK = { u: 3000, ratio: 4, m0: 1, burn: 1 };
export const DV_RK = RK.u * Math.log(RK.ratio);                              // 4159 m/s
export const rkM = f => 1 - (1 - 1 / RK.ratio) * f;                          // mass as a fraction of m₀, f = fraction of the burn
export const rkV = f => RK.u * Math.log(1 / rkM(f));
export const rkF = u => smooth(0.06, 0.8, u);
