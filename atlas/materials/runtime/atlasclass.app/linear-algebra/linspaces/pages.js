// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 2) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const fr = x => { for (const d of [1, 2, 3, 4, 6]) { const k = Math.round(x * d); if (Math.abs(k / d - x) < 1e-9) return d === 1 ? `${k}` : String.raw`${k < 0 ? '-' : ''}\tfrac{${Math.abs(k)}}{${d}}`; } return n(x); };
const mf = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(fr).join(' & ')).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const A = M.NA;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Vector spaces', sub: 'span, basis and dimension',
    body: `
      <p class="lede">Take two vectors in space, ${tex.inline(String.raw`\mathbf{a} = ${cv(M.OA)}`)} and ${tex.inline(String.raw`\mathbf{b} = ${cv(M.OB)}`)}, and form every combination ${tex.inline(String.raw`s\mathbf{a} + t\mathbf{b}`)}. The combinations fill a plane through the origin, ${tex.inline('x_1 - 2x_2 + x_3 = 0')}. In the figure the weights wander, and the red arrow never leaves the plane.</p>
      <p>That plane is a <b>vector space</b> in its own right: add two of its vectors, or scale one, and you are still in the plane. It is a <b>subspace</b> of ${tex.inline('\\mathbb{R}^3')}, with <b>a</b> and <b>b</b> as a <b>basis</b>, two vectors that span it with none to spare. So its <b>dimension</b> is 2.</p>
      <p>This chapter makes those words exact, and finds the two subspaces every matrix carries: the vectors it sends to zero, and the vectors it can reach. Their dimensions always add up to the number of columns.</p>`,
    cam: cam('open', 10.5, { az: -30, el: 18, dy: 0.4 }), lit: 'oComb', look: {}, scene: 'open',
    fig: 'Every s·a + t·b lies in one plane',
  },
  {
    kicker: '4.1', title: 'Vector spaces and subspaces', sub: 'closed under sums and multiples',
    body: `
      <p class="lede">A <b>vector space</b> is a set <i>V</i> of objects you can add and scale, following ten rules (axioms): sums and multiples stay in <i>V</i>; addition is commutative and associative; there is a zero vector and every <b>u</b> has a negative; and scaling distributes and behaves as numbers do. ${tex.inline('\\mathbb{R}^n')} is the model, but the objects can be anything that follows the rules: polynomials of degree at most <i>n</i> (${tex.inline('\\mathbb{P}_n')}), <i>m</i> × <i>n</i> matrices, continuous functions on an interval.</p>
      <p>A <b>subspace</b> of <i>V</i> is a subset <i>H</i> with three properties:</p>
      <ul>
        <li>the zero vector of <i>V</i> is in <i>H</i>;</li>
        <li><i>H</i> is closed under addition: <b>u</b>, <b>v</b> in <i>H</i> means <b>u</b> + <b>v</b> is in <i>H</i>;</li>
        <li><i>H</i> is closed under scaling: <b>u</b> in <i>H</i> means <i>c</i><b>u</b> is in <i>H</i> for every scalar <i>c</i>.</li>
      </ul>
      <p>The figure tests two lines in ${tex.inline('\\mathbb{R}^2')}. On ${tex.inline('y = x/2')}, through the origin, the sum of two points lands back on the line. On ${tex.inline('y = x/2 + 1')} it never does: the sum lands on ${tex.inline('y = x/2 + 2')}. That line also misses the origin, which on its own disqualifies it.</p>
      <p>The workhorse example: for any ${tex.inline('\\mathbf{v}_1, \\dots, \\mathbf{v}_p')} in <i>V</i>, the <b>span</b> ${tex.inline('\\operatorname{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_p\\}')} is a subspace, since a sum or multiple of linear combinations is another linear combination. The only subspaces of ${tex.inline('\\mathbb{R}^2')} are the origin alone, the lines through the origin, and ${tex.inline('\\mathbb{R}^2')} itself.</p>`,
    cam: cam('sub', 15.5, { az: 4, dy: 0.2 }), lit: 'sSums', look: {}, scene: 'sub',
    fig: 'Sums stay on a line through 0, and leave one that misses it',
  },
  {
    kicker: '4.2', title: 'Null spaces and column spaces', sub: 'what a matrix kills, and what it reaches',
    body: `
      <p class="lede">An <i>m</i> × <i>n</i> matrix <i>A</i> carries two subspaces. The <b>null space</b> ${tex.inline('\\operatorname{Nul} A')} is the set of solutions of ${tex.inline('A\\mathbf{x} = \\mathbf{0}')}, a subspace of ${tex.inline('\\mathbb{R}^n')}. The <b>column space</b> ${tex.inline('\\operatorname{Col} A')} is the span of the columns, the set of all <b>b</b> for which ${tex.inline('A\\mathbf{x} = \\mathbf{b}')} has a solution, a subspace of ${tex.inline('\\mathbb{R}^m')}.</p>
      <p>Take ${tex.inline(String.raw`A = ${mt(A)}`)}, whose third column is the sum of the first two. Row reduction gives</p>
      <div class="eq">${tex(String.raw`${mt(A)} \sim \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}`)}</div>
      <p>so ${tex.inline('x_1 = -x_3')}, ${tex.inline('x_2 = -x_3')} with ${tex.inline('x_3')} free, and ${tex.inline(String.raw`\operatorname{Nul} A = \operatorname{Span}\left\{${cv(M.NULL)}\right\}`)}: the red line. The pivots sit in columns 1 and 2, so those columns of <i>A</i> span ${tex.inline('\\operatorname{Col} A')}: the blue plane ${tex.inline('x_3 = x_1 + x_2')}.</p>
      <p>In the figure a point <b>x</b> roams all of space, and <i>A</i><b>x</b> (drawn at half scale) follows it, never leaving the plane. A vector <b>b</b> off the plane, like ${tex.inline(String.raw`\langle 1, 1, 0\rangle`)}, makes ${tex.inline('A\\mathbf{x} = \\mathbf{b}')} inconsistent.</p>
      <p>The same words fit any <b>linear transformation</b> <i>T</i>: its <b>kernel</b> is everything sent to <b>0</b>, and its <b>range</b> is everything it reaches. For ${tex.inline('T(\\mathbf{x}) = A\\mathbf{x}')}, those are Nul <i>A</i> and Col <i>A</i>. Because this <i>A</i> equals its transpose, the red line happens to be perpendicular to the plane; chapter 6 explains why.</p>`,
    cam: cam('nulcol', 10.5, { az: -36, el: 16, dy: 0.3 }), lit: 'nNul', look: {}, scene: 'nulcol',
    fig: 'Nul A is a line, Col A a plane',
  },
  {
    kicker: '4.3', title: 'Bases', sub: 'enough vectors to span, none to spare',
    body: `
      <p class="lede">A <b>basis</b> for a subspace <i>H</i> is a set of vectors that is linearly independent and spans <i>H</i>. Too few vectors cannot span; too many cannot be independent. A basis is the balance point.</p>
      <p>The <b>standard basis</b> of ${tex.inline('\\mathbb{R}^n')} is the columns ${tex.inline('\\mathbf{e}_1, \\dots, \\mathbf{e}_n')} of the identity. But any <i>n</i> independent vectors in ${tex.inline('\\mathbb{R}^n')} also form a basis (the invertible matrix theorem again). The figure turns the square grid of ${tex.inline('\\mathbf{e}_1, \\mathbf{e}_2')} into the slanted grid of ${tex.inline(String.raw`\mathbf{b}_1 = ${cv(M.B1)}`)} and ${tex.inline(String.raw`\mathbf{b}_2 = ${cv(M.B2)}`)}. They are independent, since ${tex.inline(String.raw`\det ${mt(M.PB)} = ${n(M.PB[0][0] * M.PB[1][1] - M.PB[0][1] * M.PB[1][0])} \ne 0`)}, so their grid still covers the whole plane.</p>
      <p><b>The spanning set theorem.</b> If one vector in a spanning set is a combination of the others, deleting it leaves the span unchanged. Keep deleting and a basis remains. For the matrix of 4.2, column 3 = column 1 + column 2, so</p>
      <div class="eq">${tex(String.raw`\operatorname{Col} A = \operatorname{Span}\left\{${cv(A.map(r => r[0]))}, ${cv(A.map(r => r[1]))}\right\}`)}</div>
      <p>In general, <b>the pivot columns of <i>A</i> form a basis for Col <i>A</i></b>. Take them from <i>A</i> itself, not from its echelon form: row operations keep the dependence relations among the columns but change the column space.</p>
      <p>For Nul <i>A</i>, solving ${tex.inline('A\\mathbf{x} = \\mathbf{0}')} in parametric form gives one vector per free variable, and those vectors are automatically independent: a basis.</p>`,
    cam: cam('basis', 12.5, { az: 4, dy: 0.2 }), lit: 'bGrid', look: {}, scene: 'basis',
    fig: 'The grid of a basis still covers the plane',
  },
  {
    kicker: '4.4', title: 'Coordinate systems', sub: 'the same vector, in other words',
    body: `
      <p class="lede">If ${tex.inline(String.raw`\mathcal{B} = \{\mathbf{b}_1, \dots, \mathbf{b}_n\}`)} is a basis for <i>V</i>, every <b>x</b> in <i>V</i> is ${tex.inline(String.raw`c_1\mathbf{b}_1 + \cdots + c_n\mathbf{b}_n`)} for exactly one list of weights (two different lists would give a dependence relation among the <b>b</b>'s). Those weights are the <b>coordinates of x relative to</b> ${tex.inline('\\mathcal{B}')}:</p>
      <div class="eq">${tex(String.raw`[\mathbf{x}]_{\mathcal{B}} = \begin{bmatrix} c_1 \\ \vdots \\ c_n \end{bmatrix}`)}</div>
      <p>The figure walks it out with the basis of 4.3: ${M.XC[0]} steps of ${tex.inline('\\mathbf{b}_1')}, then ${M.XC[1]} of ${tex.inline('\\mathbf{b}_2')}, lands on</p>
      <div class="eq">${tex(String.raw`${M.XC[0]}${cv(M.B1)} + ${M.XC[1]}${cv(M.B2)} = ${cv(M.XV)}`)}</div>
      <p>so ${tex.inline(String.raw`[\mathbf{x}]_{\mathcal{B}} = ${cv(M.XC)}`)} while the standard coordinates of the same point are ${tex.inline(String.raw`${cv(M.XV)}`)}. On the b-grid, <b>x</b> sits on a crossing: 3 lines over, 2 lines up.</p>
      <p>The <b>change-of-coordinates matrix</b> ${tex.inline(String.raw`P_{\mathcal{B}} = [\,\mathbf{b}_1\ \mathbf{b}_2\,] = ${mt(M.PB)}`)} turns ${tex.inline('\\mathcal{B}')}-coordinates into standard ones, ${tex.inline(String.raw`\mathbf{x} = P_{\mathcal{B}}[\mathbf{x}]_{\mathcal{B}}`)}. Going back needs its inverse:</p>
      <div class="eq">${tex(String.raw`[\mathbf{x}]_{\mathcal{B}} = P_{\mathcal{B}}^{-1}\mathbf{x} = ${mf(M.PBI)}${cv(M.XV)} = ${cv(M.app(M.PBI, M.XV))}`)}</div>
      <p>Coordinates make any <i>n</i>-dimensional space look like ${tex.inline('\\mathbb{R}^n')}. In ${tex.inline('\\mathbb{P}_2')} with basis ${tex.inline('\\{1, t, t^2\\}')}, the polynomial ${tex.inline('3 - t + 4t^2')} has coordinates ${tex.inline(String.raw`\langle 3, -1, 4\rangle`)}, and adding polynomials is adding their coordinate vectors. The map ${tex.inline(String.raw`\mathbf{x} \mapsto [\mathbf{x}]_{\mathcal{B}}`)} is an <b>isomorphism</b>: one-to-one, onto and linear.</p>`,
    cam: cam('coord', 14.5, { az: 4, dy: 0.2 }), lit: 'kWalk', look: {}, scene: 'coord',
    fig: 'x = 3b₁ + 2b₂: coordinates ⟨3, 2⟩',
  },
  {
    kicker: '4.5', title: 'Dimension and rank', sub: 'rank + nullity = number of columns',
    body: `
      <p class="lede">Every basis of a vector space <i>V</i> has the same number of vectors (a set with more vectors than a basis must be dependent). That number is the <b>dimension</b> of <i>V</i>: ${tex.inline('\\dim \\mathbb{R}^n = n')}, ${tex.inline('\\dim \\mathbb{P}_n = n + 1')}, a plane through the origin has dimension 2, and ${tex.inline('\\{\\mathbf{0}\\}')} has dimension 0.</p>
      <p>For a matrix, the <b>rank</b> is ${tex.inline('\\dim \\operatorname{Col} A')}, the number of pivot columns, and the <b>nullity</b> is ${tex.inline('\\dim \\operatorname{Nul} A')}, the number of free variables. Every column is one or the other, so for an <i>m</i> × <i>n</i> matrix:</p>
      <div class="eq">${tex(String.raw`\operatorname{rank} A + \dim \operatorname{Nul} A = n`)}</div>
      <p>This is the <b>rank theorem</b> (also called rank–nullity). For the matrix of 4.2, ${tex.inline(`${M.RANK} + ${M.NULLITY} = 3`)}. The figure applies <i>A</i> to a lattice of ${M.LATTICE.length} points filling a cube. Space is crushed: the whole lattice lands on the 2-dimensional column space, and the red points on the null line land on the origin. One dimension's worth is lost, and it is exactly the null space.</p>
      <p>The rank also counts independent <b>rows</b>: ${tex.inline('\\dim \\operatorname{Row} A = \\operatorname{rank} A')}, since the nonzero rows of an echelon form are a basis for the row space and there is one per pivot. So ${tex.inline('\\operatorname{rank} A^T = \\operatorname{rank} A')}.</p>
      <p>Two quick uses. A 5 × 7 matrix has rank at most 5, so its null space has dimension at least 2: ${tex.inline('A\\mathbf{x} = \\mathbf{0}')} has nontrivial solutions. And an <i>n</i> × <i>n</i> matrix is invertible exactly when its rank is <i>n</i>, or its null space is ${tex.inline('\\{\\mathbf{0}\\}')}: two more entries for the invertible matrix theorem.</p>`,
    cam: cam('rank', 10.5, { az: -32, el: 18, dy: 0.4 }), lit: 'rLattice', look: {}, scene: 'rank',
    fig: 'All of R³ lands on a plane: 2 + 1 = 3',
  },
];

export const PLATES = {
  oPlane: { text: 'The plane through the origin spanned by a and b: every point x₁ − 2x₂ + x₃ = 0. Its normal is a × b = ⟨2, −4, 2⟩.', facts: () => [['equation', 'x₁ − 2x₂ + x₃ = 0'], ['dimension', '2']] },
  oVecs: { text: 'a = ⟨2, 1, 0⟩ and b = ⟨0, 1, 2⟩. Neither is a multiple of the other, so they are independent: a basis for the plane.', facts: () => [['a', ang(M.OA)], ['b', ang(M.OB)]] },
  oComb: { text: 'The combination s·a + t·b with wandering weights. Whatever s and t are, it satisfies x₁ − 2x₂ + x₃ = 0.', facts: s => { const w = M.owts(P('open', s)), v = M.comb(w, [M.OA, M.OB]); return [['s, t', `${g(w[0])}, ${g(w[1])}`], ['s·a + t·b', ang(v)], ['x₁ − 2x₂ + x₃', g(v[0] - 2 * v[1] + v[2])]]; } },
  sLine: { text: 'y = x/2, the multiples of ⟨2, 1⟩: a line through the origin, so a subspace.', facts: () => [['contains 0', 'yes'], ['closed', 'yes']] },
  sOff: { text: 'y = x/2 + 1: the same direction, shifted up. It misses the origin, so it is not a subspace.', facts: () => [['contains 0', 'no'], ['closed', 'no']] },
  sSums: { text: 'Two points on each line and their sums. On y = x/2 the sum stays on the line; on y = x/2 + 1 the shifts add, and the sum lands on y = x/2 + 2.', facts: s => { const [a, b] = M.subST(P('sub', s)), p = M.add(M.LOFF, M.scale(a, M.LD)), q = M.add(M.LOFF, M.scale(b, M.LD)), r = M.add(p, q); return [['sum on the shifted line', ang(r)], ['y − x/2', g(r[1] - r[0] / 2)]]; } },
  nCol: { text: 'Col A, spanned by the pivot columns ⟨1, 0, 1⟩ and ⟨0, 1, 1⟩: the plane x₃ = x₁ + x₂. Ax = b is consistent exactly for b on it.', facts: () => [['basis', '⟨1, 0, 1⟩, ⟨0, 1, 1⟩'], ['dimension (rank)', `${M.RANK}`]] },
  nNul: { text: 'Nul A, the solutions of Ax = 0: every multiple of ⟨−1, −1, 1⟩. The red dot slides along it, and A sends every point of it to 0.', facts: s => { const x = M.scale(M.nullT(P('nulcol', s)), M.unit(M.NULL)); return [['x', ang(x)], ['Ax', ang(M.app(A, x).map(v => Math.abs(v) < 1e-9 ? 0 : v))], ['dimension (nullity)', `${M.NULLITY}`]]; } },
  nX: { text: 'A point x roaming all of space (ink) and Ax at half scale (blue). Ax stays on the plane x₃ = x₁ + x₂.', facts: s => { const x = M.wander(P('nulcol', s)), y = M.app(A, x); return [['x', ang(x)], ['Ax', ang(y)], ['x₃ − x₁ − x₂ of Ax', g(y[2] - y[0] - y[1])]]; } },
  bGrid: { text: 'The lines c₁ = constant and c₂ = constant for the basis of the moment. A basis of R² always gives a grid that covers the plane.', facts: s => { const B = M.basisAt(P('basis', s)); return [['det [b₁ b₂]', g(B[0][0] * B[1][1] - B[0][1] * B[1][0])]]; } },
  bVecs: { text: 'The basis vectors, carried from e₁, e₂ to b₁ = ⟨2, 1⟩, b₂ = ⟨−1, 1⟩.', facts: s => { const B = M.basisAt(P('basis', s)); return [['b₁', ang([B[0][0], B[1][0]])], ['b₂', ang([B[0][1], B[1][1]])]]; } },
  kGrid: { text: 'The grid of the basis {b₁, b₂}. Its crossings are the points with whole-number B-coordinates.', facts: () => [['P_B', '[[2, −1], [1, 1]]']] },
  kBasis: { text: 'b₁ = ⟨2, 1⟩ and b₂ = ⟨−1, 1⟩, the steps of the walk.', facts: () => [['b₁', ang(M.B1)], ['b₂', ang(M.B2)]] },
  kWalk: { text: 'The walk from 0 to x: 3 steps of b₁ (red), then 2 of b₂ (blue). The step counts are [x]_B.', facts: s => { const [a, b] = M.walk(P('coord', s)); return [['c₁', g(a)], ['c₂', g(b)], ['at', ang(M.comb([a, b], [M.B1, M.B2]))]]; } },
  kX: { text: 'x = ⟨4, 5⟩ in standard coordinates; [x]_B = ⟨3, 2⟩. One point, two descriptions.', facts: () => [['x', ang(M.XV)], ['[x]_B', ang(M.XC)]] },
  rCol: { text: 'Col A, the plane x₃ = x₁ + x₂. Its dimension, 2, is the rank of A.', facts: () => [['rank', `${M.RANK}`]] },
  rLattice: { text: 'The 27 points with coordinates −1, 0 or 1, carried by A (drawn at ¾ scale). At full strength every one lies on Col A.', facts: s => { const X = M.rankAt(P('rank', s)); return [['off the plane', `${M.LATTICE.filter(p => { const y = M.app(X, p); return Math.abs(y[2] - y[0] - y[1]) > 1e-6; }).length} of ${M.LATTICE.length}`]]; } },
  rNul: { text: 'The null line through ⟨−1, −1, 1⟩. Its points, ±⟨−1, −1, 1⟩ (red), land on 0: the dimension A loses, the nullity.', facts: () => [['nullity', `${M.NULLITY}`], ['rank + nullity', `${M.RANK + M.NULLITY}`]] },
};
