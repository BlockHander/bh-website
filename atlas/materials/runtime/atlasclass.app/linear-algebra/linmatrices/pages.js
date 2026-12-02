// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const vec = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const H = M.H90.map(r => r.map(x => +x.toFixed(9)));

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Matrices and transformations', sub: 'every matrix is a function of space',
    body: `
      <p class="lede">Chapter 1 used a matrix to store a system. This chapter reads it the other way: a matrix is a machine that takes in a vector and puts out another, ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)}. Fed every vector of the plane at once, it moves the whole plane.</p>
      <p>The figure carries the grid paper through three matrices in turn: a shear, a stretch, then a turn. However the paper is pushed, its lines stay straight, parallel lines stay parallel and evenly spaced lines stay evenly spaced, and the origin never moves. Those are the marks of a <b>linear transformation</b>.</p>
      <p>The red and blue arrows are where the two unit vectors ${tex.inline(String.raw`\mathbf{e}_1 = ${cv([1, 0])}`)} and ${tex.inline(String.raw`\mathbf{e}_2 = ${cv([0, 1])}`)} land. They are the matrix's columns, and they fix everything else: each point of the grid is so many steps of one plus so many of the other.</p>
      <p>Everything a computer draws in 2D or 3D, from a font to a film frame, is placed this way, by multiplying coordinates by matrices.</p>`,
    cam: cam('open', 12.5, { az: -6, dy: 0.5 }), lit: 'oPaper', look: {}, scene: 'open',
    fig: 'The plane, sheared, stretched and turned',
  },
  {
    kicker: '2.1', title: 'Linear transformations', sub: 'sums and multiples go through',
    body: `
      <p class="lede">A <b>transformation</b> <i>T</i> from ${tex.inline(String.raw`\mathbb{R}^n`)} to ${tex.inline(String.raw`\mathbb{R}^m`)} assigns to each vector <b>x</b> in ${tex.inline(String.raw`\mathbb{R}^n`)} an <b>image</b> ${tex.inline(String.raw`T(\mathbf{x})`)} in ${tex.inline(String.raw`\mathbb{R}^m`)}. It is <b>linear</b> when, for all vectors and scalars,</p>
      <div class="eq">${tex(String.raw`T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v}), \qquad T(c\mathbf{u}) = cT(\mathbf{u})`)}</div>
      <p>Every matrix transformation ${tex.inline(String.raw`T(\mathbf{x}) = A\mathbf{x}`)} is linear, because ${tex.inline(String.raw`A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v}`)} and ${tex.inline(String.raw`A(c\mathbf{u}) = cA\mathbf{u}`)}. A linear map always sends <b>0</b> to <b>0</b>, so ${tex.inline(String.raw`T(\mathbf{x}) = \mathbf{x} + ${cv([1, 0])}`)}, a slide, is not linear.</p>
      <p>The figure applies ${tex.inline(String.raw`A = ${mt(M.AL)}`)} to ${tex.inline(String.raw`\mathbf{u} = ${cv(M.LU_)}`)}, ${tex.inline(String.raw`\mathbf{v} = ${cv(M.LV)}`)} and their sum ${tex.inline(cv(M.LW))}:</p>
      <div class="eq">${tex(String.raw`A\mathbf{u} = ${cv(M.AU)},\quad A\mathbf{v} = ${cv(M.AV)},\quad A(\mathbf{u} + \mathbf{v}) = ${cv(M.AW)} = A\mathbf{u} + A\mathbf{v}`)}</div>
      <p>The parallelogram on <b>u</b> and <b>v</b> is carried to the parallelogram on <i>A</i><b>u</b> and <i>A</i><b>v</b>, its diagonal to its diagonal. That is all linearity says, drawn: <b>linear maps carry parallelograms to parallelograms</b>. Combining the two rules, ${tex.inline(String.raw`T(c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p) = c_1T(\mathbf{v}_1) + \cdots + c_pT(\mathbf{v}_p)`)}: a linear map respects every linear combination. Engineers call this the <b>superposition principle</b>.</p>`,
    cam: cam('lin', 12, { az: 5, dy: 0.4 }), lit: 'lW', look: {}, scene: 'lin',
    fig: 'A(u + v) = Au + Av',
  },
  {
    kicker: '2.2', title: 'The matrix of a linear transformation', sub: 'its columns are the images of e₁ and e₂',
    body: `
      <p class="lede">Every vector is a combination of the unit vectors, ${tex.inline(String.raw`\mathbf{x} = x_1\mathbf{e}_1 + x_2\mathbf{e}_2`)}, so by linearity ${tex.inline(String.raw`T(\mathbf{x}) = x_1T(\mathbf{e}_1) + x_2T(\mathbf{e}_2)`)}. Knowing where the unit vectors go tells where everything goes.</p>
      <p>So every linear transformation from ${tex.inline(String.raw`\mathbb{R}^n`)} to ${tex.inline(String.raw`\mathbb{R}^m`)} is a matrix transformation, by its <b>standard matrix</b></p>
      <div class="eq">${tex(String.raw`A = \begin{bmatrix} T(\mathbf{e}_1) & T(\mathbf{e}_2) & \cdots & T(\mathbf{e}_n) \end{bmatrix}`)}</div>
      <p>To find a matrix, ask where each unit vector lands and write the answers as columns. The figure's four:</p>
      <ul>
        ${M.GALLERY.map(({ name, A }) => `<li><b>${name}</b>: ${tex.inline(mt(A.map(r => r.map(x => +x.toFixed(3)))))}</li>`).join('')}
      </ul>
      <p>The rotation's columns are ${tex.inline(String.raw`\langle \cos 60^\circ, \sin 60^\circ \rangle`)} and ${tex.inline(String.raw`\langle -\sin 60^\circ, \cos 60^\circ \rangle`)}, so its exact entries are ${tex.inline(String.raw`\tfrac12`)} and ${tex.inline(String.raw`\pm\tfrac{\sqrt3}{2}`)}.</p>
      <p>A transformation is <b>one-to-one</b> if no two vectors share an image, which for a matrix means its columns are linearly independent. It is <b>onto</b> if every vector of ${tex.inline(String.raw`\mathbb{R}^m`)} is an image, which means its columns span ${tex.inline(String.raw`\mathbb{R}^m`)}. The projection is neither: it flattens the plane onto the <i>x</i>-axis, sending ⟨1, 0⟩ and ⟨1, 1⟩ to the same place and nothing off the axis.</p>`,
    cam: cam('std', 15, { az: 3 }), lit: 'gshear', look: {}, scene: 'std',
    fig: 'Four standard matrices, by their columns',
  },
  {
    kicker: '2.3', title: 'Matrix operations', sub: 'multiplying is doing one, then the other',
    body: `
      <p class="lede">Matrices of the same size add entry by entry and multiply by scalars entry by entry. The interesting operation is the product. Applying <i>B</i>, then <i>A</i>, sends <b>x</b> to ${tex.inline(String.raw`A(B\mathbf{x})`)}; the single matrix that does both is the <b>product</b> <i>AB</i>, whose columns are <i>A</i> times the columns of <i>B</i>:</p>
      <div class="eq">${tex(String.raw`AB = \begin{bmatrix} A\mathbf{b}_1 & A\mathbf{b}_2 & \cdots & A\mathbf{b}_p \end{bmatrix}`)}</div>
      <p>Entry by entry this is the <b>row–column rule</b>: the (<i>i</i>, <i>j</i>) entry of <i>AB</i> is row <i>i</i> of <i>A</i> dotted with column <i>j</i> of <i>B</i>. <i>AB</i> exists when <i>A</i> has as many columns as <i>B</i> has rows: an <i>m</i> × <i>n</i> times an <i>n</i> × <i>p</i> is <i>m</i> × <i>p</i>.</p>
      <p>Order matters. Let <i>A</i> turn the plane 90° and <i>B</i> shear it:</p>
      <div class="eq">${tex(String.raw`A = ${mt(M.PA)},\ B = ${mt(M.PB)}, \quad AB = ${mt(M.PAB)},\ BA = ${mt(M.PBA)}`)}</div>
      <p>Shearing then turning (<i>AB</i>, left) and turning then shearing (<i>BA</i>, right) leave the flag in different places. In general ${tex.inline(String.raw`AB \ne BA`)}, and ${tex.inline(String.raw`AB = AC`)} does not mean ${tex.inline(String.raw`B = C`)}. What does hold: ${tex.inline(String.raw`A(BC) = (AB)C`)}, ${tex.inline(String.raw`A(B + C) = AB + AC`)}, and the identity <i>I</i> changes nothing.</p>
      <p>The <b>transpose</b> ${tex.inline(String.raw`A^T`)} swaps rows and columns, and reverses products: ${tex.inline(String.raw`(AB)^T = B^TA^T`)}. Powers are repeated products: ${tex.inline(String.raw`A^k = A \cdots A`)}.</p>`,
    cam: cam('prod', 14, { az: 0, dy: 0.4 }), lit: 'pAB', look: {}, scene: 'prod',
    fig: 'AB and BA: the same two moves, in two orders',
  },
  {
    kicker: '2.4', title: 'The inverse of a matrix', sub: 'undoing a transformation',
    body: `
      <p class="lede">A square matrix <i>A</i> is <b>invertible</b> when some matrix ${tex.inline('A^{-1}')} undoes it: ${tex.inline(String.raw`A^{-1}A = AA^{-1} = I`)}. Then ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} has exactly one solution for each <b>b</b>, ${tex.inline(String.raw`\mathbf{x} = A^{-1}\mathbf{b}`)}.</p>
      <p>For a 2 × 2 matrix ${tex.inline(String.raw`\begin{bmatrix} a & b \\ c & d \end{bmatrix}`)} with ${tex.inline(String.raw`ad - bc \ne 0`)}, swap the diagonal, negate the rest and divide by ${tex.inline('ad - bc')}. The figure's matrix has ${tex.inline(`ad - bc = ${M.det(M.AI)}`)}:</p>
      <div class="eq">${tex(String.raw`A = ${mt(M.AI)}, \quad A^{-1} = ${mt(M.AII)}, \quad A^{-1}${cv(M.IB)} = ${cv(M.IX)}`)}</div>
      <p>In the figure <i>A</i> carries the flag, and the point <b>x</b> = ${vec(M.IX)} to <b>b</b> = ${vec(M.IB)}; then ${tex.inline('A^{-1}')} brings both home.</p>
      <p>For larger matrices, row-reduce <i>A</i> beside <i>I</i>: if <i>A</i> reduces to <i>I</i>, the same steps turn <i>I</i> into ${tex.inline('A^{-1}')}, and if it doesn't, <i>A</i> has no inverse.</p>
      <div class="eq">${tex(String.raw`\left[\begin{array}{rrr|rrr} 1 & 0 & 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 & 0 & 1 \end{array}\right] \to \left[\begin{array}{rrr|rrr} 1 & 0 & 0 & \frac12 & -\frac12 & \frac12 \\ 0 & 1 & 0 & -\frac12 & \frac12 & \frac12 \\ 0 & 0 & 1 & \frac12 & \frac12 & -\frac12 \end{array}\right]`)}</div>
      <p>Inverses reverse products, like taking off socks and shoes: ${tex.inline(String.raw`(AB)^{-1} = B^{-1}A^{-1}`)}. Also ${tex.inline(String.raw`(A^{-1})^{-1} = A`)} and ${tex.inline(String.raw`(A^T)^{-1} = (A^{-1})^T`)}.</p>`,
    cam: cam('inv', 12, { az: -5, dy: 0.5 }), lit: 'nSolve', look: {}, scene: 'inv',
    fig: 'A, then A⁻¹ brings it home',
  },
  {
    kicker: '2.5', title: 'The invertible matrix theorem', sub: 'many questions, one answer',
    body: `
      <p class="lede">For a square <i>n</i> × <i>n</i> matrix <i>A</i>, the following are either <b>all true or all false</b>:</p>
      <ul>
        <li><i>A</i> is invertible.</li>
        <li><i>A</i> row-reduces to <i>I</i>; it has <i>n</i> pivots.</li>
        <li>${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} has only the trivial solution; the columns are linearly independent; ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} is one-to-one.</li>
        <li>${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} has a solution for every <b>b</b>; the columns span ${tex.inline(String.raw`\mathbb{R}^n`)}; ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} is onto.</li>
        <li>${tex.inline('A^T')} is invertible; ${tex.inline(String.raw`\det A \ne 0`)} (Chapter 3).</li>
      </ul>
      <p>For square matrices, then, one-to-one and onto come together. The figure shows what failing looks like. ${tex.inline(String.raw`S = ${mt(M.SG)}`)} has columns on one line, since ${tex.inline(String.raw`${cv([2, 1])} = 2${cv([1, 0.5])}`)}. It crushes the whole plane onto that line (blue): every output is a multiple of ⟨2, 1⟩, so ${tex.inline(String.raw`S\mathbf{x} = \mathbf{b}`)} has no solution for any <b>b</b> off it.</p>
      <p>And it is not one-to-one: every multiple of ${vec(M.SG_NULL)} (red) lands on <b>0</b>, since ${tex.inline(String.raw`S${cv(M.SG_NULL)} = ${cv(M.app(M.SG, M.SG_NULL))}`)}. Whole lines of points collapse to single points. Nothing can unflatten the plane: <i>S</i> has no inverse.</p>`,
    cam: cam('imt', 12.5, { az: 4, dy: 0.2 }), lit: 'sNull', look: {}, scene: 'imt',
    fig: 'A singular matrix flattens the plane',
  },
  {
    kicker: '2.6', title: 'The LU factorization', sub: 'elimination, saved for reuse',
    body: `
      <p class="lede">Row reduction without swaps writes <i>A</i> as <i>LU</i>: <i>U</i> is the echelon form, upper triangular, and <i>L</i> is lower triangular with 1s on its diagonal, holding the multipliers elimination used.</p>
      <div class="eq">${tex(String.raw`${mt(M.LA)} = ${mt(M.LL)}${mt(M.LUu)}`)}</div>
      <p>Here elimination subtracted ${M.LL[1][0]} × row 1 from row 2, and that ${M.LL[1][0]} sits in <i>L</i>. As transformations, <i>A</i> = <i>LU</i> means <i>U</i> acts first (a stretch and a shear along the <i>x</i>-axis), then <i>L</i> (a shear along the <i>y</i>-axis), as the figure shows.</p>
      <p>To solve ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} with ${tex.inline(String.raw`\mathbf{b} = ${cv(M.LB)}`)}, solve two triangular systems, each by substitution:</p>
      <div class="eq">${tex(String.raw`L\mathbf{y} = \mathbf{b} \Rightarrow \mathbf{y} = ${cv(M.LY)}, \qquad U\mathbf{x} = \mathbf{y} \Rightarrow \mathbf{x} = ${cv(M.LX)}`)}</div>
      <p>Check: ${tex.inline(String.raw`${mt(M.LA)}${cv(M.LX)} = ${cv(M.app(M.LA, M.LX))}`)}. Why bother? Factoring an <i>n</i> × <i>n</i> matrix costs about ${tex.inline(String.raw`\tfrac23 n^3`)} arithmetic operations, once; each new <b>b</b> then costs only about ${tex.inline('2n^2')}. Engineering software solving the same system for thousands of right-hand sides (loads on a bridge, inputs to a circuit) factors once and reuses <i>L</i> and <i>U</i>.</p>`,
    cam: cam('lu', 13, { az: 5, dy: 0.9 }), lit: 'uPaper', look: {}, scene: 'lu',
    fig: 'U first, then L: together A',
  },
  {
    kicker: '2.7', title: 'Matrices in computer graphics', sub: 'one more coordinate, and moves become products',
    body: `
      <p class="lede">A 2 × 2 matrix can turn, reflect, shear and stretch, but never slide: it always fixes the origin. Graphics needs slides too, so it gives each point a third coordinate, 1. In these <b>homogeneous coordinates</b> (<i>x</i>, <i>y</i>) is ${tex.inline(String.raw`(x, y, 1)`)}, and a slide by (<i>h</i>, <i>k</i>) is a matrix:</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} 1 & 0 & h \\ 0 & 1 & k \\ 0 & 0 & 1 \end{bmatrix}${'\\begin{bmatrix} x \\\\ y \\\\ 1 \\end{bmatrix}'} = ${'\\begin{bmatrix} x + h \\\\ y + k \\\\ 1 \\end{bmatrix}'}`)}</div>
      <p>Now every move is a 3 × 3 matrix, and a sequence of moves is one product. To turn the flag ${M.HDEG}° about the point (${M.HC.join(', ')}) instead of the origin: slide (${M.HC.join(', ')}) to the origin, turn, slide back. Reading right to left,</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} 1 & 0 & ${M.HC[0]} \\ 0 & 1 & ${M.HC[1]} \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 & -${M.HC[0]} \\ 0 & 1 & -${M.HC[1]} \\ 0 & 0 & 1 \end{bmatrix} = ${mt(H)}`)}</div>
      <p>Check one corner: the flag's corner at (3, 1) goes to ${tex.inline(String.raw`${mt(H)}${'\\begin{bmatrix} 3 \\\\ 1 \\\\ 1 \\end{bmatrix}'} = ${cv([...M.happ(M.H90, [3, 1]).map(v => +v.toFixed(9)), 1])}`)}, a quarter turn about (2, 1).</p>
      <p>3D graphics uses 4 × 4 matrices the same way, with a fourth coordinate; graphics chips multiply millions of points by them every frame. The figures in this book are drawn that way.</p>`,
    cam: cam('homog', 12, { az: -5, dy: 0.5 }), lit: 'hFlag', look: {}, scene: 'homog',
    fig: 'A turn about a point, as one 3 × 3 product',
  },
];

const mstr = A => `[[${A.map(r => r.map(x => g(x, 2)).join(', ')).join('], [')}]]`;
const cur = (k, s, f) => mstr(f(P(k, s)));
export const PLATES = {
  oPaper: { text: 'The grid paper, carried by the matrix of the moment. Lines stay straight, parallel and evenly spaced; the origin stays put.', facts: s => [['matrix', cur('open', s, u => M.chain(u, M.OPEN))]] },
  oPaperCols: { text: 'The images of e₁ (red) and e₂ (blue): the matrix’s first and second columns.', facts: s => { const A = M.chain(P('open', s), M.OPEN); return [['column 1', vec([A[0][0], A[1][0]].map(v => +v.toFixed(2)))], ['column 2', vec([A[0][1], A[1][1]].map(v => +v.toFixed(2)))]]; } },
  lGrid: { text: 'The grid carried by A = [[2, −1], [1, 1]], growing from I and back.', facts: s => [['matrix now', cur('lin', s, u => M.lerpM(M.I2, M.AL, M.hold(u)))]] },
  lGhost: { text: 'u = ⟨1, 1⟩, v = ⟨1, −1⟩ and u + v = ⟨2, 0⟩ before A acts.', facts: () => [['u', vec(M.LU_)], ['v', vec(M.LV)], ['u + v', vec(M.LW)]] },
  lU: { text: 'The image of u: A⟨1, 1⟩ = ⟨2 − 1, 1 + 1⟩.', facts: () => [['Au', vec(M.AU)]] },
  lV: { text: 'The image of v: A⟨1, −1⟩ = ⟨2 + 1, 1 − 1⟩.', facts: () => [['Av', vec(M.AV)]] },
  lW: { text: 'The image of u + v. It is the diagonal of the parallelogram on Au and Av: A(u + v) = Au + Av.', facts: () => [['A(u + v)', vec(M.AW)], ['Au + Av', vec(M.add(M.AU, M.AV))]] },
  ...Object.fromEntries(M.GALLERY.flatMap(({ key, name, A }) => [[`g${key}`, { text: `${name}. Its columns are where e₁ and e₂ land.`, facts: () => [['matrix', mstr(A)], ['det', g(M.det(A), 3)]] }],
    [`g${key}Cols`, { text: 'T(e₁) in red and T(e₂) in blue: read them off as the columns.', facts: () => [['T(e₁)', vec([A[0][0], A[1][0]].map(v => +v.toFixed(3)))], ['T(e₂)', vec([A[0][1], A[1][1]].map(v => +v.toFixed(3)))]] }]])),
  pAB: { text: 'AB: shear first (B), then turn (A). Read a product right to left.', facts: () => [['AB', mstr(M.PAB)]] },
  pABCols: { text: 'The columns of the product so far.', facts: s => { const A = M.prodAt(P('prod', s), M.PB, M.PA); return [['matrix now', mstr(A)]]; } },
  pBA: { text: 'BA: turn first (A), then shear (B). A different matrix, so a different place.', facts: () => [['BA', mstr(M.PBA)]] },
  pBACols: { text: 'The columns of the product so far.', facts: s => [['matrix now', mstr(M.prodAt(P('prod', s), M.PA, M.PB))]] },
  nPaper: { text: 'The paper under A = [[2, 1], [1, 1]], then under A⁻¹ = [[1, −1], [−1, 2]], which brings it back.', facts: s => [['matrix now', cur('inv', s, M.invAt)], ['det A', g(M.det(M.AI))]] },
  nPaperCols: { text: 'The columns of the matrix of the moment.', facts: s => [['matrix now', cur('inv', s, M.invAt)]] },
  nSolve: { text: 'x = ⟨1, 1⟩ is the one vector with Ax = b = ⟨3, 2⟩; A⁻¹ finds it from b.', facts: () => [['b', vec(M.IB)], ['A⁻¹b', vec(M.IX)]] },
  sDots: { text: 'A 5 × 5 lattice of points, carried by S = [[1, 2], [½, 1]]. Every one lands on the line through ⟨2, 1⟩.', facts: s => [['matrix now', cur('imt', s, M.imtAt)], ['det now', g(M.det(M.imtAt(P('imt', s))), 3)]] },
  sNull: { text: 'The multiples of ⟨−2, 1⟩. S sends every one of them to 0: ⟨−2 + 2, −1 + 1⟩.', facts: () => [['S⟨−2, 1⟩', vec(M.app(M.SG, M.SG_NULL))]] },
  sCol: { text: 'The line of multiples of ⟨2, 1⟩, where every output of S lands. Vectors off it are never reached.', facts: () => [['S⟨1, 0⟩', vec(M.app(M.SG, [1, 0]))], ['S⟨0, 1⟩', vec(M.app(M.SG, [0, 1]))]] },
  uPaper: { text: 'The paper through U, then L. Their product is A = [[2, 1], [4, 5]].', facts: s => [['matrix now', cur('lu', s, M.luAt)]] },
  uPaperCols: { text: 'The columns of the matrix of the moment; at the end, A’s columns ⟨2, 4⟩ and ⟨1, 5⟩.', facts: s => [['matrix now', cur('lu', s, M.luAt)]] },
  hFlag: { text: 'The flag, turned about (2, 1) by the single 3 × 3 matrix T(2, 1) R T(−2, −1).', facts: s => [['angle', `${g(M.homogDeg(P('homog', s)), 1)}°`]] },
  hPivot: { text: 'The point the turn is about. It stays where it is: slid to 0, turned (0 stays 0), slid back.', facts: () => [['pivot', '(2, 1)']] },
  hOrigin: { text: 'The origin. A 2 × 2 matrix can only turn about it; homogeneous coordinates turn about any point.', facts: () => [['(0, 0) goes to', `(${M.happ(M.H90, [0, 0]).map(v => g(v)).join(', ')})`]] },
};
