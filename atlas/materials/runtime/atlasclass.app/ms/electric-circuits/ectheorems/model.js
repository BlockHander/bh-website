// Circuit theorems model: superposition, source transformation, Thévenin and Norton equivalents, a test source on a
// network with a dependent source, and maximum power transfer. Every number printed comes from here, solved with
// net.js where a circuit is solved. Pure functions.
import { solve, par } from '../net.js';

export const RUN = 12, STILL = 4.5;
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const wave = (c, p = RUN) => (1 - Math.cos(2 * Math.PI * c / p)) / 2;
export const sweep = (c, a, b, p = RUN) => a + (b - a) * wave(c, p);
export const flowPhase = (c, k) => frac(c / RUN * k);

// ---------- 4.1 superposition: 12 V through 6 Ω to node v; 3 Ω from v to ground; 3 A into v ----------
export const SP = { Vs: 12, R1: 6, R2: 3, Is: 3 };
const vOf = (Vs, Is) => solve([{ k: 'V', p: 1, m: 0, V: Vs, id: 's' }, { k: 'R', a: 1, b: 2, R: SP.R1 }, { k: 'R', a: 2, b: 0, R: SP.R2 }, { k: 'I', from: 0, to: 2, I: Is }]).vr(2);
export const V_BOTH = vOf(SP.Vs, SP.Is), V_VS = vOf(SP.Vs, 0), V_IS = vOf(0, SP.Is);
export const P_BOTH = V_BOTH ** 2 / SP.R2, P_PARTS = V_VS ** 2 / SP.R2 + V_IS ** 2 / SP.R2;   // power is not superposable

// ---------- 4.2 source transformation: 12 V with 6 Ω in series ↔ 2 A with 6 Ω in parallel, same load ----------
export const ST = { Vs: 12, R: 6 };
export const ST_I = ST.Vs / ST.R;
export const loadT = c => Math.exp(sweep(c, Math.log(1), Math.log(30)));
export const vLoadV = RL => ST.Vs * RL / (ST.R + RL);                 // series form, a divider
export const vLoadI = RL => ST_I * par(ST.R, RL);                     // parallel form, the current times R ∥ RL

// ---------- 4.3–4.4 Thévenin and Norton: 24 V, 6 Ω, 12 Ω to ground, 4 Ω out to terminal a ----------
export const TH = { Vs: 24, R1: 6, R2: 12, R3: 4 };
const net = RL => [{ k: 'V', p: 1, m: 0, V: TH.Vs, id: 's' }, { k: 'R', a: 1, b: 2, R: TH.R1 }, { k: 'R', a: 2, b: 0, R: TH.R2 }, { k: 'R', a: 2, b: 3, R: TH.R3 }, ...(RL === undefined ? [] : RL === 0 ? [{ k: 'V', p: 3, m: 0, V: 0, id: 'sc' }] : [{ k: 'R', a: 3, b: 0, R: RL }])];
export const VTH = solve(net()).vr(3);                                // open circuit: no current in R3
export const ISC = solve(net(0)).ir('sc');                            // short circuit current, a → b through the short
export const RTH = VTH / ISC;
export const RTH_DIRECT = par(TH.R1, TH.R2) + TH.R3;                 // sources off: 24 V shorted
export const loadTh = c => Math.exp(sweep(c, Math.log(0.6), Math.log(60)));
export const iLoad = RL => solve(net(RL)).vr(3) / RL;                 // the full network with the load
export const vTerm = i => VTH - RTH * i;                              // the terminal line, v against i
export const RL_EX = 8;                                               // a load worked in the text

// ---------- 4.5 a dependent source: 4 Ω across a–b, and a CCCS of 0.5 i_x pushing into a ----------
export const DS = { R: 4, beta: 0.5, vT: 1 };
// test voltage vT at a: i_x = vT/R through the resistor, the CCCS returns beta·i_x, the test source supplies the rest
const SD = solve([{ k: 'V', p: 1, m: 0, V: DS.vT, id: 't' }, { k: 'V', p: 1, m: 2, V: 0, id: 'x' }, { k: 'R', a: 2, b: 0, R: DS.R }, { k: 'F', from: 0, to: 1, ctl: 'x', beta: DS.beta }]);
export const DS_IX = SD.ir('x'), DS_IT = -SD.ir('t');
export const DS_RTH = DS.vT / DS_IT;

// ---------- 4.6 maximum power transfer, into the 4.3 network's load ----------
export const pLoad = RL => (VTH / (RTH + RL)) ** 2 * RL;
export const PMAX = VTH ** 2 / (4 * RTH);
export const eff = RL => RL / (RTH + RL);                             // the share of the source's power the load gets
export const loadP = c => sweep(c, 1, 40);
