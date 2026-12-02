// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const T10 = M.COFFEE.at, TAB = M.TAB;
const vAt = [0, 1, 2, 3, 4];

export const PAGES = [
  {
    kicker: "第 4 章", title: "导数的应用情境", sub: "有实际意义的变化率",
    body: `
      <p class="lede">导数就是变化率:一个量随另一个量变化得有多快。在实际情境中,它有单位和正负号,并且能回答问题。</p>
      <p>水以每分钟 ${f(M.CONE.q, 1)} m³ 的恒定速率注入这个圆锥,但水位却升得越来越慢。在深度为 ${M.CONE.at} m 时,水位每分钟上升 ${f(M.CONE_DH, 3)} m;导数准确地说明了它升得多快,以及为什么会变慢。</p>
      <p>本章把导数理解为运动粒子的速度,以及冷却、增长和注水的速率。它把一起变化的各个变化率联系起来(<b>相关变化率</b>),用切线估算函数值(<b>线性化</b>),并用导数求 0/0 和 ∞/∞ 型的极限(<b>洛必达法则</b>)。</p>`,
    cam: { target: [180, 3.2, 0], az: 24, el: 18, dist: 25 }, lit: 'water', look: {}, scene: 'cone',
    fig: "给圆锥形水箱注水",
  },
  {
    kicker: '4.1', title: "情境中的导数", sub: "单位与符号",
    body: `
      <p class="lede">如果 <i>y</i> = <i>f</i>(<i>x</i>),那么 <i>f</i> ′(<i>x</i>) 就是 <i>y</i> 关于 <i>x</i> 的变化率。它的单位是每单位 <i>x</i> 对应的 <i>y</i> 的单位;它的正负号说明 <i>y</i> 是在上升还是下降。</p>
      <p>倒出时 ${M.COFFEE.T0} °C 的咖啡在 ${M.COFFEE.room} °C 的房间里冷却:${tex.inline(String.raw`T(t) = 20 + 70e^{-0.08t}`)},<i>t</i> 以分钟计。红色切线的斜率是</p>
      <div class="eq">${tex(String.raw`T'(t) = -5.6e^{-0.08t}`)}</div>
      <div class="eq">${tex(String.raw`T'(${T10}) = ${f(M.DT_AT)}\ {}^\circ\text{C/min}`)}</div>
      <p><b>含义:</b>在 <i>t</i> = ${T10} 分钟时,咖啡的温度正以每分钟 ${f(-M.DT_AT)} °C 的速率<i>下降</i>。完整的回答要说明是哪个量、哪一时刻、变化方向和单位。</p>
      <p>这并不是说咖啡在最初 ${T10} 分钟里降低了 ${f(-M.DT_AT)} °C:那个平均变化率是 (${f(M.T_AT)} − ${M.COFFEE.T0})/${T10} = ${f(M.AVG10)} °C/min。而且由于 ${tex.inline(String.raw`T''(${T10}) = ${f(M.d2temp(T10), 3)}\ {}^\circ\text{C/min}^2 > 0`)},冷却本身正在变慢。</p>`,
    cam: { target: [0.4, 3.1, 0], az: -8, el: 6, dist: 27 }, lit: 'tangent', look: {}, scene: 'coffee',
    fig: "一杯逐渐变凉的咖啡",
  },
  {
    kicker: '4.2', title: "位置、速度、加速度", sub: "沿直线的运动",
    body: `
      <p class="lede">对于沿直线运动、位置为 <i>x</i>(<i>t</i>) 的粒子,速度是 <i>v</i> = <i>x</i>′,加速度是 <i>a</i> = <i>v</i>′ = <i>x</i>″。</p>
      <div class="eq">${tex(String.raw`x(t) = t^3 - 6t^2 + 9t`)}</div>
      <p>所以 <i>v</i> = 3<i>t</i>² − 12<i>t</i> + 9 = 3(<i>t</i> − 1)(<i>t</i> − 3),<i>a</i> = 6<i>t</i> − 12。当 <i>v</i> = 0 时粒子<b>静止</b>:在 <i>t</i> = 1 和 <i>t</i> = 3 时。只有在 <i>v</i> 变号处它才会<b>改变方向</b>,这在两处都发生。在 0 &lt; <i>t</i> &lt; 1 和 <i>t</i> &gt; 3 上它向右运动(<i>v</i> &gt; 0),在 1 &lt; <i>t</i> &lt; 3 上向左运动。直线旁边的轨迹把每一段分别画在各自的车道里。</p>
      <table class="data">
        <tr><th><i>t</i> (s)</th>${vAt.map(t => `<td>${t}</td>`).join('')}</tr>
        <tr><th><i>x</i> (m)</th>${vAt.map(t => `<td>${f(M.px(t), 0)}</td>`).join('')}</tr>
        <tr><th><i>v</i> (m/s)</th>${vAt.map(t => `<td>${f(M.pv(t), 0)}</td>`).join('')}</tr>
        <tr><th><i>a</i> (m/s²)</th>${vAt.map(t => `<td>${f(M.pa(t), 0)}</td>`).join('')}</tr>
      </table>
      <p>从 0 到 4 s,它的位移是 ${f(M.px(4), 0)} m,但它走过的路程是 ${f(M.pdist(4), 0)} m:先出去,再回来,又出去。</p>`,
    cam: { target: [28.2, 3.5, 0], az: -4, el: 11, dist: 29 }, lit: 'vGraph', look: { rest: 1 }, scene: 'part',
    fig: "质点及其图像",
  },
  {
    kicker: '4.3', title: "加速还是减速", sub: "比较 v 和 a 的符号",
    body: `
      <p class="lede">速率是 |<i>v</i>|。当 <i>v</i> 和 <i>a</i> 同号时,粒子<b>在加速</b>;当它们异号时,粒子<b>在减速</b>。</p>
      <p>仅有负的加速度并不意味着在减速:在 1 &lt; <i>t</i> &lt; 2 上两者都为负,所以粒子向左运动得越来越快。阴影带标出了它加速的区间。</p>
      <table class="data">
        <tr><th>区间</th><th><i>v</i></th><th><i>a</i></th><th>速率</th></tr>
        <tr><td>0 &lt; <i>t</i> &lt; 1</td><td>+</td><td>−</td><td>减速</td></tr>
        <tr><td>1 &lt; <i>t</i> &lt; 2</td><td>−</td><td>−</td><td>加速</td></tr>
        <tr><td>2 &lt; <i>t</i> &lt; 3</td><td>−</td><td>+</td><td>减速</td></tr>
        <tr><td>3 &lt; <i>t</i> &lt; 4</td><td>+</td><td>+</td><td>加速</td></tr>
      </table>
      <p>在 <i>t</i> = 2 时,<i>a</i> = 0,向左的速率达到峰值 ${f(-M.pv(2), 0)} m/s。在速度图像上,这条规则一眼就能看出:图像远离 <i>t</i> 轴的地方,粒子就在加速。</p>`,
    cam: { target: [34, 3.5, 0], az: 4, el: 11, dist: 30 }, lit: 'aGraph', look: { speed: 1 }, scene: 'part',
    fig: "符号相同,还是相反",
  },
  {
    kicker: '4.4', title: "其他情境中的变化率", sub: "相对于任何量",
    body: `
      <p class="lede">变化率不一定是对时间而言的。任何一个量对另一个量的导数,其单位都是每单位后者对应的前者的单位。</p>
      <p>气球的体积取决于它的半径:${tex.inline(String.raw`V = \tfrac43\pi r^3`)},体积单位为 cm³,<i>r</i> 的单位为 cm。</p>
      <div class="eq">${tex(String.raw`\frac{dV}{dr} = 4\pi r^2 = 4\pi(${M.BAL.at})^2 = 36\pi \approx ${f(M.DV_AT, 1)}`)}</div>
      <p><b>含义:</b>当半径为 ${M.BAL.at} cm 时,半径每增加一厘米,体积约增加 ${f(M.DV_AT, 1)} cm³。</p>
      <p>4π<i>r</i>² 是气球的表面积,红色薄壳说明了原因:厚度为 Δ<i>r</i> 的薄层大约含有(面积)·Δ<i>r</i> 的体积。当 Δ<i>r</i> = ${M.BAL.dr} 时,这是 ${f(M.bdvol(3) * M.BAL.dr)} cm³;真实的增加量是 ${f(M.SHELL)} cm³。</p>
      <p>经济学中的读法相同:如果 <i>C</i>(<i>x</i>) 是生产 <i>x</i> 件产品的成本(美元),那么以美元/件为单位的 <i>C</i>′(<i>x</i>) 约等于多生产一件的成本。</p>`,
    cam: { target: [61.4, 3.0, 0], az: -6, el: 7, dist: 29 }, lit: 'volTangent', look: {}, scene: 'balloon',
    fig: "气球的体积与半径",
  },
  {
    kicker: '4.5', title: "由表格求变化率", sub: "由数据估计导数",
    body: `
      <p class="lede">当一个量只在几个时刻已知时,可以用包含该点的最近区间上的差商来估计它的导数。</p>
      <table class="data">
        <tr><th><i>t</i>(小时)</th>${TAB.t.map(t => `<td>${t}</td>`).join('')}</tr>
        <tr><th><i>W</i>(<i>t</i>)(加仑)</th>${TAB.W.map(w => `<td>${w}</td>`).join('')}</tr>
      </table>
      <p>要估计 <i>W</i> ′(${TAB.at}),取 <i>t</i> = 5 和 <i>t</i> = 9,它们把该点夹在中间:</p>
      <div class="eq">${tex(String.raw`W'(${TAB.at}) \approx \frac{W(9) - W(5)}{9 - 5} = \frac{31}{4}`)}</div>
      <p>即 ${f(M.TAB_EST)} 加仑/小时。</p>
      <p><b>含义:</b>在 <i>t</i> = ${TAB.at} 小时时,水量大约以每小时 ${f(M.TAB_EST)} 加仑的速率增加。割线的斜率是 [5, 9] 上的<b>平均</b>变化率,是瞬时变化率的最佳替代。</p>
      <p>在整整 12 小时内,平均变化率为 (248 − 120)/12 = ${f(M.TAB_AVG)} 加仑/小时。各区间的斜率依次减小(20、15、7.75、4),所以水箱注水越来越慢。</p>
    `,
    cam: { target: [90.3, 3.1, 0], az: -6, el: 6, dist: 30 }, lit: 'secant', look: {}, scene: 'table',
    fig: "穿过数据点的割线",
  },
  {
    kicker: '4.6', title: "相关变化率", sub: "一起变化的量",
    body: `
      <p class="lede">当两个量由一个方程联系在一起,并且都随时间变化时,把方程对 <i>t</i> 求导,就能把它们的变化率联系起来。</p>
      <p>一块石头落入池塘,涟漪的半径以 ${M.POND.drdt} m/s 的速率增大。其内部面积为 <i>A</i> = π<i>r</i>²。<i>A</i> 和 <i>r</i> 都是 <i>t</i> 的函数,所以由链式法则得</p>
      <div class="eq">${tex(String.raw`\frac{dA}{dt} = 2\pi r\,\frac{dr}{dt}`)}</div>
      <p>当 <i>r</i> = ${M.POND.at} m 时,${tex.inline(String.raw`\frac{dA}{dt} = 2\pi(${M.POND.at})(${M.POND.drdt}) = 4\pi \approx ${f(M.DA_AT)}\ \text{m}^2/\text{s}`)}。</p>
      <p>半径匀速增大,但面积增大得越来越快:每一刻它都增加一条与圆周等长的环带,长为 2π<i>r</i>(深红色圆环)。</p>
      <p>要在求导<b>之后</b>再代入 <i>r</i> = ${M.POND.at}。如果先代入,<i>A</i> = 16π 就是常数,其导数为 0。</p>
    `,
    cam: { target: [120.3, 0, 0.4], az: 0, el: 42, dist: 31 }, lit: 'ripple', look: {}, scene: 'pond',
    fig: "扩散的涟漪",
  },
  {
    kicker: '4.7', title: "下滑的梯子", sub: "解相关变化率问题",
    body: `
      <p class="lede">方法:画图,给变化的量命名,写出联系它们的方程,对 <i>t</i> 求导,最后才代入该时刻的数值。</p>
      <p>一架 ${M.LAD.L} m 长的梯子靠在墙上。梯脚以 ${M.LAD.dxdt} m/s 的速度被拉离墙面。当梯脚离墙 ${M.LAD.at} m 时,梯顶下滑的速度有多快?</p>
      <div class="eq">${tex(String.raw`x^2 + y^2 = 25`)}</div>
      <div class="eq">${tex(String.raw`2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0`)}</div>
      <p>所以 d<i>y</i>/d<i>t</i> = −(<i>x</i>/<i>y</i>)(d<i>x</i>/d<i>t</i>)。当 <i>x</i> = ${M.LAD.at} 时,<i>y</i> = √(25 − 9) = ${f(M.LAD_Y, 0)}:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dt} = -\frac{3}{4}(${M.LAD.dxdt}) = ${f(M.LAD_DY, 1)}\ \text{m/s}`)}</div>
      <p>梯顶以 ${f(-M.LAD_DY, 1)} m/s 的速度下滑;负号表示“向下”。梯脚匀速移动,梯顶却越滑越快,因为 <i>x</i>/<i>y</i> 在增大:当 <i>x</i> = ${M.LAD.x1} 时,速度已达 ${f(-M.ladDY(M.LAD.x1))} m/s。</p>
    `,
    cam: { target: [150.2, 2.7, 0], az: 28, el: 12, dist: 25 }, lit: 'topRate', look: {}, scene: 'ladder',
    fig: "沿墙下滑的梯子",
  },
  {
    kicker: '4.8', title: "正在注水的圆锥", sub: "消去多余的变量",
    body: `
      <p class="lede">当方程中多了一个变量时,再找一个关系(常用相似三角形),用它消去你不知道变化率的那个变量。</p>
      <p>一个倒置的圆锥,半径为 ${M.CONE.R} m,深 ${M.CONE.H} m,以 ${M.CONE.q} m³/min 的速率注水。当水深 ${M.CONE.at} m 时,水面上升有多快?</p>
      <p>水也是一个圆锥:${tex.inline(String.raw`V = \tfrac13\pi r^2h`)}。由相似三角形得 <i>r</i>/<i>h</i> = 2/4,所以 <i>r</i> = <i>h</i>/2,于是</p>
      <div class="eq">${tex(String.raw`V = \frac{\pi h^3}{12} \;\Rightarrow\; \frac{dV}{dt} = \frac{\pi h^2}{4}\frac{dh}{dt}`)}</div>
      <p>当 <i>h</i> = ${M.CONE.at} 时:${tex.inline(String.raw`${M.CONE.q} = \frac{9\pi}{4}\frac{dh}{dt}`)},所以</p>
      <div class="eq">${tex(String.raw`\frac{dh}{dt} = \frac{6}{9\pi} \approx ${f(M.CONE_DH, 3)}\ \text{m/min}`)}</div>
      <p>π<i>h</i>²/4 就是水面的面积 π<i>r</i>²。同样的注入量铺在越来越大的水面上,所以水面上升得越来越慢。</p>
    `,
    cam: { target: [180, 3.0, 0], az: 14, el: 12, dist: 23 }, lit: 'rise', look: {}, scene: 'cone',
    fig: "正在注水的倒圆锥",
  },
  {
    kicker: '4.9', title: "变长的影子", sub: "再用相似三角形",
    body: `
      <p class="lede">光沿直线传播，所以路灯、人和影子的顶端构成相似三角形。</p>
      <p>一个身高 ${M.SHA.tall} m 的人以 ${M.SHA.v} m/s 的速度离开一盏高 ${M.SHA.lamp} m 的路灯。设 <i>x</i> 是他到灯柱的距离，<i>s</i> 是他影子的长度。大三角形（路灯）和小三角形（人）在影子顶端处共用一个角：</p>
      <div class="eq">${tex(String.raw`\frac{s}{1.8} = \frac{x+s}{6}`)}</div>
      <p>所以 6<i>s</i> = 1.8<i>x</i> + 1.8<i>s</i>，4.2<i>s</i> = 1.8<i>x</i>，<i>s</i> = (3/7)<i>x</i>。求导：</p>
      <div class="eq">${tex(String.raw`\frac{ds}{dt} = \tfrac37\frac{dx}{dt} = \tfrac37(${M.SHA.v}) \approx ${f(M.SHA_DS, 3)}\ \text{m/s}`)}</div>
      <p>无论走到哪里，影子都以 ${f(M.SHA_DS, 3)} m/s 的速率变长：这个速率与 <i>x</i> 无关。影子顶端以 ${tex.inline(String.raw`\frac{d(x+s)}{dt} = \tfrac{10}{7}(${M.SHA.v}) \approx ${f(M.SHA_TIP, 3)}`)} m/s 的速度移动，比行人更快。仔细读题：“影子的长度”和“影子的顶端”是不同的变化率。</p>`,
    cam: { target: [208.6, 2.8, 0], az: 12, el: 9, dist: 31 }, lit: 'shadowLen', look: {}, scene: 'shadow',
    fig: "远离路灯行走",
  },
  {
    kicker: '4.10', title: "局部线性", sub: "用切线做估计",
    body: `
      <p class="lede">把可导函数放大到足够大,它的图像看起来就是直线:它几乎就是自己的切线。</p>
      <p>所以在 <i>x</i> = <i>a</i> 附近,切线(即<b>线性化</b>)可以近似该函数:</p>
      <div class="eq">${tex(String.raw`L(x) = f(a) + f'(a)(x - a)`)}</div>
      <p>对于 ${tex.inline(String.raw`f(x) = \sqrt{x}`)},取 <i>a</i> = 4:<i>f</i>(4) = 2,${tex.inline(String.raw`f'(x) = \frac{1}{2\sqrt x}`)},所以 <i>f</i> ′(4) = 1/4,于是</p>
      <div class="eq">${tex(String.raw`\sqrt{${M.LIN.x}} \approx L(${M.LIN.x}) = 2 + \tfrac14(0.2) = ${f(M.LIN_EST)}`)}</div>
      <p>真实值为 ${f(M.LIN_TRUE, 5)}:误差为 ${f(M.LIN_EST - M.LIN_TRUE, 5)}。图中把 (4, 2) 周围的窗口放大了一百倍;曲线渐渐贴近红色直线。离 <i>a</i> 越远,估计越差,所以要选一个离目标点近、且你已知的点。</p>
    `,
    cam: { target: [240, 3.8, 0], az: -5, el: 4, dist: 25 }, lit: 'zoom', look: {}, scene: 'lin',
    fig: "放大 √x 的图像",
  },
  {
    kicker: '4.11', title: "高估还是低估?", sub: "由凹凸性决定",
    body: `
      <p class="lede">切线估计偏大还是偏小,取决于切线位于曲线的哪一侧,这就是凹凸性。</p>
      <p>如果在 <i>a</i> 附近 <i>f</i> ″ &lt; 0(凹向下),曲线弯在切线下方:<i>L</i>(<i>x</i>) 是<b>高估</b>。如果 <i>f</i> ″ &gt; 0(凹向上),曲线弯在切线上方:是<b>低估</b>。</p>
      <p>对于 √<i>x</i>,${tex.inline(String.raw`f''(x) = -\tfrac14 x^{-3/2} < 0`)},所以 ${tex.inline(String.raw`\sqrt{${M.LIN.x}} \approx ${f(M.LIN_EST)}`)} 是高估(红色间隙)。</p>
      <p>对于 e<sup><i>x</i></sup> 在 0 处,切线为 <i>L</i>(<i>x</i>) = 1 + <i>x</i>,而 ${tex.inline(String.raw`(e^x)'' = e^x > 0`)},所以</p>
      <div class="eq">${tex(String.raw`e^{${M.EX_AT}} \approx 1 + (${M.EX_AT}) = ${f(M.EX_EST, 1)}`)}</div>
      <p>是低估:真实值为 ${f(M.EX_TRUE, 4)}(蓝色间隙)。在 AP 考试中,要用 <i>a</i> 与 <i>x</i> 之间区间上 <i>f</i> ″ 的符号来说明理由。</p>
    `,
    cam: { target: [272, 3.9, 0], az: -5, el: 4, dist: 25 }, lit: 'gapDown', look: {}, scene: 'over',
    fig: "切线在上方,切线在下方",
  },
  {
    kicker: '4.12', title: "洛必达法则", sub: "0/0 型",
    body: `
      <p class="lede">如果当 <i>x</i> → <i>a</i> 时,<i>f</i>(<i>x</i>) 和 <i>g</i>(<i>x</i>) 都趋于 0(或都趋于 ±∞),那么 <i>f</i>/<i>g</i> 的极限等于 <i>f</i> ′/<i>g</i> ′ 的极限(若后者存在)。</p>
      <div class="eq">${tex(String.raw`\lim_{x\to a}\frac{f(x)}{g(x)} = \lim_{x\to a}\frac{f'(x)}{g'(x)}`)}</div>
      <p>在 <i>x</i> = 1 处,ln <i>x</i>/(<i>x</i>² − 1) 是 0/0 型。分子分母要<b>分别</b>求导(这不是商的求导法则):</p>
      <div class="eq">${tex(String.raw`\lim_{x\to1}\frac{\ln x}{x^2-1} = \lim_{x\to1}\frac{1/x}{2x} = \frac12`)}</div>
      <p>原理:在 <i>a</i> 附近,两个函数都近似于它们的切线,<i>f</i> ≈ <i>f</i> ′(<i>a</i>)(<i>x</i> − <i>a</i>),<i>g</i> ≈ <i>g</i> ′(<i>a</i>)(<i>x</i> − <i>a</i>),而 (<i>x</i> − <i>a</i>) 约掉了。图中两个高度都缩小到 0,而它们的比值稳定在斜率之比 1 比 2。</p>
      <p>先检查类型:如果不是 0/0 或 ∞/∞,这个法则就不适用。</p>
    `,
    cam: { target: [303.6, 3.3, 0], az: -6, el: 4, dist: 25 }, lit: 'heights', look: {}, scene: 'lh',
    fig: "两个同时趋于零的函数",
  },
  {
    kicker: '4.13', title: "无穷大处的洛必达法则", sub: "∞/∞ 型,用了两次",
    body: `
      <p class="lede">这个法则对 ∞/∞ 型同样适用,只要结果仍是未定式,就可以再用一次。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lim_{x\to\infty}\frac{x^2}{e^x} &= \lim_{x\to\infty}\frac{2x}{e^x} \\ &= \lim_{x\to\infty}\frac{2}{e^x} = 0\end{aligned}`)}</div>
      <p>两步都从 ∞/∞ 开始。每一步都改变了函数,但没有改变极限:三条曲线各不相同,却都一起趋于 0。</p>
      <table class="data">
        <tr><th><i>x</i></th><th><i>x</i>²/e<sup><i>x</i></sup></th><th>2<i>x</i>/e<sup><i>x</i></sup></th><th>2/e<sup><i>x</i></sup></th></tr>
        ${[5, 10].map(x => `<tr><td>${x}</td><td>${M.r0(x).toPrecision(3)}</td><td>${M.r1(x).toPrecision(3)}</td><td>${M.r2(x).toPrecision(3)}</td></tr>`).join('')}
      </table>
      <p>一旦类型不再是未定式就停下:2/e<sup><i>x</i></sup> 是 2/∞,显然为 0。重复同样的步骤可以看出,e<sup><i>x</i></sup> 比 <i>x</i> 的任何幂都增长得快。</p>
    `,
    cam: { target: [334, 3.2, 0], az: -6, el: 4, dist: 23 }, lit: 'ratio0', look: {}, scene: 'inf',
    fig: "三个比值,一个极限",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  // 4.1
  tempGraph: { text: "咖啡的温度 T(t) = 20 + 70e^(−0.08t)。它起初下降很快,然后逐渐趋于室温 20 °C。", facts: s => [['t', `${r(s.coffee.t, 1)} min`], ['T(t)', `${r(M.temp(s.coffee.t))} °C`]] },
  tangent: { text: "切线的斜率就是瞬时变化率 T′(t)。它的单位是图像纵轴单位除以横轴单位:°C 每分钟。", facts: s => [['T′(t)', `${r(M.dtemp(s.coffee.t))} °C/min`], ['T″(t)', `${r(M.d2temp(s.coffee.t), 3)} °C/min²`], ['meaning', M.dtemp(s.coffee.t) < 0 ? 'cooling' : 'warming']] },
  cup: { text: "温度计按图像的高度比例绘制:红色液柱与移动的点保持同一高度。", facts: s => [['temperature', `${r(M.temp(s.coffee.t), 1)} °C`], ['room', `${M.COFFEE.room} °C`]] },
  // 4.2–4.3
  xGraph: { text: "位置随时间变化的图像。它的斜率是速度:切线水平处(t = 1 和 t = 3),粒子瞬时静止。", facts: s => [['x(t)', `${r(M.px(s.part.t))} m`], ["斜率 = v", `${r(M.pv(s.part.t))} m/s`]] },
  vGraph: { text: "速度随时间变化的图像。它的正负表示方向;它的斜率是加速度;它到横轴的距离是速率。", facts: s => [['v(t)', `${r(M.pv(s.part.t))} m/s`], ['speed', `${r(Math.abs(M.pv(s.part.t)))} m/s`], ["斜率 = a", `${r(M.pa(s.part.t))} m/s²`]] },
  aGraph: { text: "加速度随时间变化的图像:a = 6t − 12,在 t = 2 时为零。把它的符号与速度的符号比较,就能分辨是在加速还是减速。", facts: s => [['a(t)', `${r(M.pa(s.part.t))} m/s²`], ['v·a', M.speedingUp(s.part.t) ? "> 0:加速" : "< 0:减速"]] },
  line: { text: "粒子运动所在的数轴。轨迹按每一段分成不同的行:到 t = 1 向右,到 t = 3 向左,然后再向右。", facts: s => [['position', `${r(M.px(s.part.t))} m`], ["已走过的路程", `${r(M.pdist(s.part.t))} m`]] },
  particle: { text: "黑色箭头是速度,红色箭头是加速度。当它们指向同一方向时,粒子加速。", facts: s => [['t', `${r(s.part.t)} s`], ['v', `${r(M.pv(s.part.t))} m/s`], ['a', `${r(M.pa(s.part.t))} m/s²`]] },
  // 4.4
  volGraph: { text: "体积随半径变化的图像,V = (4/3)πr³。两个坐标轴都不是时间:斜率是单位半径对应的体积变化率。", facts: s => [['r', `${r(M.balR(s.balloon.t))} cm`], ['V', `${r(M.bvol(M.balR(s.balloon.t)), 1)} cm³`]] },
  volTangent: { text: "斜率 dV/dr = 4πr²,即表面积。它随 r 增大:半径每多增加一厘米,增加的体积都比上一厘米更多。", facts: s => [['dV/dr', `${r(M.bdvol(M.balR(s.balloon.t)), 1)} cm³/cm`]] },
  balloon: { text: "半径为 r 的球,在增大。", facts: s => [['r', `${r(M.balR(s.balloon.t))} cm`], ['V', `${r(M.bvol(M.balR(s.balloon.t)), 1)} cm³`]] },
  shell: { text: `一层厚 ${M.BAL.dr} cm 的球壳。它的体积约等于表面积乘以厚度:ΔV ≈ 4πr²·Δr。`, facts: s => { const q = M.balR(s.balloon.t); return [['estimate', `${r(M.bdvol(q) * M.BAL.dr, 1)} cm³`], ['exact', `${r(M.bvol(q + M.BAL.dr) - M.bvol(q), 1)} cm³`]]; } },
  // 4.5
  data: { text: "W(t) 的五个读数。读数之间我们无法确定任何信息;灰色线段只是把这些点连起来。", facts: () => M.TAB.t.map((t, i) => [`W(${t})`, `${M.TAB.W[i]} gal`]) },
  secant: { text: "过相邻两个读数的割线。它的斜率 ΔW/Δt 是该区间上的平均变化率,可用来估计区间内的 W′。", facts: s => { let i = 0; while (i < 3 && s.table.t > M.TAB.t[i + 1]) i++; return [['interval', `[${M.TAB.t[i]}, ${M.TAB.t[i + 1]}] 小时`], ['slope', `${r(M.tabSlope(i))} gal/h`]]; } },
  waterTank: { text: "读数所来自的水箱,随着时间推移,注水越来越慢。", facts: s => [['t', `${r(s.table.t, 1)} h`], ["W(连成一体)", `${r(M.tabW(s.table.t), 0)} gal`]] },
  // 4.6
  pond: { text: "平静的水面。石头刚刚落在中心。", facts: () => [['dr/dt', `${M.POND.drdt} m/s`]] },
  ripple: { text: "涟漪及其内部的面积。深色圆环是它在接下来四分之一秒内增加的面积:约等于周长乘以半径的增量。", facts: s => { const q = M.pondR(s.pond.t); return [['r', `${r(q)} m`], ['A', `${r(M.pondA(q))} m²`], ["dA/dt = 2πr·dr/dt", `${r(M.pondDA(q))} m²/s`]]; } },
  radius: { text: "半径以恒定的 0.5 m/s 增大。它的变化率是已知的;我们要求的是面积的变化率。", facts: s => [['r', `${r(M.pondR(s.pond.t))} m`], ['dr/dt', `${M.POND.drdt} m/s`]] },
  // 4.7
  wall: { text: "墙与地面成直角,所以在每一时刻都有 x² + y² = 5²。", facts: () => [['ladder', `${M.LAD.L} m`]] },
  ladder: { text: "两端都在移动,但梯子的长度不变。正是这个固定的长度把 dx/dt 与 dy/dt 联系起来。", facts: s => { const x = M.ladX(s.ladder.t); return [['x', `${r(x)} m`], ['y', `${r(M.ladY(x))} m`], ["x² + y²", `${r(x * x + M.ladY(x) ** 2)} m²`]]; } },
  footRate: { text: "梯脚以恒定速率被向外拉出。", facts: () => [['dx/dt', `+${r(M.LAD.dxdt)} m/s`]] },
  topRate: { text: "梯顶的速度,dy/dt = −(x/y)·dx/dt。梯子越放平,x/y 越大,梯顶下滑得越快。", facts: s => { const x = M.ladX(s.ladder.t); return [['x/y', `${r(x / M.ladY(x))}`], ['dy/dt', `${r(M.ladDY(x))} m/s`], ['dθ/dt', `${r(M.ladDTH(x), 3)} rad/s`]]; } },
  // 4.8
  tank: { text: `一个倒置的圆锥,顶部宽 ${M.CONE.R} m(半径),深 ${M.CONE.H} m。每个水平截面都是圆,其半径是该截面距锥尖高度的一半。`, facts: () => [["装满时的体积", `${r(M.coneV(M.CONE.H))} m³`]] },
  water: { text: "水形成的圆锥与水箱相似:r = h/2,所以 V = πh³/12 只取决于 h。", facts: s => { const h = M.coneHt(s.cone.t); return [['h', `${r(h)} m`], ['r', `${r(h / 2)} m`], ['V', `${r(M.coneV(h))} m³`]]; } },
  rise: { text: "水位的变化率,dh/dt = 1.5 / (πr²):即流入速率除以水面面积。", facts: s => { const h = M.coneHt(s.cone.t); return [["表面积", `${r(Math.PI * (h / 2) ** 2)} m²`], ['dh/dt', `${r(M.coneDH(h), 3)} m/min`]]; } },
  // 4.9
  lamp: { text: "灯在 6 m 高处。从灯发出的红色光线擦过行人的头顶,落在影子的末端。", facts: () => [['height', `${M.SHA.lamp} m`]] },
  person: { text: "行人以稳定的速度远离灯柱。", facts: s => [['x', `${r(M.shaX(s.shadow.t))} m`], ['dx/dt', `${r(M.SHA.v, 1)} m/s`]] },
  shadowLen: { text: "影子,s = (3/7)x。它的长度以 (3/7)(1.2) m/s 增长,是一个常数;影子末端以 (10/7)(1.2) m/s 移动。", facts: s => { const x = M.shaX(s.shadow.t); return [['s', `${r(M.shaS(x))} m`], ['ds/dt', `${r(M.SHA_DS, 3)} m/s`], ["尖端速度", `${r(M.SHA_TIP, 3)} m/s`]]; } },
  // 4.10
  overview: { text: "√x 的完整图像。红色方框是右侧放大显示的窗口,正在逼近 (4, 2)。", facts: s => { const k = M.zoomK(s.lin.t); return [['window', `${r(4 - 2 * k)} ≤ x ≤ ${r(4 + 2 * k)}`]]; } },
  zoom: { text: "(4, 2) 附近的窗口,经放大后始终填满同样大小的正方形。窗口缩小时,曲线与它的切线越来越难以区分。", facts: s => { const k = M.zoomK(s.lin.t); return [['magnification', `×${Math.round(M.ZOOM0 / k)}`], ["窗口边缘处的 √x", `${r(M.sq(4 + 2 * k), 4)}`], ["该处的 L(x)", `${r(M.sqL(4 + 2 * k), 4)}`]]; } },
  tangentLine: { text: "x = 4 处的切线,L(x) = 2 + (x − 4)/4。", facts: () => [['L(4.2)', r(M.LIN_EST, 4)], ['√4.2', r(M.LIN_TRUE, 4)]] },
  // 4.11
  concDown: { text: "√x 是凹向下的:f″(x) = −x^(−3/2)/4 < 0。它在切线下方逐渐弯离切线。", facts: s => [['x', r(M.ovrX(s.over.t))], ['f″(x)', r(-0.25 * M.ovrX(s.over.t) ** -1.5, 4)]] },
  concUp: { text: "eˣ 是凹向上的:它的二阶导数 eˣ > 0。它在切线上方逐渐弯离切线。", facts: s => [['x', r(M.ovrU(s.over.t))], ['f″(x)', r(Math.exp(M.ovrU(s.over.t)), 4)]] },
  gapDown: { text: "误差 L(x) − √x 为正:切线估计值偏大。", facts: s => { const x = M.ovrX(s.over.t); return [['L(x)', r(M.sqL(x), 4)], ['√x', r(M.sq(x), 4)], ["L − f", r(M.sqL(x) - M.sq(x), 4)]]; } },
  gapUp: { text: "误差 L(x) − eˣ 为负:切线估计值偏小。", facts: s => { const u = M.ovrU(s.over.t); return [['L(x)', r(M.exL(u), 4)], ['eˣ', r(Math.exp(u), 4)], ["L − f", r(M.exL(u) - Math.exp(u), 4)]]; } },
  // 4.12
  numer: { text: "上面的函数,ln x。它经过 (1, 0),斜率为 1。", facts: s => [['f(x)', r(M.lhF(M.lhX(s.lh.t)), 4)], ["f′(x) = 1/x", r(M.lhDF(M.lhX(s.lh.t)), 4)]] },
  denom: { text: "下面的函数,x² − 1。它经过 (1, 0),斜率为 2。", facts: s => [['g(x)', r(M.lhG(M.lhX(s.lh.t)), 4)], ["g′(x) = 2x", r(M.lhDG(M.lhX(s.lh.t)), 4)]] },
  tangents: { text: "x = 1 处的两条切线,y = x − 1 和 y = 2(x − 1)。在 1 附近曲线紧贴切线,所以 f/g ≈ (x − 1)/(2(x − 1)) = 1/2。", facts: () => [['f′(1)/g′(1)', '1/2']] },
  heights: { text: "f(x) 和 g(x) 在移动的 x 处的值,用高度表示。二者都趋于 0,但其中一个始终约为另一个的一半。", facts: s => { const x = M.lhX(s.lh.t); return [['x', r(x, 4)], ['f/g', r(M.lhF(x) / M.lhG(x), 4)], ['f′/g′', r(M.lhDF(x) / M.lhDG(x), 4)]]; } },
  // 4.13
  ratio0: { text: "x²/eˣ:分子和分母都无限增大,属于 ∞/∞ 型。", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['x²/eˣ', M.r0(x).toPrecision(3)]]; } },
  ratio1: { text: "一步之后,得 2x/eˣ。仍是 ∞/∞ 型,所以再用一次法则。", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['2x/eˣ', M.r1(x).toPrecision(3)]]; } },
  ratio2: { text: "两步之后,得 2/eˣ:分子是常数,分母无限增大,所以极限为 0。", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['2/eˣ', M.r2(x).toPrecision(3)]]; } },
};
