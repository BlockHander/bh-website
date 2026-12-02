// Circuit variables and elements model: every number the chapter prints and every curve it draws comes from here.
// Pure functions, no three.js.
import { solve } from '../net.js';

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 12;                             // seconds
export const STILL = 4.2;
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const wave = (c, p = RUN) => (1 - Math.cos(2 * Math.PI * c / p)) / 2;
export const sweep = (c, a, b, p = RUN) => a + (b - a) * wave(c, p);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
// charge dots: k whole spacings per run, so the loop closes; k grows with the current
export const flowPhase = (c, k) => frac(c / RUN * k);

// ---------- constants ----------
export const E_CHARGE = 1.602176634e-19;           // C, exact in the SI since 2019
export const PER_AMP = 1 / E_CHARGE;               // electrons per second in 1 A: ≈ 6.24 × 10¹⁸

// ---------- opener: a 12 V source across a 4 Ω resistor ----------
export const OPEN = { V: 12, R: 4 };
export const OPEN_I = OPEN.V / OPEN.R, OPEN_P = OPEN.V * OPEN_I;

// ---------- 1.1 charge and current: q(t) = Q0(1 − e^(−t/τ)), so i = dq/dt = (Q0/τ)e^(−t/τ) ----------
export const Q0 = 10, TAU1 = 2;                    // mC, s
export const q1 = t => Q0 * (1 - Math.exp(-t / TAU1));            // mC
export const i1 = t => Q0 / TAU1 * Math.exp(-t / TAU1);           // mA (mC/s)
export const T1 = 2;                               // the moment worked in the text
export const t1 = c => sweep(c, 0.2, 8);
export const WIRE_I = 2;                           // A, the wire on the left of the figure
export const WIRE_N = WIRE_I * PER_AMP;            // electrons per second through it

// ---------- 1.2 voltage, power and the passive sign convention ----------
export const VA = 12, IA = 2;                      // V across each element, A through it
export const PA = VA * IA, PB = -VA * IA;          // A: current enters +, absorbs; B: current leaves +, delivers

// ---------- 1.3 energy: a heater on high for 1 h, then low for 1 h ----------
export const HI3 = 1.5, LO3 = 0.5, T3 = [1, 2];    // kW, kW, hours (hypothetical appliance)
export const p3 = t => t < 0 ? 0 : t < T3[0] ? HI3 : t < T3[1] ? LO3 : 0;
export const w3 = t => HI3 * clamp(t, 0, T3[0]) + LO3 * clamp(t - T3[0], 0, T3[1] - T3[0]);   // kWh so far
export const W3 = w3(T3[1]), MJ3 = W3 * 3.6;       // 1 kWh = 3.6 MJ
export const PRICE3 = 0.15;                        // $/kWh, hypothetical
export const t3 = c => 2.4 * smooth(0.05, 0.85, U(c));
// a falling power: v = 10 V, i = 2e^(−t) A, so p = 20e^(−t) W and w(∞) = 20 J
export const V3B = 10, I3B = 2, W3B = V3B * I3B;

// ---------- 1.4 ideal sources: a 6 V source and a 2 A source, each with a load that changes ----------
export const VS4 = 6, IS4 = 2;
export const load4 = c => Math.exp(sweep(c, Math.log(1.5), Math.log(12)));   // the load, 1.5 Ω → 12 Ω and back
export const vsOp = R => [VS4 / R, VS4];           // [i, v]: the voltage source holds v, the load sets i
export const isOp = R => [IS4, IS4 * R];           // the current source holds i, the load sets v
export const DEP4 = { mu: 5, r: 200, g: 0.04, beta: 50 };   // example gains: V/V, Ω, S, A/A

// ---------- 1.5 Ohm's law: three resistors' i–v lines, a voltage sweeping across them ----------
export const RS5 = [2, 4, 8];                      // Ω
export const v5 = c => sweep(c, -8, 8);
export const RHO_CU = 1.68e-8;                     // Ω·m, copper at 20 °C
export const WIRE5 = { L: 10, d: 1.0e-3 };         // m, m (a 10 m run of 1.0 mm wire)
export const A5 = Math.PI * (WIRE5.d / 2) ** 2;
export const R5 = RHO_CU * WIRE5.L / A5;

// ---------- 1.6 power balance: 12 V across 4 Ω and 6 Ω in parallel ----------
export const BAL = { V: 12, R1: 4, R2: 6 };
const S6 = solve([{ k: 'V', p: 1, m: 0, V: BAL.V, id: 's' }, { k: 'R', a: 1, b: 0, R: BAL.R1 }, { k: 'R', a: 1, b: 0, R: BAL.R2 }]);
export const I61 = BAL.V / BAL.R1, I62 = BAL.V / BAL.R2;
export const IS6 = -S6.ir('s');                    // the source's current out of its + terminal
export const PS6 = BAL.V * S6.ir('s'), P61 = BAL.V * I61, P62 = BAL.V * I62;   // absorbed, by the passive convention
