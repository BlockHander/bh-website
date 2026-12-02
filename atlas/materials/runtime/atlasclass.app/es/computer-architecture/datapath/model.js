// The single-cycle processor: every number and control value the pages quote and the figure draws. The datapath and
// its control follow the single-cycle RISC-V design of Harris and Harris (Digital Design and Computer Architecture,
// RISC-V Edition), simplified to lw, sw, R-type and beq (no jal, so the result multiplexer has two inputs). Element
// delays are hypothetical round numbers, labelled so in the text; every path delay is summed from them here.
// Each scene reads one clock through T(s, key).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { dp0: 16, parts: 21, lw: 12, sw: 12, rtype: 12, beq: 12, control: 16, perf: 12, amdahl: 12 };
export const STILL = { dp0: 2, parts: 13, lw: 10, sw: 10, rtype: 10, beq: 10, control: 2, perf: 9, amdahl: 9 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
export const hex = (x, n = 4) => '0x' + (x >>> 0).toString(16).toUpperCase().padStart(n, '0');

// ---------- the elements ----------
export const PARTS = [['pc', "Contador de programa", "un registro de 32 bits que guarda la dirección de la instrucción actual"], ['imem', "Memoria de instrucciones", "lee la instrucción en la dirección del PC"],
  ['rf', "Banco de registros", "dos puertos de lectura y uno de escritura, que se escribe en el flanco del reloj"], ['imm', "Extensor de inmediato", "saca la constante de la instrucción y la extiende con signo a 32 bits"],
  ['alu', 'ALU', "calcula el resultado, o la dirección"], ['dmem', "Memoria de datos", "la leen las cargas y la escriben los stores en el flanco del reloj"],
  ['add4', "Sumador PC + 4", "la dirección de la siguiente instrucción"], ['addbr', "Sumador de saltos", "PC + desplazamiento: el destino del salto"], ['ctl', "Unidad de control", "decodifica el opcode en señales de control"]];
export const partsAt = t => ({ k: Math.min(PARTS.length - 1, Math.floor(t / RUN.parts * PARTS.length)) });

// ---------- the wires each instruction uses, in the order the signal reaches them ----------
const NEXT = ['pc_add4', 'add4_mux', 'mux_pc'];
export const PATH = {
  lw: [['pc_imem'], ['i_a1', 'i_imm', 'i_a3', 'i_ctl'], ['rd1_alu', 'imm_mux'], ['mux_alu'], ['alu_dmem'], ['dmem_res'], ['res_rf'], NEXT],
  sw: [['pc_imem'], ['i_a1', 'i_a2', 'i_imm', 'i_ctl'], ['rd1_alu', 'imm_mux', 'rd2_dmem'], ['mux_alu'], ['alu_dmem'], [], [], NEXT],
  rtype: [['pc_imem'], ['i_a1', 'i_a2', 'i_a3', 'i_ctl'], ['rd1_alu', 'rd2_mux'], ['mux_alu'], ['alu_res'], ['res_rf'], [], NEXT],
  beq: [['pc_imem'], ['i_a1', 'i_a2', 'i_imm', 'i_ctl'], ['rd1_alu', 'rd2_mux', 'pc_br', 'imm_br'], ['mux_alu', 'br_mux'], ['zero'], ['mux_pc'], [], []],
};
// how many stages of the path have lit by time t (the last stage stays until the loop's end)
export const pathAt = (t, key) => { const u = t / RUN[key], n = PATH[key].length; return { n: u > 0.92 ? 0 : Math.min(n, Math.floor(u / 0.8 * n) + 1) }; };
export const litSet = (key, n) => new Set(PATH[key].slice(0, n).flat());

// ---------- the example instructions (hypothetical register contents) ----------
export const EX = {
  lw: { asm: "lw x6, 8(x9)", regs: { x9: 0x2000 }, mem: { 0x2008: 77 } },
  sw: { asm: "sw x7, 4(x9)", regs: { x9: 0x2000, x7: 15 } },
  rtype: { asm: "add x5, x6, x7", regs: { x6: 30, x7: 12 } },
  beq: { asm: "beq x5, x6, 16", regs: { x5: 4, x6: 4 }, pc: 0x1000 },
};
EX.lw.addr = EX.lw.regs.x9 + 8; EX.lw.val = EX.lw.mem[EX.lw.addr];
EX.sw.addr = EX.sw.regs.x9 + 4;
EX.rtype.val = EX.rtype.regs.x6 + EX.rtype.regs.x7;
EX.beq.taken = EX.beq.regs.x5 === EX.beq.regs.x6; EX.beq.target = EX.beq.pc + 16; EX.beq.next = EX.beq.taken ? EX.beq.target : EX.beq.pc + 4;

// ---------- the main decoder ----------
export const SIGNALS = ['RegWrite', 'ImmSrc', 'ALUSrc', 'MemWrite', 'ResultSrc', "Rama", 'ALUOp'];
export const CONTROL = {
  lw: { op: '0000011', RegWrite: 1, ImmSrc: '00', ALUSrc: 1, MemWrite: 0, ResultSrc: 1, Branch: 0, ALUOp: '00' },
  sw: { op: '0100011', RegWrite: 0, ImmSrc: '01', ALUSrc: 1, MemWrite: 1, ResultSrc: 'x', Branch: 0, ALUOp: '00' },
  rtype: { op: '0110011', RegWrite: 1, ImmSrc: 'xx', ALUSrc: 0, MemWrite: 0, ResultSrc: 0, Branch: 0, ALUOp: '10' },
  beq: { op: '1100011', RegWrite: 0, ImmSrc: '10', ALUSrc: 0, MemWrite: 0, ResultSrc: 'x', Branch: 1, ALUOp: '01' },
};
export const KINDS = ['lw', 'sw', 'rtype', 'beq'];
export const KNAME = { lw: 'lw', sw: 'sw', rtype: 'R-type', beq: 'beq' };
export const controlAt = t => ({ k: Math.min(KINDS.length - 1, Math.floor(t / RUN.control * KINDS.length)) });
export const dp0At = t => { const u = t / RUN.dp0 * KINDS.length, k = Math.min(KINDS.length - 1, Math.floor(u)), w = frac(u); return { k, n: Math.min(PATH[KINDS[k]].length, Math.floor(w / 0.85 * PATH[KINDS[k]].length) + 1) }; };

// ---------- 5.7 performance: the critical path of each instruction ----------
export const DL = { pcq: 40, mem: 200, rf: 100, mux: 30, alu: 120, setup: 60 };   // ps (hypothetical)
export const DELAYS = {
  lw: [['pcq', "reloj a Q del PC"], ['mem', "memoria de instrucciones"], ['rf', "lectura de registros"], ['mux', "mux ALUSrc"], ['alu', 'ALU'], ['mem', "memoria de datos"], ['mux', "mux de resultado"], ['setup', "setup del registro"]],
  sw: [['pcq', "reloj a Q del PC"], ['mem', "memoria de instrucciones"], ['rf', "lectura de registros"], ['mux', "mux ALUSrc"], ['alu', 'ALU'], ['setup', "setup de la memoria (tomado como el setup del registro)"]],
  rtype: [['pcq', "reloj a Q del PC"], ['mem', "memoria de instrucciones"], ['rf', "lectura de registros"], ['mux', "mux ALUSrc"], ['alu', 'ALU'], ['mux', "mux de resultado"], ['setup', "setup del registro"]],
  beq: [['pcq', "reloj a Q del PC"], ['mem', "memoria de instrucciones"], ['rf', "lectura de registros"], ['mux', "mux ALUSrc"], ['alu', "ALU (zero)"], ['mux', "mux del PC"], ['setup', "setup del PC"]],
};
export const pathPs = k => DELAYS[k].reduce((s, [d]) => s + DL[d], 0);
export const TC = Math.max(...KINDS.map(pathPs));            // the slowest instruction sets the clock
export const SLOWEST = KINDS.find(k => pathPs(k) === TC);
export const GHZ = 1000 / TC;
export const IC = 1e9, CPI = 1;                               // a billion instructions (hypothetical program)
export const CPU_S = IC * CPI * TC * 1e-12;                   // seconds
export const perfAt = t => ({ k: Math.min(KINDS.length - 1, Math.floor(t / RUN.perf * KINDS.length)) });

// ---------- 5.8 Amdahl's law ----------
export const AM = { f: 0.8, s: 4 };
export const amdahl = (f, s) => 1 / ((1 - f) + f / s);
export const AM_SPEEDUP = amdahl(AM.f, AM.s);                 // 2.5
export const AM_LIMIT = +(1 / (1 - AM.f)).toFixed(6);                     // 5
export const amdahlAt = t => { const u = t / RUN.amdahl; return { s: 1 + (AM.s - 1) * gb(u, 0.15, 0.45, 0.85, 0.97) }; };
