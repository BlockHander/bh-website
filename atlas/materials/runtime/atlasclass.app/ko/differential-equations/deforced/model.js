// Forced oscillations model: every equation, solution and number in the chapter comes from here.
// Pure functions of the clock, no three.js.

// ---------- the clock (as in chapter 1) ----------
export const RUN = 12;
export const frac = (c, p = RUN) => (((c % p) + p) % p) / p;
export const sweep = (c, a, b, p = RUN) => a + (b - a) * (1 - Math.cos(2 * Math.PI * c / p)) / 2;
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const STILL = { res: 10, undet: 9, varpar: 6, beats: 10, steady: 5 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const grow = (c, end) => end * smooth(frac(c) / 0.8);

// ---------- opener and 4.4 · resonance: y″ + y = cos t, y(0) = y′(0) = 0 → y = (t/2) sin t ----------
export const RES_W = 1, RES_F = 1;
export const res = t => RES_F / (2 * RES_W) * t * Math.sin(RES_W * t);
export const resEnv = t => RES_F / (2 * RES_W) * t;
export const RES_T = 30;

// ---------- 4.1 · undetermined coefficients: y″ + 3y′ + 2y = 2t + 3 ----------
// try Y = At + B: 3A + 2(At + B) = 2t + 3 → A = 1, B = 0
export const UA = 1, UB = 0;
export const Yu = t => UA * t + UB;
export const undet = (c1, c2) => t => Yu(t) + c1 * Math.exp(-t) + c2 * Math.exp(-2 * t);
export const UND_IVP = undet(1, 0);                               // y(0) = 1, y′(0) = 0: y = t + e^(−t)
export const UND_FAMILY = [[3, -1], [-2, 1], [2, -3], [-1, -1]];
export const undC = c => { const th = 2 * Math.PI * frac(c); return [2.5 * Math.cos(th), 2.5 * Math.sin(th)]; };
export const UND_T = 5;

// ---------- 4.2 · variation of parameters: y″ + y = sec t on (−π/2, π/2) ----------
// y₁ = cos t, y₂ = sin t, W = 1; u₁′ = −y₂ g / W = −tan t, u₂′ = y₁ g / W = 1
export const u1 = t => Math.log(Math.cos(t)), u2 = t => t;
export const Yv = t => u1(t) * Math.cos(t) + u2(t) * Math.sin(t);
export const VP_A = 1.5;                                          // shown on (−1.5, 1.5)
export const vpT = c => sweep(c, -1.45, 1.45);

// ---------- 4.3 · beats: y″ + y = F cos ωt with ω near 1, from rest ----------
export const BF = 0.5, BW = 0.8, BW0 = 1;
export const BAMP = 2 * BF / (BW0 ** 2 - BW ** 2);                // 2.78
export const beats = t => BF / (BW0 ** 2 - BW ** 2) * (Math.cos(BW * t) - Math.cos(BW0 * t));
export const beatEnv = t => BAMP * Math.sin((BW0 - BW) / 2 * t);  // the slow envelope
export const BEAT_T = 4 * Math.PI / (BW0 - BW);                    // one full cycle of the envelope's sine: 62.8
export const BEAT_HALF = Math.PI / ((BW0 - BW) / 2);              // 31.4 between silences

// ---------- 4.5 · damped and forced: y″ + cy′ + y = cos ωt ----------
export const SM = 1, SK = 1, SC = 0.25, SF = 1;
export const amp = w => SF / Math.sqrt((SK - SM * w * w) ** 2 + (SC * w) ** 2);
export const phase = w => Math.atan2(SC * w, SK - SM * w * w);   // the lag, 0 to π
export const W_PEAK = Math.sqrt(SK / SM - SC * SC / (2 * SM * SM));
export const A_PEAK = amp(W_PEAK);
export const steadyW = c => sweep(c, 0.3, 2.2);
export const steady = w => t => amp(w) * Math.cos(w * t - phase(w));
export const STEADY_T = 20;
