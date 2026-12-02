// Node and mesh analysis model: five small circuits, each solved here by the network solver (net.js), so every node
// voltage and mesh current the text prints is computed, not typed. Pure functions.
import { solve } from '../net.js';

export const RUN = 12, STILL = 4;
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const flowPhase = (c, k) => frac(c / RUN * k);
export const pulse = c => (1 - Math.cos(2 * Math.PI * c / RUN)) / 2;

// ---------- 3.1 nodal: 5 A into node 1, 3 A into node 2; 2 Ω (1–ground), 4 Ω (1–2), 8 Ω (2–ground) ----------
export const N1 = { Ia: 5, Ib: 3, R1: 2, R2: 4, R3: 8 };
const S1 = solve([{ k: 'I', from: 0, to: 1, I: N1.Ia }, { k: 'I', from: 0, to: 2, I: N1.Ib }, { k: 'R', a: 1, b: 0, R: N1.R1 }, { k: 'R', a: 1, b: 2, R: N1.R2 }, { k: 'R', a: 2, b: 0, R: N1.R3 }]);
export const N1V = [S1.vr(1), S1.vr(2)];

// ---------- 3.2 supernode: 5 A into node 1, 2 Ω (1–ground), an 8 V source from node 1 (−) to node 2 (+), 4 Ω (2–ground) ----------
export const N2 = { I: 5, R1: 2, Vs: 8, R2: 4 };
const S2 = solve([{ k: 'I', from: 0, to: 1, I: N2.I }, { k: 'R', a: 1, b: 0, R: N2.R1 }, { k: 'V', p: 2, m: 1, V: N2.Vs, id: 'v' }, { k: 'R', a: 2, b: 0, R: N2.R2 }]);
export const N2V = [S2.vr(1), S2.vr(2)];
export const N2IS = S2.ir('v');                       // the source's current, + terminal in

// ---------- 3.3 a dependent source: 16 V through 2 Ω to node 1, 2 Ω from 1 to 2, 4 Ω (2–ground), and 2·i_x into node 2,
// where i_x is the current through the first 2 Ω (from the source toward node 1) ----------
export const N3 = { Vs: 16, R1: 2, R2: 2, R3: 4, beta: 2 };
// node 3 sits between the source and R1; a 0 V source in series reads i_x
const S3 = solve([{ k: 'V', p: 3, m: 0, V: N3.Vs, id: 's' }, { k: 'V', p: 3, m: 4, V: 0, id: 'x' }, { k: 'R', a: 4, b: 1, R: N3.R1 }, { k: 'R', a: 1, b: 2, R: N3.R2 }, { k: 'R', a: 2, b: 0, R: N3.R3 }, { k: 'F', from: 0, to: 2, ctl: 'x', beta: N3.beta }]);
export const N3V = [S3.vr(1), S3.vr(2)], N3IX = S3.ir('x');

// ---------- 3.4 mesh: 8 V (left, + up), 2 Ω (top left), 4 Ω (middle, shared), 6 Ω (top right), 2 V (right, + at the bottom) ----------
// nodes: 1 top left, 2 top middle, 3 top right; ground the bottom wire
export const ME = { V1: 8, R1: 2, R2: 4, R3: 6, V2: 2 };
const S4 = solve([{ k: 'V', p: 1, m: 0, V: ME.V1, id: 'a' }, { k: 'R', a: 1, b: 2, R: ME.R1 }, { k: 'R', a: 2, b: 0, R: ME.R2 }, { k: 'R', a: 2, b: 3, R: ME.R3 }, { k: 'V', p: 0, m: 3, V: ME.V2, id: 'b' }]);
export const MEI = [-S4.ir('a'), -S4.ir('b')];        // mesh currents, clockwise: i1 up through V1, i2 down through V2 (− to + inside: V2 drives it)
export const MEV = S4.vr(2), MEV3 = S4.vr(3);         // the one node voltage that matters, and the right-hand top node
export const MER2 = MEI[0] - MEI[1];                  // down through the shared 4 Ω

// ---------- 3.5 supermesh: 20 V (left), 2 Ω (top left), a 2 A source up the middle, 2 Ω (top right), 4 Ω (right) ----------
export const SM = { V: 20, R1: 2, Is: 2, R2: 2, R3: 4 };
// nodes: 1 top left, 2 top middle, 3 top right
const S5 = solve([{ k: 'V', p: 1, m: 0, V: SM.V, id: 'a' }, { k: 'R', a: 1, b: 2, R: SM.R1 }, { k: 'I', from: 0, to: 2, I: SM.Is }, { k: 'R', a: 2, b: 3, R: SM.R2 }, { k: 'R', a: 3, b: 0, R: SM.R3 }]);
export const SMI = [-S5.ir('a'), S5.vr(3) / SM.R3];   // i1 through the source and 2 Ω, i2 through the right-hand resistors
export const SMV = [S5.vr(2), S5.vr(3)];

// ---------- 3.6 counting equations ----------
export const COUNT = { nodal: 1, mesh: 2 };          // for the 3.4 circuit: one unknown node, two meshes
