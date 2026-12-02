// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const dt = A => String.raw`\begin{vmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{vmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const A = M.A3;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Determinants', sub: 'how much a matrix stretches space',
    body: `
      <p class="lede">A square matrix has one number that says how much it stretches space: its <b>determinant</b>. Apply ${tex.inline(String.raw`A = ${mt(A)}`)} to the unit cube and the cube becomes a slanted box, a <b>parallelepiped</b>, with the columns of <i>A</i> as its edges. Its volume is ${tex.inline(String.raw`|\det A| = ${M.D3}`)}.</p>
      <p>Every region, not just the cube, has its volume multiplied by the same factor: a ball of volume 2 becomes a lopsided ball of volume ${2 * M.D3}. In the plane, a 2 × 2 determinant multiplies areas.</p>
      <p>The sign says whether the matrix keeps space's handedness (positive) or turns it into a mirror image (negative). And a determinant of 0 says the matrix squashes space flat, which is exactly when it cannot be undone. That one test, ${tex.inline(String.raw`\det A \ne 0`)}, joins the list of the invertible matrix theorem.</p>`,
    cam: cam('open', 11, { az: -30, el: 18, dy: 0.2 }), lit: 'oBox', look: {}, scene: 'open',
    fig: 'The unit cube becomes a box of volume 5',
  },
  {
    kicker: '3.1', title: 'The 2 × 2 determinant as an area', sub: 'ad − bc, cut out of a rectangle',
    body: `
      <p class="lede">For ${tex.inline(String.raw`A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}`)}, ${tex.inline(String.raw`\det A = ad - bc`)}, and ${tex.inline(String.raw`|\det A|`)} is the area of the parallelogram on the columns ${tex.inline(String.raw`\langle a, c\rangle`)} and ${tex.inline(String.raw`\langle b, d\rangle`)}.</p>
      <p>The figure checks it for ${tex.inline(String.raw`A = ${mt(M.AR)}`)}. The rectangle around the parallelogram is ${tex.inline(`(a + b)(c + d) = ${M.BOX[0]} \\times ${M.BOX[1]} = ${M.BOX[0] * M.BOX[1]}`)}. Outside the parallelogram are two triangles of area ${tex.inline(String.raw`\tfrac12 ac`)}, two of area ${tex.inline(String.raw`\tfrac12 bd`)} and two small rectangles of area <i>bc</i>:</p>
      <div class="eq">${tex(String.raw`(a + b)(c + d) - ac - bd - 2bc = ad - bc`)}</div>
      <p>With these numbers, ${tex.inline(`${M.BOX[0] * M.BOX[1]} - ${M.PIECE_SUM} = ${M.ARD} = 3(2) - 1(1)`)}. Expanding the left side proves the formula for any parallelogram in this position.</p>
      <p>Notation: the determinant is also written with straight bars, ${tex.inline(String.raw`${dt(M.AR)} = ${M.ARD}`)}. The matrix transformation ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} multiplies every area by ${tex.inline(String.raw`|\det A|`)}: it sends the unit square to this parallelogram, and any shape is tiled by tiny squares.</p>`,
    cam: cam('area', 11.5, { az: 4, dy: 0.2 }), lit: 'aPar', look: {}, scene: 'area',
    fig: 'ad − bc: the rectangle, less its corners',
  },
  {
    kicker: '3.2', title: 'Cofactor expansion', sub: 'determinants of any size',
    body: `
      <p class="lede">An <i>n</i> × <i>n</i> determinant is built from (<i>n</i> − 1) × (<i>n</i> − 1) ones. Strike row <i>i</i> and column <i>j</i> of <i>A</i> to get the <b>minor</b> ${tex.inline('A_{ij}')}; the <b>cofactor</b> is ${tex.inline(String.raw`C_{ij} = (-1)^{i+j}\det A_{ij}`)}, with the signs in a checkerboard. Then, along the first row,</p>
      <div class="eq">${tex(String.raw`\det A = a_{11}C_{11} + a_{12}C_{12} + \cdots + a_{1n}C_{1n}`)}</div>
      <p>For the opener's matrix:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${dt(A)} &= ${A[0][0]}${dt(M.minor(A, 0, 0))} - ${A[0][1]}${dt(M.minor(A, 0, 1))} + ${A[0][2]}${dt(M.minor(A, 0, 2))} \\ &= ${A[0][0]}(${M.COF[0]}) - ${A[0][1]}(${-M.COF[1]}) + 0 = ${M.D3} \end{aligned}`)}</div>
      <p>Expanding along any row or any column gives the same number, so choose the one with the most zeros. For a <b>triangular</b> matrix, expanding down the first column again and again leaves just the product of the diagonal: ${tex.inline(String.raw`\det\begin{bmatrix} 2 & 7 & 1 \\ 0 & 3 & 5 \\ 0 & 0 & 4 \end{bmatrix} = 2 \cdot 3 \cdot 4 = 24`)}.</p>
      <p>Cofactor expansion is a definition, not a method: a 25 × 25 determinant has ${tex.inline('25! \\approx 1.6 \\times 10^{25}')} terms. Row reduction (next page) needs about ${tex.inline(String.raw`\tfrac23 n^3`)} operations, roughly ten thousand for <i>n</i> = 25.</p>
      <p>In the figure, the box's third edge slides parallel to its first. The box leans, but its volume stays ${M.D3}: adding a multiple of one column to another never changes a determinant.</p>`,
    cam: cam('cof', 11, { az: -34, el: 16, dy: 0.2 }), lit: 'cBox', look: {}, scene: 'cof',
    fig: 'The box leans; its volume stays 5',
  },
  {
    kicker: '3.3', title: 'Properties of determinants', sub: 'what row operations do',
    body: `
      <p class="lede">Each row operation changes the determinant in a fixed way:</p>
      <ul>
        <li><b>Replacement</b> (add a multiple of one row to another): no change.</li>
        <li><b>Interchange</b> (swap two rows): the sign flips.</li>
        <li><b>Scaling</b> a row by <i>k</i>: the determinant is multiplied by <i>k</i>.</li>
      </ul>
      <p>Since ${tex.inline(String.raw`\det A^T = \det A`)}, the same holds for column operations, which the figure shows. Starting from ${tex.inline(String.raw`${mt(M.PR)}`)}, it replaces the second column by itself minus ⅓ of the first. The parallelogram is sheared upright, and its area stays ${M.det2(M.PR)}. Then it doubles the second column, and the area doubles to ${g(M.det2(M.PR_SCALED))}.</p>
      <p>That gives the practical way to compute: row-reduce to echelon form <i>U</i>, using only replacements and interchanges, and then ${tex.inline(String.raw`\det A = (-1)^r \cdot (\text{product of the diagonal of } U)`)}, where <i>r</i> is the number of swaps.</p>
      <div class="eq">${tex(String.raw`${dt([[1, 2, 3], [2, 5, 7], [1, 3, 5]])} = ${dt([[1, 2, 3], [0, 1, 1], [0, 1, 2]])} = ${dt([[1, 2, 3], [0, 1, 1], [0, 0, 1]])} = 1`)}</div>
      <p>And it explains the key fact: row reduction never turns a nonzero determinant into 0 or back, so <b>A is invertible exactly when det A ≠ 0</b>. A matrix with two equal rows, a zero row, or dependent columns has determinant 0. Note also ${tex.inline(String.raw`\det(kA) = k^n \det A`)} for an <i>n</i> × <i>n</i> matrix: every row is scaled.</p>`,
    cam: cam('props', 11.5, { az: -4, dy: 0.5 }), lit: 'pPar', look: {}, scene: 'props',
    fig: 'A replacement keeps the area; a scaling doubles it',
  },
  {
    kicker: '3.4', title: 'The determinant of a product', sub: 'stretch factors multiply',
    body: `
      <p class="lede">For square matrices of the same size,</p>
      <div class="eq">${tex(String.raw`\det(AB) = (\det A)(\det B)`)}</div>
      <p>Seen as stretching, this is no surprise. <i>AB</i> applies <i>B</i>, then <i>A</i>. <i>B</i> multiplies every area by ${tex.inline(String.raw`|\det B|`)}, then <i>A</i> multiplies by ${tex.inline(String.raw`|\det A|`)}. In the figure,</p>
      <div class="eq">${tex(String.raw`B = ${mt(M.PB)},\ \det B = ${M.det2(M.PB)}; \quad A = ${mt(M.PA)},\ \det A = ${M.det2(M.PA)}; \quad AB = ${mt(M.PAB)},\ \det AB = ${M.det2(M.PAB)}`)}</div>
      <p>The unit square becomes a parallelogram of area ${M.det2(M.PB)}, then one of area ${M.det2(M.PAB)}.</p>
      <p>Consequences: ${tex.inline(String.raw`\det(A^{-1}) = 1/\det A`)}, because ${tex.inline(String.raw`\det A \cdot \det A^{-1} = \det I = 1`)}; and ${tex.inline(String.raw`\det(A^k) = (\det A)^k`)}. But sums do not behave: ${tex.inline(String.raw`\det(A + B)`)} is usually not ${tex.inline(String.raw`\det A + \det B`)}. For instance ${tex.inline(String.raw`\det I + \det I = 2`)}, while ${tex.inline(String.raw`\det(2I) = 4`)} for 2 × 2 matrices.</p>`,
    cam: cam('prod', 12, { az: 4, dy: 0.4 }), lit: 'mSq', look: {}, scene: 'prod',
    fig: 'Area ×2, then ×3: ×6 in all',
  },
  {
    kicker: '3.5', title: 'Orientation: negative determinants', sub: 'mirror images',
    body: `
      <p class="lede">Area is never negative, but determinants can be. The sign records <b>orientation</b>. Going from the first column to the second counterclockwise, as from <b>e</b>₁ to <b>e</b>₂, gives a positive determinant; clockwise, a negative one.</p>
      <p>The figure slides the identity toward the reflection ${tex.inline(String.raw`${mt(M.REF)}`)} through the matrices ${tex.inline(String.raw`\begin{bmatrix} 1 - 2t & 0 \\ 0 & 1 \end{bmatrix}`)}. The determinant falls from 1 through 0, where the flag is crushed onto a vertical line, to −1, where it reappears reading backward. A continuous path of matrices from one orientation to the other must pass through determinant 0: there is no way to turn a left hand into a right hand by stretching and turning alone.</p>
      <p>Swapping two columns swaps the order of the edges, so it flips the sign. In three dimensions the sign says whether the columns form a right-handed set, like ${tex.inline(String.raw`\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3`)}, or a left-handed one. The <b>cross product</b> of physics comes from here: ${tex.inline(String.raw`\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = \det[\,\mathbf{u}\ \mathbf{v}\ \mathbf{w}\,]`)}, a signed volume.</p>`,
    cam: cam('orient', 10.5, { az: 0, dy: 0.7 }), lit: 'rFlag', look: {}, scene: 'orient',
    fig: 'Through det 0 to a mirror image',
  },
  {
    kicker: '3.6', title: 'Cramer’s rule', sub: 'solutions as ratios of determinants',
    body: `
      <p class="lede">For an invertible <i>n</i> × <i>n</i> matrix <i>A</i>, the solution of ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} has entries</p>
      <div class="eq">${tex(String.raw`x_i = \frac{\det A_i(\mathbf{b})}{\det A}`)}</div>
      <p>where ${tex.inline(String.raw`A_i(\mathbf{b})`)} is <i>A</i> with column <i>i</i> replaced by <b>b</b>. For ${tex.inline(String.raw`A = ${mt(M.CA)}`)} and ${tex.inline(String.raw`\mathbf{b} = ${cv(M.CB)}`)}:</p>
      <div class="eq">${tex(String.raw`x_1 = \frac{${dt(M.CA1)}}{${dt(M.CA)}} = \frac{${M.CD1}}{${M.CD}} = ${M.CD1 / M.CD}, \qquad x_2 = \frac{${dt(M.CA2)}}{${M.CD}} = \frac{${M.CD2}}{${M.CD}} = ${M.CD2 / M.CD}`)}</div>
      <p>The figure shows why, for ${tex.inline('x_1')}. The blue parallelogram on ${tex.inline(String.raw`\mathbf{a}_1, \mathbf{a}_2`)} has area det <i>A</i>. Stretch its first side to ${tex.inline(String.raw`x_1\mathbf{a}_1`)} and the area is multiplied by ${tex.inline('x_1')}. Now slide that side along ${tex.inline(String.raw`\mathbf{a}_2`)} until it reaches ${tex.inline(String.raw`\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2`)}: a shear, which keeps the area. So the parallelogram on <b>b</b> and ${tex.inline(String.raw`\mathbf{a}_2`)}, of area ${tex.inline(String.raw`\det A_1(\mathbf{b})`)}, is ${tex.inline('x_1')} times the blue one.</p>
      <p>Cramer's rule is a fine tool for 2 × 2 and 3 × 3 systems and for proofs: it shows how the solution changes as the entries change. For large systems it is far too slow; computers row-reduce. Applied to the columns of <i>I</i>, it gives the <b>adjugate formula</b> ${tex.inline(String.raw`A^{-1} = \tfrac{1}{\det A}\operatorname{adj} A`)}, which for 2 × 2 is the familiar swap-and-negate.</p>`,
    cam: cam('cramer', 12.5, { az: 4, dy: 0.9 }), lit: 'kB', look: {}, scene: 'cramer',
    fig: 'x₁ as a ratio of areas',
  },
];

const mstr = X => `[[${X.map(r => r.map(x => g(x, 2)).join(', ')).join('], [')}]]`;
const vol = X => g(M.det3(X), 2);
export const PLATES = {
  oBox: { text: 'The unit cube carried by A: the box on A’s three columns. Its volume grows from 1 to |det A| = 5.', facts: s => { const X = M.openAt(P('open', s)); return [['volume now', vol(X)], ['det A', `${M.D3}`]]; } },
  oBoxCols: { text: 'The images of e₁, e₂, e₃: A’s columns ⟨2, 0, 1⟩, ⟨1, 2, 0⟩, ⟨0, 1, 1⟩ at full strength.', facts: () => [0, 1, 2].map(j => [`column ${j + 1}`, `⟨${M.col(A, j).join(', ')}⟩`]) },
  aPar: { text: 'The parallelogram on ⟨3, 1⟩ and ⟨1, 2⟩. Its area is 3·2 − 1·1 = 5.', facts: () => [['ad', '6'], ['bc', '1'], ['area', `${M.ARD}`]] },
  aCols: { text: 'The two columns of A: ⟨a, c⟩ and ⟨b, d⟩.', facts: () => [['⟨a, c⟩', '⟨3, 1⟩'], ['⟨b, d⟩', '⟨1, 2⟩']] },
  aBox: { text: 'The rectangle that holds the parallelogram, (a + b) by (c + d).', facts: () => [['size', `${M.BOX[0]} × ${M.BOX[1]}`], ['area', `${M.BOX[0] * M.BOX[1]}`]] },
  aCut: { text: 'What lies outside the parallelogram: four triangles and two squares, 7 square units in all.', facts: () => M.PIECES.map((p, k) => [`${p.kind === 'tri' ? 'triangle' : 'square'} ${k + 1}`, g(p.area)]) },
  cBox: { text: 'The box on A’s columns, with the third column replaced by a₃ + s·a₁. Leaning along an edge keeps the base and the height, so the volume.', facts: s => [['volume', vol(M.cofAt(P('cof', s)))]] },
  cBoxCols: { text: 'The columns; the third one slides parallel to the first.', facts: s => { const X = M.cofAt(P('cof', s)); return [['third column', `⟨${M.col(X, 2).map(v => g(v, 2)).join(', ')}⟩`]]; } },
  pGhost: { text: 'The parallelogram of [[3, 1], [1, 2]] before any column operation.', facts: () => [['area', '5']] },
  pPar: { text: 'The parallelogram of the matrix of the moment.', facts: s => { const X = M.propsAt(P('props', s)); return [['matrix', mstr(X)], ['det', g(M.det2(X), 2)], ['step', M.propsStage(P('props', s))]]; } },
  pCols: { text: 'First column ⟨3, 1⟩ fixed; the second sheared upright, then doubled.', facts: s => { const X = M.propsAt(P('props', s)); return [['column 2', `⟨${M.col(X, 1).map(v => g(v, 2)).join(', ')}⟩`]]; } },
  mUnit: { text: 'The unit square, area 1.', facts: () => [['area', '1']] },
  mSq: { text: 'The unit square under B, then under A as well. Its area is the product of the two stretch factors.', facts: s => [['area now', g(M.det2(M.prodAt(P('prod', s))), 2)], ['det B', `${M.det2(M.PB)}`], ['det AB', `${M.det2(M.PAB)}`]] },
  rGhost: { text: 'The flag before: reading left to right, pole on the left.', facts: () => [['det', '1']] },
  rFlag: { text: 'The flag under [[1 − 2t, 0], [0, 1]]. At t = ½ it is a line (det 0); at t = 1 it is a mirror image (det −1).', facts: s => [['det', g(M.det2(M.orientAt(P('orient', s))), 2)]] },
  rCols: { text: 'The first column runs from ⟨1, 0⟩ through ⟨0, 0⟩ to ⟨−1, 0⟩: the turn from it to the second column changes from counterclockwise to clockwise.', facts: s => [['column 1', `⟨${g(M.orientAt(P('orient', s))[0][0], 2)}, 0⟩`]] },
  kA: { text: 'The parallelogram on the columns of A, area det A = 5.', facts: () => [['a₁', '⟨2, 1⟩'], ['a₂', '⟨1, 3⟩'], ['area', `${M.CD}`]] },
  kB: { text: 'Its first side stretched to x₁a₁ = 2a₁, then slid along a₂ to b. Stretching doubled the area; sliding kept it.', facts: s => { const v = M.cramerSide(P('cramer', s)); return [['first side', `⟨${v.map(x => g(x, 2)).join(', ')}⟩`], ['area', g(M.det2([[v[0], M.CA[0][1]], [v[1], M.CA[1][1]]]), 2)]]; } },
  kb: { text: 'b = 2a₁ + a₂: the right side of the system.', facts: () => [['x₁', `${M.CX[0]}`], ['x₂', `${M.CX[1]}`]] },
  kCols: { text: 'a₂, the edge both parallelograms share.', facts: () => [['a₂', '⟨1, 3⟩']] },
};
