// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, waveform and state comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const T = M.TM;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Sequential logic', sub: 'circuits that remember',
    body: `
      <p class="lede">The circuits of Chapter 2 forget: change the inputs and the old output is gone. A computer must remember, from the next instruction’s address to every variable. Memory comes from one trick: <b>feedback</b>.</p>
      <p>Wire two inverters in a ring. If Q is 1, the bottom inverter makes Q̄ 0, and the top one turns that 0 back into a 1. The ring holds itself: it is <b>bistable</b>, with two stable states, and stays in either for as long as it has power.</p>
      <p>To store a new bit, something must force the ring over to its other state, the red push in the figure. Then it holds the new value just as firmly.</p>
      <p>Circuits with memory are <b>sequential</b>: their outputs depend on what happened before, not only on the inputs now. This chapter builds the latch and the flip-flop from that ring, then registers, counters and state machines, and ends with the clock speed they allow and the arrays of cells that make a memory.</p>`,
    cam: { target: [ST.loop, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'ring', look: {}, scene: 'loop',
    fig: 'Two inverters holding a bit',
  },
  {
    kicker: '3.1', title: 'The SR latch', sub: 'set, reset and hold',
    body: `
      <p class="lede">Replace the inverters with NOR gates and the ring gets two inputs that can push it: S (set) and R (reset).</p>
      <p>A NOR outputs 1 only when both its inputs are 0. So a 1 on R forces Q to 0, and a 1 on S forces Q̄ to 0, which makes Q 1. With both at 0, each NOR just inverts the other’s output and the latch <b>holds</b>.</p>
      ${tbl(['S', 'R', 'Q', 'meaning'], [['0', '0', 'Q (unchanged)', 'hold'], ['1', '0', '1', 'set'], ['0', '1', '0', 'reset'], ['1', '1', '0 (and Q̄ 0)', 'not allowed']])}
      <p>The figure runs hold, set, hold, reset, hold. Note the third step: S has gone back to 0, yet Q is still 1. That is memory.</p>
      <p>S = R = 1 is avoided: it makes both outputs 0, so Q and Q̄ are no longer opposites, and when both inputs then drop to 0 together the latch may settle either way. The D latch on the next page is built so that case can never happen.</p>`,
    cam: { target: [ST.sr, 0.4, 0], az: 0, el: 6, dist: 36 }, lit: 'srl', look: {}, scene: 'sr',
    fig: 'An SR latch',
  },
  {
    kicker: '3.2', title: 'The D latch', sub: 'transparent while the clock is high',
    body: `
      <p class="lede">An SR latch asks “set or reset?”. Most circuits want to ask something simpler: “store this bit now.” The <b>D latch</b> does that.</p>
      <p>It has a data input D and a clock input CLK. Two gates in front of an SR latch make S = D and R = NOT D, but only while CLK is 1. So:</p>
      <ul><li>while CLK is 1 the latch is <b>transparent</b>: Q follows D;</li><li>while CLK is 0 it is <b>opaque</b>: Q holds the value D had when CLK fell.</li></ul>
      <p>The figure’s shaded bands are the times CLK is 1. Inside them the red Q copies D, including the short blip in the second high phase; outside them Q is flat.</p>
      <p>Transparency is the problem. If a latch’s output feeds logic that feeds its own input, a value can race around the loop several times during one high phase. Designers want each value to move exactly one step per clock cycle, which the flip-flop provides.</p>`,
    cam: { target: [ST.dlatch - 2.6, 0.4, 0], az: 0, el: 4, dist: 56 }, lit: 'latchwave', look: {}, scene: 'dlatch',
    fig: 'A D latch’s waveforms',
  },
  {
    kicker: '3.3', title: 'The D flip-flop', sub: 'one sample per rising edge',
    body: `
      <p class="lede">Put two D latches in a row with opposite clocks and you get a <b>D flip-flop</b>: it copies D to Q only at the instant CLK rises from 0 to 1.</p>
      <p>The first latch (the master) is transparent while CLK is 0; the second (the slave) while CLK is 1. They are never transparent at the same time, so data can only pass through at the moment the clock rises and the master closes as the slave opens. At every other time Q holds.</p>
      <p>Compare the figure’s two Q traces. The flip-flop changes only at the ${M.EDGES.length} rising edges (the red lines). The blip in D during the second cycle, which the latch let through, never reaches the flip-flop’s Q, because D was 0 at both edges around it.</p>
      <p>This is the basis of <b>synchronous</b> design, which nearly every digital chip uses: all state lives in flip-flops on one clock, and between edges combinational logic computes the next state. Everything advances exactly one step per cycle. The small triangle on a flip-flop’s symbol marks its edge-triggered clock input.</p>`,
    cam: { target: [ST.dff - 2.6, 0.2, 0], az: 0, el: 4, dist: 56 }, lit: 'ffwave', look: {}, scene: 'dff',
    fig: 'A D flip-flop against a latch',
  },
  {
    kicker: '3.4', title: 'Registers and the register file', sub: 'flip-flops in a row',
    body: `
      <p class="lede">A <b>register</b> is <i>n</i> flip-flops sharing one clock, storing an <i>n</i>-bit value. A 32-bit register is 32 flip-flops.</p>
      <p>A processor keeps its working values in a <b>register file</b>: a set of registers with ports to read and write them. RISC-V has 32 registers of 32 bits (in its 32-bit form), named ${c('x0')} to ${c('x31')}. The figure shows ${M.NREG} with made-up contents.</p>
      <ul><li><b>Read ports</b> are combinational: give a register number and its value comes out, through a multiplexer. Two read ports let an instruction like ${c('add')} read both its operands at once. Here they read ${c(`x${M.READ[0]}`)} and ${c(`x${M.READ[1]}`)}.</li>
      <li>The <b>write port</b> changes a register only at the clock edge. A decoder turns the register number into a one-hot enable, so only that register loads the write data. Here ${M.WRITE.value} goes into ${c(`x${M.WRITE.reg}`)}.</li></ul>
      <p>Because writes happen at the edge and reads at any time, an instruction can read a register and write the same one in one cycle, and it reads the old value. In RISC-V ${c('x0')} is wired to 0: writes to it are thrown away.</p>`,
    cam: { target: [ST.regfile + 1.0, 0.2, 0], az: 0, el: 6, dist: 52 }, lit: 'wport', look: {}, scene: 'regfile',
    fig: 'A register file',
  },
  {
    kicker: '3.5', title: 'Counters', sub: 'a register and an adder in a loop',
    body: `
      <p class="lede">The simplest useful sequential circuit counts: a register whose output goes through an adder that adds 1, and back into the register’s input.</p>
      <p>Between clock edges the adder computes count + 1. At each rising edge the register loads it. So the register steps 0, 1, 2, … , ${M.CMAX - 1}, then wraps to 0, because ${M.CB} bits hold ${M.CMAX} values (Chapter 1’s overflow, now useful).</p>
      <p>Every processor has one of these at its center: the <b>program counter</b> (PC), which holds the address of the next instruction and usually adds 4 (one 32-bit instruction) each cycle. Chapter 5 adds the multiplexer that lets a branch load something else.</p>
      <p>Processors also count cycles for timing code. RISC-V has a 64-bit cycle counter; at ${M.GHZ} GHz a 32-bit counter would wrap after ${M.WRAP32.toFixed(2)} seconds, but a 64-bit one lasts about ${Math.round(M.WRAP64)} years.</p>`,
    cam: { target: [ST.counter, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'creg', look: {}, scene: 'counter',
    fig: 'A 3-bit counter',
  },
  {
    kicker: '3.6', title: 'Finite state machines', sub: 'state, inputs, next state',
    body: `
      <p class="lede">Any sequential circuit is a <b>finite state machine</b> (FSM): a register holding the current state, logic computing the next state from the state and the inputs, and logic computing the outputs.</p>
      <p>The figure is a classic: a traffic light controller for two crossing roads, A and B, with sensors TA and TB that report traffic. It has ${M.STATES.length} states, so ${M.NBITS} flip-flops:</p>
      ${tbl(['state', 'light A', 'light B', 'next state'], [['S0', 'green', 'red', 'S0 while TA, else S1'], ['S1', 'yellow', 'red', 'S2'], ['S2', 'red', 'green', 'S2 while TB, else S3'], ['S3', 'red', 'yellow', 'S0']])}
      <p>At each clock tick the machine reads the sensors and moves along one arrow. The outputs, the two lights, depend only on the state: a <b>Moore</b> machine. In a <b>Mealy</b> machine the outputs may also depend on the inputs directly, which can save states but lets an output change between clock edges.</p>
      <p>Designing one is mechanical: draw the diagram, number the states in binary, write the next-state and output truth tables, and build them as in Chapter 2. A processor’s control unit is a state machine of exactly this kind, if a larger one.</p>`,
    cam: { target: [ST.fsm + 0.2, 0.4, 0], az: 0, el: 6, dist: 40 }, lit: 'states', look: {}, scene: 'fsm',
    fig: 'A traffic light controller',
  },
  {
    kicker: '3.7', title: 'Timing and the clock period', sub: 'how fast the clock can tick',
    body: `
      <p class="lede">At a clock edge, register 1 launches a new value. It must cross the logic and arrive at register 2 a little before the next edge. That race sets the clock period.</p>
      <p>Three delays, with hypothetical values:</p>
      <ul><li><b>t<sub>pcq</sub></b>, clock to Q: how long after the edge register 1’s output changes (${T.pcq} ps);</li><li><b>t<sub>pd</sub></b>: the critical path through the logic (${T.pd} ps);</li><li><b>t<sub>setup</sub></b>: how long before the edge register 2’s input must be steady (${T.setup} ps).</li></ul>
      <p>The clock period must cover all three:</p>
      <p><b>T<sub>c</sub> ≥ t<sub>pcq</sub> + t<sub>pd</sub> + t<sub>setup</sub></b> = ${T.pcq} + ${T.pd} + ${T.setup} = ${M.TC} ps</p>
      <p>so the clock can run at up to 1 / ${M.TC} ps ≈ ${M.FMAX.toFixed(2)} GHz. To go faster, shorten the logic between registers (Chapter 6 splits it into pipeline stages).</p>
      <p>There is a second rule. The input of register 2 must also stay steady for a <b>hold time</b> after the edge (${T.hold} ps), so the fastest path must not be too fast: t<sub>ccq</sub> + t<sub>cd</sub> ≥ t<sub>hold</sub>, where t<sub>ccq</sub> and t<sub>cd</sub> are the shortest delays. Here ${T.ccq} + ${T.cd} = ${T.ccq + T.cd} ≥ ${T.hold} ps, so it is met. A hold violation cannot be fixed by slowing the clock, which is why it is the more feared bug.</p>`,
    cam: { target: [ST.timing, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'budget', look: {}, scene: 'timing',
    fig: 'The time budget of one cycle',
  },
  {
    kicker: '3.8', title: 'Memory arrays', sub: 'SRAM and DRAM',
    body: `
      <p class="lede">Registers are fast but large. To store millions or billions of bits, chips use <b>memory arrays</b>: a grid of tiny cells, one bit each.</p>
      <p>Each row of the grid is a word. The address goes to a <b>decoder</b>, which raises one <b>word line</b>; every cell in that row connects to its column’s <b>bit line</b>; and a <b>sense amplifier</b> at the bottom of each column turns the faint signal into a clean 0 or 1. The figure reads its ${M.ROWS} rows one address at a time.</p>
      ${tbl(['', 'SRAM', 'DRAM'], [['a cell is', `${M.SRAM_T} transistors: two cross-coupled inverters and two access transistors`, `${M.DRAM_T} transistor and a capacitor`], ['holds its bit', 'as long as it has power', `as charge that leaks away: every row is rewritten (refreshed) within milliseconds, ${M.REFRESH_MS} ms in the DDR4 standard`], ['speed', 'fast', 'slower'], ['density and cost per bit', 'low density, expensive', 'high density, cheap'], ['used for', 'caches, register files', 'main memory']])}
      <p>An SRAM cell is the opener’s ring of inverters with two switches added. A DRAM cell is far smaller, which is why main memory is DRAM, and why reading it is slow: the charge on a capacitor must be sensed and then written back. Both lose their contents when the power goes off; storage that keeps data (flash, disks) is a different technology. Chapter 7 arranges these memories into a hierarchy.</p>`,
    cam: { target: [ST.sram - 1.2, 0.4, 0], az: 0, el: 6, dist: 38 }, lit: 'array', look: {}, scene: 'sram',
    fig: 'A 4 × 4 memory array',
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  ring: { text: 'Two inverters in a ring: each output holds the other’s input. Bistable.', facts: s => { const q = M.loopAt(at(s, 'loop')).q; return [['Q', q], ['Q̄', 1 - q]]; } },
  write0: { text: 'Writing means overpowering the ring for a moment.', facts: () => [['after', 'the ring holds the new value']] },
  srl: { text: 'Two cross-coupled NOR gates: S sets Q to 1, R resets it to 0, both 0 holds.', facts: s => { const r = M.srAt(at(s, 'sr')); return [['S R', `${r.s} ${r.r}`], ['Q Q̄', `${r.q} ${r.qb}`], ['action', M.SR_SEQ[r.k][2]]]; } },
  latchsym: { text: 'A D latch: Q follows D while CLK is 1 and holds while CLK is 0.', facts: () => [['transparent when', 'CLK = 1']] },
  latchwave: { text: 'CLK, D and the latch’s Q over four clock cycles.', facts: s => { const i = M.waveAt(at(s, 'dlatch'), 'dlatch').i; return [['CLK', M.CLK[i]], ['D', M.DIN[i]], ['Q', M.QL[i]]]; } },
  ffsym: { text: `A D flip-flop: ${M.FF_LATCHES} latches, master and slave, on opposite clock phases.`, facts: () => [['updates at', 'the rising edge only']] },
  ffwave: { text: 'The flip-flop’s Q changes only at rising edges; the latch’s Q is shown below for comparison.', facts: s => { const i = M.waveAt(at(s, 'dff'), 'dff').i; return [['CLK', M.CLK[i]], ['D', M.DIN[i]], ['Q (flip-flop)', M.QF[i]], ['Q (latch)', M.QL[i]]]; } },
  regs: { text: `A register file: ${M.NREG} registers of ${M.RW} bits here (hypothetical contents).`, facts: () => M.REGS0.slice(0, 4).map((v, r) => [`x${r}`, v]) },
  wport: { text: 'The write port: the decoder enables one register; it loads at the clock edge.', facts: s => [['register', `x${M.WRITE.reg}`], ['value', M.regAt(at(s, 'regfile')).edge ? `${M.WRITE.value} (written)` : `${M.REGS0[M.WRITE.reg]} (before the edge)`]] },
  rports: { text: 'Two read ports: combinational, so values come out at once.', facts: () => M.READ.map((r, k) => [`RD${k + 1}`, `x${r} = ${M.REGS0[r]}`]) },
  creg: { text: `A ${M.CB}-bit register: its flip-flops hold the count.`, facts: s => [['count', M.counterAt(at(s, 'counter')).n]] },
  inc: { text: 'An adder computes count + 1 between edges.', facts: s => [['next', M.counterAt(at(s, 'counter')).next]] },
  cclk: { text: 'At each rising edge the register loads count + 1.', facts: () => [['wraps after', M.CMAX - 1]] },
  states: { text: 'The state diagram: four states, an arrow for each transition.', facts: s => { const f = M.fsmAt(at(s, 'fsm')); return [['state', M.STATES[f.s][0]], ['TA TB', `${f.ta} ${f.tb}`]]; } },
  lights: { text: 'The outputs depend only on the state (a Moore machine).', facts: s => { const st = M.STATES[M.fsmAt(at(s, 'fsm')).s]; return [['light A', st[1]], ['light B', st[2]]]; } },
  path: { text: 'Register 1 launches at one edge; register 2 captures at the next.', facts: () => [['logic', `${T.pd} ps`]] },
  budget: { text: 'Tc ≥ tpcq + tpd + tsetup (hypothetical values).', facts: () => [['Tc', `${M.TC} ps`], ['fmax', `${M.FMAX.toFixed(2)} GHz`], ['hold', `${T.ccq} + ${T.cd} ≥ ${T.hold} ps`]] },
  array: { text: 'A grid of bit cells; each row is a word.', facts: s => { const k = M.sramAt(at(s, 'sram')).k; return [['address', k], ['word', M.ARR[k].join('')]]; } },
  decoder: { text: 'The decoder raises exactly one word line.', facts: s => [['word line', M.sramAt(at(s, 'sram')).k]] },
  bitlines: { text: 'Bit lines carry the selected row’s bits to the sense amplifiers.', facts: s => [['read', M.ARR[M.sramAt(at(s, 'sram')).k].join('')]] },
};
