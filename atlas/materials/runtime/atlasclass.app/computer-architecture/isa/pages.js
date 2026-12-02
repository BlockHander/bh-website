// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every encoding, address and register value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const pre = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const h4 = x => M.hex(x, 4);
const fieldRow = fs => fs.map(([n, w, v]) => `${n} ${c(M.bits(v, w))}`).join(' · ');

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'The instruction set', sub: 'the processor’s vocabulary, RISC-V',
    body: `
      <p class="lede">A processor understands a short list of commands: add these registers, load this word, jump there. That list, with the rules for writing each command as bits, is its <b>instruction set architecture</b> (ISA).</p>
      <p>The ISA is the contract between software and hardware. A compiler turns ${c(M.C_LINE)} into instructions, an assembler turns each instruction into a 32-bit number, and any processor that implements the ISA, fast or slow, runs that number the same way.</p>
      <p>The figure follows one statement down. With ${c('b')} in register ${c('x6')}, ${c('c')} in ${c('x7')} and ${c('a')} in ${c('x5')}, the compiler emits ${c(M.ASM_LINE)}, and the assembler encodes it as ${c(M.hex(M.ADD_W))}.</p>
      <p>This book uses <b>RISC-V</b> (“risk five”), an open ISA begun at UC Berkeley in 2010 and now used from microcontrollers to data-center chips. Anyone may build it without a license, and its base set is small enough to learn whole: this chapter covers most of the 32-bit base integer set, RV32I. The ideas carry over to Arm and x86.</p>`,
    cam: { target: [ST.compile, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'asmline', look: {}, scene: 'compile',
    fig: 'One statement, compiled',
  },
  {
    kicker: '4.1', title: 'The stored program', sub: 'instructions are data in memory',
    body: `
      <p class="lede">The idea behind every modern computer: the program is stored in the same memory as the data, as numbers. To run a different program, load different numbers.</p>
      <p>A special register, the <b>program counter</b> (PC), holds the address of the next instruction. The processor repeats one cycle forever:</p>
      <ol><li><b>fetch</b> the 32-bit word at the address in the PC;</li><li><b>decode</b> it: which operation, which registers;</li><li><b>execute</b> it;</li><li>add 4 to the PC (one instruction is 4 bytes), unless the instruction was a branch or jump that set the PC itself.</li></ol>
      <p>The figure’s four instructions sit at consecutive word addresses:</p>
      ${tbl(['address', 'instruction', 'machine code'], M.FETCH.map(([a, i], k) => [c(a), c(i), c(M.hex(M.FETCH_W[k]))]))}
      <p>Nothing marks those words as code. If the PC pointed into the program’s data, the processor would decode the data as instructions. Operating systems mark memory pages as executable or not to stop attackers using exactly that.</p>`,
    cam: { target: [ST.fetch, 1.4, 0], az: 0, el: 6, dist: 38 }, lit: 'pc', look: {}, scene: 'fetch',
    fig: 'Fetching from memory',
  },
  {
    kicker: '4.2', title: 'Registers', sub: '32 of them, and the conventions for using them',
    body: `
      <p class="lede">Arithmetic in RISC-V happens only between registers. There are 32, ${c('x0')} to ${c('x31')}, each 32 bits wide in RV32I.</p>
      <p>Why so few? Registers are read every cycle, so they must be tiny and fast, and an instruction must name up to three of them in its 32 bits: with 32 registers each name takes 5 bits. Values that do not fit stay in memory.</p>
      <p>${c('x0')} always reads 0 and ignores writes. That one register makes many instructions free: copying is ${c('addi x5, x6, 0')}, and loading a small constant is ${c('addi x5, x0, 42')}.</p>
      <p>The hardware treats the other 31 alike, but software agrees on roles, the <b>calling convention</b>, so that separately compiled functions can call each other. Assembly code uses the role names:</p>
      ${tbl(['name', 'registers', 'role'], M.ROLE.map(([n, r, idx]) => [c(n), idx.map(i => `x${i}`).join(', ').replace(/x10, x11, x12, x13, x14, x15, x16, x17/, 'x10–x17').replace('x5, x6, x7, x28, x29, x30, x31', 'x5–x7, x28–x31').replace('x8, x9, x18, x19, x20, x21, x22, x23, x24, x25, x26, x27', 'x8, x9, x18–x27'), r]))}`,
    cam: { target: [ST.regs, 0.6, 0], az: 0, el: 6, dist: 54 }, lit: 'rf32', look: {}, scene: 'regs',
    fig: 'Thirty-two registers',
  },
  {
    kicker: '4.3', title: 'Arithmetic instructions', sub: 'three registers, or two and a constant',
    body: `
      <p class="lede">An arithmetic instruction names a destination and two sources: ${c('add rd, rs1, rs2')} means rd = rs1 + rs2.</p>
      <p>The figure runs three, starting with ${c('x6')} = ${M.ARITH0.t1} and ${c('x7')} = ${M.ARITH0.t2}:</p>
      ${tbl(['instruction', 'effect', 'result'], [[c(M.ARITH[0].line), 'x5 = x6 + x7', `x5 = ${M.ARITH_RUN.trace[0].R[5]}`], [c(M.ARITH[1].line), 'x28 = x6 − x7', `x28 = ${M.ARITH_RUN.trace[1].R[28]}`], [c(M.ARITH[2].line.replace('-', '−')), 'x5 = x5 + (−2)', `x5 = ${M.ARITH_RUN.trace[2].R[5]}`]])}
      <p>The last one is an <b>immediate</b> instruction: the second operand is a constant written inside the instruction. It has 12 bits, so it ranges from ${M.IMM_RANGE[0]} to ${M.IMM_RANGE[1]}. There is no ${c('subi')}: ${c('addi')} with a negative constant does the job. Larger constants are built in two steps, ${c('lui')} (load the upper 20 bits) then ${c('addi')}; the assembler’s ${c('li')} does this for you.</p>
      <p>The same pattern covers the logic and shift operations: ${c('and')}, ${c('or')}, ${c('xor')}, ${c('sll')}, ${c('srl')}, ${c('sra')}, ${c('slt')}, each with an immediate form (${c('andi')}, ${c('slli')}, …). Multiplication and division are in the M extension (${c('mul')}, ${c('div')}), which nearly every RISC-V processor includes.</p>`,
    cam: { target: [ST.arith - 0.6, 1.0, 0], az: 0, el: 6, dist: 38 }, lit: 'aralu', look: {}, scene: 'arith',
    fig: 'Operands in, result back',
  },
  {
    kicker: '4.4', title: 'Memory: loads and stores', sub: 'the only instructions that touch memory',
    body: `
      <p class="lede">RISC-V is a <b>load-store</b> architecture: arithmetic works only on registers, and only loads and stores move data between registers and memory.</p>
      <p>Memory is a huge array of bytes, each with an address. A 32-bit word takes 4 consecutive bytes, so the elements of an ${c('int')} array are 4 addresses apart: A[<i>i</i>] is at base + 4<i>i</i>.</p>
      <p>A load names a base register and a constant offset: ${c(`lw x9, ${M.LW.imm}(x10)`)} loads the word at address x10 + ${M.LW.imm}. With the array at ${c(h4(M.BASE))} in x10, that is ${c(h4(M.LW_ADDR))}, element A[${M.LW_INDEX}], and x9 becomes ${M.LW_VAL}. A store reverses it: after ${c('addi x9, x9, 1')}, ${c(`sw x9, ${M.SW.imm}(x10)`)} writes ${M.STORE_VAL} into A[3].</p>
      <p>Which byte of a word comes first? RISC-V is <b>little-endian</b>: the least significant byte sits at the lowest address. The word ${c(M.hex(M.ENDIAN.word))} stored at ${c(h4(M.ENDIAN.at))} lays out as ${M.BYTES_LE.map(b => c(b.toString(16).toUpperCase().padStart(2, '0'))).join(' ')}. x86 and most Arm systems are little-endian too; network protocols send big-endian.</p>
      <p>Other sizes have their own loads: ${c('lb')} and ${c('lbu')} (a byte, sign- or zero-extended), ${c('lh')} and ${c('lhu')} (2 bytes), and stores ${c('sb')}, ${c('sh')}.</p>`,
    cam: { target: [ST.memory, 0, 0], az: 0, el: 6, dist: 48 }, lit: 'addr', look: {}, scene: 'memory',
    fig: 'A load and a store',
  },
  {
    kicker: '4.5', title: 'Branches and loops', sub: 'changing the program counter',
    body: `
      <p class="lede">Decisions and loops come from <b>branches</b>: instructions that compare two registers and, if the test holds, set the PC to another address instead of PC + 4.</p>
      ${tbl(['branch', 'jumps if'], [[c('beq rs1, rs2, L'), 'rs1 = rs2'], [c('bne rs1, rs2, L'), 'rs1 ≠ rs2'], [c('blt rs1, rs2, L'), 'rs1 &lt; rs2 (signed)'], [c('bge rs1, rs2, L'), 'rs1 ≥ rs2 (signed)'], [c('bltu, bgeu'), 'the same, unsigned']])}
      <p>${c('j L')} jumps always (it is ${c('jal x0, L')}). There is no “branch if greater than”: swap the operands of ${c('blt')}.</p>
      <p>The figure runs a loop that sums the ${M.N_ARR}-element array at ${c(h4(M.BASE))} (its address in ${c('a0')}):</p>
      ${pre(M.LOOP.map(l => l.line))}
      <p>It executes ${M.LOOP_STEPS} instructions and leaves sum = ${M.LOOP_SUM} in ${c('t1')}. Each pass costs 7 instructions, and a compiler would cut that, for example by stepping a pointer instead of recomputing ${c('i × 4')}. The test at the top runs ${M.N_ARR + 1} times: the last time it jumps out.</p>`,
    cam: { target: [ST.loop - 2.6, 0.8, 0], az: 0, el: 6, dist: 58 }, lit: 'loopregs', look: {}, scene: 'loop',
    fig: 'A loop summing an array',
  },
  {
    kicker: '4.6', title: 'Machine code', sub: 'instruction formats',
    body: `
      <p class="lede">Every RISC-V instruction is 32 bits, cut into fields. A few fixed layouts, the <b>formats</b>, cover all of them.</p>
      <ul><li><b>R-type</b> (three registers): ${fieldRow(M.fieldsR(M.ADD_W))}. That is ${c('add x5, x6, x7')} = ${c(M.hex(M.ADD_W))}.</li>
      <li><b>I-type</b> (a register and a 12-bit constant; also loads): ${fieldRow(M.fieldsI(M.ADDI.w))}, which is ${c('addi x5, x6, −12')} = ${c(M.hex(M.ADDI.w))}. The constant is in two’s complement.</li>
      <li><b>S-type</b> (stores): the constant is split around rs2 so that rs1 and rs2 stay where R-type has them: ${c(`sw x9, ${M.SW.imm}(x10)`)} = ${c(M.hex(M.SW.w))}.</li></ul>
      <p>The <b>opcode</b> (the low 7 bits) names the format and the family; <b>funct3</b> and <b>funct7</b> pick the operation within it: ${c('add')} and ${c('sub')} differ only in one funct7 bit. B-type (branches), U-type (${c('lui')}) and J-type (${c('jal')}) shuffle their constants the same way.</p>
      <p>Why so careful? Register fields in the same place in every format mean the hardware can start reading registers before it has worked out what the instruction is, and the sign bit of every constant is always bit 31. Regularity is speed.</p>`,
    cam: { target: [ST.encode + 0.2, 0.4, 0], az: 0, el: 6, dist: 48 }, lit: 'rtype', look: {}, scene: 'encode',
    fig: 'Three formats',
  },
  {
    kicker: '4.7', title: 'Procedure calls and the stack', sub: 'jal, ret, and saving registers',
    body: `
      <p class="lede">A function call must jump to the function and later come back. ${c('jal ra, square')} does the first: it saves the address of the next instruction (PC + 4) in ${c('ra')} and jumps.</p>
      <p>The function returns with ${c('jalr x0, 0(ra)')}, written ${c('ret')}: jump to the address in ${c('ra')}. Arguments go in ${c('a0')}–${c('a7')} and the result comes back in ${c('a0')}. The figure squares ${M.ARG}: ${c('a0')} goes in as ${M.ARG} and comes back as ${M.RET}.</p>
      <p>A function that calls another overwrites ${c('ra')}, so it must save it first, in memory, on the <b>stack</b>. The stack grows down from high addresses, and ${c('sp')} points at its top. The function makes a <b>frame</b> by subtracting from ${c('sp')} (${M.FRAME} bytes, keeping ${c('sp')} a multiple of 16), stores what it must keep, and restores it all before returning:</p>
      ${pre(M.CALL.map(c0 => c0[0]))}
      <p>(This ${c('square')} calls nothing, so saving ${c('ra')} is not needed here; it is shown because every non-leaf function must.) The same frame holds saved ${c('s')} registers and local variables. Since each call gets its own frame, recursion just works.</p>`,
    cam: { target: [ST.call - 1.8, 0.6, 0], az: 0, el: 6, dist: 58 }, lit: 'stack', look: {}, scene: 'call',
    fig: 'A call, a frame, a return',
  },
  {
    kicker: '4.8', title: 'RISC and CISC', sub: 'two ways to design an instruction set',
    body: `
      <p class="lede">RISC-V is a <b>RISC</b> (reduced instruction set computer): simple instructions of one length, arithmetic only on registers. x86, in most PCs, is a <b>CISC</b> (complex instruction set computer).</p>
      ${tbl(['', 'RISC (RISC-V, Arm)', 'CISC (x86)'], [['instruction length', `fixed: ${M.RV_LEN} bytes`, `1 to ${M.X86_MAX} bytes`], ['memory operands', 'loads and stores only', 'most instructions may use memory'], ['registers', '31 general + zero', '16 general (x86-64)'], ['decoding', 'simple and parallel', 'must find where each instruction ends']])}
      <p>The figure lays four x86 instructions end to end, with each one’s length in bytes: ${M.X86.map(([a, h]) => `${c(a)}: ${h.split(' ').length} (${c(h)})`).join(', ')}. A decoder cannot know where the next instruction starts until it has worked out the length of this one. RISC-V words always start every 4 bytes.</p>
      <p>CISC made sense when memory was scarce and code was written by hand: dense code and powerful instructions. Today x86 processors translate their instructions internally into simple RISC-like operations, and the difference is mostly in the decoder. RISC-V also has an optional compressed extension of 2-byte instructions for dense code, still with only two lengths.</p>`,
    cam: { target: [ST.cisc, 0.6, 0], az: 0, el: 6, dist: 46 }, lit: 'x86bytes', look: {}, scene: 'cisc',
    fig: 'Fixed and variable lengths',
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  csrc: { text: 'A statement in a high-level language.', facts: () => [['C', M.C_LINE]] },
  asmline: { text: 'The compiler’s output: one RISC-V instruction.', facts: () => [['assembly', M.ASM_LINE]] },
  mcode: { text: 'The assembler’s output: a 32-bit word.', facts: () => [['hex', M.hex(M.ADD_W)]] },
  imem: { text: 'Instructions are words in memory, 4 bytes apart.', facts: s => { const k = M.fetchAt(at(s, 'fetch')).k; return [['address', M.FETCH[k][0]], ['word', M.hex(M.FETCH_W[k])]]; } },
  pc: { text: 'The PC holds the address of the instruction being fetched; it usually advances by 4.', facts: s => [['PC', M.FETCH[M.fetchAt(at(s, 'fetch')).k][0]]] },
  cpu: { text: 'Fetch, decode, execute, update the PC: forever.', facts: s => [['executing', M.FETCH[M.fetchAt(at(s, 'fetch')).k][1]]] },
  rf32: { text: '32 registers; x0 is always 0. Names by the calling convention.', facts: s => { const r = M.ROLE[M.regsAt(at(s, 'regs')).k]; return [['group', r[0]], ['role', r[1]]]; } },
  arregs: { text: 'The registers the instructions read and write.', facts: s => { const k = M.arithAt(at(s, 'arith')).k, R = M.ARITH_RUN.trace[k].R; return [['x5', R[5]], ['x6', R[6]], ['x7', R[7]], ['x28', R[28]]]; } },
  aralu: { text: 'The ALU does the operation.', facts: s => [['instruction', M.ARITH[M.arithAt(at(s, 'arith')).k].line]] },
  dmem: { text: 'Words of the array, 4 bytes apart (hypothetical values).', facts: () => M.ARR.map((v, i) => [`A[${i}] at ${h4(M.BASE + 4 * i)}`, v]) },
  base: { text: 'A load or store adds a constant offset to a base register.', facts: () => [['base x10', h4(M.BASE)], ['load offset', M.LW.imm], ['store offset', M.SW.imm]] },
  addr: { text: 'The effective address: base + offset.', facts: () => [['load', `${h4(M.BASE)} + ${M.LW.imm} = ${h4(M.LW_ADDR)}`], ['store', `${h4(M.BASE)} + ${M.SW.imm} = ${h4(M.BASE + M.SW.imm)}`]] },
  endian: { text: 'Little-endian: least significant byte first.', facts: () => M.BYTES_LE.map((b, i) => [h4(M.ENDIAN.at + i), b.toString(16).toUpperCase().padStart(2, '0')]) },
  loopregs: { text: 'The loop’s registers after each instruction.', facts: s => { const R = M.loopAt(at(s, 'loop')).step.R; return [['i (t0)', R[5]], ['sum (t1)', R[6]]]; } },
  array4: { text: 'The array being summed (hypothetical values).', facts: () => [['values', M.ARR.join(', ')], ['sum', M.LOOP_SUM]] },
  rtype: { text: 'R-type: funct7, rs2, rs1, funct3, rd, opcode.', facts: () => M.fieldsR(M.ADD_W).map(([n, w, v]) => [n, M.bits(v, w)]) },
  itype: { text: 'I-type: a 12-bit two’s complement constant replaces funct7 and rs2.', facts: () => M.fieldsI(M.ADDI.w).map(([n, w, v]) => [n, M.bits(v, w)]) },
  stype: { text: 'S-type: the constant is split so rs1 and rs2 stay in place.', facts: () => M.fieldsS(M.SW.w).map(([n, w, v]) => [n, M.bits(v, w)]) },
  stack: { text: 'The stack grows down; a frame holds saved registers and locals.', facts: s => { const c0 = M.callAt(at(s, 'call')); return [['sp', M.hex(c0.sp)], ['ra saved', c0.saved ? 'yes' : 'no']]; } },
  sp: { text: `sp moves down ${M.FRAME} bytes to make a frame and back up to free it.`, facts: s => [['sp', M.hex(M.callAt(at(s, 'call')).sp)]] },
  callregs: { text: 'ra holds the return address; a0 the argument, then the result.', facts: s => [['ra', M.hex(M.RA)], ['a0', M.callAt(at(s, 'call')).a0]] },
  rvbytes: { text: 'RISC-V: every instruction is 4 bytes, aligned.', facts: () => [['length', `${M.RV_LEN} bytes`]] },
  x86bytes: { text: `x86: instructions from 1 to ${M.X86_MAX} bytes.`, facts: () => M.X86.map(([a, h]) => [a, `${h.split(' ').length} B: ${h}`]) },
};
