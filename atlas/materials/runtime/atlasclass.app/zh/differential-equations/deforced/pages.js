// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const CA = [CENTER.ampl, CENTER.steady];
const both = (dist, az = 0) => ({ target: [(CA[0][0] + CA[1][0]) / 2, (CA[0][1] + CA[1][1]) / 2, 0], az, el: 4, dist });

export const PAGES = [
  {
    kicker: "第 4 章", title: "受迫振动", sub: "推动弹簧与共振",
    body: `
      <p class="lede">在秋千摆动的节拍上推它,它每次都会荡得更高。受迫方程在右边加上一个驱动项:</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = F(t)`)}</div>
      <p>红色的质量块 <i>m</i> = 1,<i>k</i> = 1,所以它的固有振动是 ω₀ = 1 rad/s,而它受到 cos <i>t</i> 的推动,频率恰好相同,并且完全没有阻尼。它的振幅每个周期增加一个固定的量,没有上限。</p>
      <p>本章用两种方法求特解(4.1、4.2),然后研究驱动对弹簧的影响:拍(4.3)、共振(4.4)以及阻尼系统的稳态响应(4.5)。</p>`,
    cam: cam('res', 31, { az: 12, el: 6, dx: -1.4, dy: 0.8 }), lit: 'resTrace', look: {}, scene: 'res',
    fig: "y″ + y = cos t",
  },
  {
    kicker: '4.1', title: "待定系数法", sub: "猜出答案的形状",
    body: `
      <p class="lede">受迫线性方程的每个解,都是一个特解 <i>Y</i> 加上无强迫方程的通解:</p>
      <div class="eq">${tex(String.raw`y = c_1y_1 + c_2y_2 + Y`)}</div>
      <p>当强迫项是多项式、指数函数、正弦或余弦函数,或者它们的乘积时,<i>Y</i> 具有相同的形式,只是系数未知:</p>
      <table class="data">
        <tr><th>强迫项</th><th>试解</th></tr>
        <tr><td>${t('e^{at}')}</td><td>${t('Ae^{at}')}</td></tr>
        <tr><td><i>n</i> 次多项式</td><td>${t(String.raw`A_nt^n + \cdots + A_0`)}</td></tr>
        <tr><td>${t(String.raw`\cos\beta t`)} 或 ${t(String.raw`\sin\beta t`)}</td><td>${t(String.raw`A\cos\beta t + B\sin\beta t`)}</td></tr>
      </table>
      <p>如果猜测中有一项已经是无强迫方程的解,就把猜测乘以 <i>t</i>(或 ${t('t^2')})。</p>
      <p>对于 ${t(String.raw`y'' + 3y' + 2y = 2t + 3`)},试 <i>Y</i> = <i>At</i> + <i>B</i>:${t(String.raw`3A + 2At + 2B = 2t + 3`)},所以 <i>A</i> = ${M.UA},<i>B</i> = ${M.UB},<i>Y</i> = <i>t</i>。特征根为 −1 和 −2,于是</p>
      <div class="eq">${tex(String.raw`y = t + c_1e^{-t} + c_2e^{-2t}`)}</div>
      <p>指数项逐渐消失,所以每个解最终都落在蓝色直线 <i>Y</i> = <i>t</i> 上。由 <i>y</i>(0) = 1,<i>y</i>′(0) = 0 得:${t(String.raw`y = t + e^{-t}`)}。</p>`,
    cam: cam('undet', 23, { az: -5 }), lit: 'undLive', look: {}, scene: 'undet',
    fig: "y″ + 3y′ + 2y = 2t + 3",
  },
  {
    kicker: '4.2', title: "常数变易法", sub: "适用于任何强迫项的特解",
    body: `
      <p class="lede">当强迫项不是上面那些形状时,例如 sec <i>t</i>,就让常数变动起来:寻找 ${t(String.raw`Y = u_1(t)y_1 + u_2(t)y_2`)}。</p>
      <p>要求 ${t(String.raw`u_1'y_1 + u_2'y_2 = 0`)} 可以使 <i>Y</i>′ 保持简单,于是方程 ${t(String.raw`y'' + p y' + q y = g`)} 给出</p>
      <div class="eq">${tex(String.raw`u_1' = -\frac{y_2\,g}{W}, \qquad u_2' = \frac{y_1\,g}{W}`)}</div>
      <p>对于 ${t(String.raw`y'' + y = \sec t`)},取 ${t(String.raw`y_1 = \cos t,\ y_2 = \sin t`)},其中 <i>W</i> = 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} u_1' &= -\sin t\sec t = -\tan t &&\Rightarrow\; u_1 = \ln(\cos t) \\ u_2' &= \cos t\sec t = 1 &&\Rightarrow\; u_2 = t \end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`Y = \cos t\,\ln(\cos t) + t\sin t, \qquad -\tfrac{\pi}{2} < t < \tfrac{\pi}{2}`)}</div>
      <p>图中在移动的 <i>t</i> 处把两部分叠在一起:灰色的 ${t(String.raw`u_1\cos t`)},然后是蓝色的 ${t(String.raw`u_2\sin t`)},最后得到红色的 <i>Y</i>。这个方法适用于任何连续的 <i>g</i>;代价是要计算两个可能很难的积分。</p>`,
    cam: cam('varpar', 23, { az: 5 }), lit: 'vpNow', look: {}, scene: 'varpar',
    fig: "y″ + y = sec t",
  },
  {
    kicker: '4.3', title: "拍", sub: "驱动频率接近固有频率",
    body: `
      <p class="lede">一个无阻尼弹簧 ${t(String.raw`y'' + y = ${M.BF}\cos ${M.BW}t`)} 从静止开始。它的固有频率是 1;驱动的频率是 ${M.BW}。</p>
      <p>待定系数法给出 ${t(String.raw`Y = \frac{F}{\omega_0^2 - \omega^2}\cos\omega t`)},再由初始条件加上自由振动的部分:</p>
      <div class="eq">${tex(String.raw`y = \frac{${M.BF}}{1 - ${M.BW}^2}\left(\cos ${M.BW}t - \cos t\right) = ${f(M.BAMP)}\,\sin(0.1t)\,\sin(0.9t)`)}</div>
      <p>第二种形式来自 ${t(String.raw`\cos A - \cos B = 2\sin\frac{B - A}{2}\sin\frac{A + B}{2}`)}。它是一个快速的波,频率是平均频率 0.9,包裹在一个缓慢变化的包络线 ${t(String.raw`${f(M.BAMP)}\sin(0.1t)`)} 里。</p>
      <p>当推力与运动同步时,振幅不断增大;当它们逐渐错开时,振幅衰减为零,每隔 ${t(String.raw`\pi/0.1`)} ≈ ${f(M.BEAT_HALF, 1)} 个时间单位重复一次。两根略微走音的吉他弦在声音中也会产生同样的图案:一个时强时弱的音调。</p>`,
    cam: cam('beats', 22), lit: 'beatNow', look: {}, scene: 'beats',
    fig: "拍:ω = 0.8,ω₀ = 1",
  },
  {
    kicker: '4.4', title: "共振", sub: "驱动频率恰好等于固有频率",
    body: `
      <p class="lede">对于 ${t(String.raw`y'' + \omega_0^2y = F\cos\omega_0 t`)},猜测 ${t(String.raw`A\cos\omega_0t + B\sin\omega_0t`)} 行不通:它本身就是无强迫方程的解。要乘以 <i>t</i>。</p>
      <div class="eq">${tex(String.raw`Y = \frac{F}{2\omega_0}\,t\sin\omega_0t`)}</div>
      <p>从静止开始,取 <i>F</i> = ω₀ = 1,这就是完整的解:${t(String.raw`y = \tfrac{t}{2}\sin t`)}。包络线 ±<i>t</i>/2(蓝色)无限增大。这是 ω → ω₀ 时拍的极限:拍的周期 ${t(String.raw`2\pi/|\omega_0 - \omega|`)} 变成无穷大,摆动再也没有机会减弱。</p>
      <p>每个周期里推力都与速度同向,所以它总是做正功,能量不断上升。在真实的结构中总会有某个环节出问题:阻尼限制了振幅(4.5),或者弹簧不再遵守胡克定律,或者它断裂了。</p>`,
    cam: cam('res', 24, { az: -8, dy: 0.5 }), lit: 'resEnvelope', look: {}, scene: 'res',
    fig: "y = (t/2) sin t",
  },
  {
    kicker: '4.5', title: "受迫阻尼运动", sub: "瞬态、稳态与响应曲线",
    body: `
      <p class="lede">加入阻尼:${t(String.raw`y'' + ${M.SC}y' + y = \cos\omega t`)}。齐次部分现在会逐渐消失,这就是<b>瞬态</b>,留下来的是<b>稳态</b>,即频率与驱动频率相同的波:</p>
      <div class="eq">${tex(String.raw`Y = A(\omega)\cos(\omega t - \varphi), \quad A(\omega) = \frac{F}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}}`)}</div>
      <p>滞后相位为 ${t(String.raw`\tan\varphi = \frac{c\omega}{k - m\omega^2}`)}。上方的图板画出 <i>A</i> 随 ω 的变化;下方的图板显示移动的 ω 对应的强迫(蓝色)与响应(红色)。</p>
      <ul>
        <li>驱动缓慢时:<i>A</i> → <i>F</i>/<i>k</i> = 1,同步(φ → 0)。</li>
        <li>在 ω₀ 附近:<i>A</i> 在 ω ≈ ${f(M.W_PEAK, 3)} 处达到峰值,<i>A</i> ≈ ${f(M.A_PEAK)};恰好在 ω = 1 时,<i>A</i> = 1/<i>c</i> = ${f(M.amp(1), 0)},φ = π/2。</li>
        <li>驱动很快时:<i>A</i> → 0,质量块与推力的方向相反(φ → π)。</li>
      </ul>
      <p>阻尼越小,峰越高越窄。同一个方程也描述 RLC 电路 ${t(String.raw`Lq'' + Rq' + q/C = E(t)`)},电感相当于质量,电阻相当于阻尼,1/<i>C</i> 相当于劲度:收音机就是把峰值调到某个电台的频率上,从而选中这个电台。</p>`,
    cam: both(24), lit: 'response', look: {}, scene: 'steady',
    fig: "A(ω) 与稳态",
  },
];

const ff = (x, n = 2) => f(x, n);
const tr = s => M.grow(M.clk(s, 'res'), M.RES_T);
export const PLATES = {
  mass: { text: "弹簧上的一个无阻尼质量块,m = 1,k = 1:固有频率 1 rad/s,周期 2π。", facts: s => [['y', ff(M.res(tr(s)))]] },
  push: { text: "驱动力 cos t,频率恰好等于固有频率。", facts: s => [['F(t)', ff(Math.cos(tr(s)))]] },
  resEnvelope: { text: "直线 ±t/2。响应每摆动一次就碰到它们一次。", facts: s => [['t/2', ff(tr(s) / 2)]] },
  resTrace: { text: "y = (t/2) sin t:每次摆动都比上一次大一点。", facts: s => [['t', ff(tr(s), 1)], ['y', ff(M.res(tr(s)))]] },
  particular: { text: "Y = t:试 At + B,比较 t 项与常数项,得 A = 1,B = 0。", facts: () => [['A', `${M.UA}`], ['B', `${M.UB}`]] },
  undFamily: { text: "其他初始条件下的解。指数项逐渐消失,所以它们最终都与这条直线重合。", facts: () => [["(c₁, c₂)", M.UND_FAMILY.map(p => `(${p.map(v => ff(v, 0)).join(', ')})`).join(' ')]] },
  undIVP: { text: "y(0) = 1,y′(0) = 0 的解:c₁ = 1,c₂ = 0。", facts: () => [['y(5)', ff(M.UND_IVP(5), 4)]] },
  undLive: { text: "当 c₁ 和 c₂ 绕着圆周变化时,又一个解。", facts: s => { const [a, b] = M.undC(M.clk(s, 'undet')); return [['c₁', ff(a)], ['c₂', ff(b)]]; } },
  vpBasis: { text: "y″ + y = 0 的解。它们的朗斯基行列式是 cos²t + sin²t = 1。", facts: () => [['W', '1']] },
  vpEdges: { text: "sec t 在 ±π/2 处没有定义,所以解位于这两点之间。", facts: () => [['π/2', ff(Math.PI / 2, 4)]] },
  vpY: { text: "由常数变易法得到的特解。", facts: s => { const t = M.vpT(M.clk(s, 'varpar')); return [['t', ff(t)], ['Y', ff(M.Yv(t), 3)]]; } },
  vpNow: { text: "u₁ cos t = cos t ln(cos t)(灰色)和 u₂ sin t = t sin t(蓝色),叠加得到 Y。",
    facts: s => { const t = M.vpT(M.clk(s, 'varpar')); return [["u₁ cos t", ff(M.u1(t) * Math.cos(t), 3)], ["u₂ sin t", ff(t * Math.sin(t), 3)]]; } },
  beatEnvelope: { text: `±${ff(M.BAMP)} sin(0.1t)。蓝色的点是它回到零的位置,t = 10π。`, facts: () => [['amplitude', ff(M.BAMP)], ["静默的间隔", ff(M.BEAT_HALF, 1)]] },
  beatSol: { text: "完整的解:包裹在包络线中、频率为 0.9 的波。", facts: () => [['fast', '0.9'], ['slow', '0.1']] },
  beatNow: { text: "随时间变化的响应。", facts: s => { const t = M.grow(M.clk(s, 'beats'), 63); return [['t', ff(t, 1)], ['y', ff(M.beats(t))]]; } },
  response: { text: "c = 0.25 时,稳态振幅随驱动频率的变化。", facts: () => [['A(0)', '1'], ['A(1)', ff(M.amp(1))]] },
  peak: { text: `最大的响应,在 ω = √(1 − c²/2) ≈ ${ff(M.W_PEAK, 4)} 处。`, facts: () => [['ω', ff(M.W_PEAK, 4)], ['A', ff(M.A_PEAK, 3)]] },
  drive: { text: "当前的驱动频率及其振幅。", facts: s => { const w = M.steadyW(M.clk(s, 'steady')); return [['ω', ff(w)], ['A', ff(M.amp(w), 3)], ['φ', `${ff(M.phase(w), 3)} rad`]]; } },
  forcing: { text: "推力 cos ωt。", facts: s => [['ω', ff(M.steadyW(M.clk(s, 'steady')))]] },
  steadyState: { text: "瞬态消失后剩下的部分:频率不变,按 A(ω) 缩放,并滞后 φ。", facts: s => { const w = M.steadyW(M.clk(s, 'steady')); return [['A', ff(M.amp(w), 3)], ['φ', `${ff(M.phase(w), 3)} rad`]]; } },
};
