// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const t = x => g(x).replace('−', '-');   // inside tex
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const { N1, N2, N3, ME, SM } = M;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Node and mesh analysis', sub: 'two systematic ways to solve any circuit',
    body: `
      <p class="lede">Series–parallel reduction runs out quickly. Node-voltage and mesh-current analysis always work: each turns a circuit into a set of linear equations, one per unknown, that can be solved by hand or by a computer.</p>
      <ul class="rules">
        <li><b>Node-voltage (nodal) analysis</b> picks a reference node and solves for the voltage of every other node, using KCL at each.</li>
        <li><b>Mesh-current analysis</b> gives each window of a planar circuit a circulating current and solves for those, using KVL round each.</li>
      </ul>
      <p>The circuit in the figure has one unknown node (red, ${g(M.MEV)} V) and two meshes (blue, ${g(M.MEI[0])} A and ${g(M.MEI[1])} A). Either set of unknowns gives every other voltage and current in it by Ohm’s law. The chapter does each method, its special cases (a source that sits awkwardly between two unknowns, and dependent sources), and how to choose between them.</p>
      <p>Circuit simulators such as SPICE use a form of nodal analysis (modified nodal analysis) to solve circuits with thousands of nodes.</p>`,
    cam: cam('open', 16, { az: -8, el: 4 }), lit: 'opCircuitNode', look: {}, scene: 'open',
    fig: 'One node, or two meshes',
  },
  {
    kicker: '3.1', title: 'The node-voltage method', sub: 'KCL at every node but one',
    body: `
      <p class="lede">The recipe:</p>
      <ol class="rules">
        <li>Choose a <b>reference node</b> (ground, 0 V), usually the one with the most branches.</li>
        <li>Name the voltage of every other node relative to it: <i>v</i><sub>1</sub>, <i>v</i><sub>2</sub>, ….</li>
        <li>At each of those nodes write KCL, expressing each resistor’s current with node voltages: from node <i>j</i> to node <i>k</i> through <i>R</i> flows (<i>v<sub>j</sub></i> − <i>v<sub>k</sub></i>)/<i>R</i>.</li>
        <li>Solve the equations.</li>
      </ol>
      <p>In the figure, currents leaving each node through its resistors equal the source current entering it:</p>
      <div class="eq">${tex(String.raw`\text{node 1: } \frac{v_1}{${N1.R1}} + \frac{v_1 - v_2}{${N1.R2}} = ${N1.Ia} \qquad \text{node 2: } \frac{v_2 - v_1}{${N1.R2}} + \frac{v_2}{${N1.R3}} = ${N1.Ib}`)}</div>
      <p>Collected, the equations have a pattern worth knowing: on the diagonal, the sum of the conductances at each node; off it, minus the conductance joining two nodes; on the right, the source current into each node.</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} \tfrac{1}{${N1.R1}} + \tfrac{1}{${N1.R2}} & -\tfrac{1}{${N1.R2}} \\ -\tfrac{1}{${N1.R2}} & \tfrac{1}{${N1.R2}} + \tfrac{1}{${N1.R3}} \end{bmatrix}\begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \begin{bmatrix} ${N1.Ia} \\ ${N1.Ib} \end{bmatrix}`)}</div>
      <p>Solving gives <i>v</i><sub>1</sub> = <b>${g(M.N1V[0])} V</b> and <i>v</i><sub>2</sub> = <b>${g(M.N1V[1])} V</b>. Check at node 1: ${g(M.N1V[0])}/${N1.R1} + (${g(M.N1V[0])} − ${g(M.N1V[1])})/${N1.R2} = ${g(M.N1V[0] / N1.R1)} − ${g((M.N1V[1] - M.N1V[0]) / N1.R2)} = ${N1.Ia} A. The current in the ${N1.R2} Ω resistor is ${g((M.N1V[1] - M.N1V[0]) / N1.R2)} A, flowing from node 2 to node 1.</p>`,
    cam: cam('nodal', 16, { az: 6 }), lit: 'ndNodes', look: {}, scene: 'nodal',
    fig: 'Two unknown nodes',
  },
  {
    kicker: '3.2', title: 'Voltage sources and supernodes', sub: 'when a source joins two unknown nodes',
    body: `
      <p class="lede">A voltage source tied to the reference node simply fixes that node’s voltage, removing an unknown. A voltage source <b>between two non-reference nodes</b> is harder: the current through it can’t be written with Ohm’s law, so KCL at either node alone has an extra unknown.</p>
      <p>The fix is a <b>supernode</b>: draw a boundary round both nodes and the source, and write KCL for the whole region (the source’s current stays inside it). The source then gives the second equation:</p>
      <div class="eq">${tex(String.raw`\text{supernode: } \frac{v_1}{${N2.R1}} + \frac{v_2}{${N2.R2}} = ${N2.I} \qquad \text{source: } v_2 - v_1 = ${N2.Vs}`)}</div>
      <p>Substituting <i>v</i><sub>2</sub> = <i>v</i><sub>1</sub> + ${N2.Vs}:</p>
      <div class="eq">${tex(String.raw`\frac{v_1}{${N2.R1}} + \frac{v_1 + ${N2.Vs}}{${N2.R2}} = ${N2.I} \;\Rightarrow\; v_1 = ${g(M.N2V[0])}\ \text{V},\quad v_2 = ${g(M.N2V[1])}\ \text{V}`)}</div>
      <p>The source’s current is now easy: ${g(M.N2V[1])}/${N2.R2} = ${g(-M.N2IS)} A leaves its + terminal through ${N2.R2} Ω, so it delivers ${g(N2.Vs * -M.N2IS)} W. The ${N2.I} A source’s ${N2.I} A splits ${g(M.N2V[0] / N2.R1)} A into ${N2.R1} Ω and ${g(-M.N2IS)} A on through the voltage source.</p>`,
    cam: cam('supernode', 16, { az: -6 }), lit: 'snBoundary', look: {}, scene: 'supernode',
    fig: 'A supernode',
  },
  {
    kicker: '3.3', title: 'Dependent sources', sub: 'one more equation: the controlling variable',
    body: `
      <p class="lede">A dependent source is written into the node equations like an independent one, using its symbol (here ${N3.beta}<i>i<sub>x</sub></i>). Then one extra equation expresses the controlling variable in node voltages.</p>
      <p>In the figure, a current-controlled current source pushes ${N3.beta}<i>i<sub>x</sub></i> into node 2, where <i>i<sub>x</sub></i> is the current in the first ${N3.R1} Ω resistor:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{node 1: }&\ \frac{v_1 - ${N3.Vs}}{${N3.R1}} + \frac{v_1 - v_2}{${N3.R2}} = 0 \\ \text{node 2: }&\ \frac{v_2 - v_1}{${N3.R2}} + \frac{v_2}{${N3.R3}} = ${N3.beta}i_x \\ \text{control: }&\ i_x = \frac{${N3.Vs} - v_1}{${N3.R1}} \end{aligned}`)}</div>
      <p>Substituting the control equation and solving: <i>v</i><sub>1</sub> = <b>${g(M.N3V[0])} V</b>, <i>v</i><sub>2</sub> = <b>${g(M.N3V[1])} V</b>, <i>i<sub>x</sub></i> = ${g(M.N3IX)} A, so the dependent source delivers ${g(N3.beta * M.N3IX)} A.</p>
      <p>Check node 2: ${g((M.N3V[1] - M.N3V[0]) / N3.R2)} + ${g(M.N3V[1] / N3.R3)} = ${g(N3.beta * M.N3IX)}. One thing changes with dependent sources: the coefficient matrix is no longer symmetric, and the tidy “sum of conductances” pattern of 3.1 no longer holds.</p>`,
    cam: cam('dependent', 16, { az: 6 }), lit: 'dpSource', look: {}, scene: 'dependent',
    fig: 'A dependent source in a nodal analysis',
  },
  {
    kicker: '3.4', title: 'The mesh-current method', sub: 'KVL round every window',
    body: `
      <p class="lede">A <b>mesh</b> is a loop with no other loop inside it: a window of a planar drawing. Give each mesh a current circulating round it (by habit, clockwise). A branch shared by two meshes carries the difference of their currents.</p>
      <ol class="rules">
        <li>Assign mesh currents <i>i</i><sub>1</sub>, <i>i</i><sub>2</sub>, ….</li>
        <li>Write KVL round each mesh, with each resistor’s voltage as <i>R</i> times the net current through it.</li>
        <li>Solve.</li>
      </ol>
      <p>Clockwise round mesh 1, the ${ME.V1} V source is a rise; round mesh 2 the ${ME.V2} V source is entered at − and left at +, also a rise:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{mesh 1: }&\ ${ME.R1}i_1 + ${ME.R2}(i_1 - i_2) = ${ME.V1} \\ \text{mesh 2: }&\ ${ME.R2}(i_2 - i_1) + ${ME.R3}i_2 = ${ME.V2} \end{aligned}`)}</div>
      <p>The mirror of the nodal pattern: on the diagonal, the total resistance round each mesh (${ME.R1 + ME.R2} and ${ME.R2 + ME.R3} Ω); off it, minus the shared resistance (${ME.R2} Ω). Solving gives <i>i</i><sub>1</sub> = <b>${g(M.MEI[0])} A</b>, <i>i</i><sub>2</sub> = <b>${g(M.MEI[1])} A</b>.</p>
      <p>The shared ${ME.R2} Ω carries <i>i</i><sub>1</sub> − <i>i</i><sub>2</sub> = ${g(M.MER2)} A downward, so the node above it sits at ${ME.R2} × ${g(M.MER2)} = ${g(M.MEV)} V. In the figure, the inner stream of charge moves at twice the speed of the outer one: ${g(M.MEI[0])} A against ${g(M.MEI[1])} A.</p>
      <p>Mesh analysis needs a planar circuit, one that can be drawn with no wires crossing; nodal analysis works for any circuit.</p>`,
    cam: cam('mesh', 16, { az: -6 }), lit: 'meCircuitLoops', look: {}, scene: 'mesh',
    fig: 'Two mesh currents',
  },
  {
    kicker: '3.5', title: 'Current sources and supermeshes', sub: 'when a source sits between two meshes',
    body: `
      <p class="lede">A current source on the outside edge of a mesh fixes that mesh current. A current source <b>shared by two meshes</b> has an unknown voltage across it, so KVL round either mesh has an extra unknown.</p>
      <p>The mirror of the supernode is the <b>supermesh</b>: go round both meshes together, skipping the shared branch, and let the source give the other equation.</p>
      <div class="eq">${tex(String.raw`\text{supermesh: } ${SM.R1}i_1 + ${SM.R2}i_2 + ${SM.R3}i_2 = ${SM.V} \qquad \text{source: } i_2 - i_1 = ${SM.Is}`)}</div>
      <p>The source points up, the way <i>i</i><sub>2</sub> goes and against <i>i</i><sub>1</sub>, hence <i>i</i><sub>2</sub> − <i>i</i><sub>1</sub>. Substituting <i>i</i><sub>2</sub> = <i>i</i><sub>1</sub> + ${SM.Is}:</p>
      <div class="eq">${tex(String.raw`${SM.R1}i_1 + ${SM.R2 + SM.R3}(i_1 + ${SM.Is}) = ${SM.V} \;\Rightarrow\; i_1 = ${g(M.SMI[0])}\ \text{A},\quad i_2 = ${g(M.SMI[1])}\ \text{A}`)}</div>
      <p>Then the top node voltages are ${g(SM.V)} − ${SM.R1}(${g(M.SMI[0])}) = ${g(M.SMV[0])} V and ${SM.R3}(${g(M.SMI[1])}) = ${g(M.SMV[1])} V, and the current source’s own voltage is ${g(M.SMV[0])} V.</p>`,
    cam: cam('supermesh', 16, { az: 6 }), lit: 'smBoundary', look: {}, scene: 'supermesh',
    fig: 'A supermesh',
  },
  {
    kicker: '3.6', title: 'Choosing a method', sub: 'count the equations first',
    body: `
      <p class="lede">Both methods always give the same answer. Pick the one with fewer equations.</p>
      <ul class="rules">
        <li><b>Nodal:</b> one equation per non-reference node, minus one for each voltage source (each fixes a node or ties two together).</li>
        <li><b>Mesh:</b> one equation per mesh, minus one for each current source.</li>
      </ul>
      <p>The circuit of 3.4 has two meshes, but only one unknown node: with the bottom wire as ground, the ${ME.V1} V source fixes the left node at ${ME.V1} V and the ${ME.V2} V source (+ at the bottom) fixes the right one at ${g(M.MEV3)} V. So nodal analysis needs one equation, for the middle node <i>v</i>:</p>
      <div class="eq">${tex(String.raw`\frac{v - ${ME.V1}}{${ME.R1}} + \frac{v}{${ME.R2}} + \frac{v - (${t(M.MEV3)})}{${ME.R3}} = 0 \;\Rightarrow\; v = ${g(M.MEV)}\ \text{V}`)}</div>
      <p>It agrees with the mesh result: ${ME.R2} Ω × (${g(M.MEI[0])} − ${g(M.MEI[1])}) A = ${g(M.MEV)} V. Rules of thumb: circuits with many voltage sources, or many parallel branches, favor nodal; circuits with many current sources in series paths, or many series elements, favor mesh. When a question asks for a node voltage, nodal gets there directly; when it asks for a branch current, mesh often does.</p>`,
    cam: cam('choose', 21, { az: -4 }), lit: 'chNodalNode', look: {}, scene: 'choose',
    fig: 'The same circuit, both ways',
  },
];

export const PLATES = {
  opCircuit: { text: 'An 8 V and a 2 V source, three resistors, two windows.', facts: () => [['node', `${g(M.MEV)} V`], ['i₁, i₂', `${g(M.MEI[0])}, ${g(M.MEI[1])} A`]] },
  opCircuitLoops: { text: 'Mesh currents circulate round each window.', facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`]] },
  opCircuitNode: { text: 'The one node whose voltage isn’t set by a source.', facts: () => [['v', `${g(M.MEV)} V`]] },
  ndCircuit: { text: 'Two current sources feed two nodes joined through 4 Ω.', facts: () => [['sources', `${N1.Ia} A, ${N1.Ib} A`]] },
  ndNodes: { text: 'The two unknown node voltages, each measured from ground.', facts: () => [['v₁', `${g(M.N1V[0])} V`], ['v₂', `${g(M.N1V[1])} V`], ['current 2 → 1', `${g((M.N1V[1] - M.N1V[0]) / N1.R2)} A`]] },
  ndGround: { text: 'The reference node. Every node voltage is measured from it.', facts: () => [['v', '0 V']] },
  snCircuit: { text: 'An 8 V source between two non-reference nodes.', facts: () => [['v₂ − v₁', `${N2.Vs} V`]] },
  snBoundary: { text: 'The supernode: KCL for the region inside, where the source’s own current cancels out.', facts: () => [['leaving', `${g(M.N2V[0] / N2.R1)} + ${g(M.N2V[1] / N2.R2)} A`], ['entering', `${N2.I} A`]] },
  dpCircuit: { text: 'A 16 V source, three resistors and a current-controlled current source.', facts: () => [['v₁', `${g(M.N3V[0])} V`], ['v₂', `${g(M.N3V[1])} V`]] },
  dpSource: { text: `A CCCS: ${N3.beta} times the current i_x.`, facts: () => [['β', `${N3.beta}`], ['delivers', `${g(N3.beta * M.N3IX)} A`]] },
  dpIx: { text: 'The controlling current, expressed in node voltages.', facts: () => [['i_x', `${g(M.N3IX)} A`]] },
  meCircuit: { text: 'The two-mesh circuit.', facts: () => [['R₂ current', `${g(M.MER2)} A down`]] },
  meCircuitLoops: { text: 'Clockwise mesh currents. The shared 4 Ω carries their difference.', facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`], ['i₁ − i₂', `${g(M.MER2)} A`]] },
  smCircuit: { text: 'A 2 A source in the branch the two meshes share.', facts: () => [['i₂ − i₁', `${SM.Is} A`]] },
  smLoops: { text: 'The mesh currents.', facts: () => [['i₁', `${g(M.SMI[0])} A`], ['i₂', `${g(M.SMI[1])} A`]] },
  smBoundary: { text: 'The supermesh: KVL round the outside, skipping the current source.', facts: () => [['drops', `${g(SM.R1 * M.SMI[0])} + ${g((SM.R2 + SM.R3) * M.SMI[1])} V`], ['source', `${SM.V} V`]] },
  chNodal: { text: 'Nodal view: the outer nodes are fixed by the sources.', facts: () => [['equations', `${M.COUNT.nodal}`]] },
  chNodalNode: { text: 'The single unknown.', facts: () => [['v', `${g(M.MEV)} V`]] },
  chMesh: { text: 'Mesh view: two windows.', facts: () => [['equations', `${M.COUNT.mesh}`]] },
  chMeshLoops: { text: 'Two mesh currents, two equations.', facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`]] },
};
