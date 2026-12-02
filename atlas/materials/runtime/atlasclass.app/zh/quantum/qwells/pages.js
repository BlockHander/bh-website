// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const OSC_CAM = { target: [ST.osc + 0.6, -0.2, 0], az: 0, el: 4, dist: 29 };
const S = M.FIN.states;

export const PAGES = [
  {
    kicker: "第 3 章", title: "束缚态", sub: "势阱、能级与谐振子",
    body: `
      <p class="lede">把一个粒子限制在某个区域内，不管是用墙、弹簧还是吸引力，它的能量就不能再取任意值了。只有某些驻波能够容纳其中，每一个都有自己的能量。量子力学中“量子”一词就来源于此。</p>
      <p>图中展示的是最简单的情形：被困在两堵不可穿透的墙之间的粒子。它的允许能量按 1、4、9、16…… 增长，每个允许的态都是一个驻波，比上一个多一个波腹。</p>
      <p>本章对三种势能求解不含时薛定谔方程 <i>Ĥ</i>ψ = <i>E</i>ψ：无限深方势阱、有限深势阱和谐振子，并说明任何态是怎样由这些能量态构成的。</p>`,
    cam: { target: [ST.well - 0.4, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'wstates', look: {}, scene: 'well',
    fig: "盒中的粒子：能级正比于 n²",
  },
  {
    kicker: '3.1', title: "无限深方势阱", sub: "Eₙ = n²π²ħ²/2mL²",
    body: `
      <p class="lede">设 0 &lt; <i>x</i> &lt; <i>L</i> 时 <i>V</i> = 0，在此之外 <i>V</i> = ∞。粒子不能处在墙中，所以那里 ψ = 0，又因为 ψ 是连续的，ψ(0) = ψ(<i>L</i>) = 0。在内部，方程为 −(ħ<sup>2</sup>/2<i>m</i>)ψ″ = <i>E</i>ψ，其解为 sin <i>kx</i>，<i>E</i> = ħ<sup>2</sup><i>k</i><sup>2</sup>/2<i>m</i>。</p>
      <p>要使 <i>x</i> = <i>L</i> 处为零，需要 <i>kL</i> = <i>n</i>π：盒子里恰好容纳整数个半波长。于是</p>
      <div class="eq">${tex(String.raw`\psi_n(x) = \sqrt{\frac{2}{L}}\sin\frac{n\pi x}{L}, \qquad E_n = \frac{n^2\pi^2\hbar^2}{2mL^2}, \quad n = 1, 2, 3, \dots`)}</div>
      <p>没有 <i>n</i> = 0：否则 ψ 到处为零。最低能量不为零，这正是不确定性原理对被限制的粒子所要求的。</p>
      <p><b>例。</b>一个电子在宽 ${M.L} nm 的盒子里：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E_1 &= \frac{\pi^2(\hbar c)^2}{2m_ec^2L^2} = \frac{\pi^2(197.3\ \text{eV}\cdot\text{nm})^2}{2(511\,000\ \text{eV})(1\ \text{nm})^2} \\ &= ${M.E[0].toFixed(3)}\ \text{eV}\end{aligned}`)}</div>
      <p>所以 <i>E</i><sub>2</sub> = ${M.E[1].toFixed(3)} eV，<i>E</i><sub>3</sub> = ${M.E[2].toFixed(3)} eV。从 2 跃迁到 1 放出 ${(M.E[1] - M.E[0]).toFixed(3)} eV，是一个 ${f(M.LAM21, 0)} nm 的红外光子。把盒子缩小一半，每个能级都升高到四倍：这就是越小的量子点发光越偏蓝的原因。</p>
      <p>一个质子被关在与原子核一样大的盒子里，${M.NUC.L} fm，<i>E</i><sub>1</sub> = ${M.NUC_E1.toFixed(1)} MeV：更大的质量和小得多的盒子，把能量标度从 eV 推到了 MeV，这正是核物理的能量。</p>`,
    cam: { target: [ST.well - 0.4, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'wlevels', look: {}, scene: 'well',
    fig: "能级为 E₁ 的 1、4、9、16 倍",
  },
  {
    kicker: '3.2', title: "叠加与完备性", sub: "任何态都是 φₙ 之和",
    body: `
      <p class="lede">势阱的各个态是<b>正交归一的</b>，∫ψ<sub><i>m</i></sub>ψ<sub><i>n</i></sub> <i>dx</i> = δ<sub><i>mn</i></sub>（<i>m</i> = <i>n</i> 时为 1，否则为 0），而且是<b>完备的</b>：盒子中任何允许的函数都是它们的和（傅里叶正弦级数），</p>
      <div class="eq">${tex(String.raw`\Psi(x,0) = \sum_n c_n\psi_n(x), \qquad c_n = \int \psi_n(x)\,\Psi(x,0)\,dx`)}</div>
      <p>每一项以各自的相位 <i>e</i><sup>−<i>iE<sub>n</sub>t</i>/ħ</sup> 演化，这就是对任何初态求解这个方程的办法。而且这些系数有物理意义：能量的测量以概率 |<i>c</i><sub><i>n</i></sub>|<sup>2</sup> 得到 <i>E</i><sub><i>n</i></sub>，所以</p>
      <div class="eq">${tex(String.raw`\sum_n |c_n|^2 = 1, \qquad \langle H\rangle = \sum_n |c_n|^2 E_n`)}</div>
      <p>图中逐项构造了一个均匀分布在盒子左半边的粒子。系数 |<i>c</i><sub><i>n</i></sub>|<sup>2</sup>（蓝色）是各个能量的概率，它们加起来趋近于 1。</p>
      <p><b>例。</b>Ψ = √(30/<i>L</i><sup>5</sup>) <i>x</i>(<i>L</i> − <i>x</i>) 对奇数 <i>n</i> 有 <i>c</i><sub><i>n</i></sub> = 8√15/(<i>n</i>π)<sup>3</sup>，对偶数 <i>n</i> 为 0（这个态关于中点对称，所以反对称的态不出现）。于是</p>
      <div class="eq">${tex(String.raw`|c_1|^2 = \frac{960}{\pi^6} = ${M.PAR_C1SQ.toFixed(4)}, \qquad \langle H\rangle = \frac{5\hbar^2}{mL^2} = ${M.PAR_H.toFixed(4)}\,E_1`)}</div>
      <p>这条抛物线几乎就是基态，它的平均能量只比 <i>E</i><sub>1</sub> 略高一点。它永远不会低于它：没有任何态的 ⟨<i>H</i>⟩ 低于最低能级，这就是变分法背后的思想。</p>`,
    cam: { target: [ST.expand, -1.6, 0], az: 0, el: 4, dist: 28 }, lit: 'sum', look: {}, scene: 'expand',
    fig: "用 φₙ 构造一个态",
  },
  {
    kicker: '3.3', title: "有限深方势阱", sub: "禁区中的尾部",
    body: `
      <p class="lede">让势阱壁变成有限高：宽度为 <i>L</i> 的势阱内 <i>V</i> = 0，势阱外 <i>V</i> = <i>V</i><sub>0</sub>。对于束缚态（<i>E</i> &lt; <i>V</i><sub>0</sub>），在内部 ψ 仍像以前一样振荡。在外部，经典粒子绝不可能到达的地方，方程变为 ψ″ = κ<sup>2</sup>ψ，其中</p>
      <div class="eq">${tex(String.raw`\kappa = \frac{\sqrt{2m(V_0 - E)}}{\hbar}, \qquad \psi \propto e^{-\kappa|x|}`)}</div>
      <p>波渗入势阱壁，并在一段<b>穿透深度</b> 1/κ 内衰减消失。在势阱壁处匹配 ψ 和 ψ′，得到一个只有某些能量才满足的条件。令 <i>z</i> = <i>kL</i>/2，<i>z</i><sub>0</sub> = (<i>L</i>/2)√(2<i>mV</i><sub>0</sub>)/ħ，偶态满足 <i>z</i> tan <i>z</i> = √(<i>z</i><sub>0</sub><sup>2</sup> − <i>z</i><sup>2</sup>)，奇态满足 −<i>z</i> cot <i>z</i> = √(<i>z</i><sub>0</sub><sup>2</sup> − <i>z</i><sup>2</sup>)，用数值方法求解。</p>
      <p><b>例。</b>一个电子处在深 ${M.FW.V0.toFixed(2)} eV、宽 ${M.FW.L.toFixed(2)} nm 的势阱中：<i>z</i><sub>0</sub> = ${M.FIN.z0.toFixed(3)}，允许有 ${M.FIN_N} 个束缚态（<i>z</i><sub>0</sub> 每超过 π/2 就多一个，向上取整）：</p>
      <table class="data">
        <tr><th></th>${S.map((_, j) => `<td><i>n</i> = ${j + 1}</td>`).join('')}</tr>
        <tr><th><i>E</i> (eV)</th>${S.map(s => `<td>${s.E.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>无限深势阱</th>${M.FIN_INF.map(e => `<td>${e.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>1/κ (nm)</th>${M.FIN_DEPTH.map(d => `<td>${d.toFixed(3)}</td>`).join('')}</tr>
      </table>
      <p>每个能级都低于无限深势阱的对应能级：泄漏出去使波实际上更宽，所以波长更长。最上面的态最靠近阱口，泄漏得最远。一维势阱不论多浅，总至少有一个束缚态。</p>`,
    cam: { target: [ST.finite + 0.3, -0.6, 0], az: 0, el: 4, dist: 28 }, lit: 'bound', look: {}, scene: 'finite',
    fig: "三个束缚态，渗入势阱壁中",
  },
  {
    kicker: '3.4', title: "谐振子", sub: "Eₙ = (n + ½)ħω",
    body: `
      <p class="lede">在任何光滑山谷的底部附近，势能都是一条抛物线，<i>V</i> = ½<i>m</i>ω<sup>2</sup><i>x</i><sup>2</sup>。所以量子谐振子描述分子的振动、固体中的原子，以及像普朗克猜测的那样，光的每一个模式。</p>
      <p>它的能级是等间距的：</p>
      <div class="eq">${tex(String.raw`E_n = \Big(n + \frac12\Big)\hbar\omega, \quad n = 0, 1, 2, \dots \qquad \psi_0 = \Big(\frac{m\omega}{\pi\hbar}\Big)^{1/4}e^{-m\omega x^2/2\hbar}`)}</div>
      <p>基态是一个高斯函数，带有<b>零点能</b> ½ħω：振子永远不可能完全静止。每个 φ<sub><i>n</i></sub> 是一个 <i>n</i> 次埃尔米特多项式乘以那个高斯函数，有 <i>n</i> 个节点。</p>
      <p>能量为 <i>E</i> 的经典振子在 <i>V</i> = <i>E</i> 处折返。量子振子则会在这些<b>转折点</b>之外被发现：在基态中，有 ${(100 * M.HO_OUTSIDE).toFixed(1)}% 的时间（1 − erf 1，红色的尾部）。</p>
      <p><b>例。</b>一氧化碳吸收波数为 ${M.CO.nu} cm<sup>−1</sup> 的红外光，这是从 <i>n</i> = 0 到 1 的跃迁。把化学键看作弹簧：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\hbar\omega &= hc\,\tilde\nu = ${M.CO_HW.toFixed(4)}\ \text{eV}, \quad \lambda = ${M.CO_LAM.toFixed(2)}\ \mu\text{m} \\ E_0 &= \tfrac12\hbar\omega = ${M.CO_ZPE.toFixed(3)}\ \text{eV} \\ \sqrt{\hbar/\mu\omega} &= ${M.CO_X0.toFixed(1)}\ \text{pm}\end{aligned}`)}</div>
      <p>其中 μ = ${(M.CO_MU / M.U).toFixed(3)} u 是 C 和 O 的约化质量。即使在绝对零度，两个原子也会抖动约 ${M.CO_X0.toFixed(0)} pm，而键长为 113 pm。</p>`,
    cam: OSC_CAM, lit: 'outside', look: {}, scene: 'osc',
    fig: "抛物线中等间距的能级",
  },
  {
    kicker: '3.5', title: "阶梯算符", sub: "a⁺ 和 a⁻ 沿能级上下攀登",
    body: `
      <p class="lede">狄拉克不解微分方程就找到了振子的能级。定义</p>
      <div class="eq">${tex(String.raw`\hat a_\pm = \frac{1}{\sqrt{2\hbar m\omega}}\big(\mp i\hat p + m\omega\hat x\big)`)}</div>
      <p>由 [<i>x̂</i>, <i>p̂</i>] = <i>i</i>ħ（第 5 章）可得</p>
      <div class="eq">${tex(String.raw`[\hat a_-, \hat a_+] = 1, \qquad \hat H = \hbar\omega\Big(\hat a_+\hat a_- + \frac12\Big)`)}</div>
      <p>于是 <i>Ĥ</i>(<i>â</i><sub>+</sub>ψ) = (<i>E</i> + ħω)(<i>â</i><sub>+</sub>ψ)：<i>â</i><sub>+</sub> 把能量为 <i>E</i> 的态变成能量为 <i>E</i> + ħω 的态，<i>â</i><sub>−</sub> 则变成能量为 <i>E</i> − ħω 的态。它们就是<b>升算符和降算符</b>。对归一化的态 |<i>n</i>⟩，</p>
      <div class="eq">${tex(String.raw`\hat a_+|n\rangle = \sqrt{n+1}\,|n+1\rangle, \qquad \hat a_-|n\rangle = \sqrt{n}\,|n-1\rangle`)}</div>
      <p>阶梯必须有最底下的一级，因为能量不能低于势能的底部：<i>â</i><sub>−</sub>|0⟩ = 0。这个一阶方程立即给出高斯形的基态，且 <i>Ĥ</i>|0⟩ = ½ħω|0⟩。其他每个态都是 |<i>n</i>⟩ = (<i>â</i><sub>+</sub>)<sup><i>n</i></sup>|0⟩/√<i>n</i>!。</p>
      <p>同样的代数贯穿整个物理学。在光的量子理论中，<i>â</i><sub>+</sub> 在一个模式中产生一个光子，<i>â</i><sub>−</sub> 消灭一个光子：普朗克的能量块 <i>nhf</i> 就是这个阶梯的各级。</p>`,
    cam: OSC_CAM, lit: 'ladder', look: {}, scene: 'osc',
    fig: "用 a⁺ 上升，用 a⁻ 下降",
  },
];

export const PLATES = {
  walls: { text: "无限高的墙：粒子绝不可能处在墙里，所以它的波函数在两端为零。", facts: () => [["宽度 L", `${M.L} nm（电子）`]] },
  wlevels: { text: "允许的能量 Eₙ = n²E₁，按比例画出：是最低能级的 1、4、9、16 倍。", facts: () => M.E.map((e, i) => [`E${'₁₂₃₄'[i]}`, `${e.toFixed(3)} eV`]) },
  wstates: { text: "定态，各画在自己的能级上：盒子里恰好有整数个半波长。每个态以自己的频率 Eₙ/ħ 起伏。", facts: () => [['φₙ', "√(2/L) sin(nπx/L)"], ["内部的节点", "n − 1"]] },
  target: { text: "要构造的态：粒子均匀分布在盒子的左半边，那里 ψ = √(2/L)，别处为 0。", facts: () => [['cₙ', "2(1 − cos(nπ/2))/(nπ)"]] },
  sum: { text: "前 N 项 cₙφₙ 之和。每增加一项，台阶就更陡一些；跃变处的过冲始终不会完全消失（吉布斯现象）。", facts: s => [['terms', `${M.expandN(s.c)}`]] },
  coefs: { text: "每个 |cₙ|²：测量能量得到 Eₙ 的概率。每四项就有一项为零。", facts: s => { const N = M.expandN(s.c); return [['|c₁|²', (M.cHalf(1) ** 2).toFixed(3)], ['|c₂|²', (M.cHalf(2) ** 2).toFixed(3)], [`求和到 n = ${N}`, M.HALF_SUM(N).toFixed(3)]]; } },
  pot: { text: `一个有限深势阱：内部 V = 0，外部 ${M.FW.V0.toFixed(2)} eV。`, facts: () => [["深度 V₀", `${M.FW.V0.toFixed(2)} eV`], ['width', `${M.FW.L.toFixed(2)} nm`], ['z₀', M.FIN.z0.toFixed(3)]] },
  leak: { text: "在 E < V 的地方，经典粒子绝不可能出现。量子粒子却能在那里被发现，它的波按 e^(−κ|x|) 衰减。", facts: () => S.map((s, j) => [`1/κ，能级 ${j + 1}`, `${M.FIN_DEPTH[j].toFixed(3)} nm`]) },
  flevels: { text: "束缚能级，共三个：在这些能量下，两侧衰减的尾部才能与内部的波匹配起来。", facts: () => S.map((s, j) => [`level ${j + 1}`, `${s.E.toFixed(3)} eV`]) },
  olevels: { text: "振子的能级 (n + ½)ħω：等间距，从底部上方半个台阶处开始。", facts: () => [['spacing', 'ħω'], ['lowest', '½ħω']] },
  ostates: { text: "定态 φₙ，各在自己的能级上：有 n 个节点，n 越大分布越宽，每个都以 (n + ½)ω 起伏。", facts: () => [['φ₀', "高斯函数"], ['φₙ', 'Hₙ(ξ)e^(−ξ²/2)']] },
  inf: { text: "相同宽度的无限深势阱最低的两个能级，用来对比：有限深势阱的能级更低。", facts: () => M.FIN_INF.slice(0, 2).map((e, j) => [`level ${j + 1}`, `${e.toFixed(3)} eV`]) },
  bound: { text: "束缚态，各画在自己的能级上：内部是余弦或正弦，外部是衰减的指数函数。", facts: () => S.map((s, j) => [`E${'₁₂₃'[j]}`, `${s.E.toFixed(3)} eV`]) },
  parab: { text: "一个抛物线势，V = ½mω²x²：弹簧上的一个质量，或任何光滑山谷的底部。", facts: () => [['ξ', 'x/√(ħ/mω)']] },
  outside: { text: "基态在经典转折点（ξ = ±1）之外的概率，那里 V > E。", facts: () => [['probability', `${(100 * M.HO_OUTSIDE).toFixed(1)}%`]] },
  ladder: { text: "升算符 a⁺ 把态上移一级，能量高 ħω；降算符 a⁻ 把它下移一级。在 |0⟩ 之下什么也没有：a⁻|0⟩ = 0。", facts: s => { const l = M.ladderAt(s.c); return [['state', `|${Math.round(l.n)}⟩`], ['energy', `${M.hoE(Math.round(l.n))} ħω`]]; } },
};
