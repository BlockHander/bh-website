// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const PLANE_CAM = { target: [ST.plane - 0.4, -0.4, 0], az: 24, el: 14, dist: 30 };

export const PAGES = [
  {
    kicker: "第 2 章", title: "波函数", sub: "玻恩定则与薛定谔方程",
    body: `
      <p class="lede">在量子力学中，关于一个粒子所能知道的一切，都包含在一个复值函数中，即它的<b>波函数</b> Ψ(<i>x</i>, <i>t</i>)。它不是任何介质中的波，也不能直接测量。它给出的是概率。</p>
      <p>图中把复数波画成一条螺旋线：实部沿页面向上，虚部指向你。每个点都有大小和相位，随着时间推移，相位在转动。</p>
      <p>本章列出各条规则：Ψ 意味着什么（玻恩定则），怎样由它得到平均值（期望值），动量怎样进入（作为算符），Ψ 如何随时间变化（薛定谔方程），以及概率永远不变的那些特殊的态（定态）。</p>`,
    cam: PLANE_CAM, lit: 'wave1', look: {}, scene: 'plane',
    fig: "一个画成螺旋线的复数波",
  },
  {
    kicker: '2.1', title: "玻恩定则", sub: "|Ψ|² 是概率密度",
    body: `
      <p class="lede">马克斯·玻恩的诠释（1926 年）：在时刻 <i>t</i>，在 <i>a</i> 和 <i>b</i> 之间找到粒子的概率，等于那里 |Ψ|<sup>2</sup> 下的面积，</p>
      <div class="eq">${tex(String.raw`P(a < x < b) = \int_a^b |\Psi(x,t)|^2\,dx, \qquad |\Psi|^2 = \Psi^*\Psi`)}</div>
      <p>所以 |Ψ|<sup>2</sup> 是<i>每单位长度</i>的概率，Ψ 的单位是 1/√长度。由于粒子总在某处，总概率必须为 1。满足这一点的波函数是<b>归一化的</b>：</p>
      <div class="eq">${tex(String.raw`\int_{-\infty}^{\infty} |\Psi(x,t)|^2\,dx = 1`)}</div>
      <p><b>归一化。</b>取盒子内 Ψ = <i>A x</i>(<i>L</i> − <i>x</i>)，盒子从 0 到 <i>L</i>，盒外为零。于是 ∫<i>A</i><sup>2</sup><i>x</i><sup>2</sup>(<i>L</i> − <i>x</i>)<sup>2</sup> <i>dx</i> = <i>A</i><sup>2</sup><i>L</i><sup>5</sup>/${M.NORM_A2}，所以 <i>A</i> = √(${M.NORM_A2}/<i>L</i><sup>5</sup>)。</p>
      <p><b>例。</b>图中的态是宽为 <i>L</i> 的盒子最低能级中的粒子，ψ = √(2/<i>L</i>) sin(π<i>x</i>/<i>L</i>)。在第一个四分之一区间内找到它的概率：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{2}{L}\int_0^{L/4}\sin^2\frac{\pi x}{L}\,dx = \frac14 - \frac{1}{2\pi} \\ &= ${M.BORN_P.toFixed(4)}\end{aligned}`)}</div>
      <p>不到四分之一，因为靠近墙处 |ψ|<sup>2</sup> 很小。一次测量给出一个确定的位置；玻恩定则说的是，对许多以相同方式制备的粒子，各个位置出现的频率有多高。</p>`,
    cam: { target: [ST.born, -0.6, 0], az: 0, el: 4, dist: 27 }, lit: 'area', look: {}, scene: 'born',
    fig: "|ψ|² 下的面积就是概率",
  },
  {
    kicker: '2.2', title: "期望值", sub: "多次测量的平均",
    body: `
      <p class="lede">对许多粒子测量 <i>x</i>，它们全都制备在同一个态 Ψ 上。结果会散开，它们的直方图逐渐填出 |Ψ|<sup>2</sup>。它们的平均值就是<b>期望值</b>：</p>
      <div class="eq">${tex(String.raw`\langle x\rangle = \int x\,|\Psi|^2\,dx, \qquad \langle x^2\rangle = \int x^2|\Psi|^2\,dx`)}</div>
      <p>而它们的展宽是标准差</p>
      <div class="eq">${tex(String.raw`\sigma_x = \sqrt{\langle x^2\rangle - \langle x\rangle^2}`)}</div>
      <p>⟨<i>x</i>⟩ 并不是任何一次测量预期会给出的值；它甚至可能是粒子永远不会出现的位置（节点）。</p>
      <p><b>例。</b>盒子的基态，|ψ|<sup>2</sup> = (2/<i>L</i>) sin<sup>2</sup>(π<i>x</i>/<i>L</i>)：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\langle x\rangle &= \frac{L}{2} \\ \langle x^2\rangle &= L^2\Big(\frac13 - \frac{1}{2\pi^2}\Big) = ${M.X2.toFixed(4)}\,L^2 \\ \sigma_x &= L\sqrt{\frac{1}{12} - \frac{1}{2\pi^2}} = ${M.SIGMA.toFixed(3)}\,L\end{aligned}`)}</div>
      <p>对于宽 ${M.L} nm 的盒子中的电子，σ<sub><i>x</i></sub> = ${M.SIGMA.toFixed(2)} nm。图中画出了 ${M.EXP.n} 次测量：随着次数增加，它们的平均值和展宽趋近于这些值。</p>
      <p>同样的办法适用于 <i>x</i> 的任何函数，例如 ⟨<i>V</i>⟩ = ∫<i>V</i>(<i>x</i>)|Ψ|<sup>2</sup> <i>dx</i>。</p>`,
    cam: { target: [ST.expect, -0.4, 0], az: 0, el: 4, dist: 27 }, lit: 'mean', look: {}, scene: 'expect',
    fig: "测量逐渐填出 |ψ|²",
  },
  {
    kicker: '2.3', title: "作为算符的动量", sub: "p̂ = −iħ ∂/∂x",
    body: `
      <p class="lede">波数确定的波 Ψ = <i>e</i><sup><i>i</i>(<i>kx</i> − ω<i>t</i>)</sup> 具有德布罗意动量 <i>p</i> = ħ<i>k</i>。对它求导，就把那个 <i>k</i> 带了下来：</p>
      <div class="eq">${tex(String.raw`-i\hbar\frac{\partial}{\partial x}e^{i(kx-\omega t)} = \hbar k\,e^{i(kx-\omega t)}`)}</div>
      <p>所以在量子力学中，动量变成了一个<b>算符</b>，一条作用在 Ψ 上的指令：</p>
      <div class="eq">${tex(String.raw`\hat p = -i\hbar\frac{\partial}{\partial x}, \qquad \langle p\rangle = \int \Psi^*\Big(-i\hbar\frac{\partial\Psi}{\partial x}\Big)dx`)}</div>
      <p>平面波是 <i>p̂</i> 的<b>本征函数</b>：作用在它上面，得到的是同一个函数乘以一个数，即它的动量。注意到处都有 |Ψ|<sup>2</sup> = 1：动量确定意味着位置完全未知，这正是不确定性原理所要求的。</p>
      <p><b>例。</b>λ = ${M.PW.lam} nm 的电子有 <i>k</i> = 2π/λ = ${M.PW_K.toFixed(2)} nm<sup>−1</sup>，所以</p>
      <div class="eq">${tex(String.raw`\begin{aligned}p &= \hbar k = ${ts(M.PW_P, 3)}\ \text{kg}\cdot\text{m/s} \\ E &= \frac{\hbar^2k^2}{2m_e} = ${M.PW_E.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>实的波函数，例如盒中的驻波，有 ⟨<i>p</i>⟩ = 0：此时上面的积分是纯虚数，而期望值必须是实数，所以它为零。它由等量的 <i>e</i><sup><i>ikx</i></sup> 和 <i>e</i><sup>−<i>ikx</i></sup> 组成，分别向左和向右运动。</p>`,
    cam: PLANE_CAM, lit: 'wave1', look: {}, scene: 'plane',
    fig: "确定的动量：e^(ikx)",
  },
  {
    kicker: '2.4', title: "薛定谔方程", sub: "Ψ 如何随时间变化",
    body: `
      <p class="lede">埃尔温·薛定谔的方程（1926 年）之于量子力学，就像 <i>F</i> = <i>ma</i> 之于力学：给定现在的 Ψ 和势能 <i>V</i>(<i>x</i>)，它就决定了以后每一时刻的 Ψ。</p>
      <div class="eq">${tex(String.raw`i\hbar\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V(x)\Psi`)}</div>
      <p>右边是<b>哈密顿量</b>，即总能量算符 <i>Ĥ</i> = <i>p̂</i><sup>2</sup>/2<i>m</i> + <i>V</i>，作用在 Ψ 上。</p>
      <p>对于自由粒子（<i>V</i> = 0），如果 ħω = ħ<sup>2</sup><i>k</i><sup>2</sup>/2<i>m</i>，即 <i>E</i> = <i>p</i><sup>2</sup>/2<i>m</i>，平面波就是它的解。由于 ω 按 <i>k</i><sup>2</sup> 增长，波数加倍会使相位转得快四倍（图中的两条螺旋线）。波峰以<b>相速度</b> ω/<i>k</i> = ħ<i>k</i>/2<i>m</i> 移动，是粒子速度的一半。对于 ${M.PW.lam} nm 的电子：<i>v</i> = <i>p</i>/<i>m</i> = ${sci(M.PW_V)} m/s，波峰速度为 ${sci(M.PW_VPH)} m/s。（第 4 章会说明，波包，也就是粒子本身，以全速运动。）</p>
      <p>这个方程是线性的：如果 Ψ<sub>1</sub> 和 Ψ<sub>2</sub> 是解，那么任何 <i>c</i><sub>1</sub>Ψ<sub>1</sub> + <i>c</i><sub>2</sub>Ψ<sub>2</sub> 也是解。这就是双缝背后的<b>叠加原理</b>。而且它使总概率始终保持为 1，所以一旦归一化的波函数，就永远保持归一化。</p>`,
    cam: PLANE_CAM, lit: 'wave2', look: {}, scene: 'plane',
    fig: "k 加倍，ω 变为四倍",
  },
  {
    kicker: '2.5', title: "定态", sub: "分离变量",
    body: `
      <p class="lede">当 <i>V</i> 不依赖于时间时，试取 Ψ(<i>x</i>, <i>t</i>) = ψ(<i>x</i>)φ(<i>t</i>)。方程分成两个：φ(<i>t</i>) = <i>e</i><sup>−<i>iEt</i>/ħ</sup>，而 ψ 必须满足<b>不含时薛定谔方程</b></p>
      <div class="eq">${tex(String.raw`-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + V\psi = E\psi, \quad\text{that is}\quad \hat H\psi = E\psi`)}</div>
      <p>它的解是能量确定的态。在每个这样的态中，只有相位在转动，所以 |Ψ|<sup>2</sup> = |ψ|<sup>2</sup> 永远不变：这就是<b>定态</b>（图的上部）。其中每一个期望值都是常数。</p>
      <p>任何在运动的东西，都是不同能量的定态的叠加。对于其中两个，</p>
      <div class="eq">${tex(String.raw`|\Psi|^2 = \tfrac12\big[\psi_1^2 + \psi_2^2 + 2\psi_1\psi_2\cos\big((E_2 - E_1)t/\hbar\big)\big]`)}</div>
      <p>它以周期 <i>h</i>/(<i>E</i><sub>2</sub> − <i>E</i><sub>1</sub>) 来回晃动（下部）。</p>
      <p><b>例。</b>宽 ${M.L} nm 的盒子中的电子，<i>E</i><sub>1</sub> = ${M.E1.toFixed(3)} eV，<i>E</i><sub>2</sub> = 4<i>E</i><sub>1</sub> = ${M.E2.toFixed(3)} eV（第 3 章）。在 (ψ<sub>1</sub> + ψ<sub>2</sub>)/√2 中：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T &= \frac{h}{E_2 - E_1} = \frac{${ts(M.H_EV, 3)}\ \text{eV}\cdot\text{s}}{${M.DE.toFixed(3)}\ \text{eV}} = ${M.PERIOD.toFixed(2)}\ \text{fs} \\ \langle x\rangle &= \frac{L}{2} - \frac{16L}{9\pi^2}\cos\omega t\end{aligned}`)}</div>
      <p>⟨<i>x</i>⟩ 在中点两侧各摆动 ${M.XAMP.toFixed(3)}<i>L</i>。能量的测量给出 ${M.E1.toFixed(3)} eV 或 ${M.E2.toFixed(3)} eV，各占一半，绝不会给出平均值 ${M.E_MEAN.toFixed(3)} eV。</p>`,
    cam: { target: [ST.slosh, -1.4, 0], az: 14, el: 8, dist: 30 }, lit: 'super', look: {}, scene: 'slosh',
    fig: "一个定态，以及两个晃动的态",
  },
];

export const PLATES = {
  wave1: { text: "平面波 e^(i(kx − ωt))，画成螺旋线：实部向上，虚部指向你。左端的箭头是 x = 0 处的 ψ，在复平面上表示为一个点，以 ω 转动。", facts: () => [['momentum', "p = ħk"], ['|ψ|²', "处处为 1"]] },
  wave2: { text: "波数为两倍的波：动量为两倍，能量为四倍，所以它的相位转得快四倍。", facts: () => [['k', '2k'], ["ω = ħk²/2m", '4ω']] },
  modsq: { text: "平面波的概率密度：在每个 x 处都相同。动量确定，位置就完全未知。", facts: () => [['|e^(iθ)|²', '1']] },
  walls: { text: "无限深方势阱的墙：粒子不可能越过它们，所以那里 ψ 为零。", facts: () => [['width', 'L']] },
  psi: { text: "波函数本身。它的值不是概率；它可以是负的，也可以是复数。", facts: () => [['ψ(x)', "√(2/L) sin(πx/L)"], ['units', '1/√length']] },
  rho: { text: "概率密度 |ψ|²：每单位长度的概率。它的总面积为 1。", facts: () => [['peak', "在 x = L/2 处为 2/L"], ['area', '1']] },
  area: { text: "在 0 和 b 之间找到粒子的概率：|ψ|² 在到 b 为止下的面积。", facts: s => { const b = M.bornB(s.c); return [['b', `${b.toFixed(2)}L`], ['P(0 < x < b)', M.wellP(1, b, 1).toFixed(3)]]; } },
  hist: { text: "测得位置的直方图，每个位置来自一个处于同一态的新粒子，按比例缩放使其面积为 1。", facts: s => [['measurements', `${M.expN(s.c)}`]] },
  density: { text: "|ψ|²，随着测量次数增多，直方图趋近的曲线。", facts: () => [['⟨x⟩', '0.5L'], ['σx', `${M.SIGMA.toFixed(3)}L`]] },
  mean: { text: "测量值的累积平均，趋近于 ⟨x⟩ = ∫x|ψ|² dx = L/2。", facts: s => { const n = M.expN(s.c); return [["目前的平均值", n > 1 ? `${M.runMean(n).toFixed(3)}L` : '—'], ['⟨x⟩', '0.500L']]; } },
  spread: { text: "平均值两侧各一个标准差，趋近于 σx。", facts: s => { const n = M.expN(s.c); return [["目前的展宽", n > 1 ? `${M.runSigma(n).toFixed(3)}L` : '—'], ['σx', `${M.SIGMA.toFixed(3)}L`]]; } },
  stat: { text: "基态 Ψ₁ = φ₁(x)e^(−iE₁t/ħ)。它的形状永远不变；只有相位在转动。", facts: () => [["E₁（1 nm，电子）", `${M.E1.toFixed(3)} eV`]] },
  statrho: { text: "|Ψ₁|² = |φ₁|²：相位抵消了，所以概率密度在每一时刻都相同。", facts: () => [["随时间变化", 'no']] },
  super: { text: "(φ₁ + φ₂)/√2 的 |Ψ|²。交叉项以 (E₂ − E₁)/ħ 转动，所以概率从一侧晃到另一侧。", facts: s => [['period', `${M.PERIOD.toFixed(2)} fs`], ["当前的 ⟨x⟩", `${M.xMean(M.sloshW(s.c)).toFixed(2)}L`]] },
  xmean: { text: "⟨x⟩ = L/2 − (16L/9π²) cos ωt，绕势阱的中点摆动。", facts: s => [['⟨x⟩', `${M.xMean(M.sloshW(s.c)).toFixed(3)}L`], ['amplitude', `${M.XAMP.toFixed(3)}L`]] },
};
