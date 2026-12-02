// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and truth table comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const b8 = x => x.toString(2).padStart(M.AW, '0').replace(/(\d{4})(\d{4})/, '$1 $2');
const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d] ?? d).join('');
const ov = s => `<span style="text-decoration: overline">${s}</span>`;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Combinational logic', sub: 'circuits whose output depends only on their inputs now',
    body: `
      <p class="lede">Chapter 1 added numbers on paper. A processor adds them with circuits built from a handful of simple parts called logic gates.</p>
      <p>The figure is a <b>full adder</b>: five gates that add three bits, the two bits of one column and the carry coming in, and produce a sum bit and a carry out. It steps through all eight combinations of inputs. Red wires carry a 1, grey ones a 0.</p>
      ${tbl(['A', 'B', 'Cin', 'Cout', 'S'], M.FA_ROWS.map(r => [r.a, r.b, r.c, r.cout, r.s]))}
      <p>Its output depends only on its inputs at this moment: it has no memory. Circuits like that are <b>combinational</b>. This chapter builds them up from transistors: gates, Boolean algebra, the multiplexer, adders and finally the <b>ALU</b>, the arithmetic heart of a processor. Chapter 3 adds memory.</p>`,
    cam: { target: [ST.fa0 - 0.4, 0.8, 0], az: 0, el: 6, dist: 46 }, lit: 'fa', look: {}, scene: 'fa0',
    fig: 'A full adder, every row',
  },
  {
    kicker: '2.1', title: 'Transistors as switches', sub: 'CMOS: one switch up, one switch down',
    body: `
      <p class="lede">A transistor in a digital chip is used as a switch that one wire turns on and off. A modern processor has billions of them.</p>
      <p>Chips use two kinds, together called <b>CMOS</b> (complementary metal-oxide-semiconductor):</p>
      <ul><li>an <b>nMOS</b> transistor conducts when its gate is 1;</li><li>a <b>pMOS</b> transistor conducts when its gate is 0 (the bubble on its symbol).</li></ul>
      <p>The simplest gate, the inverter (NOT), is one of each. The pMOS connects the output to the supply, the nMOS to ground, and the input drives both. When A is 0 the pMOS is on and pulls Y up to 1. When A is 1 the nMOS is on and pulls Y down to 0. Exactly one is on at a time, so the output is always driven and almost no current flows between supply and ground, which is why CMOS uses so little power when idle.</p>
      <p>The same idea builds every gate. A NAND puts two pMOS in parallel above the output and two nMOS in series below it: ${M.NAND_T} transistors. An AND is a NAND followed by an inverter, ${M.AND_T} transistors, which is why designers think in NANDs and NORs.</p>`,
    cam: { target: [ST.cmos, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'fets', look: {}, scene: 'cmos',
    fig: 'A CMOS inverter',
  },
  {
    kicker: '2.2', title: 'Logic gates', sub: 'six functions and their truth tables',
    body: `
      <p class="lede">A gate takes bits in and gives one bit out. Its <b>truth table</b> lists the output for every combination of inputs: with <i>n</i> inputs, 2${sup('n')} rows.</p>
      ${tbl(['A', 'B', 'AND', 'OR', 'XOR', 'NAND', 'NOR'], M.rows(2).map(([a, b]) => [a, b, ...M.GATES.slice(0, 5).map(g => g[1](a, b))]))}
      <ul>${M.GATES.map(([n, , d]) => `<li><b>${n}</b>: 1 when ${d}.</li>`).join('')}</ul>
      <p>In Boolean notation AND is written as a product (<i>AB</i>), OR as a sum (<i>A</i> + <i>B</i>), XOR as <i>A</i> ⊕ <i>B</i>, and NOT with a bar (${ov('<i>A</i>')}) or a prime.</p>
      <p>NAND alone can build every other gate: NOT A is A NAND A, AND is NAND then NOT, and OR is NAND of the inverted inputs (next page). So can NOR. Gates with this property are called <b>universal</b>.</p>`,
    cam: { target: [ST.gates, 1.4, 0], az: 0, el: 6, dist: 48 }, lit: 'six', look: {}, scene: 'gates',
    fig: 'Six gates, four rows',
  },
  {
    kicker: '2.3', title: 'Boolean algebra', sub: 'rules for rewriting circuits',
    body: `
      <p class="lede">Boolean algebra lets you rewrite a circuit into a smaller or faster one that computes the same function.</p>
      <p>Most rules look like ordinary algebra: <i>A</i>·1 = <i>A</i>, <i>A</i> + 0 = <i>A</i>, and <i>A</i>(<i>B</i> + <i>C</i>) = <i>AB</i> + <i>AC</i>. Some do not: <i>A</i> + <i>A</i> = <i>A</i>, <i>A</i> + 1 = 1, <i>A</i> + ${ov('<i>A</i>')} = 1, <i>A</i>${ov('<i>A</i>')} = 0, and <i>A</i> + <i>AB</i> = <i>A</i>.</p>
      <p>The most useful pair is <b>De Morgan’s laws</b>:</p>
      <p>${ov('<i>AB</i>')} = ${ov('<i>A</i>')} + ${ov('<i>B</i>')} &nbsp;&nbsp;and&nbsp;&nbsp; ${ov('<i>A</i> + <i>B</i>')} = ${ov('<i>A</i>')}·${ov('<i>B</i>')}</p>
      <p>In words: NAND is OR with inverted inputs, and NOR is AND with inverted inputs. The figure checks the first law the only way a truth table can, row by row:</p>
      ${tbl(['A', 'B', 'NAND', 'NOT A or NOT B'], M.DM_ROWS.map(r => [r.a, r.b, r.nand, r.orInv]))}
      <p>“Push the bubble” is how designers use it: an inverter can slide through a gate if the gate changes from AND to OR (or back) and every other wire through it gets inverted.</p>`,
    cam: { target: [ST.demorgan + 0.4, 0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'orinv', look: {}, scene: 'demorgan',
    fig: 'Two circuits, one function',
  },
  {
    kicker: '2.4', title: 'From truth table to circuit', sub: 'sum of products',
    body: `
      <p class="lede">Any truth table can be turned into a circuit mechanically: one AND for each row where the output is 1, and one OR to combine them.</p>
      <p>The figure’s function is <b>majority</b>: Y is 1 when at least two of A, B, C are 1. It is 1 on ${M.MINTERMS.length} rows:</p>
      ${tbl(['A', 'B', 'C', 'Y'], M.MAJ_ROWS.map(r => [r.a, r.b, r.c, r.y]))}
      <p>Each of those rows is a product (a <b>minterm</b>): ${ov('<i>A</i>')}<i>BC</i>, <i>A</i>${ov('<i>B</i>')}<i>C</i>, <i>AB</i>${ov('<i>C</i>')}, <i>ABC</i>. Their OR is the <b>sum of products</b>, correct but large: four 3-input ANDs and an OR.</p>
      <p>Simplify. <i>ABC</i> can join each of the others: ${ov('<i>A</i>')}<i>BC</i> + <i>ABC</i> = <i>BC</i>(${ov('<i>A</i>')} + <i>A</i>) = <i>BC</i>, and likewise for <i>AC</i> and <i>AB</i> (the rule <i>X</i> + <i>X</i> = <i>X</i> lets <i>ABC</i> be used three times). The result is the figure’s circuit:</p>
      <p><b>Y = <i>AB</i> + <i>AC</i> + <i>BC</i></b></p>
      <p>A <b>Karnaugh map</b> does the same grouping by eye for up to four or so inputs; design tools do it by algorithm for thousands. The full adder’s carry out is this same majority function.</p>`,
    cam: { target: [ST.sop - 0.4, 0.6, 0], az: 0, el: 6, dist: 57 }, lit: 'sopc', look: {}, scene: 'sop',
    fig: 'Majority of three',
  },
  {
    kicker: '2.5', title: 'Multiplexers and decoders', sub: 'choosing and selecting',
    body: `
      <p class="lede">A processor is full of choices: which register to read, which value to write back, which address comes next. The part that makes a choice is the <b>multiplexer</b>.</p>
      <p>A 2-to-1 multiplexer (a <b>mux</b>) has two data inputs, D0 and D1, and a select input S. When S is 0 the output is D0; when S is 1 it is D1:</p>
      <p>Y = ${ov('<i>S</i>')}·D0 + <i>S</i>·D1</p>
      <p>Each AND passes its data input only when the select allows it, and the OR takes whichever got through. A mux with 2${sup('k')} inputs needs <i>k</i> select bits. Wider data just repeats the circuit: a 32-bit 2-to-1 mux is 32 of them sharing one S.</p>
      <p>A <b>decoder</b> does the reverse job: <i>n</i> input bits turn on exactly one of 2${sup('n')} outputs. A 2-to-4 decoder given ${c('10')} raises output ${M.DEC(1, 0).indexOf(1)}. Decoders pick a register in the register file or a row in a memory.</p>
      ${tbl(['A1', 'A0', 'Y0', 'Y1', 'Y2', 'Y3'], M.rows(2).map(([a1, a0]) => [a1, a0, ...M.DEC(a1, a0)]))}`,
    cam: { target: [ST.mux + 1.6, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'muxg', look: {}, scene: 'mux',
    fig: 'A 2-to-1 multiplexer',
  },
  {
    kicker: '2.6', title: 'Adders', sub: 'the half adder and the full adder',
    body: `
      <p class="lede">Adding two bits gives a 2-bit answer: 1 + 1 = ${c('10')}. Its low bit is A XOR B, its high bit A AND B.</p>
      ${tbl(['A', 'B', 'C (carry)', 'S (sum)'], M.HA_ROWS.map(r => [r.a, r.b, r.c, r.s]))}
      <p>That is the <b>half adder</b>: one XOR and one AND. It is “half” because it has no carry in, so it can only add the rightmost column.</p>
      <p>Every other column has three bits to add. The <b>full adder</b> of the chapter’s first page is two half adders and an OR:</p>
      <p>S = <i>A</i> ⊕ <i>B</i> ⊕ C<sub>in</sub> &nbsp;&nbsp; C<sub>out</sub> = <i>AB</i> + C<sub>in</sub>(<i>A</i> ⊕ <i>B</i>)</p>
      <p>Read the carry in words: a column carries out if it <b>generates</b> a carry by itself (<i>AB</i>: both bits 1), or if it <b>propagates</b> the carry coming in (exactly one bit is 1, and C<sub>in</sub> is 1). Those two ideas, generate and propagate, are what faster adders are built on.</p>`,
    cam: { target: [ST.half - 0.4, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'ha', look: {}, scene: 'half',
    fig: 'A half adder',
  },
  {
    kicker: '2.7', title: 'The ripple-carry adder', sub: 'one full adder per bit, and a wait',
    body: `
      <p class="lede">To add <i>n</i>-bit numbers, put <i>n</i> full adders side by side and wire each carry out to the next carry in.</p>
      <p>The figure adds ${M.RA} + ${M.RB} (${c(M.RA.toString(2).padStart(4, '0'))} + ${c(M.RB.toString(2).padStart(4, '0'))}) with ${M.RW} full adders. Bit 0 is on the right with carry in 0. The answer, ${M.RSUM}, needs a fifth bit: the carry out of the last stage.</p>
      <p>The catch is time. Bit 3 cannot know its sum until its carry in is settled, and that waits for bit 2, which waits for bit 1. The carry <b>ripples</b> through every stage. If a stage takes ${M.T_FA} ps from carry in to carry out (hypothetical), a ${M.W32}-bit ripple adder can take ${M.W32} × ${M.T_FA} = ${M.T32} ps, ${M.T32 / 1000} ns. At one addition per clock cycle that alone would limit the clock to about ${(1000 / M.T32).toFixed(2)} GHz.</p>
      <p>Faster adders compute the carries in parallel. A <b>carry-lookahead</b> adder works out, from the generate and propagate signals of a whole group of bits at once, whether a carry leaves the group. Prefix adders push this to a delay that grows with log₂ <i>n</i> instead of <i>n</i>, at the cost of more gates. Subtraction needs no new adder: A − B = A + ${ov('B')} + 1, the inverted B with the carry in set to 1 (Chapter 1’s two’s complement).</p>`,
    cam: { target: [ST.ripple, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'carrychain', look: {}, scene: 'ripple',
    fig: 'A 4-bit ripple-carry adder',
  },
  {
    kicker: '2.8', title: 'The ALU', sub: 'one block, several operations',
    body: `
      <p class="lede">The <b>arithmetic logic unit</b> computes whatever the instruction asks: add, subtract, AND, OR, compare. It is an adder and some gates, with a multiplexer choosing the result.</p>
      <p>A few control bits pick the operation. In a common textbook design for RISC-V (Harris and Harris), three bits do it:</p>
      ${tbl(['ALU control', 'operation', `A = ${M.AA}, B = ${M.AB}`], M.OPS.map(([n, f, code]) => [c(code), n, `${b8(f(M.AA, M.AB))} = ${f(M.AA, M.AB)}`]))}
      <p>Subtract reuses the adder: invert B and set the carry in to 1, giving ${M.AA} + ${b8((~M.AB) & 255)} + 1 = ${M.SUBX} (8 bits). <b>Set less than</b> (slt) outputs 1 if A &lt; B and 0 otherwise; it is computed from the sign of A − B (with a correction for overflow).</p>
      <p>The ALU also reports the <b>zero flag</b>, 1 when every result bit is 0. A branch like “if A equals B” subtracts and checks zero; Chapter 5 wires it to the program counter.</p>`,
    cam: { target: [ST.alu, 0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'alu', look: {}, scene: 'alu',
    fig: 'The ALU, five operations',
  },
  {
    kicker: '2.9', title: 'Propagation delay', sub: 'the critical path sets the speed',
    body: `
      <p class="lede">A gate does not answer instantly. Its <b>propagation delay</b> is the time from an input change to a settled output, tens of picoseconds in a modern chip.</p>
      <p>A circuit’s delay is that of its slowest path from any input to any output, the <b>critical path</b>. With these hypothetical gate delays:</p>
      ${tbl(['gate', 'delay'], [['XOR', `${M.D.xor} ps`], ['AND', `${M.D.and} ps`], ['OR', `${M.D.or} ps`]])}
      <p>the paths through the full adder are:</p>
      ${tbl(['path', 'delay'], M.PATHS.map(p => [p[0], `${M.pathDelay(p)} ps`]))}
      <p>The critical path is <b>${M.CRIT[0]}</b>, ${M.pathDelay(M.CRIT)} ps. The sum is ready sooner, but no output can be trusted until ${M.pathDelay(M.CRIT)} ps after the inputs change.</p>
      <p>This is where clock speed comes from. Chapter 3 puts registers before and after a block of logic; the clock can tick no faster than the slowest path between them settles. Designers shorten critical paths with faster structures (lookahead adders), fewer gates in series, or by splitting the work into stages, which is pipelining (Chapter 6).</p>`,
    cam: { target: [ST.delay - 0.4, 0.6, 0], az: 0, el: 6, dist: 46 }, lit: 'fadelay', look: {}, scene: 'delay',
    fig: 'The critical path',
  },
];

const at = (s, k) => M.T(s, k);
const faRow = s => M.FA_ROWS[M.rowAt(at(s, 'fa0'), M.RUN.fa0, 3)];
export const PLATES = {
  fa: { text: 'A full adder: S = A ⊕ B ⊕ Cin, Cout = AB + Cin(A ⊕ B).', facts: s => { const r = faRow(s); return [['inputs', `${r.a} ${r.b} ${r.c}`], ['Cout S', `${r.cout} ${r.s}`]]; } },
  rails: { text: 'The supply voltage is logic 1, ground is logic 0.', facts: () => [['1', 'VDD'], ['0', 'ground']] },
  fets: { text: 'pMOS conducts when its gate is 0; nMOS when it is 1. Exactly one is on.', facts: s => { const a = M.cmosAt(at(s, 'cmos')).a; return [['pMOS', a ? 'off' : 'on'], ['nMOS', a ? 'on' : 'off']]; } },
  outnode: { text: 'The output is connected to the supply or to ground, never both.', facts: s => [['Y', 1 - M.cmosAt(at(s, 'cmos')).a]] },
  input: { text: 'The input drives both gates at once.', facts: s => [['A', M.cmosAt(at(s, 'cmos')).a]] },
  six: { text: 'The six basic gates, all given the same inputs.', facts: s => { const [a, b] = M.rows(2)[M.rowAt(at(s, 'gates'), M.RUN.gates, 2)]; return M.GATES.map(([n, f]) => [n, n === 'NOT' ? f(a) : f(a, b)]); } },
  nand1: { text: 'NAND: 0 only when both inputs are 1.', facts: () => M.DM_ROWS.map(r => [`${r.a} ${r.b}`, r.nand]) },
  orinv: { text: 'Invert each input, then OR: the same table as NAND (De Morgan).', facts: () => M.DM_ROWS.map(r => [`${r.a} ${r.b}`, r.orInv]) },
  ttable: { text: 'Majority: 1 when two or more inputs are 1.', facts: () => [['rows with Y = 1', M.MINTERMS.length], ['of', 8]] },
  sopc: { text: 'Y = AB + AC + BC: three ANDs, then OR.', facts: s => { const r = M.MAJ_ROWS[M.rowAt(at(s, 'sop'), M.RUN.sop, 3)]; return [['A B C', `${r.a} ${r.b} ${r.c}`], ['Y', r.y]]; } },
  muxg: { text: 'Y = S̄·D0 + S·D1.', facts: s => { const r = M.MUX_ROWS[M.rowAt(at(s, 'mux'), M.RUN.mux, 3)]; return [['S', r.s], ['D0, D1', `${r.d0}, ${r.d1}`], ['Y', r.y]]; } },
  muxsym: { text: 'The multiplexer’s symbol: inputs on the wide side, select on the slanted edge.', facts: () => [['inputs', '2ᵏ data, k select']] },
  ha: { text: 'Half adder: S = A ⊕ B, C = AB.', facts: s => { const r = M.HA_ROWS[M.rowAt(at(s, 'half'), M.RUN.half, 2)]; return [['A + B', `${r.a} + ${r.b}`], ['C S', `${r.c} ${r.s}`]]; } },
  chain: { text: `${M.RW} full adders, bit 0 on the right.`, facts: () => [['A', M.RA.toString(2).padStart(4, '0')], ['B', M.RB.toString(2).padStart(4, '0')]] },
  carrychain: { text: `The carry passes through every stage: ${M.T_FA} ps each (hypothetical).`, facts: s => [['stages settled', Math.min(M.rippleAt(at(s, 'ripple')).k, M.RW)], ['32-bit worst case', `${M.T32} ps`]] },
  sums: { text: 'Each sum bit is final only after its carry in arrives.', facts: () => [['sum', `${M.RIP.c[M.RW]}${[...M.RIP.s].reverse().join('')} = ${M.RSUM}`]] },
  alu: { text: 'The ALU: an adder, logic gates and a multiplexer choosing the result.', facts: s => { const o = M.OPS[M.aluAt(at(s, 'alu')).k]; return [['operation', o[0]], ['result', o[1](M.AA, M.AB)]]; } },
  operands: { text: 'Two 8-bit operands.', facts: () => [['A', b8(M.AA)], ['B', b8(M.AB)]] },
  aluout: { text: 'The result, and the zero flag (1 when the result is 0).', facts: s => { const r = M.OPS[M.aluAt(at(s, 'alu')).k][1](M.AA, M.AB); return [['result', r], ['zero', +(r === 0)]]; } },
  aluctl: { text: 'Control bits from the instruction choose the operation.', facts: () => M.OPS.map(([n, , code]) => [code, n]) },
  fadelay: { text: 'Every path from an input to an output; the slowest is the critical path.', facts: s => { const p = M.PATHS[M.delayAt(at(s, 'delay')).k]; return [['path', p[0]], ['delay', `${M.pathDelay(p)} ps`], ['critical', `${M.pathDelay(M.CRIT)} ps`]]; } },
};
