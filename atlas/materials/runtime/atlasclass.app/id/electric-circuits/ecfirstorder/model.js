// First-order circuits model: a capacitor and an inductor driven by ramps, series and parallel combinations, the RC
// and RL natural responses, a step response, and an RC circuit under a square wave. Times are in milliseconds where
// the text says ms. Every number printed comes from here. Pure functions.

export const RUN = 12, STILL = 3.6;
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const flowPhase = (c, k) => frac(c / RUN * k);
// a time cursor that runs 0 → T over most of a run, then rests at T (and starts again)
export const cursor = (c, T) => T * smooth(0.04, 0.88, U(c));

// ---------- 6.1 a capacitor driven by a triangle wave of voltage ----------
export const CAP = { C: 1e-6, Vp: 10, T: 4 };              // 1 µF; 0 → 10 V in 2 ms, back in 2 ms (period 4 ms)
export const triV = t => { const u = frac(t / CAP.T); return CAP.Vp * (u < 0.5 ? 2 * u : 2 - 2 * u); };   // V, t in ms
export const capI = t => (frac(t / CAP.T) < 0.5 ? 1 : -1) * CAP.C * CAP.Vp / (CAP.T / 2 / 1000) * 1000;   // mA
export const CAP_I = CAP.C * CAP.Vp / (CAP.T / 2 / 1000) * 1000;   // 5 mA
export const CAP_W = 0.5 * CAP.C * CAP.Vp ** 2 * 1e6;             // µJ at the peak
export const scroll1 = c => 12 * U(c);                     // the window slides 12 ms (three periods) per run

// ---------- 6.2 an inductor driven by a triangle wave of current ----------
export const IND = { L: 10e-3, Ip: 2, T: 8 };             // 10 mH; 0 → 2 A in 4 ms, back in 4 ms
export const triI = t => { const u = frac(t / IND.T); return IND.Ip * (u < 0.5 ? 2 * u : 2 - 2 * u); };
export const IND_V = IND.L * IND.Ip / (IND.T / 2 / 1000);  // 5 V
export const indV = t => (frac(t / IND.T) < 0.5 ? 1 : -1) * IND_V;
export const IND_W = 0.5 * IND.L * IND.Ip ** 2 * 1000;     // mJ at the peak
export const scroll2 = c => 24 * U(c);                     // three periods per run

// ---------- 6.3 combinations ----------
export const PAIR = [6, 3];                                // µF, or mH
export const SUMP = PAIR[0] + PAIR[1], RECIP = PAIR[0] * PAIR[1] / (PAIR[0] + PAIR[1]);

// ---------- 6.4 RC natural response: 12 V on 5 µF, discharging through 2 kΩ ----------
export const RC = { V0: 12, R: 2e3, C: 5e-6 };
export const TAU_RC = RC.R * RC.C * 1000;                  // ms
export const vRC = t => RC.V0 * Math.exp(-t / TAU_RC);     // V, t in ms
export const iRC = t => vRC(t) / RC.R * 1000;              // mA
export const W_RC = 0.5 * RC.C * RC.V0 ** 2 * 1000;        // mJ stored at t = 0
export const T4 = 5 * TAU_RC;
export const FRACS = [1, 2, 3, 4, 5].map(n => Math.exp(-n));

// ---------- 6.5 RL natural response: 3 A in 40 mH, decaying through 8 Ω ----------
export const RL = { I0: 3, L: 40e-3, R: 8 };
export const TAU_RL = RL.L / RL.R * 1000;                  // ms
export const iRL = t => RL.I0 * Math.exp(-t / TAU_RL);
export const vRL = t => -RL.R * iRL(t);                    // the inductor's voltage, + where the current enters
export const W_RL = 0.5 * RL.L * RL.I0 ** 2 * 1000;        // mJ

// ---------- 6.6 step response: a 10 V source switched onto 1 kΩ and 100 µF, which starts at 2 V ----------
export const ST = { Vs: 10, R: 1e3, C: 100e-6, V0: 2 };
export const TAU_ST = ST.R * ST.C * 1000;                  // ms
export const vST = t => ST.Vs + (ST.V0 - ST.Vs) * Math.exp(-t / TAU_ST);
export const iST = t => (ST.Vs - vST(t)) / ST.R * 1000;    // mA
export const T_HALF = TAU_ST * Math.log((ST.Vs - ST.V0) / (ST.Vs - 6));   // when it reaches 6 V

// ---------- 6.7 a square wave into RC: 0/10 V, each half 2τ long ----------
export const SQ = { V: 10, tau: 1, half: 2 };              // in units of τ
// the periodic steady state: the capacitor swings between Vlo and Vhi
const e = Math.exp(-SQ.half / SQ.tau);
export const SQ_HI = SQ.V / (1 + e), SQ_LO = SQ.V * e / (1 + e);
export const sqIn = t => frac(t / (2 * SQ.half)) < 0.5 ? SQ.V : 0;
export const sqC = t => { const u = frac(t / (2 * SQ.half)) * 2 * SQ.half; return u < SQ.half ? SQ.V + (SQ_LO - SQ.V) * Math.exp(-u / SQ.tau) : SQ_HI * Math.exp(-(u - SQ.half) / SQ.tau); };
export const scroll7 = c => 12 * U(c);                     // three periods (each 4τ) per run
