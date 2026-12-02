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
    kicker: "第 4 章", title: "向量空间", sub: "张成、基与维数",
    body: `
      <p class="lede">取空间中的两个向量 ${tex.inline(String.raw`\mathbf{a} = ${cv(M.OA)}`)} 和 ${tex.inline(String.raw`\mathbf{b} = ${cv(M.OB)}`)},作出所有组合 ${tex.inline(String.raw`s\mathbf{a} + t\mathbf{b}`)}。这些组合充满一个过原点的平面,${tex.inline("x_1 - 2x_2 + x_3 = 0")}。图中权重在游走,红色箭头始终没有离开这个平面。</p>
      <p>这个平面本身就是一个<b>向量空间</b>:把它的两个向量相加,或者把其中一个数乘,结果仍在这个平面里。它是 ${tex.inline('\\mathbb{R}^3')} 的<b>子空间</b>,以 <b>a</b> 和 <b>b</b> 为<b>基</b>,即两个恰好张成它、一个也不多余的向量。所以它的<b>维数</b>是 2。</p>
      <p>这一章把这些词说精确,并找出每个矩阵都带有的两个子空间:被它送到零的向量,以及它能达到的向量。它们的维数之和总是等于列数。</p>`,
    cam: cam('open', 10.5, { az: -30, el: 18, dy: 0.4 }), lit: 'oComb', look: {}, scene: 'open',
    fig: "每个 s·a + t·b 都在同一个平面上",
  },
  {
    kicker: '4.1', title: "向量空间与子空间", sub: "对加法和数乘封闭",
    body: `
      <p class="lede"><b>向量空间</b>是一个集合 <i>V</i>,其中的对象可以相加和数乘,并遵守十条规则(公理):和与倍数仍在 <i>V</i> 中;加法满足交换律和结合律;有零向量,每个 <b>u</b> 都有负向量;数乘对加法有分配律,并且运算方式与数相同。${tex.inline('\\mathbb{R}^n')} 是典型的模型,但对象可以是任何遵守这些规则的东西:次数不超过 <i>n</i> 的多项式(${tex.inline('\\mathbb{P}_n')})、<i>m</i> × <i>n</i> 矩阵、区间上的连续函数。</p>
      <p><i>V</i> 的<b>子空间</b>是具有三条性质的子集 <i>H</i>:</p>
      <ul>
        <li><i>V</i> 的零向量在 <i>H</i> 中;</li>
        <li><i>H</i> 对加法封闭:<b>u</b>、<b>v</b> 在 <i>H</i> 中,则 <b>u</b> + <b>v</b> 在 <i>H</i> 中;</li>
        <li><i>H</i> 对数乘封闭:<b>u</b> 在 <i>H</i> 中,则对每个标量 <i>c</i>,<i>c</i><b>u</b> 都在 <i>H</i> 中。</li>
      </ul>
      <p>图中检验了 ${tex.inline('\\mathbb{R}^2')} 中的两条直线。在过原点的 ${tex.inline("y = x/2")} 上,两点之和仍落在这条直线上。在 ${tex.inline("y = x/2 + 1")} 上,这永远不成立:和落在 ${tex.inline("y = x/2 + 2")} 上。那条直线也不过原点,仅这一点就足以使它不是子空间。</p>
      <p>最常用的例子:对 <i>V</i> 中任意的 ${tex.inline("\\mathbf{v}_1, \\dots, \\mathbf{v}_p")},<b>张成</b> ${tex.inline("\\operatorname{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_p\\}")} 是子空间,因为线性组合的和或倍数仍是线性组合。${tex.inline('\\mathbb{R}^2')} 的子空间只有:单独的原点、过原点的直线,以及 ${tex.inline('\\mathbb{R}^2')} 本身。</p>`,
    cam: cam('sub', 15.5, { az: 4, dy: 0.2 }), lit: 'sSums', look: {}, scene: 'sub',
    fig: "在过 0 的直线上,和仍留在直线上;不过 0 的直线,和会离开它",
  },
  {
    kicker: '4.2', title: "零空间与列空间", sub: "矩阵消去了什么,又能达到什么",
    body: `
      <p class="lede"><i>m</i> × <i>n</i> 矩阵 <i>A</i> 带有两个子空间。<b>零空间</b> ${tex.inline("\\operatorname{Nul} A")} 是 ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} 的解的集合,是 ${tex.inline('\\mathbb{R}^n')} 的子空间。<b>列空间</b> ${tex.inline("\\operatorname{Col} A")} 是各列张成的空间,即使 ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} 有解的所有 <b>b</b> 的集合,是 ${tex.inline('\\mathbb{R}^m')} 的子空间。</p>
      <p>取 ${tex.inline(String.raw`A = ${mt(A)}`)},它的第三列是前两列之和。行化简得到</p>
      <div class="eq">${tex(String.raw`${mt(A)} \sim \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}`)}</div>
      <p>所以 ${tex.inline("x_1 = -x_3")},${tex.inline("x_2 = -x_3")},其中 ${tex.inline('x_3')} 是自由的,以及 ${tex.inline(String.raw`\operatorname{Nul} A = \operatorname{Span}\left\{${cv(M.NULL)}\right\}`)}:红色直线。主元在第 1 列和第 2 列,所以 <i>A</i> 的这两列张成 ${tex.inline("\\operatorname{Col} A")}:蓝色平面 ${tex.inline("x_3 = x_1 + x_2")}。</p>
      <p>图中点 <b>x</b> 在整个空间里漫游,<i>A</i><b>x</b>(按一半的比例画出)跟着它,始终没有离开这个平面。平面外的向量 <b>b</b>,比如 ${tex.inline(String.raw`\langle 1, 1, 0\rangle`)},使 ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} 不相容。</p>
      <p>同样的词适用于任何<b>线性变换</b> <i>T</i>:它的<b>核</b>是被送到 <b>0</b> 的一切向量,它的<b>值域</b>是它能达到的一切向量。对于 ${tex.inline("T(\\mathbf{x}) = A\\mathbf{x}")},它们就是 Nul <i>A</i> 和 Col <i>A</i>。因为这个 <i>A</i> 等于它的转置,所以红色直线恰好垂直于这个平面;第 6 章会解释原因。</p>`,
    cam: cam('nulcol', 10.5, { az: -36, el: 16, dy: 0.3 }), lit: 'nNul', look: {}, scene: 'nulcol',
    fig: "Nul A 是一条直线,Col A 是一个平面",
  },
  {
    kicker: '4.3', title: "基", sub: "足以张成,又没有多余",
    body: `
      <p class="lede">子空间 <i>H</i> 的<b>基</b>是线性无关并且张成 <i>H</i> 的一组向量。向量太少不能张成;太多就不能线性无关。基就是平衡点。</p>
      <p>${tex.inline('\\mathbb{R}^n')} 的<b>标准基</b>是单位矩阵的各列 ${tex.inline("\\mathbf{e}_1, \\dots, \\mathbf{e}_n")}。但 ${tex.inline('\\mathbb{R}^n')} 中任意 <i>n</i> 个线性无关的向量也构成一个基(又是可逆矩阵定理)。图中把 ${tex.inline("\\mathbf{e}_1, \\mathbf{e}_2")} 的方形网格变成了由 ${tex.inline(String.raw`\mathbf{b}_1 = ${cv(M.B1)}`)} 和 ${tex.inline(String.raw`\mathbf{b}_2 = ${cv(M.B2)}`)} 构成的倾斜网格。它们线性无关,因为 ${tex.inline(String.raw`\det ${mt(M.PB)} = ${n(M.PB[0][0] * M.PB[1][1] - M.PB[0][1] * M.PB[1][0])} \ne 0`)},所以它们的网格仍然铺满整个平面。</p>
      <p><b>张成集定理。</b>如果张成集中的某个向量是其余向量的组合,删去它不改变张成的空间。不断删去,最后剩下的就是基。对 4.2 节的矩阵,第 3 列 = 第 1 列 + 第 2 列,所以</p>
      <div class="eq">${tex(String.raw`\operatorname{Col} A = \operatorname{Span}\left\{${cv(A.map(r => r[0]))}, ${cv(A.map(r => r[1]))}\right\}`)}</div>
      <p>一般地,<b><i>A</i> 的主元列构成 Col <i>A</i> 的一个基</b>。要从 <i>A</i> 本身取它们,而不是从它的阶梯形取:行运算保持各列之间的相关关系,但会改变列空间。</p>
      <p>对于 Nul <i>A</i>,把 ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} 的解写成参数形式,每个自由变量给出一个向量,而这些向量自动线性无关:构成一个基。</p>`,
    cam: cam('basis', 12.5, { az: 4, dy: 0.2 }), lit: 'bGrid', look: {}, scene: 'basis',
    fig: "基的网格仍然铺满平面",
  },
  {
    kicker: '4.4', title: "坐标系", sub: "同一个向量,换一种说法",
    body: `
      <p class="lede">如果 ${tex.inline(String.raw`\mathcal{B} = \{\mathbf{b}_1, \dots, \mathbf{b}_n\}`)} 是 <i>V</i> 的一个基,那么 <i>V</i> 中的每个 <b>x</b> 都恰好可以用一组权重写成 ${tex.inline(String.raw`c_1\mathbf{b}_1 + \cdots + c_n\mathbf{b}_n`)}(两组不同的权重会给出 <b>b</b> 之间的一个相关关系)。这些权重就是 <b>x 相对于 ${tex.inline('\\mathcal{B}')} 的坐标</b>:</p>
      <div class="eq">${tex(String.raw`[\mathbf{x}]_{\mathcal{B}} = \begin{bmatrix} c_1 \\ \vdots \\ c_n \end{bmatrix}`)}</div>
      <p>图中用 4.3 节的基把它走了一遍:${M.XC[0]} 步 ${tex.inline('\\mathbf{b}_1')},再走 ${M.XC[1]} 步 ${tex.inline('\\mathbf{b}_2')},落在</p>
      <div class="eq">${tex(String.raw`${M.XC[0]}${cv(M.B1)} + ${M.XC[1]}${cv(M.B2)} = ${cv(M.XV)}`)}</div>
      <p>所以 ${tex.inline(String.raw`[\mathbf{x}]_{\mathcal{B}} = ${cv(M.XC)}`)},而同一个点的标准坐标是 ${tex.inline(String.raw`${cv(M.XV)}`)}。在 b 网格上,<b>x</b> 位于一个交叉点:向右 3 条线,向上 2 条线。</p>
      <p><b>坐标变换矩阵</b> ${tex.inline(String.raw`P_{\mathcal{B}} = [\,\mathbf{b}_1\ \mathbf{b}_2\,] = ${mt(M.PB)}`)} 把 ${tex.inline('\\mathcal{B}')} 坐标变成标准坐标,${tex.inline(String.raw`\mathbf{x} = P_{\mathcal{B}}[\mathbf{x}]_{\mathcal{B}}`)}。反过来需要它的逆:</p>
      <div class="eq">${tex(String.raw`[\mathbf{x}]_{\mathcal{B}} = P_{\mathcal{B}}^{-1}\mathbf{x} = ${mf(M.PBI)}${cv(M.XV)} = ${cv(M.app(M.PBI, M.XV))}`)}</div>
      <p>坐标使任何 <i>n</i> 维空间看起来都像 ${tex.inline('\\mathbb{R}^n')}。在 ${tex.inline('\\mathbb{P}_2')} 中取基 ${tex.inline("\\{1, t, t^2\\}")},多项式 ${tex.inline("3 - t + 4t^2")} 的坐标是 ${tex.inline(String.raw`\langle 3, -1, 4\rangle`)},而多项式相加就是它们的坐标向量相加。映射 ${tex.inline(String.raw`\mathbf{x} \mapsto [\mathbf{x}]_{\mathcal{B}}`)} 是<b>同构</b>:一对一、映上并且线性。</p>`,
    cam: cam('coord', 14.5, { az: 4, dy: 0.2 }), lit: 'kWalk', look: {}, scene: 'coord',
    fig: "x = 3b₁ + 2b₂:坐标 ⟨3, 2⟩",
  },
  {
    kicker: '4.5', title: "维数与秩", sub: "秩 + 零度 = 列数",
    body: `
      <p class="lede">向量空间 <i>V</i> 的每个基所含向量的个数都相同(向量个数比基多的集合一定线性相关)。这个个数就是 <i>V</i> 的<b>维数</b>:${tex.inline("\\dim \\mathbb{R}^n = n")},${tex.inline("\\dim \\mathbb{P}_n = n + 1")},过原点的平面维数是 2,而 ${tex.inline('\\{\\mathbf{0}\\}')} 的维数是 0。</p>
      <p>对矩阵来说,<b>秩</b>是 ${tex.inline("\\dim \\operatorname{Col} A")},即主元列的个数,<b>零度</b>是 ${tex.inline("\\dim \\operatorname{Nul} A")},即自由变量的个数。每一列不是主元列就是自由变量所在的列,所以对 <i>m</i> × <i>n</i> 矩阵:</p>
      <div class="eq">${tex(String.raw`\operatorname{rank} A + \dim \operatorname{Nul} A = n`)}</div>
      <p>这就是<b>秩定理</b>(也叫秩–零度定理)。对 4.2 节的矩阵,${tex.inline(`${M.RANK} + ${M.NULLITY} = 3`)}。图中把 <i>A</i> 作用在填满一个立方体的 ${M.LATTICE.length} 个点的点阵上。空间被压扁了:整个点阵都落在 2 维的列空间上,而零直线上的红色点落在原点。损失了一个维数,它恰好就是零空间。</p>
      <p>秩也数出线性无关的<b>行</b>:${tex.inline("\\dim \\operatorname{Row} A = \\operatorname{rank} A")},因为阶梯形中的非零行是行空间的一个基,每个主元对应一行。所以 ${tex.inline("\\operatorname{rank} A^T = \\operatorname{rank} A")}。</p>
      <p>两个快速的应用。5 × 7 矩阵的秩至多为 5,所以它的零空间的维数至少是 2:${tex.inline("A\\mathbf{x} = \\mathbf{0}")} 有非零解。而 <i>n</i> × <i>n</i> 矩阵可逆,当且仅当它的秩是 <i>n</i>,或者它的零空间是 ${tex.inline('\\{\\mathbf{0}\\}')}:这是可逆矩阵定理的又两条。</p>`,
    cam: cam('rank', 10.5, { az: -32, el: 18, dy: 0.4 }), lit: 'rLattice', look: {}, scene: 'rank',
    fig: "整个 R³ 落在一个平面上:2 + 1 = 3",
  },
];

export const PLATES = {
  oPlane: { text: "由 a 和 b 张成的过原点的平面:每个点都满足 x₁ − 2x₂ + x₃ = 0。它的法向量是 a × b = ⟨2, −4, 2⟩。", facts: () => [['equation', "x₁ − 2x₂ + x₃ = 0"], ['dimension', '2']] },
  oVecs: { text: "a = ⟨2, 1, 0⟩ 和 b = ⟨0, 1, 2⟩。两者互不为倍数,所以线性无关:是这个平面的一个基。", facts: () => [['a', ang(M.OA)], ['b', ang(M.OB)]] },
  oComb: { text: "权重在游走的组合 s·a + t·b。不管 s 和 t 是什么,它都满足 x₁ − 2x₂ + x₃ = 0。", facts: s => { const w = M.owts(P('open', s)), v = M.comb(w, [M.OA, M.OB]); return [["s, t", `${g(w[0])}, ${g(w[1])}`], ["s·a + t·b", ang(v)], ["x₁ − 2x₂ + x₃", g(v[0] - 2 * v[1] + v[2])]]; } },
  sLine: { text: "y = x/2,⟨2, 1⟩ 的倍数:一条过原点的直线,所以是子空间。", facts: () => [["含有 0", 'yes'], ['closed', 'yes']] },
  sOff: { text: "y = x/2 + 1:方向相同,向上平移了。它不过原点,所以不是子空间。", facts: () => [["含有 0", 'no'], ['closed', 'no']] },
  sSums: { text: "每条直线上的两个点和它们的和。在 y = x/2 上,和仍在这条直线上;在 y = x/2 + 1 上,平移量相加,和落在 y = x/2 + 2 上。", facts: s => { const [a, b] = M.subST(P('sub', s)), p = M.add(M.LOFF, M.scale(a, M.LD)), q = M.add(M.LOFF, M.scale(b, M.LD)), r = M.add(p, q); return [["平移后直线上的和", ang(r)], ["y − x/2", g(r[1] - r[0] / 2)]]; } },
  nCol: { text: "Col A,由主元列 ⟨1, 0, 1⟩ 和 ⟨0, 1, 1⟩ 张成:平面 x₃ = x₁ + x₂。Ax = b 相容,当且仅当 b 在这个平面上。", facts: () => [['basis', '⟨1, 0, 1⟩, ⟨0, 1, 1⟩'], ["维数(秩)", `${M.RANK}`]] },
  nNul: { text: "Nul A,Ax = 0 的解:⟨−1, −1, 1⟩ 的所有倍数。红点沿着它滑动,A 把它上面的每个点都送到 0。", facts: s => { const x = M.scale(M.nullT(P('nulcol', s)), M.unit(M.NULL)); return [['x', ang(x)], ["Ax", ang(M.app(A, x).map(v => Math.abs(v) < 1e-9 ? 0 : v))], ["维数(零度)", `${M.NULLITY}`]]; } },
  nX: { text: "点 x 在整个空间里游走(黑色),Ax 按一半的比例画出(蓝色)。Ax 始终在平面 x₃ = x₁ + x₂ 上。", facts: s => { const x = M.wander(P('nulcol', s)), y = M.app(A, x); return [['x', ang(x)], ["Ax", ang(y)], ["Ax 的 x₃ − x₁ − x₂", g(y[2] - y[0] - y[1])]]; } },
  bGrid: { text: "当前基下的直线 c₁ = 常数 和 c₂ = 常数。R² 的任何基给出的网格都铺满整个平面。", facts: s => { const B = M.basisAt(P('basis', s)); return [["det [b₁ b₂]", g(B[0][0] * B[1][1] - B[0][1] * B[1][0])]]; } },
  bVecs: { text: "基向量,从 e₁、e₂ 被带到 b₁ = ⟨2, 1⟩,b₂ = ⟨−1, 1⟩。", facts: s => { const B = M.basisAt(P('basis', s)); return [['b₁', ang([B[0][0], B[1][0]])], ['b₂', ang([B[0][1], B[1][1]])]]; } },
  kGrid: { text: "基 {b₁, b₂} 的网格。它的交叉点是 B 坐标为整数的点。", facts: () => [['P_B', '[[2, −1], [1, 1]]']] },
  kBasis: { text: "b₁ = ⟨2, 1⟩ 和 b₂ = ⟨−1, 1⟩,行走的步子。", facts: () => [['b₁', ang(M.B1)], ['b₂', ang(M.B2)]] },
  kWalk: { text: "从 0 走到 x:先走 3 步 b₁(红色),再走 2 步 b₂(蓝色)。步数就是 [x]_B。", facts: s => { const [a, b] = M.walk(P('coord', s)); return [['c₁', g(a)], ['c₂', g(b)], ['at', ang(M.comb([a, b], [M.B1, M.B2]))]]; } },
  kX: { text: "x 的标准坐标是 ⟨4, 5⟩;[x]_B = ⟨3, 2⟩。一个点,两种描述。", facts: () => [['x', ang(M.XV)], ['[x]_B', ang(M.XC)]] },
  rCol: { text: "Col A,平面 x₃ = x₁ + x₂。它的维数 2 就是 A 的秩。", facts: () => [['rank', `${M.RANK}`]] },
  rLattice: { text: "坐标为 −1、0 或 1 的 27 个点,被 A 带动(按 ¾ 的比例画出)。完整显示时每一个都在 Col A 上。", facts: s => { const X = M.rankAt(P('rank', s)); return [["在平面之外", `${M.LATTICE.filter(p => { const y = M.app(X, p); return Math.abs(y[2] - y[0] - y[1]) > 1e-6; }).length} of ${M.LATTICE.length}`]]; } },
  rNul: { text: "过 ⟨−1, −1, 1⟩ 的零直线。它的点 ±⟨−1, −1, 1⟩(红色)落到 0:A 损失的维数,就是零度。", facts: () => [['nullity', `${M.NULLITY}`], ["秩 + 零度", `${M.RANK + M.NULLITY}`]] },
};
