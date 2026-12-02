// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const L = M.LAD;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Kirchhoff’s laws', sub: 'currents at a node, voltages round a loop',
    body: `
      <p class="lede">Ohm’s law describes one element. Two laws from 1845, due to Gustav Kirchhoff, describe how elements connect: charge is not piled up at a junction, and energy is not gained going round a closed path.</p>
      <p>The figure is the circuit this chapter keeps coming back to, a <b>ladder</b>: a ${L.V} V source, then ${L.R1} Ω in series, then ${L.R2} Ω down to ground, ${L.R3} Ω across, and ${L.R4} Ω down. Its node voltages, in blue, are ${g(M.V1)}, ${g(M.V2)} and ${g(M.V3)} V. The rest of the chapter shows how to find them.</p>
      <ul class="rules">
        <li><b>nodes, branches and loops</b>: the vocabulary;</li>
        <li><b>Kirchhoff’s current law</b> (KCL) and <b>voltage law</b> (KVL);</li>
        <li><b>series</b> and <b>parallel</b> resistors, and the <b>voltage</b> and <b>current dividers</b>;</li>
        <li>reducing a network to one <b>equivalent resistance</b>, and the <b>Δ–Y</b> transformation for networks that are neither series nor parallel.</li>
      </ul>`,
    cam: cam('open', 15, { az: -8, el: 4 }), lit: 'opLadder', look: {}, scene: 'open',
    fig: 'The ladder circuit',
  },
  {
    kicker: '2.1', title: 'Nodes, branches and loops', sub: 'the words for how a circuit is joined',
    body: `
      <p class="lede">A <b>branch</b> is a single two-terminal element. A <b>node</b> is a point where branches connect; everything joined by ideal wire is one node, however long the wire. A <b>loop</b> is any closed path that passes through no node twice.</p>
      <p>The ladder has <i>b</i> = ${M.COUNT.b} branches (the source and four resistors) and <i>n</i> = ${M.COUNT.n} nodes: 1, 2, 3 and the bottom wire, which is all one node. The bottom node is chosen as <b>ground</b>, the reference at 0 V.</p>
      <p>Not every loop gives new information. The number of <b>independent</b> loops is</p>
      <div class="eq">${tex(String.raw`l = b - n + 1 = ${M.COUNT.b} - ${M.COUNT.n} + 1 = ${M.LOOPS}`)}</div>
      <p>In a planar circuit (one drawn with no crossing wires), the independent loops can be taken as the <b>meshes</b>, the empty windows of the drawing: here the two blue loops. The outer loop round the whole ladder is a third loop, but it is the sum of the two meshes.</p>
      <p>So the ladder has ${M.COUNT.n - 1} independent node equations (one per node except the reference) and ${M.LOOPS} independent loop equations: ${M.COUNT.b} in all, one for each of the ${M.COUNT.b} unknown branch currents.</p>`,
    cam: cam('nodes', 15, { az: 6 }), lit: 'ndNodes', look: {}, scene: 'nodes',
    fig: 'Its nodes, branches and meshes',
  },
  {
    kicker: '2.2', title: 'Kirchhoff’s current law', sub: 'what flows into a node flows out',
    body: `
      <p class="lede"><b>KCL:</b> the algebraic sum of the currents leaving any node is zero. Equivalently, the current in equals the current out.</p>
      <div class="eq">${tex(String.raw`\sum_{k} i_k = 0`)}</div>
      <p>It holds because charge is conserved and a node cannot store it. Counting currents leaving as positive and entering as negative, at node 2 of the ladder:</p>
      <div class="eq">${tex(String.raw`-${g(M.I1)} + ${g(M.I2)} + ${g(M.I3)} = 0`)}</div>
      <p>The ${g(M.I1)} A that comes through ${L.R1} Ω splits: ${g(M.I2)} A down through ${L.R2} Ω and ${g(M.I3)} A on through ${L.R3} Ω. In the figure, the inner stream of charge goes through ${L.R2} Ω and the outer stream through ${L.R3} and ${L.R4} Ω; both share the source and ${L.R1} Ω.</p>
      <p>KCL also holds for any closed surface drawn round part of a circuit (a <b>supernode</b>): whatever crosses the boundary sums to zero. Round nodes 2 and 3 together, ${g(M.I1)} A enters and ${g(M.I2)} + ${g(M.I3)} A leaves through ${L.R2} and ${L.R4} Ω.</p>
      <p>Two consequences: elements in <b>series</b> (one after another, with nothing else at the node between) carry the same current; and a current source cannot be put in series with an open circuit.</p>`,
    cam: cam('kcl', 15, { az: -6 }), lit: 'kclNode', look: {}, scene: 'kcl',
    fig: 'Currents meeting at node 2',
  },
  {
    kicker: '2.3', title: 'Kirchhoff’s voltage law', sub: 'round any loop, the voltages sum to zero',
    body: `
      <p class="lede"><b>KVL:</b> the algebraic sum of the voltages around any closed loop is zero.</p>
      <div class="eq">${tex(String.raw`\sum_{k} v_k = 0`)}</div>
      <p>It holds because a voltage is a difference of potential: walk round a loop and you end where you started, at the same potential. The graph tracks the potential as the blue walker goes clockwise round the outer loop: up ${L.V} V through the source, then down through each resistor.</p>
      <div class="eq">${tex(String.raw`-${L.V} + ${g(M.V1 - M.V2)} + ${g(M.V2 - M.V3)} + ${g(M.V3)} = 0`)}</div>
      <p>Each resistor’s drop is <i>iR</i>: ${g(M.I1)} A × ${L.R1} Ω = ${g(M.V1 - M.V2)} V, ${g(M.I3)} A × ${L.R3} Ω = ${g(M.V2 - M.V3)} V and ${g(M.I3)} A × ${L.R4} Ω = ${g(M.V3)} V. The ideal wires add nothing: the graph is flat along them.</p>
      <p>A sign rule keeps the sum honest: going round, add a voltage when you enter its − terminal and leave by its + (a rise), and subtract it when you enter + first (a drop). Either direction round the loop gives the same equation, negated.</p>
      <p>Two consequences: elements in <b>parallel</b> (connected between the same two nodes) have the same voltage; and a voltage source cannot be put across a short circuit.</p>`,
    cam: cam('kvl', 24, { az: 6, dx: -0.2 }), lit: 'kvlCurve', look: {}, scene: 'kvl',
    fig: 'A walk round the outer loop',
  },
  {
    kicker: '2.4', title: 'Series resistors and the voltage divider', sub: 'one current, shared voltage',
    body: `
      <p class="lede">Resistors in series carry one current <i>i</i>, so KVL gives <i>v</i> = <i>iR</i><sub>1</sub> + <i>iR</i><sub>2</sub> + ⋯: they act as one resistor of</p>
      <div class="eq">${tex(String.raw`R_{\text{eq}} = R_1 + R_2 + \cdots + R_N`)}</div>
      <p>The source voltage is shared in proportion to resistance. Across <i>R</i><sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`v_{\text{out}} = \frac{R_2}{R_1 + R_2}\,v_s`)}</div>
      <p>This is the <b>voltage divider</b>, one of the most-used results in electronics. With <i>v<sub>s</sub></i> = ${M.DIV.V} V, <i>R</i><sub>1</sub> = ${M.DIV.R1} kΩ and <i>R</i><sub>2</sub> = ${M.DIV.R2} kΩ:</p>
      <div class="eq">${tex(String.raw`v_{\text{out}} = \frac{${M.DIV.R2}}{${M.DIV.R1} + ${M.DIV.R2}}(${M.DIV.V}) = ${g(M.VOUT)}\ \text{V}`)}</div>
      <p>In the figure <i>R</i><sub>2</sub> is swept from ${g(0.25)} to 10 kΩ. <i>v</i><sub>out</sub> is half the source when <i>R</i><sub>2</sub> = <i>R</i><sub>1</sub>, and approaches all of it as <i>R</i><sub>2</sub> grows. A potentiometer (a resistor with a sliding contact) is a divider whose ratio is set by hand.</p>
      <p>The formula assumes nothing draws current from the output. A load across <i>R</i><sub>2</sub> is in parallel with it and lowers <i>v</i><sub>out</sub>; Chapter 4 shows how to account for that.</p>`,
    cam: cam('divider', 23, { az: -6 }), lit: 'dvCurve', look: {}, scene: 'divider',
    fig: 'A divider and its output',
  },
  {
    kicker: '2.5', title: 'Parallel resistors and the current divider', sub: 'one voltage, shared current',
    body: `
      <p class="lede">Resistors in parallel share one voltage <i>v</i>, so KCL gives <i>i</i> = <i>v</i>/<i>R</i><sub>1</sub> + <i>v</i>/<i>R</i><sub>2</sub> + ⋯. Conductances add:</p>
      <div class="eq">${tex(String.raw`\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots \qquad R_1 \parallel R_2 = \frac{R_1R_2}{R_1 + R_2}`)}</div>
      <p>The equivalent is always smaller than the smallest resistor in the group. The incoming current is shared in proportion to <b>conductance</b>, so the smaller resistor takes the larger share. For two resistors:</p>
      <div class="eq">${tex(String.raw`i_1 = \frac{R_2}{R_1 + R_2}\,i \qquad i_2 = \frac{R_1}{R_1 + R_2}\,i`)}</div>
      <p>Note the crossover: <i>i</i><sub>1</sub> has <i>R</i><sub>2</sub> on top. In the figure, ${M.CDIV.I} A enters ${M.CDIV.Ra} Ω ∥ ${M.CDIV.Rb} Ω = ${g(M.CDIV_REQ)} Ω, so the voltage is ${g(M.CDIV_V)} V and</p>
      <div class="eq">${tex(String.raw`i_{${M.CDIV.Ra}\Omega} = \frac{${M.CDIV.Rb}}{${M.CDIV.Ra} + ${M.CDIV.Rb}}(${M.CDIV.I}) = ${g(M.IA)}\ \text{A} \qquad i_{${M.CDIV.Rb}\Omega} = ${g(M.IB)}\ \text{A}`)}</div>
      <p>Twice the conductance, twice the current: the red stream of charge moves twice as fast as the blue.</p>`,
    cam: cam('cdivider', 15, { az: 6 }), lit: 'cdA', look: {}, scene: 'cdivider',
    fig: 'A current divider',
  },
  {
    kicker: '2.6', title: 'Equivalent resistance', sub: 'reducing a series–parallel network',
    body: `
      <p class="lede">A network built only of series and parallel combinations can be collapsed, one step at a time, into a single resistor. Work from the end farthest from the source.</p>
      <ol class="rules">
        <li><i>R</i><sub>3</sub> and <i>R</i><sub>4</sub> carry the same current: series, ${L.R3} + ${L.R4} = ${M.R34} Ω.</li>
        <li>That ${M.R34} Ω and <i>R</i><sub>2</sub> share nodes 2 and ground: parallel, ${L.R2} ∥ ${M.R34} = ${g(M.R234)} Ω.</li>
        <li>That and <i>R</i><sub>1</sub>: series, ${L.R1} + ${g(M.R234)} = <b>${g(M.REQ)} Ω</b>.</li>
      </ol>
      <p>The source sees ${g(M.REQ)} Ω, so it supplies ${L.V}/${g(M.REQ)} = ${g(M.I1)} A. Now expand back out, using the dividers:</p>
      <ul class="rules">
        <li>node 2 sits at ${g(M.I1)} × ${g(M.R234)} = ${g(M.V2)} V (or by the divider, ${L.V} × ${g(M.R234)}/${g(M.REQ)});</li>
        <li>the current divider splits ${g(M.I1)} A into ${g(M.I2)} A through ${L.R2} Ω and ${g(M.I3)} A through ${L.R3} and ${L.R4} Ω;</li>
        <li>node 3 sits at ${g(M.I3)} × ${L.R4} = ${g(M.V3)} V.</li>
      </ul>
      <p>These are the numbers KCL and KVL checked on the previous pages. When a network will not reduce this way (a bridge, for example), use the Δ–Y transformation on the next page, or the systematic methods of Chapter 3.</p>`,
    cam: cam('reduce', 26, { az: -4 }), lit: 'rdEq', look: {}, scene: 'reduce',
    fig: 'The ladder, reduced in three steps',
  },
  {
    kicker: '2.7', title: 'Delta–wye transformations', sub: 'when resistors are neither in series nor in parallel',
    body: `
      <p class="lede">Three resistors joined in a triangle (a <b>Δ</b>, or pi) between nodes a, b and c can be replaced by three joined at a centre point (a <b>Y</b>, or tee) without changing anything seen from those nodes.</p>
      <p>Name each Δ resistor after the node it faces: <i>R<sub>a</sub></i> sits between b and c. Then each Y arm is the product of the two Δ resistors beside its node over the sum of all three:</p>
      <div class="eq">${tex(String.raw`R_1 = \frac{R_bR_c}{R_a + R_b + R_c} \quad R_2 = \frac{R_cR_a}{R_a + R_b + R_c} \quad R_3 = \frac{R_aR_b}{R_a + R_b + R_c}`)}</div>
      <p>For the Δ of ${M.DELTA.Ra}, ${M.DELTA.Rb} and ${M.DELTA.Rc} Ω (sum ${M.DELTA.Ra + M.DELTA.Rb + M.DELTA.Rc} Ω): <i>R</i><sub>1</sub> = ${g(M.Y.R1)}, <i>R</i><sub>2</sub> = ${g(M.Y.R2)}, <i>R</i><sub>3</sub> = ${g(M.Y.R3)} Ω.</p>
      <p>Check it from a and b. In the Δ, <i>R<sub>c</sub></i> is in parallel with <i>R<sub>a</sub></i> + <i>R<sub>b</sub></i>: ${M.DELTA.Rc} ∥ ${M.DELTA.Ra + M.DELTA.Rb} = ${g(M.RAB_DELTA)} Ω. In the Y, <i>R</i><sub>1</sub> + <i>R</i><sub>2</sub> = ${g(M.RAB_Y)} Ω. The same.</p>
      <p>The reverse, Y to Δ, divides instead: each Δ resistor is the sum of the pairwise products of the Y arms over the Y arm opposite it, ${tex.inline(String.raw`R_a = (R_1R_2 + R_2R_3 + R_3R_1)/R_1`)}. A balanced network is simplest of all: a Δ of three equal resistors <i>R</i> is a Y of <i>R</i>/3 (${M.EQUAL.R} Ω becomes ${M.EQUAL.Y} Ω).</p>
      <p>The transformation unlocks bridge circuits, such as the Wheatstone bridge used to measure an unknown resistance: replace one Δ in it by a Y and the network becomes series–parallel.</p>`,
    cam: cam('deltay', 23, { az: 5 }), lit: 'dyY', look: {}, scene: 'deltay',
    fig: 'A Δ and its equivalent Y',
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opLadder: { text: 'One source and four resistors. Blue: the voltage of each node above ground.', facts: () => [['node 1', `${g(M.V1)} V`], ['node 2', `${g(M.V2)} V`], ['node 3', `${g(M.V3)} V`]] },
  ndBranches: { text: 'Each element is a branch: the source and the four resistors.', facts: () => [['branches b', `${M.COUNT.b}`]] },
  ndNodes: { text: 'The red dots mark the nodes. The two at the bottom are on one wire, so they are one node: ground.', facts: () => [['nodes n', `${M.COUNT.n}`], ['KCL equations', `${M.COUNT.n - 1}`]] },
  ndLoops: { text: 'The two meshes. Their KVL equations are independent; any other loop’s is their sum.', facts: () => [['b − n + 1', `${M.LOOPS}`]] },
  kclLadder: { text: 'Two streams of charge: the inner through R₂, the outer through R₃ and R₄.', facts: () => [['through R₁', `${g(M.I1)} A`]] },
  kclNode: { text: 'Node 2. What arrives through R₁ leaves through R₂ and R₃.', facts: () => [['in', `${g(M.I1)} A`], ['out', `${g(M.I2)} + ${g(M.I3)} A`], ['sum leaving', '0']] },
  kclArrows: { text: 'Reference directions for the three currents at node 2.', facts: () => [['i₁', `${g(M.I1)} A`], ['i₂', `${g(M.I2)} A`], ['i₃', `${g(M.I3)} A`]] },
  kvlLadder: { text: 'The outer loop: through the source, R₁, R₃ and R₄.', facts: () => [['drops', `${g(M.V1 - M.V2)} + ${g(M.V2 - M.V3)} + ${g(M.V3)} V`], ['source', `${L.V} V`]] },
  kvlWalker: { text: 'The walker goes clockwise round the outer loop once per run.', facts: s => [['potential here', `${r(M.walkV(M.walkS(s.c)))} V`]] },
  kvlCurve: { text: 'Potential against distance walked: up through the source, down through each resistor, flat along wires. It ends where it began.', facts: () => [['rise', `${L.V} V`], ['total drop', `${g(M.V1)} V`]] },
  kvlNow: { text: 'The walker’s potential, above ground.', facts: s => [['potential', `${r(M.walkV(M.walkS(s.c)))} V`]] },
  dvSrc: { text: 'The source across the series pair.', facts: () => [['v_s', `${M.DIV.V} V`]] },
  dvR1: { text: 'The fixed resistor.', facts: () => [['R₁', `${M.DIV.R1} kΩ`]] },
  dvR2: { text: 'The swept resistor. Its share of the 24 V is R₂/(R₁ + R₂).', facts: s => { const x = M.r2(s.c); return [['R₂', `${r(x)} kΩ`], ['v_out', `${r(M.vout(x))} V`]]; } },
  dvOut: { text: 'The output terminals, across R₂. Nothing is connected, so no current is drawn.', facts: s => [['v_out', `${r(M.vout(M.r2(s.c)))} V`]] },
  dvCurve: { text: 'v_out against R₂. Half the source at R₂ = R₁; it never reaches 24 V.', facts: s => { const x = M.r2(s.c); return [['R₂', `${r(x)} kΩ`], ['v_out', `${r(M.vout(x))} V`]]; } },
  cdSrc: { text: 'An ideal current source: 6 A, whatever the voltage.', facts: () => [['i', `${M.CDIV.I} A`], ['v across it', `${g(M.CDIV_V)} V`]] },
  cdA: { text: 'The smaller resistor, so the larger share.', facts: () => [['R', `${M.CDIV.Ra} Ω`], ['i', `${g(M.IA)} A`]] },
  cdB: { text: 'Twice the resistance, half the current.', facts: () => [['R', `${M.CDIV.Rb} Ω`], ['i', `${g(M.IB)} A`]] },
  cdWires: { text: 'Both resistors sit between the same two nodes.', facts: () => [['v', `${g(M.CDIV_V)} V`], ['R_eq', `${g(M.CDIV_REQ)} Ω`]] },
  rdFull: { text: 'Stage 1: the ladder as built.', facts: () => [['R₁ … R₄', `${L.R1}, ${L.R2}, ${L.R3}, ${L.R4} Ω`]] },
  rdSeries: { text: 'Stage 2: R₃ and R₄ in series.', facts: () => [['R₃ + R₄', `${M.R34} Ω`]] },
  rdPar: { text: 'Stage 3: that in parallel with R₂.', facts: () => [[`${L.R2} ∥ ${M.R34}`, `${g(M.R234)} Ω`]] },
  rdEq: { text: 'Stage 4: one resistor. The source sees R_eq and supplies V/R_eq.', facts: () => [['R_eq', `${g(M.REQ)} Ω`], ['i', `${g(M.I1)} A`]] },
  dyDelta: { text: 'The Δ: each resistor named for the node across from it.', facts: () => [['R_a', `${M.DELTA.Ra} Ω`], ['R_b', `${M.DELTA.Rb} Ω`], ['R_c', `${M.DELTA.Rc} Ω`]] },
  dyY: { text: 'The equivalent Y. Each arm is the product of the two Δ resistors beside its node, over the sum.', facts: () => [['R₁', `${g(M.Y.R1)} Ω`], ['R₂', `${g(M.Y.R2)} Ω`], ['R₃', `${g(M.Y.R3)} Ω`]] },
  dyNodes: { text: 'The three terminals. Between any two, the Δ and the Y measure the same.', facts: () => [['R_ab (Δ)', `${g(M.RAB_DELTA)} Ω`], ['R_ab (Y)', `${g(M.RAB_Y)} Ω`]] },
};
