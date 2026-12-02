// Planar kinematics of a rigid body: every motion and number in the chapter comes from here. Pure functions, SI units, no three.js.

export const RUN = { open: 8, spin: 9, gears: 8, crank: 6, ladder: 9, crankacc: 6, roll: 9 };
export const STILL = { open: 0.5, spin: 0.35, gears: 0.4, crank: 1 / 6, ladder: 0.2, crankacc: 1 / 6, roll: 0.5 };
export const frac = x => x - Math.floor(x);
export const phase = (scene, s) => s.reduced ? STILL[scene] : frac(s.c / RUN[scene]);
export const smooth = (a, b, u) => { const x = Math.min(Math.max((u - a) / (b - a), 0), 1); return x * x * (3 - 2 * x); };
export const head = u => smooth(0.04, 0.86, u);
const rad = d => d * Math.PI / 180;
// the plane's cross product with k: ω k × (x, y) = ω (−y, x)
export const kx = (w, [x, y]) => [-w * y, w * x];

// ---------- opener: a wheel of radius 0.5 m rolling at 2 m/s ----------
export const WH = { r: 0.5, v: 2 };
export const W_WH = WH.v / WH.r;                                              // 4 rad/s
// velocity of a rim point at angle a (from the center, measured from +x) when the center moves at v to the right
export const rimV = a => { const [x, y] = [WH.r * Math.cos(a), WH.r * Math.sin(a)]; const w = kx(-W_WH, [x, y]); return [WH.v + w[0], w[1]]; };
export const V_TOP = Math.hypot(...rimV(Math.PI / 2)), V_SIDE = Math.hypot(...rimV(0));   // 4 and 2.83 m/s

// ---------- 5.1 a flywheel spun up from rest: r = 0.4 m, α = 3 rad/s² for 2 s ----------
export const FW = { r: 0.4, al: 3, T: 2 };
export const W_FW = FW.al * FW.T;                                             // 6 rad/s
export const TH_FW = 0.5 * FW.al * FW.T ** 2;                                 // 6 rad
export const VR_FW = W_FW * FW.r, AT_FW = FW.al * FW.r, AN_FW = W_FW ** 2 * FW.r;   // 2.4 m/s, 1.2, 14.4 m/s²
export const A_FW = Math.hypot(AT_FW, AN_FW);                                 // 14.45 m/s²
// the figure spins it up for 2 s, coasts, then brings it back to rest at −3 rad/s²; the coast makes the whole run
// exactly three turns (6π rad), so the loop closes
export const FW_COAST = (6 * Math.PI - 2 * TH_FW) / W_FW;                      // 1.14 s
export const FW_TOT = 2 * FW.T + FW_COAST;
export const fwT = u => FW_TOT * Math.min(Math.max((u - 0.05) / 0.85, 0), 1);
export function fw(t) {
  const t1 = FW.T, t2 = FW.T + FW_COAST;
  if (t <= t1) return { w: FW.al * t, al: FW.al, th: 0.5 * FW.al * t * t };
  if (t <= t2) return { w: W_FW, al: 0, th: TH_FW + W_FW * (t - t1) };
  const d = Math.min(t - t2, FW.T); return { w: W_FW - FW.al * d, al: d < FW.T ? -FW.al : 0, th: TH_FW + W_FW * FW_COAST + W_FW * d - 0.5 * FW.al * d * d };
}

// ---------- 5.2 two gears in mesh: A (r = 0.1 m) at 60 rad/s drives B (r = 0.25 m) ----------
export const GR = { rA: 0.1, rB: 0.25, wA: 60 };
export const V_PITCH = GR.wA * GR.rA;                                          // 6 m/s where the teeth meet
export const W_B = V_PITCH / GR.rB;                                            // 24 rad/s, the other way

// ---------- 5.3 and 5.5 a slider-crank: crank OA = 0.3 m at a steady 10 rad/s, rod AB = 0.8 m, B on the line through O ----------
export const SC = { r: 0.3, l: 0.8, w: 10, deg: 60 };
export function crank(th) {
  const A = [SC.r * Math.cos(th), SC.r * Math.sin(th)], B = [A[0] + Math.sqrt(SC.l ** 2 - A[1] ** 2), 0];
  const rBA = [B[0] - A[0], B[1] - A[1]];
  const vA = kx(SC.w, A);
  // v_B = v_A + ω_AB k × r_B/A, with v_B along x: the y part fixes ω_AB
  const wAB = -vA[1] / rBA[0], vB = vA[0] + kx(wAB, rBA)[0];
  // a_B = a_A + α_AB k × r_B/A − ω_AB² r_B/A, with a_B along x (the crank turns steadily, so a_A = −ω² r_A)
  const aA = [-(SC.w ** 2) * A[0], -(SC.w ** 2) * A[1]];
  const aAB = -(aA[1] - wAB ** 2 * rBA[1]) / rBA[0], aB = aA[0] + kx(aAB, rBA)[0] - wAB ** 2 * rBA[0];
  return { A, B, rBA, vA, wAB, vB, aA, aAB, aB };
}
export const SC60 = crank(rad(SC.deg));                                        // ω_AB = −1.98 rad/s, v_B = −3.11 m/s, α_AB = 33.0 rad/s², a_B = −9.40 m/s²
export const scTh = u => 2 * Math.PI * u;                                      // one turn per run

// ---------- 5.4 a 4 m ladder sliding: its foot B moves out at 1.5 m/s; at 30° to the floor ----------
export const LD = { L: 4, vB: 1.5, deg: 30 };
export const ldIC = th => [LD.L * Math.cos(th), LD.L * Math.sin(th)];          // the IC is at (x_B, y_A)
export const W_LD = LD.vB / (LD.L * Math.sin(rad(LD.deg)));                    // 0.75 rad/s
export const VA_LD = W_LD * LD.L * Math.cos(rad(LD.deg));                      // 2.60 m/s, down the wall
export const VG_LD = W_LD * LD.L / 2;                                          // 1.5 m/s: G is always L/2 from the IC
// the figure pulls the foot out at a steady 1.5 m/s from 75° to 20°, then pushes it back in at the same speed
const LX0 = LD.L * Math.cos(rad(75)), LX1 = LD.L * Math.cos(rad(20));
export const ldX = u => LX0 + (LX1 - LX0) * (u < 0.5 ? Math.min(Math.max((u - 0.04) / 0.42, 0), 1) : 1 - Math.min(Math.max((u - 0.54) / 0.42, 0), 1));
export const ldVB = u => (u > 0.04 && u < 0.46) ? LD.vB : (u > 0.54 && u < 0.96) ? -LD.vB : 0;
export const ldTh = u => Math.acos(ldX(u) / LD.L);

// ---------- 5.6 a disk rolling without slipping: r = 0.5 m, v_G = 2 m/s, speeding up at a_G = 1 m/s² ----------
export const RL = { r: 0.5, v: 2, a: 1 };
export const W_RL = RL.v / RL.r, AL_RL = RL.a / RL.r;                         // 4 rad/s, 2 rad/s²
// acceleration of a rim point at angle a: a_G + α k × r − ω² r (α, ω clockwise: negative)
export const rimA = a => { const r = [RL.r * Math.cos(a), RL.r * Math.sin(a)], t = kx(-AL_RL, r); return [RL.a + t[0] - W_RL ** 2 * r[0], t[1] - W_RL ** 2 * r[1]]; };
export const A_CONTACT = rimA(-Math.PI / 2), A_TOP = rimA(Math.PI / 2);        // (0, 8) and (2, −8)
// the figure rolls it from 1.5 m/s to 2.5 m/s at a_G = 1 m/s² (1 s), the instant of the text at its midpoint
export const rlT = u => Math.min(Math.max((u - 0.05) / 0.9, 0), 1);
export const rlV = t => 1.5 + RL.a * t, rlX = t => 1.5 * t + 0.5 * RL.a * t * t;
// any point's acceleration at speed v: a_G + α k × r − ω² r
export const rollA = (a, v) => { const w = v / RL.r, r = [RL.r * Math.cos(a), RL.r * Math.sin(a)], t = kx(-AL_RL, r); return [RL.a + t[0] - w * w * r[0], t[1] - w * w * r[1]]; };
// the opener: across the sheet and back to the start, at the text's 2 m/s
export const whX = u => 2.6 * Math.min(Math.max((u - 0.05) / 0.9, 0), 1);       // meters rolled
