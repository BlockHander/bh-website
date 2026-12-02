// Sinusoids and phasors model: US mains (120 V rms, 60 Hz), rms and average power into a 100 W lamp, adding two
// sinusoids as phasors, the three elements' impedances, a series RL circuit solved with net.js at ω = 1000 rad/s, its
// average, reactive and apparent power, and power-factor correction. Times are in ms. Every number printed comes from
// here. Pure functions.
import { solve, cx, add, mul, div, abs, arg, polar, deg, rad } from '../net.js';

export const RUN = 12, STILL = 2.2;
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export { abs, arg, deg, polar, add };

// ---------- 8.1 the sinusoid: US mains ----------
export const MAINS = { Vrms: 120, f: 60 };
export const VM = MAINS.Vrms * Math.SQRT2;                  // 169.7 V peak
export const OMEGA = 2 * Math.PI * MAINS.f;                 // 377 rad/s
export const T_MS = 1000 / MAINS.f;                         // 16.67 ms
export const vMains = t => VM * Math.cos(OMEGA * t / 1000); // t in ms
export const scrollM = c => 2 * T_MS * U(c);                // two periods per run, so the loop closes
export const thM = c => OMEGA * scrollM(c) / 1000;          // the phasor's angle now

// ---------- 8.2 rms: the same mains into a 100 W lamp (144 Ω) ----------
export const LAMP = MAINS.Vrms ** 2 / 100;                  // 144 Ω
export const pLamp = t => vMains(t) ** 2 / LAMP;            // W
export const P_LAMP = MAINS.Vrms ** 2 / LAMP, P_PEAK = VM ** 2 / LAMP;

// ---------- 8.3 adding sinusoids: 3 cos ωt + 4 sin ωt = 3∠0° + 4∠−90° ----------
export const A1 = polar(3, 0), A2 = polar(4, rad(-90));
export const SUM = add(A1, A2);                             // 5∠−53.13°
export const W1 = 1;                                        // rad/ms (= 1000 rad/s) for the time graphs
export const at = (P, t) => abs(P) * Math.cos(W1 * t + arg(P));   // the sinusoid a phasor stands for
export const scrollW = c => 2 * 2 * Math.PI * U(c);         // two periods (2π ms each) per run
export const thW = c => W1 * scrollW(c);

// ---------- 8.4 impedance at ω = 1000 rad/s ----------
export const W = 1000;                                      // rad/s
export const PART = { R: 30, L: 40e-3, C: 25e-6 };
export const Z_R = cx(PART.R), Z_L = cx(0, W * PART.L), Z_C = cx(0, -1 / (W * PART.C));   // 30, j40, −j40 Ω

// ---------- 8.5 a series RL circuit: 100∠0° V, 30 Ω, 40 mH ----------
export const VS = 100;                                      // V peak
const S5 = solve([{ k: 'V', p: 1, m: 0, V: VS, id: 's' }, { k: 'R', a: 1, b: 2, R: PART.R }, { k: 'L', a: 2, b: 0, L: PART.L }], W);
export const Z_RL = add(Z_R, Z_L);                          // 30 + j40 = 50∠53.13°
export const I5 = mul(S5.i('s'), cx(-1));                   // the current delivered by the source, round the loop
export const VR5 = mul(I5, Z_R), VL5 = S5.v(2);
export const THETA = arg(Z_RL);                             // 53.13°: the current lags the voltage

// ---------- 8.6 ac power in that circuit ----------
export const VRMS = VS / Math.SQRT2, IRMS = abs(I5) / Math.SQRT2;
export const P_AVG = VRMS * IRMS * Math.cos(THETA), Q = VRMS * IRMS * Math.sin(THETA), S_APP = VRMS * IRMS;
export const PF = Math.cos(THETA);
export const v6 = t => VS * Math.cos(W1 * t), i6 = t => at(I5, t), p6 = t => v6(t) * i6(t);

// ---------- 8.7 power-factor correction: a capacitor across the load ----------
export const C_PF = Q / (W * VRMS ** 2);                    // the capacitor that cancels Q: 16 µF
const S7 = solve([{ k: 'V', p: 1, m: 0, V: VS, id: 's' }, { k: 'R', a: 1, b: 2, R: PART.R }, { k: 'L', a: 2, b: 0, L: PART.L }, { k: 'C', a: 1, b: 0, C: C_PF }], W);
export const I7 = mul(S7.i('s'), cx(-1));                   // the source's current with the capacitor fitted
export const IC7 = div(cx(VS), cx(0, -1 / (W * C_PF)));
export const i7 = t => at(I7, t);
export const pfK = c => (1 - Math.cos(2 * Math.PI * c / RUN)) / 2;   // how much of the capacitor is fitted, 0 → 1 → 0
export const iSrc = k => add(I5, polar(abs(IC7) * k, Math.PI / 2));
