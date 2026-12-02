// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };

export const PAGES = [
  {
    kicker: "第 4 章", title: "光的粒子性", sub: "黑体、光电子、X 射线与康普顿效应",
    body: `
      <p class="lede">到 1900 年,光是一种波:它会衍射、会干涉,并服从麦克斯韦方程组。然而,少数几个实验怎么也套不进去。它们都由同一个奇怪的想法解释:光的能量是一份一份的,这一份份就是<b>光子</b>,每个光子携带的能量为</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}, \qquad p = \frac{h}{\lambda}`)}</div>
      <p>其中普朗克常量 <i>h</i> = 6.626 × 10<sup>−34</sup> J·s。用原子尺度的单位来说,<i>hc</i> = ${M.HC.toFixed(0)} eV·nm:一个 ${M.EX2.lam} nm 的紫光光子携带 ${f(M.EX2_E, 2)} eV 的能量。</p>
      <p>图按顺序呈现这些证据:炽热物体的辉光、被打出金属的电子、X 射线及其尖锐的截止、X 射线像台球一样被电子弹开,以及光子变成物质。</p>`,
    cam: { target: [ST.photo + 0.4, 0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'photons', look: {}, scene: 'photo',
    fig: "光把电子从金属中打出",
  },
  {
    kicker: '4.1', title: "黑体辐射", sub: "普朗克的量子",
    body: `
      <p class="lede">每个物体都会发光,光谱由它的温度决定。完美的吸收体,即<b>黑体</b>,发出的是一条普适的曲线。温度越高,在每个波长上都越亮,而且峰值向较短的波长移动:这就是<b>维恩位移定律</b>,</p>
      <div class="eq">${tex(String.raw`\lambda_{\max}T = 2.898\times 10^{-3}\ \text{m}\cdot\text{K}`)}</div>
      <p>单位面积的总功率按 <i>σT</i><sup>4</sup> 增长(斯特藩–玻尔兹曼定律,σ = 5.670 × 10<sup>−8</sup> W/m<sup>2</sup>·K<sup>4</sup>)。</p>
      <p><b>例题。</b>太阳表面温度为 ${M.SUN_T} K,所以它的峰值在 ${f(M.SUN_PEAK, 0)} nm,处于蓝绿光区,每平方米放出 ${sci(M.SUN_FLUX)} W。你的皮肤温度为 ${M.BODY_T} K,峰值在 ${f(M.BODY_PEAK, 2)} μm,处于红外区,热像仪看到的就是这种光。</p>
      <p>经典物理把能量平均分给热空腔中光的所有模式。短波长的模式有无穷多个,所以它预言亮度向紫外区无限上升(灰色曲线):这就是<b>紫外灾难</b>。1900 年,普朗克假设能量只能以量子 <i>hf</i> 为单位交换,从而找到了正确的曲线。短波长的量子需要的能量超过了可用的热能 <i>kT</i>,所以这些模式几乎不被激发,曲线便转而下降。</p>`,
    cam: { target: [ST.blackbody - 0.4, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'planck', look: {}, scene: 'blackbody',
    fig: "普朗克曲线与紫外灾难",
  },
  {
    kicker: '4.2', title: "光电效应", sub: "Kmax = hf − φ",
    body: `
      <p class="lede">光照射到洁净的金属上,会打出电子。三个事实让波动图像失败:低于<b>截止频率</b>时,无论光多亮,都没有电子射出;电子的最大能量取决于频率,而不是亮度;而且即使光很暗,电子也是立刻射出。</p>
      <p>爱因斯坦 1905 年的解释是:每个光子把它全部的能量 <i>hf</i> 交给一个电子,这个电子要逃出金属,至少要付出<b>逸出功</b> φ:</p>
      <div class="eq">${tex(String.raw`K_{\max} = hf - \phi = eV_{\text{stop}}`)}</div>
      <p>光越亮,光子越多,所以电子越多,但电子并不更快。能使最快的电子停下的遏止电压 <i>V</i><sub>stop</sub> 可以衡量 <i>K</i><sub>max</sub>。把它对 <i>f</i> 作图,对每种金属都是斜率为 <i>h</i> 的直线:这就是 1916 年密立根对 <i>h</i> 的测量。</p>
      <p><b>例题。</b>钠的 φ = ${M.NA.phi} eV。它的截止频率为 <i>f</i><sub>0</sub> = φ/<i>h</i> = ${sci(M.F0)} Hz,即 λ = ${f(M.L0, 0)} nm。用 ${M.EX2.lam} nm 的紫光照射:</p>
      <div class="eq">${tex(String.raw`E = \frac{${M.HC.toFixed(0)}\ \text{eV}\cdot\text{nm}}{${M.EX2.lam}\ \text{nm}} = ${M.EX2_E.toFixed(2)}\ \text{eV}, \qquad K_{\max} = ${M.EX2_E.toFixed(2)} - ${M.NA.phi} = ${M.EX2_K.toFixed(2)}\ \text{eV}`)}</div>
      <p>遏止电压为 ${f(M.EX2_K, 2)} V,最快的电子以 ${sci(M.EX2_V, 1)} m/s 的速率离开。650 nm(1.91 eV)的红光则一个电子也打不出来。</p>`,
    cam: { target: [ST.photo + 0.4, 0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'kline', look: {}, scene: 'photo',
    fig: "Kmax 随频率上升,而不是随亮度",
  },
  {
    kicker: '4.3', title: "X 射线", sub: "光电效应的逆过程",
    body: `
      <p class="lede">在 X 射线管中,经电压 <i>V</i> 加速的电子猛撞在金属靶上。电子减速时会放出 X 射线,形成一条连续的光谱,称为<i>轫致辐射</i>(“刹车辐射”),上面叠加着靶原子产生的尖锐谱线。</p>
      <p>光谱在一个最短波长处戛然而止。在这个波长处,一个电子把它的全部动能 <i>eV</i> 交给了一个光子:</p>
      <div class="eq">${tex(String.raw`\lambda_{\min} = \frac{hc}{eV}`)}</div>
      <p><b>例题。</b>在 ${M.EX3.kv} kV 时,λ<sub>min</sub> = ${M.HC.toFixed(0)} eV·nm / ${M.EX3.kv * 1000} eV = ${f(M.EX3_L, 4)} nm,即 ${f(M.EX3_L * 1000, 1)} pm。提高电压,截止波长向更短移动;铜的谱线(K<sub>α</sub> 为 ${M.CU.ka} nm)位置不变,因为它们属于原子本身。</p>
      <p>X 射线的波长与原子的间距相当,所以晶体可以当作衍射光栅。从相邻晶面(间距为 <i>d</i>)反射的射线,多走了 2<i>d</i> sin θ 的路程,当它等于波长的整数倍时就会相互加强:这就是<b>布拉格定律</b>,</p>
      <div class="eq">${tex(String.raw`2d\sin\theta = n\lambda`)}</div>
      <p>铜的 K<sub>α</sub> 射线照射岩盐(<i>d</i> = ${M.NACL.d} nm),一级反射出现在 θ = ${f(M.BRAGG, 1)}°,二级出现在 ${f(M.BRAGG2, 1)}°。</p>`,
    cam: { target: [ST.xray - 1.0, -0.6, 0], az: 0, el: 4, dist: 38 }, lit: 'cutoff', look: {}, scene: 'xray',
    fig: "在 hc/eV 处有一个尖锐的截止",
  },
  {
    kicker: '4.4', title: "康普顿效应", sub: "光子带有动量",
    body: `
      <p class="lede">1923 年,阿瑟·康普顿用 X 射线照射石墨中束缚较松的电子,发现散射后的 X 射线波长变长了,变化量只取决于散射角。波不会这样,台球会。</p>
      <p>把 X 射线看作动量为 <i>h</i>/λ 的光子,与一个静止的电子碰撞,并应用相对论性的能量守恒和动量守恒(第 3 章)。结果是:</p>
      <div class="eq">${tex(String.raw`\lambda' - \lambda = \frac{h}{m_e c}(1 - \cos\theta), \qquad \frac{h}{m_e c} = ${M.LC}\ \text{pm}`)}</div>
      <p><b>例题。</b>波长 λ = ${M.EX4.lam} pm 的钼 X 射线散射 ${M.EX4.th}° 后,波长变为 ${f(M.EX4_L2, 1)} pm。它的能量从 ${f(M.EX4_E, 2)} keV 降到 ${f(M.EX4_E2, 2)} keV;电子带着其余的 ${f(M.EX4_K, 2)} keV 反冲。</p>
      <p>波长的改变量绝不会超过 2<i>h</i>/<i>m<sub>e</sub>c</i> = ${f(2 * M.LC, 2)} pm,所以对可见光来说看不出来:与 500 nm 的波长相比,它只有 1/100,000。(图中把波长的变化画得比实际大得多。)</p>`,
    cam: { target: [ST.compton - 0.3, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'scattered', look: {}, scene: 'compton',
    fig: "光子被电子弹开",
  },
  {
    kicker: '4.5', title: "电子对产生与湮灭", sub: "光变成物质,物质又变回光",
    body: `
      <p class="lede">能量足够高的伽马射线经过原子核附近时,可以消失,并留下一个电子和它的反粒子,即<b>正电子</b>。正电子的质量与电子相同,电荷相反,所以在磁场中两者向相反方向偏转(1932 年安德森就是这样发现它的)。</p>
      <p>光子必须提供两份静能,所以阈值为</p>
      <div class="eq">${tex(String.raw`E_\gamma \ge 2m_ec^2 = ${M.THRESH.toFixed(3)}\ \text{MeV}`)}</div>
      <p><b>例题。</b>一个 ${f(M.EX5.E, 2)} MeV 的伽马射线产生一对粒子后,二者共有 ${f(M.EX5.E, 2)} − ${M.THRESH.toFixed(3)} = ${f(M.EX5_K, 3)} MeV 的动能。</p>
      <p>这里需要原子核。光子满足 <i>E</i> = <i>pc</i>,而任何一对有质量的粒子都满足 <i>E</i> &gt; <i>pc</i>:在真空中,能量和动量不可能同时守恒。原子核吸收多出来的动量,而它带走的能量很少,可以忽略。</p>
      <p>相反的过程同样会发生。一个慢速的正电子遇到一个电子,二者一同消失,变成两个各为 ${f(M.ANN_E, 0)} keV 的伽马射线光子,沿相反方向飞开,使总动量保持为零。PET 扫描仪就是通过探测这样的光子对来定位示踪剂的。</p>`,
    cam: { target: [ST.pair, 0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'pairs', look: {}, scene: 'pair',
    fig: "一个伽马射线变成一个电子和一个正电子",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  visible: { text: "可见光波段,0.38 到 0.75 μm。一颗约 6000 K 的恒星,峰值就落在其中。", facts: () => [['violet', "0.38 μm"], ['red', "0.75 μm"]] },
  fixed: { text: "4000、5000 和 6000 K 时的普朗克曲线。在每个波长上,每条曲线都高于温度更低的曲线。", facts: () => [["峰值,4000 K", `${M.peakUm(4000).toFixed(3)} μm`], ["峰值,6000 K", `${M.peakUm(6000).toFixed(3)} μm`]] },
  planck: { text: "当前温度下的普朗克定律,按 6000 K 的峰值为 1 来标度。", facts: s => { const T = M.bbT(s.c); return [['T', `${T.toFixed(0)} K`], ['λmax', `${M.peakUm(T).toFixed(3)} μm`], ['σT⁴', `${sci(M.SIGMA * T ** 4)} W/m²`]]; } },
  rj: { text: "瑞利–金斯定律,经典物理给出的答案。在长波处正确,在短波处荒谬:它无限上升。", facts: () => [["按下式增长", '1/λ⁴']] },
  wien: { text: "温度变化时峰值走过的路径:λmax T = 2.898 × 10⁻³ m·K。", facts: () => [["太阳", `${f(M.SUN_PEAK, 0)} nm`], ['skin', `${f(M.BODY_PEAK, 2)} μm`]] },
  plate: { text: "洁净的钠表面。电子需要获得逸出功才能逃出。", facts: () => [['φ', `${M.NA.phi} eV`], ['threshold', `${f(M.L0, 0)} nm`]] },
  photons: { text: "当前频率的光子。无论亮度如何,它们的能量都是 hf。", facts: s => { const fq = M.peF(s.c); return [['f', `${(fq / 1e14).toFixed(2)} × 10¹⁴ Hz`], ['λ', `${(M.C / fq * 1e9).toFixed(0)} nm`], ['hf', `${(M.H_EV * fq).toFixed(2)} eV`]]; } },
  electrons: { text: "光电子,每吸收一个光子产生一个。最快的光电子 Kmax = hf − φ。", facts: s => { const k = M.kmax(M.peF(s.c)); return [["Kmax", k > 0 ? `${k.toFixed(2)} eV` : "没有电子射出"]]; } },
  kline: { text: "Kmax 随频率变化:斜率为 h 的直线,在截止频率 f₀ 处过零,向后延长到 −φ。", facts: () => [['slope', "4.14 × 10⁻¹⁵ eV/Hz"], ['f₀', `${(M.F0 / 1e14).toFixed(2)} × 10¹⁴ Hz`]] },
  spectrum: { text: "铜靶管的光谱:轫致辐射,加上铜的 Kα 和 Kβ 谱线。", facts: s => [['V', `${M.xrV(s.c).toFixed(1)} kV`], ["Kα", `${M.CU.ka} nm`], ["Kβ", `${M.CU.kb} nm`]] },
  cutoff: { text: "管子能产生的最短波长:一个电子的全部动能 eV 都给了一个光子。", facts: s => { const kv = M.xrV(s.c); return [['V', `${kv.toFixed(1)} kV`], ['λmin', `${(M.lmin(kv) * 1000).toFixed(1)} pm`]]; } },
  crystal: { text: "岩盐:钠离子和氯离子排成间距为 0.282 nm 的晶面。", facts: () => [['d', `${M.NACL.d} nm`]] },
  bragg: { text: "两条射线分别从相邻晶面反射。下面那条多走了 2d sin θ(蓝色),当它等于波长的整数倍时,两条射线相互加强。", facts: () => [['λ', `${M.CU.ka} nm`], ["θ,一级", `${f(M.BRAGG, 1)}°`], ["θ,二级", `${f(M.BRAGG2, 1)}°`]] },
  incoming: { text: "一个入射的 X 射线光子。", facts: () => [['λ', `${M.EX4.lam} pm`], ['E', `${f(M.EX4_E, 2)} keV`]] },
  scattered: { text: "散射光子,波长变长了(图中把变化画得比实际大得多)。", facts: s => { const a = M.coAngle(s.c), l = M.EX4.lam + M.dLam(a); return [['θ', `${a}°`], ['λ′', `${l.toFixed(2)} pm`], ['E′', `${(M.HC / l).toFixed(2)} keV`]]; } },
  electron: { text: "电子,带着光子失去的动量和能量被打走。", facts: s => { const a = M.coAngle(s.c), l = M.EX4.lam + M.dLam(a); return [['K', `${(M.EX4_E - M.HC / l).toFixed(3)} keV`]]; } },
  shift: { text: "康普顿位移随角度的变化:正前方为零,90° 时为 2.43 pm,正后方为 4.85 pm。", facts: s => { const a = M.coAngle(s.c); return [['θ', `${a}°`], ["Δλ", `${M.dLam(a).toFixed(2)} pm`]]; } },
  nucleus: { text: "一个重原子核。它吸收了单个光子无法传给一对粒子的动量,而几乎不吸收能量。", facts: () => [] },
  gamma: { text: "一个伽马射线光子,能量高于电子对产生的阈值。", facts: () => [['E', `${M.EX5.E.toFixed(2)} MeV`], ['threshold', `${M.THRESH.toFixed(3)} MeV`]] },
  pairs: { text: "电子(蓝色)和正电子(红色),在垂直进入纸面的磁场中向相反方向偏转,并在能量损失时螺旋收拢。", facts: () => [["各自的静能", `${M.ME} MeV`], ["动能共分得", `${M.EX5_K.toFixed(3)} MeV`]] },
  annihilation: { text: "一个慢速的正电子遇到一个电子。二者一同消失,变成两个背靠背飞开的光子。", facts: () => [["每个光子", `${f(M.ANN_E, 0)} keV`], ['λ', `${M.ANN_L.toFixed(2)} pm`]] },
};
