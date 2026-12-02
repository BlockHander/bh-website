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
    kicker: "第 3 章", title: "行列式", sub: "矩阵把空间拉伸了多少",
    body: `
      <p class="lede">方阵有一个数,说明它把空间拉伸了多少:它的<b>行列式</b>。把 ${tex.inline(String.raw`A = ${mt(A)}`)} 作用在单位立方体上,立方体就变成一个倾斜的盒子,即<b>平行六面体</b>,<i>A</i> 的各列就是它的棱。它的体积是 ${tex.inline(String.raw`|\det A| = ${M.D3}`)}。</p>
      <p>不只是立方体,每一个区域的体积都乘以同一个因子:体积为 2 的球变成体积为 ${2 * M.D3} 的歪斜的球。在平面上,2 × 2 行列式使面积乘以这个因子。</p>
      <p>符号说明矩阵是保持空间的定向(为正),还是把它变成镜像(为负)。行列式为 0 说明矩阵把空间压成了平的,这恰好就是它不能被还原的情形。这一条检验 ${tex.inline(String.raw`\det A \ne 0`)} 也被列入可逆矩阵定理。</p>`,
    cam: cam('open', 11, { az: -30, el: 18, dy: 0.2 }), lit: 'oBox', look: {}, scene: 'open',
    fig: "单位立方体变成体积为 5 的盒子",
  },
  {
    kicker: '3.1', title: "用面积表示 2 × 2 行列式", sub: "从长方形中剪出 ad − bc",
    body: `
      <p class="lede">对于 ${tex.inline(String.raw`A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}`)},${tex.inline(String.raw`\det A = ad - bc`)},而 ${tex.inline(String.raw`|\det A|`)} 就是以列 ${tex.inline(String.raw`\langle a, c\rangle`)} 和 ${tex.inline(String.raw`\langle b, d\rangle`)} 为边的平行四边形的面积。</p>
      <p>图中对 ${tex.inline(String.raw`A = ${mt(M.AR)}`)} 做了验证。平行四边形外面的长方形面积是 ${tex.inline(`(a + b)(c + d) = ${M.BOX[0]} \\times ${M.BOX[1]} = ${M.BOX[0] * M.BOX[1]}`)}。平行四边形之外有两个面积为 ${tex.inline(String.raw`\tfrac12 ac`)} 的三角形、两个面积为 ${tex.inline(String.raw`\tfrac12 bd`)} 的三角形,以及两个面积为 <i>bc</i> 的小长方形:</p>
      <div class="eq">${tex(String.raw`(a + b)(c + d) - ac - bd - 2bc = ad - bc`)}</div>
      <p>代入这些数,${tex.inline(`${M.BOX[0] * M.BOX[1]} - ${M.PIECE_SUM} = ${M.ARD} = 3(2) - 1(1)`)}。把左边展开,就证明了对这个位置上的任意平行四边形该公式都成立。</p>
      <p>记法:行列式也可以用竖线写成 ${tex.inline(String.raw`${dt(M.AR)} = ${M.ARD}`)}。矩阵变换 ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} 把每个面积乘以 ${tex.inline(String.raw`|\det A|`)}:它把单位正方形变成这个平行四边形,而任何图形都可以用很小的正方形铺满。</p>`,
    cam: cam('area', 11.5, { az: 4, dy: 0.2 }), lit: 'aPar', look: {}, scene: 'area',
    fig: "ad − bc:长方形减去四个角",
  },
  {
    kicker: '3.2', title: "余子式展开", sub: "任意阶行列式",
    body: `
      <p class="lede"><i>n</i> × <i>n</i> 行列式由若干个 (<i>n</i> − 1) × (<i>n</i> − 1) 行列式构成。划去 <i>A</i> 的第 <i>i</i> 行和第 <i>j</i> 列,得到<b>余子式</b> ${tex.inline('A_{ij}')};<b>代数余子式</b>是 ${tex.inline(String.raw`C_{ij} = (-1)^{i+j}\det A_{ij}`)},其符号按棋盘格排列。那么沿第一行展开,</p>
      <div class="eq">${tex(String.raw`\det A = a_{11}C_{11} + a_{12}C_{12} + \cdots + a_{1n}C_{1n}`)}</div>
      <p>对开头那一页的矩阵:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${dt(A)} &= ${A[0][0]}${dt(M.minor(A, 0, 0))} - ${A[0][1]}${dt(M.minor(A, 0, 1))} + ${A[0][2]}${dt(M.minor(A, 0, 2))} \\ &= ${A[0][0]}(${M.COF[0]}) - ${A[0][1]}(${-M.COF[1]}) + 0 = ${M.D3} \end{aligned}`)}</div>
      <p>沿任意一行或任意一列展开,得到的数都相同,所以选零最多的那一行(列)。对于<b>三角</b>矩阵,一次又一次沿第一列展开,最后只剩对角线元素的乘积:${tex.inline(String.raw`\det\begin{bmatrix} 2 & 7 & 1 \\ 0 & 3 & 5 \\ 0 & 0 & 4 \end{bmatrix} = 2 \cdot 3 \cdot 4 = 24`)}。</p>
      <p>代数余子式展开是一种定义,而不是一种计算方法:25 × 25 行列式有 ${tex.inline("25! \\approx 1.6 \\times 10^{25}")} 项。行化简(下一页)大约只需要 ${tex.inline(String.raw`\tfrac23 n^3`)} 次运算,当 <i>n</i> = 25 时大约一万次。</p>
      <p>图中,盒子的第三条棱平行于第一条棱滑动。盒子倾斜了,但体积仍是 ${M.D3}:把一列的倍数加到另一列上,行列式永远不变。</p>`,
    cam: cam('cof', 11, { az: -34, el: 16, dy: 0.2 }), lit: 'cBox', look: {}, scene: 'cof',
    fig: "盒子倾斜了,体积仍是 5",
  },
  {
    kicker: '3.3', title: "行列式的性质", sub: "行运算对它有什么影响",
    body: `
      <p class="lede">每种行运算改变行列式的方式是固定的:</p>
      <ul>
        <li><b>倍加</b>(把一行的倍数加到另一行):不变。</li>
        <li><b>对换</b>(交换两行):符号改变。</li>
        <li>把一行<b>倍乘</b> <i>k</i>:行列式乘以 <i>k</i>。</li>
      </ul>
      <p>因为 ${tex.inline(String.raw`\det A^T = \det A`)},所以列运算也有同样的结论,图中演示的就是列运算。从 ${tex.inline(String.raw`${mt(M.PR)}`)} 出发,它把第二列换成它自己减去第一列的 ⅓。平行四边形被剪切成竖直的,面积仍是 ${M.det2(M.PR)}。接着把第二列加倍,面积加倍为 ${g(M.det2(M.PR_SCALED))}。</p>
      <p>这就给出了实用的计算方法:只用倍加和对换把矩阵行化简成阶梯形 <i>U</i>,然后 ${tex.inline(String.raw`\det A = (-1)^r \cdot (\text{product of the diagonal of } U)`)},其中 <i>r</i> 是对换的次数。</p>
      <div class="eq">${tex(String.raw`${dt([[1, 2, 3], [2, 5, 7], [1, 3, 5]])} = ${dt([[1, 2, 3], [0, 1, 1], [0, 1, 2]])} = ${dt([[1, 2, 3], [0, 1, 1], [0, 0, 1]])} = 1`)}</div>
      <p>这也解释了关键事实:行化简不会把非零行列式变成 0,也不会把 0 变回非零,所以<b>A 可逆当且仅当 det A ≠ 0</b>。有两行相等、有一行为零或各列线性相关的矩阵,行列式为 0。还要注意,对 <i>n</i> × <i>n</i> 矩阵有 ${tex.inline(String.raw`\det(kA) = k^n \det A`)}:每一行都被倍乘了。</p>`,
    cam: cam('props', 11.5, { az: -4, dy: 0.5 }), lit: 'pPar', look: {}, scene: 'props',
    fig: "倍加保持面积不变;倍乘使面积加倍",
  },
  {
    kicker: '3.4', title: "乘积的行列式", sub: "拉伸因子相乘",
    body: `
      <p class="lede">对于同阶的方阵,</p>
      <div class="eq">${tex(String.raw`\det(AB) = (\det A)(\det B)`)}</div>
      <p>从拉伸的角度看,这并不奇怪。<i>AB</i> 先作用 <i>B</i>,再作用 <i>A</i>。<i>B</i> 把每个面积乘以 ${tex.inline(String.raw`|\det B|`)},然后 <i>A</i> 再乘以 ${tex.inline(String.raw`|\det A|`)}。图中,</p>
      <div class="eq">${tex(String.raw`B = ${mt(M.PB)},\ \det B = ${M.det2(M.PB)}; \quad A = ${mt(M.PA)},\ \det A = ${M.det2(M.PA)}; \quad AB = ${mt(M.PAB)},\ \det AB = ${M.det2(M.PAB)}`)}</div>
      <p>单位正方形先变成面积为 ${M.det2(M.PB)} 的平行四边形,再变成面积为 ${M.det2(M.PAB)} 的平行四边形。</p>
      <p>推论:${tex.inline(String.raw`\det(A^{-1}) = 1/\det A`)},因为 ${tex.inline(String.raw`\det A \cdot \det A^{-1} = \det I = 1`)};以及 ${tex.inline(String.raw`\det(A^k) = (\det A)^k`)}。但和不遵守这样的规律:${tex.inline(String.raw`\det(A + B)`)} 通常不等于 ${tex.inline(String.raw`\det A + \det B`)}。例如 ${tex.inline(String.raw`\det I + \det I = 2`)},而对 2 × 2 矩阵有 ${tex.inline(String.raw`\det(2I) = 4`)}。</p>`,
    cam: cam('prod', 12, { az: 4, dy: 0.4 }), lit: 'mSq', look: {}, scene: 'prod',
    fig: "面积先 ×2,再 ×3:一共 ×6",
  },
  {
    kicker: '3.5', title: "定向:负的行列式", sub: "镜像",
    body: `
      <p class="lede">面积永远不为负,但行列式可以为负。符号记录的是<b>定向</b>。从第一列沿逆时针方向转到第二列,如同从 <b>e</b>₁ 到 <b>e</b>₂,行列式为正;沿顺时针方向,行列式为负。</p>
      <p>图中让单位矩阵经过矩阵 ${tex.inline(String.raw`\begin{bmatrix} 1 - 2t & 0 \\ 0 & 1 \end{bmatrix}`)} 逐渐滑向反射矩阵 ${tex.inline(String.raw`${mt(M.REF)}`)}。行列式从 1 下降,经过 0(此时旗子被压成一条竖直的线),降到 −1(旗子重新出现,但文字是反的)。从一种定向到另一种定向的连续矩阵路径必须经过行列式为 0 的矩阵:只靠拉伸和旋转,是没有办法把左手变成右手的。</p>
      <p>交换两列就交换了棱的顺序,所以符号改变。在三维中,符号说明各列构成的是右手系(如 ${tex.inline(String.raw`\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3`)})还是左手系。物理中的<b>叉积</b>就来源于此:${tex.inline(String.raw`\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = \det[\,\mathbf{u}\ \mathbf{v}\ \mathbf{w}\,]`)},一个带符号的体积。</p>`,
    cam: cam('orient', 10.5, { az: 0, dy: 0.7 }), lit: 'rFlag', look: {}, scene: 'orient',
    fig: "经过 det 0 变成镜像",
  },
  {
    kicker: '3.6', title: "克拉默法则", sub: "解表示为行列式之比",
    body: `
      <p class="lede">对于可逆的 <i>n</i> × <i>n</i> 矩阵 <i>A</i>,${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} 的解的各分量为</p>
      <div class="eq">${tex(String.raw`x_i = \frac{\det A_i(\mathbf{b})}{\det A}`)}</div>
      <p>其中 ${tex.inline(String.raw`A_i(\mathbf{b})`)} 是把 <i>A</i> 的第 <i>i</i> 列换成 <b>b</b> 得到的矩阵。对于 ${tex.inline(String.raw`A = ${mt(M.CA)}`)} 和 ${tex.inline(String.raw`\mathbf{b} = ${cv(M.CB)}`)}:</p>
      <div class="eq">${tex(String.raw`x_1 = \frac{${dt(M.CA1)}}{${dt(M.CA)}} = \frac{${M.CD1}}{${M.CD}} = ${M.CD1 / M.CD}, \qquad x_2 = \frac{${dt(M.CA2)}}{${M.CD}} = \frac{${M.CD2}}{${M.CD}} = ${M.CD2 / M.CD}`)}</div>
      <p>图中对 ${tex.inline('x_1')} 说明了其中的道理。以 ${tex.inline(String.raw`\mathbf{a}_1, \mathbf{a}_2`)} 为边的蓝色平行四边形面积为 det <i>A</i>。把它的第一条边拉伸到 ${tex.inline(String.raw`x_1\mathbf{a}_1`)},面积就乘以 ${tex.inline('x_1')}。再把这条边沿着 ${tex.inline(String.raw`\mathbf{a}_2`)} 滑动,直到到达 ${tex.inline(String.raw`\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2`)}:这是一个剪切,面积不变。所以以 <b>b</b> 和 ${tex.inline(String.raw`\mathbf{a}_2`)} 为边的平行四边形,面积为 ${tex.inline(String.raw`\det A_1(\mathbf{b})`)},是蓝色平行四边形的 ${tex.inline('x_1')} 倍。</p>
      <p>克拉默法则是解 2 × 2 和 3 × 3 方程组以及做证明的好工具:它说明了解怎样随各元素的变化而变化。对大型方程组它就慢得无法接受,计算机用的是行化简。把它用到 <i>I</i> 的各列上,就得到<b>伴随矩阵公式</b> ${tex.inline(String.raw`A^{-1} = \tfrac{1}{\det A}\operatorname{adj} A`)},对 2 × 2 矩阵,它就是大家熟悉的"交换主对角元素、副对角元素变号"。</p>`,
    cam: cam('cramer', 12.5, { az: 4, dy: 0.9 }), lit: 'kB', look: {}, scene: 'cramer',
    fig: "x₁ 表示为面积之比",
  },
];

const mstr = X => `[[${X.map(r => r.map(x => g(x, 2)).join(', ')).join('], [')}]]`;
const vol = X => g(M.det3(X), 2);
export const PLATES = {
  oBox: { text: "A 作用下的单位立方体:以 A 的三列为棱的盒子。它的体积从 1 增大到 |det A| = 5。", facts: s => { const X = M.openAt(P('open', s)); return [["当前容积", vol(X)], ["det A", `${M.D3}`]]; } },
  oBoxCols: { text: "e₁、e₂、e₃ 的像:A 的各列 ⟨2, 0, 1⟩、⟨1, 2, 0⟩、⟨0, 1, 1⟩,完整显示。", facts: () => [0, 1, 2].map(j => [`column ${j + 1}`, `⟨${M.col(A, j).join(', ')}⟩`]) },
  aPar: { text: "以 ⟨3, 1⟩ 和 ⟨1, 2⟩ 为边的平行四边形。它的面积是 3·2 − 1·1 = 5。", facts: () => [['ad', '6'], ['bc', '1'], ['area', `${M.ARD}`]] },
  aCols: { text: "A 的两列:⟨a, c⟩ 和 ⟨b, d⟩。", facts: () => [["⟨a, c⟩", '⟨3, 1⟩'], ["⟨b, d⟩", '⟨1, 2⟩']] },
  aBox: { text: "包住平行四边形的长方形,(a + b) 乘 (c + d)。", facts: () => [['size', `${M.BOX[0]} × ${M.BOX[1]}`], ['area', `${M.BOX[0] * M.BOX[1]}`]] },
  aCut: { text: "平行四边形之外的部分:四个三角形和两个正方形,一共 7 平方单位。", facts: () => M.PIECES.map((p, k) => [`${p.kind === 'tri' ? 'triangle' : 'square'} ${k + 1}`, g(p.area)]) },
  cBox: { text: "以 A 的各列为棱的盒子,第三列换成 a₃ + s·a₁。沿一条棱倾斜,底面和高都不变,所以体积也不变。", facts: s => [['volume', vol(M.cofAt(P('cof', s)))]] },
  cBoxCols: { text: "各列;第三列平行于第一列滑动。", facts: s => { const X = M.cofAt(P('cof', s)); return [["第三列", `⟨${M.col(X, 2).map(v => g(v, 2)).join(', ')}⟩`]]; } },
  pGhost: { text: "做任何列运算之前,[[3, 1], [1, 2]] 的平行四边形。", facts: () => [['area', '5']] },
  pPar: { text: "当前矩阵的平行四边形。", facts: s => { const X = M.propsAt(P('props', s)); return [['matrix', mstr(X)], ['det', g(M.det2(X), 2)], ['step', M.propsStage(P('props', s))]]; } },
  pCols: { text: "第一列 ⟨3, 1⟩ 固定;第二列先被剪切成竖直,再加倍。", facts: s => { const X = M.propsAt(P('props', s)); return [["第 2 列", `⟨${M.col(X, 1).map(v => g(v, 2)).join(', ')}⟩`]]; } },
  mUnit: { text: "单位正方形,面积为 1。", facts: () => [['area', '1']] },
  mSq: { text: "单位正方形先在 B 下,再在 A 下。它的面积是两个拉伸因子的乘积。", facts: s => [["当前面积", g(M.det2(M.prodAt(P('prod', s))), 2)], ["det B", `${M.det2(M.PB)}`], ["det AB", `${M.det2(M.PAB)}`]] },
  rGhost: { text: "变换前的旗子:从左往右读,旗杆在左边。", facts: () => [['det', '1']] },
  rFlag: { text: "[[1 − 2t, 0], [0, 1]] 作用下的旗子。t = ½ 时它是一条线(det 0);t = 1 时它是镜像(det −1)。", facts: s => [['det', g(M.det2(M.orientAt(P('orient', s))), 2)]] },
  rCols: { text: "第一列从 ⟨1, 0⟩ 经 ⟨0, 0⟩ 变到 ⟨−1, 0⟩:从它转到第二列的方向由逆时针变成了顺时针。", facts: s => [["第 1 列", `⟨${g(M.orientAt(P('orient', s))[0][0], 2)}, 0⟩`]] },
  kA: { text: "以 A 的各列为边的平行四边形,面积 det A = 5。", facts: () => [['a₁', '⟨2, 1⟩'], ['a₂', '⟨1, 3⟩'], ['area', `${M.CD}`]] },
  kB: { text: "它的第一条边被拉伸到 x₁a₁ = 2a₁,再沿 a₂ 滑到 b。拉伸使面积加倍;滑动不改变面积。", facts: s => { const v = M.cramerSide(P('cramer', s)); return [["第一条边", `⟨${v.map(x => g(x, 2)).join(', ')}⟩`], ['area', g(M.det2([[v[0], M.CA[0][1]], [v[1], M.CA[1][1]]]), 2)]]; } },
  kb: { text: "b = 2a₁ + a₂:方程组的右边。", facts: () => [['x₁', `${M.CX[0]}`], ['x₂', `${M.CX[1]}`]] },
  kCols: { text: "a₂,两个平行四边形共有的边。", facts: () => [['a₂', '⟨1, 3⟩']] },
};
