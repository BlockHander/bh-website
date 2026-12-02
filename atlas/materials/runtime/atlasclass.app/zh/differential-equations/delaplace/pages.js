// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });

export const PAGES = [
  {
    kicker: "第 5 章", title: "拉普拉斯变换", sub: "把微积分变成代数",
    body: `
      <p class="lede">拉普拉斯变换把时间 <i>t</i> 的函数变成新变量 <i>s</i> 的函数。导数变成乘以 <i>s</i>,于是微分方程就变成了一个代数问题。</p>
      <div class="eq">${tex(String.raw`F(s) = \mathcal{L}\{f\}(s) = \int_0^\infty e^{-st} f(t)\,dt`)}</div>
      <p>上方的图板显示 ${t(String.raw`f(t) = e^{t/2}`)} 对应的 ${t(String.raw`e^{-st}f(t)`)};它的红色面积是一个数。改变 <i>s</i>,面积也随之改变:下方的图板把每个面积记录成一个高度。那条曲线就是变换。</p>
      <p>变换在上一章难以处理的地方大显身手:时开时关的强迫项(5.3)、突然的冲击(5.4),以及对任意输入的响应(5.5)。</p>`,
    cam: pair('defT', 'defS', 23, 12), lit: 'area', look: {}, scene: 'def',
    fig: "每个 s 对应一个面积",
  },
  {
    kicker: '5.1', title: "定义与公式表", sub: "常见函数的变换",
    body: `
      <p class="lede">对于 ${t(String.raw`f(t) = e^{at}`)},积分为 ${t(String.raw`\int_0^\infty e^{-(s - a)t}\,dt`)},仅当 <i>s</i> &gt; <i>a</i> 时才是有限的:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{e^{at}\} = \frac{1}{s - a}, \qquad s > a`)}</div>
      <p>取 <i>a</i> = ½,<i>s</i> = ${M.S_EX} 时,红色的面积为 ${t(String.raw`1/1.5`)} = ${f(M.F_EX, 4)}。当 <i>s</i> 减小并趋近 ½ 时,被积函数衰减得更慢,面积变大,到 ½ 时变为无穷大:就是那条虚线。</p>
      <table class="data">
        <tr><th><i>f</i>(<i>t</i>)</th><td>1</td><td>${t('t^n')}</td><td>${t('e^{at}')}</td><td>${t(String.raw`\sin bt`)}</td><td>${t(String.raw`\cos bt`)}</td></tr>
        <tr><th><i>F</i>(<i>s</i>)</th><td>${t(String.raw`\frac1s`)}</td><td>${t(String.raw`\frac{n!}{s^{n+1}}`)}</td><td>${t(String.raw`\frac{1}{s - a}`)}</td><td>${t(String.raw`\frac{b}{s^2 + b^2}`)}</td><td>${t(String.raw`\frac{s}{s^2 + b^2}`)}</td></tr>
      </table>
      <p>变换是线性的,而乘以 ${t('e^{at}')} 会使它平移:${t(String.raw`\mathcal{L}\{e^{at}f\} = F(s - a)`)}。分部积分给出使它有用的法则:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{y'\} = sY - y(0), \qquad \mathcal{L}\{y''\} = s^2Y - sy(0) - y'(0)`)}</div>
      <p>只要 <i>f</i> 是分段连续的,并且增长得不比某个 ${t(String.raw`Ce^{at}`)} 更快,这个积分就存在。</p>`,
    cam: pair('defT', 'defS', 22), lit: 'transform', look: {}, scene: 'def',
    fig: "L{e^(t/2)} = 1/(s − ½)",
  },
  {
    kicker: '5.2', title: "求解初值问题", sub: "变换、求解、反变换",
    body: `
      <p class="lede">对方程(包括初始条件)做变换,解出 <i>Y</i>(<i>s</i>),再从公式表中读出 <i>y</i>(<i>t</i>)。</p>
      <p>对于 ${t(String.raw`y'' - y' - 2y = 0,\ y(0) = 1,\ y'(0) = 0`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} (s^2Y - s) - (sY - 1) - 2Y &= 0 \\ (s^2 - s - 2)\,Y &= s - 1 \\ Y &= \frac{s - 1}{(s - 2)(s + 1)} = \frac{1/3}{s - 2} + \frac{2/3}{s + 1} \end{aligned}`)}</div>
      <p>每一项都在公式表中,所以</p>
      <div class="eq">${tex(String.raw`y = \tfrac13 e^{2t} + \tfrac23 e^{-t}`)}</div>
      <p>初始条件一开始就代入了,所以没有需要再确定的常数。${t(String.raw`s^2 - s - 2`)} 的根,即 <i>Y</i> 的<b>极点</b>,就是特征方程的根:每个极点 <i>p</i> 对应一项 ${t('e^{pt}')}。位于 2 的极点使解增长;到 <i>t</i> = 2 时它是 ${f(M.yivp(2))},几乎全部来自蓝色的那一项。</p>`,
    cam: cam('ivp', 22, { az: -5 }), lit: 'ivpNow', look: {}, scene: 'ivp',
    fig: "y = ⅓e^(2t) + ⅔e^(−t)",
  },
  {
    kicker: '5.3', title: "阶跃函数", sub: "时开时关的强迫项",
    body: `
      <p class="lede">单位阶跃函数 ${t('u_c(t)')} 在 <i>t</i> = <i>c</i> 之前为 0,之后为 1。从 1 到 4 开启的脉冲是 ${t(String.raw`u_1(t) - u_4(t)`)}。</p>
      <p>把函数延迟 <i>c</i>,它的变换要乘以 ${t('e^{-cs}')}:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{u_c(t)\,f(t - c)\} = e^{-cs}F(s), \qquad \mathcal{L}\{u_c\} = \frac{e^{-cs}}{s}`)}</div>
      <p>对于 ${t(String.raw`y' + y = u_1(t) - u_4(t),\ y(0) = 0`)}:</p>
      <div class="eq">${tex(String.raw`Y = \frac{e^{-s} - e^{-4s}}{s(s + 1)}, \qquad \frac{1}{s(s + 1)} = \frac1s - \frac{1}{s + 1}`)}</div>
      <p>而 ${t(String.raw`\tfrac1s - \tfrac{1}{s+1}`)} 是 ${t(String.raw`1 - e^{-t}`)} 的变换。把它分别平移 1 和 4:</p>
      <div class="eq">${tex(String.raw`y = u_1(t)\left(1 - e^{-(t-1)}\right) - u_4(t)\left(1 - e^{-(t-4)}\right)`)}</div>
      <p>强迫项开启期间,响应向 1 攀升,在 <i>t</i> = 4 时达到 ${f(M.ystep(M.OFF), 3)},然后衰减。一个公式涵盖了这三个时间段。</p>`,
    cam: cam('step', 21, { az: 5 }), lit: 'stepNow', look: {}, scene: 'step',
    fig: "y′ + y = u₁(t) − u₄(t)",
  },
  {
    kicker: '5.4', title: "冲量", sub: "狄拉克 δ 函数",
    body: `
      <p class="lede">锤子的一击在几乎为零的时间内传递一个有限的冲量。在 <i>t</i> = <i>c</i> 处理想化的一击就是<b>δ 函数</b> δ(<i>t</i> − <i>c</i>):除了 <i>c</i> 以外处处为零,总面积为 1。</p>
      <p>它是面积为 1、越来越高越来越窄的脉冲的极限,它的变换就是这些脉冲的变换的极限:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{\delta(t - c)\} = e^{-cs}`)}</div>
      <p>一个满足 ${t(String.raw`y'' + 2y' + 2y = \delta(t - \pi)`)} 的质量块,静止,在 <i>t</i> = π 时受到撞击:</p>
      <div class="eq">${tex(String.raw`Y = \frac{e^{-\pi s}}{(s + 1)^2 + 1} \quad\Rightarrow\quad y = u_\pi(t)\,e^{-(t - \pi)}\sin(t - \pi)`)}</div>
      <p>撞击之前什么也不会发生。之后质量块从静止出发,获得速度 1(即冲量的大小),摆动并逐渐稳定。它在 <i>t</i> = π + π/4 时升到最高,为 ${t(String.raw`e^{-\pi/4}/\sqrt2`)} ≈ ${f(M.IMP_PEAK, 3)}。</p>`,
    cam: cam('impulse', 22, { az: 8, dx: -1.6, dy: 0.8 }), lit: 'delta', look: {}, scene: 'impulse',
    fig: "在 t = π 的一击",
  },
  {
    kicker: '5.5', title: "卷积", sub: "对任意输入的响应",
    body: `
      <p class="lede">乘积的变换不是变换的乘积,但<b>卷积</b>的变换是:</p>
      <div class="eq">${tex(String.raw`(h * g)(t) = \int_0^t h(t - \tau)\,g(\tau)\,d\tau, \qquad \mathcal{L}\{h * g\} = H(s)\,G(s)`)}</div>
      <p>对于从静止开始的 ${t(String.raw`y'' + 2y' + 2y = g(t)`)},有 ${t(String.raw`Y = H(s)G(s)`)},其中<b>传递函数</b>为 ${t(String.raw`H = \frac{1}{s^2 + 2s + 2}`)}。它的逆变换 ${t(String.raw`h(t) = e^{-t}\sin t`)} 就是 5.4 中的冲量响应,并且</p>
      <div class="eq">${tex(String.raw`y(t) = \int_0^t e^{-(t - \tau)}\sin(t - \tau)\;g(\tau)\,d\tau`)}</div>
      <p>可以把它看作一连串撞击之和:每个更早时刻 τ 的输入是一个小冲量 ${t(String.raw`g(\tau)\,d\tau`)},它在时刻 <i>t</i> 的效果是它乘以 ${t(String.raw`h(t - \tau)`)}。</p>
      <p>上方的图板让翻转后的响应 ${t(String.raw`h(t - \tau)`)} 沿着脉冲 ${t(String.raw`g = u_1 - u_4`)} 滑动;二者乘积的红色面积就是 <i>y</i>(<i>t</i>),画在下方。一个 <i>h</i> 就给出对每个输入的响应。</p>`,
    cam: pair('convTau', 'convY', 23, -6), lit: 'product', look: {}, scene: 'conv',
    fig: "y = h ∗ g",
  },
];

const ff = (x, n = 2) => f(x, n);
const sAt = s => M.defS(M.clk(s, 'def'));
export const PLATES = {
  integrand: { text: "e^(−st) 乘以 f(t) = e^(t/2):合起来是 e^(−(s − ½)t),当 s > ½ 时衰减。", facts: s => [['s', ff(sAt(s))], ["衰减率", ff(sAt(s) - M.A1)]] },
  area: { text: "它从 0 到 ∞ 的面积下方。它的值就是 F(s)。", facts: s => [['area', ff(M.Fdef(sAt(s)), 4)]] },
  transform: { text: "F(s) = 1/(s − ½):每个点都是上方图板中的一个面积。", facts: () => [['F(2)', ff(M.F_EX, 4)]] },
  pole: { text: "在 s = ½ 时被积函数不再衰减,面积为无穷大。变换只在 s > ½ 时存在。", facts: () => [['s', '½']] },
  sNow: { text: "当前的 s,以及作为高度的面积。", facts: s => [['s', ff(sAt(s))], ['F(s)', ff(M.Fdef(sAt(s)), 4)]] },
  ivpA: { text: "来自极点 s = 2 的项:系数 1/3,增长。", facts: () => [["在 t = 2 时", ff(Math.exp(4) / 3, 3)]] },
  ivpB: { text: "来自极点 s = −1 的项:系数 2/3,衰减。", facts: () => [["在 t = 2 时", ff(2 / 3 * Math.exp(-2), 4)]] },
  ivpSol: { text: "它们的和就是解:y(0) = 1/3 + 2/3 = 1,y′(0) = 2/3 − 2/3 = 0。", facts: () => [['y(2)', ff(M.yivp(2), 3)]] },
  ivpNow: { text: "衰减项(灰色)和增长项(蓝色)在移动的 t 处叠加。",
    facts: s => { const t = M.grow(M.clk(s, 'ivp'), M.IVP_T); return [['t', ff(t)], ['⅔e^(−t)', ff(2 / 3 * Math.exp(-t), 3)], ['⅓e^(2t)', ff(Math.exp(2 * t) / 3, 3)]]; } },
  pulse: { text: "强迫项:t = 1 到 t = 4 之间为 1,其余为 0。", facts: () => [['on', '1'], ['off', '4']] },
  stepSol: { text: "整个解,用一个公式表示。", facts: () => [['y(4)', ff(M.ystep(4), 4)], ['y(10)', ff(M.ystep(10), 4)]] },
  stepNow: { text: "随时间变化的响应:强迫项开始时它才开始。", facts: s => { const t = M.grow(M.clk(s, 'step'), M.STEP_T); return [['t', ff(t)], ['y', ff(M.ystep(t), 3)]]; } },
  kicked: { text: "一个满足 y″ + 2y′ + 2y = δ(t − π) 的质量块,静止。", facts: s => [['y', ff(M.yimp(M.grow(M.clk(s, 'impulse'), M.IMP_T)), 3)]] },
  delta: { text: "t = π 处的冲量,画成箭头,因为它没有高度,只有面积:1。", facts: () => [['at', "t = π"], ['area', '1']] },
  impSol: { text: "响应:先是零,然后是 e^(−(t−π)) sin(t − π)。", facts: () => [["峰值位于", `t = ${ff(M.IMP_PEAK_T, 3)}`], ['peak', ff(M.IMP_PEAK, 3)]] },
  input: { text: "输入脉冲 g。", facts: () => [['g', "u₁(τ) − u₄(τ)"]] },
  flipped: { text: "h(t − τ):翻转后的冲量响应,起点在 τ = t。", facts: s => [['t', ff(M.convT(M.clk(s, 'conv')))]] },
  product: { text: "h(t − τ)g(τ)。它的面积 ∫₀ᵗ h(t − τ)g(τ) dτ 就是时刻 t 的响应。", facts: s => [['area', ff(M.conv(M.convT(M.clk(s, 'conv'))), 4)]] },
  convSol: { text: "每个 t 对应的 y = h ∗ g:对脉冲的响应。", facts: () => [["最高点位于", `t ≈ ${ff(M.CONV_MAX[0], 2)}`], ['highest', ff(M.CONV_MAX[1], 3)]] },
  convNow: { text: "当前的 t,以及作为高度的面积。", facts: s => { const t = M.convT(M.clk(s, 'conv')); return [['t', ff(t)], ['y', ff(M.conv(t), 4)]]; } },
};
