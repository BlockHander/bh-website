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
    kicker: "第 2 章", title: "矩阵与变换", sub: "每个矩阵都是空间上的函数",
    body: `
      <p class="lede">第 1 章用矩阵来存放一个方程组。这一章反过来看:矩阵是一台机器,放进一个向量,送出另一个向量,${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)}。把平面上所有的向量同时放进去,整个平面就被移动了。</p>
      <p>图中让方格纸依次经过三个矩阵:一个剪切、一个拉伸、一个旋转。不论方格纸怎样被推动,它的直线仍然是直线,平行线仍然平行,等间距的线仍然等间距,原点永远不动。这些就是<b>线性变换</b>的标志。</p>
      <p>红色和蓝色的箭头是两个单位向量 ${tex.inline(String.raw`\mathbf{e}_1 = ${cv([1, 0])}`)} 和 ${tex.inline(String.raw`\mathbf{e}_2 = ${cv([0, 1])}`)} 的落点。它们就是矩阵的各列,并且决定了其余的一切:方格上的每个点,就是若干个其中一个加上若干个另一个。</p>
      <p>计算机在 2D 或 3D 中画出的一切,从字体到电影画面,都是用这种方式放置的,即用矩阵乘坐标。</p>`,
    cam: cam('open', 12.5, { az: -6, dy: 0.5 }), lit: 'oPaper', look: {}, scene: 'open',
    fig: "平面被剪切、拉伸和旋转",
  },
  {
    kicker: '2.1', title: "线性变换", sub: "和与倍数都保持",
    body: `
      <p class="lede">从 ${tex.inline(String.raw`\mathbb{R}^n`)} 到 ${tex.inline(String.raw`\mathbb{R}^m`)} 的<b>变换</b> <i>T</i> 给 ${tex.inline(String.raw`\mathbb{R}^n`)} 中的每个向量 <b>x</b> 指定 ${tex.inline(String.raw`\mathbb{R}^m`)} 中的一个<b>像</b> ${tex.inline(String.raw`T(\mathbf{x})`)}。如果对所有向量和标量都有以下等式,它就是<b>线性</b>的:</p>
      <div class="eq">${tex(String.raw`T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v}), \qquad T(c\mathbf{u}) = cT(\mathbf{u})`)}</div>
      <p>每个矩阵变换 ${tex.inline(String.raw`T(\mathbf{x}) = A\mathbf{x}`)} 都是线性的,因为 ${tex.inline(String.raw`A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v}`)} 且 ${tex.inline(String.raw`A(c\mathbf{u}) = cA\mathbf{u}`)}。线性映射总是把 <b>0</b> 变成 <b>0</b>,所以 ${tex.inline(String.raw`T(\mathbf{x}) = \mathbf{x} + ${cv([1, 0])}`)}(平移)不是线性的。</p>
      <p>图中把 ${tex.inline(String.raw`A = ${mt(M.AL)}`)} 作用在 ${tex.inline(String.raw`\mathbf{u} = ${cv(M.LU_)}`)}、${tex.inline(String.raw`\mathbf{v} = ${cv(M.LV)}`)} 以及它们的和 ${tex.inline(cv(M.LW))} 上:</p>
      <div class="eq">${tex(String.raw`A\mathbf{u} = ${cv(M.AU)},\quad A\mathbf{v} = ${cv(M.AV)},\quad A(\mathbf{u} + \mathbf{v}) = ${cv(M.AW)} = A\mathbf{u} + A\mathbf{v}`)}</div>
      <p>以 <b>u</b> 和 <b>v</b> 为边的平行四边形被带到以 <i>A</i><b>u</b> 和 <i>A</i><b>v</b> 为边的平行四边形,对角线被带到对角线。把线性的含义画出来就是这样:<b>线性映射把平行四边形变成平行四边形</b>。把两条规则合起来,${tex.inline(String.raw`T(c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p) = c_1T(\mathbf{v}_1) + \cdots + c_pT(\mathbf{v}_p)`)}:线性映射保持每一个线性组合。工程师把它叫作<b>叠加原理</b>。</p>`,
    cam: cam('lin', 12, { az: 5, dy: 0.4 }), lit: 'lW', look: {}, scene: 'lin',
    fig: "A(u + v) = Au + Av",
  },
  {
    kicker: '2.2', title: "线性变换的矩阵", sub: "它的各列是 e₁ 和 e₂ 的像",
    body: `
      <p class="lede">每个向量都是单位向量的组合,${tex.inline(String.raw`\mathbf{x} = x_1\mathbf{e}_1 + x_2\mathbf{e}_2`)},所以由线性性有 ${tex.inline(String.raw`T(\mathbf{x}) = x_1T(\mathbf{e}_1) + x_2T(\mathbf{e}_2)`)}。知道单位向量去了哪里,就知道一切去了哪里。</p>
      <p>因此,从 ${tex.inline(String.raw`\mathbb{R}^n`)} 到 ${tex.inline(String.raw`\mathbb{R}^m`)} 的每个线性变换都是矩阵变换,由它的<b>标准矩阵</b>给出</p>
      <div class="eq">${tex(String.raw`A = \begin{bmatrix} T(\mathbf{e}_1) & T(\mathbf{e}_2) & \cdots & T(\mathbf{e}_n) \end{bmatrix}`)}</div>
      <p>要求矩阵,就问每个单位向量落在哪里,再把答案写成各列。图中的四个:</p>
      <ul>
        ${M.GALLERY.map(({ name, A }) => `<li><b>${name}</b>: ${tex.inline(mt(A.map(r => r.map(x => +x.toFixed(3)))))}</li>`).join('')}
      </ul>
      <p>旋转的两列是 ${tex.inline(String.raw`\langle \cos 60^\circ, \sin 60^\circ \rangle`)} 和 ${tex.inline(String.raw`\langle -\sin 60^\circ, \cos 60^\circ \rangle`)},所以它的精确元素是 ${tex.inline(String.raw`\tfrac12`)} 和 ${tex.inline(String.raw`\pm\tfrac{\sqrt3}{2}`)}。</p>
      <p>如果没有两个向量有相同的像,变换就是<b>一对一</b>的(单射),对矩阵来说就是它的各列线性无关。如果 ${tex.inline(String.raw`\mathbb{R}^m`)} 中的每个向量都是某个像,它就是<b>映上</b>的(满射),意思是它的各列张成 ${tex.inline(String.raw`\mathbb{R}^m`)}。投影既不是一对一的,也不是映上的:它把平面压平到 <i>x</i> 轴上,把 ⟨1, 0⟩ 和 ⟨1, 1⟩ 送到同一处,而且轴以外的点都不是像。</p>`,
    cam: cam('std', 15, { az: 3 }), lit: 'gshear', look: {}, scene: 'std',
    fig: "四个标准矩阵,按它们的各列",
  },
  {
    kicker: '2.3', title: "矩阵运算", sub: "相乘就是先做一个,再做另一个",
    body: `
      <p class="lede">同阶矩阵可以逐元素相加,也可以逐元素乘标量。有意思的运算是乘积。先作用 <i>B</i>,再作用 <i>A</i>,把 <b>x</b> 变成 ${tex.inline(String.raw`A(B\mathbf{x})`)};同时完成这两步的那个矩阵就是<b>乘积</b> <i>AB</i>,它的各列是 <i>A</i> 乘以 <i>B</i> 的各列:</p>
      <div class="eq">${tex(String.raw`AB = \begin{bmatrix} A\mathbf{b}_1 & A\mathbf{b}_2 & \cdots & A\mathbf{b}_p \end{bmatrix}`)}</div>
      <p>逐元素地看,这就是<b>行乘列法则</b>:<i>AB</i> 的第 (<i>i</i>, <i>j</i>) 个元素,是 <i>A</i> 的第 <i>i</i> 行与 <i>B</i> 的第 <i>j</i> 列的点积。当 <i>A</i> 的列数等于 <i>B</i> 的行数时,<i>AB</i> 才存在:<i>m</i> × <i>n</i> 矩阵乘 <i>n</i> × <i>p</i> 矩阵,得到 <i>m</i> × <i>p</i> 矩阵。</p>
      <p>顺序很重要。设 <i>A</i> 把平面旋转 90°,<i>B</i> 把平面剪切:</p>
      <div class="eq">${tex(String.raw`A = ${mt(M.PA)},\ B = ${mt(M.PB)}, \quad AB = ${mt(M.PAB)},\ BA = ${mt(M.PBA)}`)}</div>
      <p>先剪切再旋转(<i>AB</i>,左图)与先旋转再剪切(<i>BA</i>,右图),旗子最后停在不同的位置。一般来说 ${tex.inline(String.raw`AB \ne BA`)},而且 ${tex.inline(String.raw`AB = AC`)} 并不意味着 ${tex.inline(String.raw`B = C`)}。成立的是:${tex.inline(String.raw`A(BC) = (AB)C`)},${tex.inline(String.raw`A(B + C) = AB + AC`)},而且单位矩阵 <i>I</i> 不改变任何东西。</p>
      <p><b>转置</b> ${tex.inline(String.raw`A^T`)} 交换行和列,并且颠倒乘积的顺序:${tex.inline(String.raw`(AB)^T = B^TA^T`)}。幂就是重复的乘积:${tex.inline(String.raw`A^k = A \cdots A`)}。</p>`,
    cam: cam('prod', 14, { az: 0, dy: 0.4 }), lit: 'pAB', look: {}, scene: 'prod',
    fig: "AB 和 BA:同样两个动作,两种顺序",
  },
  {
    kicker: '2.4', title: "矩阵的逆", sub: "撤销一个变换",
    body: `
      <p class="lede">当存在矩阵 ${tex.inline('A^{-1}')} 能撤销它的作用,即 ${tex.inline(String.raw`A^{-1}A = AA^{-1} = I`)} 时,<i>A</i> 是<b>可逆</b>的。这时对每个 <b>b</b>,${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} 恰有一个解,${tex.inline(String.raw`\mathbf{x} = A^{-1}\mathbf{b}`)}。</p>
      <p>对于 2 × 2 矩阵 ${tex.inline(String.raw`\begin{bmatrix} a & b \\ c & d \end{bmatrix}`)},若 ${tex.inline(String.raw`ad - bc \ne 0`)},就交换主对角线上的元素,把其余元素变号,再除以 ${tex.inline("ad - bc")}。图中的矩阵有 ${tex.inline(`ad - bc = ${M.det(M.AI)}`)}:</p>
      <div class="eq">${tex(String.raw`A = ${mt(M.AI)}, \quad A^{-1} = ${mt(M.AII)}, \quad A^{-1}${cv(M.IB)} = ${cv(M.IX)}`)}</div>
      <p>图中 <i>A</i> 带动旗子,并把点 <b>x</b> = ${vec(M.IX)} 带到 <b>b</b> = ${vec(M.IB)};然后 ${tex.inline('A^{-1}')} 把两者都带回原处。</p>
      <p>对更大的矩阵,把 <i>A</i> 与 <i>I</i> 并排放在一起行化简:如果 <i>A</i> 化简成 <i>I</i>,同样的步骤就把 <i>I</i> 变成 ${tex.inline('A^{-1}')};如果化简不成,<i>A</i> 就没有逆。</p>
      <div class="eq">${tex(String.raw`\left[\begin{array}{rrr|rrr} 1 & 0 & 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 & 0 & 1 \end{array}\right] \to \left[\begin{array}{rrr|rrr} 1 & 0 & 0 & \frac12 & -\frac12 & \frac12 \\ 0 & 1 & 0 & -\frac12 & \frac12 & \frac12 \\ 0 & 0 & 1 & \frac12 & \frac12 & -\frac12 \end{array}\right]`)}</div>
      <p>逆会颠倒乘积的顺序,就像脱袜子和脱鞋:${tex.inline(String.raw`(AB)^{-1} = B^{-1}A^{-1}`)}。另外还有 ${tex.inline(String.raw`(A^{-1})^{-1} = A`)} 和 ${tex.inline(String.raw`(A^T)^{-1} = (A^{-1})^T`)}。</p>`,
    cam: cam('inv', 12, { az: -5, dy: 0.5 }), lit: 'nSolve', look: {}, scene: 'inv',
    fig: "先 A,再 A⁻¹ 把它带回来",
  },
  {
    kicker: '2.5', title: "可逆矩阵定理", sub: "许多问题,同一个答案",
    body: `
      <p class="lede">对于 <i>n</i> × <i>n</i> 方阵 <i>A</i>,下列命题要么<b>全部成立,要么全部不成立</b>:</p>
      <ul>
        <li><i>A</i> 可逆。</li>
        <li><i>A</i> 可以行化简成 <i>I</i>;它有 <i>n</i> 个主元。</li>
        <li>${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} 只有零解;各列线性无关;${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} 是一对一的。</li>
        <li>对每个 <b>b</b>,${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} 都有解;各列张成 ${tex.inline(String.raw`\mathbb{R}^n`)};${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} 是映上的。</li>
        <li>${tex.inline('A^T')} 可逆;${tex.inline(String.raw`\det A \ne 0`)}(第 3 章)。</li>
      </ul>
      <p>所以对方阵来说,一对一和映上是同时成立的。图中显示了不成立时是什么样子。${tex.inline(String.raw`S = ${mt(M.SG)}`)} 的各列在同一条直线上,因为 ${tex.inline(String.raw`${cv([2, 1])} = 2${cv([1, 0.5])}`)}。它把整个平面压到这条直线(蓝色)上:每个输出都是 ⟨2, 1⟩ 的倍数,所以对这条线以外的任何 <b>b</b>,${tex.inline(String.raw`S\mathbf{x} = \mathbf{b}`)} 都无解。</p>
      <p>而且它不是一对一的:${vec(M.SG_NULL)} 的每个倍数(红色)都落到 <b>0</b> 上,因为 ${tex.inline(String.raw`S${cv(M.SG_NULL)} = ${cv(M.app(M.SG, M.SG_NULL))}`)}。整条整条的点塌缩成了单个的点。没有什么能把平面重新展开:<i>S</i> 没有逆。</p>`,
    cam: cam('imt', 12.5, { az: 4, dy: 0.2 }), lit: 'sNull', look: {}, scene: 'imt',
    fig: "奇异矩阵把平面压扁",
  },
  {
    kicker: '2.6', title: "LU 分解", sub: "把消元的结果保存起来重复使用",
    body: `
      <p class="lede">不交换行的行化简把 <i>A</i> 写成 <i>LU</i>:<i>U</i> 是阶梯形,是上三角矩阵;<i>L</i> 是下三角矩阵,对角线上都是 1,里面存着消元用过的倍数。</p>
      <div class="eq">${tex(String.raw`${mt(M.LA)} = ${mt(M.LL)}${mt(M.LUu)}`)}</div>
      <p>这里消元时从第 2 行减去了 ${M.LL[1][0]} × 第 1 行,而这个 ${M.LL[1][0]} 就放在 <i>L</i> 里。作为变换来看,<i>A</i> = <i>LU</i> 的意思是先作用 <i>U</i>(拉伸并沿 <i>x</i> 轴剪切),再作用 <i>L</i>(沿 <i>y</i> 轴剪切),如图所示。</p>
      <p>要解 ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)},其中 ${tex.inline(String.raw`\mathbf{b} = ${cv(M.LB)}`)},就解两个三角方程组,每个都用代入法:</p>
      <div class="eq">${tex(String.raw`L\mathbf{y} = \mathbf{b} \Rightarrow \mathbf{y} = ${cv(M.LY)}, \qquad U\mathbf{x} = \mathbf{y} \Rightarrow \mathbf{x} = ${cv(M.LX)}`)}</div>
      <p>检验:${tex.inline(String.raw`${mt(M.LA)}${cv(M.LX)} = ${cv(M.app(M.LA, M.LX))}`)}。为什么要这么麻烦?分解一个 <i>n</i> × <i>n</i> 矩阵大约需要 ${tex.inline(String.raw`\tfrac23 n^3`)} 次算术运算,而且只做一次;之后每个新的 <b>b</b> 只需要约 ${tex.inline('2n^2')} 次。对成千上万个右端项(桥梁上的载荷、电路的输入)反复解同一个方程组的工程软件,只分解一次,然后重复使用 <i>L</i> 和 <i>U</i>。</p>`,
    cam: cam('lu', 13, { az: 5, dy: 0.9 }), lit: 'uPaper', look: {}, scene: 'lu',
    fig: "先 U,再 L:合起来就是 A",
  },
  {
    kicker: '2.7', title: "计算机图形学中的矩阵", sub: "多一个坐标,平移就变成了乘积",
    body: `
      <p class="lede">2 × 2 矩阵可以旋转、反射、剪切和拉伸,但永远不能平移:它总是固定原点。图形学也需要平移,所以给每个点加上第三个坐标 1。在这种<b>齐次坐标</b>中,(<i>x</i>, <i>y</i>) 是 ${tex.inline(String.raw`(x, y, 1)`)},而平移 (<i>h</i>, <i>k</i>) 是一个矩阵:</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} 1 & 0 & h \\ 0 & 1 & k \\ 0 & 0 & 1 \end{bmatrix}${"\\begin{bmatrix} x \\\\ y \\\\ 1 \\end{bmatrix}"} = ${"\\begin{bmatrix} x + h \\\\ y + k \\\\ 1 \\end{bmatrix}"}`)}</div>
      <p>现在每个动作都是一个 3 × 3 矩阵,一连串动作就是一个乘积。要把旗子绕点 (${M.HC.join(', ')}) 而不是绕原点旋转 ${M.HDEG}°:先把 (${M.HC.join(', ')}) 平移到原点,旋转,再平移回去。从右往左读,</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} 1 & 0 & ${M.HC[0]} \\ 0 & 1 & ${M.HC[1]} \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 & -${M.HC[0]} \\ 0 & 1 & -${M.HC[1]} \\ 0 & 0 & 1 \end{bmatrix} = ${mt(H)}`)}</div>
      <p>检验一个角:旗子在 (3, 1) 的角去了 ${tex.inline(String.raw`${mt(H)}${"\\begin{bmatrix} 3 \\\\ 1 \\\\ 1 \\end{bmatrix}"} = ${cv([...M.happ(M.H90, [3, 1]).map(v => +v.toFixed(9)), 1])}`)},这是绕 (2, 1) 的四分之一圈旋转。</p>
      <p>3D 图形学以同样的方式使用 4 × 4 矩阵,多一个第四坐标;图形芯片每一帧都要用它们乘上百万个点。本书中的图形就是这样画出来的。</p>`,
    cam: cam('homog', 12, { az: -5, dy: 0.5 }), lit: 'hFlag', look: {}, scene: 'homog',
    fig: "作为一个 3 × 3 乘积的绕点旋转",
  },
];

const mstr = A => `[[${A.map(r => r.map(x => g(x, 2)).join(', ')).join('], [')}]]`;
const cur = (k, s, f) => mstr(f(P(k, s)));
export const PLATES = {
  oPaper: { text: "被当前矩阵带动的方格纸。直线仍是直线,保持平行和等间距;原点不动。", facts: s => [['matrix', cur('open', s, u => M.chain(u, M.OPEN))]] },
  oPaperCols: { text: "e₁(红色)和 e₂(蓝色)的像:矩阵的第一列和第二列。", facts: s => { const A = M.chain(P('open', s), M.OPEN); return [["第 1 列", vec([A[0][0], A[1][0]].map(v => +v.toFixed(2)))], ["第 2 列", vec([A[0][1], A[1][1]].map(v => +v.toFixed(2)))]]; } },
  lGrid: { text: "被 A = [[2, −1], [1, 1]] 带动的方格,从 I 逐渐变化,再变回来。", facts: s => [["当前矩阵", cur('lin', s, u => M.lerpM(M.I2, M.AL, M.hold(u)))]] },
  lGhost: { text: "A 作用之前的 u = ⟨1, 1⟩,v = ⟨1, −1⟩ 和 u + v = ⟨2, 0⟩。", facts: () => [['u', vec(M.LU_)], ['v', vec(M.LV)], ["u + v", vec(M.LW)]] },
  lU: { text: "u 的像:A⟨1, 1⟩ = ⟨2 − 1, 1 + 1⟩。", facts: () => [["Au", vec(M.AU)]] },
  lV: { text: "v 的像:A⟨1, −1⟩ = ⟨2 + 1, 1 − 1⟩。", facts: () => [["Av", vec(M.AV)]] },
  lW: { text: "u + v 的像。它是以 Au 和 Av 为边的平行四边形的对角线:A(u + v) = Au + Av。", facts: () => [['A(u + v)', vec(M.AW)], ["Au + Av", vec(M.add(M.AU, M.AV))]] },
  ...Object.fromEntries(M.GALLERY.flatMap(({ key, name, A }) => [[`g${key}`, { text: `${name}. Its columns are where e₁ and e₂ land.`, facts: () => [['matrix', mstr(A)], ['det', g(M.det(A), 3)]] }],
    [`g${key}Cols`, { text: "T(e₁) 为红色,T(e₂) 为蓝色:把它们读成各列。", facts: () => [['T(e₁)', vec([A[0][0], A[1][0]].map(v => +v.toFixed(3)))], ['T(e₂)', vec([A[0][1], A[1][1]].map(v => +v.toFixed(3)))]] }]])),
  pAB: { text: "AB:先剪切(B),再旋转(A)。乘积要从右往左读。", facts: () => [['AB', mstr(M.PAB)]] },
  pABCols: { text: "到目前为止乘积的各列。", facts: s => { const A = M.prodAt(P('prod', s), M.PB, M.PA); return [["当前矩阵", mstr(A)]]; } },
  pBA: { text: "BA:先旋转(A),再剪切(B)。是另一个矩阵,所以停在另一个位置。", facts: () => [['BA', mstr(M.PBA)]] },
  pBACols: { text: "到目前为止乘积的各列。", facts: s => [["当前矩阵", mstr(M.prodAt(P('prod', s), M.PA, M.PB))]] },
  nPaper: { text: "方格纸在 A = [[2, 1], [1, 1]] 下的样子,然后在 A⁻¹ = [[1, −1], [−1, 2]] 下被带回来。", facts: s => [["当前矩阵", cur('inv', s, M.invAt)], ["det A", g(M.det(M.AI))]] },
  nPaperCols: { text: "当前矩阵的各列。", facts: s => [["当前矩阵", cur('inv', s, M.invAt)]] },
  nSolve: { text: "x = ⟨1, 1⟩ 是满足 Ax = b = ⟨3, 2⟩ 的唯一向量;A⁻¹ 由 b 把它求出来。", facts: () => [['b', vec(M.IB)], ['A⁻¹b', vec(M.IX)]] },
  sDots: { text: "一个 5 × 5 的点阵,被 S = [[1, 2], [½, 1]] 带动。每一个点都落在过 ⟨2, 1⟩ 的直线上。", facts: s => [["当前矩阵", cur('imt', s, M.imtAt)], ["当前 det", g(M.det(M.imtAt(P('imt', s))), 3)]] },
  sNull: { text: "⟨−2, 1⟩ 的倍数。S 把其中每一个都送到 0:⟨−2 + 2, −1 + 1⟩。", facts: () => [["S⟨−2, 1⟩", vec(M.app(M.SG, M.SG_NULL))]] },
  sCol: { text: "⟨2, 1⟩ 的倍数所在的直线,S 的每个输出都落在这里。这条线以外的向量永远达不到。", facts: () => [["S⟨1, 0⟩", vec(M.app(M.SG, [1, 0]))], ["S⟨0, 1⟩", vec(M.app(M.SG, [0, 1]))]] },
  uPaper: { text: "方格纸先经过 U,再经过 L。它们的乘积是 A = [[2, 1], [4, 5]]。", facts: s => [["当前矩阵", cur('lu', s, M.luAt)]] },
  uPaperCols: { text: "当前矩阵的各列;最后是 A 的各列 ⟨2, 4⟩ 和 ⟨1, 5⟩。", facts: s => [["当前矩阵", cur('lu', s, M.luAt)]] },
  hFlag: { text: "旗子被单个 3 × 3 矩阵 T(2, 1) R T(−2, −1) 绕 (2, 1) 旋转。", facts: s => [['angle', `${g(M.homogDeg(P('homog', s)), 1)}°`]] },
  hPivot: { text: "旋转所绕的点。它留在原处:平移到 0,旋转(0 仍是 0),再平移回去。", facts: () => [['pivot', '(2, 1)']] },
  hOrigin: { text: "原点。2 × 2 矩阵只能绕它旋转;齐次坐标可以绕任何点旋转。", facts: () => [["(0, 0) 去了", `(${M.happ(M.H90, [0, 0]).map(v => g(v)).join(', ')})`]] },
};
