// The instruction set: every number, encoding and trace the pages quote and the figure draws. Encodings are built by
// the encoder here from the RISC-V base integer ISA's formats (RV32I, the unprivileged spec): R-type
// funct7|rs2|rs1|funct3|rd|opcode, I-type imm[11:0]|rs1|funct3|rd|opcode, S-type imm[11:5]|rs2|rs1|funct3|imm[4:0]|opcode.
// Program traces come from running the programs on the small interpreter below, so every register value shown is
// what the code computes. Data values and addresses are hypothetical. Each scene reads one clock through T(s, key).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { compile: 15, fetch: 16, regs: 18, arith: 15, memory: 16, loop: 30, encode: 16, call: 20, cisc: 12 };
export const STILL = { compile: 13, fetch: 6, regs: 4, arith: 4, memory: 9, loop: 14, encode: 12, call: 9, cisc: 6 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
export const hex = (x, n = 8) => '0x' + (x >>> 0).toString(16).toUpperCase().padStart(n, '0');
export const bits = (x, n) => (x >>> 0).toString(2).padStart(32, '0').slice(32 - n);

// ---------- registers: number, ABI name, role ----------
export const ABI = ['zero', 'ra', 'sp', 'gp', 'tp', 't0', 't1', 't2', 's0', 's1', ...Array.from({ length: 8 }, (_, i) => `a${i}`), ...Array.from({ length: 10 }, (_, i) => `s${i + 2}`), 't3', 't4', 't5', 't6'];
export const REG = Object.fromEntries(ABI.map((n, i) => [n, i]));
REG.fp = 8;
export const ROLE = [['zero', "siempre 0", [0]], ['ra', "dirección de retorno", [1]], ['sp', "apuntador de pila", [2]], ['a0–a7', "argumentos y valores de retorno", [10, 11, 12, 13, 14, 15, 16, 17]],
  ['t0–t6', "temporales (quien llama los guarda si los necesita)", [5, 6, 7, 28, 29, 30, 31]], ['s0–s11', "guardados (una función debe restaurarlos)", [8, 9, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27]]];
export const regsAt = t => ({ k: Math.min(ROLE.length - 1, Math.floor(t / RUN.regs * ROLE.length)) });

// ---------- the encoder ----------
const OP = { R: 0b0110011, I: 0b0010011, LOAD: 0b0000011, STORE: 0b0100011, BRANCH: 0b1100011, JAL: 0b1101111, JALR: 0b1100111 };
export const INSN = {
  add: ['R', 0, 0b0000000], sub: ['R', 0, 0b0100000], and: ['R', 7, 0], or: ['R', 6, 0], slt: ['R', 2, 0],
  addi: ['I', 0], slli: ['I', 1], lw: ['LOAD', 2], sw: ['STORE', 2], beq: ['BRANCH', 0], bne: ['BRANCH', 1], blt: ['BRANCH', 4], bge: ['BRANCH', 5], jalr: ['JALR', 0],
};
export const encode = (op, rd, rs1, rs2OrImm) => {
  const [f, f3, f7] = INSN[op];
  if (f === 'R') return ((f7 << 25) | (rs2OrImm << 20) | (rs1 << 15) | (f3 << 12) | (rd << 7) | OP.R) >>> 0;
  if (f === 'I' || f === 'LOAD' || f === 'JALR') return (((rs2OrImm & 0xFFF) << 20) | (rs1 << 15) | (f3 << 12) | (rd << 7) | OP[f]) >>> 0;
  if (f === 'STORE') { const im = rs2OrImm.imm & 0xFFF; return (((im >> 5) << 25) | (rs2OrImm.rs2 << 20) | (rs1 << 15) | (f3 << 12) | ((im & 31) << 7) | OP.STORE) >>> 0; }
  throw new Error(op);
};
// the fields of an R-type and an I-type word, for the figure: [name, width, value]
export const fieldsR = w => [['funct7', 7, w >>> 25], ['rs2', 5, (w >>> 20) & 31], ['rs1', 5, (w >>> 15) & 31], ['funct3', 3, (w >>> 12) & 7], ['rd', 5, (w >>> 7) & 31], ['opcode', 7, w & 127]];
export const fieldsI = w => [['imm[11:0]', 12, w >>> 20], ['rs1', 5, (w >>> 15) & 31], ['funct3', 3, (w >>> 12) & 7], ['rd', 5, (w >>> 7) & 31], ['opcode', 7, w & 127]];
export const fieldsS = w => [['imm[11:5]', 7, w >>> 25], ['rs2', 5, (w >>> 20) & 31], ['rs1', 5, (w >>> 15) & 31], ['funct3', 3, (w >>> 12) & 7], ['imm[4:0]', 5, (w >>> 7) & 31], ['opcode', 7, w & 127]];

// ---------- opener and 4.6: one statement, compiled ----------
export const C_LINE = "a = b + c;";
export const ASM_LINE = "add x5, x6, x7";
export const ADD_W = encode('add', 5, 6, 7);                // 0x007302B3
export const ADDI = { rd: 5, rs1: 6, imm: -12 }; ADDI.w = encode('addi', ADDI.rd, ADDI.rs1, ADDI.imm);
export const LW = { rd: 9, rs1: 10, imm: 8 }; LW.w = encode('lw', LW.rd, LW.rs1, LW.imm);
export const SW = { rs2: 9, rs1: 10, imm: 12 }; SW.w = encode('sw', 0, SW.rs1, { rs2: SW.rs2, imm: SW.imm });
export const IMM_RANGE = [-(2 ** 11), 2 ** 11 - 1];         // 12-bit signed: −2048 … 2047
export const compileAt = t => { const u = t / RUN.compile; return { c: gb(u, 0.02, 0.08, 0.94, 0.99), asm: gb(u, 0.22, 0.3, 0.94, 0.99), mc: gb(u, 0.46, 0.54, 0.94, 0.99), hx: gb(u, 0.66, 0.72, 0.94, 0.99) }; };
export const encodeAt = t => { const u = t / RUN.encode; return { k: Math.min(5, Math.floor(u * 6.5)) }; };

// ---------- the interpreter (the instructions these pages use) ----------
// prog: [label?, op, ...args]; registers by ABI name; memory: { address: word }
export function run(prog, regs = {}, mem = {}, max = 200) {
  const R = Array(32).fill(0); for (const [k, v] of Object.entries(regs)) R[REG[k]] = v;
  const M = { ...mem }, labels = {}; prog.forEach((p, i) => { if (p.label) labels[p.label] = i; });
  const r = n => R[REG[n] ?? +n.replace('x', '')], set = (n, v) => { const i = REG[n] ?? +n.replace('x', ''); if (i) R[i] = v | 0; };
  const trace = []; let pc = 0;
  for (let n = 0; n < max && pc < prog.length; n++) {
    const { op, a } = prog[pc]; let next = pc + 1;
    if (op === 'li') set(a[0], a[1]);
    else if (op === 'add') set(a[0], r(a[1]) + r(a[2]));
    else if (op === 'sub') set(a[0], r(a[1]) - r(a[2]));
    else if (op === 'addi') set(a[0], r(a[1]) + a[2]);
    else if (op === 'slli') set(a[0], r(a[1]) << a[2]);
    else if (op === 'lw') set(a[0], M[r(a[2]) + a[1]] ?? 0);
    else if (op === 'sw') M[r(a[2]) + a[1]] = r(a[0]);
    else if (op === 'bge') { if (r(a[0]) >= r(a[1])) next = labels[a[2]]; }
    else if (op === 'blt') { if (r(a[0]) < r(a[1])) next = labels[a[2]]; }
    else if (op === 'j') next = labels[a[0]];
    else if (op === 'nop') {}
    if (op !== 'nop') trace.push({ pc, line: prog[pc].line, R: R.slice(), M: { ...M } });
    pc = next;
  }
  return { R, M, trace };
}
const ins = (line, op, ...a) => ({ line, op, a });

// ---------- 4.1 the stored program: instructions are words in memory ----------
export const FETCH = [['0x00400000', "addi x5, x0, 30"], ['0x00400004', "addi x6, x0, 12"], ['0x00400008', "add  x7, x5, x6"], ['0x0040000C', "sub  x28, x5, x6"]];
export const FETCH_W = [encode('addi', 5, 0, 30), encode('addi', 6, 0, 12), encode('add', 7, 5, 6), encode('sub', 28, 5, 6)];
export const fetchAt = t => { const u = t / RUN.fetch * FETCH.length, k = Math.min(FETCH.length - 1, Math.floor(u)); return { k, w: frac(u) }; };

// ---------- 4.3 arithmetic ----------
export const ARITH = [ins("add x5, x6, x7", 'add', 't0', 't1', 't2'), ins("sub x28, x6, x7", 'sub', 't3', 't1', 't2'), ins("addi x5, x5, -2", 'addi', 't0', 't0', -2)];
export const ARITH0 = { t1: 30, t2: 12 };
export const ARITH_RUN = run(ARITH, ARITH0);
export const arithAt = t => { const u = t / RUN.arith * ARITH.length, k = Math.min(ARITH.length - 1, Math.floor(u)); return { k, w: frac(u) }; };

// ---------- 4.4 memory: an array of words ----------
export const BASE = 0x1000;
export const ARR = [5, 9, 14, 20];                   // int A[4], hypothetical
export const MEM0 = Object.fromEntries(ARR.map((v, i) => [BASE + 4 * i, v]));
export const LW_ADDR = BASE + LW.imm, LW_VAL = MEM0[LW_ADDR], LW_INDEX = LW.imm / 4;
export const STORE_VAL = LW_VAL + 1;                  // the figure then writes A[3] = A[2] + 1 with sw at offset 12
export const ENDIAN = { word: 0x12345678, at: 0x2000 };
export const BYTES_LE = [0, 1, 2, 3].map(i => (ENDIAN.word >>> (8 * i)) & 0xFF);
export const memAt = t => { const u = t / RUN.memory; return { calc: gb(u, 0.06, 0.14, 0.9, 0.98), load: ss(0.2, 0.4, u) * (1 - ss(0.9, 0.98, u)), add1: gb(u, 0.45, 0.5, 0.9, 0.98), store: ss(0.55, 0.75, u) * (1 - ss(0.9, 0.98, u)) }; };

// ---------- 4.5 a loop: sum an array ----------
export const N_ARR = ARR.length;
export const LOOP = [
  ins("li   t0, 0          # i = 0", 'li', 't0', 0),
  ins("li   t1, 0          # sum = 0", 'li', 't1', 0),
  ins(`li   t2, ${N_ARR}          # n = ${N_ARR}`, 'li', 't2', N_ARR),
  { ...ins('loop:', 'nop'), label: 'loop' },
  ins("bge  t0, t2, done   # i ≥ n: salir", 'bge', 't0', 't2', 'done'),
  ins("slli t3, t0, 2      # desplazamiento en bytes = i × 4", 'slli', 't3', 't0', 2),
  ins("add  t3, a0, t3     # dirección de A[i]", 'add', 't3', 'a0', 't3'),
  ins("lw   t4, 0(t3)      # t4 = A[i]", 'lw', 't4', 0, 't3'),
  ins("add  t1, t1, t4     # sum += A[i]", 'add', 't1', 't1', 't4'),
  ins("addi t0, t0, 1      # i++", 'addi', 't0', 't0', 1),
  ins("j    loop", 'j', 'loop'),
  { ...ins('done:', 'nop'), label: 'done' },
];
export const LOOP_RUN = run(LOOP, { a0: BASE }, MEM0);
export const LOOP_SUM = LOOP_RUN.R[REG.t1];
export const LOOP_STEPS = LOOP_RUN.trace.length;
export const loopAt = t => { const k = Math.min(LOOP_STEPS - 1, Math.floor(t / RUN.loop * LOOP_STEPS)); return { k, step: LOOP_RUN.trace[k] }; };

// ---------- 4.7 a function call and the stack ----------
export const SP0 = 0x7FFFFFF0, FRAME = 16;
export const CALL = [
  ["main:  jal  ra, square      # llamada; ra = dirección de retorno", 'call'],
  ["square: addi sp, sp, -16    # crear un marco", 'push'],
  ["        sw   ra, 12(sp)     # guardar ra", 'save'],
  ["        mul  a0, a0, a0     # a0 = a0 × a0", 'work'],
  ["        lw   ra, 12(sp)     # restaurar ra", 'restore'],
  ["        addi sp, sp, 16     # sacar el marco", 'pop'],
  ["        jalr x0, 0(ra)      # regresar (ret)", 'ret'],
];
export const ARG = 7, RET = ARG * ARG;
export const RA = 0x00400008;                        // the address after the jal (hypothetical)
export const callAt = t => { const k = Math.min(CALL.length - 1, Math.floor(t / RUN.call * CALL.length)); const done = i => k >= i; return { k, sp: done(1) && !done(5) ? SP0 - FRAME : SP0, saved: done(2) && !done(5), a0: done(3) ? RET : ARG }; };

// ---------- 4.8 RISC and CISC: instruction lengths ----------
export const RV_LEN = 4;
export const X86 = [['ret', 'C3'], ["add eax, ebx", "01 D8"], ["add rax, 1", "48 83 C0 01"], ["mov eax, 1", "B8 01 00 00 00"]];
export const X86_MAX = 15;
export const ciscAt = t => ({ k: Math.min(X86.length - 1, Math.floor(t / RUN.cisc * X86.length)) });
