// The pipelined processor: every number the pages quote and the figure draws. The pipeline follows the five-stage
// RISC-V pipeline of Harris and Harris (Digital Design and Computer Architecture, RISC-V Edition) and Patterson and
// Hennessy: the register file is written in the first half of a cycle and read in the second, branches are decided
// in EX. Element delays are the same hypothetical round numbers as Chapter 5; every timing is summed from them here.
// Each scene reads one clock through T(s, key).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));

export const RUN = { pipe0: 12, stages: 12, diagram: 14, hazard: 12, forward: 12, loaduse: 12, branch: 12, predict: 20, cpi: 10, wide: 12 };
export const STILL = { pipe0: 5.1, stages: 2, diagram: 11, hazard: 10, forward: 10, loaduse: 10, branch: 10, predict: 19.5, cpi: 8, wide: 10 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

// ---------- 6.1 the five stages and their delays (ps, hypothetical; Chapter 5's element delays) ----------
export const DL = { pcq: 40, mem: 200, rf: 100, mux: 30, alu: 120, setup: 60 };
export const STAGES = ['IF', 'ID', 'EX', 'MEM', 'WB'];
export const SNAME = { IF: "búsqueda de la instrucción", ID: "decodificación y lectura de registros", EX: "ejecución (ALU)", MEM: "memoria de datos", WB: "escritura del resultado" };
export const SD = { IF: DL.mem, ID: DL.rf, EX: DL.mux + DL.alu, MEM: DL.mem, WB: DL.mux + DL.rf };   // 200 100 150 200 130
export const REG = DL.pcq + DL.setup;                                // a pipeline register's overhead: 100 ps
export const TC_SC = DL.pcq + DL.mem + DL.rf + DL.mux + DL.alu + DL.mem + DL.mux + DL.setup;   // Chapter 5's lw path: 780 ps
export const TC_P = Math.max(...STAGES.map(s => SD[s])) + REG;       // 300 ps
export const LAT_P = STAGES.length * TC_P;                           // one instruction's latency: 1500 ps
export const SPEED_IDEAL = +(TC_SC / TC_P).toFixed(2);               // 2.6
export const stagesAt = t => ({ k: Math.min(STAGES.length - 1, Math.floor(t / RUN.stages * STAGES.length)) });

// ---------- the pipeline diagram ----------
// a row is one instruction: the cycle (from 1) it is fetched, and its cells in order; 'st' is a stall (it waits in ID),
// 'fl' a flushed slot (fetched, then thrown away)
export const cellsOf = (start, seq) => seq.map((s, i) => ({ c: start + i, s }));
export const cyclesFor = (k, n) => k + n - 1;
export const PIPE0 = ["lw x6, 8(x9)", "add x5, x6, x7", "sub x8, x10, x11", "sw x7, 4(x9)", "or x12, x13, x14"];
export const DIAG = PIPE0.map((asm, i) => ({ asm, cells: cellsOf(1 + i, STAGES) }));
export const DIAG_CYCLES = cyclesFor(STAGES.length, DIAG.length);   // 9
export const N_BIG = 1000, CYC_BIG = cyclesFor(STAGES.length, N_BIG);   // 1004
export const NS_SC = N_BIG * TC_SC / 1000, NS_P = CYC_BIG * TC_P / 1000; // 780 ns, 301.2 ns
export const SPEED_BIG = +(NS_SC / NS_P).toFixed(2);                 // 2.59
// the cycle shown at time t of a scene that plays n cycles over 80% of its loop
export const cycleAt = (t, key, n) => Math.min(n, Math.floor(t / (RUN[key] * 0.8) * n) + 1);

// 6.3 a data hazard, no forwarding: sub needs x5, which add writes in WB (cycle 5); sub reads it in the second half
// of cycle 5, so it waits in ID for two cycles
export const HAZ = [
  { asm: "add x5, x6, x7", cells: cellsOf(1, STAGES) },
  { asm: "sub x8, x5, x9", cells: cellsOf(2, ['IF', 'st', 'st', 'ID', 'EX', 'MEM', 'WB']) },
];
export const HAZ_STALLS = HAZ[1].cells.filter(x => x.s === 'st').length;   // 2
// 6.4 forwarding: the ALU result goes straight from the EX/MEM register (and the MEM/WB register) to the next ALU
export const FWD = [
  { asm: "add x5, x6, x7", cells: cellsOf(1, STAGES) },
  { asm: "sub x8, x5, x9", cells: cellsOf(2, STAGES) },
  { asm: "or x10, x5, x12", cells: cellsOf(3, STAGES) },
];
// 6.5 the load-use hazard: lw's value exists only at the end of MEM (cycle 4); add's EX must wait to cycle 5
export const LU = [
  { asm: "lw x5, 0(x9)", cells: cellsOf(1, STAGES) },
  { asm: "add x6, x5, x7", cells: cellsOf(2, ['IF', 'ID', 'st', 'EX', 'MEM', 'WB']) },
];
// 6.6 a taken branch decided in EX (cycle 3): the two instructions fetched behind it are flushed
export const BR = [
  { asm: "beq x5, x6, L", cells: cellsOf(1, STAGES) },
  { asm: "add x7, x8, x9", cells: cellsOf(2, ['fl', 'fl']) },
  { asm: "sub x10, x11, x12", cells: cellsOf(3, ['fl']) },
  { asm: "L: or x13, x14, x15", cells: cellsOf(4, STAGES) },
];
export const BR_PENALTY = BR[1].cells.length;                        // 2 cycles lost
export const isStage = s => STAGES.includes(s);

// ---------- 6.7 branch prediction: a loop branch taken 9 times, then not taken; the loop runs twice ----------
export const LOOP_N = 10;
export const TRACE = [...Array(2)].flatMap(() => [...Array(LOOP_N)].map((_, i) => (i < LOOP_N - 1 ? 1 : 0)));
// a 1-bit predictor remembers the last outcome; a 2-bit counter (0..3, predict taken at 2 or 3) needs two misses to flip
export function predict(bits, start) {
  let st = start; const out = [];
  for (const y of TRACE) {
    const p = bits === 1 ? st : +(st >= 2);
    out.push({ st, p, y, ok: p === y });
    st = bits === 1 ? y : Math.max(0, Math.min(3, st + (y ? 1 : -1)));
  }
  return out;
}
export const P1 = predict(1, 1), P2 = predict(2, 3);   // both start having seen the loop before: last taken / strongly taken
// accuracy over the second run of the loop (the steady state)
const second = r => r.slice(LOOP_N);
export const MISS1 = second(P1).filter(x => !x.ok).length, MISS2 = second(P2).filter(x => !x.ok).length;   // 2, 1
export const ACC1 = 1 - MISS1 / LOOP_N, ACC2 = 1 - MISS2 / LOOP_N;   // 0.8, 0.9
export const STATE2 = ["fuertemente no tomado", "débilmente no tomado", "débilmente tomado", "fuertemente tomado"];
export const predictAt = t => ({ k: Math.min(TRACE.length - 1, Math.floor(t / (RUN.predict * 0.95) * TRACE.length)) });

// ---------- 6.8 CPI with stalls (a hypothetical instruction mix) ----------
export const MIX = { loads: 0.25, loadUse: 0.4, branches: 0.15, mispredict: 0.1 };
export const CPI_LU = +(MIX.loads * MIX.loadUse * 1).toFixed(4);            // 0.1
export const CPI_BR = +(MIX.branches * MIX.mispredict * BR_PENALTY).toFixed(4); // 0.03
export const CPI_P = +(1 + CPI_LU + CPI_BR).toFixed(4);                     // 1.13
export const PS_P = +(CPI_P * TC_P).toFixed(1);                             // 339 ps per instruction
export const SPEED_REAL = +(TC_SC / PS_P).toFixed(2);                       // 2.3
export const cpiAt = t => ({ k: Math.min(2, Math.floor(t / RUN.cpi * 3)) });

// ---------- 6.9 a 2-wide superscalar: two instructions enter each cycle ----------
export const WIDE_N = 8, WIDTH = 2;
export const WIDE = [...Array(WIDE_N)].map((_, i) => ({ asm: `instruction ${i + 1}`, cells: cellsOf(1 + Math.floor(i / WIDTH), STAGES) }));
export const WIDE_CYCLES = Math.max(...WIDE.map(r => r.cells.at(-1).c));   // 8
export const WIDE_IPC = WIDTH;
