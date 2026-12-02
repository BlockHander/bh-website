// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const deg = th => th * 180 / Math.PI;
const BAL = [3, 4, 5, 6].map(n => M.lineNm(2, n));
const BASE = 6.626e-34 / (0.145 * 40);                                              // a baseball's wavelength

export const PAGES = [
  {
    kicker: "第 5 章", title: "原子", sub: "从原子核到量子化轨道,再到物质波",
    body: `
      <p class="lede">1900 年,没有人知道原子内部是什么样子。在三十年里,五个实验勾勒出了这幅图景:一个微小而沉重的原子核;只在特定波长上发出的光;能级;只能一份一份地损失能量的电子;以及像波一样发生衍射的电子。</p>
      <p>图中展示的是玻尔 1913 年的模型,正是它把这些发现联系在一起。电子只能在某些轨道上绕质子运动,能量为 <i>E<sub>n</sub></i> = −13.6 eV/<i>n</i><sup>2</sup>。从 <i>n</i> = 3 跃迁到 <i>n</i> = 2 时,它放出一个能量为 ${f(M.EX3_E, 2)} eV 的光子:这就是氢的红色谱线,波长 ${f(M.EX3_L, 0)} nm。</p>
      <p>玻尔模型并不是最终答案,量子力学用波函数取代了它的轨道。但它能准确给出氢的能量,也是理解这些思想如何联系起来的好办法。</p>`,
    cam: { target: [ST.bohr - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'photon', look: {}, scene: 'bohr',
    fig: "电子从 n = 3 跃迁到 n = 2",
  },
  {
    kicker: '5.1', title: "原子核", sub: "卢瑟福散射",
    body: `
      <p class="lede">J. J. 汤姆孙把原子想象成一个带正电的球,电子散布在其中。1909 年,盖革和马斯登用 α 粒子轰击只有几百个原子厚的金箔。几乎所有粒子都径直穿过,但大约每 8000 个中有 1 个反弹回来,偏转角超过 90°。</p>
      <p>分散的电荷做不到这一点。1911 年,卢瑟福证明,只有当全部正电荷和几乎全部质量都集中在一个微小的<b>原子核</b>中,才能解释这些结果。瞄准距离为 <i>b</i> 的 α 粒子被沿双曲线轨道排斥,偏转角为 θ,满足</p>
      <div class="eq">${tex(String.raw`b = \frac{d}{2}\cot\frac{\theta}{2}, \qquad N(\theta) \propto \frac{1}{\sin^4(\theta/2)}`)}</div>
      <p>其中 <i>d</i> 是正碰时的最近距离,此时全部动能都已转化为电势能。</p>
      <p><b>例题。</b>一个 ${M.RU.K} MeV 的 α 粒子(电荷 2<i>e</i>)正对金核(<i>Z</i> = ${M.RU.Z})飞去。已知 <i>ke</i><sup>2</sup> = ${M.KE2} MeV·fm:</p>
      <div class="eq">${tex(String.raw`d = \frac{k(2e)(${M.RU.Z}e)}{K} = \frac{(${M.KE2})(2)(${M.RU.Z})}{${M.RU.K}}\ \text{fm} = ${M.D_HEAD.toFixed(1)}\ \text{fm}`)}</div>
      <p>所以原子核的直径小于 30 fm(金核的半径约为 ${f(M.RU.R, 0)} fm),而原子的直径约为 0.14 nm:原子核小了约 20,000 倍。瞄准点离中心不到 <i>d</i>/2 = ${f(M.EX1_B90, 1)} fm 的 α 粒子,偏转角会超过 90°。</p>`,
    cam: { target: [ST.rutherford - 0.4, 0, 0], az: 0, el: 4, dist: 31 }, lit: 'alphas', look: {}, scene: 'rutherford',
    fig: "大多数 α 粒子穿过,少数被反弹回来",
  },
  {
    kicker: '5.2', title: "线状光谱", sub: "里德伯公式",
    body: `
      <p class="lede">某种元素的炽热气体发出的并不是普朗克的连续曲线。它只在几个特定的波长上发光,这是它的指纹;光穿过它时,它吸收的也恰好是这几个波长。氢的可见光谱线位于 ${BAL.map(l => f(l, 1)).join(', ')} nm。</p>
      <p>1885 年,巴尔末发现了规律,里德伯把它推广了。氢的每一条谱线都满足</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = R\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right), \qquad R = 1.097\times 10^{7}\ \text{m}^{-1}`)}</div>
      <p>其中整数 <i>n<sub>i</sub></i> &gt; <i>n<sub>f</sub></i>。每个 <i>n<sub>f</sub></i> 对应一个线系:<i>n<sub>f</sub></i> = 1 是紫外区的莱曼系,2 是可见光区的巴尔末系,3 是红外区的帕邢系。随着 <i>n<sub>i</sub></i> 增大,谱线越来越密,趋向一个极限。</p>
      <p><b>例题。</b>第一条巴尔末线,<i>n<sub>i</sub></i> = 3:</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = (1.097\times10^7)\left(\frac{1}{4} - \frac{1}{9}\right) = 1.524\times 10^{6}\ \text{m}^{-1}, \qquad \lambda = ${M.HALPHA.toFixed(1)}\ \text{nm}`)}</div>
      <p>巴尔末系在 <i>n<sub>i</sub></i> → ∞ 处终止:λ = 4/<i>R</i> = ${f(M.BALMER_LIMIT, 1)} nm。光的公式里出现整数,这暗示原子里有某种东西是一份一份计数的。</p>`,
    cam: { target: [ST.spectra - 0.2, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'balmer', look: {}, scene: 'spectra',
    fig: "三个线系,各自趋向一个极限",
  },
  {
    kicker: '5.3', title: "玻尔模型", sub: "Eₙ = −13.6 eV / n²",
    body: `
      <p class="lede">绕核运动的电子有加速度,按经典理论它应该辐射能量、螺旋式向内坠落,并在约 10<sup>−11</sup> s 内撞上质子。玻尔干脆禁止了这件事。他的假设是:电子只在角动量为 ħ = <i>h</i>/2π 的整数倍的轨道上运动;在这些轨道上它不辐射;只有在轨道之间跃迁时,它才发射或吸收光子,满足 <i>hf</i> = <i>E<sub>i</sub></i> − <i>E<sub>f</sub></i>。</p>
      <p>把 <i>mvr</i> = <i>n</i>ħ 与库仑力 <i>mv</i><sup>2</sup>/<i>r</i> = <i>ke</i><sup>2</sup>/<i>r</i><sup>2</sup> 联立:</p>
      <div class="eq">${tex(String.raw`r_n = n^2 a_0,\ \ a_0 = ${M.A0}\ \text{nm}, \qquad E_n = -\frac{13.6\ \text{eV}}{n^2}`)}</div>
      <p>基态为 <i>n</i> = 1,比静止的自由电子低 13.6 eV:这就是氢的电离能。在基态中,电子的速率为 2.19 × 10<sup>6</sup> m/s,约为 <i>c</i>/137。</p>
      <p><b>例题。</b>从 <i>n</i> = 3 跃迁到 <i>n</i> = 2:</p>
      <div class="eq">${tex(String.raw`E = 13.6\left(\frac{1}{4} - \frac{1}{9}\right) = ${M.EX3_E.toFixed(2)}\ \text{eV}, \qquad \lambda = \frac{${M.HC.toFixed(0)}}{${M.EX3_E.toFixed(3)}} = ${M.EX3_L.toFixed(0)}\ \text{nm}`)}</div>
      <p>玻尔的公式就是里德伯公式,只不过 <i>R</i> = 13.6 eV/<i>hc</i> = 1.097 × 10<sup>7</sup> m<sup>−1</sup> 是推导出来的,而不是拟合出来的。它对多于一个电子的原子不成立,轨道本身后来也被证明是错的;但这些能量在量子力学中保留了下来。</p>`,
    cam: { target: [ST.bohr - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'levels', look: {}, scene: 'bohr',
    fig: "轨道半径为 n²a₀,能级为 −13.6/n²",
  },
  {
    kicker: '5.4', title: "弗兰克–赫兹实验", sub: "用碰撞测出能级",
    body: `
      <p class="lede">光谱通过光显示能级。1914 年,詹姆斯·弗兰克和古斯塔夫·赫兹则用电子撞击原子的办法找到了它们。</p>
      <p>热阴极发出的电子在汞蒸气中被加速,飞向电压为 <i>V</i> 的栅极。过了栅极,一个很小的反向电压会把能量过低的电子挡回去,所以板极电流统计的是到达时还有余能的电子。</p>
      <p>随着 <i>V</i> 升高,电流增大,直到 <i>V</i> 达到 ${M.FH.ex} V。这时电流骤然下降:拥有 ${M.FH.ex} eV 的电子此时恰好能把这份能量交给一个汞原子,把它激发到第一激发态,自己则什么也没剩下。在 ${(2 * M.FH.ex).toFixed(1)} V 时,它们能这样做两次,在 ${(3 * M.FH.ex).toFixed(1)} V 时能做三次。能量更小的碰撞是弹性碰撞:汞原子要么吸收 ${M.FH.ex} eV,要么什么也不吸收。</p>
      <p>被激发的原子随后回到低能态,放出紫外光,波长为</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{hc}{E} = \frac{${M.HC.toFixed(0)}\ \text{eV}\cdot\text{nm}}{${M.FH.ex}\ \text{eV}} = ${M.FH_L.toFixed(0)}\ \text{nm}`)}</div>
      <p>这正是汞的 253.7 nm 强谱线。同一个能量间隔,既能由碰撞看到,也能由光看到。</p>`,
    cam: { target: [ST.franck - 1.4, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'fhcurve', look: {}, scene: 'franck',
    fig: "每隔 4.9 伏出现一次下降",
  },
  {
    kicker: '5.5', title: "物质波", sub: "λ = h/p",
    body: `
      <p class="lede">如果光这种波是由粒子组成的,那么粒子也许同样是波。1924 年,德布罗意提出每个粒子都有一个波长</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>它解释了玻尔的规则:当轨道一周恰好容得下整数个波长,即 2π<i>r</i> = <i>n</i>λ 时,这条轨道才被允许;代入 λ = <i>h</i>/<i>mv</i>,正是 <i>mvr</i> = <i>n</i>ħ。在其他轨道上,波会与自身干涉而相互抵消。</p>
      <p>对于经 <i>V</i> 伏电压加速的电子,<i>p</i> = √(2<i>meV</i>),λ = 1.226 nm/√<i>V</i>。</p>
      <p><b>例题。</b>1927 年,戴维孙和革末把能量为 ${M.DG.V} eV 的电子射向镍晶体,发现在 ${M.DG.th}° 处有很强的反射。预测的波长为</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{1.226}{\sqrt{${M.DG.V}}}\ \text{nm} = ${M.DG_L.toFixed(3)}\ \text{nm}`)}</div>
      <p>把表面的原子列(<i>d</i> = ${M.DG.d} nm)当作光栅,峰值要求 <i>d</i> sin θ = λ:(${M.DG.d})(sin ${M.DG.th}°) = ${M.DG_LX.toFixed(3)} nm。电子发生了衍射。</p>
      <p>一只被投出的棒球(0.145 kg,40 m/s)的波长为 λ = ${f(BASE * 1e34, 2)} × 10<sup>−34</sup> m:太小了,任何波动效应都显现不出来。物质波只在原子尺度上才重要,那正是量子力学研究的对象。</p>`,
    cam: { target: [ST.waves - 0.4, -0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'standing', look: {}, scene: 'waves',
    fig: "作为波的电子",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  gold: { text: "一个金原子核,被极度放大后画出:它的半径约为 7 fm,含有 79 个质子和 118 个中子。", facts: () => [['Z', `${M.RU.Z}`], ['radius', `${f(M.RU.R, 1)} fm`]] },
  closest: { text: "正碰最近距离所在的圆:一个 7.7 MeV 的 α 粒子在这里停下并折返。", facts: () => [['d', `${M.D_HEAD.toFixed(1)} fm`], ["K → U", `${M.RU.K} MeV`]] },
  alphas: { text: "以不同瞄准距离射出的 α 粒子。瞄得越准,偏转越大。", facts: () => [["偏转 90° 的 b", `${f(M.EX1_B90, 1)} fm`], ["偏转 162° 的 b", `${f(M.D_HEAD * 0.08, 1)} fm`]] },
  thomson: { text: "汤姆孙的原子把电荷分散开,所以没有哪个 α 粒子的偏转会超过零点几度。", facts: () => [] },
  lyman: { text: "莱曼系:跃迁到 n = 1,全部在紫外区。", facts: s => { const n = M.SERIES[0].ns[M.spIndex(s.c)]; return [['line', `${n} → 1`], ['λ', `${M.lineNm(1, n).toFixed(1)} nm`], ['limit', `${(1e9 / M.RH).toFixed(1)} nm`]]; } },
  balmer: { text: "巴尔末系:跃迁到 n = 2。它的前四条谱线在可见光区。", facts: s => { const n = M.SERIES[1].ns[M.spIndex(s.c)]; return [['line', `${n} → 2`], ['λ', `${M.lineNm(2, n).toFixed(1)} nm`], ['limit', `${M.BALMER_LIMIT.toFixed(1)} nm`]]; } },
  paschen: { text: "帕邢系:跃迁到 n = 3,在红外区。", facts: s => { const n = M.SERIES[2].ns[M.spIndex(s.c)]; return [['line', `${n} → 3`], ['λ', `${M.lineNm(3, n).toFixed(1)} nm`], ['limit', `${(9e9 / M.RH).toFixed(1)} nm`]]; } },
  orbits: { text: "玻尔轨道 n = 1、2、3,半径分别为 a₀、4a₀、9a₀。", facts: () => [['r₁', `${M.rn(1).toFixed(4)} nm`], ['r₂', `${M.rn(2).toFixed(4)} nm`], ['r₃', `${M.rn(3).toFixed(4)} nm`]] },
  proton: { text: "质子,氢的原子核。", facts: () => [] },
  electron: { text: "处于定态的电子:角动量为 nħ,不辐射。", facts: s => { const n = M.boU(s.c) > M.BO.jump ? 2 : 3; return [['n', `${n}`], ['E', `${M.En(n).toFixed(2)} eV`], ['r', `${M.rn(n).toFixed(3)} nm`]]; } },
  photon: { text: "从 3 → 2 跃迁放出的光子:Hα 线。", facts: () => [['E', `${M.EX3_E.toFixed(3)} eV`], ['λ', `${M.EX3_L.toFixed(0)} nm`]] },
  levels: { text: "氢的能级,Eₙ = −13.6 eV / n²。零对应静止的自由电子。", facts: () => [1, 2, 3, 4].map(n => [`E${n}`, `${M.En(n).toFixed(2)} eV`]) },
  tube: { text: "阴极、汞蒸气、电压为 +V 的栅极,以及比栅极电势略低的板极。", facts: s => [['V', `${M.fhV(s.c).toFixed(1)} V`]] },
  fhelectron: { text: "一个穿过管子的电子。它的能量随距离增加,直到足以激发一个原子。", facts: s => [['excitations', `${Math.floor(M.fhV(s.c) / M.FH.ex)}`]] },
  mercury: { text: "汞原子,在电子刚好具有 4.9 eV 的位置被撞击。", facts: () => [["第一激发态", `${M.FH.ex} eV`]] },
  uv: { text: "被激发的原子放出的紫外光子。", facts: () => [['λ', `${M.FH.line} nm`]] },
  fhcurve: { text: "板极电流随栅极电压变化:相邻峰值相隔 4.9 V,每个峰之后都骤然下降。", facts: s => { const v = M.fhV(s.c); return [['V', `${v.toFixed(1)} V`], ['current', `${M.current(v).toFixed(2)} (arb.)`]]; } },
  standing: { text: "绕轨道一周的德布罗意波,有 n 个完整的波长。只有这样的波才不会相互抵消。", facts: s => [['n', `${M.dbN(s.c)}`], ['2πr', `${M.dbN(s.c)} λ`]] },
  nickel: { text: "镍晶体的表面。", facts: () => [['d', `${M.DG.d} nm`]] },
  beam: { text: "经 54 V 加速的电子。", facts: () => [['K', `${M.DG.V} eV`], ['λ', `${M.DG_L.toFixed(3)} nm`]] },
  lobe: { text: "散射强度随角度的变化(画成极坐标图):在 50° 处有一个峰,正如波长 0.167 nm 的波发生衍射所预测的那样。", facts: () => [['θ', `${M.DG.th}°`], ["d sin θ", `${M.DG_LX.toFixed(3)} nm`]] },
};
