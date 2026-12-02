// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });
const mat = A => String.raw`\begin{pmatrix} ${A[0].join(' & ')} \\ ${A[1].join(' & ')} \end{pmatrix}`;

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Linear systems', sub: 'phase portraits and eigenvalues',
    body: `
      <p class="lede">Two quantities that change together, each at a rate set by both, form a system. Written with a matrix, a linear system is one equation:</p>
      <div class="eq">${tex(String.raw`\mathbf{x}' = A\mathbf{x}, \qquad A = ${mat([['-\\tfrac12', '1'], ['-1', '-\\tfrac12']])}`)}</div>
      <p>Each point of the plane is a state (<i>x</i>₁, <i>x</i>₂), and the system gives it a velocity: the gray arrows. A solution is a path that follows them, a <b>trajectory</b>, and all of them together are the <b>phase portrait</b>.</p>
      <p>Here every trajectory spirals into the origin. The chapter shows how the eigenvalues of <i>A</i> decide the picture: a saddle (6.2), a node (6.3), a spiral or a center (6.4), and a map of all of them (6.5).</p>`,
    cam: cam('spiral', 22, { az: 14, el: 8 }), lit: 'spRun', look: {}, scene: 'spiral',
    fig: 'A spiral sink',
  },
  {
    kicker: '6.1', title: 'Systems of equations', sub: 'and the phase plane',
    body: `
      <p class="lede">Any higher-order equation can be written as a first-order system. For chapter 3’s spring, ${t(String.raw`y'' + 0.5y' + 4y = 0`)}, let ${t(String.raw`x_1 = y`)} and ${t(String.raw`x_2 = y'`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x_1' &= x_2 \\ x_2' &= -4x_1 - 0.5x_2 \end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\mathbf{x}' = ${mat(M.A_CV)}\mathbf{x}`)}</div>
      <p>The state (<i>y</i>, <i>y</i>′), position and velocity together, is a point in the <b>phase plane</b> (left). As the spring swings, the point circles in, crossing the <i>y</i>-axis whenever the mass is at the top or bottom of a swing (<i>y</i>′ = 0). The right sheet plots its first coordinate against time: the same damped wave as chapter 3.</p>
      <p>The phase plane leaves out time, but shows at a glance where every starting state goes. Systems also arise directly: two connected tanks, two competing species, the currents in a two-loop circuit.</p>
      <p>The theory of chapter 3 carries over. Solutions of ${t(String.raw`\mathbf{x}' = A\mathbf{x}`)} can be added and scaled, and two independent ones make all of them.</p>`,
    cam: pair('convP', 'convT', 36), lit: 'cvRun', look: {}, scene: 'convert',
    fig: 'y″ + 0.5y′ + 4y = 0 in the phase plane',
  },
  {
    kicker: '6.2', title: 'Eigenvalues and saddles', sub: 'straight-line solutions',
    body: `
      <p class="lede">Look for solutions that move along a fixed line: ${t(String.raw`\mathbf{x} = e^{\lambda t}\mathbf{v}`)}. Substituting gives ${t(String.raw`\lambda e^{\lambda t}\mathbf{v} = e^{\lambda t}A\mathbf{v}`)}, so</p>
      <div class="eq">${tex(String.raw`A\mathbf{v} = \lambda\mathbf{v}, \qquad \det(A - \lambda I) = 0`)}</div>
      <p>λ is an <b>eigenvalue</b> and <b>v</b> an <b>eigenvector</b>. For ${t(String.raw`A = ${mat(M.A_SA)}`)}: ${t(String.raw`(1 - \lambda)^2 - 4 = 0`)}, so λ = 3 with ${t(String.raw`\mathbf{v}_1 = (1, 2)`)}, and λ = −1 with ${t(String.raw`\mathbf{v}_2 = (1, -2)`)}.</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = c_1e^{3t}\begin{pmatrix}1\\2\end{pmatrix} + c_2e^{-t}\begin{pmatrix}1\\-2\end{pmatrix}`)}</div>
      <p>On the blue line through ${t(String.raw`\mathbf{v}_2`)} solutions shrink toward the origin; on the line through ${t(String.raw`\mathbf{v}_1`)} they grow away from it. Every other solution does both: it comes in along ${t(String.raw`\mathbf{v}_2`)} while the ${t('e^{-t}')} term lasts, then leaves along ${t(String.raw`\mathbf{v}_1`)}. Real eigenvalues of opposite sign make a <b>saddle</b>, always unstable.</p>
      <p>The red solution starts at (−1.2, 2.6): ${t(String.raw`c_1 = ${f(M.SA_P[0] / 2 + M.SA_P[1] / 4)}`)}, ${t(String.raw`c_2 = ${f(M.SA_P[0] / 2 - M.SA_P[1] / 4).replace('−', '-')}`)}.</p>`,
    cam: cam('saddle', 22, { az: -6 }), lit: 'saRun', look: {}, scene: 'saddle',
    fig: 'A saddle: λ = 3, −1',
  },
  {
    kicker: '6.3', title: 'Nodes', sub: 'two eigenvalues of the same sign',
    body: `
      <p class="lede">For ${t(String.raw`A = ${mat([['-3', '\\sqrt2'], ['\\sqrt2', '-2']])}`)}: ${t(String.raw`\lambda^2 + 5\lambda + 4 = 0`)}, so λ = −1 with ${t(String.raw`\mathbf{v}_1 = (1, \sqrt2)`)} and λ = −4 with ${t(String.raw`\mathbf{v}_2 = (-\sqrt2, 1)`)}.</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = c_1e^{-t}\mathbf{v}_1 + c_2e^{-4t}\mathbf{v}_2`)}</div>
      <p>Both terms decay, so every solution goes to the origin: a <b>stable node</b>, or sink. The ${t('e^{-4t}')} term dies much faster, so near the origin what is left is ${t(String.raw`c_1e^{-t}\mathbf{v}_1`)}: trajectories arrive tangent to the <b>slow</b> eigenvector ${t(String.raw`\mathbf{v}_1`)}. Far out, run backward, they run parallel to the fast one.</p>
      <p>The red solution from (−2.6, 1.2) first drops quickly toward the ${t(String.raw`\mathbf{v}_1`)} line, then slides in along it.</p>
      <p>With both eigenvalues positive the arrows reverse: an <b>unstable node</b>, or source. A repeated eigenvalue gives a star (if there are two independent eigenvectors) or an improper node (if only one), the boundary between nodes and spirals.</p>`,
    cam: cam('node', 22, { az: 6 }), lit: 'noRun', look: {}, scene: 'node',
    fig: 'A stable node: λ = −1, −4',
  },
  {
    kicker: '6.4', title: 'Complex eigenvalues', sub: 'spirals and centers',
    body: `
      <p class="lede">For ${t(String.raw`A = ${mat([['-\\tfrac12', '1'], ['-1', '-\\tfrac12']])}`)}: ${t(String.raw`(\lambda + \tfrac12)^2 + 1 = 0`)}, so ${t(String.raw`\lambda = -\tfrac12 \pm i`)}. There is no real line to move along.</p>
      <p>The complex solution ${t(String.raw`e^{\lambda t}\mathbf{v}`)} still works, and its real and imaginary parts are two real solutions. With ${t(String.raw`\lambda = \alpha \pm i\beta`)} they are ${t(String.raw`e^{\alpha t}`)} times combinations of ${t(String.raw`\cos\beta t`)} and ${t(String.raw`\sin\beta t`)}: rotation at rate β while the distance changes by ${t(String.raw`e^{\alpha t}`)}.</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = e^{-t/2}\begin{pmatrix} c_1\cos t + c_2\sin t \\ -c_1\sin t + c_2\cos t \end{pmatrix}`)}</div>
      <p>Here α = −½ &lt; 0: a <b>spiral sink</b>. One turn takes 2π, and each turn shrinks the distance by ${t(String.raw`e^{-\pi}`)} ≈ ${f(Math.exp(-Math.PI), 3)}. The direction of turning comes from one arrow: at (1, 0), ${t(String.raw`\mathbf{x}' = (-\tfrac12, -1)`)} points down, so the spiral turns clockwise.</p>
      <p>If α &gt; 0 the spiral unwinds (a source). If α = 0, as for ${t(String.raw`x_1' = x_2,\ x_2' = -x_1`)}, the trajectories are closed ellipses around a <b>center</b>: the undamped spring.</p>`,
    cam: cam('spiral', 22, { az: -6 }), lit: 'spFamily', look: {}, scene: 'spiral',
    fig: 'λ = −½ ± i',
  },
  {
    kicker: '6.5', title: 'The trace–determinant plane', sub: 'every portrait on one map',
    body: `
      <p class="lede">The eigenvalues of a 2 × 2 matrix depend only on its <b>trace</b> <i>T</i> = <i>a</i> + <i>d</i> and <b>determinant</b> <i>D</i> = <i>ad</i> − <i>bc</i>:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{T}{2} \pm \sqrt{\frac{T^2}{4} - D}`)}</div>
      <div class="eq">${tex(String.raw`T = \lambda_1 + \lambda_2, \qquad D = \lambda_1\lambda_2`)}</div>
      <p>So one point (<i>T</i>, <i>D</i>) decides the portrait:</p>
      <ul>
        <li><i>D</i> &lt; 0: real eigenvalues of opposite sign, a <b>saddle</b>.</li>
        <li><i>D</i> &gt; 0 below the parabola ${t('T^2 = 4D')}: real, same sign, a <b>node</b>; a sink if <i>T</i> &lt; 0, a source if <i>T</i> &gt; 0.</li>
        <li>Above the parabola: complex, a <b>spiral</b>; a sink if <i>T</i> &lt; 0, a source if <i>T</i> &gt; 0, a <b>center</b> on <i>T</i> = 0.</li>
      </ul>
      <p>The origin is stable exactly when <i>T</i> &lt; 0 and <i>D</i> &gt; 0, the upper left. The red point goes round a loop through every region, and the sheet on the right redraws the portrait of its matrix: watch a node turn into a spiral as the point crosses the parabola, and a sink into a source as it crosses <i>T</i> = 0.</p>`,
    cam: pair('trdet', 'live', 45), lit: 'tdNow', look: {}, scene: 'trdet',
    fig: 'Trace, determinant and the portrait',
  },
];

const ff = (x, n = 2) => f(x, n);
const ev = A => M.eig2(A).map(([re, im]) => im ? `${ff(re)} ${im > 0 ? '+' : '−'} ${ff(Math.abs(im))}i` : ff(re)).join(', ');
const run = (tab, key, T) => s => { const p = M.pos(tab, M.grow(M.clk(s, key), T)); return [['x₁', ff(p[0])], ['x₂', ff(p[1])]]; };
export const PLATES = {
  spField: { text: 'At each point the direction the state moves: (−½x₁ + x₂, −x₁ − ½x₂).', facts: () => [['eigenvalues', ev(M.A_SP)]] },
  spFamily: { text: 'Trajectories from six starts, each spiraling clockwise into the origin.', facts: () => [['shrink per turn', ff(Math.exp(-Math.PI), 3)]] },
  spRun: { text: 'One solution, from (2.6, 0), with its trail.', facts: run(M.SP_TAB, 'spiral', M.SP_T) },
  cvField: { text: 'The direction field of the spring as a system: the state moves right when y′ > 0.', facts: () => [['eigenvalues', ev(M.A_CV)]] },
  cvRun: { text: 'The state (y, y′) of the spring, spiraling in as the swing dies away.', facts: s => { const p = M.pos(M.CV_TAB, M.grow(M.clk(s, 'convert'), M.CV_T)); return [['y', ff(p[0])], ['y′', ff(p[1])]]; } },
  cvTime: { text: 'Its first coordinate y against time: the swing of chapter 3.', facts: s => [['t', ff(M.grow(M.clk(s, 'convert'), M.CV_T), 1)]] },
  saField: { text: 'The field of A = [[1, 1], [4, 1]].', facts: () => [['eigenvalues', ev(M.A_SA)]] },
  saFamily: { text: 'Trajectories come in along v₂ and leave along v₁: hyperbola-like curves.', facts: () => [['type', 'saddle, unstable']] },
  saEigen: { text: 'The eigenvector lines. On them solutions move straight: out along v₁ = (1, 2), in along v₂ = (1, −2).', facts: () => [['v₁, λ = 3', '(1, 2)'], ['v₂, λ = −1', '(1, −2)']] },
  saRun: { text: 'The solution from (−1.2, 2.6): 0.05e^(3t)v₁ − 1.25e^(−t)v₂.', facts: run(M.SA_TAB, 'saddle', M.SA_T) },
  noField: { text: 'The field of A = [[−3, √2], [√2, −2]].', facts: () => [['eigenvalues', ev(M.A_NO)]] },
  noFamily: { text: 'Every trajectory ends at the origin, arriving tangent to v₁.', facts: () => [['type', 'stable node']] },
  noEigen: { text: 'v₁ = (1, √2) for λ = −1, the slow direction; v₂ = (−√2, 1) for λ = −4, the fast one. They are perpendicular, since A is symmetric.', facts: () => [['v₁', '(1, √2)'], ['v₂', '(−√2, 1)']] },
  noRun: { text: 'The solution from (−2.6, 1.2): it loses its v₂ part fast, then slides in along v₁.', facts: run(M.NO_TAB, 'node', M.NO_T) },
  parabola: { text: 'T² = 4D: where the eigenvalues are equal. Below it they are real, above it complex.', facts: () => [['on it', 'λ = T/2, twice']] },
  tdAxes: { text: 'D = 0 separates saddles from the rest; T = 0 (above D = 0) separates sinks from sources and holds the centers.', facts: () => [['stable', 'T < 0, D > 0']] },
  tdNow: { text: 'The moving matrix [[T/2, 1], [T²/4 − D, T/2]], built to have this trace and determinant.',
    facts: s => { const [T, D] = M.tdAt(M.clk(s, 'trdet')); return [['T', ff(T)], ['D', ff(D)], ['eigenvalues', ev(M.matOf(T, D))], ['type', M.kindOf(T, D)]]; } },
  livePortrait: { text: 'The phase portrait of the moving matrix, redrawn every frame. Red dots move forward in time; blue lines are eigenvectors, when they are real.',
    facts: s => { const [T, D] = M.tdAt(M.clk(s, 'trdet')); return [['type', M.kindOf(T, D)]]; } },
};
