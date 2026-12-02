// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const v3 = (a, n = 3) => `⟨${a.map(x => g(x, n)).join(', ')}⟩`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 125, el = 20, dist = 15) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Vectors and space', sub: 'three numbers for every point',
    body: `
      <p class="lede">Single-variable calculus lives on a line and in the plane. Multivariable calculus moves into space, where a point needs three numbers and a direction needs a vector.</p>
      <p>This chapter builds the language the rest of the book is written in: coordinates in three dimensions, vectors and the two ways to multiply them, and the simplest objects in space, lines and planes, and the curved quadric surfaces.</p>
      <p>The figure walks from the origin to the point (3, 2, 4), one axis at a time, then takes the straight way there. Its length, √29, comes from using the Pythagorean theorem twice.</p>
      <p>Everything later builds on these tools. Tangent planes need normal vectors (Chapter 3), gradients are vectors (Chapter 4), and flux needs the cross product (Chapter 7).</p>`,
    cam: cam('coords', [1.5, 1.5, 1.8], 128, 22, 21), lit: 'diag', look: {}, scene: 'coords',
    fig: 'Three steps, or one',
  },
  {
    kicker: '1.1', title: 'Three-dimensional coordinates', sub: 'x, y, z and the distance between points',
    body: `
      <p class="lede">Three mutually perpendicular axes meet at the origin <i>O</i>. Point the fingers of your right hand along the positive <i>x</i>-axis and curl them toward the positive <i>y</i>-axis: your thumb points along the positive <i>z</i>-axis. That is a <b>right-handed</b> system, the one every textbook uses.</p>
      <p>The point <i>P</i>(3, 2, 4) is a corner of a box 3 by 2 by 4 whose opposite corner is <i>O</i>. Its distance from <i>O</i> is the box’s long diagonal. The diagonal of the floor is √(3² + 2²), and that is one leg of a right triangle whose other leg is the height 4:</p>
      <div class="eq">${tex(String.raw`|OP| = \sqrt{3^2 + 2^2 + 4^2} = \sqrt{29} \approx ${f(M.DIST0, 3)}`)}</div>
      <p>Between any two points the same idea gives the <b>distance formula</b>:</p>
      <div class="eq">${tex(String.raw`d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}`)}</div>
      <p>From (1, −1, 1) to (3, 2, 4) the differences are 2, 3 and 3, so <i>d</i> = √22 ≈ ${f(M.D12, 3)}.</p>
      <p>The points at a fixed distance <i>r</i> from a center (<i>a</i>, <i>b</i>, <i>c</i>) form a <b>sphere</b>: (<i>x</i> − <i>a</i>)² + (<i>y</i> − <i>b</i>)² + (<i>z</i> − <i>c</i>)² = <i>r</i>². In space, the equation <i>z</i> = 4 is not a line but a whole plane, parallel to the floor.</p>`,
    cam: cam('coords', [1.5, 1.5, 1.8], 118, 18, 19), lit: 'pt', look: {}, scene: 'coords',
    fig: 'The point (3, 2, 4)',
  },
  {
    kicker: '1.2', title: 'Vectors', sub: 'a length and a direction',
    body: `
      <p class="lede">A <b>vector</b> has a length and a direction but no fixed place. Its components are how far it goes along each axis: <b>u</b> = ⟨2, 1, 2⟩ = 2<b>i</b> + <b>j</b> + 2<b>k</b>, where <b>i</b>, <b>j</b>, <b>k</b> are unit vectors along the axes.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf u| &= \sqrt{2^2 + 1^2 + 2^2} = 3 \\ |\mathbf v| &= \sqrt{1^2 + 3^2 + 0^2} = \sqrt{10} \end{aligned}`)}</div>
      <p><b>Adding</b> is done component by component, and drawn tip to tail: slide <b>v</b> so it starts where <b>u</b> ends, and the sum runs from the start of <b>u</b> to the end of <b>v</b>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u + \mathbf v &= \langle 2 + 1,\ 1 + 3,\ 2 + 0\rangle \\ &= \langle 3, 4, 2\rangle \end{aligned}`)}</div>
      <p>The sum is the diagonal of the parallelogram the two vectors span, and <b>u</b> + <b>v</b> = <b>v</b> + <b>u</b>.</p>
      <p><b>Scaling</b> multiplies every component: 2<b>u</b> = ⟨4, 2, 4⟩ is twice as long, and −<b>u</b> points the other way. Dividing a vector by its length gives the <b>unit vector</b> in its direction:</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf u} = \frac{\mathbf u}{|\mathbf u|} = \left\langle \tfrac23, \tfrac13, \tfrac23 \right\rangle`)}</div>`,
    cam: cam('vectors', [1.4, 1.6, 0.9], 150, 24, 17), lit: 'sum', look: {}, scene: 'vectors',
    fig: 'u + v, tip to tail',
  },
  {
    kicker: '1.3', title: 'The dot product', sub: 'how much two vectors agree',
    body: `
      <p class="lede">The <b>dot product</b> multiplies matching components and adds. The answer is a number, not a vector:</p>
      <div class="eq">${tex(String.raw`\mathbf u \cdot \mathbf v = 2(1) + 1(3) + 2(0) = ${M.DOT}`)}</div>
      <p>It also measures the angle θ between the vectors, by the law of cosines:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u \cdot \mathbf v &= |\mathbf u|\,|\mathbf v| \cos\theta \\ \cos\theta &= \frac{5}{3\sqrt{10}} \approx ${f(M.COS, 3)} \\ \theta &\approx ${f(M.deg(M.ANG), 1)}^\circ \end{aligned}`)}</div>
      <p>The sign tells the story. Positive means the angle is acute, zero means the vectors are <b>perpendicular</b> (orthogonal), and negative means it is obtuse. In the figure <b>v</b> swings around while keeping its length, and the readout shows <b>u</b> · <b>v</b> following |<b>u</b>||<b>v</b>| cos θ.</p>
      <p>The <b>projection</b> of <b>v</b> onto <b>u</b> is the shadow <b>v</b> casts on the line of <b>u</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \operatorname{proj}_{\mathbf u}\mathbf v &= \frac{\mathbf u \cdot \mathbf v}{|\mathbf u|^2}\,\mathbf u = \frac59\langle 2, 1, 2\rangle \\ \operatorname{comp}_{\mathbf u}\mathbf v &= \frac{\mathbf u \cdot \mathbf v}{|\mathbf u|} = \frac53 \end{aligned}`)}</div>
      <p>The work done by a force <b>F</b> over a displacement <b>D</b> is <b>F</b> · <b>D</b>: only the part of the force along the motion counts.</p>`,
    cam: cam('dot', [1.2, 1.4, 1.1], 150, 24, 17), lit: 'dProj', look: {}, scene: 'dot',
    fig: 'The shadow of v on u',
  },
  {
    kicker: '1.4', title: 'The cross product', sub: 'a vector perpendicular to both',
    body: `
      <p class="lede">The <b>cross product</b> of two vectors in space is a third vector, perpendicular to both. It is easiest to compute as a determinant:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u \times \mathbf v &= \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ 2 & 1 & 2 \\ 1 & 3 & 0 \end{vmatrix} \\ &= \langle 0 - 6,\ 2 - 0,\ 6 - 1\rangle \\ &= \langle ${M.CROSS.join(', ').replace(/-/g, '−')}\rangle \end{aligned}`)}</div>
      <p>Check that it is perpendicular to both: ⟨−6, 2, 5⟩ · ⟨2, 1, 2⟩ = −12 + 2 + 10 = 0, and ⟨−6, 2, 5⟩ · ⟨1, 3, 0⟩ = −6 + 6 + 0 = 0.</p>
      <p>Its <b>length is the area</b> of the parallelogram that <b>u</b> and <b>v</b> span:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf u \times \mathbf v| &= |\mathbf u|\,|\mathbf v| \sin\theta \\ &= \sqrt{36 + 4 + 25} = \sqrt{65} \approx ${f(M.AREA, 3)} \end{aligned}`)}</div>
      <p>Its direction follows the <b>right-hand rule</b>: curl your fingers from <b>u</b> toward <b>v</b> and your thumb points along <b>u</b> × <b>v</b>. Swapping the order flips it, so <b>v</b> × <b>u</b> = −(<b>u</b> × <b>v</b>). Parallel vectors span no area, so their cross product is <b>0</b>. As <b>v</b> swings in the figure, the arrow is longest when the angle is 90°.</p>
      <p>With a third vector <b>w</b>, the <b>triple product</b> |<b>w</b> · (<b>u</b> × <b>v</b>)| is the volume of the slanted box the three span.</p>`,
    cam: cam('cross', [0.6, 1.2, 1.6], 150, 16, 20), lit: 'xC', look: {}, scene: 'cross',
    fig: 'u × v, standing on its parallelogram',
  },
  {
    kicker: '1.5', title: 'Lines in space', sub: 'a point and a direction',
    body: `
      <p class="lede">A line in space is fixed by one point on it, <b>r</b><sub>0</sub>, and a direction vector <b>d</b>. Every point on the line is <b>r</b><sub>0</sub> plus some multiple of <b>d</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf r(t) = \mathbf r_0 + t\,\mathbf d = \langle 1, 0, 3\rangle + t\langle 2, 1, -1\rangle`)}</div>
      <p>Written one coordinate at a time, these are the <b>parametric equations</b> <i>x</i> = 1 + 2<i>t</i>, <i>y</i> = <i>t</i>, <i>z</i> = 3 − <i>t</i>. Solving each for <i>t</i> gives the <b>symmetric equations</b>:</p>
      <div class="eq">${tex(String.raw`\frac{x - 1}{2} = \frac{y}{1} = \frac{z - 3}{-1}`)}</div>
      <p>In the plane, two lines either cross or are parallel. In space there is a third option. The blue line ⟨0, 3, 1⟩ + <i>s</i>⟨1, −1, 1⟩ is not parallel to the first, since its direction is not a multiple of ⟨2, 1, −1⟩, yet the two never meet. They are <b>skew</b>.</p>
      <p>The shortest distance between them runs along <b>d</b><sub>1</sub> × <b>d</b><sub>2</sub> = ⟨0, −3, −3⟩, which is perpendicular to both lines. Project the vector between their base points onto it: |⟨−1, 3, −2⟩ · ⟨0, −3, −3⟩| / √18 = 3/√18 ≈ ${f(M.SKEW, 3)}.</p>`,
    cam: cam('line', [0.5, 1.2, 1.8], 140, 16, 21), lit: 'lTd', look: {}, scene: 'line',
    fig: 'r₀ + t d',
  },
  {
    kicker: '1.6', title: 'Planes', sub: 'a point and a normal',
    body: `
      <p class="lede">A plane is fixed by one point <b>r</b><sub>0</sub> on it and a <b>normal vector</b> <b>n</b> perpendicular to it. A point <b>r</b> lies in the plane exactly when the arrow from <b>r</b><sub>0</sub> to <b>r</b> is perpendicular to <b>n</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf n \cdot (\mathbf r - \mathbf r_0) = 0`)}</div>
      <p>With <b>n</b> = ⟨1, 2, 2⟩ and <b>r</b><sub>0</sub> = (1, 1, 1): 1(<i>x</i> − 1) + 2(<i>y</i> − 1) + 2(<i>z</i> − 1) = 0, or</p>
      <div class="eq">${tex(String.raw`x + 2y + 2z = 5`)}</div>
      <p>The coefficients of <i>x</i>, <i>y</i>, <i>z</i> are the normal, so a normal can be read straight off any plane’s equation. The distance from a point (<i>x</i><sub>0</sub>, <i>y</i><sub>0</sub>, <i>z</i><sub>0</sub>) to the plane <i>ax</i> + <i>by</i> + <i>cz</i> = <i>d</i> is below; from the origin it is |0 − 5|/√9 = 5/3.</p>
      <div class="eq">${tex(String.raw`D = \frac{|a x_0 + b y_0 + c z_0 - d|}{\sqrt{a^2 + b^2 + c^2}}`)}</div>
      <p>To find where a line crosses the plane, substitute it in. For the line of 1.5: (1 + 2<i>t</i>) + 2<i>t</i> + 2(3 − <i>t</i>) = 5 gives 7 + 2<i>t</i> = 5, so <i>t</i> = ${M.TMEET} and the point is (${M.MEET.join(', ').replace(/-/g, '−')}).</p>`,
    cam: cam('plane', [1, 1, 1.2], 130, 22, 20), lit: 'pNormal', look: {}, scene: 'plane',
    fig: 'x + 2y + 2z = 5 and its normal',
  },
  {
    kicker: '1.7', title: 'Quadric surfaces', sub: 'second-degree equations, seen through their traces',
    body: `
      <p class="lede">A first-degree equation in <i>x</i>, <i>y</i>, <i>z</i> is a plane. A second-degree one is a <b>quadric surface</b>. Six shapes cover nearly every case, and each is recognized by its <b>traces</b>, the curves where it meets the planes <i>x</i> = <i>k</i>, <i>y</i> = <i>k</i> or <i>z</i> = <i>k</i>.</p>
      ${rows(['surface', 'equation', 'traces'], [
        ['ellipsoid', '<i>x</i>²/4 + <i>y</i>²/4 + <i>z</i>² = 1', 'all ellipses'],
        ['elliptic paraboloid', '<i>z</i> = <i>x</i>² + <i>y</i>²', 'circles across, parabolas down'],
        ['hyperbolic paraboloid', '<i>z</i> = <i>x</i>² − <i>y</i>²', 'hyperbolas across, parabolas down'],
        ['cone', '<i>z</i>² = <i>x</i>² + <i>y</i>²', 'circles across; two crossing lines through the axis'],
        ['hyperboloid, one sheet', '<i>x</i>² + <i>y</i>² − <i>z</i>² = 1', 'circles across, hyperbolas down'],
        ['hyperboloid, two sheets', '<i>z</i>² − <i>x</i>² − <i>y</i>² = 1', 'circles for |<i>z</i>| &gt; 1, none between']])}
      <p>The <b>saddle</b> <i>z</i> = <i>x</i>² − <i>y</i>² rises along the <i>x</i>-axis and falls along the <i>y</i>-axis, so the origin is a minimum one way and a maximum the other. Chapter 4 will call such a point a saddle point.</p>
      <p>The figure turns one surface into the next. Count the minus signs. With none, the surface is closed (ellipsoid). With one, it is a hyperboloid of one sheet. With two, it is a hyperboloid of two sheets. When one variable appears only to the first power, the surface is a paraboloid.</p>`,
    cam: cam('quadric', [0, 0, 0.5], 128, 20, 19), lit: 'quad', look: {}, scene: 'quadric',
    fig: 'Five quadric surfaces, one after another',
  },
];

const q = s => M.quadricAt(s.quadric);
export const PLATES = {
  box: { text: 'The box with one corner at the origin and the opposite corner at P. Its edges run along the axes, 3, 2 and 4 long.', facts: () => [['edges', '3, 2, 4'], ['floor diagonal', `√13 ≈ ${f(Math.sqrt(13), 3)}`]] },
  walk: { text: 'The three steps that the coordinates describe: 3 along x, 2 along y, 4 up along z. The order does not matter; every route ends at the same corner.', facts: () => [['x', '3'], ['y', '2'], ['z', '4']] },
  diag: { text: 'The straight route from O to P, the box’s long diagonal. The Pythagorean theorem used twice gives its length.', facts: () => [['|OP|²', '9 + 4 + 16 = 29'], ['|OP|', `√29 ≈ ${f(M.DIST0, 3)}`]] },
  pt: { text: 'The point P(3, 2, 4). From any point, the drop to the floor and then the walk to each axis read off its coordinates.', facts: () => [['(x, y, z)', '(3, 2, 4)'], ['distance from O', f(M.DIST0, 3)]] },
  u: { text: 'The vector u = ⟨2, 1, 2⟩, drawn from the origin. The same arrow drawn anywhere else is the same vector.', facts: () => [['components', '⟨2, 1, 2⟩'], ['length', '3']] },
  v: { text: 'The vector v = ⟨1, 3, 0⟩. It lies flat, since its z-component is 0. A copy slides to the tip of u to add them.', facts: () => [['components', '⟨1, 3, 0⟩'], ['length', `√10 ≈ ${f(M.LW, 3)}`]] },
  sum: { text: 'u + v, from the start of u to the end of the moved v: the diagonal of the parallelogram the two vectors span.', facts: () => [['u + v', '⟨3, 4, 2⟩'], ['length', `√29 ≈ ${f(M.len(M.SUM), 3)}`]] },
  hat: { text: 'The unit vector û = u/|u|: the direction of u, length 1.', facts: () => [['û', '⟨2/3, 1/3, 2/3⟩'], ['length', '1']] },
  dU: { text: 'The fixed vector u = ⟨2, 1, 2⟩ and the whole line through it, on which v’s shadow falls.', facts: () => [['u', '⟨2, 1, 2⟩'], ['|u|', '3']] },
  dV: { text: 'v keeps its length √10 while its angle to u changes. Its dot product with u is |u||v| cos θ.', facts: s => [['θ', `${f(M.deg(s.dot), 1)}°`], ['u · v', f(M.LU * M.LW * Math.cos(s.dot))]] },
  dProj: { text: 'The projection of v on u: the foot of the perpendicular dropped from v’s tip to the line of u. It points along u when θ < 90° and against u when θ > 90°.', facts: s => [['scalar component', f(M.LW * Math.cos(s.dot))], ['projection', v3(M.mul(M.LW * Math.cos(s.dot) / 3, M.UHAT), 2)]] },
  xU: { text: 'u = ⟨2, 1, 2⟩, one side of the parallelogram.', facts: () => [['u', '⟨2, 1, 2⟩']] },
  xV: { text: 'v, the other side, swinging toward u and away. Its length stays √10.', facts: s => [['θ', `${f(M.deg(s.cross), 1)}°`], ['v', v3(M.swing(s.cross), 2)]] },
  xPar: { text: 'The parallelogram spanned by u and v. Its area is base times height: |u| · |v| sin θ.', facts: s => [['area', f(M.LU * M.LW * Math.sin(s.cross), 3)]] },
  xC: { text: 'u × v, perpendicular to the parallelogram, drawn at 0.4 of its length. The right-hand rule fixes which way it points.', facts: s => { const c = M.cross(M.U, M.swing(s.cross)); return [['u × v', v3(c, 2)], ['|u × v|', f(M.len(c), 3)], ['(u × v) · u', f(M.dot(c, M.U))]]; } },
  lLine: { text: 'The line r(t) = ⟨1, 0, 3⟩ + t⟨2, 1, −1⟩, drawn for −2.6 ≤ t ≤ 1.6. It goes on forever both ways.', facts: () => [['parametric', 'x = 1 + 2t, y = t, z = 3 − t']] },
  lR0: { text: 'The base point r₀ = ⟨1, 0, 3⟩, where t = 0. Any other point of the line would do as a base point.', facts: () => [['r₀', '⟨1, 0, 3⟩']] },
  lTd: { text: 't times the direction vector, added to r₀. As t runs, the tip runs along the whole line.', facts: s => [['t', f(s.line)], ['r(t)', v3(M.LINE(s.line), 2)]] },
  lSkew: { text: 'A second line, ⟨0, 3, 1⟩ + s⟨1, −1, 1⟩. Not parallel to the first and never meeting it: skew lines exist only in three or more dimensions.', facts: () => [['d₁ × d₂', '⟨0, −3, −3⟩'], ['closest distance', `1/√2 ≈ ${f(M.SKEW, 3)}`]] },
  pPlane: { text: 'The plane x + 2y + 2z = 5. Its intercepts are x = 5, y = 5/2 and z = 5/2.', facts: () => [['equation', 'x + 2y + 2z = 5'], ['through', '(1, 1, 1)']] },
  pNormal: { text: 'The normal vector n = ⟨1, 2, 2⟩ at r₀ = (1, 1, 1), drawn at 0.6 of its length. Its components are the coefficients in the equation.', facts: () => [['n', '⟨1, 2, 2⟩'], ['|n|', '3']] },
  pMove: { text: 'A point r circling r₀ inside the plane, and the vector r − r₀ from r₀ to it. It stays perpendicular to n throughout.', facts: s => { const a = s.plane; return [['n · (r − r₀)', '0'], ['angle around r₀', `${f(M.deg(a % (2 * Math.PI)), 0)}°`]]; } },
  pFoot: { text: 'The shortest segment from the origin to the plane runs along n and meets the plane at (5/9)⟨1, 2, 2⟩.', facts: () => [['foot', v3(M.FOOT, 3)], ['distance', `5/3 ≈ ${f(M.PDIST, 3)}`]] },
  pMeet: { text: 'The line of 1.5 crosses the plane where its coordinates satisfy x + 2y + 2z = 5, at t = −1.', facts: () => [['t', `${M.TMEET}`], ['point', '(−1, −1, 4)']] },
  quad: { text: 'One sheet turning from each quadric into the next. In each, every slice parallel to a coordinate plane is a conic section: an ellipse, a parabola or a hyperbola.', facts: s => { const Q = M.QUADRICS[q(s).e < 0.5 ? q(s).k : q(s).next]; return [['surface', Q.name], ['equation', Q.eq]]; } },
};
