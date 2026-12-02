// Kirchhoff's laws model: one ladder circuit carries most of the chapter (its nodes, its currents, its loops and its
// reduction); a divider pair and a Δ–Y pair carry the rest. Every number printed comes from here. Pure functions.
import { solve, ser, par } from '../net.js';

export const RUN = 12, STILL = 4;
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const wave = (c, p = RUN) => (1 - Math.cos(2 * Math.PI * c / p)) / 2;
export const sweep = (c, a, b, p = RUN) => a + (b - a) * wave(c, p);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const flowPhase = (c, k) => frac(c / RUN * k);

// ---------- the ladder: 36 V, R1 = 2 Ω in series, then R2 = 6 Ω down, R3 = 1 Ω across, R4 = 2 Ω down ----------
// nodes: 1 the source's + terminal, 2 between R1 and R2, 3 between R3 and R4, 0 ground
export const LAD = { V: 36, R1: 2, R2: 6, R3: 1, R4: 2 };
export const LAD_ELS = [{ k: 'V', p: 1, m: 0, V: LAD.V, id: 's' }, { k: 'R', a: 1, b: 2, R: LAD.R1 }, { k: 'R', a: 2, b: 0, R: LAD.R2 }, { k: 'R', a: 2, b: 3, R: LAD.R3 }, { k: 'R', a: 3, b: 0, R: LAD.R4 }];
const SL = solve(LAD_ELS);
export const V1 = SL.vr(1), V2 = SL.vr(2), V3 = SL.vr(3);
export const I1 = (V1 - V2) / LAD.R1, I2 = V2 / LAD.R2, I3 = (V2 - V3) / LAD.R3;   // through R1, R2, and R3 (= R4)
export const COUNT = { b: 5, n: 4 };                                                // branches, nodes (with ground)
export const LOOPS = COUNT.b - COUNT.n + 1;                                         // independent KVL equations
// the reduction, step by step
export const R34 = ser(LAD.R3, LAD.R4), R234 = par(LAD.R2, R34), REQ = ser(LAD.R1, R234);

// ---------- 2.3 KVL: a walk round the outer loop, potential against distance ----------
// segments: [kind, length, rise] — the source lifts by V, each resistor drops by its voltage, wires stay level
export const WALK = [['wire', 1, 0], ['src', 1.2, V1], ['wire', 1, 0], ['R1', 1.2, -(V1 - V2)], ['wire', 1, 0], ['R3', 1.2, -(V2 - V3)], ['wire', 1, 0], ['R4', 1.2, -V3], ['wire', 1, 0]];
export const WALK_L = WALK.reduce((s, w) => s + w[1], 0);
export function walkV(s) {
  let x = 0, v = 0;
  for (const [, len, rise] of WALK) { if (s <= x + len) return v + rise * clamp((s - x) / len, 0, 1); x += len; v += rise; }
  return v;
}
export const walkS = c => WALK_L * U(c);   // the walker goes round once per run, and arrives where it started

// ---------- 2.4 the voltage divider: 24 V across R1 = 2 kΩ and R2 (swept) ----------
export const DIV = { V: 24, R1: 2, R2: 6 };          // kΩ
export const vout = R2 => DIV.V * R2 / (DIV.R1 + R2);
export const r2 = c => Math.exp(sweep(c, Math.log(0.25), Math.log(10)));
export const VOUT = vout(DIV.R2);

// ---------- 2.5 the current divider: 6 A into 3 Ω ∥ 6 Ω ----------
export const CDIV = { I: 6, Ra: 3, Rb: 6 };
export const CDIV_REQ = par(CDIV.Ra, CDIV.Rb), CDIV_V = CDIV.I * CDIV_REQ;
export const IA = CDIV.I * (1 / CDIV.Ra) / (1 / CDIV.Ra + 1 / CDIV.Rb), IB = CDIV.I - IA;

// ---------- 2.7 Δ–Y: a Δ of 15, 30 and 45 Ω; Ra is opposite node a, and so on ----------
export const DELTA = { Ra: 15, Rb: 30, Rc: 45 };
const S7 = DELTA.Ra + DELTA.Rb + DELTA.Rc;
export const Y = { R1: DELTA.Rb * DELTA.Rc / S7, R2: DELTA.Rc * DELTA.Ra / S7, R3: DELTA.Ra * DELTA.Rb / S7 };   // R1 at node a, …
// check: the resistance between a and b, either way
export const RAB_DELTA = par(DELTA.Rc, DELTA.Ra + DELTA.Rb), RAB_Y = Y.R1 + Y.R2;
export const EQUAL = { R: 9, Y: 3 };                 // a balanced Δ of 9 Ω is a Y of 3 Ω
