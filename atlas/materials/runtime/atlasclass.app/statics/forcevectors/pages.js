// Chapter 1 of Statics, page by page: force vectors (after the order of a first engineering-mechanics course:
// scalars and vectors, the parallelogram law, components, Cartesian vectors, position vectors, the dot product).
// Text on the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.PAR, C = M.CMP, CA = M.CART, PL = M.POLE, D = M.DOT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 13 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Force vectors', sub: 'what a force is, and how forces add',
    body: `
      <p class="lede"><b>Statics</b> is the study of bodies that do not accelerate: bridges, cranes, shelves, bones. Every problem in it comes down to one demand: the forces on the body must balance.</p>
      <p>So first, what a force is. A force is a <b>vector</b>: it has a <b>magnitude</b> (how hard, in newtons), a <b>direction</b> (an angle, or a line it acts along) and a <b>point of application</b> (where it acts on the body).</p>
      <p>A scalar, like a mass or a length, has only a size. Two scalars add like numbers; two forces do not. A 300 N pull and a 400 N pull can add up to anything from 100 N to 700 N, depending on the angle between them.</p>
      <p>In the figure one ${M.EYE.F} N force pulls an eyebolt while its direction swings from ${M.EYE.a0}° to ${M.EYE.a1}°, measured counterclockwise from the <i>x</i> axis. The magnitude never changes; the effect on the bolt does.</p>`,
    cam: cam('eyebolt', 1.3), lit: 'eyebolt', scene: 'eyebolt', look: {},
    fig: 'One force on an eyebolt',
  },
  {
    kicker: '1.1', title: 'The parallelogram law', sub: 'adding two forces',
    body: `
      <p class="lede">Two forces acting at one point add as the diagonal of the parallelogram they span. That diagonal is the <b>resultant</b> <b>F</b><sub>R</sub>.</p>
      <p>Half the parallelogram is a triangle: slide <b>F</b><sub>2</sub> so its tail sits on the tip of <b>F</b><sub>1</sub> (tip to tail), and <b>F</b><sub>R</sub> runs from the first tail to the last tip. Then the triangle's two laws give the answer:</p>
      <div class="eq">${tex(String.raw`F_R^2 = F_1^2 + F_2^2 - 2F_1F_2\cos\phi`)}</div>
      <div class="eq">${tex(String.raw`\frac{F_2}{\sin\alpha} = \frac{F_R}{\sin\phi}`)}</div>
      <p>where φ is the triangle's angle between the two sides, here 180° − ${P.between}° = ${P.inner}°.</p>
      ${tbl(['', 'magnitude', 'direction'], [['<b>F</b><sub>1</sub>', `${P.F1} N`, `${P.a1}°`], ['<b>F</b><sub>2</sub>', `${P.F2} N`, `${P.a2}°`], ['<b>F</b><sub>R</sub>', `${f(P.R)} N`, `${f(P.aR)}°`]])}
      <p>The law of sines puts <b>F</b><sub>R</sub> ${f(P.alpha)}° past <b>F</b><sub>1</sub>, so at ${P.a1}° + ${f(P.alpha)}° = ${f(P.aR)}°. Note ${f(P.R)} N is less than ${P.F1} + ${P.F2} = ${P.F1 + P.F2} N: forces at an angle partly work against each other.</p>`,
    cam: cam('parallelogram', 1.5, { dx: -0.4 }), lit: 'parallelogram', scene: 'parallelogram', look: {},
    fig: 'The parallelogram law',
  },
  {
    kicker: '1.2', title: 'Rectangular components', sub: 'one force as two',
    body: `
      <p class="lede">Any force in a plane can be replaced by two perpendicular <b>components</b> that add back to it: <b>F</b> = <i>F</i><sub>x</sub><b>i</b> + <i>F</i><sub>y</sub><b>j</b>.</p>
      <p>With the angle θ from the <i>x</i> axis, <i>F</i><sub>x</sub> = <i>F</i> cos θ and <i>F</i><sub>y</sub> = <i>F</i> sin θ. Drawings often give a slope triangle instead of an angle, and then no trigonometry is needed: each component is the force times its side over the hypotenuse.</p>
      <p>This ${C.F} N force runs along a ${C.rise}-${C.run}-${C.hyp} slope:</p>
      <div class="eq">${tex(String.raw`F_x = 500\left(\tfrac{4}{5}\right) = 400\ \text{N}, \quad F_y = 500\left(\tfrac{3}{5}\right) = 300\ \text{N}`)}</div>
      <p>Check: √(${f(C.Fx, 0)}² + ${f(C.Fy, 0)}²) = ${f(Math.hypot(C.Fx, C.Fy), 0)} N, and the angle is tan⁻¹(3/4) = ${f(C.a, 2)}°.</p>
      <p>A component's sign says its direction: a force pointing left has a negative <i>F</i><sub>x</sub>. Keep the sign in the number, not in a picture you'll forget.</p>`,
    cam: cam('components', 1.3, { dx: -0.2 }), lit: 'components', scene: 'components', look: {},
    fig: 'A 500 N force and its components',
  },
  {
    kicker: '1.3', title: 'Adding many forces', sub: 'sum the components',
    body: `
      <p class="lede">For three or more forces, the parallelogram gets tedious. Resolve every force into components, add the <i>x</i> parts, add the <i>y</i> parts, and rebuild one resultant.</p>
      ${tbl(['force', '<i>F</i><sub>x</sub> (N)', '<i>F</i><sub>y</sub> (N)'], [
        ...M.SUM.map(s => [`${s.name} = ${s.F} N`, f(s.x), f(s.y)]),
        ['<b>sum</b>', `<b>${f(M.SUMX)}</b>`, `<b>${f(M.SUMY)}</b>`]])}
      <p><b>F</b><sub>3</sub> points down and right along a 12-5-13 slope, so its parts are 260(12/13) = 240 N and −260(5/13) = −100 N.</p>
      <div class="eq">${tex(String.raw`F_R = \sqrt{(\Sigma F_x)^2 + (\Sigma F_y)^2}, \quad \theta = \tan^{-1}\frac{\Sigma F_y}{\Sigma F_x}`)}</div>
      <p>So <i>F</i><sub>R</sub> = ${f(M.SUMR)} N at ${f(M.SUMA)}° above the <i>x</i> axis. In the figure the forces slide tip to tail and the red resultant closes the polygon: the same answer, drawn.</p>`,
    cam: cam('sum', 1.4, { dx: -0.2 }), lit: 'sum', scene: 'sum', look: {},
    fig: 'Three forces added tip to tail',
  },
  {
    kicker: '1.4', title: 'Cartesian vectors in 3D', sub: 'three components and three angles',
    body: `
      <p class="lede">In space a force has three components, <b>F</b> = <i>F</i><sub>x</sub><b>i</b> + <i>F</i><sub>y</sub><b>j</b> + <i>F</i><sub>z</sub><b>k</b>, the edges of a box whose diagonal is the force.</p>
      <p>Its direction is given by the <b>coordinate direction angles</b> α, β, γ it makes with the +<i>x</i>, +<i>y</i> and +<i>z</i> axes. Their cosines are the parts of the unit vector <b>u</b> = <b>F</b>/<i>F</i>, so they are tied together:</p>
      <div class="eq">${tex(String.raw`\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1`)}</div>
      <p>This ${CA.F} N force has α = ${CA.alpha}° and β = ${CA.beta}°. Then cos²γ = 1 − 0.25 − 0.5 = 0.25, so cos γ = ±0.5; it points up, so γ = ${f(CA.gamma, 0)}°.</p>
      ${tbl(['component', 'value'], [['<i>F</i><sub>x</sub> = <i>F</i> cos α', `${f(CA.Fx)} N`], ['<i>F</i><sub>y</sub> = <i>F</i> cos β', `${f(CA.Fy)} N`], ['<i>F</i><sub>z</sub> = <i>F</i> cos γ', `${f(CA.Fz)} N`]])}
      <p>Statics draws <i>z</i> up, as here. Adding 3D forces works exactly as in 1.3, with a third column.</p>`,
    cam: cam('cartesian', 1.0, { az: -32, el: 18, dist: 11 }), lit: 'cartesian', scene: 'cartesian', look: {},
    fig: 'A 900 N force and its box of components',
  },
  {
    kicker: '1.5', title: 'A force along a line', sub: 'position vectors and F = F u',
    body: `
      <p class="lede">Cables and struts pull along their own length. When the drawing gives two points instead of angles, write the force as its magnitude times the unit vector along the line.</p>
      <p>A guy cable runs from the top of a ${PL.A[2]} m pole, A (${PL.A.join(', ')}) m, to an anchor B (${PL.B.join(', ')}) m, and pulls with ${f(PL.F / 1000)} kN. The <b>position vector</b> from A to B is head minus tail:</p>
      <div class="eq">${tex(String.raw`\mathbf r_{AB} = \{4\,\mathbf i + 4\,\mathbf j - 7\,\mathbf k\}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`r_{AB} = \sqrt{4^2+4^2+7^2} = 9\ \text{m}`)}</div>
      <p>Divide by the length for the unit vector, and multiply by the force:</p>
      <div class="eq">${tex(String.raw`\mathbf F = 1800\left(\tfrac{4}{9}\mathbf i + \tfrac{4}{9}\mathbf j - \tfrac{7}{9}\mathbf k\right)\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\mathbf F = \{800\,\mathbf i + 800\,\mathbf j - 1400\,\mathbf k\}\ \text{N}`)}</div>
      <p>The cable pulls the pole top toward the anchor: out, sideways and down. The ${f(-PL.Fv[2], 0)} N downward part is why guyed poles need firm footings.</p>`,
    cam: cam('cable', 1.4, { az: -30, el: 12, dist: 12 }), lit: 'cable', scene: 'cable', look: {},
    fig: 'A guy cable from a pole to its anchor',
  },
  {
    kicker: '1.6', title: 'The dot product', sub: 'how much of a force acts along a line',
    body: `
      <p class="lede">The <b>dot product</b> of two vectors, <b>A</b> · <b>B</b> = <i>A</i><sub>x</sub><i>B</i><sub>x</sub> + <i>A</i><sub>y</sub><i>B</i><sub>y</sub> + <i>A</i><sub>z</sub><i>B</i><sub>z</sub> = <i>AB</i> cos θ, gives two things statics needs: the angle between two lines, and the part of a force along a line.</p>
      <p>A force <b>F</b> = {${D.F.map(c => f(c, 0)).join(', ')}} N acts on a pipe that runs along (${D.u.join(', ')}), so its unit vector is <b>u</b> = (2/7, 3/7, 6/7). The part along the pipe:</p>
      <div class="eq">${tex(String.raw`F_\parallel = \mathbf F\cdot\mathbf u = \tfrac{300(2) - 200(3) + 600(6)}{7}`)}</div>
      <div class="eq">${tex(String.raw`F_\parallel = \tfrac{3600}{7} = 514.3\ \text{N}`)}</div>
      <p>The force's magnitude is √(300² + 200² + 600²) = ${f(D.Fm, 0)} N, so the angle between force and pipe is cos⁻¹(${f(D.par)}/${f(D.Fm, 0)}) = ${f(D.theta)}°, and the part across it is √(${f(D.Fm, 0)}² − ${f(D.par)}²) = ${f(D.perp)} N.</p>
      <p>The part along the pipe pulls it lengthwise; the part across it bends it. Chapter 3 uses the same product to find a moment about an axis.</p>`,
    cam: cam('dot', 2.0, { dx: -0.2, az: -26, el: 14, dist: 11 }), lit: 'dot', scene: 'dot', look: {},
    fig: 'A force projected onto a pipe',
  },
];

export const PLATES = {
  eyebolt: { text: `One force, three things to know: ${M.EYE.F} N, its angle from the <i>x</i> axis, and the eyebolt it acts on. Only the angle changes here.`,
    facts: s => { const a = M.eyeAt(M.T(s, 'eyebolt')), [x, y] = M.polar(M.EYE.F, a); return [['magnitude', `${M.EYE.F} N`], ['direction', `${f(a)}°`], ['<i>F</i><sub>x</sub>', `${f(x)} N`], ['<i>F</i><sub>y</sub>', `${f(y)} N`]]; } },
  parallelogram: { text: 'Two forces at one point, and their resultant: the diagonal of the parallelogram they span, or the third side of the tip-to-tail triangle.',
    facts: () => [['<i>F</i><sub>1</sub>', `${P.F1} N at ${P.a1}°`], ['<i>F</i><sub>2</sub>', `${P.F2} N at ${P.a2}°`], ['<i>F</i><sub>R</sub>', `${f(P.R)} N at ${f(P.aR)}°`]] },
  components: { text: 'The force and the two perpendicular components that add back to it. On a 3-4-5 slope they are 4/5 and 3/5 of the force.',
    facts: () => [['<i>F</i>', `${C.F} N`], ['<i>F</i><sub>x</sub> = <i>F</i>(4/5)', `${f(C.Fx, 0)} N`], ['<i>F</i><sub>y</sub> = <i>F</i>(3/5)', `${f(C.Fy, 0)} N`], ['angle', `${f(C.a, 2)}°`]] },
  sum: { text: 'Three forces on a gusset plate, slid tip to tail. The resultant closes the polygon; its components are the sums of theirs.',
    facts: () => [['Σ<i>F</i><sub>x</sub>', `${f(M.SUMX)} N`], ['Σ<i>F</i><sub>y</sub>', `${f(M.SUMY)} N`], ['<i>F</i><sub>R</sub>', `${f(M.SUMR)} N`], ['direction', `${f(M.SUMA)}°`]] },
  cartesian: { text: 'A force in space is the diagonal of the box its three components span. The cosines of its direction angles are the parts of its unit vector.',
    facts: () => [['α, β, γ', `${CA.alpha}°, ${CA.beta}°, ${f(CA.gamma, 0)}°`], ['<i>F</i><sub>x</sub>', `${f(CA.Fx)} N`], ['<i>F</i><sub>y</sub>', `${f(CA.Fy)} N`], ['<i>F</i><sub>z</sub>', `${f(CA.Fz)} N`]] },
  cable: { text: 'The cable force on the pole points from A toward B. Its unit vector is r<sub>AB</sub> divided by the cable’s length.',
    facts: () => [['<b>r</b><sub>AB</sub>', `(${PL.r.join(', ')}) m`], ['length', `${f(PL.L, 0)} m`], ['<b>F</b>', `(${PL.Fv.map(c => f(c, 0)).join(', ')}) N`]] },
  dot: { text: 'The force splits into a part along the pipe (F · u) and a part across it. The two are perpendicular and add back to F.',
    facts: () => [['<i>F</i>', `${f(D.Fm, 0)} N`], ['along the pipe', `${f(D.par)} N`], ['across it', `${f(D.perp)} N`], ['angle', `${f(D.theta)}°`]] },
};
