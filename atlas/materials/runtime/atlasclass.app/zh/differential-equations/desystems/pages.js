// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });
const mat = A => String.raw`\begin{pmatrix} ${A[0].join(' & ')} \\ ${A[1].join(' & ')} \end{pmatrix}`;

export const PAGES = [
  {
    kicker: "第 6 章", title: "线性方程组", sub: "相图与特征值",
    body: `
      <p class="lede">两个同时变化的量,各自的变化率都由两者共同决定,就构成一个方程组。用矩阵来写,线性方程组就是一个方程:</p>
      <div class="eq">${tex(String.raw`\mathbf{x}' = A\mathbf{x}, \qquad A = ${mat([['-\\tfrac12', '1'], ['-1', '-\\tfrac12']])}`)}</div>
      <p>平面上的每个点是一个状态 (<i>x</i>₁, <i>x</i>₂),方程组给它一个速度:灰色的箭头。解是沿着箭头走的路径,称为<b>轨线</b>,所有轨线放在一起就是<b>相图</b>。</p>
      <p>这里每条轨线都盘旋着进入原点。本章说明 <i>A</i> 的特征值如何决定这幅图:鞍点(6.2)、结点(6.3)、螺旋或中心(6.4),以及包含所有类型的地图(6.5)。</p>`,
    cam: cam('spiral', 22, { az: 14, el: 8 }), lit: 'spRun', look: {}, scene: 'spiral',
    fig: "螺旋汇",
  },
  {
    kicker: '6.1', title: "方程组", sub: "与相平面",
    body: `
      <p class="lede">任何高阶方程都可以写成一阶方程组。对第 3 章的弹簧 ${t(String.raw`y'' + 0.5y' + 4y = 0`)},令 ${t(String.raw`x_1 = y`)} 和 ${t(String.raw`x_2 = y'`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x_1' &= x_2 \\ x_2' &= -4x_1 - 0.5x_2 \end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\mathbf{x}' = ${mat(M.A_CV)}\mathbf{x}`)}</div>
      <p>状态 (<i>y</i>, <i>y</i>′),即位置和速度合在一起,是<b>相平面</b>(左图)中的一个点。弹簧摆动时,这个点盘旋着向内,每当质量块位于摆动的最高点或最低点(<i>y</i>′ = 0)时就穿过 <i>y</i> 轴。右边的图板把它的第一个坐标随时间的变化画出来:就是与第 3 章相同的阻尼波。</p>
      <p>相平面省略了时间,但能一眼看出每个初始状态的去向。方程组也会直接出现:两个相连的水箱、两个竞争的物种、双回路电路中的电流。</p>
      <p>第 3 章的理论可以沿用。${t(String.raw`\mathbf{x}' = A\mathbf{x}`)} 的解可以相加和缩放,并且两个线性无关的解生成所有的解。</p>`,
    cam: pair('convP', 'convT', 36), lit: 'cvRun', look: {}, scene: 'convert',
    fig: "相平面中的 y″ + 0.5y′ + 4y = 0",
  },
  {
    kicker: '6.2', title: "特征值与鞍点", sub: "直线解",
    body: `
      <p class="lede">寻找沿着一条固定直线运动的解:${t(String.raw`\mathbf{x} = e^{\lambda t}\mathbf{v}`)}。代入得 ${t(String.raw`\lambda e^{\lambda t}\mathbf{v} = e^{\lambda t}A\mathbf{v}`)},所以</p>
      <div class="eq">${tex(String.raw`A\mathbf{v} = \lambda\mathbf{v}, \qquad \det(A - \lambda I) = 0`)}</div>
      <p>λ 是<b>特征值</b>,<b>v</b> 是<b>特征向量</b>。对于 ${t(String.raw`A = ${mat(M.A_SA)}`)}:${t(String.raw`(1 - \lambda)^2 - 4 = 0`)},所以 λ = 3 对应 ${t(String.raw`\mathbf{v}_1 = (1, 2)`)},λ = −1 对应 ${t(String.raw`\mathbf{v}_2 = (1, -2)`)}。</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = c_1e^{3t}\begin{pmatrix}1\\2\end{pmatrix} + c_2e^{-t}\begin{pmatrix}1\\-2\end{pmatrix}`)}</div>
      <p>在经过 ${t(String.raw`\mathbf{v}_2`)} 的蓝色直线上,解向原点收缩;在经过 ${t(String.raw`\mathbf{v}_1`)} 的直线上,解远离原点增长。其他每个解两者兼有:在 ${t('e^{-t}')} 项起作用的期间,它沿着 ${t(String.raw`\mathbf{v}_2`)} 进来,然后沿着 ${t(String.raw`\mathbf{v}_1`)} 离开。符号相反的实特征值构成<b>鞍点</b>,总是不稳定的。</p>
      <p>红色的解从 (−1.2, 2.6) 出发:${t(String.raw`c_1 = ${f(M.SA_P[0] / 2 + M.SA_P[1] / 4)}`)},${t(String.raw`c_2 = ${f(M.SA_P[0] / 2 - M.SA_P[1] / 4).replace('−', '-')}`)}。</p>`,
    cam: cam('saddle', 22, { az: -6 }), lit: 'saRun', look: {}, scene: 'saddle',
    fig: "鞍点:λ = 3, −1",
  },
  {
    kicker: '6.3', title: "结点", sub: "两个符号相同的特征值",
    body: `
      <p class="lede">对于 ${t(String.raw`A = ${mat([['-3', '\\sqrt2'], ['\\sqrt2', '-2']])}`)}:${t(String.raw`\lambda^2 + 5\lambda + 4 = 0`)},所以 λ = −1 对应 ${t(String.raw`\mathbf{v}_1 = (1, \sqrt2)`)},λ = −4 对应 ${t(String.raw`\mathbf{v}_2 = (-\sqrt2, 1)`)}。</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = c_1e^{-t}\mathbf{v}_1 + c_2e^{-4t}\mathbf{v}_2`)}</div>
      <p>两项都衰减,所以每个解都趋向原点:这是<b>稳定结点</b>,也叫汇。${t('e^{-4t}')} 项衰减得快得多,所以在原点附近剩下的是 ${t(String.raw`c_1e^{-t}\mathbf{v}_1`)}:轨线与<b>慢</b>特征向量 ${t(String.raw`\mathbf{v}_1`)} 相切地到达。在远处,倒着看,它们与快的那个平行。</p>
      <p>从 (−2.6, 1.2) 出发的红色的解先是快速地向 ${t(String.raw`\mathbf{v}_1`)} 这条直线下落,然后沿着它滑入。</p>
      <p>当两个特征值都为正时,箭头反向:这是<b>不稳定结点</b>,也叫源。重特征值给出星形结点(如果有两个线性无关的特征向量)或退化结点(如果只有一个),它们是结点与螺旋之间的边界。</p>`,
    cam: cam('node', 22, { az: 6 }), lit: 'noRun', look: {}, scene: 'node',
    fig: "稳定结点:λ = −1, −4",
  },
  {
    kicker: '6.4', title: "复特征值", sub: "螺旋与中心",
    body: `
      <p class="lede">对于 ${t(String.raw`A = ${mat([['-\\tfrac12', '1'], ['-1', '-\\tfrac12']])}`)}:${t(String.raw`(\lambda + \tfrac12)^2 + 1 = 0`)},所以 ${t(String.raw`\lambda = -\tfrac12 \pm i`)}。没有可以沿着运动的实直线。</p>
      <p>复解 ${t(String.raw`e^{\lambda t}\mathbf{v}`)} 仍然有效,它的实部和虚部是两个实解。取 ${t(String.raw`\lambda = \alpha \pm i\beta`)} 时,它们是 ${t(String.raw`e^{\alpha t}`)} 乘以 ${t(String.raw`\cos\beta t`)} 与 ${t(String.raw`\sin\beta t`)} 的组合:以速率 β 旋转,同时距离按 ${t(String.raw`e^{\alpha t}`)} 变化。</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = e^{-t/2}\begin{pmatrix} c_1\cos t + c_2\sin t \\ -c_1\sin t + c_2\cos t \end{pmatrix}`)}</div>
      <p>这里 α = −½ &lt; 0:是<b>螺旋汇</b>。转一圈需要 2π,每转一圈距离缩小为原来的 ${t(String.raw`e^{-\pi}`)} ≈ ${f(Math.exp(-Math.PI), 3)}。转动的方向由一个箭头决定:在 (1, 0) 处,${t(String.raw`\mathbf{x}' = (-\tfrac12, -1)`)} 指向下方,所以螺旋是顺时针转动的。</p>
      <p>如果 α &gt; 0,螺旋向外展开(源)。如果 α = 0,例如 ${t(String.raw`x_1' = x_2,\ x_2' = -x_1`)},轨线是围绕<b>中心</b>的闭合椭圆:无阻尼的弹簧。</p>`,
    cam: cam('spiral', 22, { az: -6 }), lit: 'spFamily', look: {}, scene: 'spiral',
    fig: "λ = −½ ± i",
  },
  {
    kicker: '6.5', title: "迹–行列式平面", sub: "所有相图都在同一张图上",
    body: `
      <p class="lede">2 × 2 矩阵的特征值只取决于它的<b>迹</b> <i>T</i> = <i>a</i> + <i>d</i> 和<b>行列式</b> <i>D</i> = <i>ad</i> − <i>bc</i>:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{T}{2} \pm \sqrt{\frac{T^2}{4} - D}`)}</div>
      <div class="eq">${tex(String.raw`T = \lambda_1 + \lambda_2, \qquad D = \lambda_1\lambda_2`)}</div>
      <p>所以一个点 (<i>T</i>, <i>D</i>) 就决定了相图:</p>
      <ul>
        <li><i>D</i> &lt; 0:符号相反的实特征值,<b>鞍点</b>。</li>
        <li>在抛物线 ${t("T^2 = 4D")} 下方的 <i>D</i> &gt; 0:实特征值、符号相同,<b>结点</b>;<i>T</i> &lt; 0 时是汇,<i>T</i> &gt; 0 时是源。</li>
        <li>在抛物线上方:复特征值,<b>螺旋</b>;<i>T</i> &lt; 0 时是汇,<i>T</i> &gt; 0 时是源,在 <i>T</i> = 0 上是<b>中心</b>。</li>
      </ul>
      <p>当且仅当 <i>T</i> &lt; 0 且 <i>D</i> &gt; 0,即左上区域时,原点是稳定的。红点绕一个环路经过每个区域,右边的图板重画它的矩阵的相图:观察点穿过抛物线时结点变成螺旋,穿过 <i>T</i> = 0 时汇变成源。</p>`,
    cam: pair('trdet', 'live', 45), lit: 'tdNow', look: {}, scene: 'trdet',
    fig: "迹、行列式与相图",
  },
];

const ff = (x, n = 2) => f(x, n);
const ev = A => M.eig2(A).map(([re, im]) => im ? `${ff(re)} ${im > 0 ? '+' : '−'} ${ff(Math.abs(im))}i` : ff(re)).join(', ');
const run = (tab, key, T) => s => { const p = M.pos(tab, M.grow(M.clk(s, key), T)); return [['x₁', ff(p[0])], ['x₂', ff(p[1])]]; };
export const PLATES = {
  spField: { text: "在每个点处状态运动的方向:(−½x₁ + x₂, −x₁ − ½x₂)。", facts: () => [['eigenvalues', ev(M.A_SP)]] },
  spFamily: { text: "从六个起点出发的轨线,每条都顺时针盘旋着进入原点。", facts: () => [["每转一圈的缩小量", ff(Math.exp(-Math.PI), 3)]] },
  spRun: { text: "一个解,从 (2.6, 0) 出发,带有它的轨迹。", facts: run(M.SP_TAB, 'spiral', M.SP_T) },
  cvField: { text: "把弹簧写成方程组时的方向场:当 y′ > 0 时,状态向右运动。", facts: () => [['eigenvalues', ev(M.A_CV)]] },
  cvRun: { text: "弹簧的状态 (y, y′),随着摆动逐渐消失而盘旋向内。", facts: s => { const p = M.pos(M.CV_TAB, M.grow(M.clk(s, 'convert'), M.CV_T)); return [['y', ff(p[0])], ['y′', ff(p[1])]]; } },
  cvTime: { text: "它的第一个坐标 y 随时间的变化:第 3 章中的摆动。", facts: s => [['t', ff(M.grow(M.clk(s, 'convert'), M.CV_T), 1)]] },
  saField: { text: "A = [[1, 1], [4, 1]] 的场。", facts: () => [['eigenvalues', ev(M.A_SA)]] },
  saFamily: { text: "轨线沿 v₂ 进来,沿 v₁ 离开:类似双曲线的曲线。", facts: () => [['type', "鞍点,不稳定"]] },
  saEigen: { text: "特征向量直线。解在它们上面沿直线运动:沿 v₁ = (1, 2) 向外,沿 v₂ = (1, −2) 向内。", facts: () => [["v₁, λ = 3", '(1, 2)'], ["v₂, λ = −1", '(1, −2)']] },
  saRun: { text: "从 (−1.2, 2.6) 出发的解:0.05e^(3t)v₁ − 1.25e^(−t)v₂。", facts: run(M.SA_TAB, 'saddle', M.SA_T) },
  noField: { text: "A = [[−3, √2], [√2, −2]] 的场。", facts: () => [['eigenvalues', ev(M.A_NO)]] },
  noFamily: { text: "每条轨线都终止于原点,并与 v₁ 相切地到达。", facts: () => [['type', "稳定结点"]] },
  noEigen: { text: "λ = −1 对应 v₁ = (1, √2),是慢方向;λ = −4 对应 v₂ = (−√2, 1),是快方向。它们互相垂直,因为 A 是对称的。", facts: () => [['v₁', '(1, √2)'], ['v₂', '(−√2, 1)']] },
  noRun: { text: "从 (−2.6, 1.2) 出发的解:它的 v₂ 部分很快消失,然后沿着 v₁ 滑入。", facts: run(M.NO_TAB, 'node', M.NO_T) },
  parabola: { text: "T² = 4D:特征值相等的位置。在它下方特征值是实数,在它上方是复数。", facts: () => [["在上面", "λ = T/2,二重"]] },
  tdAxes: { text: "D = 0 把鞍点与其他情形分开;T = 0(在 D = 0 上方)把汇与源分开,并包含所有的中心。", facts: () => [['stable', "T < 0, D > 0"]] },
  tdNow: { text: "移动的矩阵 [[T/2, 1], [T²/4 − D, T/2]],构造成具有这个迹和行列式。",
    facts: s => { const [T, D] = M.tdAt(M.clk(s, 'trdet')); return [['T', ff(T)], ['D', ff(D)], ['eigenvalues', ev(M.matOf(T, D))], ['type', M.kindOf(T, D)]]; } },
  livePortrait: { text: "移动的矩阵的相图,每一帧都重画。红点沿时间向前移动;蓝色的直线是特征向量(当它们是实数时)。",
    facts: s => { const [T, D] = M.tdAt(M.clk(s, 'trdet')); return [['type', M.kindOf(T, D)]]; } },
};
