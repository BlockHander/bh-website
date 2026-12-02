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
    kicker: "第 6 章", title: "正交性与最小二乘", sub: "最近的点是垂线所在的那一点",
    body: `
      <p class="lede">五次测量,${M.DATA.map(p => `(${p[0]}, ${p[1]})`).join(', ')},没有一条直线能通过所有的点。写成矩阵形式,要使直线 ${tex.inline("y = \\beta_0 + \\beta_1 x")} 通过每一个点的方程组无解。那么<i>最好</i>的直线是哪一条?</p>
      <p>图中让一条试验直线绕数据的中心摆动,并画出它在每个点处没有拟合到的部分,即<b>残差</b>。标准答案是<b>最小二乘</b>,它选出使残差平方和最小的那条直线:这里是 ${tex.inline(`y = ${M.B0} + ${M.B1}x`)},总平方误差为 ${n(M.SSE)}。</p>
      <p>背后是一个几何事实。直线或平面上离给定点最近的点,是通过作<b>垂线</b>得到的,而线性代数可以在任意维数中作垂线。勒让德在 1805 年发表了这个方法;高斯曾用它预测失踪的矮行星谷神星会在哪里重新出现,它在 1801 年底被再次找到。</p>`,
    cam: cam('open', 13.5, { az: 4, dy: 0.2 }), lit: 'oRes', look: {}, scene: 'open',
    fig: "试验直线,以及它没有拟合到的部分",
  },
  {
    kicker: '6.1', title: "内积、长度与正交", sub: "u · v 与它们之间的夹角",
    body: `
      <p class="lede">${tex.inline('\\mathbb{R}^n')} 中 <b>u</b> 和 <b>v</b> 的<b>内积</b>(点积)是 ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = \mathbf{u}^T\mathbf{v} = u_1v_1 + \cdots + u_nv_n`)}。由它得到<b>长度</b> ${tex.inline(String.raw`\|\mathbf{v}\| = \sqrt{\mathbf{v} \cdot \mathbf{v}}`)}、<b>距离</b> ${tex.inline(String.raw`\|\mathbf{u} - \mathbf{v}\|`)},以及夹角:</p>
      <div class="eq">${tex(String.raw`\mathbf{u} \cdot \mathbf{v} = \|\mathbf{u}\|\,\|\mathbf{v}\|\cos\theta`)}</div>
      <p>图中,${tex.inline(String.raw`\mathbf{u} = ${cv(M.U)}`)},其中 ${tex.inline(String.raw`\|\mathbf{u}\| = \sqrt{10}`)},而长度为 ${M.VLEN} 的 <b>v</b> 绕着转动。当 θ 是锐角时乘积为正,在直角时为零,过了直角就为负。当 ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = 0`)} 时,<b>u</b> 和 <b>v</b> <b>正交</b>,比如 ${tex.inline(String.raw`\langle -1, 3\rangle`)}:${tex.inline('3(-1) + 1(3) = 0')}。这时勾股定理成立:${tex.inline(String.raw`\|\mathbf{u} + \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2`)}。</p>
      <p>由夹角公式可以得到两个不等式:${tex.inline(String.raw`|\mathbf{u} \cdot \mathbf{v}| \le \|\mathbf{u}\|\,\|\mathbf{v}\|`)}(柯西–施瓦茨不等式)和 ${tex.inline(String.raw`\|\mathbf{u} + \mathbf{v}\| \le \|\mathbf{u}\| + \|\mathbf{v}\|`)}(三角不等式)。</p>
      <p>与子空间 <i>W</i> 正交的所有向量组成的集合是它的<b>正交补</b> ${tex.inline('W^\\perp')},它也是子空间;图中的灰色直线就是 Span{<b>u</b>} 的正交补。${tex.inline("A\\mathbf{x} = \\mathbf{0}")} 的每个方程都说明 <i>A</i> 的某一行与 <b>x</b> 正交,所以</p>
      <div class="eq">${tex(String.raw`(\operatorname{Row} A)^\perp = \operatorname{Nul} A, \qquad (\operatorname{Col} A)^\perp = \operatorname{Nul} A^T`)}</div>
      <p>这就是为什么在第 4 章里,对称矩阵的零直线垂直于它的列空间。</p>`,
    cam: cam('inner', 11, { az: 4, dy: 0.2 }), lit: 'iV', look: {}, scene: 'inner',
    fig: "u · v 在直角处变号",
  },
  {
    kicker: '6.2', title: "向直线的正交投影", sub: "ŷ = (y · u / u · u) u",
    body: `
      <p class="lede">给定非零向量 <b>u</b>,任何 <b>y</b> 都可以分成沿 <b>u</b> 的一部分和与它正交的一部分:${tex.inline(String.raw`\mathbf{y} = \hat{\mathbf{y}} + \mathbf{z}`)}。要求 ${tex.inline(String.raw`(\mathbf{y} - c\mathbf{u}) \cdot \mathbf{u} = 0`)},就得到那个倍数:</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \frac{\mathbf{y} \cdot \mathbf{u}}{\mathbf{u} \cdot \mathbf{u}}\,\mathbf{u}`)}</div>
      <p>对于 ${tex.inline(String.raw`\mathbf{y} = ${cv(M.PY)}`)} 和 ${tex.inline(String.raw`\mathbf{u} = ${cv(M.PU)}`)}:${tex.inline(String.raw`\mathbf{y} \cdot \mathbf{u} = 5`)} 且 ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{u} = 5`)},所以 ${tex.inline(String.raw`\hat{\mathbf{y}} = ${cv(M.PYH)}`)} 且 ${tex.inline(String.raw`\mathbf{z} = ${cv(M.PZ)}`)}。检验:${tex.inline(String.raw`\mathbf{z} \cdot \mathbf{u} = -2 + 2 = 0`)}。<b>y</b> 到这条直线的距离是 ${tex.inline(String.raw`\|\mathbf{z}\| = \sqrt5`)}。</p>
      <p>图中 <b>y</b> 在游走,ŷ 沿着直线跟着移动,使虚线的 <b>z</b> 总是与直线成直角。</p>
      <p>用<b>正交基</b>(各向量两两正交的基)做投影最简单。这时任何 <b>y</b> 的权重直接由内积得到,${tex.inline(String.raw`c_j = \frac{\mathbf{y} \cdot \mathbf{u}_j}{\mathbf{u}_j \cdot \mathbf{u}_j}`)},不需要行化简。如果这些向量的长度还都是 1,这个基就是<b>标准正交基</b>,各列为标准正交向量的矩阵 <i>U</i> 满足 ${tex.inline("U^TU = I")}:它保持长度和夹角,${tex.inline(String.raw`\|U\mathbf{x}\| = \|\mathbf{x}\|`)}。方阵形式的是<b>正交矩阵</b>,满足 ${tex.inline("U^{-1} = U^T")}。</p>`,
    cam: cam('pline', 10.5, { az: 4, dy: 0.2 }), lit: 'pHat', look: {}, scene: 'pline',
    fig: "ŷ 是从 y 作的垂线的落点",
  },
  {
    kicker: '6.3', title: "正交投影", sub: "子空间中的最佳逼近",
    body: `
      <p class="lede">对任何有正交基 ${tex.inline(String.raw`\{\mathbf{u}_1, \dots, \mathbf{u}_p\}`)} 的子空间 <i>W</i>,方法是一样的:向每个基向量投影,再相加。</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \operatorname{proj}_W \mathbf{y} = \frac{\mathbf{y} \cdot \mathbf{u}_1}{\mathbf{u}_1 \cdot \mathbf{u}_1}\mathbf{u}_1 + \cdots + \frac{\mathbf{y} \cdot \mathbf{u}_p}{\mathbf{u}_p \cdot \mathbf{u}_p}\mathbf{u}_p`)}</div>
      <p>图中的平面由 ${tex.inline(String.raw`\mathbf{u}_1 = ${cv(M.W1)}`)} 和 ${tex.inline(String.raw`\mathbf{u}_2 = ${cv(M.W2)}`)} 张成,它们是正交的(${tex.inline('-4 + 5 - 1 = 0')})。对于 ${tex.inline(String.raw`\mathbf{y} = ${cv(M.WY)}`)},</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \frac{9}{30}\mathbf{u}_1 + \frac{3}{6}\mathbf{u}_2 = ${cv(M.WYH)}, \qquad \mathbf{z} = \mathbf{y} - \hat{\mathbf{y}} = ${cv(M.WZ)}`)}</div>
      <p>而且 <b>z</b> 与 ${tex.inline('\\mathbf{u}_1')} 和 ${tex.inline('\\mathbf{u}_2')} 都正交,因而与整个平面正交。</p>
      <p><b>最佳逼近定理。</b>ŷ 是 <i>W</i> 中离 <b>y</b> 最近的点:对 <i>W</i> 中其他每个 <b>v</b>,有 ${tex.inline(String.raw`\|\mathbf{y} - \hat{\mathbf{y}}\| < \|\mathbf{y} - \mathbf{v}\|`)}。道理在于勾股定理:${tex.inline(String.raw`\mathbf{y} - \mathbf{v} = (\mathbf{y} - \hat{\mathbf{y}}) + (\hat{\mathbf{y}} - \mathbf{v})`)},是两个正交部分的和,所以它长度的平方是它们长度平方的和。这里 <b>y</b> 到平面的距离是 ${tex.inline(String.raw`\|\mathbf{z}\| = \sqrt{9.8} \approx ${M.norm(M.WZ).toFixed(2)}`)}。</p>
      <p>当标准正交基作为 <i>U</i> 的各列时,公式变成 ${tex.inline(String.raw`\operatorname{proj}_W \mathbf{y} = UU^T\mathbf{y}`)}。</p>`,
    cam: cam('pplane', 11, { az: -30, el: 38, dy: 0.3 }), lit: 'wHat', look: {}, scene: 'pplane',
    fig: "y,它在平面中的投影 ŷ,以及笔直竖立的 z",
  },
  {
    kicker: '6.4', title: "格拉姆–施密特过程", sub: "把一个基变成正交基",
    body: `
      <p class="lede">任何基都可以变成正交基:保留第一个向量,然后从后面每个向量中减去它在已经构造好的向量上的投影。对于 ${tex.inline(String.raw`\mathbf{x}_1 = ${cv(M.X1)}`)} 和 ${tex.inline(String.raw`\mathbf{x}_2 = ${cv(M.X2)}`)}:</p>
      <div class="eq">${tex(String.raw`\mathbf{v}_1 = \mathbf{x}_1, \qquad \mathbf{v}_2 = \mathbf{x}_2 - \frac{\mathbf{x}_2 \cdot \mathbf{v}_1}{\mathbf{v}_1 \cdot \mathbf{v}_1}\mathbf{v}_1 = ${cv(M.X2)} - \frac{4}{5}${cv(M.X1)} = ${cv(M.GV2)}`)}</div>
      <p>检验:${tex.inline(String.raw`\mathbf{v}_1 \cdot \mathbf{v}_2 = -1.2 + 1.2 = 0`)}。图中,${tex.inline('\\mathbf{x}_2')} 在 ${tex.inline('\\mathbf{x}_1')} 上投下影子,并以直角站起来。张成的空间始终不变:${tex.inline('\\mathbf{v}_2')} 是 ${tex.inline('\\mathbf{x}_1')} 和 ${tex.inline('\\mathbf{x}_2')} 的组合。</p>
      <p>向量更多时,每个新的 ${tex.inline('\\mathbf{v}_k')} 都要减去它在每个前面的 ${tex.inline('\\mathbf{v}_j')} 上的投影。把每个向量除以它的长度,就得到标准正交基:这里是 ${tex.inline(String.raw`\mathbf{q}_1 = \tfrac{1}{\sqrt5}${cv(M.X1)}`)} 和 ${tex.inline(String.raw`\mathbf{q}_2 = \tfrac{1}{\sqrt5}${cv([-1, 2])}`)}。</p>
      <p><b>QR 分解。</b>把这个过程用矩阵记录下来,就得到 ${tex.inline("A = QR")},其中 <i>Q</i> 的各列是标准正交的,<i>R</i> 是上三角矩阵,${tex.inline("R = Q^TA")}:</p>
      <div class="eq">${tex(String.raw`${mt([M.X1, M.X2].map((_, i) => [M.X1[i], M.X2[i]]))} = \begin{bmatrix} \frac{2}{\sqrt5} & -\frac{1}{\sqrt5} \\ \frac{1}{\sqrt5} & \frac{2}{\sqrt5} \end{bmatrix}\begin{bmatrix} \sqrt5 & \frac{4}{\sqrt5} \\ 0 & \frac{3}{\sqrt5} \end{bmatrix}`)}</div>
      <p>计算机用 QR 来解最小二乘问题和求特征值。</p>`,
    cam: cam('gram', 10, { az: 4, dy: 0.2 }), lit: 'gV2', look: {}, scene: 'gram',
    fig: "x₂ 失去了它在 x₁ 上的影子,并与 x₁ 成直角",
  },
  {
    kicker: '6.5', title: "最小二乘", sub: "正规方程 A<sup>T</sup>Ax̂ = A<sup>T</sup>b",
    body: `
      <p class="lede">当 ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} 无解时,退而求其次,要找一个 ${tex.inline('\\hat{\\mathbf{x}}')},使 ${tex.inline('A\\hat{\\mathbf{x}}')} 尽可能接近 <b>b</b>:这就是<b>最小二乘解</b>。${tex.inline('A\\hat{\\mathbf{x}}')} 在 Col <i>A</i> 中取值,所以由 6.3 节,最近的那个就是 <b>b</b> 的投影,而误差 ${tex.inline(String.raw`\mathbf{b} - A\hat{\mathbf{x}}`)} 与 <i>A</i> 的每一列都正交。这就是说 ${tex.inline(String.raw`A^T(\mathbf{b} - A\hat{\mathbf{x}}) = \mathbf{0}`)}:</p>
      <div class="eq">${tex(String.raw`A^TA\hat{\mathbf{x}} = A^T\mathbf{b}`)}</div>
      <p>这些就是<b>正规方程</b>。对于通过开头那页(假设的)数据的直线 ${tex.inline("y = \\beta_0 + \\beta_1x")},<i>A</i> 有一列全是 1,另一列是 <i>x</i> 的值:</p>
      <div class="eq">${tex(String.raw`A = ${mt(DA)}, \quad \mathbf{y} = ${cv(YS)}, \quad A^TA = ${mt(M.ATA)}, \quad A^T\mathbf{y} = ${cv(M.ATY)}`)}</div>
      <p>解 ${tex.inline(String.raw`${mt(M.ATA)}\boldsymbol\beta = ${cv(M.ATY)}`)} 得到 ${tex.inline(`\\beta_0 = ${M.B0},\\ \\beta_1 = ${M.B1}`)}:直线 ${tex.inline(`y = ${M.B0} + ${M.B1}x`)}。它的残差是 −0.4、0.8、−1、1.2 和 −0.6;它们的平方和为 ${n(M.SSE)}。</p>
      <p>图中把每个残差平方画成一个真正的正方形。随着试验直线摆动,总面积在蓝线两侧增大,在蓝线上最小。同样的正规方程也能拟合抛物线、平面,以及任何关于未知系数是线性的模型。</p>`,
    cam: cam('lsq', 13.5, { az: 4, dy: 0.2 }), lit: 'lSq', look: {}, scene: 'lsq',
    fig: "在最小二乘直线上,这些正方形的面积最小",
  },
  {
    kicker: '6.6', title: "对称矩阵与奇异值分解", sub: "每个矩阵都是一次旋转、一次拉伸、再一次旋转",
    body: `
      <p class="lede"><b>对称</b>矩阵(${tex.inline("A^T = A")})有最好的特征向量。<b>谱定理</b>:它的特征值是实数,属于不同特征值的特征向量彼此正交,并且可以写成 ${tex.inline("A = PDP^T")},其中 <i>P</i> 是正交矩阵。它沿着互相垂直的轴拉伸空间。</p>
      <p>任何矩阵,不论是不是方阵,都可以通过对称矩阵 ${tex.inline('A^TA')} 得到同样的处理。对于 ${tex.inline(String.raw`A = ${mt(M.SA)}`)},</p>
      <div class="eq">${tex(String.raw`A^TA = ${mt(M.SATA)}, \quad \text{eigenvalues } 45 \text{ and } 5, \quad \mathbf{v}_1 = \tfrac{1}{\sqrt2}${cv([1, 1])},\ \mathbf{v}_2 = \tfrac{1}{\sqrt2}${cv([1, -1])}`)}</div>
      <p><b>奇异值</b>是它们的平方根,${tex.inline(String.raw`\sigma_1 = \sqrt{45} = 3\sqrt5 \approx ${M.SIG[0].toFixed(2)}`)} 和 ${tex.inline(String.raw`\sigma_2 = \sqrt5 \approx ${M.SIG[1].toFixed(2)}`)}。互相垂直的 ${tex.inline("\\mathbf{v}_1, \\mathbf{v}_2")} 落在互相垂直的向量 ${tex.inline(String.raw`A\mathbf{v}_i = \sigma_i\mathbf{u}_i`)} 上,其中 ${tex.inline(String.raw`\mathbf{u}_1 = \tfrac{1}{\sqrt{10}}${cv([1, 3])}`)} 和 ${tex.inline(String.raw`\mathbf{u}_2 = \tfrac{1}{\sqrt{10}}${cv([3, -1])}`)}:它们就是图中椭圆的轴。这就是<b>奇异值分解</b>:</p>
      <div class="eq">${tex(String.raw`A = U\Sigma V^T, \qquad \Sigma = \begin{bmatrix} 3\sqrt5 & 0 \\ 0 & \sqrt5 \end{bmatrix}`)}</div>
      <p>从右往左读:${tex.inline('V^T')} 旋转,Σ 沿各轴拉伸,<i>U</i> 再旋转一次。每个 <i>m</i> × <i>n</i> 矩阵都有奇异值分解。只保留最大的几个奇异值,就得到矩阵的最佳低秩逼近,这就是奇异值分解压缩图像、找出数据中主要方向的方法(主成分分析)。</p>`,
    cam: cam('svd', 13.5, { az: 4, dy: 0.2 }), lit: 'vAxes', look: {}, scene: 'svd',
    fig: "圆上互相垂直的 v₁、v₂ 落在椭圆的两个轴上",
  },
];

export const PLATES = {
  oData: { text: "五个点,假设的数据。通过所有点的一条直线,就是这个不相容方程组的解。", facts: () => [["x̄, ȳ", `${M.XBAR}, ${M.YBAR}`]] },
  oLine: { text: "通过 (2, 3) 的试验直线,斜率在最小二乘斜率 0.8 附近摆动。", facts: s => { const [b0, b1] = M.trial(P('open', s)); return [['line', `y = ${g(b0)} + ${g(b1)}x`], ["平方和", g(M.sse(b0, b1))]]; } },
  oRes: { text: "残差 yᵢ − ŷᵢ。最小二乘使它们的平方和最小,最小值是 3.6。", facts: s => { const [b0, b1] = M.trial(P('open', s)); return [["平方和", g(M.sse(b0, b1))], ["最小可能值", g(M.SSE)]]; } },
  iPerp: { text: "Span{u}⊥:所有满足 u · v = 0 的 v,即过 ⟨−1, 3⟩ 的直线。", facts: () => [["u · ⟨−1, 3⟩", '0']] },
  iU: { text: "u = ⟨3, 1⟩。", facts: () => [['‖u‖', '√10 ≈ 3.16']] },
  iV: { text: "v,长度 2,在转动。u · v = ‖u‖‖v‖cos θ:θ 为锐角时为正,90° 时为 0,超过后为负。", facts: s => { const v = M.vAt(P('inner', s)); return [['v', ang(v)], ["u · v", g(M.dot(M.U, v))], ['θ', `${g(M.angleDeg(M.U, v), 1)}°`]]; } },
  pLine: { text: "由 u = ⟨2, 1⟩ 张成的直线 L。", facts: () => [["u · u", '5']] },
  pY: { text: "y,在 ⟨1, 3⟩ 附近游走。", facts: s => [['y', ang(M.yAt(P('pline', s)))]] },
  pHat: { text: "ŷ = (y · u / u · u) u:L 上离 y 最近的点。", facts: s => { const y = M.yAt(P('pline', s)); return [["y · u", g(M.dot(y, M.PU))], ['ŷ', ang(M.proj(y, M.PU))]]; } },
  pZ: { text: "z = y − ŷ,y 中与 L 正交的部分。它的长度就是 y 到 L 的距离。", facts: s => { const y = M.yAt(P('pline', s)), z = M.sub(y, M.proj(y, M.PU)); return [['z', ang(z)], ["z · u", g(M.dot(z, M.PU))], ['‖z‖', g(M.norm(z))]]; } },
  wPlane: { text: "由正交向量 u₁ = ⟨2, 5, −1⟩ 和 u₂ = ⟨−2, 1, 1⟩ 张成的平面 W(画得缩短了)。", facts: () => [["u₁ · u₂", '0']] },
  wY: { text: "y,沿垂直于平面的方向,穿过 ⟨1, 2, 3⟩ 上下移动。它的影子 ŷ 保持不动。", facts: s => [['y', ang(M.wyAt(P('pplane', s)))]] },
  wHat: { text: "ŷ = (9/30)u₁ + (3/6)u₂ = ⟨−0.4, 2, 0.2⟩,W 中离 y 最近的点。", facts: () => [['ŷ', ang(M.WYH)]] },
  wZ: { text: "z = y − ŷ,与 u₁ 和 u₂ 都正交。在 y = ⟨1, 2, 3⟩ 时它是 ⟨1.4, 0, 2.8⟩,长度为 √9.8。", facts: s => { const y = M.wyAt(P('pplane', s)), z = M.sub(y, M.WYH); return [["z · u₁", g(M.dot(z, M.W1))], ["z · u₂", g(M.dot(z, M.W2))], ['‖z‖', g(M.norm(z))]]; } },
  gLine: { text: "x₁ = ⟨2, 1⟩,保留为 v₁,以及它张成的直线。", facts: () => [['v₁', '⟨2, 1⟩']] },
  gX2: { text: "x₂ = ⟨1, 2⟩,与 x₁ 的夹角约 37°。", facts: () => [["x₁ · x₂", '4']] },
  gShadow: { text: "x₂ 在 x₁ 上的投影:(4/5)x₁ = ⟨1.6, 0.8⟩。", facts: () => [['coefficient', '4/5']] },
  gV2: { text: "x₂ 减去(一部分)它的影子。全部减去后,v₂ = ⟨−0.6, 1.2⟩,与 v₁ 正交。", facts: s => { const v = M.gramAt(P('gram', s)); return [['v₂', ang(v)], ["v₁ · v₂", g(M.dot(M.X1, v))]]; } },
  lData: { text: "五个数据点。", facts: () => [['n', '5']] },
  lBest: { text: "ŷ = 1.4 + 0.8x,由 A<sup>T</sup>Aβ = A<sup>T</sup>y 得到。", facts: () => [['β₀', `${M.B0}`], ['β₁', `${M.B1}`], ["平方和", g(M.SSE)]] },
  lTrial: { text: "通过 (2, 3) 的一条试验直线。", facts: s => { const [b0, b1] = M.trial(P('lsq', s)); return [['slope', g(b1)]]; } },
  lSq: { text: "每个残差画成一个正方形。它们的总面积就是残差平方和。", facts: s => { const [b0, b1] = M.trial(P('lsq', s)); return [["总面积", g(M.sse(b0, b1))], ["最小可能值", g(M.SSE)]]; } },
  vCircle: { text: "单位圆(灰色)和它在当前矩阵下的像(红色),矩阵从 I 变到 A = [[3, 0], [4, 5]]。", facts: s => { const B = M.svdAt(P('svd', s)); return [['matrix', JSON.stringify(B.map(r => r.map(x => +x.toFixed(2))))]]; } },
  vAxes: { text: "v₁ = ⟨1, 1⟩/√2 和 v₂ = ⟨1, −1⟩/√2 的像。完整显示时它们是 σ₁u₁ 和 σ₂u₂:互相垂直,是椭圆的轴。", facts: s => { const B = M.svdAt(P('svd', s)), p = M.app(B, M.SV[0]), q = M.app(B, M.SV[1]); return [['‖Av₁‖', g(M.norm(p))], ['‖Av₂‖', g(M.norm(q))], ["Av₁ · Av₂", g(M.dot(p, q))]]; } },
};
