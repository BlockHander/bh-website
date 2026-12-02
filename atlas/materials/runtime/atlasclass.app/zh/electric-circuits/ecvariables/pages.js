// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' + -e : e}</sup>`; };

export const PAGES = [
  {
    kicker: "第1章", title: "电路变量与元件", sub: "电荷、电流、电压、功率,以及用到它们的元件",
    body: `
      <p class="lede">电路是电荷的闭合通路。电源推动电荷在其中流动;其他元件则使用电荷携带的能量。电路分析要在每个元件上求两个量:跨在它两端的<b>电压</b>,和流过它的<b>电流</b>。</p>
      <p>图中是最小的电路:一个 ${M.OPEN.V} V 的电源和一个 ${M.OPEN.R} Ω 的电阻。电源使它的上端子比下端子高 ${M.OPEN.V} V。电阻让 ${M.OPEN.V} V ÷ ${M.OPEN.R} Ω = <b>${M.OPEN_I} A</b> 的电流通过,并把 ${M.OPEN.V} V × ${M.OPEN_I} A = <b>${M.OPEN_P} W</b> 的功率变成热。</p>
      <p>本章为这门课其余部分建立语言:</p>
      <ul class="rules">
        <li><b>电荷与电流</b>,以及电流的方向怎么算;</li>
        <li><b>电压与功率</b>,以及判断元件是吸收还是提供功率的符号约定;</li>
        <li><b>能量</b>,即功率的积分;</li>
        <li><b>理想电源</b>,独立的和受控的;</li>
        <li><b>电阻</b>与欧姆定律;</li>
        <li><b>功率平衡</b>:在任何电路中,各功率之和为零。</li>
      </ul>
      <p>这门课是电气工程或计算机工程专业的第一门电路课(常称为电路分析或电路 I),通常与微积分和微分方程同时修读。</p>`,
    cam: cam('open', 13.5, { az: -8, el: 4 }), lit: 'opFlow', look: {}, scene: 'open',
    fig: "一个电源、一个电阻和一个电流",
  },
  {
    kicker: '1.1', title: "电荷与电流", sub: "电流就是电荷流动的快慢",
    body: `
      <p class="lede">电<b>荷量</b> <i>q</i> 的单位是库仑(C)。电子带电荷 −<i>e</i>,其中 <i>e</i> = ${M.E_CHARGE.toExponential(9).replace('e-19', '')} × 10<sup>−19</sup> C(精确值)。</p>
      <p><b>电流</b>是电荷通过某一点的速率,单位是安培(A):1 A = 1 C/s。</p>
      <div class="eq">${tex(String.raw`i = \frac{dq}{dt} \qquad q(t) = \int_{t_0}^{t} i\,d\tau + q(t_0)`)}</div>
      <p>1 安培相当于每秒 1/<i>e</i> ≈ ${sci(M.PER_AMP)} 个电子。左边的导线中流过 ${M.WIRE_I} A,所以每秒大约有 ${sci(M.WIRE_N)} 个电子穿过红色截面。</p>
      <p>在金属中,运动的电荷是电子,它们从 − 漂向 +。但按约定,电流是按<b>正</b>电荷的流动来计的,方向正好相反。这门课里每一个标着 <i>i</i> 的箭头都是一个<b>参考方向</b>:如果电流实际朝另一个方向流,<i>i</i> 就是负值。</p>
      <p>图像上,${tex.inline(String.raw`q(t) = ${M.Q0}\,(1 - e^{-t/${M.TAU1}})`)} mC。它的斜率就是电流,${tex.inline(String.raw`i(t) = ${M.Q0 / M.TAU1}\,e^{-t/${M.TAU1}}`)} mA。在 <i>t</i> = ${M.T1} s 时,<i>q</i> = ${f(M.q1(M.T1))} mC,<i>i</i> = ${f(M.i1(M.T1))} mA:电荷一直在增加,但越来越慢。</p>`,
    cam: cam('current', 25, { az: 6, dx: -0.5 }), lit: 'cuTan', look: {}, scene: 'current',
    fig: "通过导线的电荷及其变化率",
  },
  {
    kicker: '1.2', title: "电压与功率", sub: "关联参考方向",
    body: `
      <p class="lede"><b>电压</b>是两点之间每单位电荷得到或失去的能量,单位是伏特(V):1 V = 1 J/C。它总是跨在元件<i>两端</i>测量,从元件的 + 端到 − 端。</p>
      <div class="eq">${tex(String.raw`v = \frac{dw}{dq} \qquad p = \frac{dw}{dt} = \frac{dw}{dq}\cdot\frac{dq}{dt} = v\,i`)}</div>
      <p><b>功率</b>是使用能量的速率,单位是瓦特(W):1 W = 1 J/s = 1 V·A。<i>vi</i> 是吸收的功率还是提供的功率,取决于参考箭头和 + 号是怎么放的,所以这门课规定了一条规则。</p>
      <p><b>关联参考方向。</b>当参考电流从元件的 + 端流入时,<i>p</i> = <i>vi</i> 是元件<b>吸收</b>的功率。当它从 − 端流入时,用 <i>p</i> = −<i>vi</i>。</p>
      <ul class="rules">
        <li>元件 A:电流从 + 端流入,所以 <i>p</i> = (${M.VA})(${M.IA}) = <b>+${M.PA} W</b>。为正:它吸收功率,像电阻或正在充电的电池。</li>
        <li>元件 B:电流从 + 端流出,所以 <i>p</i> = −(${M.VA})(${M.IA}) = <b>${f(M.PB, 0)} W</b>。吸收功率为负,就是<b>提供</b>功率:B 起着电源的作用。</li>
      </ul>
      <p>同一个元件可以两种都做。手机电池充电时吸收功率,手机工作时提供功率:变的只是电流的方向。</p>`,
    cam: cam('power', 18, { az: -6 }), lit: 'pwB', look: {}, scene: 'power',
    fig: "吸收与提供",
  },
  {
    kicker: '1.3', title: "能量", sub: "功率曲线下的面积",
    body: `
      <p class="lede">功率是能量的变化率;能量是功率随时间的累积。</p>
      <div class="eq">${tex(String.raw`w = \int_{t_0}^{t} p\,d\tau`)}</div>
      <p>左边是一台加热器消耗的功率(假设的):第一小时 ${M.HI3} kW,第二小时 ${M.LO3} kW。<i>p</i> 下方的红色面积就是消耗的能量;右边,<i>w</i>(<i>t</i>) 以斜率 <i>p</i> 上升:</p>
      <div class="eq">${tex(String.raw`w = (${M.HI3}\ \text{kW})(1\ \text{h}) + (${M.LO3}\ \text{kW})(1\ \text{h}) = ${M.W3}\ \text{kWh}`)}</div>
      <p>电力公司按<b>千瓦时</b>计费:1 kWh = (1000 J/s)(3600 s) = 3.6 MJ,所以这台加热器用了 ${g(M.MJ3, 1)} MJ。电价为 $${M.PRICE3.toFixed(2)}/kWh(假设的),即 $${(M.W3 * M.PRICE3).toFixed(2)}。</p>
      <p>当功率平滑变化时,就要积分。一个元件的 <i>v</i> = ${M.V3B} V、<i>i</i> = ${M.I3B}<i>e</i><sup>−<i>t</i></sup> A,它吸收 ${tex.inline(String.raw`p = ${M.V3B * M.I3B}e^{-t}`)} W,在全部时间内</p>
      <div class="eq">${tex(String.raw`w = \int_0^{\infty} ${M.W3B}e^{-t}\,dt = ${M.W3B}\ \text{J}`)}</div>`,
    cam: cam('energy', 22, { az: 6 }), lit: 'enArea', look: {}, scene: 'energy',
    fig: "功率,以及它累积成的能量",
  },
  {
    kicker: '1.4', title: "理想电源", sub: "独立的与受控的",
    body: `
      <p class="lede"><b>理想电压源</b>无论流过多大电流,都使两端电压保持为设定值。<b>理想电流源</b>无论需要多大电压,都输出设定的电流。</p>
      <p>在图像上,它们各是 <i>i</i>–<i>v</i> 平面中的一条线。${M.VS4} V 的电源(红色)是水平线:对任何 <i>i</i>,<i>v</i> = ${M.VS4} V。${M.IS4} A 的电源(蓝色)是竖直线。接上负载电阻 <i>R</i>,电路就处在电源的线与负载线 <i>v</i> = <i>Ri</i> 相交的地方。<i>R</i> 变化时,电压源的点沿它的线滑动(负载决定电流),电流源的点沿它的线上下滑动(负载决定电压)。</p>
      <p><b>受控</b>电源画成菱形,由电路中其他地方的电压 <i>v<sub>x</sub></i> 或电流 <i>i<sub>x</sub></i> 来设定。共有四种:</p>
      <ul class="rules">
        <li>电压控制电压源:<i>v</i> = <i>μv<sub>x</sub></i>(<i>μ</i> 的单位是 V/V);</li>
        <li>电流控制电压源:<i>v</i> = <i>ri<sub>x</sub></i>(<i>r</i> 的单位是 Ω);</li>
        <li>电压控制电流源:<i>i</i> = <i>gv<sub>x</sub></i>(<i>g</i> 的单位是西门子,S = A/V);</li>
        <li>电流控制电流源:<i>i</i> = <i>βi<sub>x</sub></i>(<i>β</i> 的单位是 A/A)。</li>
      </ul>
      <p>受控源用来为晶体管和放大器建模。例如,双极型晶体管的行为很像电流控制电流源,<i>β</i> 约为 ${M.DEP4.beta} 到几百。</p>
      <p>有两种连接是绝对不允许的:不同数值的理想电压源并联,以及不同数值的理想电流源串联。每一种都会自相矛盾。</p>`,
    cam: cam('sources', 24, { az: -6 }), lit: 'srcLoad', look: {}, scene: 'sources',
    fig: "电源符号及其特性线",
  },
  {
    kicker: '1.5', title: "电阻与欧姆定律", sub: "v = iR",
    body: `
      <p class="lede"><b>电阻</b>阻碍电流。在理想(线性)电阻中,电压与电流成正比,这就是<b>欧姆定律</b>:</p>
      <div class="eq">${tex(String.raw`v = iR \qquad i = Gv,\quad G = \frac{1}{R}`)}</div>
      <p><i>R</i> 的单位是欧姆(Ω = V/A);<b>电导</b> <i>G</i> 的单位是西门子(S)。在图像上,每个电阻都是一条过原点的直线,斜率为 <i>G</i>:${M.RS5[0]} Ω 的线最陡,${M.RS5[2]} Ω 的线最平。电压反向时,电流也反向。</p>
      <p>有两种极限情形经常出现:<b>短路</b>(<i>R</i> = 0,所以对任何电流 <i>v</i> = 0)和<b>开路</b>(<i>R</i> = ∞,所以对任何电压 <i>i</i> = 0)。</p>
      <p>导线的电阻随长度 <i>L</i> 增大,随横截面积 <i>A</i> 增大而减小:<i>R</i> = <i>ρL</i>/<i>A</i>。铜在 20 °C 时的电阻率是 ${(M.RHO_CU * 1e8).toFixed(2)} × 10<sup>−8</sup> Ω·m,所以 ${M.WIRE5.L} m 长、直径 ${M.WIRE5.d * 1e3}.0 mm 的导线,电阻为</p>
      <div class="eq">${tex(String.raw`R = \frac{(${(M.RHO_CU * 1e8).toFixed(2)}\times10^{-8})(${M.WIRE5.L})}{\pi(0.5\times10^{-3})^2} = ${g(M.R5, 3)}\ \Omega`)}</div>
      <p>电阻吸收的功率由 <i>p</i> = <i>vi</i> 得出:</p>
      <div class="eq">${tex(String.raw`p = vi = i^2R = \frac{v^2}{R}`)}</div>
      <p>它永远不会为负:电阻只能吸收功率,并把它变成热。</p>`,
    cam: cam('ohm', 17, { az: 5 }), lit: 'ohm4', look: {}, scene: 'ohm',
    fig: "三个电阻的 i–v 特性线",
  },
  {
    kicker: '1.6', title: "功率平衡", sub: "电路中各功率之和为零",
    body: `
      <p class="lede">能量守恒,所以在每一时刻,电路中提供的功率都等于吸收的功率。采用关联参考方向,这就变成一个方程:</p>
      <div class="eq">${tex(String.raw`\sum p = 0`)}</div>
      <p>图中有一个 ${M.BAL.V} V 的电源,以及 ${M.BAL.R1} Ω 和 ${M.BAL.R2} Ω 的电阻。两个电阻都接在同样的两个<b>节点</b>之间,即上面的导线和下面的导线,所以各自两端都是全部的 ${M.BAL.V} V:</p>
      <ul class="rules">
        <li>${M.BAL.R1} Ω:<i>i</i> = ${M.BAL.V}/${M.BAL.R1} = ${M.I61} A,<i>p</i> = ${M.BAL.V}(${M.I61}) = ${M.P61} W;</li>
        <li>${M.BAL.R2} Ω:<i>i</i> = ${M.BAL.V}/${M.BAL.R2} = ${M.I62} A,<i>p</i> = ${M.P62} W;</li>
        <li>电源同时供给两个电阻:从它的 + 端流出 ${M.IS6} A。以流入 + 端为参考方向的电流是 −${M.IS6} A,所以 <i>p</i> = (${M.BAL.V})(−${M.IS6}) = ${f(M.PS6, 0)} W。</li>
      </ul>
      <div class="eq">${tex(String.raw`${f(M.PS6, 0).replace('−', '-')} + ${M.P61} + ${M.P62} = 0`)}</div>
      <p>检查各功率之和是否为零,是检验分析是否完成的标准办法:符号错误或电流算错,几乎总会破坏这个平衡。</p>`,
    cam: cam('balance', 23, { az: -5 }), lit: 'balBars', look: {}, scene: 'balance',
    fig: "提供的功率与吸收的功率",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opSrc: { text: "理想电压源:圆圈的长边是 +。它使两端子之间保持 12 V。", facts: () => [['v', `${M.OPEN.V} V`], ["从 + 端流出的 i", `${M.OPEN_I} A`], ['delivers', `${M.OPEN_P} W`]] },
  opR: { text: "欧姆定律决定电流:i = v/R。", facts: () => [['R', `${M.OPEN.R} Ω`], ['i', `${M.OPEN_I} A`], ['absorbs', `${M.OPEN_P} W`]] },
  opFlow: { text: "红点是正电荷,按电流的计算方向移动:从电源的 + 端流出,经过电阻,回到 −。", facts: () => [['i', `${M.OPEN_I} A`]] },
  cuWire: { text: "电流就是每秒有多少电荷穿过红色截面。", facts: () => [['i', `${M.WIRE_I} A`], ['electrons/s', `${sci(M.WIRE_N)}`]] },
  cuElectrons: { text: "每个电子带电荷 −1.602 × 10⁻¹⁹ C,向 + 端漂移,与传统电流方向相反。", facts: () => [['charge', '−e']] },
  cuArrow: { text: "传统电流:正电荷移动的方向。箭头只是参考方向;负值表示实际方向相反。", facts: () => [['i', `${M.WIRE_I} A`]] },
  cuQ: { text: `q(t) = ${M.Q0}(1 − e^(−t/${M.TAU1})) mC:已经通过的总电荷。`, facts: s => { const t = M.t1(s.c); return [['t', `${r(t, 1)} s`], ['q', `${r(M.q1(t))} mC`]]; } },
  cuI: { text: `i(t) = dq/dt = ${M.Q0 / M.TAU1}e^(−t/${M.TAU1}) mA。`, facts: s => { const t = M.t1(s.c); return [['t', `${r(t, 1)} s`], ['i', `${r(M.i1(t))} mA`]]; } },
  cuTan: { text: "q 在移动的时刻 t 处的切线。它的斜率(单位 mC/s)等于电流(单位 mA)。", facts: s => { const t = M.t1(s.c); return [["q 的斜率", `${r(M.i1(t))} mC/s`], ['i', `${r(M.i1(t))} mA`]]; } },
  pwA: { text: "参考电流从 + 端流入:这是关联参考方向,所以 p = vi。", facts: () => [['v', `${M.VA} V`], ['i', `${M.IA} A`], ['p', `+${M.PA} W(吸收)`]] },
  pwB: { text: "参考电流从 + 端流出,所以 p = −vi:吸收的功率为负,意思是 B 在提供功率。", facts: () => [['v', `${M.VA} V`], ['i', `${M.IA} A`], ['p', `${f(M.PB, 0)} W(提供)`]] },
  enP: { text: "加热器的功率:第一小时后降了一档。", facts: () => [['high', `${M.HI3} kW`], ['low', `${M.LO3} kW`]] },
  enArea: { text: "p 从 0 到 t 下方的面积:到目前为止消耗的能量。", facts: s => { const t = M.t3(s.c); return [['t', `${r(t)} h`], ['w', `${r(M.w3(t))} kWh`]]; } },
  enW: { text: "w(t) = ∫p dt。它的斜率是功率,加热器开高档时更陡。", facts: () => [['total', `${M.W3} kWh`], ["单位为焦耳", `${g(M.MJ3, 1)} MJ`]] },
  enNow: { text: "两张图上的当前时刻。", facts: s => { const t = M.t3(s.c); return [['t', `${r(t)} h`], ['p', `${r(M.p3(t), 1)} kW`], ['w', `${r(M.w3(t))} kWh`]]; } },
  srcInd: { text: "独立源:数值由电源本身固定。", facts: () => [["电压源", `${M.VS4} V`], ["电流源", `${M.IS4} A`]] },
  srcDep: { text: "受控源:它们的值是电路中别处某个电压或电流的倍数。", facts: () => [['μ', `${M.DEP4.mu} V/V`], ['r', `${M.DEP4.r} Ω`], ['g', `${M.DEP4.g} S`], ['β', `${M.DEP4.beta} A/A`]] },
  srcVline: { text: "对每个电流,v = 6 V:这是电压源的特性。", facts: s => { const [i] = M.vsOp(M.load4(s.c)); return [['load', `${r(M.load4(s.c))} Ω`], ['i', `${r(i)} A`]]; } },
  srcIline: { text: "对每个电压,i = 2 A:这是电流源的特性。", facts: s => { const [, v] = M.isOp(M.load4(s.c)); return [['load', `${r(M.load4(s.c))} Ω`], ['v', `${r(v)} V`]]; } },
  srcLoad: { text: "电阻的特性线,v = Ri。电路处在它与电源的线相交的地方。", facts: s => { const R = M.load4(s.c); return [['R', `${r(R)} Ω`], ["接 6 V 时", `${r(M.VS4 / R)} A`], ["接 2 A 时", `${r(M.IS4 * R)} V`]]; } },
  ohm2: { text: "最陡的线:同样的电压下电流最大。", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 2)} A`]]; } },
  ohm4: { text: "i = v/4:每伏特四分之一安培。", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 4)} A`], ['p', `${r(v * v / 4)} W`]]; } },
  ohm8: { text: "最平的线:电阻最大。", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 8)} A`]]; } },
  balSrc: { text: "电源提供了两个电阻所用的功率。", facts: () => [["从 + 端流出的 i", `${M.IS6} A`], ["p(吸收)", `${f(M.PS6, 0)} W`]] },
  balR1: { text: "12 V 加在 4 Ω 上。", facts: () => [['i', `${M.I61} A`], ['p', `${M.P61} W`]] },
  balR2: { text: "12 V 加在 6 Ω 上。", facts: () => [['i', `${M.I62} A`], ['p', `${M.P62} W`]] },
  balWires: { text: "每根导线是一个节点:用理想导线连起来的一切都处在同一电压。", facts: () => [["节点电压", `${M.BAL.V} V`]] },
  balBars: { text: "每个元件吸收的功率。电源的柱是负的:它在提供功率。", facts: () => [['source', `${f(M.PS6, 0)} W`], [`${M.BAL.R1} Ω`, `${M.P61} W`], [`${M.BAL.R2} Ω`, `${M.P62} W`], ['sum', "0 W"]] },
};
