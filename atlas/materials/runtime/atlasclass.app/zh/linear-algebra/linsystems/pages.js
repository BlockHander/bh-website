// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d) || 0);                                              // a number inside LaTeX
const vec = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const NL = String.raw` \\ `;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const aug = A => String.raw`\left[\begin{array}{rr|r} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{array}\right]`;
// the camera: aimed at a page's sheet (dx, dy from its center), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);

export const PAGES = [
  {
    kicker: "第1章", title: "线性方程", sub: "直线、平面及其交点",
    body: `
      <p class="lede">线性方程把各个未知数各乘一个数后相加,并令总和等于一个数:${tex.inline(String.raw`2x_1 - x_2 + 5x_3 = 7`)}。没有平方,没有未知数的乘积,没有平方根。<b>方程组</b>是必须同时成立的几个这样的方程。</p>
      <p>三个未知数的每个方程都是空间中的一个平面。图中有三个:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x_1 + x_2 + x_3 &= ${M.B3[0]} \\ x_1 - x_2 + 2x_3 &= ${M.B3[1]} \\ 2x_1 + x_2 - x_3 &= ${M.B3[2]} \end{aligned}`)}</div>
      <p>当右端改变时,平面不转动而平移,三个平面的交点也随之移动。当平面停在方程所规定的位置时,它们恰好交于一点 ${tex.inline(String.raw`(${M.X3.map(x => n(x)).join(', ')})`)}:验证一下它满足全部三个方程。</p>
      <p>线性代数研究这样的方程组,以及描述它们的向量和矩阵。它是计算机图形学、数据拟合、搜索引擎、机器学习、电路和量子力学的底层,因为有那么多问题要么本身是线性的,要么可以用线性的东西来近似求解。</p>`,
    cam: cam('open', 13, { az: -28, el: 18, dy: 0.6 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "三个平面,一个点",
  },
  {
    kicker: '1.1', title: "线性方程组", sub: "一个解、无解,或无穷多个解",
    body: `
      <p class="lede">方程组的<b>解</b>是使每个方程同时成立的一组数。<b>解集</b>是所有这样的解。两个方程组有相同的解集时,称它们<b>同解</b>。</p>
      <p>有两个未知数时,每个方程是一条直线,解是每条直线上都有的一个点。两条直线只可能有三种相交方式,图中从左到右依次是:</p>
      <ul>
        <li><b>相交一次。</b>${tex.inline("x + y = 3")} 和 ${tex.inline("x - y = 1")} 交于 ${tex.inline(String.raw`(${M.CASE_X.join(', ')})`)}:恰有一个解。</li>
        <li><b>永不相交。</b>${tex.inline("x + y = 3")} 和 ${tex.inline("x + y = 1")} 平行。没有一个点同时使和为 3 和 1:无解。这个方程组是<b>不相容</b>的。</li>
        <li><b>处处相交。</b>${tex.inline("2x + 2y = 6")} 是第一个方程的两倍,是同一条直线。它上面的每个点都是解:无穷多个。</li>
      </ul>
      <p>灰色的点沿第一条直线移动。只有当它也在蓝色直线上时,它才是方程组的解。</p>
      <p>对任意个方程和未知数,同样的三种结果都成立。线性方程组<b>无解、恰有一个解,或有无穷多个解</b>;绝不会恰有两个解。如果有两个解,通过它们的直线上的每一点也都是解。</p>`,
    cam: cam('cases', 22, { az: 4 }), lit: 'c0Sol', look: {}, scene: 'cases',
    fig: "两条直线相交一次、永不相交或处处相交",
  },
  {
    kicker: '1.2', title: "行化简与阶梯形", sub: "化简方程,保持解不变",
    body: `
      <p class="lede">方程组用它的<b>增广矩阵</b>来存放:先是系数,然后一条竖线,再是右端项。三种<b>初等行变换</b>把它变成同解的方程组:把一行换成它自己加上另一行的倍数(<b>倍加</b>),交换两行(<b>对换</b>),把一行乘一个非零的数(<b>倍乘</b>)。</p>
      <p>每一种都是可逆的,而且都保持所有的解,所以可以随意用来化简。取 ${tex.inline("x + 2y = 5")},${tex.inline("3x - y = 1")}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} &${aug(M.AUG)} \\ \xrightarrow{R_2 - 3R_1} &${aug(M.STEP1)} \\ \xrightarrow{-\frac{1}{7}R_2} &${aug(M.STEP2)} \\ \xrightarrow{R_1 - 2R_2} &${aug(M.STEP3)} \end{aligned}`)}</div>
      <p>最后一个矩阵读作 ${tex.inline(String.raw`x = ${n(M.ROWX[0])},\ y = ${n(M.ROWX[1])}`)}。图中每次运算都使一条直线转动,但总是绕同一个点 (1, 2):新的一行是 (1, 2) 已经满足的各行的组合。</p>
      <p>如果全零的行都在最下面,并且每一行的第一个非零元素(它的<b>主元</b>)都在上一行主元的右边,矩阵就是<b>阶梯形</b>。在<b>简化阶梯形</b>中,每个主元都是 1,并且是它所在列中唯一的非零元素。每个矩阵行化简后都恰好得到一个简化阶梯形。</p>
      <p>有主元的列对应<b>基本变量</b>;其余的是<b>自由变量</b>,可以取任何值。方程组相容,当且仅当没有哪一行化简为 ${tex.inline(String.raw`[\,0 \ \cdots \ 0 \mid c\,]`)}(其中 ${tex.inline(String.raw`c \ne 0`)});此时没有自由变量就有一个解,至少有一个自由变量就有无穷多个解。这个过程就是<b>高斯消元法</b>,不过中国数学家大约两千年前就在算筹上用它了,见 <i>九章算术</i>。</p>`,
    cam: cam('rows', 12.5, { az: -6, dy: 0.4 }), lit: 'rSol', look: {}, scene: 'rows',
    fig: "行运算使直线转动,而不改变解",
  },
  {
    kicker: '1.3', title: "向量方程", sub: "同一个方程组,按列来读",
    body: `
      <p class="lede">${tex.inline(String.raw`\mathbb{R}^n`)} 中的<b>向量</b>是 <i>n</i> 个数的列表,写成一列。向量按元素相加,按元素数乘。${tex.inline(String.raw`\mathbf{v}_1, \dots, \mathbf{v}_p`)} 的<b>线性组合</b>是 ${tex.inline(String.raw`c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p`)},其中 ${tex.inline('c_i')} 是某些权重。</p>
      <p>上一页的方程组要求的是各列的权重:</p>
      <div class="eq">${tex(String.raw`x_1${cv(M.A1)} + x_2${cv(M.A2)} = ${cv(M.BV)}`)}</div>
      <p>横着读,这就是原来的两个方程。当作向量来读,它问的是:多少个 ${tex.inline(String.raw`\mathbf{a}_1 = ${cv(M.A1)}`)} 和多少个 ${tex.inline(String.raw`\mathbf{a}_2 = ${cv(M.A2)}`)} 加起来等于 <b>b</b>?图中把 ${tex.inline(String.raw`x_1\mathbf{a}_1`)} 和 ${tex.inline(String.raw`x_2\mathbf{a}_2`)} 首尾相接。用行化简得到的权重 ${tex.inline(String.raw`x_1 = ${n(M.W[0])}`)} 和 ${tex.inline(String.raw`x_2 = ${n(M.W[1])}`)},它们恰好落在 <b>b</b> 上:</p>
      <div class="eq">${tex(String.raw`${n(M.W[0])}${cv(M.A1)} + ${n(M.W[1])}${cv(M.A2)} = ${cv(M.add(M.A1, M.scale(2, M.A2)))}`)}</div>
      <p>同一个问题的两幅图像:<b>行图像</b>(直线相交)和<b>列图像</b>(箭头合成)。向量方程 ${tex.inline(String.raw`x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n = \mathbf{b}`)} 与增广矩阵为 ${tex.inline(String.raw`[\,\mathbf{a}_1 \ \cdots \ \mathbf{a}_n \mid \mathbf{b}\,]`)} 的方程组有相同的解。</p>`,
    cam: cam('cols', 12.5, { az: 6, dy: 0.3 }), lit: 'vX1', look: {}, scene: 'cols',
    fig: "x₁a₁ + x₂a₂ = b,首尾相接",
  },
  {
    kicker: '1.4', title: "矩阵方程 Ax = b", sub: "以及各列的张成",
    body: `
      <p class="lede">各列为 ${tex.inline(String.raw`\mathbf{a}_1, \dots, \mathbf{a}_n`)} 的矩阵 <i>A</i> 与 ${tex.inline(String.raw`\mathbb{R}^n`)} 中向量 <b>x</b> 的乘积,是以 <b>x</b> 的各元素为权重的各列的组合:${tex.inline(String.raw`A\mathbf{x} = x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n`)}。所以方程组、向量方程和<b>矩阵方程</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} 是同一个问题的三种写法。</p>
      <p>一组向量的<b>张成</b>是它们所有的线性组合。${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} 有解,当且仅当 <b>b</b> 在 <i>A</i> 各列的张成之中。</p>
      <p>图中,${tex.inline(String.raw`\mathbf{a}_1 = ${cv(M.S1)}`)} 和 ${tex.inline(String.raw`\mathbf{a}_2 = ${cv(M.S2)}`)} 张成一个过原点的平面,即平面 ${tex.inline("x_3 = x_1 + x_2")}。红色箭头是权重在游走的一个组合;它从不离开这个平面。向量 ${tex.inline(String.raw`${cv(M.BIN)} = \mathbf{a}_1 + \mathbf{a}_2`)} 在平面上。向量 ${tex.inline(cv(M.BOUT))} 不在,因为 ${tex.inline(`${M.BOUT[0]} + ${M.BOUT[1]} \\ne ${M.BOUT[2]}`)},行化简也这样说:</p>
      <div class="eq">${tex(String.raw`\left[\begin{array}{rr|r} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \end{array}\right] \xrightarrow{R_3 - R_1 - R_2} \left[\begin{array}{rr|r} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & ${n(M.offBy(M.BOUT))} \end{array}\right]`)}</div>
      <p>最后一行说 ${tex.inline(`0 = ${n(M.offBy(M.BOUT))}`)}:无解。对 <i>m</i> × <i>n</i> 矩阵,以下命题同真或同假:对每个 <b>b</b>,${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} 都有解;各列张成 ${tex.inline(String.raw`\mathbb{R}^m`)};<i>A</i> 的每一行都有主元。两列永远张不成 ${tex.inline(String.raw`\mathbb{R}^3`)}:三行最多只有两个主元。</p>`,
    cam: cam('span', 11.5, { az: -32, el: 20, dy: 0.2 }), lit: 'sComb', look: {}, scene: 'span',
    fig: "两个向量张成 R³ 中的一个平面",
  },
  {
    kicker: '1.5', title: "线性方程组的解集", sub: "一个特解加上齐次方程的解",
    body: `
      <p class="lede">方程组 ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} 称为<b>齐次</b>方程组。它总有<b>平凡解</b> ${tex.inline(String.raw`\mathbf{x} = \mathbf{0}`)},并且当且仅当有自由变量时才有其他解。</p>
      <p>取单个方程 ${tex.inline("x_1 + 2x_2 = 0")}。设 ${tex.inline("x_2 = t")} 是自由的;那么 ${tex.inline("x_1 = -2t")},每个解都是</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = t${cv(M.NULLV)}`)}</div>
      <p>这就是<b>参数向量形式</b>:一条过原点的直线,图中是蓝色的。现在把右边改成 ${M.EQ[2]}:${tex.inline(`x_1 + 2x_2 = ${M.EQ[2]}`)}。一个解是 ${tex.inline(String.raw`\mathbf{p} = ${cv(M.PART)}`)},因为 ${tex.inline(`${M.PART[0]} + 2(${M.PART[1]}) = ${M.EQ[2]}`)}。所有的解是</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = \mathbf{p} + t\mathbf{v} = ${cv(M.PART)} + t${cv(M.NULLV)}`)}</div>
      <p>红色直线:就是蓝色直线平移了 <b>p</b>。图中移动 <i>t</i>:蓝色箭头 ${tex.inline(String.raw`t\mathbf{v}`)} 是齐次方程的解,从 <b>p</b> 的箭头尖出发的同一支箭头落在红色直线上。</p>
      <p>每个相容的方程组都是如此:${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} <b>的解,就是一个特解加上</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} <b>的每一个解</b>。理由只有一行:如果 ${tex.inline(String.raw`A\mathbf{p} = \mathbf{b}`)} 且 ${tex.inline(String.raw`A\mathbf{v} = \mathbf{0}`)},那么 ${tex.inline(String.raw`A(\mathbf{p} + \mathbf{v}) = \mathbf{b} + \mathbf{0} = \mathbf{b}`)}。</p>`,
    cam: cam('sols', 14.5, { az: 5, dy: 0.2 }), lit: 'xT', look: {}, scene: 'sols',
    fig: "x = p + tv,紧挨着 x = tv",
  },
  {
    kicker: '1.6', title: "线性无关", sub: "没有向量是多余的",
    body: `
      <p class="lede">如果使 ${tex.inline(String.raw`c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p = \mathbf{0}`)} 的权重只有全为零的一组,向量 ${tex.inline(String.raw`\mathbf{v}_1, \dots, \mathbf{v}_p`)} <b>线性无关</b>。如果有一些不全为零的权重使和为零,这些向量就<b>线性相关</b>,而那个等式就是一个<b>相关关系</b>。</p>
      <p>取 ${tex.inline(String.raw`\mathbf{v}_1 = ${cv(M.V1)},\ \mathbf{v}_2 = ${cv(M.V2)},\ \mathbf{v}_3 = ${cv(M.V3)}`)}。因为 ${tex.inline(String.raw`\mathbf{v}_3 = \mathbf{v}_1 + \mathbf{v}_2`)},</p>
      <div class="eq">${tex(String.raw`\mathbf{v}_1 + \mathbf{v}_2 - \mathbf{v}_3 = \mathbf{0}`)}</div>
      <p>图中三个加了权重的向量首尾相接,围成一圈,并终止在起点。线性相关就是这个样子:其中一个向量是其余向量的组合,对它们的张成没有任何增加。这里单是 ${tex.inline(String.raw`\mathbf{v}_1`)} 和 ${tex.inline(String.raw`\mathbf{v}_2`)} 就已经张成了整个 ${tex.inline(String.raw`\mathbb{R}^2`)}。</p>
      <p>检验的方法是行化简:<i>A</i> 的各列线性无关,当且仅当 ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} 只有平凡解,也就是当且仅当每一列都有主元。几个捷径:</p>
      <ul>
        <li>两个向量线性相关,当且仅当其中一个是另一个的倍数。</li>
        <li>任何含有 <b>0</b> 的集合都线性相关。</li>
        <li>向量个数多于元素个数时总是线性相关:${tex.inline(String.raw`\mathbb{R}^n`)} 中的 <i>p</i> 个向量,若 ${tex.inline("p > n")},就不可能每个都有主元,因为只有 <i>n</i> 行。${tex.inline(String.raw`\mathbb{R}^2`)} 中的三个向量,像这里的,不用算就是线性相关的。</li>
      </ul>`,
    cam: cam('indep', 11.5, { az: -6, dy: 0.3 }), lit: 'iL3', look: {}, scene: 'indep',
    fig: "一个相关关系,围成一圈",
  },
];

const sol = s => M.solve(M.P3, M.openB(P('open', s)));
const at = v => `(${v.map(x => g(x, 2)).join(', ')})`;
export const PLATES = {
  // opener
  oPlane0: { text: "x₁ + x₂ + x₃ = 6:所有坐标之和为 6 的点。它的法向量 ⟨1, 1, 1⟩ 就是系数那一行。", facts: () => [['normal', '⟨1, 1, 1⟩'], ["右边", `${M.B3[0]}`]] },
  oPlane1: { text: "x₁ − x₂ + 2x₃ = 5。改变右端,平面沿它的法向量 ⟨1, −1, 2⟩ 平移,而不转动。", facts: s => [['normal', '⟨1, −1, 2⟩'], ["当前右端", g(M.openB(P('open', s))[1], 2)]] },
  oPlane2: { text: "2x₁ + x₂ − x₃ = 1,第三个平面。任意两个平面交于一条直线;第三个平面与这条直线交于一点。", facts: s => [['normal', '⟨2, 1, −1⟩'], ["当前右端", g(M.openB(P('open', s))[2], 2)]] },
  oPoint: { text: "三个平面共有的那个点。因为没有哪个平面的法向量是另外两个的组合,所以不论平面怎样滑动,总是恰有一个这样的点。", facts: s => [["(x₁, x₂, x₃)", at(sol(s))], ["静止", '(1, 2, 3)']] },
  // 1.1
  c0L1: { text: "x + y = 3:所有坐标之和为 3 的点。", facts: () => [['slope', '−1'], ['y-intercept', '3']] },
  c0L2: { text: "x − y = 1,斜率 1。斜率不同:两条直线恰相交一次。", facts: () => [['slope', '1'], ['y-intercept', '−1']] },
  c0Sol: { text: "两条直线共有的点:2 + 1 = 3 且 2 − 1 = 1。", facts: () => [["(x, y)", '(2, 1)']] },
  c0Ride: { text: "沿着 x + y = 3 移动的一个点。只有在 (2, 1) 它才是方程组的解。", facts: s => { const x = M.rideX(P('cases', s)); return [["(x, y)", at([x, 3 - x])], ["x − y", g(2 * x - 3, 2)]]; } },
  c1L1: { text: "x + y = 3。", facts: () => [['slope', '−1']] },
  c1L2: { text: "x + y = 1:斜率相同,截距不同。平行线永不相交。", facts: () => [['slope', '−1'], ['y-intercept', '1']] },
  c1Ride: { text: "第一条直线上的每个点都有 x + y = 3,永远不是 1:方程组不相容。", facts: s => { const x = M.rideX(P('cases', s)); return [["x + y", '3'], ['needed', '1']]; } },
  c2L1: { text: "x + y = 3。", facts: () => [['slope', '−1']] },
  c2L2: { text: "2x + 2y = 6 是 x + y = 3 乘以 2:同样的点,同一条直线。", facts: () => [['slope', '−1'], ['y-intercept', '3']] },
  c2Ride: { text: "直线上的每个点都同时满足两个方程:有无穷多个解,每个 x 对应一个。", facts: s => { const x = M.rideX(P('cases', s)); return [["(x, y)", at([x, 3 - x])], ["2x + 2y", '6']]; } },
  // 1.2
  rR1: { text: "第 1 行。最后一步从它减去 2 × 第 2 行,得到 x = 1:一条竖直的直线。", facts: s => [['row', `[${M.rowsAt(P('rows', s))[0].map(x => g(x, 2)).join(', ')}]`]] },
  rR2: { text: "第 2 行。减去 3 × 第 1 行消去 x,得到 −7y = −14:一条水平的直线,y = 2。", facts: s => [['row', `[${M.rowsAt(P('rows', s))[1].map(x => g(x, 2)).join(', ')}]`], ['step', M.rowStage(P('rows', s))]] },
  rSol: { text: "解。每次行变换都把一行换成几行的组合,而 (1, 2) 所满足的方程的每个组合,(1, 2) 也都满足。", facts: () => [['x', '1'], ['y', '2']] },
  // 1.3
  vCols: { text: "系数矩阵的各列,a₁ = ⟨1, 3⟩ 和 a₂ = ⟨2, −1⟩:x 的系数和 y 的系数。", facts: () => [['a₁', vec(M.A1)], ['a₂', vec(M.A2)]] },
  vX1: { text: "x₁ 个 a₁。增大 x₁,沿着过 a₁ 的直线滑动。", facts: s => [['x₁', g(M.wts(P('cols', s))[0], 2)], ['x₁a₁', vec(M.scale(M.wts(P('cols', s))[0], M.A1).map(v => +v.toFixed(2)))]] },
  vX2: { text: "x₂ 个 a₂,从 x₁a₁ 的终点开始。当 x₁ = 1 且 x₂ = 2 时,两者合起来到达 b。", facts: s => [['x₂', g(M.wts(P('cols', s))[1], 2)], ['x₂a₂', vec(M.scale(M.wts(P('cols', s))[1], M.A2).map(v => +v.toFixed(2)))]] },
  vB: { text: "右端项写成向量,b = ⟨5, 1⟩。", facts: () => [["1·a₁ + 2·a₂", vec(M.add(M.A1, M.scale(2, M.A2)))]] },
  // 1.4
  sPlane: { text: "a₁ 和 a₂ 的每个组合。每个点都有 x₃ = x₁ + x₂,因为两列都满足。它过原点(两个权重都是 0)。", facts: () => [['equation', "x₃ = x₁ + x₂"], ['dimension', '2']] },
  sVecs: { text: "这两列。两者互不为倍数,所以合起来张成的是一个平面,而不只是一条直线。", facts: () => [['a₁', vec(M.S1)], ['a₂', vec(M.S2)]] },
  sComb: { text: "组合 s·a₁ + t·a₂,其中 s 和 t 在游走。不论权重怎样变化,终点都留在平面上。", facts: s => { const [a, b] = M.comb(P('span', s)); return [['s', g(a, 2)], ['t', g(b, 2)], ['sum', vec(M.add(M.scale(a, M.S1), M.scale(b, M.S2)).map(v => +v.toFixed(2)))]]; } },
  sIn: { text: "⟨1, 1, 2⟩ = a₁ + a₂。它在张成的空间中,所以 Ax = b 有解 x = ⟨1, 1⟩。", facts: () => [["x₁ + x₂", '2'], ['x₃', '2']] },
  sOut: { text: "⟨1, 1, 0⟩ 不在平面上:在它的正上方,平面的高度是 2,⟨1, 1, 2⟩ 就在那里,而它的高度是 0。没有任何权重能到达它。", facts: () => [["x₁ + x₂", '2'], ['x₃', '0']] },
  // 1.5
  xHom: { text: "x₁ + 2x₂ = 0 的解:过原点、方向为 v = ⟨−2, 1⟩ 的直线。", facts: () => [['v', vec(M.NULLV)], ['through', '(0, 0)']] },
  xSol: { text: "x₁ + 2x₂ = 4 的解:方向相同,过 p。与齐次方程的直线平行,永远不过原点。", facts: s => [['x', at(M.solAt(M.tSol(P('sols', s))))], ["x₁ + 2x₂", '4']] },
  xP: { text: "一个特解,p = ⟨2, 1⟩。其他任何一个也行:⟨4, 0⟩ 给出同一条直线。", facts: () => [['p', vec(M.PART)]] },
  xT: { text: "t·v,齐次方程的一个解,先从原点画出,再从 p 画出。", facts: s => [['t', g(M.tSol(P('sols', s)), 2)], ['t·v', at(M.homAt(M.tSol(P('sols', s))))]] },
  // 1.6
  iVecs: { text: "R² 中的三个向量。每个只有两个元素,所以至多有两个主元:它们必然线性相关。", facts: () => [['v₁', vec(M.V1)], ['v₂', vec(M.V2)], ['v₃', vec(M.V3)]] },
  iL1: { text: "第一段,v₁ 的权重为 1。", facts: () => [['weight', '1']] },
  iL2: { text: "第二段,v₂ 的权重为 1,从 v₁ 的终点出发。合起来到达 ⟨3, 3⟩ = v₃。", facts: () => [['weight', '1'], ["到目前为止", vec(M.V3)]] },
  iL3: { text: "v₃ 的权重为 −1,使路径回到原点:v₁ + v₂ − v₃ = 0,一个相关关系。", facts: () => [['weight', '−1'], ['total', '⟨0, 0⟩']] },
};
