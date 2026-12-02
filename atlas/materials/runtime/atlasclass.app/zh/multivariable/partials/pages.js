// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 4) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "第 3 章", title: "偏导数", sub: "多个方向上的斜率",
    body: `
      <p class="lede">房间里的温度取决于你站在哪里。山丘的高度同时取决于你向东走了多远和向北走了多远。大多数量都取决于不止一样东西。</p>
      <p>二元函数 <i>z</i> = <i>f</i>(<i>x</i>, <i>y</i>) 的图像是一个<b>曲面</b>。图中，一个点在地面上漫游，它离地面的高度是 <i>f</i>(<i>x</i>, <i>y</i>)。</p>
      <p>一元微积分的思想可以逐个推广过来。先是极限，然后是每个方向上的斜率（<b>偏导数</b>）、代替切线的<b>切平面</b>，以及沿曲面上一条路径的<b>链式法则</b>。</p>`,
    cam: cam('graph', [0, 0, 1], 135, 26, 19), lit: 'gPoint', look: {}, scene: 'graph',
    fig: "山丘：高度是位置的函数",
  },
  {
    kicker: '3.1', title: "二元函数", sub: "地面上每个点都有一个高度",
    body: `
      <p class="lede">二元函数给它的<b>定义域</b>里每个点 (<i>x</i>, <i>y</i>) 一个数。图中的山丘是</p>
      <div class="eq">${tex(String.raw`f(x, y) = 3 - \frac{x^2}{4} - \frac{y^2}{2} + \frac{xy}{4}`)}</div>
      <p>在点 (1, 1) 处它是 3 − 1/4 − 1/2 + 1/4 = ${M.Z0}。山顶在原点，那里 <i>f</i> = 3，离开原点后负的平方项占上风，所以山丘向各个方向下降。</p>
      <p>有些函数自己就限定了定义域。<i>f</i>(<i>x</i>, <i>y</i>) = √(9 − <i>x</i>² − <i>y</i>²) 需要 <i>x</i>² + <i>y</i>² ≤ 9，即半径为 3 的圆盘，它的图像是上半球面。</p>
      <p>三元函数，例如房间每个点上的温度 <i>T</i>(<i>x</i>, <i>y</i>, <i>z</i>)，画图象需要四个维度。我们改用它的<b>等值面</b>来描绘，即 <i>T</i> 取某个固定值的那些曲面。</p>`,
    cam: cam('graph', [0, 0, 1], 125, 22, 18), lit: 'gSurf', look: {}, scene: 'graph',
    fig: "z = 3 − x²/4 − y²/2 + xy/4",
  },
  {
    kicker: '3.2', title: "等值线", sub: "山丘的地图",
    body: `
      <p class="lede">水平面 <i>z</i> = <i>c</i> 沿一条曲线切开曲面。把它投到地面上，这条曲线就是<b>等值线</b> <i>f</i>(<i>x</i>, <i>y</i>) = <i>c</i>。把 <i>c</i> 取等间距的值画在一起，等值线就构成一张<b>等高线图</b>，就像登山地图上的线。</p>
      <p>对这座山丘，每条等值线都是椭圆，被 <i>xy</i> 项倾斜了：</p>
      <div class="eq">${tex(String.raw`\frac{x^2}{4} + \frac{y^2}{2} - \frac{xy}{4} = 3 - c`)}</div>
      <p>图中让平面 <i>z</i> = <i>c</i> 沿山丘向上扫。随着 <i>c</i> 上升，椭圆缩小，并在 <i>c</i> = 3 时收缩到山顶。高于这个高度就根本没有等值线了。</p>
      <p>这张图也显示了陡峭程度。等间距的等值线挤在一起的地方，曲面很陡；分得很开的地方，几乎是平的。这里它们沿 <i>y</i> 方向挤在一起，因为 <i>y</i>²/2 项比 <i>x</i>²/4 项增长得更快。</p>`,
    cam: cam('level', [0, 0, 0.8], 140, 34, 19), lit: 'lMap', look: {}, scene: 'level',
    fig: "等值线，在山丘上和在地面上",
  },
  {
    kicker: '3.3', title: "极限与连续", sub: "从各个方向逼近",
    body: `
      <p class="lede">在一元情形，<i>x</i> 只能从两侧趋近 <i>a</i>。在平面上，(<i>x</i>, <i>y</i>) 可以沿无穷多条路径趋近 (<i>a</i>, <i>b</i>)，极限必须沿所有路径给出同一个值。</p>
      <p>取原点附近的 <i>g</i>(<i>x</i>, <i>y</i>) = 2<i>xy</i>/(<i>x</i>² + <i>y</i>²)。在 <i>x</i> 轴（<i>y</i> = 0）上它是 0。在直线 <i>y</i> = <i>x</i> 上它是 2<i>x</i>²/2<i>x</i>² = 1。两条路径给出两个答案，所以</p>
      <div class="eq">${tex(String.raw`\lim_{(x,y)\to(0,0)} \frac{2xy}{x^2 + y^2}\ \text{does not exist}`)}</div>
      <p>用极坐标写，<i>g</i> = sin 2θ。它只取决于角度，所以沿每条射线，一路走进去高度都不变。红色的点沿六条射线走进去，永远不会汇合。</p>
      <p>要证明极限<i>确实</i>存在，就用夹逼。对 <i>h</i> = <i>x</i>²<i>y</i>/(<i>x</i>² + <i>y</i>²)，分式 <i>x</i>²/(<i>x</i>² + <i>y</i>²) 介于 0 和 1 之间，所以 |<i>h</i>| ≤ |<i>y</i>| → 0，极限是 0。</p>
      <p>当 <i>f</i> 在 (<i>a</i>, <i>b</i>) 处的极限等于 <i>f</i>(<i>a</i>, <i>b</i>) 时，函数在该点<b>连续</b>。多项式处处连续，有理函数在分母不为 0 的地方连续。</p>`,
    cam: cam('limit', [0, 0, 0.1], 120, 16, 17), lit: 'mRays', look: {}, scene: 'limit',
    fig: "z = sin 2θ：每条射线上高度都不同",
  },
  {
    kicker: '3.4', title: "偏导数", sub: "让一个变量保持不变",
    body: `
      <p class="lede">固定 <i>y</i>，<i>f</i> 就成了只关于 <i>x</i> 的函数。它的斜率就是<b>偏导数</b> ∂<i>f</i>/∂<i>x</i>，即曲面在 <i>x</i> 方向上的斜率。固定 <i>x</i>，同样得到 ∂<i>f</i>/∂<i>y</i>。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} f_x &= \frac{\partial f}{\partial x} = -\frac x2 + \frac y4 \\ f_y &= \frac{\partial f}{\partial y} = -y + \frac x4 \end{aligned}`)}</div>
      <p>图中，平面 <i>y</i> = 1 沿红色曲线 <i>z</i> = <i>f</i>(<i>x</i>, 1) 切开山丘。在 (1, 1) 处它的斜率是 <i>f<sub>x</sub></i>(1, 1) = −1/2 + 1/4 = ${g(M.A0)}。墨色曲线是切片 <i>x</i> = 1，斜率是 <i>f<sub>y</sub></i>(1, 1) = −1 + 1/4 = ${g(M.B0)}。朝北（+<i>y</i>）走，山丘下降的速度是朝东（+<i>x</i>）走的三倍。</p>
      <p>再求一次导数得到<b>二阶偏导数</b>：<i>f<sub>xx</sub></i> = −1/2，<i>f<sub>yy</sub></i> = −1，混合偏导数 <i>f<sub>xy</sub></i> = <i>f<sub>yx</sub></i> = 1/4。由<b>克莱罗定理</b>，当混合偏导数连续时，求导的次序无关紧要。</p>`,
    cam: cam('partial', [0.3, 0.6, 1.2], 165, 16, 18), lit: 'pX', look: {}, scene: 'partial',
    fig: "切片 y = 1 和它的斜率",
  },
  {
    kicker: '3.5', title: "切平面与线性近似", sub: "近距离观察曲面",
    body: `
      <p class="lede">把光滑曲面放大，它看起来是平的。它所像的那个平面就是<b>切平面</b>，它同时包含 3.4 中两个切片的切线：</p>
      <div class="eq">${tex(String.raw`z = f(a, b) + f_x(a,b)(x - a) + f_y(a,b)(y - b)`)}</div>
      <p>在 (1, 1, 2.5) 处：<i>z</i> = 2.5 − ¼(<i>x</i> − 1) − ¾(<i>y</i> − 1)。把它看作函数，就是<b>线性化</b> <i>L</i>(<i>x</i>, <i>y</i>)，即 <i>f</i> 在该点附近的最佳线性估计：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} L(1.1,\ 0.9) &= 2.5 - 0.025 + 0.075 = ${g(M.LA)} \\ f(1.1,\ 0.9) &= ${g(M.FA)} \end{aligned}`)}</div>
      <p>图中蓝色线段是平面与山丘之间的间隙。它像到该点距离的<i>平方</i>那样缩小，所以比距离本身消失得快得多。这就是<b>可微</b>的含义。</p>
      <p>用微分表示同样的想法：<i>dz</i> = <i>f<sub>x</sub></i> <i>dx</i> + <i>f<sub>y</sub></i> <i>dy</i> = ${g(M.DZ)} 估计了真实的变化量 Δ<i>z</i> = ${g(M.FA - M.Z0)}。</p>`,
    cam: cam('tplane', [0.6, 0.6, 1.6], 150, 20, 15), lit: 'tGap', look: {}, scene: 'tplane',
    fig: "(1, 1) 处的切平面",
  },
  {
    kicker: '3.6', title: "链式法则", sub: "沿路径的变化率",
    body: `
      <p class="lede">沿着地面上的一条路径 (<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)) 行走，你在山丘上的高度是 <i>z</i>(<i>t</i>) = <i>f</i>(<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>))。每个方向的贡献，是它的斜率乘以你朝那个方向移动的快慢：</p>
      <div class="eq">${tex(String.raw`\frac{dz}{dt} = \frac{\partial f}{\partial x}\frac{dx}{dt} + \frac{\partial f}{\partial y}\frac{dy}{dt}`)}</div>
      <p>行走者沿 <i>x</i> = 1.5 cos <i>t</i>、<i>y</i> = 1.5 sin <i>t</i> 绕圈。在 <i>t</i> = π/2 时，行走者在 (0, 1.5)，那里 <i>f<sub>x</sub></i> = 0.375，<i>f<sub>y</sub></i> = −1.5，并以 <i>dx</i>/<i>dt</i> = −1.5、<i>dy</i>/<i>dt</i> = 0 运动：</p>
      <div class="eq">${tex(String.raw`\frac{dz}{dt} = 0.375(-1.5) + (-1.5)(0) = ${g(M.dzdt(M.TC))}`)}</div>
      <p>行走者在那里正在下降。变量越多，项也越多，从 <i>z</i> 到 <i>t</i> 的每一条路径对应一项。</p>
      <p>链式法则还给出<b>隐函数求导</b>。如果 <i>F</i>(<i>x</i>, <i>y</i>) = 0 把 <i>y</i> 定义为 <i>x</i> 的函数，那么 <i>F<sub>x</sub></i> + <i>F<sub>y</sub></i> <i>dy</i>/<i>dx</i> = 0，所以 <i>dy</i>/<i>dx</i> = −<i>F<sub>x</sub></i>/<i>F<sub>y</sub></i>。</p>`,
    cam: cam('chain', [0, 0, 0.8], 140, 26, 19), lit: 'cVel', look: {}, scene: 'chain',
    fig: "绕山丘一周的行走",
  },
];

const gx = s => { const u = s.graph; return [1.6 * Math.sin(2 * Math.PI * u), 1.4 * Math.sin(4 * Math.PI * u)]; };
export const PLATES = {
  gSurf: { text: "f 的图像：−2 ≤ x, y ≤ 2 时的每个点 (x, y, f(x, y))。曲面上的网格线是切片 x = 常数 和 y = 常数。", facts: () => [['top', '(0, 0, 3)'], ['f(1, 1)', `${M.Z0}`]] },
  gPoint: { text: "地面上的一个输入 (x, y)，输出 f(x, y) 作为高度。随着输入游走，红色的点沿曲面运动。", facts: s => { const [x, y] = gx(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ['f(x, y)', f(M.F(x, y), 3)]]; } },
  lSurf: { text: "山丘，画得很淡，使等值线能透出来。", facts: () => [['top', "(0, 0) 处 z = 3"]] },
  lCurves: { text: "山丘在高度 0.5、1、1.5、2 和 2.5 处的曲线。每条都是倾斜的椭圆。", facts: () => [['levels', M.LEVELS.join(', ')]] },
  lMap: { text: "同样的曲线画在地面上：等高线图。高度间隔相等，所以曲线挤在一起的地方，山丘就陡。", facts: () => [["高度间隔", '0.5']] },
  lPlane: { text: "平面 z = c 上下扫动。它沿等值线 f(x, y) = c 与山丘相交，一旦 c > 3 就完全碰不到山丘。", facts: s => [['c', f(s.level)], ["与山丘相交", s.level < 3 ? "沿一个椭圆" : "只在山顶"]] },
  mSurf: { text: "g(x, y) = 2xy/(x² + y²) = sin 2θ。沿从原点出发的每条射线它都是常数，所以曲面是一个扭曲的斜坡，从 −1 到 1 的每个高度都在原点处挤在一起。", facts: () => [["在 y = x 上", '1'], ["在 y = −x 上", '−1'], ["在坐标轴上", '0']] },
  mRays: { text: "六个点沿 θ = 0、π/8、π/4、3π/8、π/2 和 3π/4 的射线向原点跑去。每个点都保持自己的高度 sin 2θ，一路走进去。", facts: s => [["到原点的距离", f(s.limit)], ['heights', M.RAYS.map(t => f(Math.sin(2 * t))).join(', ')]] },
  mHole: { text: "−1 与 1 之间的每个高度，都是沿某条路径的极限，所以原点处任何单一的值都无法使 g 在那里连续。", facts: () => [['limit', "不存在"]] },
  pSurf: { text: "山丘。它的斜率取决于你面朝的方向，所以它没有单一的“导数”：每个变量各有一个偏导数。", facts: () => [['f(1, 1)', `${M.Z0}`]] },
  pX: { text: "平面 y = 1 沿 z = f(x, 1) = 2.5 − x²/4 + x/4 切开山丘。这条曲线在每个点处的切线斜率是 ∂f/∂x。", facts: s => [['x', f(s.partial)], ['f(x, 1)', f(M.F(s.partial, M.Y0), 3)], ['∂f/∂x', f(M.FX(s.partial, M.Y0), 3)]] },
  pY: { text: "平面 x = 1 沿 z = f(1, y) 切开山丘。在 y = 1 处，它的切线斜率是 ∂f/∂y = −3/4。", facts: () => [["f_y(1, 1)", '−0.75'], ["f_x(1, 1)", '−0.25']] },
  tSurf: { text: "山丘在每一侧都向远离切平面的方向弯曲：它是上凸的。", facts: () => [['f_xx', '−1/2'], ['f_yy', '−1']] },
  tPlane: { text: "(1, 1, 2.5) 处的切平面。它包含两个切片的切线，所以它的斜率是 f_x 和 f_y。", facts: () => [["x 方向的斜率", '−1/4'], ["y 方向的斜率", '−3/4']] },
  tGap: { text: "在绕 (1, 1) 转圈的点上方，平面与山丘之间的竖直间隙。距离减半，间隙缩小到约四分之一。", facts: s => { const [x, y] = s.tplane; return [["到 (1, 1) 的距离", f(Math.hypot(x - 1, y - 1))], ["L − f", f(M.L(x, y) - M.F(x, y), 4)]]; } },
  cSurf: { text: "山丘，画得很淡，上面有行走者的路径。", facts: () => [['top', '(0, 0, 3)']] },
  cFloor: { text: "地面上的路径：半径为 1.5 的圆，t 从 0 到 2π 走一圈。", facts: s => [["(x, y)", `(${f(M.PX(s.chain))}, ${f(M.PY(s.chain))})`]] },
  cLift: { text: "同一条路径被抬升到山丘上。它有起有伏，因为山丘不是圆的：路径穿过陡峭的 y 方向时最低。", facts: s => [['z', f(M.PZ(s.chain), 3)]] },
  cVel: { text: "行走者的速度，画成原长的 0.7。它的上升率 dz/dt 来自链式法则：f_x dx/dt + f_y dy/dt。", facts: s => { const t = s.chain; return [['dx/dt', f(-M.RP * Math.sin(t))], ['dy/dt', f(M.RP * Math.cos(t))], ['dz/dt', f(M.dzdt(t), 3)]]; } },
};
