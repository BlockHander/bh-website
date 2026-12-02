// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const VEC_CAM = { target: [ST.vec + 0.2, -0.2, 0], az: 22, el: 14, dist: 30 };

export const PAGES = [
  {
    kicker: "第 5 章", title: "形式体系", sub: "态是矢量，可观测量是算符",
    body: `
      <p class="lede">波函数可以相加、数乘，也有重叠，就像箭头一样。量子力学把这一点当真：态是可能态空间中一个长度为 1 的矢量，可测量的量是作用在这些矢量上的算符，每一个概率都是一个投影的平方。</p>
      <p>图中显示的是一个有三个基态的空间中的一个态。它在三个坐标轴上的分量就是振幅；它们的平方，也就是柱条，是在各个基态中找到系统的概率，而且加起来总是 1。</p>
      <p>这是每一个量子系统的语言，从电子的自旋（二维）到直线上的粒子（无穷多维）都是如此。本章列出它的规则：狄拉克记号、厄米算符、测量公设、对易子与广义不确定性原理，以及时间演化。</p>`,
    cam: VEC_CAM, lit: 'probs', look: {}, scene: 'vec',
    fig: "态是一个单位矢量",
  },
  {
    kicker: '5.1', title: "态即矢量", sub: "右矢、左矢与内积",
    body: `
      <p class="lede">保罗·狄拉克的记号把态写成一个<b>右矢</b> |ψ⟩。右矢存在于带有内积的复矢量空间之中，这样的空间叫<b>希尔伯特空间</b>。对于波函数，内积是一个积分：</p>
      <div class="eq">${tex(String.raw`\langle\phi|\psi\rangle = \int \phi^*(x)\,\psi(x)\,dx, \qquad \langle\phi|\psi\rangle^* = \langle\psi|\phi\rangle`)}</div>
      <p>⟨φ| 是一个<b>左矢</b>：括号的左半边。当 ⟨ψ|ψ⟩ = 1 时，态是归一化的。给定一组正交归一基 |<i>n</i>⟩（⟨<i>m</i>|<i>n</i>⟩ = δ<sub><i>mn</i></sub>），任何态都是基右矢之和，其分量由投影求出：</p>
      <div class="eq">${tex(String.raw`|\psi\rangle = \sum_n c_n|n\rangle, \qquad c_n = \langle n|\psi\rangle, \qquad \sum_n |c_n|^2 = 1`)}</div>
      <p>第 3 章的势阱 φ<sub><i>n</i></sub> 就是这样的一组基，那里的 <i>c</i><sub><i>n</i></sub> 正是这些分量。</p>
      <p><b>例。</b>在三维中，|ψ⟩ = (|1⟩ + 2|2⟩ + 3|3⟩)/√14。它的概率为</p>
      <div class="eq">${tex(String.raw`\frac{1}{14} = ${M.PROBS[0].toFixed(3)}, \quad \frac{4}{14} = ${M.PROBS[1].toFixed(3)}, \quad \frac{9}{14} = ${M.PROBS[2].toFixed(3)}`)}</div>
      <p>取 |φ⟩ = (|1⟩ + |2⟩)/√2，重叠为 ⟨φ|ψ⟩ = (1 + 2)/√28 = ${M.OVERLAP.toFixed(3)}，而 |⟨φ|ψ⟩|<sup>2</sup> = 9/28 = ${M.OVERLAP2.toFixed(3)} 就是处于 |ψ⟩ 的系统在 |φ⟩ 中被找到的概率。</p>`,
    cam: VEC_CAM, lit: 'comps', look: {}, scene: 'vec',
    fig: "分量就是投影",
  },
  {
    kicker: '5.2', title: "可观测量", sub: "厄米算符，实本征值",
    body: `
      <p class="lede">每一个可测量的量，即<b>可观测量</b>，都是一个线性算符 <i>Â</i>。它在 |ψ⟩ 中的期望值是 ⟨ψ|<i>Â</i>|ψ⟩，而由于对每个态测得的平均值都必须是实数，<i>Â</i> 必须是<b>厄米的</b>，即等于它自己的共轭转置：</p>
      <div class="eq">${tex(String.raw`\langle\phi|\hat A\psi\rangle = \langle\hat A\phi|\psi\rangle, \qquad A_{mn} = A_{nm}^*`)}</div>
      <p>算符的特殊态是它的<b>本征矢量</b>：<i>Â</i>|<i>a</i>⟩ = <i>a</i>|<i>a</i>⟩。对于厄米算符，本征值 <i>a</i> 是实数，对应不同本征值的本征矢量互相正交，并且构成一组完备基。图中把</p>
      <div class="eq">${tex(String.raw`A = \begin{pmatrix}2 & 1\\ 1 & 2\end{pmatrix}`)}</div>
      <p>作用在每一个单位矢量上。多数矢量既被拉伸又被转了方向。只有两个方向只被拉伸：(1, 1)/√2 被拉伸了 ${M.EIG[0].val} 倍，(1, −1)/√2 被拉伸了 ${M.EIG[1].val} 倍。它们就是本征矢量，而且互相垂直。</p>
      <p>常见的算符有：<i>x̂</i> 是乘以 <i>x</i>，<i>p̂</i> = −<i>i</i>ħ <i>d</i>/<i>dx</i>，以及哈密顿算符 <i>Ĥ</i> = <i>p̂</i><sup>2</sup>/2<i>m</i> + <i>V</i>(<i>x̂</i>)，它的本征矢量就是第 3 章的定态。位置和动量有连续谱：它们的“本征函数” δ(<i>x</i> − <i>x</i><sub>0</sub>) 和 <i>e</i><sup><i>ipx</i>/ħ</sup> 不能归一化，要通过积分而不是求和来使用。</p>`,
    cam: { target: [ST.herm, -0.4, 0], az: 0, el: 4, dist: 26 }, lit: 'test', look: {}, scene: 'herm',
    fig: "本征矢量保持方向不变",
  },
  {
    kicker: '5.3', title: "测量", sub: "得到一个本征值，然后变成新的态",
    body: `
      <p class="lede">测量公设分为三部分：</p>
      <p>1. 对 <i>A</i> 的测量得到 <i>Â</i> 的某一个本征值 <i>a</i><sub><i>n</i></sub>，不会得到别的值。<br>2. 得到 <i>a</i><sub><i>n</i></sub> 的概率是 |⟨<i>a</i><sub><i>n</i></sub>|ψ⟩|<sup>2</sup>（玻恩定则）。<br>3. 测量之后立刻，态变成 |<i>a</i><sub><i>n</i></sub>⟩：马上再测一次，会得到相同的结果。</p>
      <p>第 3 步，即<b>坍缩</b>，并不是由薛定谔方程给出的，它在物理上意味着什么至今仍有争论（哥本哈根诠释、多世界诠释、退相干）。但用来计算会看到什么结果的规则是毫无疑问的。</p>
      <p><b>例。</b>取上一页的算符 <i>A</i>，其本征值为 3 和 1，以及态</p>
      <div class="eq">${tex(String.raw`|\psi\rangle = \frac{\sqrt3}{2}|a_1\rangle + \frac12|a_2\rangle`)}</div>
      <p>（图中把它画在与 |<i>a</i><sub>1</sub>⟩ 成 ${M.MS.th}° 的位置）。每次测量以概率 ${M.P1.toFixed(2)} 得到 3，或以概率 ${M.P2.toFixed(2)} 得到 1，箭头随即落到那条轴上。对许多份相同的系统：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\langle A\rangle &= (0.75)(3) + (0.25)(1) = ${M.MEAN_A.toFixed(1)} \\ \sigma_A &= \sqrt{(0.75)(9) + (0.25)(1) - 2.5^2} = ${M.SIG_A.toFixed(3)}\end{aligned}`)}</div>
      <p>任何一次测量都不会得到 2.5。如果 |ψ⟩ 是一个本征矢量，σ<sub><i>A</i></sub> 就是零：结果是确定的。</p>`,
    cam: { target: [ST.measure, -0.2, 0], az: 0, el: 4, dist: 27 }, lit: 'mstate', look: {}, scene: 'measure',
    fig: "测量：态落到某条轴上",
  },
  {
    kicker: '5.4', title: "对易子与不确定性", sub: "[x̂, p̂] = iħ",
    body: `
      <p class="lede">算符不一定可以交换：<i>ÂB̂</i> 可能不同于 <i>B̂Â</i>。转动就是例子（图中把一本书转 90°，先绕 <i>x</i> 轴后绕 <i>z</i> 轴，与先绕 <i>z</i> 轴后绕 <i>x</i> 轴，结果不同）。<b>对易子</b>衡量这种差别：</p>
      <div class="eq">${tex(String.raw`[\hat A, \hat B] = \hat A\hat B - \hat B\hat A, \qquad [\hat x, \hat p] = i\hbar`)}</div>
      <p>第二式可以通过作用在任意函数 <i>f</i> 上得到：<i>x</i>(−<i>i</i>ħ<i>f</i>′) − (−<i>i</i>ħ)(<i>xf</i>)′ = <i>i</i>ħ<i>f</i>。对于任意两个可观测量，罗伯逊不等式（1929 年）成立：</p>
      <div class="eq">${tex(String.raw`\sigma_A\,\sigma_B \ge \frac12\big|\langle[\hat A, \hat B]\rangle\big|`)}</div>
      <p>取 <i>x</i> 和 <i>p</i>，就是海森堡的 σ<sub><i>x</i></sub>σ<sub><i>p</i></sub> ≥ ħ/2。可以交换的可观测量是<b>相容的</b>：它们有共同的本征矢量基，可以同时被精确知道，比如氢原子的 <i>Ĥ</i>、<i>L̂</i><sup>2</sup> 和 <i>L̂<sub>z</sub></i>（第 6 章）。不相容的则不行：角动量的三个分量满足 [<i>L̂<sub>x</sub></i>, <i>L̂<sub>y</sub></i>] = <i>i</i>ħ<i>L̂<sub>z</sub></i>，与它们所生成的转动遵循同一条规则。</p>
      <p>时间不是算符，但<b>能量–时间</b>关系在以下意义上成立：持续时间为 τ 的态，能量展宽约为 ħ/τ。氢的 2p 态寿命为 τ = ${M.TAU2P * 1e9} ns，所以它的谱线有自然宽度 ħ/τ = ${sci(M.WIDTH_EV)} eV，即 1/(2πτ) ≈ ${f(M.WIDTH_HZ / 1e6, 0)} MHz。</p>`,
    cam: { target: [ST.commute, -1.0, 0], az: 18, el: 16, dist: 26 }, lit: 'zthenx', look: {}, scene: 'commute',
    fig: "两次转动，两种顺序，两种结果",
  },
  {
    kicker: '5.5', title: "时间演化", sub: "埃伦费斯特：平均值按经典方式运动",
    body: `
      <p class="lede">对于不含时的 <i>Ĥ</i>，薛定谔方程 <i>i</i>ħ <i>d</i>|ψ⟩/<i>dt</i> = <i>Ĥ</i>|ψ⟩ 的解由<b>时间演化算符</b>给出：</p>
      <div class="eq">${tex(String.raw`|\psi(t)\rangle = e^{-i\hat Ht/\hbar}|\psi(0)\rangle = \sum_n c_n e^{-iE_nt/\hbar}|n\rangle`)}</div>
      <p>它是幺正的：它转动态矢量而不改变其长度，所以概率守恒。任何期望值按下式变化：</p>
      <div class="eq">${tex(String.raw`\frac{d\langle Q\rangle}{dt} = \frac{i}{\hbar}\langle[\hat H, \hat Q]\rangle + \Big\langle\frac{\partial\hat Q}{\partial t}\Big\rangle`)}</div>
      <p>因此与 <i>Ĥ</i> 对易的可观测量是<b>守恒的</b>。对于 <i>x</i> 和 <i>p</i>，它给出<b>埃伦费斯特定理</b>（1927 年）：</p>
      <div class="eq">${tex(String.raw`\frac{d\langle x\rangle}{dt} = \frac{\langle p\rangle}{m}, \qquad \frac{d\langle p\rangle}{dt} = -\Big\langle\frac{\partial V}{\partial x}\Big\rangle`)}</div>
      <p>平均值服从牛顿定律，其中的力是对波包取平均的。当力在波包范围内几乎不变时（对任何大的物体都是如此），中心的运动与经典粒子完全一样。对于谐振子，力是 <i>x</i> 的线性函数，所以无论波包多大，这一结论都严格成立：一个被拉离平衡位置的基态高斯波包（即<b>相干态</b>，见图）来回摆动，⟨<i>x</i>⟩ = <i>x</i><sub>0</sub> cos ω<i>t</i>，形状保持不变。激光就处于这类相干态。</p>`,
    cam: { target: [ST.ehren, -0.6, 0], az: 0, el: 4, dist: 25 }, lit: 'cohere', look: {}, scene: 'ehren',
    fig: "波包与小球一起摆动",
  },
];

export const PLATES = {
  basis: { text: "三个正交归一的基态：每个长度为 1，每个都与其他两个垂直。", facts: () => [['⟨m|n⟩', 'δₘₙ']] },
  state: { text: "态 |ψ⟩：一个长度为 1 的矢量。它的方向才是物理，整体相位不是。", facts: s => [['|ψ⟩', `(${M.vecAt(s.c).map(c => c.toFixed(2)).join(', ')})`]] },
  comps: { text: "分量 cₙ = ⟨n|ψ⟩：|ψ⟩ 沿各个基态伸出多远。", facts: s => M.vecAt(s.c).map((c, i) => [`c${'₁₂₃'[i]}`, c.toFixed(3)]) },
  probs: { text: "找到各个基态的概率 |cₙ|²。它们加起来等于 1，因为 |ψ⟩ 的长度为 1。", facts: s => M.vecAt(s.c).map((c, i) => [`|c${'₁₂₃'[i]}|²`, (c * c).toFixed(3)]) },
  circle: { text: "平面内的每一个单位矢量。", facts: () => [] },
  ellipse: { text: "算符 A 对其中每一个矢量的作用：圆变成椭圆，椭圆的两条轴就是本征矢量。", facts: () => [['semi-axes', "3 和 1"]] },
  eigen: { text: "A 的本征矢量，彼此垂直。沿着它们，A 只是把矢量拉伸，倍数就是本征值。", facts: () => M.EIG.map(e => [`eigenvalue ${e.val}`, `(${e.vec.map(x => x.toFixed(3)).join(', ')})`]) },
  test: { text: "一个试探矢量 v（蓝色）和 Av（红色）一起转动。只有在本征矢量上，它们才指向同一方向。", facts: s => { const th = M.hermTh(s.c), v = [Math.cos(th), Math.sin(th)], w = M.apply(M.A, v); return [['v', `(${v.map(x => x.toFixed(2)).join(', ')})`], ["Av", `(${w.map(x => x.toFixed(2)).join(', ')})`]]; } },
  axes: { text: "A 的本征矢量：对 A 的测量之后，系统只可能留在这些态上。", facts: () => [['|a₁⟩', "值 3"], ['|a₂⟩', "值 1"]] },
  mstate: { text: "每次试验：新制备一份与 |a₁⟩ 成 30° 的态，然后测量。四次中有三次它落到 |a₁⟩ 上。", facts: s => { const t = M.trialAt(s.c); return [['P(3)', M.P1.toFixed(2)], ['P(1)', M.P2.toFixed(2)], ["本次试验", t.snap > 0.5 ? `${t.out ? 1 : 3}` : '—']]; } },
  counts: { text: "到目前为止各个结果所占的比例，以及预测的 3/4 和 1/4（黑线）。", facts: s => { const t = M.trialAt(s.c); return [['trials', `${t.n}`], ["得到 3", `${t.n1}`]]; } },
  xthenz: { text: "一本书先绕 x 轴转 90°，再绕 z 轴转 90°。", facts: () => [['order', 'Rz·Rx']] },
  zthenx: { text: "同样的两次转动，顺序相反：先绕 z 轴转 90°，再绕 x 轴转 90°。书最后的朝向不同，因为转动不可交换。", facts: () => [['order', 'Rx·Rz'], ["[Lx, Ly]", 'iħLz']] },
  raxes: { text: "转动所绕的轴：x 轴向右，z 轴指向你。", facts: () => [] },
  well5: { text: "一个谐振势，V = ½mω²x²。", facts: () => [] },
  cohere: { text: "一个相干态：基态的高斯波包被平移后，来回摆动而不展宽。它的中心是 ⟨x⟩。", facts: s => [['⟨x⟩', M.ehX(s.c).toFixed(2)]] },
  classic: { text: "一个从同一位置释放的经典小球。因为力是 x 的线性函数，埃伦费斯特定理使 ⟨x⟩ 与它严格同步。", facts: s => [['x', M.ehX(s.c).toFixed(2)]] },
};
