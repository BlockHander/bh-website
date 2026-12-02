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
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const XS = M.DATA.map(p => p[0]), YS = M.DATA.map(p => p[1]);
const DA = XS.map(x => [1, x]);

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Orthogonality and least squares', sub: 'the closest point is the perpendicular one',
    body: `
      <p class="lede">Five measurements, ${M.DATA.map(p => `(${p[0]}, ${p[1]})`).join(', ')}, and no line passes through them all. In matrix form, the system for a line ${tex.inline('y = \\beta_0 + \\beta_1 x')} through every point has no solution. So what is the <i>best</i> line?</p>
      <p>The figure swings a trial line through the center of the data and draws what it misses at each point, the <b>residuals</b>. The standard answer, <b>least squares</b>, picks the line that makes the sum of the squared residuals smallest: here ${tex.inline(`y = ${M.B0} + ${M.B1}x`)}, with total squared error ${n(M.SSE)}.</p>
      <p>Behind it is one geometric fact. The closest point of a line or plane to a given point is found by dropping a <b>perpendicular</b>, and linear algebra can drop perpendiculars in any number of dimensions. Legendre published the method in 1805; Gauss had used it to predict where the lost dwarf planet Ceres would reappear, and it was found again at the end of 1801.</p>`,
    cam: cam('open', 13.5, { az: 4, dy: 0.2 }), lit: 'oRes', look: {}, scene: 'open',
    fig: 'The trial line, and what it misses',
  },
  {
    kicker: '6.1', title: 'Inner product, length and orthogonality', sub: 'u · v and the angle between',
    body: `
      <p class="lede">The <b>inner product</b> (dot product) of <b>u</b> and <b>v</b> in ${tex.inline('\\mathbb{R}^n')} is ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = \mathbf{u}^T\mathbf{v} = u_1v_1 + \cdots + u_nv_n`)}. It gives the <b>length</b> ${tex.inline(String.raw`\|\mathbf{v}\| = \sqrt{\mathbf{v} \cdot \mathbf{v}}`)}, the <b>distance</b> ${tex.inline(String.raw`\|\mathbf{u} - \mathbf{v}\|`)}, and the angle:</p>
      <div class="eq">${tex(String.raw`\mathbf{u} \cdot \mathbf{v} = \|\mathbf{u}\|\,\|\mathbf{v}\|\cos\theta`)}</div>
      <p>In the figure, ${tex.inline(String.raw`\mathbf{u} = ${cv(M.U)}`)} with ${tex.inline(String.raw`\|\mathbf{u}\| = \sqrt{10}`)}, and <b>v</b> of length ${M.VLEN} goes round. The product is positive while θ is acute, zero at a right angle, and negative past it. <b>u</b> and <b>v</b> are <b>orthogonal</b> when ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = 0`)}, as for ${tex.inline(String.raw`\langle -1, 3\rangle`)}: ${tex.inline('3(-1) + 1(3) = 0')}. Then the Pythagorean theorem holds: ${tex.inline(String.raw`\|\mathbf{u} + \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2`)}.</p>
      <p>Two inequalities follow from the angle formula: ${tex.inline(String.raw`|\mathbf{u} \cdot \mathbf{v}| \le \|\mathbf{u}\|\,\|\mathbf{v}\|`)} (Cauchy–Schwarz) and ${tex.inline(String.raw`\|\mathbf{u} + \mathbf{v}\| \le \|\mathbf{u}\| + \|\mathbf{v}\|`)} (the triangle inequality).</p>
      <p>The set of all vectors orthogonal to a subspace <i>W</i> is its <b>orthogonal complement</b> ${tex.inline('W^\\perp')}, also a subspace; in the figure, the grey line is the complement of Span{<b>u</b>}. Each equation of ${tex.inline('A\\mathbf{x} = \\mathbf{0}')} says a row of <i>A</i> is orthogonal to <b>x</b>, so</p>
      <div class="eq">${tex(String.raw`(\operatorname{Row} A)^\perp = \operatorname{Nul} A, \qquad (\operatorname{Col} A)^\perp = \operatorname{Nul} A^T`)}</div>
      <p>That is why, in chapter 4, the null line of a symmetric matrix stood perpendicular to its column space.</p>`,
    cam: cam('inner', 11, { az: 4, dy: 0.2 }), lit: 'iV', look: {}, scene: 'inner',
    fig: 'u · v changes sign at the right angle',
  },
  {
    kicker: '6.2', title: 'Orthogonal projection onto a line', sub: 'ŷ = (y · u / u · u) u',
    body: `
      <p class="lede">Given a nonzero <b>u</b>, any <b>y</b> splits into a piece along <b>u</b> and a piece orthogonal to it: ${tex.inline(String.raw`\mathbf{y} = \hat{\mathbf{y}} + \mathbf{z}`)}. Requiring ${tex.inline(String.raw`(\mathbf{y} - c\mathbf{u}) \cdot \mathbf{u} = 0`)} gives the multiple:</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \frac{\mathbf{y} \cdot \mathbf{u}}{\mathbf{u} \cdot \mathbf{u}}\,\mathbf{u}`)}</div>
      <p>For ${tex.inline(String.raw`\mathbf{y} = ${cv(M.PY)}`)} and ${tex.inline(String.raw`\mathbf{u} = ${cv(M.PU)}`)}: ${tex.inline(String.raw`\mathbf{y} \cdot \mathbf{u} = 5`)} and ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{u} = 5`)}, so ${tex.inline(String.raw`\hat{\mathbf{y}} = ${cv(M.PYH)}`)} and ${tex.inline(String.raw`\mathbf{z} = ${cv(M.PZ)}`)}. Check: ${tex.inline(String.raw`\mathbf{z} \cdot \mathbf{u} = -2 + 2 = 0`)}. The distance from <b>y</b> to the line is ${tex.inline(String.raw`\|\mathbf{z}\| = \sqrt5`)}.</p>
      <p>In the figure <b>y</b> wanders, and ŷ follows along the line so that the dashed <b>z</b> always meets it at a right angle.</p>
      <p>Projections are simplest with an <b>orthogonal basis</b>, a basis whose vectors are pairwise orthogonal. Then the weights of any <b>y</b> come straight from inner products, ${tex.inline(String.raw`c_j = \frac{\mathbf{y} \cdot \mathbf{u}_j}{\mathbf{u}_j \cdot \mathbf{u}_j}`)}, with no row reduction. If the vectors also have length 1 the basis is <b>orthonormal</b>, and a matrix <i>U</i> with orthonormal columns has ${tex.inline('U^TU = I')}: it preserves lengths and angles, ${tex.inline(String.raw`\|U\mathbf{x}\| = \|\mathbf{x}\|`)}. A square one is an <b>orthogonal matrix</b>, with ${tex.inline('U^{-1} = U^T')}.</p>`,
    cam: cam('pline', 10.5, { az: 4, dy: 0.2 }), lit: 'pHat', look: {}, scene: 'pline',
    fig: 'ŷ is where the perpendicular from y lands',
  },
  {
    kicker: '6.3', title: 'Orthogonal projections', sub: 'the best approximation in a subspace',
    body: `
      <p class="lede">The same works for any subspace <i>W</i> with an orthogonal basis ${tex.inline(String.raw`\{\mathbf{u}_1, \dots, \mathbf{u}_p\}`)}: project onto each basis vector and add.</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \operatorname{proj}_W \mathbf{y} = \frac{\mathbf{y} \cdot \mathbf{u}_1}{\mathbf{u}_1 \cdot \mathbf{u}_1}\mathbf{u}_1 + \cdots + \frac{\mathbf{y} \cdot \mathbf{u}_p}{\mathbf{u}_p \cdot \mathbf{u}_p}\mathbf{u}_p`)}</div>
      <p>The figure's plane is spanned by ${tex.inline(String.raw`\mathbf{u}_1 = ${cv(M.W1)}`)} and ${tex.inline(String.raw`\mathbf{u}_2 = ${cv(M.W2)}`)}, which are orthogonal (${tex.inline('-4 + 5 - 1 = 0')}). For ${tex.inline(String.raw`\mathbf{y} = ${cv(M.WY)}`)},</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \frac{9}{30}\mathbf{u}_1 + \frac{3}{6}\mathbf{u}_2 = ${cv(M.WYH)}, \qquad \mathbf{z} = \mathbf{y} - \hat{\mathbf{y}} = ${cv(M.WZ)}`)}</div>
      <p>and <b>z</b> is orthogonal to both ${tex.inline('\\mathbf{u}_1')} and ${tex.inline('\\mathbf{u}_2')}, so to the whole plane.</p>
      <p><b>The best approximation theorem.</b> ŷ is the point of <i>W</i> closest to <b>y</b>: ${tex.inline(String.raw`\|\mathbf{y} - \hat{\mathbf{y}}\| < \|\mathbf{y} - \mathbf{v}\|`)} for every other <b>v</b> in <i>W</i>. The reason is Pythagoras: ${tex.inline(String.raw`\mathbf{y} - \mathbf{v} = (\mathbf{y} - \hat{\mathbf{y}}) + (\hat{\mathbf{y}} - \mathbf{v})`)}, a sum of two orthogonal pieces, so its squared length is the sum of theirs. Here the distance from <b>y</b> to the plane is ${tex.inline(String.raw`\|\mathbf{z}\| = \sqrt{9.8} \approx ${M.norm(M.WZ).toFixed(2)}`)}.</p>
      <p>With an orthonormal basis as the columns of <i>U</i>, the formula becomes ${tex.inline(String.raw`\operatorname{proj}_W \mathbf{y} = UU^T\mathbf{y}`)}.</p>`,
    cam: cam('pplane', 11, { az: -30, el: 38, dy: 0.3 }), lit: 'wHat', look: {}, scene: 'pplane',
    fig: 'y, its shadow ŷ in the plane, and z standing straight up',
  },
  {
    kicker: '6.4', title: 'The Gram–Schmidt process', sub: 'making a basis orthogonal',
    body: `
      <p class="lede">Any basis can be made orthogonal: keep the first vector, then take from each later vector its projection onto the ones already built. For ${tex.inline(String.raw`\mathbf{x}_1 = ${cv(M.X1)}`)} and ${tex.inline(String.raw`\mathbf{x}_2 = ${cv(M.X2)}`)}:</p>
      <div class="eq">${tex(String.raw`\mathbf{v}_1 = \mathbf{x}_1, \qquad \mathbf{v}_2 = \mathbf{x}_2 - \frac{\mathbf{x}_2 \cdot \mathbf{v}_1}{\mathbf{v}_1 \cdot \mathbf{v}_1}\mathbf{v}_1 = ${cv(M.X2)} - \frac{4}{5}${cv(M.X1)} = ${cv(M.GV2)}`)}</div>
      <p>Check: ${tex.inline(String.raw`\mathbf{v}_1 \cdot \mathbf{v}_2 = -1.2 + 1.2 = 0`)}. In the figure, ${tex.inline('\\mathbf{x}_2')} sheds its shadow on ${tex.inline('\\mathbf{x}_1')} and stands up at a right angle. The span never changes: ${tex.inline('\\mathbf{v}_2')} is a combination of ${tex.inline('\\mathbf{x}_1')} and ${tex.inline('\\mathbf{x}_2')}.</p>
      <p>With more vectors, each new ${tex.inline('\\mathbf{v}_k')} subtracts its projection onto every earlier ${tex.inline('\\mathbf{v}_j')}. Dividing each by its length gives an orthonormal basis: here ${tex.inline(String.raw`\mathbf{q}_1 = \tfrac{1}{\sqrt5}${cv(M.X1)}`)} and ${tex.inline(String.raw`\mathbf{q}_2 = \tfrac{1}{\sqrt5}${cv([-1, 2])}`)}.</p>
      <p><b>QR factorization.</b> Recording the process as matrices gives ${tex.inline('A = QR')}, with <i>Q</i>'s columns orthonormal and <i>R</i> upper triangular, ${tex.inline('R = Q^TA')}:</p>
      <div class="eq">${tex(String.raw`${mt([M.X1, M.X2].map((_, i) => [M.X1[i], M.X2[i]]))} = \begin{bmatrix} \frac{2}{\sqrt5} & -\frac{1}{\sqrt5} \\ \frac{1}{\sqrt5} & \frac{2}{\sqrt5} \end{bmatrix}\begin{bmatrix} \sqrt5 & \frac{4}{\sqrt5} \\ 0 & \frac{3}{\sqrt5} \end{bmatrix}`)}</div>
      <p>Computers use QR to solve least-squares problems and to find eigenvalues.</p>`,
    cam: cam('gram', 10, { az: 4, dy: 0.2 }), lit: 'gV2', look: {}, scene: 'gram',
    fig: 'x₂ loses its shadow on x₁ and stands at a right angle',
  },
  {
    kicker: '6.5', title: 'Least squares', sub: 'the normal equations A<sup>T</sup>Ax̂ = A<sup>T</sup>b',
    body: `
      <p class="lede">When ${tex.inline('A\\mathbf{x} = \\mathbf{b}')} has no solution, the next best thing is an ${tex.inline('\\hat{\\mathbf{x}}')} that makes ${tex.inline('A\\hat{\\mathbf{x}}')} as close to <b>b</b> as possible: a <b>least-squares solution</b>. ${tex.inline('A\\hat{\\mathbf{x}}')} ranges over Col <i>A</i>, so by 6.3 the closest one is the projection of <b>b</b>, and the error ${tex.inline(String.raw`\mathbf{b} - A\hat{\mathbf{x}}`)} is orthogonal to every column of <i>A</i>. That says ${tex.inline(String.raw`A^T(\mathbf{b} - A\hat{\mathbf{x}}) = \mathbf{0}`)}:</p>
      <div class="eq">${tex(String.raw`A^TA\hat{\mathbf{x}} = A^T\mathbf{b}`)}</div>
      <p>These are the <b>normal equations</b>. For a line ${tex.inline('y = \\beta_0 + \\beta_1x')} through the opener's (hypothetical) data, <i>A</i> has a column of 1s and a column of <i>x</i>-values:</p>
      <div class="eq">${tex(String.raw`A = ${mt(DA)}, \quad \mathbf{y} = ${cv(YS)}, \quad A^TA = ${mt(M.ATA)}, \quad A^T\mathbf{y} = ${cv(M.ATY)}`)}</div>
      <p>Solving ${tex.inline(String.raw`${mt(M.ATA)}\boldsymbol\beta = ${cv(M.ATY)}`)} gives ${tex.inline(`\\beta_0 = ${M.B0},\\ \\beta_1 = ${M.B1}`)}: the line ${tex.inline(`y = ${M.B0} + ${M.B1}x`)}. Its residuals are −0.4, 0.8, −1, 1.2 and −0.6; their squares add up to ${n(M.SSE)}.</p>
      <p>The figure draws each squared residual as a real square. As the trial line swings, the total area grows on either side of the blue line and is smallest on it. The same normal equations fit parabolas, planes and any model that is linear in its unknown coefficients.</p>`,
    cam: cam('lsq', 13.5, { az: 4, dy: 0.2 }), lit: 'lSq', look: {}, scene: 'lsq',
    fig: 'The squares are smallest on the least-squares line',
  },
  {
    kicker: '6.6', title: 'Symmetric matrices and the SVD', sub: 'every matrix, a rotation, a stretch and a rotation',
    body: `
      <p class="lede">A <b>symmetric</b> matrix (${tex.inline('A^T = A')}) has the best eigenvectors possible. <b>The spectral theorem</b>: its eigenvalues are real, eigenvectors for different eigenvalues are orthogonal, and it can be written ${tex.inline('A = PDP^T')} with <i>P</i> orthogonal. It stretches space along perpendicular axes.</p>
      <p>Any matrix, square or not, gets the same treatment through the symmetric matrix ${tex.inline('A^TA')}. For ${tex.inline(String.raw`A = ${mt(M.SA)}`)},</p>
      <div class="eq">${tex(String.raw`A^TA = ${mt(M.SATA)}, \quad \text{eigenvalues } 45 \text{ and } 5, \quad \mathbf{v}_1 = \tfrac{1}{\sqrt2}${cv([1, 1])},\ \mathbf{v}_2 = \tfrac{1}{\sqrt2}${cv([1, -1])}`)}</div>
      <p>The <b>singular values</b> are the square roots, ${tex.inline(String.raw`\sigma_1 = \sqrt{45} = 3\sqrt5 \approx ${M.SIG[0].toFixed(2)}`)} and ${tex.inline(String.raw`\sigma_2 = \sqrt5 \approx ${M.SIG[1].toFixed(2)}`)}. The perpendicular ${tex.inline('\\mathbf{v}_1, \\mathbf{v}_2')} land on perpendicular vectors ${tex.inline(String.raw`A\mathbf{v}_i = \sigma_i\mathbf{u}_i`)}, with ${tex.inline(String.raw`\mathbf{u}_1 = \tfrac{1}{\sqrt{10}}${cv([1, 3])}`)} and ${tex.inline(String.raw`\mathbf{u}_2 = \tfrac{1}{\sqrt{10}}${cv([3, -1])}`)}: the axes of the ellipse in the figure. That is the <b>singular value decomposition</b>:</p>
      <div class="eq">${tex(String.raw`A = U\Sigma V^T, \qquad \Sigma = \begin{bmatrix} 3\sqrt5 & 0 \\ 0 & \sqrt5 \end{bmatrix}`)}</div>
      <p>Read right to left: ${tex.inline('V^T')} turns, Σ stretches along the axes, <i>U</i> turns again. Every <i>m</i> × <i>n</i> matrix has an SVD. Keeping only the largest singular values gives the best low-rank approximation of a matrix, which is how the SVD compresses images and finds the main directions in data (principal component analysis).</p>`,
    cam: cam('svd', 13.5, { az: 4, dy: 0.2 }), lit: 'vAxes', look: {}, scene: 'svd',
    fig: 'The circle’s perpendicular v₁, v₂ land on the ellipse’s axes',
  },
];

export const PLATES = {
  oData: { text: 'Five points, hypothetical data. A line through all of them would solve an inconsistent system.', facts: () => [['x̄, ȳ', `${M.XBAR}, ${M.YBAR}`]] },
  oLine: { text: 'A trial line through (2, 3), its slope swinging about 0.8, the least-squares slope.', facts: s => { const [b0, b1] = M.trial(P('open', s)); return [['line', `y = ${g(b0)} + ${g(b1)}x`], ['sum of squares', g(M.sse(b0, b1))]]; } },
  oRes: { text: 'The residuals, yᵢ − ŷᵢ. Least squares minimizes the sum of their squares, 3.6 at best.', facts: s => { const [b0, b1] = M.trial(P('open', s)); return [['sum of squares', g(M.sse(b0, b1))], ['least possible', g(M.SSE)]]; } },
  iPerp: { text: 'Span{u}⊥: every v with u · v = 0, the line through ⟨−1, 3⟩.', facts: () => [['u · ⟨−1, 3⟩', '0']] },
  iU: { text: 'u = ⟨3, 1⟩.', facts: () => [['‖u‖', '√10 ≈ 3.16']] },
  iV: { text: 'v, length 2, turning. u · v = ‖u‖‖v‖cos θ: positive for acute θ, 0 at 90°, negative beyond.', facts: s => { const v = M.vAt(P('inner', s)); return [['v', ang(v)], ['u · v', g(M.dot(M.U, v))], ['θ', `${g(M.angleDeg(M.U, v), 1)}°`]]; } },
  pLine: { text: 'The line L spanned by u = ⟨2, 1⟩.', facts: () => [['u · u', '5']] },
  pY: { text: 'y, wandering about ⟨1, 3⟩.', facts: s => [['y', ang(M.yAt(P('pline', s)))]] },
  pHat: { text: 'ŷ = (y · u / u · u) u: the point of L closest to y.', facts: s => { const y = M.yAt(P('pline', s)); return [['y · u', g(M.dot(y, M.PU))], ['ŷ', ang(M.proj(y, M.PU))]]; } },
  pZ: { text: 'z = y − ŷ, the part of y orthogonal to L. Its length is the distance from y to L.', facts: s => { const y = M.yAt(P('pline', s)), z = M.sub(y, M.proj(y, M.PU)); return [['z', ang(z)], ['z · u', g(M.dot(z, M.PU))], ['‖z‖', g(M.norm(z))]]; } },
  wPlane: { text: 'The plane W spanned by the orthogonal vectors u₁ = ⟨2, 5, −1⟩ and u₂ = ⟨−2, 1, 1⟩ (drawn shortened).', facts: () => [['u₁ · u₂', '0']] },
  wY: { text: 'y, moving up and down through ⟨1, 2, 3⟩ perpendicular to the plane. Its shadow ŷ stays put.', facts: s => [['y', ang(M.wyAt(P('pplane', s)))]] },
  wHat: { text: 'ŷ = (9/30)u₁ + (3/6)u₂ = ⟨−0.4, 2, 0.2⟩, the point of W closest to y.', facts: () => [['ŷ', ang(M.WYH)]] },
  wZ: { text: 'z = y − ŷ, orthogonal to u₁ and to u₂. At y = ⟨1, 2, 3⟩ it is ⟨1.4, 0, 2.8⟩, length √9.8.', facts: s => { const y = M.wyAt(P('pplane', s)), z = M.sub(y, M.WYH); return [['z · u₁', g(M.dot(z, M.W1))], ['z · u₂', g(M.dot(z, M.W2))], ['‖z‖', g(M.norm(z))]]; } },
  gLine: { text: 'x₁ = ⟨2, 1⟩, kept as v₁, and the line it spans.', facts: () => [['v₁', '⟨2, 1⟩']] },
  gX2: { text: 'x₂ = ⟨1, 2⟩, at about 37° to x₁.', facts: () => [['x₁ · x₂', '4']] },
  gShadow: { text: 'The projection of x₂ on x₁: (4/5)x₁ = ⟨1.6, 0.8⟩.', facts: () => [['coefficient', '4/5']] },
  gV2: { text: 'x₂ minus (part of) its shadow. With all of it removed, v₂ = ⟨−0.6, 1.2⟩, orthogonal to v₁.', facts: s => { const v = M.gramAt(P('gram', s)); return [['v₂', ang(v)], ['v₁ · v₂', g(M.dot(M.X1, v))]]; } },
  lData: { text: 'The five data points.', facts: () => [['n', '5']] },
  lBest: { text: 'ŷ = 1.4 + 0.8x, from A<sup>T</sup>Aβ = A<sup>T</sup>y.', facts: () => [['β₀', `${M.B0}`], ['β₁', `${M.B1}`], ['sum of squares', g(M.SSE)]] },
  lTrial: { text: 'A trial line through (2, 3).', facts: s => { const [b0, b1] = M.trial(P('lsq', s)); return [['slope', g(b1)]]; } },
  lSq: { text: 'Each residual drawn as a square. Their total area is the sum of squared residuals.', facts: s => { const [b0, b1] = M.trial(P('lsq', s)); return [['total area', g(M.sse(b0, b1))], ['least possible', g(M.SSE)]]; } },
  vCircle: { text: 'The unit circle (grey) and its image (red) under the matrix of the moment, from I to A = [[3, 0], [4, 5]].', facts: s => { const B = M.svdAt(P('svd', s)); return [['matrix', JSON.stringify(B.map(r => r.map(x => +x.toFixed(2))))]]; } },
  vAxes: { text: 'The images of v₁ = ⟨1, 1⟩/√2 and v₂ = ⟨1, −1⟩/√2. At full strength they are σ₁u₁ and σ₂u₂: perpendicular, the ellipse’s axes.', facts: s => { const B = M.svdAt(P('svd', s)), p = M.app(B, M.SV[0]), q = M.app(B, M.SV[1]); return [['‖Av₁‖', g(M.norm(p))], ['‖Av₂‖', g(M.norm(q))], ['Av₁ · Av₂', g(M.dot(p, q))]]; } },
};
