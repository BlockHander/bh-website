// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const eV = (x, n = 2) => `${f(x, n)} eV`;

export const PAGES = [
  {
    kicker: "第1章", title: "量子观念", sub: "能量一份一份，粒子即是波",
    body: `
      <p class="lede">把电子一个一个地射向双缝。每个电子只落在一个点上，就像粒子那样。但是几千个之后，这些点堆成了条纹：这是一列同时穿过两条缝的波产生的干涉图样。</p>
      <p>日常生活中的任何图景都无法与此吻合。经典物理把世界分成粒子和波：粒子有位置，波会扩散和干涉。在 1900 年到 1927 年之间，一系列实验表明光和物质既是粒子也是波，又都不是：它们像波一样传播，像粒子一样被探测。</p>
      <p>本章沿着这条线索展开：普朗克的能量块、爱因斯坦的光子、德布罗意的物质波、迫使我们把<i>振幅</i>而不是概率相加的双缝实验，以及用波来描述粒子时随之而来的不确定性原理。</p>`,
    cam: { target: [ST.slits - 0.6, -0.4, 0], az: 6, el: 6, dist: 32 }, lit: 'pattern', look: {}, scene: 'slits',
    fig: "电子一个一个地射来，堆出条纹",
  },
  {
    kicker: '1.1', title: "普朗克的量子", sub: "黑体辐射谱与 E = nhf",
    body: `
      <p class="lede">一个炽热的物体发光，光谱只取决于它的温度。1900 年前后，经典物理还无法给出这条曲线。</p>
      <p>把热空腔中的辐射看作驻波，即模式。单位波长内的模式数按 1/λ<sup>4</sup> 增长，而经典统计给每个模式平均能量 <i>kT</i>。合起来就是<b>瑞利–金斯定律</b>，它在长波处吻合，在短波处趋于无穷大，这就是“紫外灾难”（图中的蓝线）。</p>
      <p>1900 年，马克斯·普朗克假设频率为 <i>f</i> 的模式只能以整份的形式容纳能量，由此找到了吻合的曲线（红线）：</p>
      <div class="eq">${tex(String.raw`E_n = nhf, \quad n = 0, 1, 2, \dots`)}</div>
      <p>用玻尔兹曼因子 <i>e</i><sup>−<i>E</i><sub><i>n</i></sub>/<i>kT</i></sup> 给每个 <i>n</i> 加权，模式的平均能量变为</p>
      <div class="eq">${tex(String.raw`\langle E\rangle = \frac{hf}{e^{hf/kT} - 1}`)}</div>
      <p>当 <i>f</i> 较低时，能量块比 <i>kT</i> 小得多，⟨<i>E</i>⟩ → <i>kT</i>，这就是经典的结果。当 <i>f</i> 较高时，一份能量比热运动通常所能提供的还要多，所以这个模式几乎是空的，曲线随之向下弯。</p>
      <p><b>例。</b>太阳表面温度约为 ${M.SUN.T} K。取 ${M.SUN.lam} nm 处的模式：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}hf &= \frac{hc}{\lambda} = \frac{${M.HC.toFixed(1)}}{${M.SUN.lam}} = ${M.SUN_HF.toFixed(2)}\ \text{eV}, \quad kT = ${M.SUN_KT.toFixed(3)}\ \text{eV} \\ \langle E\rangle &= \frac{${M.SUN_HF.toFixed(2)}}{e^{${M.SUN_X.toFixed(2)}} - 1} = ${M.SUN_AVG.toFixed(4)}\ \text{eV}\end{aligned}`)}</div>
      <p>经典物理会给这个模式 ${M.SUN_KT.toFixed(2)} eV，大约是实际的 ${f(M.SUN_RATIO, 0)} 倍。峰值位于 λ<sub>max</sub> = <i>b</i>/<i>T</i> = ${f(M.SUN_PEAK, 0)} nm（维恩位移定律，<i>b</i> = ${sci(M.WIEN, 3)} m·K），正处在可见光的中间。</p>
      <p><i>h</i> = ${sci(M.H, 4)} J·s 就是<b>普朗克常数</b>。自 2019 年起它按定义是精确值：千克现在就是由它定义的。</p>`,
    cam: { target: [ST.bb, -0.1, 0], az: 0, el: 4, dist: 29 }, lit: 'rj', look: {}, scene: 'bb',
    fig: "普朗克曲线与经典曲线",
  },
  {
    kicker: '1.2', title: "光子", sub: "光一份一份地被吸收",
    body: `
      <p class="lede">1905 年，爱因斯坦比普朗克更进一步：光本身就是一份一份的量子，后来称为<b>光子</b>，每个光子的能量为</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}, \qquad p = \frac{h}{\lambda}`)}</div>
      <p><b>光电效应</b>证明了这一点。无论光多么强，只有频率高于阈值，光才能把电子从金属中打出来；高于阈值时，最快电子的能量随频率升高，而不随亮度升高。一个光子把全部能量交给一个电子，这个电子需要克服<b>逸出功</b> φ 才能逸出：</p>
      <div class="eq">${tex(String.raw`K_\text{max} = hf - \phi`)}</div>
      <p><b>例。</b>逸出功 φ = ${eV(M.PE.phi)} 的金属，用 ${M.PE.lam} nm 的光照射：<i>hf</i> = ${M.HC.toFixed(1)}/${M.PE.lam} = ${eV(M.PE_E)}，所以 <i>K</i><sub>max</sub> = ${eV(M.PE_K)}，最快的电子以 ${sci(M.PE_V)} m/s 的速度离开。阈值是 <i>f</i><sub>0</sub> = φ/<i>h</i> = ${sci(M.PE_F0)} Hz，即 λ = ${f(M.PE_LAM0, 0)} nm。密立根的测量（1916 年）证实，对每一种金属，这条直线的斜率都是 <i>h</i>。</p>
      <p>光子也带有动量。康普顿（1923 年）让 X 射线在电子上散射，发现散射后的波长变长了</p>
      <div class="eq">${tex(String.raw`\Delta\lambda = \frac{h}{m_e c}(1 - \cos\theta), \qquad \frac{h}{m_e c} = ${M.COMPTON.toFixed(3)}\ \text{pm}`)}</div>
      <p>当光子带有动量 <i>p</i> = <i>h</i>/λ 时，这恰好就是台球碰撞给出的结果。在 θ = ${M.CO.th}° 时，位移为 ${M.CO_SHIFT.toFixed(2)} pm：对 0.07 nm 的 X 射线来说很大，对 500 nm 的光来说则看不出来。</p>`,
    cam: { target: [ST.photo - 0.3, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'kgraph', look: {}, scene: 'photo',
    fig: "低于阈值,没有电子",
  },
  {
    kicker: '1.3', title: "物质波", sub: "对电子也有 λ = h/p",
    body: `
      <p class="lede">1924 年，路易·德布罗意提出了反过来的想法：如果光波带有动量 <i>p</i> = <i>h</i>/λ，那么动量为 <i>p</i> 的粒子就有波长</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>一个电子从静止出发，经电压 <i>V</i> 加速，有 <i>p</i> = √(2<i>m</i><sub>e</sub><i>eV</i>)，所以 λ = <i>h</i>/√(2<i>m</i><sub>e</sub><i>eV</i>) ≈ 1.226/√<i>V</i> nm（<i>V</i> 的单位为伏特）。</p>
      <p>1927 年，克林顿·戴维森和莱斯特·革末在贝尔实验室，把 ${M.DG.V} eV 的电子射向一块镍晶体，并在每个角度上计数。计数在 ${M.DG.th}° 处出现峰值。镍原子的表面行间距为 ${M.DG.d} nm，间距为 <i>d</i> 的光栅把第一个峰送到 <i>d</i> sin θ = λ 的位置：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{1.226}{\sqrt{${M.DG.V}}} = ${M.DG_LAM.toFixed(3)}\ \text{nm} \\ d\sin\theta &= ${M.DG.d}\sin ${M.DG.th}^\circ \\ &= ${M.DG_BRAGG.toFixed(3)}\ \text{nm}\end{aligned}`)}</div>
      <p>两者吻合到 ${f(100 * M.DG_ERR, 1)}%。同一年，G. P. 汤姆孙让电子穿过薄金属膜，看到了衍射环。戴维森和汤姆孙共同获得了 1937 年的诺贝尔奖。</p>
      <p>为什么我们在日常生活中看不到这种现象？一个 ${M.BALL.m} kg 的棒球以 ${M.BALL.v} m/s 的速度运动，λ = ${sci(M.BALL_LAM)} m，比质子还要小 10<sup>19</sup> 倍左右。只有当 λ 与周围物体的尺寸相当时，波动效应才重要：对原子中的电子来说，它就是一切。</p>`,
    cam: { target: [ST.dg - 1.0, 0.6, 0], az: 0, el: 6, dist: 30 }, lit: 'polar', look: {}, scene: 'dg',
    fig: "电子在晶体上发生衍射",
  },
  {
    kicker: '1.4', title: "双缝，单个电子", sub: "先把振幅相加，再平方",
    body: `
      <p class="lede">把电子射向双缝，慢到装置里始终只有一个电子。每个电子落在一个点上。然而这些点堆出了明暗条纹。1961 年，克劳斯·约恩松首次用电子穿过真正的狭缝做出了这个实验；1989 年，日立的一个团队在外村彰带领下，记录了条纹由一个一个电子逐渐形成的过程。</p>
      <p>如果每个电子不是穿过这条缝就是穿过那条缝，图样就应是两个单缝图样之和 |ψ<sub>1</sub>|<sup>2</sup> + |ψ<sub>2</sub>|<sup>2</sup>，没有暗条纹（蓝线）。实际上，量子力学给每条路径一个<b>振幅</b>（一个复数），先把振幅相加，然后才平方：</p>
      <div class="eq">${tex(String.raw`P = |\psi_1 + \psi_2|^2 = |\psi_1|^2 + |\psi_2|^2 + 2\,\text{Re}(\psi_1^*\psi_2)`)}</div>
      <p>最后一项就是干涉项：在两个振幅步调相反的地方，它抵消其余各项，没有电子会落在那里。</p>
      <p><b>例。</b>${M.SL.V} eV 的电子有 λ = 1.226/√${M.SL.V} = ${M.SL_LAM.toFixed(4)} nm。两条缝相距 ${f(M.SL.d * 1e6, 1)} μm，屏在 ${f(M.SL.D, 1)} m 远处，亮条纹的间距为</p>
      <div class="eq">${tex(String.raw`\Delta y = \frac{\lambda D}{d} = \frac{(${ts(M.SL_LAM * 1e-9, 3)})(${M.SL.D.toFixed(1)})}{${ts(M.SL.d, 1)}} = ${M.SL_DY.toFixed(1)}\ \mu\text{m}`)}</div>
      <p>如果在缝处放一个探测器，去弄清每个电子走了哪一条路，条纹就消失了：图样变成 |ψ<sub>1</sub>|<sup>2</sup> + |ψ<sub>2</sub>|<sup>2</sup>。知道了路径，就从和中去掉了一个振幅。</p>`,
    cam: { target: [ST.slits - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'pattern', look: {}, scene: 'slits',
    fig: "振幅相加；概率不相加",
  },
  {
    kicker: '1.5', title: "不确定性原理", sub: "窄波包需要许多波长",
    body: `
      <p class="lede">波数为 <i>k</i> 的单一波有精确的动量 <i>p</i> = ħ<i>k</i>（ħ = <i>h</i>/2π），并且遍布整个空间。要造出一个位于某处的粒子，就要把不同 <i>k</i> 的波相加：它们在一个区域内相互加强，在别处相互抵消，形成<b>波包</b>。</p>
      <p>波包越窄，需要的 <i>k</i> 的范围越宽（图中把一个波包压窄又放松）。对于高斯波包，两个展宽（标准差）的乘积恰好等于 ½：σ<sub><i>x</i></sub>σ<sub><i>k</i></sub> = ½。其他任何形状都更差。由于 <i>p</i> = ħ<i>k</i>，这就是海森堡的<b>不确定性原理</b>（1927 年；肯纳德同年证明了这个精确的形式）：</p>
      <div class="eq">${tex(String.raw`\sigma_x\,\sigma_p \ge \frac{\hbar}{2}, \qquad \hbar = ${ts(M.HBAR, 4)}\ \text{J}\cdot\text{s}`)}</div>
      <p>这不是我们仪器的限制。一个同时具有确定位置和确定动量的粒子是不存在的，就像一列波不可能既只有一个波长又处在某一个位置一样。</p>
      <p><b>例。</b>一个电子被限制在 σ<sub><i>x</i></sub> = ${M.UN.dx} nm 之内，约为一个原子的大小：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sigma_p &\ge \frac{\hbar}{2\sigma_x} = ${ts(M.UN_DP)}\ \text{kg}\cdot\text{m/s} \\ \sigma_v &= \frac{\sigma_p}{m_e} \ge ${ts(M.UN_DV)}\ \text{m/s} \\ \frac{\sigma_p^2}{2m_e} &\ge ${M.UN_KE.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>仅仅是约束就要付出约一个电子伏特的动能：这就是化学的能量尺度。这就是电子不会落进原子核的原因。把它压得更近，动能升高得比势能降低得更快。</p>`,
    cam: { target: [ST.packet, -0.6, 0], az: 0, el: 4, dist: 29 }, lit: 'widths', look: {}, scene: 'packet',
    fig: "x 窄，k 宽",
  },
];

const nm = x => `${f(x, 0)} nm`;
export const PLATES = {
  source: { text: `一支电子枪：电子经 ${M.SL.V} V 加速，射出得非常慢，每次只有一个电子在途中。`, facts: () => [["λ = h/p", `${M.SL_LAM.toFixed(4)} nm`]] },
  slits: { text: "双缝。每条缝给电子一条通向屏的路径，每条路径各有自己的振幅。", facts: () => [["间距 d", `${f(M.SL.d * 1e6, 1)} μm`], ["条纹间距", `${M.SL_DY.toFixed(1)} μm，在 ${M.SL.D.toFixed(1)} m 处`]] },
  screen: { text: "正对着看屏。每个电子落在一个点上；落在哪里是随机的，概率为 |ψ₁ + ψ₂|²。", facts: s => [["到目前为止的电子数", `${M.dualN(s.c)}`]] },
  pattern: { text: "红色：|ψ₁ + ψ₂|²，电子堆出的图样，在振幅抵消处有暗条纹。蓝色：|ψ₁|² + |ψ₂|²，粒子不是穿过这条缝就是穿过那条缝时会给出的图样。", facts: () => [["干涉项", "2 Re(ψ₁*ψ₂)"]] },
  band: { text: "可见光波段，400 到 700 nm。在约 4000 K 以下，黑体的光大部分是红外线。", facts: () => [] },
  planck: { text: "普朗克定律：每个模式容纳整份的量子 hf。高频模式需要的能量超过热运动所能提供的，所以曲线向下弯。灰色：4000 K 时的同一条曲线。", facts: s => [['T', `${M.bbT(s.c).toFixed(0)} K`], ["λmax = b/T", nm(M.WIEN / M.bbT(s.c) * 1e9)]] },
  rj: { text: "瑞利–金斯定律：每个模式得到 kT，而模式数按 1/λ⁴ 增长，所以它预言短波处有无限大的功率。", facts: () => [["每个模式的平均能量", 'kT'], ["在 500 nm，5800 K", `${M.SUN_RATIO.toFixed(0)} × 普朗克值`]] },
  peak: { text: "峰值，位于 λmax = b/T：温度升高时，它移向较短的波长。", facts: s => [['λmax', nm(M.WIEN / M.bbT(s.c) * 1e9)]] },
  metal: { text: `一块洁净的金属，逸出功 φ = ${M.PE.phi.toFixed(2)} eV，这是打出它的一个电子所需的最小能量。`, facts: () => [["阈值 f₀", `${sci(M.PE_F0)} Hz`], ["最长 λ", nm(M.PE_LAM0)]] },
  light: { text: "光以光子的形式到来，每个光子的能量为 hf。更亮的光束带来更多光子，而不是更大的光子。", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['hf', eV(M.H_EV * M.peF(s.c))]] },
  pelec: { text: "电子每个光子打出一个，动能最高可达 hf − φ。低于阈值，一个也没有。", facts: s => { const k = M.kmax(M.peF(s.c)); return [['K_max', k > 0 ? eV(k) : "无电子被释放"]]; } },
  kgraph: { text: "K_max 随频率变化：一条斜率为 h 的直线，对每种金属都相同。它在 f₀ 处与横轴相交，延长后与 K 轴相交于 −φ。", facts: () => [["斜率 h", `${sci(M.H_EV, 3)} eV·s`], ['f₀', `${sci(M.PE_F0)} Hz`]] },
  crystal: { text: `一块镍晶体。它表面上一行一行的原子相距 ${M.DG.d} nm，对波长与此相近的波起光栅的作用。`, facts: () => [["行间距 d", `${M.DG.d} nm`]] },
  beam: { text: `电子经 ${M.DG.V} V 加速，正对着撞击晶体。`, facts: () => [["λ = h/√(2meV)", `${M.DG_LAM.toFixed(3)} nm`]] },
  polar: { text: "每个角度上有多少电子离开（示意图；到撞击点的距离表示计数）。在 50° 处出现峰值，那里相邻各行来的波步调一致。", facts: () => [["峰值位于", `${M.DG.th}°`], ["d sin θ", `${M.DG_BRAGG.toFixed(3)} nm`], ["德布罗意 λ", `${M.DG_LAM.toFixed(3)} nm`]] },
  detector: { text: "探测器，从一个角度转到另一个角度，对散射的电子计数。", facts: s => [['angle', `${M.dgTh(s.c).toFixed(0)}°`]] },
  psi: { text: "波包：ψ 的实部（红色）在它的包络 |ψ|（灰色）之内。它是下面这些波之和。", facts: s => [['σx', M.pkS(s.c).toFixed(2)]] },
  phik: { text: "构成波包的各列波，每列波一根柱条：它的振幅对波数 k = p/ħ。", facts: s => [["中心 k₀", `${M.PK.k0}`], ['σk', M.pkSk(M.pkS(s.c)).toFixed(2)]] },
  widths: { text: "波包在位置上的展宽和在波数上的展宽。压窄一个，另一个就变宽：它们的乘积保持为 ½。", facts: s => [['σx', M.pkS(s.c).toFixed(2)], ['σk', M.pkSk(M.pkS(s.c)).toFixed(2)], ['σx·σk', (M.pkS(s.c) * M.pkSk(M.pkS(s.c))).toFixed(2)]] },
};
