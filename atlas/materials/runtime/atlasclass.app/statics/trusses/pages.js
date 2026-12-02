// Chapter 5 of Statics, page by page: structural analysis (simple trusses, the method of joints, zero-force members,
// the method of sections, frames and machines). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.SOL_A, B = M.SOL_B, PL = M.PLI;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -6, el: o.el ?? 8, dist: o.dist ?? 24 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const nm = k => k.replace(/(\d)/g, '<sub>$1</sub>');
const st = v => Math.abs(v) < 1e-9 ? '0' : v > 0 ? `${f(v, 2)} kN (T)` : `${f(-v, 2)} kN (C)`;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Trusses', sub: 'triangles that carry a bridge',
    body: `
      <p class="lede">A <b>truss</b> is a frame of straight members joined at their ends. Built from triangles, it can't change shape without a member stretching or shortening, so it is light and very stiff.</p>
      <p>Statics analyzes it with two assumptions: the joints are frictionless pins, and loads act only at the joints. Then every member is a two-force member (4.3): it is either pulled, in <b>tension</b> (red), or pushed, in <b>compression</b> (blue).</p>
      <p>This Pratt truss spans ${M.SPAN} m in four ${M.PANEL} m panels, ${M.DEPTH} m deep, and carries ${M.CASE_A.L1} kN at each interior deck joint. By symmetry each support takes ${f(A.R0, 0)} kN.</p>
      <p>It has <i>m</i> = ${M.MEMBERS.length} members and <i>j</i> = ${Object.keys(M.JOINTS).length} joints. Each joint gives two equations, and <i>m</i> + 3 = 2<i>j</i> (${M.MEMBERS.length} + 3 = 16), so the member forces and three reactions can all be found by statics: the truss is determinate.</p>
      <p>Bottom chord in tension, top chord in compression: the truss works like a deep beam (chapter 6).</p>`,
    cam: cam('truss', 1.4), lit: 'truss', scene: 'truss', look: {},
    fig: 'A Pratt truss under its deck loads',
  },
  {
    kicker: '5.1', title: 'The method of joints', sub: 'one pin at a time',
    body: `
      <p class="lede">Cut a joint free. Its forces meet at the pin, so it is a particle (chapter 2): two equations, so at most two unknown members per joint. Start where that holds.</p>
      <p>At L<sub>0</sub> the support pushes up ${f(M.J0.R, 0)} kN, and two members meet: the 45° end post L<sub>0</sub>U<sub>1</sub> and the bottom chord L<sub>0</sub>L<sub>1</sub>. Assume both in tension (pulling away from the pin):</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ 30 + F_{L_0U_1}\sin 45^\circ = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ F_{L_0L_1} + F_{L_0U_1}\cos 45^\circ = 0`)}</div>
      <p>So <i>F</i><sub>L0U1</sub> = ${f(M.J0.L0U1, 2)} kN: negative, so the end post is in <b>compression</b>, ${f(-M.J0.L0U1, 2)} kN. Then <i>F</i><sub>L0L1</sub> = ${f(M.J0.L0L1, 0)} kN, <b>tension</b>.</p>
      <p>Move on to a joint where only two unknowns are left, and repeat. All the forces:</p>
      ${tbl(['member', 'force'], ['L0L1', 'L1L2', 'U1U2', 'L0U1', 'U1L1', 'U1L2', 'U2L2'].map(k => [nm(k), st(M.kN(A, k))]))}`,
    cam: cam('joints', 1.4, { dx: -0.8, dist: 9 }), lit: 'joints', scene: 'joints', look: {},
    fig: 'Joint L₀ and its three forces',
  },
  {
    kicker: '5.2', title: 'Zero-force members', sub: 'spot them before you calculate',
    body: `
      <p class="lede">Some members carry nothing under a given load. Two rules find them by inspection:</p>
      <p><b>1.</b> At an unloaded joint with only two members that are not collinear, both are zero-force members.</p>
      <p><b>2.</b> At an unloaded joint with three members, two of them collinear, the third is a zero-force member.</p>
      <p>Put one ${M.CASE_B.L2} kN load at mid-span. At L<sub>1</sub>, the two chords are collinear and nothing is applied, so the vertical U<sub>1</sub>L<sub>1</sub> carries zero (rule 2). The same holds at L<sub>3</sub>, and at U<sub>2</sub>, where the two top chords are collinear: ${M.ZEROS_B.map(nm).join(', ')} all carry nothing.</p>
      ${tbl(['member', 'force'], ['L0U1', 'U1U2', 'U1L2', 'L1L2', 'U1L1'].map(k => [nm(k), st(M.kN(B, k))]))}
      <p>They aren't useless: they brace the chords against buckling, and they carry load as soon as it moves. Under the deck loads of the opening page, U<sub>1</sub>L<sub>1</sub> carries ${f(M.kN(A, 'U1L1'), 0)} kN.</p>`,
    cam: cam('zero', 1.4), lit: 'zero', scene: 'zero', look: {},
    fig: 'Zero-force members under one load',
  },
  {
    kicker: '5.3', title: 'The method of sections', sub: 'cut through, take moments',
    body: `
      <p class="lede">To find one member's force deep inside a truss, don't walk joint by joint. Cut the truss through that member (and at most two others), and treat either part as a rigid body: three equations (chapter 4).</p>
      <p>Cut through the second panel. The left part carries the ${f(A.R0, 0)} kN reaction and the ${M.CASE_A.L1} kN load at L<sub>1</sub>. Pick moment points where two of the three unknown lines meet:</p>
      <div class="eq">${tex(String.raw`\Sigma M_{L_2} = 0:\ \ -30(6) + 20(3) - F_{U_1U_2}(3) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma M_{U_1} = 0:\ \ -30(3) + F_{L_1L_2}(3) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ 30 - 20 - F_{U_1L_2}\sin 45^\circ = 0`)}</div>
      ${tbl(['member', 'force'], ['U1U2', 'L1L2', 'U1L2'].map(k => [nm(k), st(M.SEC[k])]))}
      <p>Each equation gave one answer directly, the same values the joints give. The diagonal carries the panel's <b>shear</b>, 30 − 20 = 10 kN, so it needs 10/sin 45° = ${f(M.SEC.U1L2, 2)} kN.</p>`,
    cam: cam('sections', 1.4, { dx: 0.6 }), lit: 'sections', scene: 'sections', look: {},
    fig: 'A truss cut through one panel',
  },
  {
    kicker: '5.4', title: 'Frames and machines', sub: 'members with three or more forces',
    body: `
      <p class="lede">A <b>frame</b> or <b>machine</b> contains at least one member with forces at three or more points, or with loads between its ends. Its members are not two-force members, so take it apart and apply all three equations to each piece.</p>
      <p>Frames stand still and carry loads; machines move and turn an input force into a different output force. Pliers are a machine.</p>
      <p>Squeeze each handle with ${PL.F} N, <i>a</i> = ${PL.a * 1000} mm from the pin. The bolt sits <i>b</i> = ${PL.b * 1000} mm from the pin on the other side. Take one half alone and its moments about the pin:</p>
      <div class="eq">${tex(String.raw`\Sigma M_\text{pin} = 0:\ \ 100(0.15) - F_\text{grip}(0.03) = 0`)}</div>
      <p>So the grip is ${f(PL.grip, 0)} N, a mechanical advantage of <i>a</i>/<i>b</i> = ${f(PL.MA, 0)}. ΣF<sub>y</sub> = 0 on the same half shows the pin carries ${f(PL.pin, 0)} N, the hand's force and the bolt's together.</p>
      <p>The forces between the two halves, at the pin and on the bolt, are equal and opposite on each: draw them that way on both free-body diagrams.</p>`,
    cam: cam('pliers', 1.6, { dist: 10 }), lit: 'pliers', scene: 'pliers', look: {},
    fig: 'Pliers squeezing a bolt',
  },
];

export const PLATES = {
  truss: { text: 'Every member carries a pull (red, tension) or a push (blue, compression) along its length.',
    facts: () => [['top chord U<sub>1</sub>U<sub>2</sub>', st(M.kN(A, 'U1U2'))], ['bottom chord L<sub>1</sub>L<sub>2</sub>', st(M.kN(A, 'L1L2'))], ['end post L<sub>0</sub>U<sub>1</sub>', st(M.kN(A, 'L0U1'))], ['reactions', `${f(A.R0, 0)} kN each`]] },
  joints: { text: 'One pin and the three forces on it: the reaction and the two members’ forces, which balance.',
    facts: () => [['reaction', `${f(M.J0.R, 0)} kN`], ['L<sub>0</sub>U<sub>1</sub>', st(M.J0.L0U1)], ['L<sub>0</sub>L<sub>1</sub>', st(M.J0.L0L1)]] },
  zero: { text: 'Under one load at mid-span the three verticals carry nothing.',
    facts: () => [['zero-force', M.ZEROS_B.map(nm).join(', ')], ['U<sub>1</sub>L<sub>2</sub>', st(M.kN(B, 'U1L2'))]] },
  sections: { text: 'The left part, cut free, balances under the reaction, one load and the three cut members’ forces.',
    facts: () => ['U1U2', 'L1L2', 'U1L2'].map(k => [nm(k), st(M.SEC[k])]) },
  pliers: { text: 'Each half is a lever about the pin: a small force on the long handle, a large one at the short jaw.',
    facts: () => [['hand', `${PL.F} N`], ['grip', `${f(PL.grip, 0)} N`], ['pin', `${f(PL.pin, 0)} N`], ['advantage', `${f(PL.MA, 0)}×`]] },
};
