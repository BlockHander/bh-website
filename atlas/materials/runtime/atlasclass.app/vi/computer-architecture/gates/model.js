// Combinational logic: every number and truth table the pages quote and the figure draws. Outputs are computed from
// the gate functions here, never typed. Gate delays are hypothetical round numbers, labelled so in the text; real ones
// depend on the process, the load and the transistor sizes. Each scene reads one clock through T(s, key).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { fa0: 16, cmos: 12, gates: 12, demorgan: 12, sop: 16, mux: 16, half: 12, ripple: 16, alu: 15, delay: 16 };
export const STILL = { fa0: 14.5, cmos: 9, gates: 10.5, demorgan: 4.5, sop: 14.5, mux: 6.5, half: 10.5, ripple: 12, alu: 1.5, delay: 12 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

export const AND = (a, b) => a & b, OR = (a, b) => a | b, XOR = (a, b) => a ^ b, NOT = a => 1 - a;
export const NAND = (a, b) => NOT(AND(a, b)), NOR = (a, b) => NOT(OR(a, b)), XNOR = (a, b) => NOT(XOR(a, b));
export const GATES = [['AND', AND, "cả hai đều là 1"], ['OR', OR, "một trong hai là 1"], ['XOR', XOR, "đúng một đầu vào là 1"], ['NAND', NAND, "không phải cả hai đều là 1"], ['NOR', NOR, "không có đầu vào nào là 1"], ['NOT', a => NOT(a), "đầu vào ngược lại"]];
// every combination of n inputs, in counting order (the rows of a truth table); row r's input i is bit n−1−i of r
export const rows = n => Array.from({ length: 2 ** n }, (_, r) => Array.from({ length: n }, (_, i) => (r >> (n - 1 - i)) & 1));
// which row of 2^n the clock is on: each row held for an equal share of the loop
export const rowAt = (t, run, n) => Math.min(2 ** n - 1, Math.floor(t / run * 2 ** n));

// ---------- the full adder (opener, 2.6, 2.9) ----------
export const fullAdder = (a, b, c) => { const x = XOR(a, b); return { x, s: XOR(x, c), g: AND(a, b), p: AND(x, c), cout: OR(AND(a, b), AND(x, c)) }; };
export const FA_ROWS = rows(3).map(([a, b, c]) => ({ a, b, c, ...fullAdder(a, b, c) }));

// ---------- 2.1 transistors: the CMOS inverter ----------
// input low: the pMOS (to the supply) conducts and the output is pulled up to 1; input high: the nMOS (to ground)
export const cmosAt = t => { const u = t / RUN.cmos; return { a: u >= 0.5 ? 1 : 0, sw: ss(0.42, 0.5, u) - ss(0.92, 1.0, u) }; };
export const NAND_T = 4, NOT_T = 2, AND_T = NAND_T + NOT_T;   // transistor counts in CMOS

// ---------- 2.3 De Morgan ----------
export const DM_ROWS = rows(2).map(([a, b]) => ({ a, b, nand: NAND(a, b), orInv: OR(NOT(a), NOT(b)), nor: NOR(a, b), andInv: AND(NOT(a), NOT(b)) }));

// ---------- 2.4 sum of products: the majority function ----------
export const MAJ = (a, b, c) => (a + b + c >= 2 ? 1 : 0);
export const MAJ_ROWS = rows(3).map(([a, b, c]) => ({ a, b, c, y: MAJ(a, b, c) }));
export const MINTERMS = MAJ_ROWS.filter(r => r.y);                      // the four rows where the output is 1
export const SOP = (a, b, c) => OR(OR(AND(a, b), AND(a, c)), AND(b, c));   // simplified: AB + AC + BC

// ---------- 2.5 the multiplexer ----------
export const MUX = (s, d0, d1) => OR(AND(NOT(s), d0), AND(s, d1));
export const MUX_ROWS = rows(3).map(([s, d1, d0]) => ({ s, d1, d0, y: MUX(s, d0, d1) }));
export const DEC = (a1, a0) => [0, 1, 2, 3].map(k => +(k === a1 * 2 + a0));   // 2-to-4 decoder: one output high

// ---------- 2.6 the half adder ----------
export const HA_ROWS = rows(2).map(([a, b]) => ({ a, b, s: XOR(a, b), c: AND(a, b) }));

// ---------- 2.7 ripple-carry ----------
export const RW = 4;
export const RA = 0b1011, RB = 0b0110;
export const RSUM = RA + RB;                       // 17: a fifth bit, the carry out
export const ripple = (a, b, n = RW, cin = 0) => { const c = [cin], s = []; for (let i = 0; i < n; i++) { const f = fullAdder((a >> i) & 1, (b >> i) & 1, c[i]); s.push(f.s); c.push(f.cout); } return { s, c }; };
export const RIP = ripple(RA, RB);
export const T_FA = 100;                            // ps per stage, carry in to carry out (hypothetical)
export const rippleAt = t => { const u = t / RUN.ripple; return { k: u < 0.08 ? 0 : Math.min(RW, Math.floor((u - 0.08) / 0.15) + 1), fade: 1 - ss(0.9, 0.98, u) }; };
export const W32 = 32, T32 = W32 * T_FA;            // 3200 ps for a 32-bit ripple adder

// ---------- 2.8 the ALU ----------
export const AW = 8;
export const AA = 12, AB = 10;
const w = x => ((x % 2 ** AW) + 2 ** AW) % 2 ** AW;
export const OPS = [['add', (a, b) => w(a + b), '000'], ['sub', (a, b) => w(a - b), '001'], ['and', (a, b) => a & b, '010'], ['or', (a, b) => a | b, '011'], ['slt', (a, b) => +(a < b), '101']];
export const SUBX = w(AA + w(~AB) + 1);            // subtraction as A + (inverted B) + 1
export const aluAt = t => { const u = t / RUN.alu; return { k: Math.min(OPS.length - 1, Math.floor(u * OPS.length)) }; };

// ---------- 2.9 propagation delay: the full adder's paths ----------
export const D = { xor: 60, and: 30, or: 35 };      // ps (hypothetical)
// every input-to-output path through the full adder, as the gates it passes
export const PATHS = [
  ["A → XOR → XOR → S", ['x1', 'x2'], 'S'], ["A → XOR → AND → OR → Cout", ['x1', 'a2', 'o1'], "Cout"], ["A → AND → OR → Cout", ['a1', 'o1'], "Cout"],
  ["Cin → XOR → S", ['x2'], 'S'], ["Cin → AND → OR → Cout", ['a2', 'o1'], "Cout"],
];
export const KIND = { x1: 'xor', x2: 'xor', a1: 'and', a2: 'and', o1: 'or' };
export const pathDelay = p => p[1].reduce((s, g) => s + D[KIND[g]], 0);
export const CRIT = PATHS.reduce((b, p) => pathDelay(p) > pathDelay(b) ? p : b);
export const delayAt = t => { const u = t / RUN.delay; return { k: Math.min(PATHS.length - 1, Math.floor(u * PATHS.length)) }; };
