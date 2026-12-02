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
const fr = x => { for (const d of [1, 2, 3, 6]) { const k = Math.round(x * d); if (Math.abs(k / d - x) < 1e-9) return d === 1 ? `${k}` : String.raw`${k < 0 ? '-' : ''}\tfrac{${Math.abs(k)}}{${d}}`; } return n(x); };
const mf = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(fr).join(' & ')).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const A = M.A;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Eigenvalues and eigenvectors', sub: 'the directions a matrix only stretches',
    body: `
      <p class="lede">Send a vector <b>x</b> once round the unit circle and watch ${tex.inline(String.raw`A\mathbf{x}`)} for ${tex.inline(String.raw`A = ${mt(A)}`)}. The image runs round an ellipse, and almost always points in a different direction from <b>x</b>: the matrix turns it.</p>
      <p>Almost always. Along ${tex.inline(String.raw`\langle 1, 1\rangle`)}, ${tex.inline(String.raw`A\mathbf{x}`)} points the same way as <b>x</b>, five times as long; along ${tex.inline(String.raw`\langle 1, -2\rangle`)}, twice as long. Those directions are the matrix's <b>eigenvectors</b> (German <i>eigen</i>, "own"), and 5 and 2 are its <b>eigenvalues</b>.</p>
      <p>In those directions a complicated matrix acts like plain multiplication by a number. That makes powers easy, so eigenvalues decide where repeated processes end up: populations, vibrations, the weather, the ranking of web pages.</p>`,
    cam: cam('open', 12.5, { az: 4, dy: 0.2 }), lit: 'oX', look: {}, scene: 'open',
    fig: 'Ax lines up with x only on the blue lines',
  },
  {
    kicker: '5.1', title: 'Eigenvectors and eigenvalues', sub: 'Ax = λx',
    body: `
      <p class="lede">An <b>eigenvector</b> of an <i>n</i> × <i>n</i> matrix <i>A</i> is a <b>nonzero</b> vector <b>x</b> with ${tex.inline(String.raw`A\mathbf{x} = \lambda\mathbf{x}`)} for some scalar λ, which is then an <b>eigenvalue</b> of <i>A</i>. (The zero vector is excluded, since ${tex.inline(String.raw`A\mathbf{0} = \lambda\mathbf{0}`)} for every λ.)</p>
      <p>Checking is one multiplication:</p>
      <div class="eq">${tex(String.raw`${mt(A)}${cv(M.V1)} = ${cv(M.app(A, M.V1))} = ${M.L1}${cv(M.V1)}, \qquad ${mt(A)}${cv(M.V2)} = ${cv(M.app(A, M.V2))} = ${M.L2}${cv(M.V2)}`)}</div>
      <p>Finding the eigenvectors for a known λ is solving ${tex.inline(String.raw`(A - \lambda I)\mathbf{x} = \mathbf{0}`)}. For λ = 5, ${tex.inline(String.raw`A - 5I = ${mt(M.minusL(5))}`)}, whose rows both say ${tex.inline('x_1 = x_2')}. The solutions form the null space of ${tex.inline('A - \\lambda I')}, a subspace called the <b>eigenspace</b> for λ: here the line through ${tex.inline(String.raw`\langle 1, 1\rangle`)}.</p>
      <p>The figure carries twelve vectors from <b>x</b> toward <i>A</i><b>x</b>. Ten of them swing round as they grow; the four on the blue lines only stretch. And λ = 0 is an eigenvalue exactly when ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} has a nonzero solution, that is, when <i>A</i> is not invertible.</p>
      <p>Eigenvectors for different eigenvalues are always linearly independent. For a <b>triangular</b> matrix the eigenvalues are the diagonal entries.</p>`,
    cam: cam('eig', 12.5, { az: 4, dy: 0.2 }), lit: 'eVecs', look: {}, scene: 'eig',
    fig: 'Most vectors turn; eigenvectors only stretch',
  },
  {
    kicker: '5.2', title: 'The characteristic equation', sub: 'det(A − λI) = 0',
    body: `
      <p class="lede">λ is an eigenvalue exactly when ${tex.inline(String.raw`(A - \lambda I)\mathbf{x} = \mathbf{0}`)} has a nonzero solution, which happens exactly when ${tex.inline('A - \\lambda I')} is not invertible:</p>
      <div class="eq">${tex(String.raw`\det(A - \lambda I) = 0`)}</div>
      <p>This is the <b>characteristic equation</b>. For our matrix,</p>
      <div class="eq">${tex(String.raw`\det\begin{bmatrix} 4 - \lambda & 1 \\ 2 & 3 - \lambda \end{bmatrix} = (4 - \lambda)(3 - \lambda) - 2 = \lambda^2 - ${M.TR}\lambda + ${M.DET} = (\lambda - ${M.L2})(\lambda - ${M.L1})`)}</div>
      <p>so the eigenvalues are ${M.L2} and ${M.L1}. The figure slides λ from 0 to ${M.LMAX}. On the left, the columns of ${tex.inline('A - \\lambda I')} span a parallelogram of signed area ${tex.inline('p(\\lambda)')}; on the right, ${tex.inline('p(\\lambda)')} is graphed. At λ = ${M.L2} and λ = ${M.L1} the parallelogram collapses to a segment and the graph crosses zero.</p>
      <p>For a 2 × 2 matrix, ${tex.inline(String.raw`p(\lambda) = \lambda^2 - (\operatorname{tr} A)\lambda + \det A`)}, where the <b>trace</b> tr <i>A</i> is the sum of the diagonal: the eigenvalues add up to the trace (${M.L2} + ${M.L1} = ${M.TR}) and multiply to the determinant (${M.L2} × ${M.L1} = ${M.DET}). An <i>n</i> × <i>n</i> matrix has a polynomial of degree <i>n</i>, so at most <i>n</i> eigenvalues; a root that repeats counts with its <b>multiplicity</b>.</p>
      <p>Two matrices are <b>similar</b> if ${tex.inline('B = P^{-1}AP')} for some invertible <i>P</i>. Similar matrices have the same characteristic polynomial, so the same eigenvalues.</p>`,
    cam: cam('char', 20, { az: 3, dx: 0.35, dy: 0.2 }), lit: 'cPar', look: {}, scene: 'char',
    fig: 'The area det(A − λI) is 0 at λ = 2 and 5',
  },
  {
    kicker: '5.3', title: 'Diagonalization', sub: 'A = PDP⁻¹',
    body: `
      <p class="lede">If an <i>n</i> × <i>n</i> matrix has <i>n</i> independent eigenvectors, put them in the columns of <i>P</i> and the eigenvalues, in the same order, on the diagonal of <i>D</i>. Then ${tex.inline('AP = PD')}, column by column, so</p>
      <div class="eq">${tex(String.raw`A = PDP^{-1}: \quad ${mt(A)} = ${mt(M.P)}${mt(M.D)}${mf(M.PI)}`)}</div>
      <p>Read right to left: ${tex.inline('P^{-1}')} finds a vector's coordinates in the eigenvector basis, <i>D</i> stretches each coordinate by its eigenvalue, and <i>P</i> turns the result back into standard coordinates. In the figure, the cell on ${tex.inline(String.raw`\tfrac12\mathbf{v}_1`)} and ${tex.inline(String.raw`\tfrac12\mathbf{v}_2`)} is stretched ${M.L1} times one way and ${M.L2} times the other, and never sheared: in the eigenvector basis, <i>A</i> is diagonal.</p>
      <p>The payoff is powers. ${tex.inline('A^2 = PDP^{-1}PDP^{-1} = PD^2P^{-1}')}, and in general</p>
      <div class="eq">${tex(String.raw`A^k = PD^kP^{-1}, \qquad D^k = \begin{bmatrix} ${M.L1}^k & 0 \\ 0 & ${M.L2}^k \end{bmatrix}`)}</div>
      <p>so ${tex.inline('A^{10}')} costs two matrix products instead of nine. An <i>n</i> × <i>n</i> matrix with <i>n</i> distinct eigenvalues is always diagonalizable. One with repeated eigenvalues may not be: ${tex.inline(String.raw`\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}`)} has λ = 1 twice but only one independent eigenvector, so it cannot be diagonalized.</p>`,
    cam: cam('diag', 12, { az: 4, dy: 0.2 }), lit: 'dCell', look: {}, scene: 'diag',
    fig: 'In the eigenvector basis, A only stretches: 5 by 2',
  },
  {
    kicker: '5.4', title: 'Complex eigenvalues', sub: 'rotation, in disguise',
    body: `
      <p class="lede">A rotation of the plane leaves no direction alone, so it has no real eigenvectors. Its characteristic equation has complex roots instead. The typical case is</p>
      <div class="eq">${tex(String.raw`C = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}, \qquad \lambda = a \pm bi`)}</div>
      <p>since ${tex.inline(String.raw`\det(C - \lambda I) = (a - \lambda)^2 + b^2`)}, which is 0 when ${tex.inline(String.raw`a - \lambda = \pm bi`)}. Write ${tex.inline(String.raw`r = |\lambda| = \sqrt{a^2 + b^2}`)} and φ for the angle of the point (<i>a</i>, <i>b</i>): then <i>C</i> is a rotation by φ followed by scaling by <i>r</i>.</p>
      <p>The figure takes ${tex.inline(String.raw`C = ${mt(M.C)}`)}, with ${tex.inline(`\\lambda = ${M.CA} \\pm ${M.CB}i`)}, ${tex.inline(String.raw`r = \sqrt{0.89} \approx ${M.CR.toFixed(3)}`)} and ${tex.inline(String.raw`\varphi = \arctan(0.5/0.8) \approx ${M.CPHI.toFixed(0)}^\circ`)}. Starting from ${tex.inline(String.raw`\mathbf{x}_0 = ${cv(M.X0)}`)}, each step turns ${M.CPHI.toFixed(0)}° and shrinks by ${M.CR.toFixed(3)}: the points spiral into the origin. After ${M.STEPS} steps the length is ${tex.inline(String.raw`3(${M.CR.toFixed(3)})^{${M.STEPS}} \approx ${M.norm(M.ORBIT.at(-1)).toFixed(2)}`)}.</p>
      <p>That is the general picture for a real 2 × 2 matrix with complex eigenvalues: in a suitable basis it is a rotation-scaling. With ${tex.inline('|\\lambda| < 1')} its powers spiral in, with ${tex.inline('|\\lambda| > 1')} they spiral out, and with ${tex.inline('|\\lambda| = 1')} they go round forever on a closed curve. Complex eigenvalues of a real matrix always come in conjugate pairs.</p>`,
    cam: cam('cplx', 12, { az: 4, dy: 0.2 }), lit: 'xOrbit', look: {}, scene: 'cplx',
    fig: 'Turn 32°, shrink to 0.943: a spiral',
  },
  {
    kicker: '5.5', title: 'Discrete dynamical systems', sub: 'where repeated steps settle',
    body: `
      <p class="lede">A <b>discrete dynamical system</b> is ${tex.inline(String.raw`\mathbf{x}_{k+1} = A\mathbf{x}_k`)}: the state after each step is the matrix times the state before. If ${tex.inline(String.raw`\mathbf{x}_0 = c_1\mathbf{v}_1 + c_2\mathbf{v}_2`)} in an eigenvector basis, then</p>
      <div class="eq">${tex(String.raw`\mathbf{x}_k = c_1\lambda_1^k\mathbf{v}_1 + c_2\lambda_2^k\mathbf{v}_2`)}</div>
      <p>so in the long run the largest eigenvalue wins, and its eigenvector is the direction the system settles into.</p>
      <p>A <b>Markov chain</b> is the probability version. Say a sunny day is followed by sun with probability 0.9, and a rainy day by sun with probability 0.5 (hypothetical numbers). With state ${tex.inline(String.raw`\mathbf{x} = \langle \text{sunny}, \text{rainy}\rangle`)},</p>
      <div class="eq">${tex(String.raw`P = ${mt(M.MK)}, \qquad \mathbf{x}_{k+1} = P\mathbf{x}_k`)}</div>
      <p>Each column of a <b>stochastic matrix</b> like <i>P</i> is a probability vector, so λ = 1 is always an eigenvalue. Its eigenvector, scaled to sum to 1, is the <b>steady state</b>: ${tex.inline(String.raw`P\mathbf{q} = \mathbf{q}`)} gives ${tex.inline('0.1q_1 = 0.5q_2')}, so ${tex.inline(String.raw`\mathbf{q} = \langle \tfrac56, \tfrac16\rangle`)}. The other eigenvalue is ${tex.inline(`\\operatorname{tr} P - 1 = ${g(M.L_2)}`)}, so starting from a rainy day the gap to <b>q</b> shrinks by a factor 0.4 per day: ${tex.inline(String.raw`\langle 0, 1\rangle \to \langle 0.5, 0.5\rangle \to \langle 0.7, 0.3\rangle \to \langle 0.78, 0.22\rangle \to \cdots`)}. In the long run, 5 days in 6 are sunny, whatever today is.</p>
      <p>Google's original ranking of web pages, <b>PageRank</b> (Brin and Page, 1998), is the steady state of a Markov chain: an imaginary surfer who usually follows a random link from the current page and now and then jumps to a random page. A page's rank is the long-run share of time the surfer spends there.</p>`,
    cam: cam('markov', 13.5, { az: 4, dy: 0.2 }), lit: 'mNow', look: {}, scene: 'markov',
    fig: 'From a rainy day, the forecast settles on ⟨5/6, 1/6⟩',
  },
];

export const PLATES = {
  oCircle: { text: 'The unit circle (grey) and its image under A (red): an ellipse. Its long axis is not along either eigenvector.', facts: () => [['A', '[[4, 1], [2, 3]]']] },
  oEig: { text: 'The lines through ⟨1, 1⟩ and ⟨1, −2⟩. When x is on one of them, Ax is on it too.', facts: () => [['along ⟨1, 1⟩', 'Ax = 5x'], ['along ⟨1, −2⟩', 'Ax = 2x']] },
  oX: { text: 'x on the unit circle (ink) and Ax (red). The angle between them is 0 only on the eigen-directions.', facts: s => { const x = M.circ(P('open', s)); return [['x', ang(x)], ['Ax', ang(M.app(A, x))], ['turn', `${g(M.turn(x), 1)}°`]]; } },
  eLines: { text: 'The eigenspaces: Nul(A − 5I), the line through ⟨1, 1⟩, and Nul(A − 2I), the line through ⟨1, −2⟩.', facts: () => [['λ = 5', 'Span{⟨1, 1⟩}'], ['λ = 2', 'Span{⟨1, −2⟩}']] },
  eFan: { text: 'Twelve unit vectors, 30° apart, carried part way to Av and back. Off the eigen-lines, each one turns.', facts: s => [['matrix now', JSON.stringify(M.eigAt(P('eig', s)).map(r => r.map(x => +x.toFixed(2))))]] },
  eVecs: { text: 'Four unit eigenvectors, ±⟨1, 1⟩/√2 and ±⟨1, −2⟩/√5. They stay on their lines, stretched by 5 and by 2.', facts: () => [['λ₁', `${M.L1}`], ['λ₂', `${M.L2}`]] },
  cPar: { text: 'The parallelogram on the columns of A − λI = [[4 − λ, 1], [2, 3 − λ]]. Its signed area is (4 − λ)(3 − λ) − 2.', facts: s => { const l = M.lamAt(P('char', s)); return [['λ', g(l)], ['area', g(M.charP(l))]]; } },
  cGraph: { text: 'p(λ) = λ² − 7λ + 10 = (λ − 2)(λ − 5). Its roots are the eigenvalues.', facts: () => [['trace', `${M.TR}`], ['det', `${M.DET}`], ['roots', '2, 5']] },
  cLam: { text: 'The point (λ, p(λ)), with the roots marked in blue.', facts: s => { const l = M.lamAt(P('char', s)); return [['λ', g(l)], ['p(λ)', g(M.charP(l))]]; } },
  dLines: { text: 'The lines through v₁ = ⟨1, 1⟩ and v₂ = ⟨1, −2⟩: the columns of P.', facts: () => [['P', '[[1, 1], [1, −2]]']] },
  dCell: { text: 'The cell on ½v₁ and ½v₂ (grey) and its image under the matrix of the moment (red). It stretches along the lines and never shears.', facts: s => { const B = M.diagAt(P('diag', s)), r1 = M.app(B, M.V1)[0] / M.V1[0], r2 = M.app(B, M.V2)[0] / M.V2[0]; return [['stretch along v₁', g(r1)], ['stretch along v₂', g(r2)]]; } },
  dVecs: { text: 'v₁ and v₂, halved, carried by A: Av₁ = 5v₁, Av₂ = 2v₂.', facts: () => [['D', 'diag(5, 2)']] },
  xOrbit: { text: 'The orbit of x₀ = ⟨3, 0⟩ under C = [[0.8, −0.5], [0.5, 0.8]]: a spiral into the origin.', facts: s => { const k = M.orbitAt(P('cplx', s)); return [['step', `${k}`], ['length', g(M.norm(M.ORBIT[k]), 3)]]; } },
  xNow: { text: 'Cᵏx₀. Each step multiplies its length by |λ| = √0.89 ≈ 0.943 and turns it about 32°.', facts: s => { const k = M.orbitAt(P('cplx', s)); return [['k', `${k}`], ['Cᵏx₀', ang(M.ORBIT[k])]]; } },
  mLine: { text: 'Every probability vector ⟨sunny, rainy⟩, entries ≥ 0 adding to 1. P keeps the state on this segment.', facts: () => [['P', '[[0.9, 0.5], [0.1, 0.5]]']] },
  mSteady: { text: 'q = ⟨5/6, 1/6⟩: the eigenvector of P for λ = 1, scaled to sum to 1. Pq = q.', facts: () => [['q', '⟨0.833, 0.167⟩']] },
  mDays: { text: 'x₀ = ⟨0, 1⟩ (rain today) and the forecasts xₖ = Pᵏx₀ that follow.', facts: s => { const k = M.dayAt(P('markov', s)); return [['day', `${k}`], ['state', ang(M.STATES[k])]]; } },
  mNow: { text: 'Today’s forecast xₖ. Its distance to q is 0.4ᵏ times the first day’s.', facts: s => { const k = M.dayAt(P('markov', s)), x = M.STATES[k]; return [['day', `${k}`], ['P(sunny)', g(x[0], 3)], ['gap to q', g(M.norm(M.sub(x, M.Q)), 4)]]; } },
};
