// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const big = n => n.toLocaleString('en-US');
// a diagram scene: its grid spans x0 .. x0 + cols × CW, with the instruction names to its left
const DCAM = (x, y = 0.6, dist = 52) => ({ target: [x - 2.2, y, 0], az: 0, el: 4, dist });

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Pipelining', sub: 'overlapping instructions',
    body: `
      <p class="lede">A laundry has a washer, a dryer and a folding table. Doing one load at a time, start to finish, leaves the washer idle while you dry and fold. Start the next wash as soon as the first load moves to the dryer, and every machine stays busy.</p>
      <p>The single-cycle processor of Chapter 5 does one instruction at a time. While the data memory works on a load, the instruction memory, the register file and the ALU sit idle.</p>
      <p>A <b>pipelined</b> processor cuts the datapath into five stages, with a register between each pair, and starts a new instruction every cycle. Each instruction still passes through every stage, but five are in flight at once, one per stage, like the loads of laundry.</p>
      <p>Each instruction takes just as long as before (in fact slightly longer). What improves is <b>throughput</b>: how many instructions finish per second.</p>`,
    cam: { target: [ST.pipe0, -0.6, 0], az: 0, el: 6, dist: 56 }, lit: 'line', look: {}, scene: 'pipe0',
    fig: 'An assembly line for instructions',
  },
  {
    kicker: '6.1', title: 'The five stages', sub: 'and the clock they allow',
    body: `
      <p class="lede">The classic RISC pipeline splits each instruction into five steps, each one a slice of the Chapter 5 datapath.</p>
      ${tbl(['stage', 'what it does', 'delay'], M.STAGES.map(s => [s, M.SNAME[s], `${M.SD[s]} ps`]))}
      <p>The delays use the same hypothetical element times as Chapter 5. Pipeline registers between the stages hold each instruction’s values for the next stage, and each one costs clock-to-Q plus setup: ${M.DL.pcq} + ${M.DL.setup} = ${M.REG} ps.</p>
      <p>The clock must fit the <b>slowest stage</b>: T<sub>c</sub> = ${Math.max(...M.STAGES.map(s => M.SD[s]))} + ${M.REG} = <b>${M.TC_P} ps</b>, against ${M.TC_SC} ps for the single-cycle design. So the pipeline finishes instructions ${M.SPEED_IDEAL} times as fast, not 5 times: the stages are unequal (the fast ones wait), and the registers add overhead.</p>
      <p>One instruction now takes 5 × ${M.TC_P} = ${M.LAT_P} ps from fetch to write-back, longer than ${M.TC_SC} ps. Pipelining trades latency for throughput.</p>`,
    cam: { target: [ST.stages - 2.0, 1.0, 0], az: 0, el: 4, dist: 52 }, lit: 'stagebars', look: {}, scene: 'stages',
    fig: 'Five shorter cycles',
  },
  {
    kicker: '6.2', title: 'The pipeline diagram', sub: 'k + n − 1 cycles',
    body: `
      <p class="lede">A <b>pipeline diagram</b> draws one row per instruction and one column per clock cycle. Each instruction enters one cycle after the one before, so its row is shifted one column right.</p>
      <p>Read a column to see what the processor does in that cycle: in cycle 5, the first instruction writes back while the fifth is being fetched. The first instruction finishes at cycle 5; after that, one finishes every cycle.</p>
      <p>With <i>k</i> stages, <i>n</i> instructions take <b><i>k</i> + <i>n</i> − 1</b> cycles: <i>k</i> to fill the pipeline, then one per remaining instruction. Here ${M.STAGES.length} + ${M.DIAG.length} − 1 = ${M.DIAG_CYCLES}.</p>
      <p>For ${big(M.N_BIG)} instructions: ${big(M.CYC_BIG)} cycles × ${M.TC_P} ps = ${M.NS_P} ns, against ${big(M.N_BIG)} × ${M.TC_SC} ps = ${M.NS_SC} ns single-cycle, a speedup of ${M.SPEED_BIG}. For long programs the fill time no longer matters, and CPI approaches 1.</p>`,
    cam: DCAM(ST.diagram + 2.5, 0.0, 56), lit: 'd_diagram', look: {}, scene: 'diagram',
    fig: 'One row per instruction',
  },
  {
    kicker: '6.3', title: 'Data hazards', sub: 'a value needed before it is written',
    body: `
      <p class="lede">The diagram assumed every instruction is independent. Real code is not:</p>
      <p>${c(M.HAZ[0].asm)}<br>${c(M.HAZ[1].asm)}</p>
      <p>${c('sub')} needs the ${c('x5')} that ${c('add')} computes. But ${c('add')} writes ${c('x5')} into the register file only in WB, cycle 5, while ${c('sub')} would read it in ID, cycle 3. Reading then gets the old value. This is a <b>read-after-write (RAW) hazard</b>.</p>
      <p>The simplest fix is to <b>stall</b>: hold ${c('sub')} in ID until the value is written. The register file is written in the first half of a cycle and read in the second, so ${c('sub')} can read in cycle 5, the same cycle ${c('add')} writes. That costs ${M.HAZ_STALLS} wasted cycles, and dependent instructions are everywhere.</p>`,
    cam: DCAM(ST.hazard + 0.5, 0.6, 50), lit: 'd_hazard', look: {}, scene: 'hazard',
    fig: 'sub waits for add',
  },
  {
    kicker: '6.4', title: 'Forwarding', sub: 'using a result before it is written back',
    body: `
      <p class="lede">The value ${c('sub')} needs exists long before WB: the ALU computes it at the end of cycle 3, and it sits in the pipeline register after EX.</p>
      <p><b>Forwarding</b> (or bypassing) adds wires from the pipeline registers after EX and after MEM back to the ALU’s inputs, with multiplexers to choose. A <b>hazard unit</b> compares register numbers: if an instruction in EX reads a register that an instruction one or two ahead is about to write, it selects the forwarded value instead of the stale one from the register file.</p>
      <p>In the figure, ${c('sub')} gets ${c('x5')} straight from ${c('add')}’s EX stage (red), and ${c('or')}, two instructions behind, gets it from the MEM stage (blue). No stalls: these three still finish one per cycle.</p>`,
    cam: DCAM(ST.forward + 0.5, 0.8, 50), lit: 'd_forward', look: {}, scene: 'forward',
    fig: 'Values sent forward',
  },
  {
    kicker: '6.5', title: 'The load-use hazard', sub: 'the one stall forwarding can’t remove',
    body: `
      <p class="lede">A load is different. Its value comes out of data memory at the end of MEM, not EX:</p>
      <p>${c(M.LU[0].asm)}<br>${c(M.LU[1].asm)}</p>
      <p>${c('add')} needs ${c('x5')} at the start of its EX, cycle 4, but the load has it only at the end of cycle 4. No wire can send a value back in time. The hazard unit must stall ${c('add')} for <b>one cycle</b> (a <b>bubble</b> goes down the pipeline in its place), and then forward from the MEM stage.</p>
      <p>Compilers help by <b>scheduling</b>: they move an independent instruction between the load and its use, so the slot does useful work instead of stalling.</p>`,
    cam: DCAM(ST.loaduse + 0.0, 0.6, 50), lit: 'd_loaduse', look: {}, scene: 'loaduse',
    fig: 'One bubble',
  },
  {
    kicker: '6.6', title: 'Control hazards', sub: 'which instruction comes next?',
    body: `
      <p class="lede">The pipeline fetches a new instruction every cycle, but after a branch it doesn’t know which one: the branch is decided only in EX.</p>
      <p>The simplest policy is to <b>predict not taken</b>: keep fetching the next instructions in order. If the branch is not taken, nothing is lost. If it is taken, the two instructions fetched behind it are wrong; they are <b>flushed</b> (turned into bubbles before they write anything), and fetching restarts at the target.</p>
      <p>A taken branch therefore costs ${M.BR_PENALTY} cycles here. Moving the branch decision earlier (to ID) cuts that to 1, at the cost of extra hardware in ID. Deeper pipelines decide later and lose more: Intel’s Pentium 4 had a pipeline of 20 stages, later 31.</p>
      <p>With branches making up around one instruction in six or seven, these lost cycles add up, so processors try to guess better than “not taken”.</p>`,
    cam: DCAM(ST.branch + 1.4, 1.2, 52), lit: 'd_branch', look: {}, scene: 'branch',
    fig: 'Two instructions flushed',
  },
  {
    kicker: '6.7', title: 'Branch prediction', sub: 'guessing from history',
    body: `
      <p class="lede">A <b>dynamic branch predictor</b> remembers what each branch did before, in a small table indexed by the branch’s address.</p>
      <p>A <b>1-bit</b> predictor guesses whatever the branch did last time. Take a loop that runs ${M.LOOP_N} times: its branch is taken ${M.LOOP_N - 1} times, then not taken once to exit. The 1-bit predictor misses at the exit, and then again the next time the loop starts, because it last saw “not taken”: ${M.MISS1} misses in ${M.LOOP_N}, ${M.ACC1 * 100}% correct.</p>
      <p>A <b>2-bit</b> predictor is a saturating counter with four states. Taken moves it up, not taken down; it predicts taken in the upper two. It needs two wrong guesses in a row to change its mind, so the single exit only weakens it: ${M.MISS2} miss in ${M.LOOP_N}, ${M.ACC2 * 100}% correct.</p>
      <p>Modern predictors combine the histories of many branches and are right well over 95% of the time on typical code.</p>`,
    cam: { target: [ST.predict - 0.6, 0.2, 0], az: 0, el: 4, dist: 46 }, lit: 'counter', look: {}, scene: 'predict',
    fig: 'Misses: 1-bit against 2-bit',
  },
  {
    kicker: '6.8', title: 'CPI with stalls', sub: 'the real speedup',
    body: `
      <p class="lede">Every stall and flush adds cycles, so a real pipeline’s CPI is a little above 1. Take a hypothetical program:</p>
      ${tbl(['', 'share', 'cost'], [['loads followed by a use', `${M.MIX.loads * 100}% × ${M.MIX.loadUse * 100}%`, '1 cycle'], ['mispredicted branches', `${M.MIX.branches * 100}% × ${M.MIX.mispredict * 100}%`, `${M.BR_PENALTY} cycles`]])}
      <p>CPI = 1 + ${M.MIX.loads} × ${M.MIX.loadUse} × 1 + ${M.MIX.branches} × ${M.MIX.mispredict} × ${M.BR_PENALTY} = 1 + ${M.CPI_LU} + ${M.CPI_BR} = <b>${M.CPI_P}</b>.</p>
      <p>By the iron law, time per instruction = CPI × T<sub>c</sub> = ${M.CPI_P} × ${M.TC_P} = ${M.PS_P} ps, against ${M.TC_SC} ps single-cycle: <b>${M.SPEED_REAL}×</b> faster. The hazards cost some of the ideal ${M.SPEED_IDEAL}×, but pipelining still wins by a wide margin, which is why every modern processor is pipelined.</p>`,
    cam: { target: [ST.cpi - 1.0, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'cpibar', look: {}, scene: 'cpi',
    fig: 'Where the cycles go',
  },
  {
    kicker: '6.9', title: 'Beyond the simple pipeline', sub: 'superscalar and out of order',
    body: `
      <p class="lede">A pipeline finishes at most one instruction per cycle. To go faster, processors start several at once.</p>
      <p>A <b>superscalar</b> processor has several copies of the datapath. The two-wide one in the figure fetches, decodes and executes two instructions per cycle: ${M.WIDE_N} independent instructions in ${M.WIDE_CYCLES} cycles, and in the steady state ${M.WIDE_IPC} instructions per cycle (IPC), a CPI of 1/${M.WIDE_IPC}. Today’s high-end cores are four to eight or more wide.</p>
      <p>Width only helps if independent instructions are available. An <b>out-of-order</b> processor looks ahead through a window of upcoming instructions and starts any whose inputs are ready, rather than waiting in program order. <b>Register renaming</b> removes the false dependences that come from reusing register names, and a reorder buffer commits results in program order, so the program can’t tell the difference.</p>
      <p>Together with branch prediction, this lets one core keep hundreds of instructions in flight.</p>`,
    cam: DCAM(ST.wide + 1.5, 0.2, 56), lit: 'd_wide', look: {}, scene: 'wide',
    fig: 'Two instructions per cycle',
  },
];

const at = (s, k) => M.T(s, k);
const cyc = (s, key, n) => M.cycleAt(at(s, key), key, n);
export const PLATES = {
  line: { text: 'The five-stage pipeline: one instruction enters per cycle.', facts: () => M.STAGES.map(s => [s, M.SNAME[s]]) },
  single: { text: 'Single-cycle: every instruction pays for the slowest one.', facts: () => [['cycle', `${M.TC_SC} ps`], ['CPI', 1]] },
  stagebars: { text: 'Each stage gets one clock period; the fast ones wait.', facts: () => [...M.STAGES.map(s => [s, `${M.SD[s]} ps`]), ['register', `${M.REG} ps`], ['Tc', `${M.TC_P} ps`]] },
  d_diagram: { text: 'Five instructions in a five-stage pipeline.', facts: s => [['cycle', cyc(s, 'diagram', M.DIAG_CYCLES)], ['total', `${M.DIAG_CYCLES} cycles`]] },
  d_hazard: { text: 'Without forwarding, sub waits in ID until add writes x5.', facts: () => [['stalls', M.HAZ_STALLS], ['x5 written', 'cycle 5']] },
  d_forward: { text: 'Forwarding: results go from the pipeline registers straight to the ALU.', facts: () => [['stalls', 0], ['to sub', 'from EX'], ['to or', 'from MEM']] },
  d_loaduse: { text: 'A load’s value is ready only after MEM: one bubble.', facts: () => [['stalls', 1]] },
  d_branch: { text: 'A taken branch flushes the instructions fetched behind it.', facts: () => [['decided in', 'EX'], ['penalty', `${M.BR_PENALTY} cycles`]] },
  trace: { text: 'The loop branch’s outcomes and each predictor’s misses (red).', facts: () => [['1-bit', `${M.ACC1 * 100}% correct`], ['2-bit', `${M.ACC2 * 100}% correct`]] },
  counter: { text: 'The 2-bit saturating counter.', facts: s => { const k = M.predictAt(at(s, 'predict')).k, x = M.P2[k]; return [['branch', k + 1], ['state', M.STATE2[x.st]], ['predicts', x.p ? 'taken' : 'not taken'], ['actual', x.y ? 'taken' : 'not taken']]; } },
  cpibar: { text: 'CPI: one cycle each, plus the stalls and flushes.', facts: () => [['load-use', M.CPI_LU], ['branches', M.CPI_BR], ['CPI', M.CPI_P]] },
  timebar: { text: 'Time per instruction, by the iron law.', facts: () => [['single-cycle', `${M.TC_SC} ps`], ['pipelined', `${M.PS_P} ps`], ['speedup', `${M.SPEED_REAL}×`]] },
  d_wide: { text: 'A two-wide superscalar: two instructions per stage.', facts: s => [['cycle', cyc(s, 'wide', M.WIDE_CYCLES)], ['IPC', M.WIDE_IPC]] },
};
