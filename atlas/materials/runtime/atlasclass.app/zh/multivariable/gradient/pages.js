// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const pt = (x, y) => `(${[x, y].map(v => (v < 0 ? '−' : '') + Math.abs(v)).join(', ')})`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "第 4 章", title: "梯度与最优化", sub: "哪边是上坡，山顶在哪里",
    body: `
      <p class="lede">站在山坡上，你可以朝任何方向迈步，每个方向都有各自的斜率。一个向量，即<b>梯度</b>，一次就包含了所有这些斜率。</p>
      <p>图中站在第 3 章那座山的 (1, 1) 处。当蓝色的方向在地面上转动时，红色的切线显示山在那个方向上升或下降得有多陡。当蓝色箭头与梯度对齐时，上坡最陡。</p>
      <p>本章后半部分用梯度求曲面的最高点和最低点。在区域内部，找梯度为零的地方。在边界上或有约束时，用<b>拉格朗日乘数法</b>。</p>`,
    cam: cam('dir', [0.6, 0.6, 1.4], 140, 26, 18), lit: 'dSlope', look: {}, scene: 'dir',
    fig: "每个方向上的斜率",
  },
  {
    kicker: '4.1', title: "方向导数", sub: "任意方向上的斜率",
    body: `
      <p class="lede">偏导数给出朝东和朝北的斜率。对指向其他任何方向的单位向量 <b>u</b> = ⟨<i>a</i>, <i>b</i>⟩，斜率就是<b>方向导数</b>：</p>
      <div class="eq">${tex(String.raw`D_{\mathbf u}f = f_x a + f_y b = \nabla f \cdot \mathbf u`)}</div>
      <p>在 (1, 1) 处，∇<i>f</i> = ⟨−1/4, −3/4⟩。面朝东北，<b>u</b> = ⟨1, 1⟩/√2：</p>
      <div class="eq">${tex(String.raw`D_{\mathbf u}f = \frac{-\tfrac14 - \tfrac34}{\sqrt2} = -\frac1{\sqrt2} \approx ${f(M.U45, 3)}`)}</div>
      <p>面朝 ⟨3, 4⟩/5 得到 −3/20 − 3/5 = ${f(M.U34)}。方向必须是<i>单位</i>向量。否则答案会按它的长度被放缩。</p>
      <p>因为 ∇<i>f</i> · <b>u</b> = |∇<i>f</i>| cos θ，当 <b>u</b> 沿着 ∇<i>f</i> 时，斜率最大，为 |∇<i>f</i>| = √10/4 ≈ ${f(M.GN, 3)}。朝相反方向时最负，与 ∇<i>f</i> 成直角时为零，即沿着等值线。随着方向转一整圈，读数跟着斜率变化。</p>`,
    cam: cam('dir', [0.6, 0.6, 1.4], 155, 20, 16), lit: 'dU', look: {}, scene: 'dir',
    fig: "D_u f = ∇f · u",
  },
  {
    kicker: '4.2', title: "梯度", sub: "最陡上升，垂直穿过等值线",
    body: `
      <p class="lede"><b>梯度</b>把偏导数汇集成地面上的一个向量：</p>
      <div class="eq">${tex(String.raw`\nabla f = \langle f_x,\ f_y\rangle = \left\langle -\frac x2 + \frac y4,\ -y + \frac x4 \right\rangle`)}</div>
      <p>由 4.1 可得两个事实。∇<i>f</i> 指向 <i>f</i> 增加最快的方向，它的长度就是那个最快的变化率。而且 ∇<i>f</i> <b>垂直于过该点的等值线</b>，因为沿等值线，变化率为零。</p>
      <p>在图上，红色的梯度箭头与每条蓝色等高线都成直角相交。等高线越密的地方，箭头越长。墨色的小球从 (1.8, −1.6) 出发沿它们上坡，并向山顶弯去。这就是水会走的路径的反方向。</p>
      <p>在三个变量的情形，∇<i>F</i> 垂直于<b>等值面</b> <i>F</i>(<i>x</i>, <i>y</i>, <i>z</i>) = <i>k</i>，因此它是切平面的法向量。对球面 <i>x</i>² + <i>y</i>² + <i>z</i>² = 9 在 (2, 2, 1) 处，∇<i>F</i> = ⟨4, 4, 2⟩，切平面是 2<i>x</i> + 2<i>y</i> + <i>z</i> = 9。</p>`,
    cam: cam('grad', [0, 0, 0], 150, 58, 16), lit: 'gField', look: {}, scene: 'grad',
    fig: "等高线图上的梯度场",
  },
  {
    kicker: '4.3', title: "局部极值与鞍点", sub: "二阶导数判别法",
    body: `
      <p class="lede">在光滑的局部极大值或极小值处，曲面是水平的，所以两个偏导数都是 0。这些满足 ∇<i>f</i> = <b>0</b> 的点是<b>临界点</b>。对</p>
      <div class="eq">${tex(String.raw`g(x, y) = \frac{x^3 - 3x - y^3 + 3y}{4}`)}</div>
      <p><i>g<sub>x</sub></i> = (3<i>x</i>² − 3)/4 和 <i>g<sub>y</sub></i> = (3 − 3<i>y</i>²)/4 在 <i>x</i> = ±1、<i>y</i> = ±1 处为零：共有四个临界点。<b>二阶导数判别法</b>用 <i>D</i> = <i>f<sub>xx</sub></i><i>f<sub>yy</sub></i> − <i>f<sub>xy</sub></i>² 把它们分类：</p>
      ${rows(['point', "<i>D</i>", "<i>f<sub>xx</sub></i>", 'type'], M.CRIT.map(c => [pt(c.x, c.y), f(c.D), f(c.fxx, 1), c.kind]))}
      <p>如果 <i>D</i> &gt; 0，该点是极大值点（<i>f<sub>xx</sub></i> &lt; 0）或极小值点（<i>f<sub>xx</sub></i> &gt; 0）。如果 <i>D</i> &lt; 0，它是<b>鞍点</b>，一个方向向上，另一个方向向下。如果 <i>D</i> = 0，判别法无法判定。</p>
      <p>小圆环把这一点显示出来。极大值周围的圆环一直在它的中心下方，极小值周围的圆环一直在它的上方。鞍点周围的圆环绕一圈会上升和下降各两次。</p>`,
    cam: cam('crit', [0, 0, 0], 135, 30, 17), lit: 'cSad1', look: {}, scene: 'crit',
    fig: "一个峰、一个坑和两个鞍点",
  },
  {
    kicker: '4.4', title: "绝对极值", sub: "在闭有界区域上",
    body: `
      <p class="lede">在<b>闭</b>（包含边界）且<b>有界</b>的区域上，连续函数一定取得绝对最大值和绝对最小值。这就是<b>极值定理</b>。候选点是内部的临界点和边界上的最佳点。</p>
      <p>取圆盘 <i>x</i>² + <i>y</i>² ≤ 4 上的 <i>h</i> = <i>x</i>² + 2<i>y</i>² − 2<i>x</i>。</p>
      <p><b>内部</b>：<i>h<sub>x</sub></i> = 2<i>x</i> − 2 = 0 和 <i>h<sub>y</sub></i> = 4<i>y</i> = 0 给出 (1, 0)，那里 <i>h</i> = −1。</p>
      <p><b>边界上</b>：<i>y</i>² = 4 − <i>x</i>²，所以对 −2 ≤ <i>x</i> ≤ 2，<i>h</i> = 8 − <i>x</i>² − 2<i>x</i>。它的导数 −2<i>x</i> − 2 在 <i>x</i> = −1 处为 0，那里 <i>h</i> = 9。区间的两个端点给出 <i>h</i>(2, 0) = 0 和 <i>h</i>(−2, 0) = 8。</p>
      ${rows(['candidate', '(1, 0)', '(−1, ±√3)', '(2, 0)', '(−2, 0)'], [["<i>h</i>", '−1', '9', '0', '8']])}
      <p>最大值是 9，在边界上的 (−1, ±√3) 处取得。最小值是 −1，在内部的 (1, 0) 处取得。图中绕着边缘运动的点，经过了所有边界上的值，有升有降。</p>`,
    cam: cam('abs', [0, 0, 1.2], 125, 22, 19), lit: 'aEdge', look: {}, scene: 'abs',
    fig: "最低点在内部，最高点在边缘",
  },
  {
    kicker: '4.5', title: "拉格朗日乘数法", sub: "约束条件下的最佳点",
    body: `
      <p class="lede">要在曲线 <i>g</i>(<i>x</i>, <i>y</i>) = <i>k</i> 上使 <i>f</i>(<i>x</i>, <i>y</i>) 尽可能大，就沿着曲线走，并观察你穿过的 <i>f</i> 的等值线。在最佳点上，你不再穿过它们：等值线刚好与约束曲线<b>相切</b>。相切的曲线有平行的法向量，所以</p>
      <div class="eq">${tex(String.raw`\nabla f = \lambda\,\nabla g, \qquad g(x, y) = k`)}</div>
      <p>在圆 <i>x</i>² + <i>y</i>² = 2 上求 <i>f</i> = <i>xy</i> 的最大值。则 ⟨<i>y</i>, <i>x</i>⟩ = λ⟨2<i>x</i>, 2<i>y</i>⟩，所以 <i>y</i> = 2λ<i>x</i> 且 <i>x</i> = 2λ<i>y</i>。两式合起来迫使 <i>x</i>² = <i>y</i>²。再加上约束条件，<i>x</i>² = <i>y</i>² = 1：</p>
      ${rows(['point', '(1, 1), (−1, −1)', '(1, −1), (−1, 1)'], [["<i>xy</i>", "最大值 1", "最小值 −1"], ['λ', '1/2', '−1/2']])}
      <p>图中红色的 ∇<i>f</i> 和蓝色的 ∇<i>g</i> 绕着圆运动。它们恰好在圆与红色双曲线 <i>xy</i> = ±1 相切的地方对齐，这两条双曲线是 <i>f</i> 的等值线，圆在极值处到达它们。</p>
      <p>λ 有它的含义：它是最佳值随约束值 <i>k</i> 变化的变化率。</p>`,
    cam: cam('lagr', [0, 0, 0], 150, 48, 16), lit: 'lGrads', look: {}, scene: 'lagr',
    fig: "∇f 平行于 ∇g",
  },
];

export const PLATES = {
  dSurf: { text: "第 3 章的那座山，以及我们站立的点 (1, 1, 2.5)。", facts: () => [['f(1, 1)', '2.5'], ["∇f(1, 1)", '⟨−0.25, −0.75⟩']] },
  dU: { text: "地面上的一个单位向量 u，转动一整圈。每个方向都有各自的斜率。", facts: s => [['u', `⟨${f(Math.cos(s.dir))}, ${f(Math.sin(s.dir))}⟩`]] },
  dSlope: { text: "山在方向 u 上的切线。它的斜率是 D_u f = ∇f · u，介于 −|∇f| 和 |∇f| 之间。", facts: s => [["D_u f", f(M.DU(s.dir), 3)], ["可能的最大值", f(M.GN, 3)]] },
  dGrad: { text: "∇f(1, 1) = ⟨−1/4, −3/4⟩，画成原长的两倍。面朝这个方向时斜率最陡，为 √10/4。", facts: () => [['|∇f|', f(M.GN, 4)], ['direction', `与 +x 轴成 ${f(M.UPHILL * 180 / Math.PI, 1)}°`]] },
  gMap: { text: "山在高度 0.5 到 2.5 处的等值线，从上往下看。", facts: () => [['top', '(0, 0)']] },
  gField: { text: "每个网格点上的梯度，画成原长的 0.6。它笔直指向上坡，与每条等值线成直角相交，只在山顶处为零。", facts: () => [["∇f(1, 1)", '⟨−0.25, −0.75⟩'], ["∇f(0, 0)", '⟨0, 0⟩']] },
  gClimb: { text: "一条始终沿着 ∇f 前进的路径。它与每条等值线成直角相交，终止于山顶，那里 ∇f = 0。", facts: s => [['progress', `${f(100 * s.grad, 0)}%`]] },
  cSurf: { text: "g(x, y) = (x³ − 3x − y³ + 3y)/4，截取 −1.6 ≤ z ≤ 1.6。它的梯度在四个点处为零。", facts: () => [['g_x', "(3x² − 3)/4"], ['g_y', "(3 − 3y²)/4"]] },
  cMax: { text: "局部极大值：D > 0 且 g_xx < 0。附近每个点都更低；它周围的圆环一直在下方。", facts: () => [['g(−1, 1)', '1'], ['D', '2.25']] },
  cMin: { text: "局部极小值：D > 0 且 g_xx > 0。它周围的圆环一直在上方。", facts: () => [['g(1, −1)', '−1'], ['D', '2.25']] },
  cSad1: { text: "鞍点：D < 0。沿 x 方向曲面向上弯（g_xx > 0），沿 y 方向向下弯（g_yy < 0）。圆环绕一圈会上升和下降各两次。", facts: () => [['g(1, 1)', '0'], ['D', '−2.25']] },
  cSad2: { text: "另一个鞍点，在 (−1, −1)：这里曲面沿 x 方向向下弯，沿 y 方向向上弯。", facts: () => [['g(−1, −1)', '0'], ['D', '−2.25']] },
  aSurf: { text: "h(x, y) = x² + 2y² − 2x，在半径为 2 的圆盘上，画成原高度的三分之一。", facts: () => [['h_x', "2x − 2"], ['h_y', '4y']] },
  aEdge: { text: "圆盘的边缘，被抬升到曲面上。在它上面 h = 8 − x² − 2x，是一元函数。", facts: s => { const x = M.HR * Math.cos(s.abs), y = M.HR * Math.sin(s.abs); return [['point', `(${f(x)}, ${f(y)})`], ['h', f(M.Hf(x, y))]]; } },
  aMin: { text: "圆盘内部唯一的临界点，也是整体的最低点。", facts: () => [['(1, 0)', "h = −1"]] },
  aMax: { text: "最高点，在边缘上，8 − x² − 2x 在 x = −1 处达到峰值。内部的任何临界点都找不到它们。", facts: () => [['(−1, ±√3)', "h = 9"]] },
  lSurf: { text: "z = xy，一个鞍面。没有约束时它根本没有最大值。", facts: () => [['∇(xy)', "⟨y, x⟩"]] },
  lCon: { text: "地面上的约束 x² + y² = 2，以及被抬升到曲面上的曲线。被抬升的曲线上升两次，下降两次。", facts: s => [["此处的 xy", f(Math.cos(s.lagr) * Math.sin(s.lagr) * 2)]] },
  lLevel: { text: "双曲线 xy = 1 和 xy = −1。每条都与圆相切于两点，即受约束的极值点。", facts: () => [['max', "1，在 (1, 1)、(−1, −1)"], ['min', "−1，在 (1, −1)、(−1, 1)"]] },
  lGrads: { text: "∇f（红色，比例 0.75）和 ∇g（蓝色，比例 0.3），位于绕圆运动的一点。它们平行的地方，∇f = λ∇g。", facts: s => { const t = s.lagr, x = M.LR * Math.cos(t), y = M.LR * Math.sin(t); return [['∇f', `⟨${f(y)}, ${f(x)}⟩`], ['∇g', `⟨${f(2 * x)}, ${f(2 * y)}⟩`]]; } },
};
