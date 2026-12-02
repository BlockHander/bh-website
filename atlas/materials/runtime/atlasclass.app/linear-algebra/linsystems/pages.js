// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d) || 0);                                              // a number inside LaTeX
const vec = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const NL = String.raw` \\ `;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const aug = A => String.raw`\left[\begin{array}{rr|r} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{array}\right]`;
// the camera: aimed at a page's sheet (dx, dy from its center), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Linear equations', sub: 'lines, planes and where they meet',
    body: `
      <p class="lede">A linear equation adds up its unknowns, each times a number, and sets the total equal to a number: ${tex.inline(String.raw`2x_1 - x_2 + 5x_3 = 7`)}. No squares, no products of unknowns, no square roots. A <b>system</b> is several of them that must hold at once.</p>
      <p>Each equation in three unknowns is a plane in space. The figure shows three:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x_1 + x_2 + x_3 &= ${M.B3[0]} \\ x_1 - x_2 + 2x_3 &= ${M.B3[1]} \\ 2x_1 + x_2 - x_3 &= ${M.B3[2]} \end{aligned}`)}</div>
      <p>As the right-hand sides change, the planes slide without turning, and the point where all three meet moves with them. When the planes settle where the equations put them, they meet at exactly one point, ${tex.inline(String.raw`(${M.X3.map(x => n(x)).join(', ')})`)}: check that it satisfies all three.</p>
      <p>Linear algebra is the study of such systems, and of the vectors and matrices that describe them. It runs underneath computer graphics, data fitting, search engines, machine learning, circuits and quantum mechanics, because so many problems either are linear or are solved by approximating them with something linear.</p>`,
    cam: cam('open', 13, { az: -28, el: 18, dy: 0.6 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: 'Three planes, one point',
  },
  {
    kicker: '1.1', title: 'Systems of linear equations', sub: 'one solution, none, or infinitely many',
    body: `
      <p class="lede">A <b>solution</b> of a system is a list of numbers that makes every equation true at once. The <b>solution set</b> is all of them. Two systems are <b>equivalent</b> when they have the same solution set.</p>
      <p>With two unknowns, each equation is a line, and a solution is a point on every line. Two lines can only meet in three ways, shown left to right in the figure:</p>
      <ul>
        <li><b>Once.</b> ${tex.inline('x + y = 3')} and ${tex.inline('x - y = 1')} cross at ${tex.inline(String.raw`(${M.CASE_X.join(', ')})`)}: exactly one solution.</li>
        <li><b>Never.</b> ${tex.inline('x + y = 3')} and ${tex.inline('x + y = 1')} are parallel. No point has a sum of 3 and of 1: no solution. The system is <b>inconsistent</b>.</li>
        <li><b>Everywhere.</b> ${tex.inline('2x + 2y = 6')} is the first equation doubled, the same line. Every point on it is a solution: infinitely many.</li>
      </ul>
      <p>The grey point rides the first line. It solves the system only where it also lies on the blue one.</p>
      <p>The same three outcomes hold for any number of equations and unknowns. A linear system has <b>no solution, exactly one, or infinitely many</b>; never exactly two. If it had two, every point on the line through them would also be a solution.</p>`,
    cam: cam('cases', 22, { az: 4 }), lit: 'c0Sol', look: {}, scene: 'cases',
    fig: 'Two lines meet once, never or everywhere',
  },
  {
    kicker: '1.2', title: 'Row reduction and echelon forms', sub: 'simplify the equations, keep the solutions',
    body: `
      <p class="lede">A system is stored as its <b>augmented matrix</b>: the coefficients, then a bar, then the right-hand sides. Three <b>elementary row operations</b> turn it into an equivalent system: replace a row by itself plus a multiple of another (<b>replacement</b>), swap two rows (<b>interchange</b>), and multiply a row by a nonzero number (<b>scaling</b>).</p>
      <p>Each is reversible, and each keeps every solution, so they can be used freely to simplify. Take ${tex.inline('x + 2y = 5')}, ${tex.inline('3x - y = 1')}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} &${aug(M.AUG)} \\ \xrightarrow{R_2 - 3R_1} &${aug(M.STEP1)} \\ \xrightarrow{-\frac{1}{7}R_2} &${aug(M.STEP2)} \\ \xrightarrow{R_1 - 2R_2} &${aug(M.STEP3)} \end{aligned}`)}</div>
      <p>The last matrix reads ${tex.inline(String.raw`x = ${n(M.ROWX[0])},\ y = ${n(M.ROWX[1])}`)}. In the figure each operation turns a line, but always about the same point (1, 2): the new row is a combination of rows that (1, 2) already satisfies.</p>
      <p>A matrix is in <b>echelon form</b> when any all-zero rows are at the bottom and each row's first nonzero entry (its <b>pivot</b>) is to the right of the pivot above it. In <b>reduced echelon form</b> every pivot is 1 and is the only nonzero entry in its column. Every matrix row-reduces to exactly one reduced echelon form.</p>
      <p>Columns with a pivot belong to <b>basic variables</b>; the rest are <b>free variables</b>, which can take any value. A system is consistent exactly when no row reduces to ${tex.inline(String.raw`[\,0 \ \cdots \ 0 \mid c\,]`)} with ${tex.inline(String.raw`c \ne 0`)}; then it has one solution if there are no free variables and infinitely many if there is at least one. This procedure is <b>Gaussian elimination</b>, though Chinese mathematicians used it, on counting boards, in the <i>Nine Chapters on the Mathematical Art</i> about two thousand years ago.</p>`,
    cam: cam('rows', 12.5, { az: -6, dy: 0.4 }), lit: 'rSol', look: {}, scene: 'rows',
    fig: 'Row operations turn the lines, not the solution',
  },
  {
    kicker: '1.3', title: 'Vector equations', sub: 'the same system, read down its columns',
    body: `
      <p class="lede">A <b>vector</b> in ${tex.inline(String.raw`\mathbb{R}^n`)} is a list of <i>n</i> numbers, written as a column. Vectors add entry by entry and multiply by scalars entry by entry. A <b>linear combination</b> of ${tex.inline(String.raw`\mathbf{v}_1, \dots, \mathbf{v}_p`)} is ${tex.inline(String.raw`c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p`)} for some weights ${tex.inline('c_i')}.</p>
      <p>The system of the last page asks for weights on its columns:</p>
      <div class="eq">${tex(String.raw`x_1${cv(M.A1)} + x_2${cv(M.A2)} = ${cv(M.BV)}`)}</div>
      <p>Read across, this is the two equations again. Read as vectors, it asks: how much of ${tex.inline(String.raw`\mathbf{a}_1 = ${cv(M.A1)}`)} and how much of ${tex.inline(String.raw`\mathbf{a}_2 = ${cv(M.A2)}`)} add up to <b>b</b>? The figure lays ${tex.inline(String.raw`x_1\mathbf{a}_1`)} and ${tex.inline(String.raw`x_2\mathbf{a}_2`)} tip to tail. With the weights from row reduction, ${tex.inline(String.raw`x_1 = ${n(M.W[0])}`)} and ${tex.inline(String.raw`x_2 = ${n(M.W[1])}`)}, they land exactly on <b>b</b>:</p>
      <div class="eq">${tex(String.raw`${n(M.W[0])}${cv(M.A1)} + ${n(M.W[1])}${cv(M.A2)} = ${cv(M.add(M.A1, M.scale(2, M.A2)))}`)}</div>
      <p>Two pictures of one problem: the <b>row picture</b> (lines crossing) and the <b>column picture</b> (arrows combining). A vector equation ${tex.inline(String.raw`x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n = \mathbf{b}`)} has the same solutions as the system whose augmented matrix is ${tex.inline(String.raw`[\,\mathbf{a}_1 \ \cdots \ \mathbf{a}_n \mid \mathbf{b}\,]`)}.</p>`,
    cam: cam('cols', 12.5, { az: 6, dy: 0.3 }), lit: 'vX1', look: {}, scene: 'cols',
    fig: 'x₁a₁ + x₂a₂ = b, tip to tail',
  },
  {
    kicker: '1.4', title: 'The matrix equation Ax = b', sub: 'and the span of the columns',
    body: `
      <p class="lede">The product of a matrix <i>A</i> with columns ${tex.inline(String.raw`\mathbf{a}_1, \dots, \mathbf{a}_n`)} and a vector <b>x</b> in ${tex.inline(String.raw`\mathbb{R}^n`)} is the combination of the columns with the entries of <b>x</b> as weights: ${tex.inline(String.raw`A\mathbf{x} = x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n`)}. So a system, a vector equation and the <b>matrix equation</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} are three ways of writing one problem.</p>
      <p>The <b>span</b> of a set of vectors is every linear combination of them. ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} has a solution exactly when <b>b</b> is in the span of the columns of <i>A</i>.</p>
      <p>In the figure, ${tex.inline(String.raw`\mathbf{a}_1 = ${cv(M.S1)}`)} and ${tex.inline(String.raw`\mathbf{a}_2 = ${cv(M.S2)}`)} span a plane through the origin, the plane ${tex.inline('x_3 = x_1 + x_2')}. The red arrow is a combination whose weights wander; it never leaves the plane. The vector ${tex.inline(String.raw`${cv(M.BIN)} = \mathbf{a}_1 + \mathbf{a}_2`)} is on it. The vector ${tex.inline(cv(M.BOUT))} is not, since ${tex.inline(`${M.BOUT[0]} + ${M.BOUT[1]} \\ne ${M.BOUT[2]}`)}, and row reduction says so too:</p>
      <div class="eq">${tex(String.raw`\left[\begin{array}{rr|r} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \end{array}\right] \xrightarrow{R_3 - R_1 - R_2} \left[\begin{array}{rr|r} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & ${n(M.offBy(M.BOUT))} \end{array}\right]`)}</div>
      <p>The last row says ${tex.inline(`0 = ${n(M.offBy(M.BOUT))}`)}: no solution. For an <i>m</i> × <i>n</i> matrix the following are all true or all false: ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} has a solution for every <b>b</b>; the columns span ${tex.inline(String.raw`\mathbb{R}^m`)}; <i>A</i> has a pivot in every row. Two columns can never span ${tex.inline(String.raw`\mathbb{R}^3`)}: they give at most two pivots for three rows.</p>`,
    cam: cam('span', 11.5, { az: -32, el: 20, dy: 0.2 }), lit: 'sComb', look: {}, scene: 'span',
    fig: 'Two vectors span a plane in R³',
  },
  {
    kicker: '1.5', title: 'Solution sets of linear systems', sub: 'a particular solution plus the homogeneous ones',
    body: `
      <p class="lede">A system ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} is <b>homogeneous</b>. It always has the <b>trivial solution</b> ${tex.inline(String.raw`\mathbf{x} = \mathbf{0}`)}, and it has others exactly when it has a free variable.</p>
      <p>Take the single equation ${tex.inline('x_1 + 2x_2 = 0')}. Let ${tex.inline('x_2 = t')} be free; then ${tex.inline('x_1 = -2t')}, and every solution is</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = t${cv(M.NULLV)}`)}</div>
      <p>This is <b>parametric vector form</b>: a line through the origin, blue in the figure. Now change the right side to ${M.EQ[2]}: ${tex.inline(`x_1 + 2x_2 = ${M.EQ[2]}`)}. One solution is ${tex.inline(String.raw`\mathbf{p} = ${cv(M.PART)}`)}, since ${tex.inline(`${M.PART[0]} + 2(${M.PART[1]}) = ${M.EQ[2]}`)}. All of them are</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = \mathbf{p} + t\mathbf{v} = ${cv(M.PART)} + t${cv(M.NULLV)}`)}</div>
      <p>the red line: the blue one slid over by <b>p</b>. The figure moves <i>t</i>: the blue arrow ${tex.inline(String.raw`t\mathbf{v}`)} is a homogeneous solution, and the same arrow from the tip of <b>p</b> ends on the red line.</p>
      <p>This is true of every consistent system: <b>the solutions of</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} <b>are one particular solution plus every solution of</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)}. The reason is one line: if ${tex.inline(String.raw`A\mathbf{p} = \mathbf{b}`)} and ${tex.inline(String.raw`A\mathbf{v} = \mathbf{0}`)}, then ${tex.inline(String.raw`A(\mathbf{p} + \mathbf{v}) = \mathbf{b} + \mathbf{0} = \mathbf{b}`)}.</p>`,
    cam: cam('sols', 14.5, { az: 5, dy: 0.2 }), lit: 'xT', look: {}, scene: 'sols',
    fig: 'x = p + tv, beside x = tv',
  },
  {
    kicker: '1.6', title: 'Linear independence', sub: 'when no vector is wasted',
    body: `
      <p class="lede">Vectors ${tex.inline(String.raw`\mathbf{v}_1, \dots, \mathbf{v}_p`)} are <b>linearly independent</b> if the only weights that make ${tex.inline(String.raw`c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p = \mathbf{0}`)} are all zero. If some weights, not all zero, make the sum zero, the vectors are <b>linearly dependent</b>, and that equation is a <b>dependence relation</b>.</p>
      <p>Take ${tex.inline(String.raw`\mathbf{v}_1 = ${cv(M.V1)},\ \mathbf{v}_2 = ${cv(M.V2)},\ \mathbf{v}_3 = ${cv(M.V3)}`)}. Since ${tex.inline(String.raw`\mathbf{v}_3 = \mathbf{v}_1 + \mathbf{v}_2`)},</p>
      <div class="eq">${tex(String.raw`\mathbf{v}_1 + \mathbf{v}_2 - \mathbf{v}_3 = \mathbf{0}`)}</div>
      <p>In the figure the three weighted vectors, laid tip to tail, close into a loop and end where they began. That is what dependence looks like: one of the vectors is a combination of the others and adds nothing to their span. Here ${tex.inline(String.raw`\mathbf{v}_1`)} and ${tex.inline(String.raw`\mathbf{v}_2`)} alone already span all of ${tex.inline(String.raw`\mathbb{R}^2`)}.</p>
      <p>Testing it is row reduction: the columns of <i>A</i> are independent exactly when ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} has only the trivial solution, which is exactly when every column has a pivot. Some shortcuts:</p>
      <ul>
        <li>Two vectors are dependent exactly when one is a multiple of the other.</li>
        <li>Any set containing <b>0</b> is dependent.</li>
        <li>More vectors than entries is always dependent: <i>p</i> vectors in ${tex.inline(String.raw`\mathbb{R}^n`)} with ${tex.inline('p > n')} cannot all have pivots, as there are only <i>n</i> rows. Three vectors in ${tex.inline(String.raw`\mathbb{R}^2`)}, like these, are dependent before any arithmetic.</li>
      </ul>`,
    cam: cam('indep', 11.5, { az: -6, dy: 0.3 }), lit: 'iL3', look: {}, scene: 'indep',
    fig: 'A dependence relation, closing a loop',
  },
];

const sol = s => M.solve(M.P3, M.openB(P('open', s)));
const at = v => `(${v.map(x => g(x, 2)).join(', ')})`;
export const PLATES = {
  // opener
  oPlane0: { text: 'x₁ + x₂ + x₃ = 6: every point whose coordinates add to 6. Its normal, ⟨1, 1, 1⟩, is the row of coefficients.', facts: () => [['normal', '⟨1, 1, 1⟩'], ['right side', `${M.B3[0]}`]] },
  oPlane1: { text: 'x₁ − x₂ + 2x₃ = 5. Changing the right side slides the plane along its normal ⟨1, −1, 2⟩ without turning it.', facts: s => [['normal', '⟨1, −1, 2⟩'], ['right side now', g(M.openB(P('open', s))[1], 2)]] },
  oPlane2: { text: '2x₁ + x₂ − x₃ = 1, the third plane. Any two of the planes meet in a line; the third plane cuts that line at one point.', facts: s => [['normal', '⟨2, 1, −1⟩'], ['right side now', g(M.openB(P('open', s))[2], 2)]] },
  oPoint: { text: 'The one point on all three planes. Because no plane’s normal is a combination of the other two, there is always exactly one, wherever the planes slide.', facts: s => [['(x₁, x₂, x₃)', at(sol(s))], ['at rest', '(1, 2, 3)']] },
  // 1.1
  c0L1: { text: 'x + y = 3: all points whose coordinates add to 3.', facts: () => [['slope', '−1'], ['y-intercept', '3']] },
  c0L2: { text: 'x − y = 1, slope 1. Different slopes: the lines cross exactly once.', facts: () => [['slope', '1'], ['y-intercept', '−1']] },
  c0Sol: { text: 'The one point on both lines: 2 + 1 = 3 and 2 − 1 = 1.', facts: () => [['(x, y)', '(2, 1)']] },
  c0Ride: { text: 'A point moving along x + y = 3. It solves the system only at (2, 1).', facts: s => { const x = M.rideX(P('cases', s)); return [['(x, y)', at([x, 3 - x])], ['x − y', g(2 * x - 3, 2)]]; } },
  c1L1: { text: 'x + y = 3.', facts: () => [['slope', '−1']] },
  c1L2: { text: 'x + y = 1: the same slope, a different intercept. Parallel lines never meet.', facts: () => [['slope', '−1'], ['y-intercept', '1']] },
  c1Ride: { text: 'Every point on the first line has x + y = 3, never 1: the system is inconsistent.', facts: s => { const x = M.rideX(P('cases', s)); return [['x + y', '3'], ['needed', '1']]; } },
  c2L1: { text: 'x + y = 3.', facts: () => [['slope', '−1']] },
  c2L2: { text: '2x + 2y = 6 is x + y = 3 multiplied by 2: the same points, the same line.', facts: () => [['slope', '−1'], ['y-intercept', '3']] },
  c2Ride: { text: 'Every point on the line solves both equations: infinitely many solutions, one for each x.', facts: s => { const x = M.rideX(P('cases', s)); return [['(x, y)', at([x, 3 - x])], ['2x + 2y', '6']]; } },
  // 1.2
  rR1: { text: 'Row 1. The last step subtracts 2 × row 2 from it, leaving x = 1: a vertical line.', facts: s => [['row', `[${M.rowsAt(P('rows', s))[0].map(x => g(x, 2)).join(', ')}]`]] },
  rR2: { text: 'Row 2. Subtracting 3 × row 1 removes x, leaving −7y = −14: a horizontal line, y = 2.', facts: s => [['row', `[${M.rowsAt(P('rows', s))[1].map(x => g(x, 2)).join(', ')}]`], ['step', M.rowStage(P('rows', s))]] },
  rSol: { text: 'The solution. Each row operation replaces a row with a combination of rows, and every combination of equations that (1, 2) satisfies is satisfied by (1, 2).', facts: () => [['x', '1'], ['y', '2']] },
  // 1.3
  vCols: { text: 'The columns of the coefficient matrix, a₁ = ⟨1, 3⟩ and a₂ = ⟨2, −1⟩: the x-coefficients and the y-coefficients.', facts: () => [['a₁', vec(M.A1)], ['a₂', vec(M.A2)]] },
  vX1: { text: 'x₁ copies of a₁. Growing x₁ slides along the line through a₁.', facts: s => [['x₁', g(M.wts(P('cols', s))[0], 2)], ['x₁a₁', vec(M.scale(M.wts(P('cols', s))[0], M.A1).map(v => +v.toFixed(2)))]] },
  vX2: { text: 'x₂ copies of a₂, starting where x₁a₁ ends. The two together reach b when x₁ = 1 and x₂ = 2.', facts: s => [['x₂', g(M.wts(P('cols', s))[1], 2)], ['x₂a₂', vec(M.scale(M.wts(P('cols', s))[1], M.A2).map(v => +v.toFixed(2)))]] },
  vB: { text: 'The right-hand side as a vector, b = ⟨5, 1⟩.', facts: () => [['1·a₁ + 2·a₂', vec(M.add(M.A1, M.scale(2, M.A2)))]] },
  // 1.4
  sPlane: { text: 'Every combination of a₁ and a₂. Each point has x₃ = x₁ + x₂, since both columns do. It passes through the origin (both weights 0).', facts: () => [['equation', 'x₃ = x₁ + x₂'], ['dimension', '2']] },
  sVecs: { text: 'The two columns. Neither is a multiple of the other, so together they span a plane, not just a line.', facts: () => [['a₁', vec(M.S1)], ['a₂', vec(M.S2)]] },
  sComb: { text: 'A combination s·a₁ + t·a₂ with s and t wandering. However the weights change, the tip stays on the plane.', facts: s => { const [a, b] = M.comb(P('span', s)); return [['s', g(a, 2)], ['t', g(b, 2)], ['sum', vec(M.add(M.scale(a, M.S1), M.scale(b, M.S2)).map(v => +v.toFixed(2)))]]; } },
  sIn: { text: '⟨1, 1, 2⟩ = a₁ + a₂. It is in the span, so Ax = b has the solution x = ⟨1, 1⟩.', facts: () => [['x₁ + x₂', '2'], ['x₃', '2']] },
  sOut: { text: '⟨1, 1, 0⟩ is off the plane: directly above it the plane is at height 2, where ⟨1, 1, 2⟩ sits, and it is at 0. No weights reach it.', facts: () => [['x₁ + x₂', '2'], ['x₃', '0']] },
  // 1.5
  xHom: { text: 'The solutions of x₁ + 2x₂ = 0: the line through the origin in the direction v = ⟨−2, 1⟩.', facts: () => [['v', vec(M.NULLV)], ['through', '(0, 0)']] },
  xSol: { text: 'The solutions of x₁ + 2x₂ = 4: the same direction, through p. Parallel to the homogeneous line, never through the origin.', facts: s => [['x', at(M.solAt(M.tSol(P('sols', s))))], ['x₁ + 2x₂', '4']] },
  xP: { text: 'One particular solution, p = ⟨2, 1⟩. Any other one would do: ⟨4, 0⟩ gives the same line.', facts: () => [['p', vec(M.PART)]] },
  xT: { text: 't·v, a solution of the homogeneous equation, drawn from the origin and again from p.', facts: s => [['t', g(M.tSol(P('sols', s)), 2)], ['t·v', at(M.homAt(M.tSol(P('sols', s))))]] },
  // 1.6
  iVecs: { text: 'Three vectors in R². Only two entries each, so at most two pivots: they must be dependent.', facts: () => [['v₁', vec(M.V1)], ['v₂', vec(M.V2)], ['v₃', vec(M.V3)]] },
  iL1: { text: 'The first leg, weight 1 on v₁.', facts: () => [['weight', '1']] },
  iL2: { text: 'The second leg, weight 1 on v₂, from the tip of v₁. Together they reach ⟨3, 3⟩ = v₃.', facts: () => [['weight', '1'], ['so far', vec(M.V3)]] },
  iL3: { text: 'Weight −1 on v₃ brings the path home: v₁ + v₂ − v₃ = 0, a dependence relation.', facts: () => [['weight', '−1'], ['total', '⟨0, 0⟩']] },
};
