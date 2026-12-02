// The chapter, page by page (AP Calculus AB/BC Unit 8): text on the left; for the figure on the right the camera, the
// lit thing and the scene. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 3) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => +x.toFixed(n);   // plain, for inside tex
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "第8章", title: "积分的应用", sub: "把薄片加起来",
    body: `
      <p class="lede">定积分把很薄的切片加起来。改变切片的含义,同一个积分就能度量平均值、净变化量、面积、体积或长度。</p>
      <p>图中把 ${tex.inline(String.raw`y = \sqrt{x}`)} 与 ${tex.inline(String.raw`y = x/2`)} 之间的区域绕直线 <i>y</i> = −1 旋转。立体的每个切片都是一个<b>垫圈</b>,即带孔的圆盘,厚度为 ${tex.inline('dx')},外半径为 ${tex.inline(String.raw`R = \sqrt{x} + 1`)},内半径为 ${tex.inline(String.raw`r = \tfrac{x}{2} + 1`)}。把它们全部加起来:</p>
      <div class="eq">${tex(String.raw`V = \pi\int_0^4 (R^2 - r^2)\,dx = \frac{16\pi}{3}`)}</div>
      <p>本章每一页都遵循同样的三步:</p>
      <ul class="rules">
        <li>画出一个切片,并用 <i>x</i>(或 <i>y</i>)表示它的大小</li>
        <li>找出切片从哪里开始、到哪里结束</li>
        <li>在这个范围内对切片的大小积分</li>
      </ul>`,
    cam: { target: [ST.washo + 2, -0.9, 0], az: 26, el: 26, dist: 25 }, lit: 'woSolid', scene: 'washo', look: {},
    fig: "一个区域变成立体",
  },
  {
    kicker: '8.1', title: "平均值", sub: "面积相同的那个高度",
    body: `
      <p class="lede"><i>f</i> 在 [<i>a</i>, <i>b</i>] 上的<b>平均值</b>,是 [<i>a</i>, <i>b</i>] 上与 <i>f</i> 下方区域面积相等的那个矩形的高:</p>
      <div class="eq">${tex(String.raw`f_\text{avg} = \frac{1}{b - a}\int_a^b f(x)\,dx`)}</div>
      <p>对于 [0, 3] 上的 ${tex.inline(String.raw`f(x) = \tfrac{x^2}{2} + 1`)}:${tex.inline(String.raw`\int_0^3 f\,dx = \left[\tfrac{x^3}{6} + x\right]_0^3 = ${g(M.AV.int)}`)},所以 ${tex.inline(String.raw`f_\text{avg} = ${g(M.AV.int)}/3 = ${g(M.AV.avg)}`)}。</p>
      <p>原因:把 <i>f</i> 在 <i>n</i> 个等分小段的中点处取样,再求平均。这个均值是黎曼和除以 <i>b</i> − <i>a</i>,所以它趋向于该积分公式:</p>
      <table class="data"><tr><th><i>n</i></th>${[1, 4, 32].map(n => `<td>${n}</td>`).join('')}</tr><tr><th>均值</th>${[1, 4, 32].map(n => `<td>${f(M.sampleMean(n), 4)}</td>`).join('')}</tr></table>
      <p>因为 <i>f</i> 连续,所以它在某处取到平均值(积分中值定理):${tex.inline(String.raw`f(c) = ${g(M.AV.avg)}`)} 在 ${tex.inline(String.raw`c = \sqrt3 \approx ${g(M.AV.c)}`)} 处。不要把它和平均<i>变化率</i> ${tex.inline(String.raw`\frac{f(3) - f(0)}{3} = ${g((M.AV.f(3) - M.AV.f(0)) / 3)}`)} 混淆。</p>`,
    cam: { target: [ST.avg + 1.55, 2.75, 0], az: -10, el: 5, dist: 25 }, lit: 'avgLevel', scene: 'avg', look: {},
    fig: "对越来越多的样本取平均",
  },
  {
    kicker: '8.2', title: "沿直线的运动", sub: "位移与总路程",
    body: `
      <p class="lede">对速度积分,得到位置的变化量。对速率 |<i>v</i>| 积分,得到走过的路程。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x(t) &= x(0) + \int_0^t v(u)\,du \\ \text{distance} &= \int_a^b |v(t)|\,dt\end{aligned}`)}</div>
      <p>一个质点在 0 ≤ <i>t</i> ≤ 4 上有 ${tex.inline(String.raw`v(t) = t^2 - 4t + 3`)} m/s,从 <i>x</i> = 0 出发。它在 <i>t</i> = 1 和 <i>t</i> = 3 时为零,质点在这两处掉头。在这里分段:</p>
      <table class="data">
        <tr><th>区间</th><th>${tex.inline(String.raw`\int v\,dt`)}</th><th>运动</th></tr>
        ${row('0 → 1', `+${f(M.px(1) - M.px(0))} m`, 'forward')}
        ${row('1 → 3', `${f(M.px(3) - M.px(1))} m`, 'backward')}
        ${row('3 → 4', `+${f(M.px(4) - M.px(3))} m`, 'forward')}
      </table>
      <p><b>位移</b> ${tex.inline(String.raw`\int_0^4 v\,dt = ${g(M.PV_DISP)}`)} m:向后的一段抵消了一段向前的。<b>路程</b> ${tex.inline(String.raw`\int_0^4 |v|\,dt = ${g(M.PV_DIST)}`)} m:每一段都要计入。质点最终位于 <i>x</i> = ${f(M.px(4))}。</p>
      <p>往下一层也是如此:${tex.inline(String.raw`v(t) = v(0) + \int_0^t a(u)\,du`)}。</p>`,
    cam: { target: [ST.pva + 2, 1.7, 0], az: 8, el: 5, dist: 24 }, lit: 'vArea', scene: 'pva', look: {},
    fig: "v(t) 下的带符号面积",
  },
  {
    kicker: '8.3', title: "情境中的累积量", sub: "流入速率,流出速率",
    body: `
      <p class="lede">某个量从已知值出发,以已知的速率变化:初始值加上变化率的积分。</p>
      <p>水箱在 <i>t</i> = 0 时有 ${M.TK.A0} L 水。水以 ${tex.inline(String.raw`R(t) = 5 + 3\sin(\pi t/4)`)} 流入,以 ${tex.inline(String.raw`D(t) = 1 + t`)} 流出,单位均为升每分钟,时间范围 0 ≤ <i>t</i> ≤ ${M.TK.T}。</p>
      <div class="eq">${tex(String.raw`A(t) = ${M.TK.A0} + \int_0^t \big(R(s) - D(s)\big)\,ds`)}</div>
      <p>单位检验:L/min × min = L。在 <i>t</i> = ${M.TK.T} 时:${tex.inline(String.raw`A(${M.TK.T}) = ${M.TK.A0} + 6 + \tfrac{12}{\pi} \approx ${g(M.TK_END, 2)}`)} L。</p>
      <p><b>水箱什么时候最满?</b>${tex.inline(String.raw`A'(t) = R(t) - D(t)`)},它在 <i>t</i> = ${M.TK_TMAX} 处为零,且由正变负。再和两个端点比较:</p>
      <table class="data"><tr><th><i>t</i></th><td>0</td><td>${M.TK_TMAX}</td><td>${M.TK.T}</td></tr><tr><th><i>A</i> (L)</th><td>${f(M.tA(0), 2)}</td><td><b>${f(M.TK_MAX, 2)}</b></td><td>${f(M.TK_END, 2)}</td></tr></table>
      <p>蓝色面积(流入多于流出)表示增加的水;红色面积表示减少的水。</p>`,
    cam: { target: [ST.tank + 3.0, 2.8, 0], az: -6, el: 6, dist: 24 }, lit: 'net', scene: 'tank', look: {},
    fig: "一个边进水边排水的水箱",
  },
  {
    kicker: '8.4', title: "曲线之间的面积", sub: "上减下,对 x 积分",
    body: `
      <p class="lede">把区域切成竖直的条。每一条的高是(上 − 下),宽是 ${tex.inline('dx')};把它们加起来。</p>
      <div class="eq">${tex(String.raw`A = \int_a^b \big(\text{top}(x) - \text{bottom}(x)\big)\,dx`)}</div>
      <p>${tex.inline(String.raw`y = 4x - x^2`)} 与 ${tex.inline(String.raw`y = x^2`)} 在 ${tex.inline(String.raw`4x - x^2 = x^2`)} 处相交:即 <i>x</i> = 0 和 <i>x</i> = 2。在两者之间取 <i>x</i> = 1 检验:3 对 1,所以 ${tex.inline(String.raw`4x - x^2`)} 在上方。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_0^2 \big[(4x - x^2) - x^2\big]\,dx \\ &= \Big[2x^2 - \tfrac{2}{3}x^3\Big]_0^2 = \frac{8}{3}\end{aligned}`)}</div>
      <p>上减下永远不为负,所以面积也不为负,即使区域落到 <i>x</i> 轴下方也是如此。积分限来自曲线的交点,而不是曲线与坐标轴的交点。</p>`,
    cam: { target: [ST.areax + 1.0, 2.0, 0], az: -8, el: 5, dist: 21 }, lit: 'axStrip', scene: 'areax', look: {},
    fig: "一条扫过的窄条",
  },
  {
    kicker: '8.5', title: "对 y 求面积", sub: "右减左",
    body: `
      <p class="lede">当曲线以 <i>x</i> 关于 <i>y</i> 的形式给出时,水平切片:长度为(右 − 左),厚度为 ${tex.inline('dy')}。</p>
      <div class="eq">${tex(String.raw`A = \int_c^d \big(\text{right}(y) - \text{left}(y)\big)\,dy`)}</div>
      <p>${tex.inline(String.raw`x = y^2`)} 与 ${tex.inline(String.raw`x = y + 2`)} 在 ${tex.inline(String.raw`y^2 = y + 2`)} 处相交:<i>y</i> = −1 和 <i>y</i> = 2。直线在右侧。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_{-1}^{2} (y + 2 - y^2)\,dy \\ &= \Big[\tfrac{y^2}{2} + 2y - \tfrac{y^3}{3}\Big]_{-1}^{2} = \frac{9}{2}\end{aligned}`)}</div>
      <p>若用 <i>x</i> 积分,需要两个积分,因为下边界在 <i>x</i> = 1 处发生变化(从 ${tex.inline(String.raw`-\sqrt{x}`)} 变为直线):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\int_0^1 2\sqrt{x}\,dx + \int_1^4 \big(\sqrt{x} - x + 2\big)\,dx \\ &= \tfrac{4}{3} + \tfrac{19}{6} = \tfrac{9}{2}\end{aligned}`)}</div>
      <p>选择这样的变量:使每个条始终位于同样的两条曲线之间。</p>`,
    cam: { target: [ST.areay + 2.0, 0.5, 0], az: 8, el: 5, dist: 21 }, lit: 'ayStrip', scene: 'areay', look: {},
    fig: "沿 y 方向的窄条",
  },
  {
    kicker: '8.6', title: "多于两个交点", sub: "在曲线相交处分段",
    body: `
      <p class="lede">如果曲线在区间内相交,上下位置会在交点处互换。在每个交点处分段,或者对 |<i>f</i> − <i>g</i>| 积分。</p>
      <p>${tex.inline(String.raw`f(x) = x^3 - 3x`)} 与 ${tex.inline(String.raw`g(x) = x`)} 在 ${tex.inline(String.raw`x^3 - 4x = 0`)} 处相交:<i>x</i> = −2、0、2。在 [−2, 0] 上,<i>f</i> 在上方(在 <i>x</i> = −1 处:2 对 −1);在 [0, 2] 上,<i>g</i> 在上方。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_{-2}^{0} (x^3 - 4x)\,dx \\ &\quad + \int_0^2 (4x - x^3)\,dx \\ &= ${M.MX.left} + ${M.MX.right} = ${M.MX.area}\end{aligned}`)}</div>
      <p>如果不分段,两部分会相互抵消:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\int_{-2}^{2} \big(f - g\big)\,dx &= ${M.MX.signed} \\ \int_{-2}^{2} |f - g|\,dx &= ${M.MX.area}\end{aligned}`)}</div>
      <p>用计算器时,对绝对值积分;手算时,先找出每个交点。</p>`,
    cam: { target: [ST.multi, 0, 0], az: -6, el: 5, dist: 23 }, lit: 'mRegions', scene: 'multi', look: {},
    fig: "两块相互抵消的部分",
  },
  {
    kicker: '8.7', title: "横截面:正方形与矩形", sub: "立在底面上的薄板",
    body: `
      <p class="lede">如果一个立体的切片面积 <i>A</i>(<i>x</i>) 已知,则体积为 ${tex.inline(String.raw`V = \int_a^b A(x)\,dx`)}:每一块的体积是面积 × 厚度。</p>
      <p>底面是 ${tex.inline(String.raw`y = 2 - \tfrac{x^2}{2}`)} 之下、<i>x</i> 轴之上的区域。垂直于 <i>x</i> 轴的切片是立在底面上的<b>正方形</b>,所以每条边长就是底面在该处的宽度,即 ${tex.inline(String.raw`s(x) = 2 - \tfrac{x^2}{2}`)}。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \int_{-2}^{2} \Big(2 - \frac{x^2}{2}\Big)^2 dx \\ &= \frac{128}{15} \approx ${g(M.CS.square)}\end{aligned}`)}</div>
      <p>对于高为底的一半的<b>矩形</b>,${tex.inline(String.raw`A = s \cdot \tfrac{s}{2}`)} 和 ${tex.inline(String.raw`V = \tfrac{64}{15} \approx ${g(M.CS.rect)}`)}。</p>
      <p>边长是底面上的跨度(上 − 下),绝不是离地面的高度。</p>`,
    cam: { target: [ST.squares, 0.9, -1.0], az: 28, el: 26, dist: 21 }, lit: 'sqSlabs', scene: 'squares', look: {},
    fig: "底面上的正方形薄板",
  },
  {
    kicker: '8.8', title: "截面:三角形与半圆", sub: "同样的底面,其他形状",
    body: `
      <p class="lede">只有面积公式变了。用底面上的边长 <i>s</i>(<i>x</i>) 来表示它,再积分。</p>
      <table class="data">
        <tr><th>截面</th><th>面积</th><th>此底面上的 <i>V</i></th></tr>
        ${row("正方形,边长 <i>s</i>", tex.inline('s^2'), f(M.CS.square))}
        ${row("等边三角形,边长 <i>s</i>", tex.inline(String.raw`\tfrac{\sqrt3}{4}s^2`), f(M.CS.tri))}
        ${row("等腰直角三角形,直角边 <i>s</i>", tex.inline(String.raw`\tfrac12 s^2`), f(M.CS.isoRight))}
        ${row("半圆,直径 <i>s</i>", tex.inline(String.raw`\tfrac{\pi}{8}s^2`), f(M.CS.semi))}
      </table>
      <p>底面与前面相同,为 ${tex.inline(String.raw`s(x) = 2 - \tfrac{x^2}{2}`)},所以每个体积都是系数乘以 ${tex.inline(String.raw`\int_{-2}^{2} s^2\,dx = \tfrac{128}{15}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_\triangle &= \frac{\sqrt3}{4}\cdot\frac{128}{15} \approx ${g(M.CS.tri)} \\ V_\text{semi} &= \frac{\pi}{8}\cdot\frac{128}{15} = \frac{16\pi}{15} \approx ${g(M.CS.semi)}\end{aligned}`)}</div>
      <p>以 <i>s</i> 为直径的半圆,半径是 <i>s</i>/2,所以面积为 ${tex.inline(String.raw`\tfrac12\pi(s/2)^2`)}。把 <i>s</i> 当作半径是常见的失误。</p>`,
    cam: { target: [ST.tri, 0.7, -1.8], az: 70, el: 22, dist: 27 }, lit: 'triSlice', scene: 'tri', look: {},
    fig: "三角形与半圆",
  },
  {
    kicker: '8.9', title: "圆盘法", sub: "让区域绕轴旋转",
    body: `
      <p class="lede">把区域绕一条整个边都贴着它的轴旋转。垂直于轴的每个切片都是一个<b>圆盘</b>,面积为 ${tex.inline(String.raw`\pi R^2`)}。</p>
      <div class="eq">${tex(String.raw`V = \pi\int_a^b R(x)^2\,dx`)}</div>
      <p>${tex.inline(String.raw`y = \sqrt{x}`)} 之下、0 ≤ <i>x</i> ≤ 4 的区域绕 <i>x</i> 轴旋转:在 <i>x</i> 处的半径就是曲线的高度,即 ${tex.inline(String.raw`R = \sqrt{x}`)}。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 (\sqrt{x})^2\,dx = \pi\int_0^4 x\,dx \\ &= 8\pi \approx ${g(M.DX.vol)}\end{aligned}`)}</div>
      <p><b>绕 <i>y</i> 轴</b>旋转时,水平切片并对 <i>y</i> 积分。${tex.inline(String.raw`x = y^2`)} 与 <i>y</i> 轴之间、0 ≤ <i>y</i> ≤ 2 的区域,得到半径为 ${tex.inline('y^2')} 的圆盘:${tex.inline(String.raw`\pi\int_0^2 y^4\,dy = \tfrac{32\pi}{5} \approx ${g(M.DX.yAxis)}`)}。</p>
      <p>切片始终垂直于轴,所以你沿着轴的方向积分。</p>`,
    cam: { target: [ST.discx + 2.0, 0, 0], az: 32, el: 18, dist: 22 }, lit: 'dxSolid', scene: 'discx', look: {},
    fig: "绕 x 轴的圆盘",
  },
  {
    kicker: '8.10', title: "绕其他轴的圆盘", sub: "半径是到旋转轴的距离",
    body: `
      <p class="lede">对任意转轴,半径就是转轴到曲线的距离:绕直线 <i>y</i> = <i>k</i> 时为 ${tex.inline(String.raw`|f(x) - k|`)},绕 <i>x</i> = <i>h</i> 时为 ${tex.inline(String.raw`|h - x(y)|`)}。</p>
      <p>把同一区域(在 ${tex.inline(String.raw`y = \sqrt{x}`)} 之下,0 ≤ <i>x</i> ≤ 4)绕竖直线 <i>x</i> = 4 旋转。切片是水平的,所以对 <i>y</i> 从 0 到 2 积分。在高度 <i>y</i> 处,区域从曲线 ${tex.inline(String.raw`x = y^2`)} 延伸到转轴 <i>x</i> = 4:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}R(y) &= 4 - y^2 \\ V &= \pi\int_0^2 (4 - y^2)^2\,dy = \frac{256\pi}{15}\end{aligned}`)}</div>
      <p>区域的整条边(<i>x</i> = 4,0 ≤ <i>y</i> ≤ 2)都紧贴转轴,所以没有空洞:用圆盘,不用垫圈。</p>
      <p>把半径写成(较远)−(较近),这样结果为正;平方会掩盖符号错误,却掩盖不了距离算错。</p>`,
    cam: { target: [ST.discv, 1.0, 0], az: 24, el: 22, dist: 24 }, lit: 'dvSolid', scene: 'discv', look: {},
    fig: "绕 x = 4 的圆盘",
  },
  {
    kicker: '8.11', title: "垫圈法", sub: "中间有孔的圆盘",
    body: `
      <p class="lede">当区域不与转轴相接时,每个切片是一个<b>垫圈</b>:外圆盘减去内圆盘。</p>
      <div class="eq">${tex(String.raw`V = \pi\int_a^b \big(R(x)^2 - r(x)^2\big)\,dx`)}</div>
      <p>${tex.inline(String.raw`y = \sqrt{x}`)} 与 ${tex.inline(String.raw`y = x/2`)} 之间的区域(它们在 <i>x</i> = 0 和 4 处相交),绕 <i>x</i> 轴旋转。外半径是较远的曲线 ${tex.inline(String.raw`R = \sqrt{x}`)};内半径是较近的 ${tex.inline(String.raw`r = x/2`)}。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 \Big(x - \frac{x^2}{4}\Big)dx \\ &= \pi\Big(8 - \frac{16}{3}\Big) = \frac{8\pi}{3}\end{aligned}`)}</div>
      <p>先分别平方每个半径,再相减。${tex.inline(String.raw`\pi\int (R - r)^2\,dx`)} 得到 ${f(M.WX.minusSquared)},那是另一个立体的体积。</p>`,
    cam: { target: [ST.washx + 2.0, 0, 0], az: 30, el: 16, dist: 22 }, lit: 'wxWasher', scene: 'washx', look: {},
    fig: "绕 x 轴的垫圈",
  },
  {
    kicker: '8.12', title: "绕其他轴的垫圈", sub: "每个半径都从旋转轴量起",
    body: `
      <p class="lede">两个半径都要从转轴量起,而不是从 <i>x</i> 轴量起。</p>
      <p>同一区域,绕 <i>y</i> = −1 旋转。这条直线在区域下方,所以每个高度都加 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}R &= \sqrt{x} - (-1) = \sqrt{x} + 1 \\ r &= \tfrac{x}{2} + 1\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 \big[R^2 - r^2\big]\,dx \\ &= \pi\int_0^4 \Big(2\sqrt{x} - \frac{x^2}{4}\Big)dx = \frac{16\pi}{3}\end{aligned}`)}</div>
      <p>是绕 <i>x</i> 轴的垫圈体积的两倍:空洞和圆环都变大了。</p>
      <p>绕区域上方的 <i>y</i> = 2 旋转时,角色互换。直线 <i>y</i> = <i>x</i>/2 现在离得更远:${tex.inline(String.raw`R = 2 - \tfrac{x}{2}`)}、${tex.inline(String.raw`r = 2 - \sqrt{x}`)}、${tex.inline(String.raw`V = \tfrac{8\pi}{3}`)}。</p>`,
    cam: { target: [ST.washo + 2.0, -1.0, 0], az: 30, el: 14, dist: 27 }, lit: 'woSolid', scene: 'washo', look: {},
    fig: "绕 y = −1 的垫圈",
  },
  {
    kicker: "8.13 · BC", title: "弧长", sub: "与行驶的路程",
    body: `
      <p class="lede">曲线的一小段几乎是直的:${tex.inline(String.raw`\sqrt{dx^2 + dy^2} = \sqrt{1 + f'(x)^2}\,dx`)}。把这些小段加起来:</p>
      <div class="eq">${tex(String.raw`L = \int_a^b \sqrt{1 + \big(f'(x)\big)^2}\,dx`)}</div>
      <p>对 [0, 3] 上的 ${tex.inline(String.raw`y = \tfrac23 x^{3/2}`)},${tex.inline(String.raw`f'(x) = \sqrt{x}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= \int_0^3 \sqrt{1 + x}\,dx \\ &= \tfrac23 (1 + x)^{3/2}\Big|_0^3 = \frac{14}{3} \approx ${g(M.AL.len)}\end{aligned}`)}</div>
      <p>从下方用弦逼近:每个折线都比曲线短,并且越来越接近曲线。</p>
      <table class="data"><tr><th>弦数</th>${[1, 4, 16].map(n => `<td>${n}</td>`).join('')}</tr><tr><th>长度</th>${[1, 4, 16].map(n => `<td>${f(M.chordLen(n))}</td>`).join('')}</tr></table>
      <p>位于 ${tex.inline(String.raw`(x(t), y(t))`)} 的质点所走的路程是 ${tex.inline(String.raw`\int_a^b \sqrt{x'(t)^2 + y'(t)^2}\,dt`)},即其速率的积分。取 <i>x</i> = <i>t</i>,${tex.inline(String.raw`y = \tfrac23 t^{3/2}`)},速率为 ${tex.inline(String.raw`\sqrt{1 + t}`)},到 <i>t</i> = 3 时它走过同样的 ${g(M.AL.len)}。</p>`,
    cam: { target: [ST.arc + 1.5, 1.8, 0], az: -8, el: 5, dist: 21 }, lit: 'arcChords', scene: 'arc', look: {},
    fig: "弦逐渐逼近曲线",
  },
];

// ---------- breakdowns: the facts read the live clock (s.c) ----------
const p = M.revPhase;
const slideX = (c, a, b) => { const u = p(c).slide; return u < 0 ? null : a + u * (b - a); };
export const PLATES = {
  avgCurve: { text: "被平均的函数,以及它在 [0, 3] 上方的面积 7.5。", facts: () => [['f(x)', "x²/2 + 1"], ["∫₀³ f dx", f(M.AV.int)], ["b − a", '3']] },
  avgSamples: { text: "在 n 个等长小段的中点处对 f 取样。它们的平均值为 (1/n)Σf(xᵢ) = (1/(b − a))Σf(xᵢ)Δx:即除以宽度的黎曼和。", facts: s => { const n = M.avgN(s.c); return [['n', `${n}`], ["Δx", f(3 / n, 4)], ["样本均值", f(M.sampleMean(n), 4)]]; } },
  avgLevel: { text: "红线是样本的平均值;它趋近于平均值 2.5。圆点是 f 取到该值的位置,x = c。", facts: s => [["当前均值", f(M.sampleMean(M.avgN(s.c)), 4)], ['f_avg', f(M.AV.avg)], ['c', `√3 ≈ ${f(M.AV.c)}`]] },
  vGraph: { text: "v(t) = t² − 4t + 3:在 t = 1 之前和 t = 3 之后为正(向前运动),在两者之间为负。", facts: s => { const t = M.pvTime(s.c); return [['t', f(t, 2)], ['v(t)', `${f(M.pv(t))} m/s`], ['a(t) = v′(t)', `${f(M.pa(t))} m/s²`]]; } },
  vArea: { text: "轴上方的面积表示向前运动,轴下方的表示向后运动。带符号相加得到位移;全部按正值相加得到路程。", facts: s => { const t = M.pvTime(s.c); return [["∫₀ᵗ v dt", `${f(M.px(t) - M.px(0))} m`], ["∫₀ᵗ |v| dt", `${f(M.pdist(t))} m`]]; } },
  particle: { text: "质点的位置等于 x(0) 加上到目前为止的带符号面积。它在 v = 0 处转向。", facts: s => { const t = M.pvTime(s.c); return [['x(t)', `${f(M.px(t))} m`], ['direction', M.pv(t) > 1e-9 ? 'forward' : M.pv(t) < -1e-9 ? 'backward' : 'turning']]; } },
  rates: { text: "两个速率,单位为升每分钟。它们相交处(t = 4),水量由上升转为下降。", facts: s => { const t = M.tkTime(s.c); return [['t', `${f(t, 2)} min`], ['R(t)', `${f(M.tR(t))} L/min`], ['D(t)', `${f(M.tD(t))} L/min`]]; } },
  net: { text: "两曲线之间的面积是水量的净变化:R > D 处为蓝色(增加),D > R 处为红色(减少)。", facts: s => { const t = M.tkTime(s.c); return [["∫₀ᵗ (R − D) ds", `${f(M.tA(t) - M.TK.A0)} L`]]; } },
  tank: { text: "水量 = 初始水量 + 净变化。在 t = 4 时最满,此处 R − D 由正变负。", facts: s => { const t = M.tkTime(s.c); return [['A(t)', `${f(M.tA(t), 2)} L`], ["A′(t) = R − D", `${f(M.tR(t) - M.tD(t))} L/min`], ['max', `t = 4 时为 ${f(M.TK_MAX, 2)} L`]]; } },
  axCurves: { text: "上方曲线 y = 4x − x²,下方曲线 y = x²。它们在 x = 0 和 x = 2 处相交,这就是积分上下限。", facts: () => [['meet', "x = 0, 2"], ["上 − 下", "4x − 2x²"]] },
  axRegion: { text: "到目前为止的面积是 上方 − 下方 从 0 到 x 的积分。", facts: s => { const x = M.axX(s.c); return [['x', f(x)], ["目前的面积", f(2 * x * x - 2 / 3 * x ** 3)], ['whole', `8/3 ≈ ${f(M.AX.area)}`]]; } },
  axStrip: { text: "一条竖直细条:高为 上方 − 下方,宽为 dx。它的面积是 (f − g) dx。", facts: s => { const x = M.axX(s.c); return [['x', f(x)], ['height', f(M.AX.f(x) - M.AX.g(x))]]; } },
  ayCurves: { text: "x = y² 开口向右;在 y = −1 与 y = 2 之间,直线 x = y + 2 在它的右侧。", facts: () => [['meet', '(1, −1), (4, 2)'], ["右 − 左", "y + 2 − y²"]] },
  ayRegion: { text: "按 y 积分,一个积分就够了。按 x 积分,需要两个,在 x = 1 处分开。", facts: s => { const y = M.ayY(s.c), F = u => u * u / 2 + 2 * u - u ** 3 / 3; return [['y', f(y)], ["目前的面积", f(F(y) - F(-1))], ['whole', '9/2']]; } },
  ayStrip: { text: "一条水平细条:长为 右侧 − 左侧,厚为 dy。", facts: s => { const y = M.ayY(s.c); return [['y', f(y)], ['length', f(M.AY.right(y) - M.AY.left(y))]]; } },
  mCurves: { text: "f(x) = x³ − 3x 与 g(x) = x 相交三次:x = −2, 0, 2。", facts: () => [["f − g", "x³ − 4x"], ['crossings', '−2, 0, 2']] },
  mRegions: { text: "红色:f 在上方。蓝色:g 在上方。f − g 的带符号积分把蓝色算作负,所以两者相互抵消。", facts: s => { const x = M.mxX(s.c); return [['x', f(x)], ["目前的 ∫(f − g) dx", f(M.mxSigned(x))], ["目前的 ∫|f − g| dx", f(M.mxAbs(x))]]; } },
  mStrip: { text: "细条总是从较低的曲线延伸到较高的曲线,无论哪条在上。", facts: s => { const x = M.mxX(s.c); return [['x', f(x)], ["在上方", M.MX.f(x) > M.MX.g(x) ? 'f' : 'g'], ["|f − g|", f(Math.abs(M.MX.f(x) - M.MX.g(x)))]]; } },
  sqBase: { text: "底面在地面上:是 y = 2 − x²/2 与 x 轴之间的区域。它在 x 处的宽度就是该处正方形的边长。", facts: () => [['s(x)', "2 − x²/2"], ['from', "x = −2 到 2"]] },
  sqSlabs: { text: "厚度为 dx、体积为 s² dx 的薄片。取极限时,它们的和就是积分。", facts: () => [["已显示的薄板", `${M.CS.n}`], ["V = ∫ s² dx", `128/15 ≈ ${f(M.CS.square)}`]] },
  sqSlice: { text: "x 处的截面:边长为 s(x) 的正方形。", facts: s => { const x = M.csX(s.c), q = M.CS.s(x); return [['x', f(x)], ['s(x)', f(q)], ["A(x) = s²", f(q * q)]]; } },
  triSolid: { text: "立在底面上的等边三角形:面积 (√3/4)s²。", facts: () => [['V', f(M.CS.tri)]] },
  semiSolid: { text: "立在底面上的半圆,直径为 s:半径 s/2,面积 (π/8)s²。", facts: () => [['V', `16π/15 ≈ ${f(M.CS.semi)}`]] },
  triSlice: { text: "在同一个 x 处有相同的宽度 s(x),上面是两种不同的形状。", facts: s => { const x = M.csX(s.c), q = M.CS.s(x); return [['s(x)', f(q)], ['triangle', f(Math.sqrt(3) / 4 * q * q)], ['semicircle', f(Math.PI / 8 * q * q)]]; } },
  dxSolid: { text: "区域绕 x 轴旋转一整圈。它的体积是 π∫R² dx,其中 R = √x。", facts: () => [['V', `8π ≈ ${f(M.DX.vol)}`]] },
  dxRegion: { text: "y = √x 在 0 到 4 之间之下的区域。它的整个长度都紧贴转轴,所以切片是完整的圆盘。", facts: () => [['area', `16/3 ≈ ${f(16 / 3)}`]] },
  dxDisc: { text: "x 处的圆盘:半径 √x,面积 πx,体积 πx dx。", facts: s => { const x = slideX(s.c, 0.06, 3.94); return x === null ? [['disc', "等待旋转完成"]] : [['x', f(x)], ["R = √x", f(Math.sqrt(x))], ['πR²', f(Math.PI * x)]]; } },
  dvSolid: { text: "区域绕直线 x = 4 旋转。垂直于它的切片是水平的,所以按 y 积分。", facts: () => [['V', `256π/15 ≈ ${f(M.DV.vol)}`]] },
  dvRegion: { text: "同一区域,在 y = √x 之下。用 y 表示,它从 x = y² 延伸到 x = 4。", facts: () => [['y', "0 到 2"]] },
  dvDisc: { text: "高度 y 处的水平圆盘:其半径是转轴 x = 4 到曲线 x = y² 的距离。", facts: s => { const y = slideX(s.c, 0.05, 1.95); return y === null ? [['disc', "等待旋转完成"]] : [['y', f(y)], ["R = 4 − y²", f(4 - y * y)], ['πR²', f(Math.PI * (4 - y * y) ** 2)]]; } },
  wxSolid: { text: "√x 与 x/2 之间的区域绕 x 轴旋转:一个挖去了圆锥的碗。", facts: () => [['V', `8π/3 ≈ ${f(M.WX.vol)}`], ["不是 π∫(R − r)²", f(M.WX.minusSquared)]] },
  wxRegion: { text: "在 y = √x(离转轴较远)与 y = x/2(较近)之间。它们在 x = 0 和 x = 4 处相交。", facts: () => [['area', `4/3 ≈ ${f(4 / 3)}`]] },
  wxWasher: { text: "x 处的垫圈:外半径 √x,内半径 x/2。面积 π(R² − r²)。", facts: s => { const x = slideX(s.c, 0.15, 3.85); return x === null ? [['washer', "等待旋转完成"]] : [['x', f(x)], ["R, r", `${f(Math.sqrt(x))}, ${f(x / 2)}`], ["π(R² − r²)", f(Math.PI * (x - x * x / 4))]]; } },
  woSolid: { text: "同一区域绕 y = −1(红线)旋转。两个半径都从这条线量起。", facts: () => [['V', `16π/3 ≈ ${f(M.WO.vol)}`]] },
  woRegion: { text: "与上一页是同一区域;只是转轴移动了。", facts: () => [['axis', "y = −1"]] },
  woWasher: { text: "x 处的垫圈:外半径 √x + 1,内半径 x/2 + 1。", facts: s => { const x = slideX(s.c, 0.15, 3.85); return x === null ? [['washer', "等待旋转完成"]] : [['x', f(x)], ["R, r", `${f(Math.sqrt(x) + 1)}, ${f(x / 2 + 1)}`], ["π(R² − r²)", f(Math.PI * ((Math.sqrt(x) + 1) ** 2 - (x / 2 + 1) ** 2))]]; } },
  arcCurve: { text: "y = (2/3)x^(3/2),所以 dy/dx = √x,且 √(1 + (dy/dx)²) = √(1 + x)。", facts: () => [['L', `14/3 ≈ ${f(M.AL.len)}`]] },
  arcChords: { text: "等间距各点之间的 n 条弦。每条都比它所对的弧短,所以总和也更短,并且逐渐增大趋向 14/3。", facts: s => { const n = M.alN(s.c); return [['n', `${n}`], ['chords', f(M.chordLen(n), 4)], ['curve', f(M.AL.len, 4)]]; } },
  arcParticle: { text: "x = t,y = (2/3)t^(3/2)。它的速率是 √(x′² + y′²) = √(1 + t);到目前为止的路程是它的积分。", facts: s => { const t = M.alT(s.c); return [['t', f(t, 2)], ['speed', f(Math.sqrt(1 + t))], ['distance', f(M.alDist(t))]]; } },
};
