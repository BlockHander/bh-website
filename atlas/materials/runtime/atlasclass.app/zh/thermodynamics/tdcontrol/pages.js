// The chapter, page by page (engineering thermodynamics, chapter 4: mass and energy in control volumes): text on the
// left, and for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const T = M.TURB, A = M.AIR;

export const PAGES = [
  {
    kicker: "第 4 章", title: "控制体", sub: "通过设备的质量与能量",
    body: `
      <p class="lede">大多数工程设备里都有流体流过:汽轮机、压缩机、泵、喷管、阀门、换热器。要跟着一团固定的流体穿过它们很麻烦。更好的办法是在设备周围画一个<b>控制体积</b>,然后清点穿过其表面的量。</p>
      <p>蒸汽以 ${T.P1 / 1000} MPa、${T.T1} °C 进入汽轮机,每秒 ${T.m} 千克。它在一排排叶片间膨胀,推动叶片转动,最后以 ${T.P2} kPa 的湿蒸汽离开。每千克蒸汽带入 ${f(M.H1, 1)} kJ 的焓,带出 ${f(M.H2, 1)} kJ;差值 ${f(M.W_T, 1)} kJ 通过轴以功的形式输出。每秒 ${T.m} kg 时,就是 ${f(M.POWER, 2)} MW。</p>
      <p>本章把质量和能量这两条守恒定律推广到开口系统。有了它们,每种常见设备都只需一两行代数和一张性质表就能解决。</p>`,
    cam: { target: [ST.turbine + 0.4, -0.4, 0], az: 6, el: 8, dist: 35 }, lit: 'hbars', look: {}, scene: 'turbine',
    fig: "一台蒸汽轮机",
  },
  {
    kicker: '4.1', title: "质量守恒", sub: "流入多少,流出多少",
    body: `
      <p class="lede">质量既不能产生也不会消失,所以对控制体积来说,内部质量的变化只来自流入和流出的量:</p>
      <div class="eq">${tex(String.raw`\dot m_\text{in} - \dot m_\text{out} = \frac{dm_\text{CV}}{dt}`)}</div>
      <p>流体以平均速度 <i>V</i>、密度 ρ 流过面积为 <i>A</i> 的截面,其<b>质量流量</b>为</p>
      <div class="eq">${tex(String.raw`\dot m = \rho V A = \frac{VA}{v}`)}</div>
      <p>而<b>体积流量</b>为 <i>V̇</i> = <i>VA</i>。大多数设备在<b>稳定流动</b>下运行:内部的一切都不随时间变化,因此 Σ<i>ṁ</i><sub>in</sub> = Σ<i>ṁ</i><sub>out</sub>。对于一个入口、一个出口,有 ρ<sub>1</sub><i>V</i><sub>1</sub><i>A</i><sub>1</sub> = ρ<sub>2</sub><i>V</i><sub>2</sub><i>A</i><sub>2</sub>。</p>
      <p><b>例题。</b>水(ρ = ${M.RHO_W} kg/m³)在直径 ${M.PIPE.d1 * 100} cm 的管道中以 ${f(M.PIPE.V1, 1)} m/s 流动,管道随后收窄到 ${M.PIPE.d2 * 100} cm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m &= (${M.RHO_W})(${f(M.PIPE.V1, 1)})\frac{\pi(${M.PIPE.d1})^2}{4} \\ &= ${f(M.MDOT, 3)}\ \text{kg/s} \\ V_2 &= V_1\frac{A_1}{A_2} = ${f(M.PIPE.V1, 1)}\left(\frac{${M.PIPE.d1 * 100}}{${M.PIPE.d2 * 100}}\right)^2 \\ &= ${f(M.V2, 1)}\ \text{m/s}\end{aligned}`)}</div>
      <p>直径减半,面积就变成四分之一,所以水速变为原来的四倍。液体几乎不可压缩,所以体积流量也守恒;对于密度会变化的气体,则只有质量流量守恒。</p>`,
    cam: { target: [ST.mass - 0.5, -0.4, 0], az: 8, el: 12, dist: 24 }, lit: 'sections', look: {}, scene: 'mass',
    fig: "质量相等,流速更快",
  },
  {
    kicker: '4.2', title: "流动功与稳定流动能量方程", sub: "焓为什么会出现",
    body: `
      <p class="lede">流体不会自己进入控制体积:是它后面的流体把它推进去的。这个推力做的功就是<b>流动功</b>。体积为 <i>V</i>、压强为 <i>P</i> 的一团流体被力 <i>PA</i> 推过距离 <i>L</i>,做功为 <i>PAL</i> = <i>PV</i>,折合成单位质量就是</p>
      <div class="eq">${tex(String.raw`w_\text{flow} = Pv`)}</div>
      <p>因此,每千克穿过控制面的流体除了带来内能 <i>u</i> 和 <i>Pv</i>(二者之和就是<b>焓</b> <i>h</i> = <i>u</i> + <i>Pv</i>),还带来动能和势能。对于 ${M.FW.T} K 的空气,<i>Pv</i> = <i>RT</i> = (${A.R})(${M.FW.T}) = ${f(M.FLOWWORK, 1)} kJ/kg。对一切流动的物质来说,焓都是最自然的性质,这就是表里要列出它的原因。</p>
      <p>据此,一个入口、一个出口的稳定流动设备的能量守恒式为</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot Q - \dot W = \dot m\Big[&h_2 - h_1 + \frac{V_2^2 - V_1^2}{2} \\ &+ g(z_2 - z_1)\Big]\end{aligned}`)}</div>
      <p><i>Q̇</i> 是流入设备的热流率,<i>Ẇ</i> 是设备输出的功率(轴功或电功)。按单位质量写,则为 <i>q</i> − <i>w</i> = Δ<i>h</i> + Δke + Δpe。注意单位:以 m²/s² 为单位的 <i>V</i>²/2 就是 J/kg,所以要先除以 1000,才能与以 kJ/kg 为单位的 <i>h</i> 相加。</p>
      <p>对于有多股流体的设备,则对每个出口减去每个入口求 <i>ṁθ</i> 之和,其中 θ = <i>h</i> + <i>V</i>²/2 + <i>gz</i>。</p>`,
    cam: { target: [ST.flow - 1.5, -0.4, 0], az: 10, el: 10, dist: 22 }, lit: 'imagpiston', look: {}, scene: 'flow',
    fig: "流动功",
  },
  {
    kicker: '4.3', title: "喷管与扩压器", sub: "用焓换取速度",
    body: `
      <p class="lede"><b>喷管</b>以降低流体的压强和焓为代价使其加速;<b>扩压器</b>则使流体减速并升高压强。火箭、喷气发动机、园艺水管和涡轮级都用到它们。</p>
      <p>没有轴,所以 <i>Ẇ</i> = 0。流体通过得太快,来不及交换多少热量,所以 <i>Q̇</i> ≈ 0,Δpe ≈ 0。动能正是关键所在,所以要保留:</p>
      <div class="eq">${tex(String.raw`h_1 + \frac{V_1^2}{2} = h_2 + \frac{V_2^2}{2}`)}</div>
      <p><b>例题。</b>空气以 ${M.NOZ.T1} K、${M.NOZ.V1} m/s 进入绝热喷管,以 ${M.NOZ.V2} m/s 离开。取 Δ<i>h</i> = <i>c</i><sub>p</sub>Δ<i>T</i>,<i>c</i><sub>p</sub> = ${A.cp} kJ/(kg·K):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= T_1 - \frac{V_2^2 - V_1^2}{2c_p} \\ &= ${M.NOZ.T1} - \frac{${M.NOZ.V2}^2 - ${M.NOZ.V1}^2}{2(${Math.round(A.cp * 1000)})} \\ &= ${f(M.NOZ_T2, 1)}\ \text{K}\end{aligned}`)}</div>
      <p>空气降温 ${f(M.NOZ.T1 - M.NOZ_T2, 1)} K:焓减少的 ${f(M.NOZ_DKE, 1)} kJ/kg 正是动能增加的量。(注意 ${A.cp * 1000} 的单位是 J/(kg·K),以便与 m²/s² 匹配。)</p>
      <p>亚音速喷管是收缩型的,如图所示。超过音速后规律反过来,超音速喷管必须是扩张型的,这就是火箭喷管在喉部之后呈钟形的原因。</p>`,
    cam: { target: [ST.nozzle - 2.5, -0.3, 0], az: 0, el: 6, dist: 22 }, lit: 'tcurve', look: {}, scene: 'nozzle',
    fig: "空气流过喷管",
  },
  {
    kicker: '4.4', title: "涡轮机与压缩机", sub: "通过轴传递的功",
    body: `
      <p class="lede"><b>涡轮机</b>通过旋转的叶片从流动的流体中取出功:发电厂的汽轮机、喷气发动机里的燃气轮机、水坝里的水轮机。<b>压缩机</b>、<b>泵</b>和<b>风机</b>则相反,输入轴功来提高流体的压强。</p>
      <p>与轴功相比,传热通常很小,动能和势能的变化也很小,所以对每千克流体,</p>
      <div class="eq">${tex(String.raw`w_\text{out} = h_1 - h_2 \qquad w_\text{in} = h_2 - h_1`)}</div>
      <p><b>例题:涡轮机。</b>蒸汽以 ${T.P1 / 1000} MPa、${T.T1} °C 进入:查过热蒸汽表得 <i>h</i><sub>1</sub> = ${M.T_IN.h} kJ/kg。以 ${T.P2} kPa、干度 ${T.x2} 排出:<i>h</i><sub>2</sub> = <i>h</i><sub>f</sub> + <i>xh</i><sub>fg</sub> = ${M.T_OUT.hf} + ${T.x2}(${M.T_OUT.hfg}) = ${f(M.H2, 1)} kJ/kg。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w &= ${M.T_IN.h} - ${f(M.H2, 1)} \\ &= ${f(M.W_T, 1)}\ \text{kJ/kg} \\ \dot W &= (${T.m})(${f(M.W_T, 1)}) = ${f(M.POWER * 1000, 0)}\ \text{kW} \\ &= ${f(M.POWER, 2)}\ \text{MW}\end{aligned}`)}</div>
      <p><b>例题:压缩机。</b>空气以 100 kPa、${M.COMP.T1} K 进入,以 ${M.COMP.T2} K 离开;<i>ṁ</i> = ${M.COMP.m} kg/s。于是 <i>w</i><sub>in</sub> = <i>c</i><sub>p</sub>(<i>T</i><sub>2</sub> − <i>T</i><sub>1</sub>) = (${A.cp})(${M.COMP.T2 - M.COMP.T1}) = ${f(M.W_C, 1)} kJ/kg,<i>Ẇ</i><sub>in</sub> = ${f(M.POWER_C, 1)} kW。</p>
      <p>这些出口状态是否已经做到最好,是热力学第二定律要回答的问题(第 6 章,等熵效率)。</p>`,
    cam: { target: [ST.turbine + 0.6, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'shaft', look: {}, scene: 'turbine',
    fig: "蒸汽做功",
  },
  {
    kicker: '4.5', title: "节流阀", sub: "压强下降而焓不变",
    body: `
      <p class="lede"><b>节流阀</b>是任何使流体压强急剧下降的阻碍:半开的阀门、多孔塞、细长的毛细管。它不做功,体积小、速度快,几乎不交换热量,动能的变化通常也很小。所以</p>
      <div class="eq">${tex(String.raw`h_2 = h_1`)}</div>
      <p>对理想气体而言,<i>h</i> 不变就意味着 <i>T</i> 不变。但对接近饱和的液体来说,压强下降会使一部分液体沸腾(称为<b>闪蒸</b>),沸腾所需的能量来自流体自身,于是流体急剧降温。每台冰箱和空调都依赖这一点。</p>
      <p><b>例题。</b>R-134a 以 ${M.THR.P1} kPa(${f(M.THR_T1, 2)} °C,<i>h</i><sub>1</sub> = ${M.THR_H} kJ/kg)的饱和液体离开冷凝器,节流到 ${M.THR.P2} kPa,此时 <i>T</i><sub>sat</sub> = ${f(M.THR_T2, 2)} °C,<i>h</i><sub>f</sub> = ${M.R120.hf},<i>h</i><sub>g</sub> = ${M.R120.hg} kJ/kg:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x_2 &= \frac{h_2 - h_f}{h_g - h_f} \\ &= \frac{${M.THR_H} - ${M.R120.hf}}{${M.R120.hg} - ${M.R120.hf}} = ${f(M.THR_X, 3)}\end{aligned}`)}</div>
      <p>有三分之一闪蒸成蒸气,温度下降 ${f(M.THR_T1 - M.THR_T2, 1)} K,而全程没有带走任何热量。(这些焓值采用 IIR 参考状态;以其他参考状态编制的表,每个值都平移同一个常数,所以算出的干度相同。)</p>`,
    cam: { target: [ST.valve - 0.6, 0.6, 0], az: 0, el: 6, dist: 25 }, lit: 'temps', look: {}, scene: 'valve',
    fig: "被节流的制冷剂",
  },
  {
    kicker: '4.6', title: "混合室与换热器", sub: "不止一股流体",
    body: `
      <p class="lede"><b>混合室</b>把几股流体合成一股,就像淋浴阀里的冷水和热水。没有功,而且(若有绝热)没有热,能量方程说明流出的焓等于流入的焓:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m_1h_1 + \dot m_2h_2 &= \dot m_3h_3 \\ \dot m_3 &= \dot m_1 + \dot m_2\end{aligned}`)}</div>
      <p><b>例题。</b>${M.MIX.Tc} °C 的冷水以 ${M.MIX.mc} kg/s 流入。要混合成 ${M.MIX.T3} °C 的水流,需要多少 ${M.MIX.Th} °C 的热水?对于液态水,<i>h</i> ≈ <i>c</i><i>T</i> + 常数,所以</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m_h(${M.MIX.Th} - ${M.MIX.T3}) &= \dot m_c(${M.MIX.T3} - ${M.MIX.Tc}) \\ \dot m_h &= \frac{(${M.MIX.mc})(${M.MIX.T3 - M.MIX.Tc})}{${M.MIX.Th - M.MIX.T3}} \\ &= ${f(M.MIX_MH, 2)}\ \text{kg/s}\end{aligned}`)}</div>
      <p>流出的水为 ${f(M.MIX_M3, 2)} kg/s。热水流放出的热量恰好等于冷水流吸收的热量。</p>
      <p><b>换热器</b>完成同样的热交换但不混合:两股流体分别在壁的两侧流过。把整台换热器取作控制体积,就没有热量穿过其表面;若取其中一种流体,则会出现穿过壁面的热量。</p>
      <p><b>例题。</b>${M.HX.mo} kg/s 的油(<i>c</i> = ${f(M.HX.co, 1)} kJ/(kg·K))被水从 ${M.HX.To1} °C 冷却到 ${M.HX.To2} °C,水则从 ${M.HX.Tw1} °C 升温到 ${M.HX.Tw2} °C。油放出的热量为 <i>Q̇</i> = (${M.HX.mo})(${f(M.HX.co, 1)})(${M.HX.To1 - M.HX.To2}) = ${f(M.HX_Q, 0)} kW,所以水的流量需要 <i>ṁ</i> = ${f(M.HX_Q, 0)}/((${M.HX.cw})(${M.HX.Tw2 - M.HX.Tw1})) = ${f(M.HX_MW, 2)} kg/s。</p>`,
    cam: { target: [ST.mixer - 0.4, 0.6, 0], az: 0, el: 6, dist: 25 }, lit: 'mbars', look: {}, scene: 'mixer',
    fig: "两股合成一股",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  turbine: { text: "蒸汽推动一排排弯曲的叶片,使转子转动。它的压强和温度逐级下降,所以叶片越靠近出口越长。", facts: () => [['in', `${T.P1 / 1000} MPa,${T.T1} °C`], ['out', `${T.P2} kPa,x = ${T.x2}`]] },
  shaft: { text: "功通过轴传给发电机。稳定流动:每秒的功率相同。", facts: () => [['w', `${f(M.W_T, 1)} kJ/kg`], ['Ẇ', `${f(M.POWER, 2)} MW`]] },
  steam: { text: `每秒 ${T.m} kg 蒸汽,从顶部管道流入,从排气口流出。稳定流动:流出的质量与流入的相同。`, facts: () => [['ṁ', `${T.m} kg/s`]] },
  cs: { text: "围绕汽轮机画出的控制面。质量在入口和出口穿过它;功在轴穿出的地方穿过它。", facts: () => [['crossing', "质量、功"]] },
  hbars: { text: "每千克蒸汽带入 h₁、带走 h₂。若没有热损失,速度和高度的变化又很小,这个差值就是轴功。", facts: () => [['h₁', `${M.T_IN.h} kJ/kg`], ['h₂', `${f(M.H2, 1)} kJ/kg`], ["w = h₁ − h₂", `${f(M.W_T, 1)} kJ/kg`]] },
  pipe: { text: "管道收窄到一半直径:面积变为四分之一。", facts: () => [['A₁', `${f(M.area(M.PIPE.d1) * 1e4, 3)} cm²`], ['A₂', `${f(M.area(M.PIPE.d2) * 1e4, 3)} cm²`]] },
  water: { text: "水在稳定流动。相邻小珠之间的质量处处相同;水流加速的地方,小珠彼此拉开。", facts: () => [['ṁ', `${f(M.MDOT, 3)} kg/s`], ['V̇', `${f(M.VDOT * 1000, 3)} L/s`]] },
  sections: { text: "两个截面。每秒穿过每个截面的质量相同:ρV₁A₁ = ρV₂A₂。", facts: () => [['V₁', `${f(M.PIPE.V1, 1)} m/s`], ['V₂', `${f(M.V2, 1)} m/s`]] },
  inlet: { text: "通向控制体积的管道,里面充满压强为 P 的流体。", facts: () => [['P', "流体在入口处的压强"]] },
  cvbox: { text: "流体流入的设备,位于其控制面之内。", facts: () => [['boundary', "在空间中固定"]] },
  plug: { text: "一团即将穿过控制面的流体。它带着 u、ke 和 pe,并被后面的流体推进来。", facts: () => [["它带入的能量", "u + Pv + V²/2 + gz = h + V²/2 + gz"]] },
  imagpiston: { text: "上游的流体就像一个活塞,用力 PA 沿这团流体的长度把它推进来:做功 PV。", facts: () => [["流动功", "每千克的 Pv"], ["300 K 的空气", `${f(M.FLOWWORK, 1)} kJ/kg`]] },
  nozzle: { text: "绝热喷管:没有功,没有热。动能增加,焓就减少。", facts: () => [["T₁ → T₂", `${M.NOZ.T1} → ${f(M.NOZ_T2, 1)} K`], ["V₁ → V₂", `${M.NOZ.V1} → ${M.NOZ.V2} m/s`]] },
  jet: { text: "喷管变窄,空气加速;小珠彼此拉开。", facts: () => [["Δke", `${f(M.NOZ_DKE, 1)} kJ/kg`]] },
  vcurve: { text: "空气沿喷管的速度。", facts: () => [['inlet', `${M.NOZ.V1} m/s`], ['exit', `${M.NOZ.V2} m/s`]] },
  tcurve: { text: "空气沿喷管的温度,随速度升高而下降:c_pΔT = −Δ(V²/2)。", facts: () => [['inlet', `${M.NOZ.T1} K`], ['exit', `${f(M.NOZ_T2, 1)} K`]] },
  valve: { text: "半开的阀门。制冷剂挤过去,压强下降,既不做功,也不交换热量。", facts: () => [['P', `${M.THR.P1} → ${M.THR.P2} kPa`], ['h', 'unchanged']] },
  r134a: { text: "进入时是饱和液体。过了阀门后,压强低于饱和压强,所以一部分闪蒸成蒸气。", facts: () => [['x₂', f(M.THR_X, 3)]] },
  temps: { text: "两侧的温度。形成的蒸气从其余流体中吸取汽化热。", facts: () => [['T₁', `${f(M.THR_T1, 2)} °C`], ['T₂', `${f(M.THR_T2, 2)} °C`]] },
  chamber: { text: "一个两股流体在其中混合的绝热室。没有功,也没有热:流入的焓等于流出的焓。", facts: () => [['outlet', `${M.MIX.T3} °C`]] },
  cold: { text: "冷流。", facts: () => [['ṁ', `${M.MIX.mc} kg/s`], ['T', `${M.MIX.Tc} °C`]] },
  hot: { text: "热流,其大小要使混合后的温度正好是 40 °C。", facts: () => [['ṁ', `${f(M.MIX_MH, 2)} kg/s`], ['T', `${M.MIX.Th} °C`]] },
  mixed: { text: "混合后的流:两股流量之和,温度介于二者之间。", facts: () => [['ṁ', `${f(M.MIX_M3, 2)} kg/s`], ['T', `${M.MIX.T3} °C`]] },
  mbars: { text: "每股流体的质量流量:出口带走的是它们的总和。", facts: () => [["冷 + 热", `${M.MIX.mc} + ${f(M.MIX_MH, 2)} = ${f(M.MIX_M3, 2)} kg/s`]] },
};
