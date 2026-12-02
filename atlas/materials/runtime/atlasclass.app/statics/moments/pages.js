// Chapter 3 of Statics, page by page: force system resultants (the moment of a force in scalar and vector form,
// Varignon's theorem, the moment about an axis, couples, equivalent systems and distributed loads). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const VR = M.VAR, CR = M.CR, AX = M.AX, EQ = M.EQ, DL = M.DL;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 12 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const vec = v => `(${v.map(c => f(c, 0)).join(', ')})`;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Moments', sub: 'the turning effect of a force',
    body: `
      <p class="lede">A force can push a body along, and it can also turn it. Its tendency to turn the body about a point O is its <b>moment</b> about O.</p>
      <div class="eq">${tex(String.raw`M_O = F\,d`)}</div>
      <p><i>d</i> is the <b>moment arm</b>: the perpendicular distance from O to the force's <i>line of action</i>, not the distance to where the force is applied. Moments are in N·m, and statics counts counterclockwise as positive.</p>
      <p>An ${M.WR.F} N pull on a wrench ${M.WR.r} m from the bolt gives ${f(M.WR.M90, 0)} N·m when it is square to the handle. Turned to 30° from the handle, its line of action passes closer to the bolt: <i>d</i> = ${M.WR.r} sin 30° = ${f(M.WR.r * 0.5, 3)} m and <i>M</i> = ${f(M.WR.F * M.WR.r * 0.5, 0)} N·m.</p>
      <p>A force whose line passes through O has no moment about O at all, however large it is.</p>`,
    cam: cam('wrench', 1.7, { dx: 0.2, dist: 14 }), lit: 'wrench', scene: 'wrench', look: {},
    fig: 'A force on a wrench and its moment arm',
  },
  {
    kicker: '3.1', title: 'Varignon’s theorem', sub: 'moments by components',
    body: `
      <p class="lede">The moment of a force about a point equals the sum of the moments of its components about that point. Finding <i>d</i> is often hard; finding components rarely is.</p>
      <p>A ${VR.F} N force acts on a bracket at A, ${VR.x} m right of and ${VR.y} m above the pin O, along a 3-4-5 slope: <i>F</i><sub>x</sub> = ${f(VR.Fx, 0)} N, <i>F</i><sub>y</sub> = ${f(VR.Fy, 0)} N.</p>
      <div class="eq">${tex(String.raw`M_O = xF_y - yF_x`)}</div>
      ${tbl(['component', 'arm', 'moment'], [['<i>F</i><sub>y</sub> = 300 N up', `${VR.x} m`, `+${f(VR.MFy, 0)} N·m`], ['<i>F</i><sub>x</sub> = 400 N right', `${VR.y} m`, `${f(VR.MFx, 0)} N·m`], ['<b>total</b>', '', `<b>+${f(VR.M, 0)} N·m</b>`]])}
      <p>The upward part turns the bracket counterclockwise, the rightward part clockwise. The total is ${f(VR.M, 0)} N·m counterclockwise, so the force's own moment arm must be ${f(VR.M, 0)}/${VR.F} = ${f(VR.d, 1)} m.</p>`,
    cam: cam('varignon', 1.4, { dx: -0.2, dist: 14 }), lit: 'varignon', scene: 'varignon', look: {},
    fig: 'A force on a bracket and its two components',
  },
  {
    kicker: '3.2', title: 'The cross product', sub: 'M = r × F in three dimensions',
    body: `
      <p class="lede">In 3D the moment is a vector: <b>M</b><sub>O</sub> = <b>r</b> × <b>F</b>, where <b>r</b> runs from O to any point on the force's line. It points along the axis the force tends to turn the body about, by the right-hand rule.</p>
      <div class="eq">${tex(String.raw`\mathbf M_O = \begin{vmatrix}\mathbf i & \mathbf j & \mathbf k\\ r_x & r_y & r_z\\ F_x & F_y & F_z\end{vmatrix}`)}</div>
      <p>A force <b>F</b> = ${vec(CR.F)} N acts at the end of a bent pipe, <b>r</b> = (${CR.r.join(', ')}) m from the wall at O:</p>
      ${tbl(['', 'expansion', 'N·m'], [['<i>M</i><sub>x</sub>', '<i>r</i><sub>y</sub><i>F</i><sub>z</sub> − <i>r</i><sub>z</sub><i>F</i><sub>y</sub>', f(CR.M[0], 0)], ['<i>M</i><sub>y</sub>', '<i>r</i><sub>z</sub><i>F</i><sub>x</sub> − <i>r</i><sub>x</sub><i>F</i><sub>z</sub>', f(CR.M[1], 0)], ['<i>M</i><sub>z</sub>', '<i>r</i><sub>x</sub><i>F</i><sub>y</sub> − <i>r</i><sub>y</sub><i>F</i><sub>x</sub>', f(CR.M[2], 0)]])}
      <p>So <b>M</b><sub>O</sub> = {${CR.M.map(c => f(c, 0)).join(', ')}} N·m, with magnitude ${f(CR.Mm)} N·m. The wall must resist that moment: it twists the pipe about <i>x</i> and bends it about <i>y</i> and <i>z</i>. Order matters: <b>F</b> × <b>r</b> gives the opposite vector.</p>`,
    cam: cam('cross', 1.5, { az: -34, el: 16, dist: 14 }), lit: 'cross', scene: 'cross', look: {},
    fig: 'A force on a bent pipe and its moment r × F',
  },
  {
    kicker: '3.3', title: 'Moment about an axis', sub: 'M_a = u · (r × F)',
    body: `
      <p class="lede">A door can only turn about its hinge line. What matters is not the whole moment about a point, but its part along that axis.</p>
      <div class="eq">${tex(String.raw`M_a = \mathbf u_a\cdot(\mathbf r\times\mathbf F)`)}</div>
      <p>A push <b>F</b> = ${vec(AX.F)} N acts on the handle at <b>r</b> = (${AX.r.join(', ')}) m from the bottom hinge; the hinge line is the <i>z</i> axis, <b>u</b> = <b>k</b>. The full moment about the hinge point is <b>r</b> × <b>F</b> = ${vec(AX.MO)} N·m, but only its <i>z</i> part turns the door:</p>
      <div class="eq">${tex(String.raw`M_z = r_xF_y - r_yF_x = 0.9(-200) - 0(100) = -180\ \text{N}\cdot\text{m}`)}</div>
      <p>That is the push's <i>F</i><sub>y</sub> part, across the door, times the handle's 0.9 m from the hinges. <i>F</i><sub>x</sub> points straight at the hinge line and <i>F</i><sub>z</sub> runs parallel to it: neither can turn the door. The other two parts of <b>r</b> × <b>F</b> only load the hinges.</p>`,
    cam: cam('axis', 1.8, { az: -40, el: 14, dist: 13 }), lit: 'axis', scene: 'axis', look: {},
    fig: 'A push on a door and its moment about the hinges',
  },
  {
    kicker: '3.4', title: 'Couples', sub: 'a pure turning effect',
    body: `
      <p class="lede">A <b>couple</b> is two forces of equal size, opposite direction and parallel lines, a distance <i>d</i> apart. They add to zero force, so a couple cannot push a body along; it can only turn it.</p>
      <div class="eq">${tex(String.raw`M = F\,d`)}</div>
      <p>Two hands push ${M.CPL.F} N each, opposite ways, on a steering wheel ${M.CPL.D} m across: <i>M</i> = ${M.CPL.F} × ${M.CPL.D} = ${f(M.CPL.M)} N·m.</p>
      <p>Take moments about any point and the answer is the same: the moment of a couple doesn't depend on where you measure it. It is a <b>free vector</b>. In the figure the hands go all the way round the rim, and the moment never changes.</p>
      <p>That is why a couple can be moved anywhere on a body without changing its effect, which the next page uses.</p>`,
    cam: cam('couple', 1.6), lit: 'couple', scene: 'couple', look: {},
    fig: 'Two hands on a steering wheel: a couple',
  },
  {
    kicker: '3.5', title: 'Equivalent systems', sub: 'many forces, one resultant',
    body: `
      <p class="lede">Any set of forces on a body can be replaced by one force <b>F</b><sub>R</sub> at a point O plus one couple <b>M</b><sub>O</sub>, without changing what the body feels:</p>
      <div class="eq">${tex(String.raw`F_R = \Sigma F, \qquad M_O = \Sigma M_O`)}</div>
      ${tbl(['load', 'at', 'moment about O'], [...EQ.loads.map(l => [`${f(Math.abs(l.P), 0)} kN ${l.P < 0 ? 'down' : 'up'}`, `${l.x} m`, `${f(l.x * l.P)} kN·m`]), ['<b>sum</b>', '', `<b>${f(EQ.MO)} kN·m</b>`]])}
      <p>So <i>F</i><sub>R</sub> = −4 − 6 + 2 = ${f(EQ.FR, 0)} kN (${f(-EQ.FR, 0)} kN down) and <i>M</i><sub>O</sub> = ${f(EQ.MO, 0)} kN·m (clockwise).</p>
      <p>For parallel forces the couple can go: slide <b>F</b><sub>R</sub> along the beam until its own moment about O equals <i>M</i><sub>O</sub>. That happens at <i>d</i> = ${f(-EQ.MO, 0)}/${f(-EQ.FR, 0)} = ${f(EQ.d, 3)} m from O. One ${f(-EQ.FR, 0)} kN force there does exactly what the three loads do.</p>`,
    cam: cam('equiv', 1.3, { dist: 17 }), lit: 'equiv', scene: 'equiv', look: {},
    fig: 'Three loads reduced to one force',
  },
  {
    kicker: '3.6', title: 'Distributed loads', sub: 'area and centroid',
    body: `
      <p class="lede">Snow on a roof, water on a dam, a floor's own weight: loads spread along a beam, described by an intensity <i>w</i>(<i>x</i>) in kN/m.</p>
      <p>Its resultant is the total load, the <b>area</b> under the load curve, and it acts through that area's <b>centroid</b>:</p>
      <div class="eq">${tex(String.raw`F_R = \int_0^L w\,dx, \qquad \bar x = \frac{\int_0^L x\,w\,dx}{\int_0^L w\,dx}`)}</div>
      <p>This load rises from zero to <i>w</i><sub>0</sub> = ${DL.w0} kN/m over the ${DL.L} m beam: a triangle. Its area is ½(${DL.w0})(${DL.L}) = ${f(DL.F)} kN, and a triangle's centroid sits two-thirds of the way toward its tall end, at ${f(DL.xbar, 0)} m.</p>
      <p>For finding support reactions, that one ${f(DL.F)} kN force is all you need. (For what happens inside the beam, chapter 6 keeps the load spread out.)</p>`,
    cam: cam('distributed', 1.4, { dist: 15 }), lit: 'distributed', scene: 'distributed', look: {},
    fig: 'A triangular load and its resultant',
  },
];

export const PLATES = {
  wrench: { text: 'The moment arm is measured square to the force’s line of action. As the force turns toward the handle, the arm and the moment shrink.',
    facts: s => { const w = M.wrenchAt(M.T(s, 'wrench')); return [['force', `${M.WR.F} N`], ['angle to the handle', `${f(w.th, 0)}°`], ['arm <i>d</i>', `${f(w.d, 3)} m`], ['<i>M</i><sub>O</sub>', `${f(w.M)} N·m`]]; } },
  varignon: { text: 'The force and its two components. Each component’s moment arm is a plain coordinate of A.',
    facts: () => [['<i>xF</i><sub>y</sub>', `${f(VR.MFy, 0)} N·m`], ['−<i>yF</i><sub>x</sub>', `${f(VR.MFx, 0)} N·m`], ['<i>M</i><sub>O</sub>', `${f(VR.M, 0)} N·m`]] },
  cross: { text: 'The moment vector is square to both r and F, along the axis the force would turn the pipe about.',
    facts: () => [['<b>r</b>', `(${CR.r.join(', ')}) m`], ['<b>F</b>', `${vec(CR.F)} N`], ['<b>M</b><sub>O</sub>', `${vec(CR.M)} N·m`], ['|<b>M</b><sub>O</sub>|', `${f(CR.Mm)} N·m`]] },
  axis: { text: 'Only the part of the push across the door, at a distance from the hinge line, turns the door.',
    facts: () => [['<b>r</b> × <b>F</b>', `${vec(AX.MO)} N·m`], ['about the hinge line', `${f(AX.Ma, 0)} N·m`]] },
  couple: { text: 'Equal and opposite forces with parallel lines. Wherever the hands are, the moment is F times the distance between them.',
    facts: () => [['each hand', `${M.CPL.F} N`], ['<i>d</i>', `${M.CPL.D} m`], ['<i>M</i>', `${f(M.CPL.M)} N·m`]] },
  equiv: { text: 'Three loads, one resultant: the same total force and the same moment about O.',
    facts: () => [['<i>F</i><sub>R</sub>', `${f(-EQ.FR, 0)} kN down`], ['<i>M</i><sub>O</sub>', `${f(EQ.MO, 0)} kN·m`], ['acts at', `${f(EQ.d, 3)} m`]] },
  distributed: { text: 'A load spread along the beam. Its resultant is the area under it, through the area’s centroid.',
    facts: () => [['<i>w</i><sub>0</sub>', `${DL.w0} kN/m`], ['<i>F</i><sub>R</sub> = ½<i>w</i><sub>0</sub><i>L</i>', `${f(DL.F)} kN`], ['<i>x̄</i> = ⅔<i>L</i>', `${f(DL.xbar, 0)} m`]] },
};
