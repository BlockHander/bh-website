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
    kicker: "第 5 章", title: "特征值与特征向量", sub: "矩阵只拉伸不转向的方向",
    body: `
      <p class="lede">让向量 <b>x</b> 绕单位圆转一圈,观察 ${tex.inline(String.raw`A\mathbf{x}`)}(取 ${tex.inline(String.raw`A = ${mt(A)}`)})。像沿着一个椭圆转动,而且几乎总是指向与 <b>x</b> 不同的方向:矩阵把它转了向。</p>
      <p>几乎总是如此。沿着 ${tex.inline(String.raw`\langle 1, 1\rangle`)},${tex.inline(String.raw`A\mathbf{x}`)} 与 <b>x</b> 指向同一方向,长度是它的五倍;沿着 ${tex.inline(String.raw`\langle 1, -2\rangle`)},长度是它的两倍。这些方向就是矩阵的<b>特征向量</b>(德语 <i>eigen</i> 的意思是"自己的"),而 5 和 2 就是它的<b>特征值</b>。</p>
      <p>在这些方向上,复杂的矩阵就像单纯乘一个数。这使得求幂变得容易,所以特征值决定了重复过程最终走向哪里:种群数量、振动、天气、网页排名。</p>`,
    cam: cam('open', 12.5, { az: 4, dy: 0.2 }), lit: 'oX', look: {}, scene: 'open',
    fig: "只有在蓝色直线上,Ax 才与 x 共线",
  },
  {
    kicker: '5.1', title: "特征向量与特征值", sub: "Ax = λx",
    body: `
      <p class="lede"><i>n</i> × <i>n</i> 矩阵 <i>A</i> 的<b>特征向量</b>是满足 ${tex.inline(String.raw`A\mathbf{x} = \lambda\mathbf{x}`)} 的<b>非零</b>向量 <b>x</b>,其中 λ 是某个标量,这个 λ 就是 <i>A</i> 的<b>特征值</b>。(零向量被排除在外,因为对每个 λ 都有 ${tex.inline(String.raw`A\mathbf{0} = \lambda\mathbf{0}`)}。)</p>
      <p>验证只需做一次乘法:</p>
      <div class="eq">${tex(String.raw`${mt(A)}${cv(M.V1)} = ${cv(M.app(A, M.V1))} = ${M.L1}${cv(M.V1)}, \qquad ${mt(A)}${cv(M.V2)} = ${cv(M.app(A, M.V2))} = ${M.L2}${cv(M.V2)}`)}</div>
      <p>对已知的 λ 求特征向量,就是解 ${tex.inline(String.raw`(A - \lambda I)\mathbf{x} = \mathbf{0}`)}。当 λ = 5 时,${tex.inline(String.raw`A - 5I = ${mt(M.minusL(5))}`)},它的两行说的都是 ${tex.inline("x_1 = x_2")}。解构成 ${tex.inline("A - \\lambda I")} 的零空间,是一个子空间,称为 λ 的<b>特征空间</b>:这里就是过 ${tex.inline(String.raw`\langle 1, 1\rangle`)} 的那条直线。</p>
      <p>图中有十二个向量,从 <b>x</b> 被带向 <i>A</i><b>x</b>。其中十个一边变长一边转向;蓝线上的那四个只是被拉伸。λ = 0 是特征值,当且仅当 ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} 有非零解,也就是当 <i>A</i> 不可逆时。</p>
      <p>属于不同特征值的特征向量总是线性无关的。对于<b>三角</b>矩阵,特征值就是对角线上的元素。</p>`,
    cam: cam('eig', 12.5, { az: 4, dy: 0.2 }), lit: 'eVecs', look: {}, scene: 'eig',
    fig: "大多数向量会转向;特征向量只被拉伸",
  },
  {
    kicker: '5.2', title: "特征方程", sub: "det(A − λI) = 0",
    body: `
      <p class="lede">λ 是特征值,当且仅当 ${tex.inline(String.raw`(A - \lambda I)\mathbf{x} = \mathbf{0}`)} 有非零解,而这当且仅当 ${tex.inline("A - \\lambda I")} 不可逆时才会发生:</p>
      <div class="eq">${tex(String.raw`\det(A - \lambda I) = 0`)}</div>
      <p>这就是<b>特征方程</b>。对我们的矩阵,</p>
      <div class="eq">${tex(String.raw`\det\begin{bmatrix} 4 - \lambda & 1 \\ 2 & 3 - \lambda \end{bmatrix} = (4 - \lambda)(3 - \lambda) - 2 = \lambda^2 - ${M.TR}\lambda + ${M.DET} = (\lambda - ${M.L2})(\lambda - ${M.L1})`)}</div>
      <p>所以特征值是 ${M.L2} 和 ${M.L1}。图中让 λ 从 0 滑到 ${M.LMAX}。左边,${tex.inline("A - \\lambda I")} 的两列张成一个带符号面积为 ${tex.inline('p(\\lambda)')} 的平行四边形;右边画出的是 ${tex.inline('p(\\lambda)')}。在 λ = ${M.L2} 和 λ = ${M.L1} 时,平行四边形塌缩成一条线段,图像穿过零点。</p>
      <p>对 2 × 2 矩阵,${tex.inline(String.raw`p(\lambda) = \lambda^2 - (\operatorname{tr} A)\lambda + \det A`)},其中<b>迹</b> tr <i>A</i> 是对角线元素之和:特征值之和等于迹(${M.L2} + ${M.L1} = ${M.TR}),特征值之积等于行列式(${M.L2} × ${M.L1} = ${M.DET})。<i>n</i> × <i>n</i> 矩阵的特征多项式是 <i>n</i> 次的,所以至多有 <i>n</i> 个特征值;重根按其<b>重数</b>计算。</p>
      <p>如果对某个可逆矩阵 <i>P</i> 有 ${tex.inline("B = P^{-1}AP")},就说两个矩阵<b>相似</b>。相似矩阵有相同的特征多项式,因而有相同的特征值。</p>`,
    cam: cam('char', 20, { az: 3, dx: 0.35, dy: 0.2 }), lit: 'cPar', look: {}, scene: 'char',
    fig: "面积 det(A − λI) 在 λ = 2 和 5 时为 0",
  },
  {
    kicker: '5.3', title: "对角化", sub: "A = PDP⁻¹",
    body: `
      <p class="lede">如果 <i>n</i> × <i>n</i> 矩阵有 <i>n</i> 个线性无关的特征向量,就把它们放在 <i>P</i> 的各列,把特征值按相同的顺序放在 <i>D</i> 的对角线上。那么逐列看有 ${tex.inline("AP = PD")},所以</p>
      <div class="eq">${tex(String.raw`A = PDP^{-1}: \quad ${mt(A)} = ${mt(M.P)}${mt(M.D)}${mf(M.PI)}`)}</div>
      <p>从右往左读:${tex.inline('P^{-1}')} 求出向量在特征向量基下的坐标,<i>D</i> 把每个坐标按各自的特征值拉伸,<i>P</i> 再把结果变回标准坐标。图中,以 ${tex.inline(String.raw`\tfrac12\mathbf{v}_1`)} 和 ${tex.inline(String.raw`\tfrac12\mathbf{v}_2`)} 为边的单元格,沿一个方向被拉伸为 ${M.L1} 倍,沿另一个方向被拉伸为 ${M.L2} 倍,而且没有被剪切:在特征向量基下,<i>A</i> 是对角的。</p>
      <p>好处是求幂。${tex.inline("A^2 = PDP^{-1}PDP^{-1} = PD^2P^{-1}")},一般地,</p>
      <div class="eq">${tex(String.raw`A^k = PD^kP^{-1}, \qquad D^k = \begin{bmatrix} ${M.L1}^k & 0 \\ 0 & ${M.L2}^k \end{bmatrix}`)}</div>
      <p>所以 ${tex.inline('A^{10}')} 只需两次矩阵乘法,而不是九次。有 <i>n</i> 个互不相同特征值的 <i>n</i> × <i>n</i> 矩阵总是可对角化的。有重特征值的矩阵则未必:${tex.inline(String.raw`\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}`)} 的特征值 λ = 1 出现两次,但只有一个线性无关的特征向量,所以它不能对角化。</p>`,
    cam: cam('diag', 12, { az: 4, dy: 0.2 }), lit: 'dCell', look: {}, scene: 'diag',
    fig: "在特征向量基下,A 只是拉伸:一个方向 5 倍,另一个方向 2 倍",
  },
  {
    kicker: '5.4', title: "复特征值", sub: "伪装起来的旋转",
    body: `
      <p class="lede">平面上的旋转不会让任何方向保持不变,所以它没有实特征向量。它的特征方程有的是复根。典型的情形是</p>
      <div class="eq">${tex(String.raw`C = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}, \qquad \lambda = a \pm bi`)}</div>
      <p>因为 ${tex.inline(String.raw`\det(C - \lambda I) = (a - \lambda)^2 + b^2`)},当 ${tex.inline(String.raw`a - \lambda = \pm bi`)} 时它为 0。记 ${tex.inline(String.raw`r = |\lambda| = \sqrt{a^2 + b^2}`)},并用 φ 表示点 (<i>a</i>, <i>b</i>) 的角:那么 <i>C</i> 就是先旋转 φ,再按 <i>r</i> 缩放。</p>
      <p>图中取 ${tex.inline(String.raw`C = ${mt(M.C)}`)},其中 ${tex.inline(`\\lambda = ${M.CA} \\pm ${M.CB}i`)}、${tex.inline(String.raw`r = \sqrt{0.89} \approx ${M.CR.toFixed(3)}`)}、${tex.inline(String.raw`\varphi = \arctan(0.5/0.8) \approx ${M.CPHI.toFixed(0)}^\circ`)}。从 ${tex.inline(String.raw`\mathbf{x}_0 = ${cv(M.X0)}`)} 出发,每一步转 ${M.CPHI.toFixed(0)}°,并缩小为原来的 ${M.CR.toFixed(3)}:各点螺旋式地转向原点。经过 ${M.STEPS} 步后长度是 ${tex.inline(String.raw`3(${M.CR.toFixed(3)})^{${M.STEPS}} \approx ${M.norm(M.ORBIT.at(-1)).toFixed(2)}`)}。</p>
      <p>这就是有复特征值的实 2 × 2 矩阵的一般图景:在适当的基下,它是旋转加缩放。当 ${tex.inline("|\\lambda| < 1")} 时,它的幂向内盘旋;当 ${tex.inline("|\\lambda| > 1")} 时,向外盘旋;当 ${tex.inline("|\\lambda| = 1")} 时,在一条封闭曲线上永远转下去。实矩阵的复特征值总是成共轭对出现。</p>`,
    cam: cam('cplx', 12, { az: 4, dy: 0.2 }), lit: 'xOrbit', look: {}, scene: 'cplx',
    fig: "转 32°,缩小到 0.943:螺旋",
  },
  {
    kicker: '5.5', title: "离散动力系统", sub: "重复的步骤最终稳定在哪里",
    body: `
      <p class="lede"><b>离散动力系统</b>就是 ${tex.inline(String.raw`\mathbf{x}_{k+1} = A\mathbf{x}_k`)}:每一步之后的状态等于矩阵乘以之前的状态。如果在特征向量基下 ${tex.inline(String.raw`\mathbf{x}_0 = c_1\mathbf{v}_1 + c_2\mathbf{v}_2`)},那么</p>
      <div class="eq">${tex(String.raw`\mathbf{x}_k = c_1\lambda_1^k\mathbf{v}_1 + c_2\lambda_2^k\mathbf{v}_2`)}</div>
      <p>所以长期来看,最大的特征值占上风,它的特征向量就是系统最终稳定到的方向。</p>
      <p><b>马尔可夫链</b>是它的概率版本。设晴天之后仍是晴天的概率是 0.9,雨天之后转晴的概率是 0.5(假设的数字)。取状态 ${tex.inline(String.raw`\mathbf{x} = \langle \text{sunny}, \text{rainy}\rangle`)},</p>
      <div class="eq">${tex(String.raw`P = ${mt(M.MK)}, \qquad \mathbf{x}_{k+1} = P\mathbf{x}_k`)}</div>
      <p>像 <i>P</i> 这样的<b>随机矩阵</b>(转移矩阵)的每一列都是概率向量,所以 λ = 1 总是特征值。把它的特征向量标度成分量之和为 1,就是<b>稳态</b>:${tex.inline(String.raw`P\mathbf{q} = \mathbf{q}`)} 给出 ${tex.inline("0.1q_1 = 0.5q_2")},所以 ${tex.inline(String.raw`\mathbf{q} = \langle \tfrac56, \tfrac16\rangle`)}。另一个特征值是 ${tex.inline(`\\operatorname{tr} P - 1 = ${g(M.L_2)}`)},所以从雨天出发,与 <b>q</b> 的差距每天缩小为原来的 0.4 倍:${tex.inline(String.raw`\langle 0, 1\rangle \to \langle 0.5, 0.5\rangle \to \langle 0.7, 0.3\rangle \to \langle 0.78, 0.22\rangle \to \cdots`)}。长期来看,每 6 天中有 5 天是晴天,不管今天天气如何。</p>
      <p>谷歌最初的网页排名算法 <b>PageRank</b>(Brin 和 Page,1998)就是一条马尔可夫链的稳态:想象一位上网者,通常沿当前页面上的随机链接前进,偶尔跳到一个随机页面。一个页面的排名就是这位上网者长期停留在它上面的时间所占的比例。</p>`,
    cam: cam('markov', 13.5, { az: 4, dy: 0.2 }), lit: 'mNow', look: {}, scene: 'markov',
    fig: "从雨天出发,预测稳定在 ⟨5/6, 1/6⟩",
  },
];

export const PLATES = {
  oCircle: { text: "单位圆(灰色)和它在 A 下的像(红色):一个椭圆。它的长轴不沿任何一个特征向量。", facts: () => [['A', '[[4, 1], [2, 3]]']] },
  oEig: { text: "过 ⟨1, 1⟩ 和 ⟨1, −2⟩ 的直线。当 x 在其中一条直线上时,Ax 也在这条直线上。", facts: () => [["沿 ⟨1, 1⟩", "Ax = 5x"], ["沿 ⟨1, −2⟩", "Ax = 2x"]] },
  oX: { text: "单位圆上的 x(黑色)和 Ax(红色)。只有在特征方向上,它们之间的夹角才是 0。", facts: s => { const x = M.circ(P('open', s)); return [['x', ang(x)], ["Ax", ang(M.app(A, x))], ['turn', `${g(M.turn(x), 1)}°`]]; } },
  eLines: { text: "特征空间:Nul(A − 5I),即过 ⟨1, 1⟩ 的直线,以及 Nul(A − 2I),即过 ⟨1, −2⟩ 的直线。", facts: () => [["λ = 5", "Span{⟨1, 1⟩}"], ["λ = 2", "Span{⟨1, −2⟩}"]] },
  eFan: { text: "十二个单位向量,彼此相隔 30°,被带到 Av 的一部分位置再回来。不在特征直线上的,每一个都会转向。", facts: s => [["当前矩阵", JSON.stringify(M.eigAt(P('eig', s)).map(r => r.map(x => +x.toFixed(2))))]] },
  eVecs: { text: "四个单位特征向量,±⟨1, 1⟩/√2 和 ±⟨1, −2⟩/√5。它们留在各自的直线上,被拉伸为 5 倍和 2 倍。", facts: () => [['λ₁', `${M.L1}`], ['λ₂', `${M.L2}`]] },
  cPar: { text: "以 A − λI = [[4 − λ, 1], [2, 3 − λ]] 的两列为边的平行四边形。它的带符号面积是 (4 − λ)(3 − λ) − 2。", facts: s => { const l = M.lamAt(P('char', s)); return [['λ', g(l)], ['area', g(M.charP(l))]]; } },
  cGraph: { text: "p(λ) = λ² − 7λ + 10 = (λ − 2)(λ − 5)。它的根就是特征值。", facts: () => [['trace', `${M.TR}`], ['det', `${M.DET}`], ['roots', '2, 5']] },
  cLam: { text: "点 (λ, p(λ)),根用蓝色标出。", facts: s => { const l = M.lamAt(P('char', s)); return [['λ', g(l)], ['p(λ)', g(M.charP(l))]]; } },
  dLines: { text: "过 v₁ = ⟨1, 1⟩ 和 v₂ = ⟨1, −2⟩ 的直线:P 的各列。", facts: () => [['P', '[[1, 1], [1, −2]]']] },
  dCell: { text: "以 ½v₁ 和 ½v₂ 为边的单元格(灰色)和它在当前矩阵下的像(红色)。它沿着这两条直线被拉伸,没有被剪切。", facts: s => { const B = M.diagAt(P('diag', s)), r1 = M.app(B, M.V1)[0] / M.V1[0], r2 = M.app(B, M.V2)[0] / M.V2[0]; return [["沿 v₁ 的拉伸", g(r1)], ["沿 v₂ 的拉伸", g(r2)]]; } },
  dVecs: { text: "v₁ 和 v₂ 减半后被 A 带到:Av₁ = 5v₁,Av₂ = 2v₂。", facts: () => [['D', 'diag(5, 2)']] },
  xOrbit: { text: "x₀ = ⟨3, 0⟩ 在 C = [[0.8, −0.5], [0.5, 0.8]] 下的轨道:螺旋式地转向原点。", facts: s => { const k = M.orbitAt(P('cplx', s)); return [['step', `${k}`], ['length', g(M.norm(M.ORBIT[k]), 3)]]; } },
  xNow: { text: "Cᵏx₀。每一步它的长度乘以 |λ| = √0.89 ≈ 0.943,并转过约 32°。", facts: s => { const k = M.orbitAt(P('cplx', s)); return [['k', `${k}`], ['Cᵏx₀', ang(M.ORBIT[k])]]; } },
  mLine: { text: "每一个概率向量 ⟨晴, 雨⟩,分量 ≥ 0 且和为 1。P 使状态保持在这条线段上。", facts: () => [['P', '[[0.9, 0.5], [0.1, 0.5]]']] },
  mSteady: { text: "q = ⟨5/6, 1/6⟩:P 的 λ = 1 的特征向量,标度成分量之和为 1。Pq = q。", facts: () => [['q', '⟨0.833, 0.167⟩']] },
  mDays: { text: "x₀ = ⟨0, 1⟩(今天下雨)以及随后的预测 xₖ = Pᵏx₀。", facts: s => { const k = M.dayAt(P('markov', s)); return [['day', `${k}`], ['state', ang(M.STATES[k])]]; } },
  mNow: { text: "今天的预测 xₖ。它与 q 的距离是第一天的 0.4ᵏ 倍。", facts: s => { const k = M.dayAt(P('markov', s)), x = M.STATES[k]; return [['day', `${k}`], ['P(sunny)', g(x[0], 3)], ["与 q 的差距", g(M.norm(M.sub(x, M.Q)), 4)]]; } },
};
