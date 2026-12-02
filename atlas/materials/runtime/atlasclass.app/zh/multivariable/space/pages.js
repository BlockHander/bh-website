// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const v3 = (a, n = 3) => `⟨${a.map(x => g(x, n)).join(', ')}⟩`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 125, el = 20, dist = 15) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "第1章", title: "向量与空间", sub: "每个点对应三个数",
    body: `
      <p class="lede">一元微积分活动在直线和平面上。多元微积分进入空间，在那里一个点需要三个数，一个方向需要一个向量。</p>
      <p>本章建立全书所用的语言：三维坐标，向量以及它们的两种乘法，空间中最简单的对象，即直线和平面，以及弯曲的二次曲面。</p>
      <p>图中从原点出发，一次沿一条轴走到点 (3, 2, 4)，然后再走直线过去。它的长度 √29 来自两次使用勾股定理。</p>
      <p>之后的一切都建立在这些工具之上。切平面需要法向量（第 3 章），梯度是向量（第 4 章），通量需要叉积（第 7 章）。</p>`,
    cam: cam('coords', [1.5, 1.5, 1.8], 128, 22, 21), lit: 'diag', look: {}, scene: 'coords',
    fig: "三步，或者一步",
  },
  {
    kicker: '1.1', title: "三维坐标", sub: "x、y、z 与两点间的距离",
    body: `
      <p class="lede">三条两两垂直的轴相交于原点 <i>O</i>。右手四指沿 <i>x</i> 轴正方向伸直，再向 <i>y</i> 轴正方向弯曲：拇指就指向 <i>z</i> 轴正方向。这就是<b>右手</b>系，每本教科书都用它。</p>
      <p>点 <i>P</i>(3, 2, 4) 是一个 3 × 2 × 4 的长方体的一个顶点，其对角的顶点是 <i>O</i>。它到 <i>O</i> 的距离就是长方体的体对角线。底面的对角线是 √(3² + 2²)，它是一个直角三角形的一条直角边，另一条直角边是高 4：</p>
      <div class="eq">${tex(String.raw`|OP| = \sqrt{3^2 + 2^2 + 4^2} = \sqrt{29} \approx ${f(M.DIST0, 3)}`)}</div>
      <p>对任意两点，同样的想法给出<b>距离公式</b>：</p>
      <div class="eq">${tex(String.raw`d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}`)}</div>
      <p>从 (1, −1, 1) 到 (3, 2, 4)，各坐标之差是 2、3 和 3，所以 <i>d</i> = √22 ≈ ${f(M.D12, 3)}。</p>
      <p>到中心 (<i>a</i>, <i>b</i>, <i>c</i>) 的距离为定值 <i>r</i> 的点构成一个<b>球面</b>：(<i>x</i> − <i>a</i>)² + (<i>y</i> − <i>b</i>)² + (<i>z</i> − <i>c</i>)² = <i>r</i>²。在空间中，方程 <i>z</i> = 4 不是一条直线，而是整个平面，与地面平行。</p>`,
    cam: cam('coords', [1.5, 1.5, 1.8], 118, 18, 19), lit: 'pt', look: {}, scene: 'coords',
    fig: "点 (3, 2, 4)",
  },
  {
    kicker: '1.2', title: "矢量", sub: "一个长度和一个方向",
    body: `
      <p class="lede"><b>向量</b>有长度和方向，但没有固定的位置。它的分量是它沿每条轴走了多远：<b>u</b> = ⟨2, 1, 2⟩ = 2<b>i</b> + <b>j</b> + 2<b>k</b>，其中 <b>i</b>、<b>j</b>、<b>k</b> 是沿各轴的单位向量。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf u| &= \sqrt{2^2 + 1^2 + 2^2} = 3 \\ |\mathbf v| &= \sqrt{1^2 + 3^2 + 0^2} = \sqrt{10} \end{aligned}`)}</div>
      <p><b>加法</b>是逐个分量进行的，画图时首尾相接：把 <b>v</b> 平移到从 <b>u</b> 的终点出发，和就是从 <b>u</b> 的起点到 <b>v</b> 的终点。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u + \mathbf v &= \langle 2 + 1,\ 1 + 3,\ 2 + 0\rangle \\ &= \langle 3, 4, 2\rangle \end{aligned}`)}</div>
      <p>和是两个向量张成的平行四边形的对角线，并且 <b>u</b> + <b>v</b> = <b>v</b> + <b>u</b>。</p>
      <p><b>数乘</b>把每个分量都乘上同一个数：2<b>u</b> = ⟨4, 2, 4⟩ 长度是原来的两倍，−<b>u</b> 指向相反方向。把向量除以它的长度，就得到它方向上的<b>单位向量</b>：</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf u} = \frac{\mathbf u}{|\mathbf u|} = \left\langle \tfrac23, \tfrac13, \tfrac23 \right\rangle`)}</div>`,
    cam: cam('vectors', [1.4, 1.6, 0.9], 150, 24, 17), lit: 'sum', look: {}, scene: 'vectors',
    fig: "u + v,首尾相接",
  },
  {
    kicker: '1.3', title: "点积", sub: "两个向量有多一致",
    body: `
      <p class="lede"><b>点积</b>把对应分量相乘再相加。结果是一个数，不是向量：</p>
      <div class="eq">${tex(String.raw`\mathbf u \cdot \mathbf v = 2(1) + 1(3) + 2(0) = ${M.DOT}`)}</div>
      <p>由余弦定理，它也度量两个向量之间的夹角 θ：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u \cdot \mathbf v &= |\mathbf u|\,|\mathbf v| \cos\theta \\ \cos\theta &= \frac{5}{3\sqrt{10}} \approx ${f(M.COS, 3)} \\ \theta &\approx ${f(M.deg(M.ANG), 1)}^\circ \end{aligned}`)}</div>
      <p>符号说明了问题。为正表示夹角是锐角，为零表示两个向量<b>垂直</b>（正交），为负表示是钝角。图中 <b>v</b> 在保持长度不变的情况下摆动，读数显示 <b>u</b> · <b>v</b> 随 |<b>u</b>||<b>v</b>| cos θ 变化。</p>
      <p><b>v</b> 在 <b>u</b> 上的<b>投影</b>，就是 <b>v</b> 投在 <b>u</b> 所在直线上的影子：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \operatorname{proj}_{\mathbf u}\mathbf v &= \frac{\mathbf u \cdot \mathbf v}{|\mathbf u|^2}\,\mathbf u = \frac59\langle 2, 1, 2\rangle \\ \operatorname{comp}_{\mathbf u}\mathbf v &= \frac{\mathbf u \cdot \mathbf v}{|\mathbf u|} = \frac53 \end{aligned}`)}</div>
      <p>力 <b>F</b> 在位移 <b>D</b> 上做的功是 <b>F</b> · <b>D</b>：只有力沿运动方向的那一部分才算数。</p>`,
    cam: cam('dot', [1.2, 1.4, 1.1], 150, 24, 17), lit: 'dProj', look: {}, scene: 'dot',
    fig: "v 在 u 上的影子",
  },
  {
    kicker: '1.4', title: "叉积", sub: "一个同时垂直于两者的向量",
    body: `
      <p class="lede">空间中两个向量的<b>叉积</b>是第三个向量，同时垂直于它们两个。用行列式来计算最方便：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u \times \mathbf v &= \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ 2 & 1 & 2 \\ 1 & 3 & 0 \end{vmatrix} \\ &= \langle 0 - 6,\ 2 - 0,\ 6 - 1\rangle \\ &= \langle ${M.CROSS.join(', ').replace(/-/g, '−')}\rangle \end{aligned}`)}</div>
      <p>检验它同时垂直于两个向量：⟨−6, 2, 5⟩ · ⟨2, 1, 2⟩ = −12 + 2 + 10 = 0，并且 ⟨−6, 2, 5⟩ · ⟨1, 3, 0⟩ = −6 + 6 + 0 = 0。</p>
      <p>它的<b>长度就是面积</b>，即 <b>u</b> 和 <b>v</b> 张成的平行四边形的面积：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf u \times \mathbf v| &= |\mathbf u|\,|\mathbf v| \sin\theta \\ &= \sqrt{36 + 4 + 25} = \sqrt{65} \approx ${f(M.AREA, 3)} \end{aligned}`)}</div>
      <p>它的方向遵循<b>右手定则</b>：四指从 <b>u</b> 弯向 <b>v</b>，拇指就指向 <b>u</b> × <b>v</b>。交换次序会使它反向，所以 <b>v</b> × <b>u</b> = −(<b>u</b> × <b>v</b>)。平行的向量张不出面积，所以它们的叉积是 <b>0</b>。图中 <b>v</b> 摆动时，夹角为 90° 时箭头最长。</p>
      <p>再有第三个向量 <b>w</b>，<b>三重积</b> |<b>w</b> · (<b>u</b> × <b>v</b>)| 就是这三个向量张成的斜长方体（平行六面体）的体积。</p>`,
    cam: cam('cross', [0.6, 1.2, 1.6], 150, 16, 20), lit: 'xC', look: {}, scene: 'cross',
    fig: "u × v，立在它的平行四边形上",
  },
  {
    kicker: '1.5', title: "空间中的直线", sub: "一个点和一个方向",
    body: `
      <p class="lede">空间中的直线由它上面的一个点 <b>r</b><sub>0</sub> 和一个方向向量 <b>d</b> 确定。直线上的每个点都是 <b>r</b><sub>0</sub> 加上 <b>d</b> 的某个倍数：</p>
      <div class="eq">${tex(String.raw`\mathbf r(t) = \mathbf r_0 + t\,\mathbf d = \langle 1, 0, 3\rangle + t\langle 2, 1, -1\rangle`)}</div>
      <p>逐个坐标写出来，就是<b>参数方程</b> <i>x</i> = 1 + 2<i>t</i>，<i>y</i> = <i>t</i>，<i>z</i> = 3 − <i>t</i>。把每个式子都解出 <i>t</i>，得到<b>对称式方程</b>：</p>
      <div class="eq">${tex(String.raw`\frac{x - 1}{2} = \frac{y}{1} = \frac{z - 3}{-1}`)}</div>
      <p>在平面上，两条直线要么相交，要么平行。在空间中还有第三种可能。蓝色直线 ⟨0, 3, 1⟩ + <i>s</i>⟨1, −1, 1⟩ 与第一条不平行，因为它的方向不是 ⟨2, 1, −1⟩ 的倍数，但两条线永远不相遇。它们是<b>异面直线</b>。</p>
      <p>它们之间的最短距离沿着 <b>d</b><sub>1</sub> × <b>d</b><sub>2</sub> = ⟨0, −3, −3⟩ 的方向，这个向量同时垂直于两条直线。把两条线上基点之间的向量投影到它上面：|⟨−1, 3, −2⟩ · ⟨0, −3, −3⟩| / √18 = 3/√18 ≈ ${f(M.SKEW, 3)}。</p>`,
    cam: cam('line', [0.5, 1.2, 1.8], 140, 16, 21), lit: 'lTd', look: {}, scene: 'line',
    fig: "r₀ + t d",
  },
  {
    kicker: '1.6', title: "平面", sub: "一个点和一个法向量",
    body: `
      <p class="lede">平面由它上面的一个点 <b>r</b><sub>0</sub> 和一个垂直于它的<b>法向量</b> <b>n</b> 确定。点 <b>r</b> 在平面内，当且仅当从 <b>r</b><sub>0</sub> 到 <b>r</b> 的箭头垂直于 <b>n</b>：</p>
      <div class="eq">${tex(String.raw`\mathbf n \cdot (\mathbf r - \mathbf r_0) = 0`)}</div>
      <p>取 <b>n</b> = ⟨1, 2, 2⟩ 和 <b>r</b><sub>0</sub> = (1, 1, 1)：1(<i>x</i> − 1) + 2(<i>y</i> − 1) + 2(<i>z</i> − 1) = 0，即</p>
      <div class="eq">${tex(String.raw`x + 2y + 2z = 5`)}</div>
      <p><i>x</i>、<i>y</i>、<i>z</i> 的系数就是法向量，所以可以直接从任何平面的方程读出法向量。点 (<i>x</i><sub>0</sub>, <i>y</i><sub>0</sub>, <i>z</i><sub>0</sub>) 到平面 <i>ax</i> + <i>by</i> + <i>cz</i> = <i>d</i> 的距离如下；从原点出发，它是 |0 − 5|/√9 = 5/3。</p>
      <div class="eq">${tex(String.raw`D = \frac{|a x_0 + b y_0 + c z_0 - d|}{\sqrt{a^2 + b^2 + c^2}}`)}</div>
      <p>要求直线与平面的交点，就把直线代入。对 1.5 中的那条直线：(1 + 2<i>t</i>) + 2<i>t</i> + 2(3 − <i>t</i>) = 5 得 7 + 2<i>t</i> = 5，所以 <i>t</i> = ${M.TMEET}，交点是 (${M.MEET.join(', ').replace(/-/g, '−')})。</p>`,
    cam: cam('plane', [1, 1, 1.2], 130, 22, 20), lit: 'pNormal', look: {}, scene: 'plane',
    fig: "x + 2y + 2z = 5 及其法向量",
  },
  {
    kicker: '1.7', title: "二次曲面", sub: "二次方程，通过它们的截痕来认识",
    body: `
      <p class="lede"><i>x</i>、<i>y</i>、<i>z</i> 的一次方程表示平面。二次方程表示<b>二次曲面</b>。六种形状几乎涵盖了所有情形，每一种都可以通过它的<b>截痕</b>来识别，截痕就是它与平面 <i>x</i> = <i>k</i>、<i>y</i> = <i>k</i> 或 <i>z</i> = <i>k</i> 相交的曲线。</p>
      ${rows(['surface', 'equation', 'traces'], [
        ['ellipsoid', "<i>x</i>²/4 + <i>y</i>²/4 + <i>z</i>² = 1", "全是椭圆"],
        ["椭圆抛物面", "<i>z</i> = <i>x</i>² + <i>y</i>²", "横截面是圆，纵截面是抛物线"],
        ["双曲抛物面", "<i>z</i> = <i>x</i>² − <i>y</i>²", "横截面是双曲线，纵截面是抛物线"],
        ['cone', "<i>z</i>² = <i>x</i>² + <i>y</i>²", "横截面是圆；过轴的截面是两条相交直线"],
        ["单叶双曲面", "<i>x</i>² + <i>y</i>² − <i>z</i>² = 1", "横截面是圆，纵截面是双曲线"],
        ["双叶双曲面", "<i>z</i>² − <i>x</i>² − <i>y</i>² = 1", "|<i>z</i>| &gt; 1 时是圆，之间没有截面"]])}
      <p><b>鞍面</b> <i>z</i> = <i>x</i>² − <i>y</i>² 沿 <i>x</i> 轴上升，沿 <i>y</i> 轴下降，所以原点沿一个方向是最小值，沿另一个方向是最大值。第 4 章会把这样的点称为鞍点。</p>
      <p>图中把一个曲面变成下一个。数一数负号。没有负号时，曲面是封闭的（椭球面）。有一个负号，是单叶双曲面。有两个负号，是双叶双曲面。当某个变量只以一次方出现时，曲面是抛物面。</p>`,
    cam: cam('quadric', [0, 0, 0.5], 128, 20, 19), lit: 'quad', look: {}, scene: 'quadric',
    fig: "五种二次曲面，依次变化",
  },
];

const q = s => M.quadricAt(s.quadric);
export const PLATES = {
  box: { text: "长方体的一个顶点在原点，对角顶点在 P。它的棱沿坐标轴方向，长度为 3、2 和 4。", facts: () => [['edges', '3, 2, 4'], ["底面对角线", `√13 ≈ ${f(Math.sqrt(13), 3)}`]] },
  walk: { text: "坐标所描述的三步：沿 x 走 3，沿 y 走 2，沿 z 向上走 4。次序无关紧要；每条路线都终止于同一个顶点。", facts: () => [['x', '3'], ['y', '2'], ['z', '4']] },
  diag: { text: "从 O 到 P 的直线路线，即长方体的体对角线。两次使用勾股定理就得到它的长度。", facts: () => [['|OP|²', '9 + 4 + 16 = 29'], ['|OP|', `√29 ≈ ${f(M.DIST0, 3)}`]] },
  pt: { text: "点 P(3, 2, 4)。从任何一点出发，先落到地面，再走到各条轴，就读出它的坐标。", facts: () => [["(x, y, z)", '(3, 2, 4)'], ["到 O 的距离", f(M.DIST0, 3)]] },
  u: { text: "向量 u = ⟨2, 1, 2⟩，从原点画出。在别处画出的同样的箭头是同一个向量。", facts: () => [['components', '⟨2, 1, 2⟩'], ['length', '3']] },
  v: { text: "向量 v = ⟨1, 3, 0⟩。它是平放的，因为它的 z 分量是 0。它的一个副本滑到 u 的末端，以便相加。", facts: () => [['components', '⟨1, 3, 0⟩'], ['length', `√10 ≈ ${f(M.LW, 3)}`]] },
  sum: { text: "u + v，从 u 的起点到被移动后的 v 的终点：两个向量张成的平行四边形的对角线。", facts: () => [["u + v", '⟨3, 4, 2⟩'], ['length', `√29 ≈ ${f(M.len(M.SUM), 3)}`]] },
  hat: { text: "单位向量 û = u/|u|：u 的方向，长度为 1。", facts: () => [['û', '⟨2/3, 1/3, 2/3⟩'], ['length', '1']] },
  dU: { text: "固定的向量 u = ⟨2, 1, 2⟩ 和过它的整条直线，v 的影子落在这条直线上。", facts: () => [['u', '⟨2, 1, 2⟩'], ['|u|', '3']] },
  dV: { text: "v 保持长度 √10 不变，而它与 u 的夹角在变化。它与 u 的点积是 |u||v| cos θ。", facts: s => [['θ', `${f(M.deg(s.dot), 1)}°`], ["u · v", f(M.LU * M.LW * Math.cos(s.dot))]] },
  dProj: { text: "v 在 u 上的投影：从 v 的末端向 u 所在直线作垂线，得到的垂足。当 θ < 90° 时它沿 u 的方向，当 θ > 90° 时与 u 相反。", facts: s => [["标量分量", f(M.LW * Math.cos(s.dot))], ['projection', v3(M.mul(M.LW * Math.cos(s.dot) / 3, M.UHAT), 2)]] },
  xU: { text: "u = ⟨2, 1, 2⟩，平行四边形的一条边。", facts: () => [['u', '⟨2, 1, 2⟩']] },
  xV: { text: "v，另一条边，向 u 摆近又摆远。它的长度始终是 √10。", facts: s => [['θ', `${f(M.deg(s.cross), 1)}°`], ['v', v3(M.swing(s.cross), 2)]] },
  xPar: { text: "u 和 v 张成的平行四边形。它的面积是底乘高：|u| · |v| sin θ。", facts: s => [['area', f(M.LU * M.LW * Math.sin(s.cross), 3)]] },
  xC: { text: "u × v，垂直于平行四边形，画成原长的 0.4。右手定则决定它指向哪一边。", facts: s => { const c = M.cross(M.U, M.swing(s.cross)); return [["u × v", v3(c, 2)], ["|u × v|", f(M.len(c), 3)], ["(u × v) · u", f(M.dot(c, M.U))]]; } },
  lLine: { text: "直线 r(t) = ⟨1, 0, 3⟩ + t⟨2, 1, −1⟩，画出 −2.6 ≤ t ≤ 1.6 的部分。它向两个方向无限延伸。", facts: () => [['parametric', "x = 1 + 2t，y = t，z = 3 − t"]] },
  lR0: { text: "基点 r₀ = ⟨1, 0, 3⟩，此时 t = 0。直线上任何其他点也都可以作基点。", facts: () => [['r₀', '⟨1, 0, 3⟩']] },
  lTd: { text: "t 乘以方向向量，加到 r₀ 上。随着 t 变化，末端沿着整条直线运动。", facts: s => [['t', f(s.line)], ['r(t)', v3(M.LINE(s.line), 2)]] },
  lSkew: { text: "第二条直线 ⟨0, 3, 1⟩ + s⟨1, −1, 1⟩。与第一条不平行，也永远不相交：异面直线只存在于三维或更高维中。", facts: () => [["d₁ × d₂", '⟨0, −3, −3⟩'], ["最近距离", `1/√2 ≈ ${f(M.SKEW, 3)}`]] },
  pPlane: { text: "平面 x + 2y + 2z = 5。它的截距是 x = 5，y = 5/2，z = 5/2。", facts: () => [['equation', "x + 2y + 2z = 5"], ['through', '(1, 1, 1)']] },
  pNormal: { text: "法向量 n = ⟨1, 2, 2⟩ 位于 r₀ = (1, 1, 1)，画成原长的 0.6。它的分量就是方程中的系数。", facts: () => [['n', '⟨1, 2, 2⟩'], ['|n|', '3']] },
  pMove: { text: "点 r 在平面内绕 r₀ 转圈，向量 r − r₀ 从 r₀ 指向它。它始终垂直于 n。", facts: s => { const a = s.plane; return [["n · (r − r₀)", '0'], ["绕 r₀ 的角", `${f(M.deg(a % (2 * Math.PI)), 0)}°`]]; } },
  pFoot: { text: "从原点到平面的最短线段沿着 n，交平面于 (5/9)⟨1, 2, 2⟩。", facts: () => [['foot', v3(M.FOOT, 3)], ['distance', `5/3 ≈ ${f(M.PDIST, 3)}`]] },
  pMeet: { text: "1.5 中的那条直线在其坐标满足 x + 2y + 2z = 5 的地方穿过平面，此时 t = −1。", facts: () => [['t', `${M.TMEET}`], ['point', '(−1, −1, 4)']] },
  quad: { text: "一张曲面从一种二次曲面逐渐变成下一种。每一种中，平行于坐标平面的每个切片都是圆锥曲线：椭圆、抛物线或双曲线。", facts: s => { const Q = M.QUADRICS[q(s).e < 0.5 ? q(s).k : q(s).next]; return [['surface', Q.name], ['equation', Q.eq]]; } },
};
