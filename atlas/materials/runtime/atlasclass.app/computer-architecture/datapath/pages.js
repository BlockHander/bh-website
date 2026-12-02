// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and control value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const E = M.EX;
const CAM = x => ({ target: [x + 0.2, 1.6, 0], az: 0, el: 4, dist: 74 });
const big = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'The single-cycle processor', sub: 'a datapath and its control',
    body: `
      <p class="lede">Chapters 2 and 3 gave us the parts: adders, an ALU, multiplexers, registers, memories. Chapter 4 gave us the instructions. Now we wire the parts so that they run the instructions.</p>
      <p>The figure is a complete RISC-V processor for four kinds of instruction: ${c('lw')}, ${c('sw')}, the R-type arithmetic ones like ${c('add')}, and ${c('beq')}. It is the design taught in Harris and Harris’s textbook, slightly simplified.</p>
      <p>It is <b>single-cycle</b>: each instruction starts at one clock edge and finishes by the next. At the edge the PC loads the next address; during the cycle the instruction flows from left to right through combinational logic; at the next edge the result is written into a register or into memory.</p>
      <p>The two halves of any processor are visible here. The <b>datapath</b> moves and transforms data: the wide buses along the bottom. The <b>control unit</b> on top reads the instruction’s opcode and sets the multiplexers and write enables so the datapath does the right thing. Watch the four instructions each light a different route.</p>`,
    cam: CAM(ST.dp0), lit: 'dpall', look: {}, scene: 'dp0',
    fig: 'Four instructions, four paths',
  },
  {
    kicker: '5.1', title: 'The datapath elements', sub: 'what each block does',
    body: `
      <p class="lede">Every block in the datapath is one of the circuits of the earlier chapters.</p>
      ${tbl(['element', 'what it does'], M.PARTS.map(([, n, d]) => [n, d]))}
      <p>State lives in only three places: the PC, the register file, and the data memory. Each is written at the clock edge (and only when its write enable is on). Everything else, including reading the memories, is treated as combinational: give an address, the data comes out after a delay.</p>
      <p>The design keeps instructions and data in separate memories, so one cycle can fetch an instruction and load a word. Real processors have one main memory but separate instruction and data <b>caches</b> (Chapter 7), which serve the same purpose.</p>`,
    cam: CAM(ST.parts), lit: 'p_rf', look: {}, scene: 'parts',
    fig: 'The elements',
  },
  {
    kicker: '5.2', title: 'Executing a load', sub: E.lw.asm,
    body: `
      <p class="lede">A load uses almost every block, which makes it the best one to trace first: ${c(E.lw.asm)}.</p>
      <ol><li>The PC sends the address to instruction memory, which outputs the instruction.</li>
      <li>Its rs1 field (${c('x9')}) goes to the register file’s first read port: ${c('x9')} = ${c(M.hex(E.lw.regs.x9))}. At the same time the extender pulls out the constant 8 and sign-extends it.</li>
      <li>The ALUSrc multiplexer chooses the constant, and the ALU adds: ${M.hex(E.lw.regs.x9)} + 8 = ${M.hex(E.lw.addr)}.</li>
      <li>Data memory reads that address: ${E.lw.val} (hypothetical contents).</li>
      <li>The result multiplexer chooses the memory’s output, which goes to the register file’s write port with rd (${c('x6')}) as the address. At the clock edge, ${c('x6')} becomes ${E.lw.val}.</li></ol>
      <p>Meanwhile the PC + 4 adder (blue) has computed the next address, and the PC loads it at the same edge. The figure lights each wire as the signal reaches it.</p>`,
    cam: CAM(ST.lw), lit: 'dp_lw', look: {}, scene: 'lw',
    fig: 'The path of a load',
  },
  {
    kicker: '5.3', title: 'Executing a store', sub: E.sw.asm,
    body: `
      <p class="lede">A store forms its address exactly like a load, then writes instead of reading: ${c(E.sw.asm)}.</p>
      <p>The ALU computes ${M.hex(E.sw.regs.x9)} + 4 = ${M.hex(E.sw.addr)} from ${c('x9')} and the sign-extended constant. The second read port supplies the data, ${c('x7')} = ${E.sw.regs.x7}, which goes straight to the memory’s write-data input.</p>
      <p>Two control signals differ from the load. <b>MemWrite</b> is 1, so the memory stores ${E.sw.regs.x7} at ${M.hex(E.sw.addr)} at the clock edge. <b>RegWrite</b> is 0, so whatever reaches the register file’s write port is ignored: a store changes no register.</p>
      <p>The immediate extender also works differently: the store’s constant is split across two fields (the S-type format of Chapter 4), so the control unit sets <b>ImmSrc</b> to tell it which bits to gather.</p>`,
    cam: CAM(ST.sw), lit: 'dp_sw', look: {}, scene: 'sw',
    fig: 'The path of a store',
  },
  {
    kicker: '5.4', title: 'Executing an R-type instruction', sub: E.rtype.asm,
    body: `
      <p class="lede">An R-type instruction reads two registers, operates on them in the ALU and writes the result: ${c(E.rtype.asm)}.</p>
      <p>Both read ports are used: ${c('x6')} = ${E.rtype.regs.x6} and ${c('x7')} = ${E.rtype.regs.x7}. <b>ALUSrc</b> is 0, so the multiplexer passes the second register instead of a constant. The ALU control, set from the instruction’s funct3 and funct7 fields, selects add: ${E.rtype.regs.x6} + ${E.rtype.regs.x7} = ${E.rtype.val}.</p>
      <p>Data memory is not needed. <b>ResultSrc</b> is 0, so the result multiplexer takes the ALU’s output, and with <b>RegWrite</b> on, ${c('x5')} becomes ${E.rtype.val} at the clock edge.</p>
      <p>The same wires serve ${c('sub')}, ${c('and')}, ${c('or')} and ${c('slt')}: only the ALU control changes. Adding ${c('addi')} costs almost nothing either: it is the R-type path with ALUSrc set to the constant, like a load without the memory.</p>`,
    cam: CAM(ST.rtype), lit: 'dp_rtype', look: {}, scene: 'rtype',
    fig: 'The path of an add',
  },
  {
    kicker: '5.5', title: 'Executing a branch', sub: E.beq.asm,
    body: `
      <p class="lede">A branch decides where the next instruction comes from: ${c(E.beq.asm)} jumps 16 bytes ahead if ${c('x5')} equals ${c('x6')}.</p>
      <p>The ALU subtracts the two registers (${E.beq.regs.x5} − ${E.beq.regs.x6} = 0) and raises its <b>zero</b> flag. In parallel the branch adder computes the target: the PC, ${M.hex(E.beq.pc)}, plus the sign-extended offset, 16, gives ${M.hex(E.beq.target)}.</p>
      <p>The PC multiplexer then picks: if the instruction is a branch <i>and</i> zero is 1, the target; otherwise PC + 4. That select signal is <b>PCSrc</b> = Branch AND Zero. Here the registers are equal, so the next PC is ${M.hex(E.beq.next)}.</p>
      <p>The offset is relative to the branch’s own address, so code can be loaded anywhere in memory and its branches still work. RISC-V branch offsets are always even (instructions sit at even addresses), so the B-type format does not store the lowest bit, doubling the reach to ±4 KiB.</p>`,
    cam: CAM(ST.beq), lit: 'dp_beq', look: {}, scene: 'beq',
    fig: 'The path of a taken branch',
  },
  {
    kicker: '5.6', title: 'The control unit', sub: 'from opcode to control signals',
    body: `
      <p class="lede">The control unit is combinational logic with the opcode as input and the control signals as output. Its whole job is a truth table:</p>
      ${tbl(['instruction', 'opcode', ...M.SIGNALS], M.KINDS.map(k => [M.KNAME[k], c(M.CONTROL[k].op), ...M.SIGNALS.map(s => M.CONTROL[k][s])]))}
      <ul><li><b>RegWrite</b>: write the register file at the edge. <b>MemWrite</b>: write data memory.</li><li><b>ALUSrc</b>: second ALU operand from a register (0) or the constant (1).</li><li><b>ResultSrc</b>: write back the ALU result (0) or the loaded word (1).</li><li><b>ImmSrc</b>: which format’s constant to extend. <b>Branch</b>: this is a branch.</li><li><b>ALUOp</b>: add (00), subtract (01), or look at funct3 and funct7 (10). A second, small decoder turns it into the ALU control of Chapter 2.</li></ul>
      <p>An x is a “don’t care”: no part of the datapath uses that signal for that instruction (a store writes no register, so the result source does not matter). Don’t-cares let the logic be simplified further.</p>`,
    cam: { target: [ST.control, 4.0, 0], az: 0, el: 4, dist: 78 }, lit: 'ctltable', look: {}, scene: 'control',
    fig: 'The control signals',
  },
  {
    kicker: '5.7', title: 'Performance', sub: 'the slowest instruction sets the clock',
    body: `
      <p class="lede">How long does a program take? Three factors, the <b>iron law</b> of processor performance:</p>
      <p><b>CPU time = instruction count × cycles per instruction (CPI) × clock period</b></p>
      <p>In a single-cycle processor CPI is exactly 1, but the clock period must fit the slowest instruction. With these hypothetical element delays (${Object.entries(M.DL).map(([k, v]) => `${k} ${v} ps`).join(', ')}), each instruction’s critical path is:</p>
      ${tbl(['instruction', 'path', 'delay'], M.KINDS.map(k => [M.KNAME[k], M.DELAYS[k].map(d => d[1]).join(' + '), `${M.pathPs(k)} ps`]))}
      <p>The load is slowest: it goes through both memories. So T<sub>c</sub> = ${M.TC} ps (${M.GHZ.toFixed(2)} GHz), and every instruction pays it, even an add that needs ${M.pathPs('rtype')} ps. A program of ${big(M.IC)} instructions takes ${big(M.IC)} × ${M.CPI} × ${M.TC} ps = ${M.CPU_S} s.</p>
      <p>That waste is the single-cycle design’s flaw. Real processors break each instruction into steps, one per shorter cycle, and overlap the steps of different instructions: pipelining, Chapter 6.</p>`,
    cam: { target: [ST.perf - 0.4, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'paths', look: {}, scene: 'perf',
    fig: 'Each instruction’s path',
  },
  {
    kicker: '5.8', title: 'Amdahl’s law', sub: 'speeding up part of the work',
    body: `
      <p class="lede">Make one part of a computer faster and the whole speeds up less than you hope, because the rest is still as slow. Gene Amdahl put a number on it in 1967.</p>
      <p>If a fraction <i>f</i> of the time is spent in the part you improve, and you make that part <i>s</i> times faster, the overall speedup is</p>
      <p><b>speedup = 1 / ((1 − <i>f</i>) + <i>f</i> / <i>s</i>)</b></p>
      <p>The figure takes <i>f</i> = ${M.AM.f} and speeds the red part up to ${M.AM.s}×. Overall: 1 / (${(1 - M.AM.f).toFixed(1)} + ${M.AM.f} / ${M.AM.s}) = <b>${M.AM_SPEEDUP}×</b>, not ${M.AM.s}×. Even an infinitely fast part only removes the red bar: the limit is 1 / (1 − <i>f</i>) = ${M.AM_LIMIT}×.</p>
      <p>Two lessons designers apply everywhere: <b>make the common case fast</b>, since only a large <i>f</i> pays off; and for parallel computing, the part that cannot run in parallel caps the speedup however many processors you add. With 95% parallel work, a thousand cores give under 20×.</p>`,
    cam: { target: [ST.amdahl + 0.4, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'after', look: {}, scene: 'amdahl',
    fig: 'Speeding up 80% of the work',
  },
];

const at = (s, k) => M.T(s, k);
const sig = k => M.SIGNALS.map(s => [s, M.CONTROL[k][s]]);
export const PLATES = {
  dpall: { text: 'The single-cycle datapath: every instruction in one clock cycle.', facts: s => [['instruction', M.EX[M.KINDS[M.dp0At(at(s, 'dp0')).k]].asm]] },
  ...Object.fromEntries(M.PARTS.map(([k, n, d]) => [`p_${k}`, { text: `${n}: ${d}.`, facts: () => [['element', n]] }])),
  p_wires: { text: 'Buses: 32 wires each, drawn as one line.', facts: () => [['width', '32 bits']] },
  dp_lw: { text: 'A load: register + constant → address → memory → register.', facts: () => [...sig('lw').slice(0, 5), ['loads', `${M.EX.lw.val} into x6`]] },
  dp_sw: { text: 'A store: register + constant → address; the second register is written to memory.', facts: () => [...sig('sw').slice(0, 5), ['stores', `${M.EX.sw.regs.x7} at ${M.hex(M.EX.sw.addr)}`]] },
  dp_rtype: { text: 'An R-type: two registers through the ALU, back to a register.', facts: () => [...sig('rtype').slice(0, 5), ['x5', M.EX.rtype.val]] },
  dp_beq: { text: 'A branch: subtract to compare; PC + offset if zero.', facts: () => [['Branch', 1], ['zero', +M.EX.beq.taken], ['next PC', M.hex(M.EX.beq.next)]] },
  dpctl: { text: 'The datapath, set by the control unit.', facts: s => [['instruction', M.KNAME[M.KINDS[M.controlAt(at(s, 'control')).k]]]] },
  ctltable: { text: 'The main decoder’s truth table.', facts: s => sig(M.KINDS[M.controlAt(at(s, 'control')).k]) },
  paths: { text: 'Each instruction’s critical path, summed from the element delays (hypothetical).', facts: () => M.KINDS.map(k => [M.KNAME[k], `${M.pathPs(k)} ps`]) },
  clockline: { text: 'The clock period must fit the slowest instruction.', facts: () => [['Tc', `${M.TC} ps`], ['frequency', `${M.GHZ.toFixed(2)} GHz`]] },
  before: { text: 'Before: the part to improve and the rest.', facts: () => [['f', M.AM.f], ['rest', +(1 - M.AM.f).toFixed(2)]] },
  after: { text: 'After: only the improved part shrinks.', facts: s => { const sp = M.amdahlAt(at(s, 'amdahl')).s; return [['part sped up', `${sp.toFixed(2)}×`], ['overall', `${M.amdahl(M.AM.f, sp).toFixed(2)}×`], ['limit', `${M.AM_LIMIT}×`]]; } },
};
