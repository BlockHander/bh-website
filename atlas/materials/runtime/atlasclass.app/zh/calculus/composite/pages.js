// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex(s), ti = s => tex.inline(s);
const G = M.GEAR;
// worked numbers
const U0 = M.g(M.X0), GP0 = M.gp(M.X0), FP0 = M.fp(U0), HP0 = M.hp(M.X0);
const CS0 = M.circSlope(...M.P0), CY0 = M.circY2(...M.P0);
const FS0 = M.folSlope(...M.FOL_P);
const DINV = 1 / M.invp(M.IA);
const S06 = M.asinp(M.TX), T06 = M.atanp(M.TX);
const QP2 = M.qp(M.SX);
const sd = n => M.sd(n, M.HX);

export const PAGES = [
  {
    kicker: "第 3 章", title: "复合函数、隐函数与反函数", sub: "链式法则及相关法则",
    body: `
      <p class="lede">大多数函数都是把一个函数代入另一个函数构成的。它们的导数来自同一条法则:变化率沿着链条相乘。</p>
      <p>大齿轮转一圈,中间轴上的小齿轮转 ${M.DU_DX} 圈;这根轴每转一圈,最后一个齿轮转 ${M.DY_DU} 圈。所以最后一个齿轮的转速是第一个的 ${M.DU_DX} × ${M.DY_DU} = ${M.DY_DX} 倍。</p>
      <p>这就是<b>链式法则</b>。本章其余部分用它来对根本不是函数的曲线求导(<b>隐函数求导</b>),在没有公式的情况下求<b>反函数</b>的斜率,以及求导数的导数。</p>`,
    cam: { target: [ST.gears - 0.95, -0.35, 0], az: 24, el: 16, dist: 19 }, lit: 'gearX', look: {}, scene: 'gears',
    fig: "齿轮组:转速相乘",
  },
  {
    kicker: '3.1', title: "链式法则", sub: "变化率相乘",
    body: `
      <p class="lede">如果 <i>y</i> 依赖于 <i>u</i>,而 <i>u</i> 依赖于 <i>x</i>,那么 <i>y</i> 随 <i>x</i> 的变化率等于这两个变化率的乘积。</p>
      <p>数一数齿数。<i>x</i> 齿轮的 ${G.Nx} 个齿推动 ${G.Nu} 齿小齿轮的 ${G.Nx} 个齿,所以 <i>du</i>/<i>dx</i> = ${G.Nx}/${G.Nu} = ${M.DU_DX}。<i>u</i> 轴上的 ${G.Nu2} 齿齿轮带动 ${G.Ny} 齿的 <i>y</i> 齿轮:<i>dy</i>/<i>du</i> = ${M.DY_DU}。</p>
      <div class="eq">${t(String.raw`\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx} = ${M.DY_DU}\cdot ${M.DU_DX} = ${M.DY_DX}`)}</div>
      <p>用函数记号,对于 <i>y</i> = <i>f</i>(<i>g</i>(<i>x</i>)):</p>
      <div class="eq">${t(String.raw`\frac{d}{dx}\,f\big(g(x)\big) = f'\big(g(x)\big)\cdot g'(x)`)}</div>
      <p>外层函数的导数,<b>在内层函数的值处取值</b>,再乘以内层函数的导数。例如 ${ti(String.raw`\frac{d}{dx}(x^2+1)^{5} = 5(x^2+1)^4\cdot 2x`)}。</p>
      <p>齿轮以恒定速率转动;大多数链条并非如此。法则在每一时刻依然成立,每个变化率都取链条在该时刻所处的位置。</p>`,
    cam: { target: [ST.gears - 0.95, -0.4, 0], az: -8, el: 6, dist: 20 }, lit: 'gearU', look: {}, scene: 'gears',
    fig: "du/dx = 3,dy/du = 2,dy/dx = 6",
  },
  {
    kicker: '3.2', title: "图像上的链式法则", sub: "由两个斜率得到一个斜率",
    body: `
      <p class="lede">对于 <i>h</i>(<i>x</i>) = sin(<i>x</i>²),内层是 <i>u</i> = <i>x</i>²,外层是 sin <i>u</i>。红点同时沿着三个图像移动。</p>
      <div class="eq">${t(String.raw`h'(x) = \cos(x^2)\cdot 2x`)}</div>
      <p>在 <i>x</i> = ${M.X0} 处:</p>
      <table class="data">
        <tr><td>内层,<i>u</i> = ${M.X0}² = ${U0}</td><td><i>g</i>′(${M.X0}) = 2(${M.X0}) = ${f(GP0)}</td></tr>
        <tr><td>外层,在 <i>u</i> = ${U0} 处</td><td><i>f</i>′(${U0}) = cos ${U0} = ${f(FP0, 3)}</td></tr>
        <tr><td>复合函数</td><td><i>h</i>′(${M.X0}) = ${f(FP0, 3)} × ${f(GP0)} = ${f(HP0, 3)}</td></tr>
      </table>
      <p>要避免两个错误:<i>f</i>′ 必须在 <i>g</i>(<i>x</i>) 处取值,而不是在 <i>x</i> 处;忘掉因子 2<i>x</i> 会得到 cos(<i>x</i>²),那是中间图像的斜率,而不是右边图像的。</p>
      <p>在 <i>x</i>² = π/2 处,中间的图像是水平的,所以右边的也是:<i>h</i> 在 <i>x</i> = √(π/2) = ${f(Math.sqrt(Math.PI / 2), 3)} 处取得峰值。</p>`,
    cam: { target: [ST.chain + 0.1, 0.25, 0], az: 0, el: 3, dist: 36 }, lit: 'comp', look: {}, scene: 'chain',
    fig: "u = x²,y = sin u,y = sin(x²)",
  },
  {
    kicker: '3.3', title: "隐函数求导", sub: "不解出 y 也能求斜率",
    body: `
      <p class="lede">圆 <i>x</i>² + <i>y</i>² = ${M.R * M.R} 不是某一个函数的图像,但它在每一点都有切线。方程两边同时对 <i>x</i> 求导,把 <i>y</i> 看作 <i>x</i> 的函数。</p>
      <div class="eq">${t(String.raw`2x + 2y\,\frac{dy}{dx} = 0 \quad\Rightarrow\quad \frac{dy}{dx} = -\frac{x}{y}`)}</div>
      <p><i>y</i>² 的导数是 2<i>y</i> · <i>dy</i>/<i>dx</i>:这是链式法则,<i>y</i> 是内层函数。然后解出 <i>dy</i>/<i>dx</i>。</p>
      <p>在 (${M.P0[0]}, ${M.P0[1]}) 处,斜率为 −${M.P0[0]}/${M.P0[1]} = ${f(CS0)},切线方程为</p>
      <div class="eq">${t(String.raw`y - ${M.P0[1]} = -\tfrac{${M.P0[0]}}{${M.P0[1]}}\,(x - ${M.P0[0]})`)}</div>
      <p>该点处半径的斜率是 ${M.P0[1]}/${M.P0[0]}:切线与它垂直,正如几何所要求的。当 <i>y</i> = 0,即在 (±${M.R}, 0) 处,公式的分母为零:那里的切线是竖直的。</p>`,
    cam: { target: [ST.circle, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'circPt', look: {}, scene: 'circle',
    fig: "x² + y² = 25",
  },
  {
    kicker: '3.4', title: "一条无法用公式解出的曲线", sub: "笛卡尔叶形线",
    body: `
      <p class="lede">曲线 <i>x</i>³ + <i>y</i>³ = ${M.FOL.k}<i>xy</i> 自身绕成一个环。解出 <i>y</i> 没有希望,但隐函数求导却很常规。</p>
      <div class="eq">${t(String.raw`3x^2 + 3y^2\,y' = 6y + 6x\,y'`)}</div>
      <p>对 6<i>xy</i> 用乘积法则,得到两项。把含 <i>y</i>′ 的项集中到一边并提取公因式:</p>
      <div class="eq">${t(String.raw`y' = \frac{2y - x^2}{y^2 - 2x}`)}</div>
      <p>在 (${M.FOL_P[0]}, ${M.FOL_P[1]}) 处,该点在曲线上,因为 27 + 27 = 54:<i>y</i>′ = (6 − 9)/(9 − 6) = ${f(FS0, 0)},所以切线为 <i>y</i> = −<i>x</i> + 6。</p>
      <p>当分子为零而分母不为零时,切线是<b>水平</b>的:2<i>y</i> = <i>x</i>²,在 (${f(M.FOL_H[0])}, ${f(M.FOL_H[1])}) 处。当分母为零时,切线是<b>竖直</b>的:(${f(M.FOL_V[0])}, ${f(M.FOL_V[1])})。在原点处分子分母都为零,曲线与自身相交。</p>`,
    cam: { target: [ST.folium + 0.25, 0.25, 0], az: 0, el: 4, dist: 27 }, lit: 'folPt', look: {}, scene: 'folium',
    fig: "x³ + y³ = 6xy",
  },
  {
    kicker: '3.5', title: "反函数的导数", sub: "纵向增量与横向增量互换",
    body: `
      <p class="lede"><i>f</i>⁻¹ 的图像是 <i>f</i> 的图像关于直线 <i>y</i> = <i>x</i> 的对称图形。对称使每一段纵向增量与横向增量互换,所以斜率变成其倒数。</p>
      <p>若 <i>f</i>(<i>a</i>) = <i>b</i>,则</p>
      <div class="eq">${t(String.raw`\big(f^{-1}\big)'(b) = \frac{1}{f'(a)} = \frac{1}{f'\big(f^{-1}(b)\big)}`)}</div>
      <p>对 <i>f</i>(<i>x</i>) = <i>x</i>³ + <i>x</i>,在不知道 <i>f</i>⁻¹ 表达式的情况下求 (<i>f</i>⁻¹)′(${M.IB}):</p>
      <table class="data">
        <tr><td>1. 哪个 <i>a</i> 使 <i>f</i>(<i>a</i>) = ${M.IB}?</td><td><i>a</i> = ${M.IA}</td></tr>
        <tr><td>2. <i>f</i> 在该处的斜率</td><td><i>f</i>′(${M.IA}) = 3(${M.IA})² + 1 = ${M.invp(M.IA)}</td></tr>
        <tr><td>3. 取倒数</td><td>(<i>f</i>⁻¹)′(${M.IB}) = 1/${M.invp(M.IA)} = ${f(DINV)}</td></tr>
      </table>
      <p>陷阱是写成 1/<i>f</i>′(${M.IB}) = 1/${M.invp(M.IB)}:<i>f</i>′ 应在 ${M.IA} 处取值,那是对称后落在 (${M.IB}, ${M.IA}) 的那个点。当 <i>f</i>′(<i>a</i>) = 0 时,<i>f</i>⁻¹ 有竖直切线。</p>`,
    cam: { target: [ST.inverse + 0.85, 0.85, 0.3], az: -24, el: 18, dist: 25 }, lit: 'flip', look: {}, scene: 'inverse',
    fig: "f(x) = x³ + x,沿 y = x 翻折",
  },
  {
    kicker: '3.6', title: "反三角函数", sub: "由三角形得到斜率",
    body: `
      <p class="lede">设 <i>y</i> = arcsin <i>x</i>,即 sin <i>y</i> = <i>x</i>,且 −π/2 ≤ <i>y</i> ≤ π/2。隐函数求导,得 cos <i>y</i> · <i>dy</i>/<i>dx</i> = 1:</p>
      <div class="eq">${t(String.raw`\frac{dy}{dx} = \frac{1}{\cos y} = \frac{1}{\sqrt{1-x^2}}`)}</div>
      <p>借助直角三角形可把 cos <i>y</i> 化回 <i>x</i>:斜边为 1,对边为 <i>x</i>,邻边为 √(1 − <i>x</i>²),因为 |<i>y</i>| ≤ π/2,所以取正值。同样的步骤可得其他几个:</p>
      <table class="data">
        <tr><th>函数</th><th>导数</th><th>在 <i>x</i> = ${M.TX} 处</th></tr>
        <tr><td>arcsin <i>x</i></td><td>${ti(String.raw`\frac{1}{\sqrt{1-x^2}}`)}</td><td>1/${f(Math.sqrt(1 - M.TX ** 2), 1)} = ${f(S06)}</td></tr>
        <tr><td>arccos <i>x</i></td><td>${ti(String.raw`-\frac{1}{\sqrt{1-x^2}}`)}</td><td>${f(-S06)}</td></tr>
        <tr><td>arctan <i>x</i></td><td>${ti(String.raw`\frac{1}{1+x^2}`)}</td><td>1/${f(1 + M.TX ** 2)} = ${f(T06, 3)}</td></tr>
      </table>
      <p>若有内层函数,再加上链式法则:${ti(String.raw`\frac{d}{dx}\arctan(3x) = \frac{3}{1+9x^2}`)}。</p>`,
    cam: { target: [ST.trig + 0.3, 0, 0], az: 0, el: 4, dist: 27 }, lit: 'arcsin', look: {}, scene: 'trig',
    fig: "arcsin x 与 arctan x",
  },
  {
    kicker: '3.7', title: "选择求导方法", sub: "先看最外层的运算",
    body: `
      <p class="lede">求导之前,先问:计算这个函数的值时,<b>最后一步</b>运算是什么?它决定先用哪条法则。</p>
      <table class="data">
        <tr><th>函数是</th><th>使用</th></tr>
        <tr><td>乘积 <i>uv</i></td><td>乘积法则</td></tr>
        <tr><td>商 <i>u</i>/<i>v</i></td><td>商法则</td></tr>
        <tr><td>复合函数</td><td>链式法则</td></tr>
      </table>
      <p>常常有两种方法可用。对 <i>q</i>(<i>x</i>) = <i>x</i>/(<i>x</i>² + 1):可用商法则,或对 <i>x</i>(<i>x</i>² + 1)<sup>−1</sup> 用乘积法则:</p>
      <div class="eq">${t(String.raw`q'(x) = \frac{(x^2+1) - 2x^2}{(x^2+1)^2}`)}</div>
      <div class="eq">${t(String.raw`q'(x) = \frac{1}{x^2+1} - \frac{2x^2}{(x^2+1)^2}`)}</div>
      <p>两者都化简为 (1 − <i>x</i>²)/(<i>x</i>² + 1)²,所以 <i>q</i>′(${M.SX}) = −3/25 = ${f(QP2)}。蓝色的 <i>q</i>′ 是红色切线的斜率:在 ±1 处为零,<i>q</i> 在那里发生转折。</p>`,
    cam: { target: [ST.select, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'q', look: {}, scene: 'select',
    fig: 'q(x) = x/(x² + 1) and q′(x)',
  },
  {
    kicker: '3.8', title: "高阶导数", sub: "导数的导数",
    body: `
      <p class="lede">导数 <i>f</i>′ 也有自己的导数:<i>f</i>″,即<b>二阶导数</b>,也写作 <i>d</i>²<i>y</i>/<i>dx</i>²。它衡量斜率变化的快慢。</p>
      <p>对 <i>f</i>(<i>x</i>) = sin 2<i>x</i>,每一步都用链式法则,并多出一个因子 ${M.W}:</p>
      <div class="eq">${t(String.raw`f' = 2\cos 2x,\quad f'' = -4\sin 2x`)}</div>
      <div class="eq">${t(String.raw`f''' = -8\cos 2x,\quad f^{(4)} = 16\sin 2x`)}</div>
      <p>所以 <i>f</i>″ = −4<i>f</i>,并且每四步重复一次。在 <i>x</i> = π/12 处,此时 2<i>x</i> = π/6:</p>
      <table class="data">
        <tr><td><i>f</i> = sin(π/6) = ${f(sd(0), 3)}</td><td><i>f</i>′ = 2 cos(π/6) = ${f(sd(1), 3)}</td></tr>
        <tr><td><i>f</i>″ = −4 sin(π/6) = ${f(sd(2), 3)}</td><td><i>f</i>‴ = −8 cos(π/6) = ${f(sd(3), 3)}</td></tr>
      </table>
      <p>在每一张曲面上,切线的斜率就是下一张曲面上的高度。</p>`,
    cam: { target: [ST.high + 0.3, 0.2, -0.9], az: -14, el: 7, dist: 35 }, lit: 'high1', look: {}, scene: 'high',
    fig: "sin 2x 及其两次求导",
  },
  {
    kicker: '3.9', title: "隐函数的二阶导数", sub: "对斜率再求一次导",
    body: `
      <p class="lede">对于这个圆,<i>dy</i>/<i>dx</i> = −<i>x</i>/<i>y</i>。用商法则再求导,别忘了 <i>y</i> 依赖于 <i>x</i>:</p>
      <div class="eq">${t(String.raw`\frac{d^2y}{dx^2} = -\frac{y - x\,y'}{y^2}`)}</div>
      <p>代入 <i>y</i>′ = −<i>x</i>/<i>y</i>,分子分母同乘 <i>y</i>,并利用 <i>x</i>² + <i>y</i>² = ${M.R * M.R}:</p>
      <div class="eq">${t(String.raw`\frac{d^2y}{dx^2} = -\frac{x^2+y^2}{y^3} = -\frac{${M.R * M.R}}{y^3}`)}</div>
      <p>在 (${M.P0[0]}, ${M.P0[1]}) 处:<i>d</i>²<i>y</i>/<i>dx</i>² = −${M.R * M.R}/${M.P0[1] ** 3} = ${f(CY0, 3)}。为负:图像下凹(凸向上)。</p>
      <p>符号只取决于 <i>y</i>:上半圆(红色)下凹,下半圆(蓝色)上凹。黑色抛物线在该点与圆的函数值、斜率和二阶导数都相同,所以紧贴着圆;在两侧附近,<i>y</i> → 0,<i>y</i>″ 无限增大,抛物线变窄。</p>`,
    cam: { target: [ST.circle, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'fit', look: { conc: 1 }, scene: 'circle',
    fig: "x² + y² = 25 的凹凸性",
  },
];

// ---------- click a thing: what it is, and its live numbers ----------
const gearState = s => { const n = M.turns(s.c); return [n, n * M.DU_DX, n * M.DY_DX]; };
const circ = s => { const a = M.circAngle(s.c); return [M.R * Math.cos(a), M.R * Math.sin(a)]; };
const run = 0.5, rise = run * M.invp(M.IA);   // the slope triangle drawn on f (world.js)
const slopeTxt = v => Math.abs(v) > 200 ? 'vertical' : f(v, 3);
export const PLATES = {
  gearX: { text: `
输入。它有 ${G.Nx} 个齿;每转一圈,会有 ${G.Nx} 个齿经过与下一个齿轮的啮合点。`,
    facts: s => [["x 已转的圈数", f(gearState(s)[0])], ['teeth', `${G.Nx}`]] },
  gearU: { text: `
两个齿轮装在同一根轴上,所以一起转动。这个 ${G.Nu} 齿的小齿轮转速是 x 齿轮的 ${G.Nx}/${G.Nu} = ${M.DU_DX} 倍;${G.Nu2} 齿的齿轮再把这个转动传递出去。`,
    facts: s => [["u 已转的圈数", f(gearState(s)[1])], ['du/dx', `${G.Nx}/${G.Nu} = ${M.DU_DX}`]] },
  gearY: { text: `
输出。u 轴每转一圈,推动其 ${G.Ny} 个齿中的 ${G.Nu2} 个:转 ${M.DY_DU} 圈。相对于 x 齿轮:${M.DY_DU} × ${M.DU_DX} = ${M.DY_DX}。`,
    facts: s => [["y 已转的圈数", f(gearState(s)[2])], ['dy/du', `${M.DY_DU}`], ["dy/dx = dy/du · du/dx", `${M.DY_DX}`]] },
  inner: { text: "\n内层函数 u = x²。它的切线斜率 g′(x) = 2x,表示 x 变化时 u 变化的快慢。",
    facts: s => { const x = M.chainX(s.c); return [['x', f(x, 3)], ["u = x²", f(M.g(x), 3)], ["g′(x) = 2x", f(M.gp(x), 3)]]; } },
  outer: { text: "\n外层函数 y = sin u。它的斜率要在 u = g(x) 处读取,而不是在 x 处:这里的点位于 u 的当前值。",
    facts: s => { const x = M.chainX(s.c), u = M.g(x); return [['u', f(u, 3)], ["y = sin u", f(M.f(u), 3)], ["f′(u) = cos u", f(M.fp(u), 3)]]; } },
  comp: { text: "\n复合函数 h(x) = sin(x²)。它的斜率是另外两个斜率的乘积:外层在 u 处的斜率,乘以内层在 x 处的斜率。",
    facts: s => { const x = M.chainX(s.c), u = M.g(x); return [['x', f(x, 3)], ["f′(g(x)) · g′(x)", `${f(M.fp(u), 3)} × ${f(M.gp(x), 3)}`], ['h′(x)', f(M.hp(x), 3)]]; } },
  circle: { text: `
x² + y² = ${M.R * M.R}:每个点到原点的距离都是 ${M.R}。它不满足竖直线检验,所以它是两个函数 y = ±√(25 − x²),但隐函数求导可以一次处理两者。`,
    facts: () => [['radius', `${M.R}`], ['dy/dx', '−x/y'], ['d²y/dx²', '−25/y³']] },
  halves: { text: "\nd²y/dx² = −25/y³ 的符号与 y 的符号相反:上半部分为负(下凹),下半部分为正(上凹)。",
    facts: s => { const [, y] = circ(s); return [["当前的 y", f(y, 3)], ['d²y/dx²', Math.abs(y) < 0.05 ? 'undefined' : f(-25 / y ** 3, 3)], ['concave', y > 0 ? 'down' : 'up']]; } },
  circPt: { text: "\n点沿圆运动。它的切线斜率是 −x/y,是半径斜率 y/x 的负倒数:切线与半径垂直。",
    facts: s => { const [x, y] = circ(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ["半径的斜率 y/x", slopeTxt(y / x)], ["dy/dx = −x/y", slopeTxt(-x / y)]]; } },
  fit: { text: "\n一条抛物线,在该点与圆有相同的函数值、斜率和二阶导数。y″ 较大处抛物线较窄;它无法沿着圆的两侧继续贴合。",
    facts: s => { const [x, y] = circ(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ['y′', slopeTxt(-x / y)], ["y″ = −25/y³", Math.abs(y) < 0.05 ? 'undefined' : f(-25 / y ** 3, 3)]]; } },
  folium: { text: `
x³ + y³ = 6xy。第一象限里有一个环,另有两条趋近直线 x + y = −2 的分支。它不满足竖直线检验,也没有简洁的 y = …;除原点外,隐函数斜率处处适用。`,
    facts: () => [['dy/dx', "(2y − x²)/(y² − 2x)"], ['asymptote', "x + y = −2"]] },
  folFlat: { text: "\n水平切线:斜率的分子 2y − x² 为零。竖直切线:其分母 y² − 2x 为零。两种情况下,点还必须在曲线上。",
    facts: () => [["水平切线位于", `(${f(M.FOL_H[0], 3)}, ${f(M.FOL_H[1], 3)})`], ["竖直切线位于", `(${f(M.FOL_V[0], 3)}, ${f(M.FOL_V[1], 3)})`]] },
  folPt: { text: "\n点沿环运动。它的切线斜率由隐函数公式在其 x 和 y 处得出;不需要 y = … 的方程。",
    facts: s => { const [x, y] = M.folAt(Math.tan(M.folTheta(s.c))); return [["(x, y)", `(${f(x)}, ${f(y)})`], ["2y − x²", f(2 * y - x * x, 3)], ["y² − 2x", f(y * y - 2 * x, 3)], ['dy/dx', slopeTxt(M.folSlope(x, y))]]; } },
  fcurve: { text: `
f(x) = x³ + x,始终递增(f′ = 3x² + 1 > 0),所以它有反函数。在 (${M.IA}, ${M.IB}) 处,它的切线斜率为 ${M.invp(M.IA)}。`,
    facts: () => [['f(1)', `${M.IB}`], ['f′(1)', `${M.invp(M.IA)}`]] },
  ginv: { text: `
反函数。它经过 (${M.IB}, ${M.IA}),它在该点的切线斜率为 1/${M.invp(M.IA)}。`,
    facts: () => [['f⁻¹(2)', `${M.IA}`], ['(f⁻¹)′(2)', `1/${M.invp(M.IA)} = ${f(DINV)}`], ['f⁻¹(0.5)', f(M.finv(0.5), 3)]] },
  mirror: { text: "\n关于 y = x 作对称,会把每个点 (x, y) 变为 (y, x)。绕这条直线转半圈,先转出页面再转回来,恰好能做到这一点。",
    facts: () => [["(a, b) 变为", "(b, a)"], ["斜率 m 变为", '1/m']] },
  flip: { text: `
f 的一个副本及其斜率三角形(横向 ${f(run)},纵向 ${f(rise)})绕 y = x 转动,落在 f⁻¹ 上。横向变成纵向:斜率 ${M.invp(M.IA)} 变成 1/${M.invp(M.IA)}。`,
    facts: s => [['turned', `${(M.flip(s.c) * 180 / Math.PI).toFixed(0)}°`], ["之前:纵增量/横增量", `${f(rise)}/${f(run)} = ${M.invp(M.IA)}`], ["之后:纵增量/横增量", `${f(run)}/${f(rise)} = ${f(DINV)}`]] },
  arcsin: { text: "\ny = arcsin x,定义在 [−1, 1] 上,值域为 [−π/2, π/2]。它的斜率始终不小于 1,并在两端无限增大,那里的切线是竖直的。",
    facts: s => { const x = M.trigX(s.c); return [['x', f(x, 3)], ["arcsin x", f(M.asin(x), 3)], ["1/√(1 − x²)", f(M.asinp(x), 3)]]; } },
  arctan: { text: "\ny = arctan x,对每个 x 都有定义,值在 −π/2 与 π/2 之间。它的斜率 1/(1 + x²) 在 x = 0 处最大,为 1。",
    facts: s => { const x = M.trigX(s.c); return [['x', f(x, 3)], ["arctan x", f(M.atan(x), 3)], ["1/(1 + x²)", f(M.atanp(x), 3)]]; } },
  triangle: { text: "\n角 y 满足 sin y = x:对边 x 比斜边 1。由勾股定理得第三边,所以 cos y = √(1 − x²),dy/dx = 1/cos y。",
    facts: s => { const x = M.trigX(s.c), y = M.asin(x); return [["y = arcsin x", `${f(y, 3)} rad`], ["对边 = x", f(x, 3)], ["邻边 = cos y", f(Math.cos(y), 3)]]; } },
  q: { text: "\nq(x) = x/(x² + 1):一个商。商法则与对 (x² + 1)⁻¹ 用乘积法则,得到相同的导数。",
    facts: s => { const x = M.selX(s.c); return [['x', f(x, 3)], ['q(x)', f(M.q(x), 3)], ["切线的斜率", f(M.qp(x), 3)]]; } },
  qp: { text: "\nq′(x) = (1 − x²)/(x² + 1)²。它在每个 x 处的高度等于 q 在该处的斜率:在 −1 与 1 之间为正,q 在那里上升。",
    facts: s => { const x = M.selX(s.c); return [['x', f(x, 3)], ['q′(x)', f(M.qp(x), 3)], ["q 是", M.qp(x) > 0 ? 'increasing' : 'decreasing']]; } },
  high0: { text: "\nf(x) = sin 2x。它的切线斜率就是中间那张曲面的高度。",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f(x)', f(M.sd(0, x), 3)], ['slope', f(M.sd(1, x), 3)]]; } },
  high1: { text: "\nf′(x) = 2 cos 2x:链式法则带出了因子 2。它的斜率就是后面那张曲面的高度。",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f′(x)', f(M.sd(1, x), 3)], ["斜率 = f″(x)", f(M.sd(2, x), 3)]]; } },
  high2: { text: "\nf″(x) = −4 sin 2x = −4 f(x):f 为正的地方斜率在下降(下凹),反之亦然。",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f″(x)', f(M.sd(2, x), 3)], ["−4 f(x)", f(-4 * M.sd(0, x), 3)]]; } },
};
