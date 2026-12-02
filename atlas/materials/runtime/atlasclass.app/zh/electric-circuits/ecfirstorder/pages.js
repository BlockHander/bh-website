// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { CAP, IND, RC, RL, ST, SQ } = M;
const [PA, PB] = M.PAIR;

export const PAGES = [
  {
    kicker: "第 6 章", title: "一阶电路", sub: "电容、电感与指数函数",
    body: `
      <p class="lede">电阻的响应是瞬时的:电压一变,电流立刻就变。电容和电感则不然。电容把能量储存在电场中,电感把能量储存在磁场中,而储存的能量不可能在零时间内改变。所以开关一合,含有它们的电路需要一段时间才能稳定下来,而稳定的方式总是同一种曲线:指数曲线。</p>
      <p>图中合上一个开关,把 ${ST.Vs} V 电压经 ${ST.R / 1e3} kΩ 接到一个 ${ST.C * 1e6} µF 的电容上,电容原有电压为 ${ST.V0} V。电容电压向 ${ST.Vs} V 攀升,起初很快,然后越来越慢,经过 ${g(3 * M.TAU_ST)} ms 后进入终值的 5% 以内。</p>
      <p>只含一个电容或一个电感的电路(把能合并的先合并),由一个一阶微分方程描述:这就是<b>一阶电路</b>。本章内容包括:</p>
      <ul class="rules">
        <li><b>电容</b>与<b>电感</b>,以及串联与并联组合;</li>
        <li>RC 与 RL 电路的<b>零输入响应</b>,以及<b>时间常数</b>;</li>
        <li><b>阶跃响应</b>,以及一个能解任意一阶电路的捷径;</li>
        <li>电容接入<b>方波</b>。</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opCurve', look: {}, scene: 'open',
    fig: "一个通过电阻充电的电容",
  },
  {
    kicker: '6.1', title: "电容器", sub: "i = C dv/dt",
    body: `
      <p class="lede">电容由被绝缘体隔开的两个导体构成。两端加电压 <i>v</i> 后,一块极板上带电荷 +<i>q</i>,另一块带 −<i>q</i>,二者成正比:<i>q</i> = <i>Cv</i>。常数 <i>C</i> 是<b>电容</b>,单位为法拉(F);实际数值从皮法到毫法不等。</p>
      <p>电流是电荷到达的速率,所以对 <i>q</i> = <i>Cv</i> 求导:</p>
      <div class="eq">${tex(String.raw`i = C\,\frac{dv}{dt}`)}</div>
      <p>图中一个电源给 ${CAP.C * 1e6} µF 的电容加电压,电压从 0 线性升到 ${CAP.Vp} V,用时 ${CAP.T / 2} ms,再降回来。上升时,<i>dv</i>/<i>dt</i> = ${CAP.Vp} V / ${CAP.T / 2} ms = ${g(CAP.Vp / (CAP.T / 2 / 1000))} V/s,所以 <i>i</i> = ${tex.inline(String.raw`10^{-6}`)} × ${g(CAP.Vp / (CAP.T / 2 / 1000))} = ${g(M.CAP_I)} mA;下降时为 −${g(M.CAP_I)} mA。电流取决于电压<i>变化</i>得有多快,而不取决于电压本身。</p>
      <p>三个推论:</p>
      <ul class="rules">
        <li>电压恒定意味着没有电流:<b>在稳态直流中,电容相当于开路</b>。</li>
        <li>电压突然跳变需要无穷大的电流,所以<b>电容的电压不能瞬间改变</b>。</li>
        <li>储存的能量是 ${tex.inline(String.raw`w = \tfrac12 Cv^2`)}:${g(M.CAP_W)} µJ,此时电压为 ${CAP.Vp} V。理想电容储存能量,再把它放回去,从不耗散能量。</li>
      </ul>`,
    cam: cam('capacitor', 25, { az: 6, dx: -0.2 }), lit: 'caWaves', look: {}, scene: 'capacitor',
    fig: "被斜坡电压驱动的电容",
  },
  {
    kicker: '6.2', title: "电感", sub: "v = L di/dt",
    body: `
      <p class="lede">电感是一个线圈。电流通过它产生磁场,变化的磁场又在线圈两端感应出一个阻碍这一变化的电压(法拉第定律):</p>
      <div class="eq">${tex(String.raw`v = L\,\frac{di}{dt}`)}</div>
      <p>常数 <i>L</i> 是<b>电感</b>,单位为亨利(H);实际数值从纳亨到亨不等。电感的一切都与电容对称,只是电压和电流互换。</p>
      <p>图中一个电源让电流流过 ${IND.L * 1e3} mH 的电感,电流从 0 线性升到 ${IND.Ip} A,用时 ${IND.T / 2} ms,再降回来。上升时,<i>v</i> = ${IND.L} H × (${IND.Ip} A / ${IND.T / 2} ms) = ${g(M.IND_V)} V;下降时为 −${g(M.IND_V)} V。</p>
      <ul class="rules">
        <li>电流恒定意味着没有电压:<b>在稳态直流中,电感相当于短路</b>。</li>
        <li><b>电感的电流不能瞬间改变</b>;否则需要无穷大的电压。突然切断电感所在的电路,电压会猛然飙升,直到某处发生电弧:汽车点火线圈里的火花就是这样来的,继电器的线圈两端也因此要并联一个二极管。</li>
        <li>储存的能量是 ${tex.inline(String.raw`w = \tfrac12 Li^2`)}:${g(M.IND_W)} mJ,此时电流为 ${IND.Ip} A。</li>
      </ul>
      ${rows(['', 'capacitor', 'inductor'], [['law', "<i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i>", "<i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i>"], ['energy', "½<i>Cv</i>²", "½<i>Li</i>²"], ["在稳态直流中", "开路", "短路"], ["不能跳变", 'voltage', 'current']])}`,
    cam: cam('inductor', 25, { az: -6, dx: -0.2 }), lit: 'inWaves', look: {}, scene: 'inductor',
    fig: "被斜坡电流驱动的电感",
  },
  {
    kicker: '6.3', title: "串联与并联", sub: "对电容来说,规则正好反过来",
    body: `
      <p class="lede"><b>并联</b>的电容共用同一个电压,所以它们的电荷相加:<i>q</i> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub>)<i>v</i>。并联电容的电容值相加,就像串联电阻的阻值相加:</p>
      <div class="eq">${tex(String.raw`C_{eq} = C_1 + C_2 = ${PA} + ${PB} = ${M.SUMP}\ \mu\text{F}`)}</div>
      <p><b>串联</b>的电容通过相同的电流,所以带有相同的电荷,它们的电压相加:<i>v</i> = <i>q</i>/<i>C</i><sub>1</sub> + <i>q</i>/<i>C</i><sub>2</sub>。倒数相加,就像并联电阻:</p>
      <div class="eq">${tex(String.raw`\frac{1}{C_{eq}} = \frac{1}{C_1} + \frac{1}{C_2}, \qquad C_{eq} = \frac{${PA}\times${PB}}{${PA}+${PB}} = ${g(M.RECIP)}\ \mu\text{F}`)}</div>
      <p>两个电容串联,总电容总是小于其中较小的那个。电感的组合方式与电阻相同,因为 <i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i> 与 <i>L</i> 成正比,正如 <i>v</i> = <i>Ri</i> 与 <i>R</i> 成正比:</p>
      ${rows(['', 'series', 'parallel'], [["电阻、电感", 'add', "倒数相加"], ['capacitors', "倒数相加", 'add'], [`${PA} 和 ${PB} µF`, `${g(M.RECIP)} µF`, `${M.SUMP} µF`], [`${PA} 和 ${PB} mH`, `${M.SUMP} mH`, `${g(M.RECIP)} mH`]])}
      <p>把所有电容(或电感)合并成一个之后,由电阻、电源和这一个元件构成的电路就是一阶电路。</p>`,
    cam: cam('combine', 21, { az: 4 }), lit: 'coSeries', look: {}, scene: 'combine',
    fig: "并联与串联的电容",
  },
  {
    kicker: '6.4', title: "RC 零输入响应", sub: "v = V₀e^(−t/τ)",
    body: `
      <p class="lede">一个充电到 ${RC.V0} V 的电容在 <i>t</i> = 0 时接到一个电阻上。电路中没有电源,靠储存的能量运行;它的运行方式就是<b>零输入响应</b>。</p>
      <p>在上方节点写 KCL:电容的电流加上电阻的电流等于零。</p>
      <div class="eq">${tex(String.raw`C\frac{dv}{dt} + \frac{v}{R} = 0 \quad\Rightarrow\quad v(t) = V_0\,e^{-t/\tau}, \qquad \tau = RC`)}</div>
      <p>这里的<b>时间常数</b>为 τ = ${RC.R / 1e3} kΩ × ${RC.C * 1e6} µF = ${g(M.TAU_RC)} ms。它的含义很简单:每过一个 τ,电压就变为原来的 1/<i>e</i> ≈ 0.368。起始斜率如果一直保持下去,恰好在一个 τ 之后降到零(蓝线)。</p>
      ${rows(["<i>t</i>", 'τ', '2τ', '3τ', '4τ', '5τ'], [["<i>v</i>/<i>V</i><sub>0</sub>", ...M.FRACS.map(x => g(x, 4))], ["<i>v</i> (V)", ...M.FRACS.map(x => g(RC.V0 * x, 2))]])}
      <p>指数函数永远到不了零,但经过 5τ(${g(M.T4)} ms)后,它已低于起始值的 1%,工程师就认为暂态结束了。</p>
      <p>电流为 <i>v</i>/<i>R</i>:起始为 ${g(M.iRC(0))} mA,以同样的 τ 衰减。电容原先储存的全部 ${g(M.W_RC)} mJ(½<i>CV</i><sub>0</sub>²)最终都变成电阻中的热。<i>R</i> 或 <i>C</i> 越大,衰减越慢。</p>`,
    cam: cam('rcnat', 25, { az: 6, dx: -0.2 }), lit: 'rnTau', look: {}, scene: 'rcnat',
    fig: "通过电阻放电的电容",
  },
  {
    kicker: '6.5', title: "RL 零输入响应", sub: "i = I₀e^(−t/τ),τ = L/R",
    body: `
      <p class="lede">一个通过 ${RL.I0} A 电流的电感在 <i>t</i> = 0 时,让电流通过一个 ${RL.R} Ω 的电阻继续流动。它的电流不能跳变,所以从 ${RL.I0} A 开始,逐渐消失。</p>
      <p>沿回路写 KVL:电感的电压加上电阻的电压等于零。</p>
      <div class="eq">${tex(String.raw`L\frac{di}{dt} + Ri = 0 \quad\Rightarrow\quad i(t) = I_0\,e^{-t/\tau}, \qquad \tau = \frac{L}{R}`)}</div>
      <p>这里 τ = ${RL.L * 1e3} mH / ${RL.R} Ω = ${g(M.TAU_RL)} ms。注意它与 RC 的区别:电阻<b>越大</b>,RL 的衰减<b>越快</b>,因为在电流相同时,它消耗电感能量的速度更快。</p>
      <p>电阻的电压 <i>Ri</i> 起始为 ${g(RL.R * RL.I0)} V。电感的电压与它相反:电感起着电源的作用,在磁场消失的同时推动电流继续流动。储存的 ${g(M.W_RL)} mJ(½<i>LI</i><sub>0</sub>²)全部在电阻中耗散。</p>
      <p>一阶电路的每个零输入响应都有相同的形式,${tex.inline(String.raw`x(t) = x(0)\,e^{-t/\tau}`)},其中 τ = <i>RC</i> 或 <i>L</i>/<i>R</i>,<i>R</i> 是电容或电感所看到的戴维南电阻。</p>`,
    cam: cam('rlnat', 25, { az: -6, dx: -0.2 }), lit: 'lnCurve', look: {}, scene: 'rlnat',
    fig: "通过电阻衰减的电感电流",
  },
  {
    kicker: '6.6', title: "阶跃响应", sub: "初值、终值与 τ",
    body: `
      <p class="lede">在 <i>t</i> = 0 时,一个开关把 ${ST.Vs} V 电源经 ${ST.R / 1e3} kΩ 接到一个 ${ST.C * 1e6} µF 的电容上,电容原有电压为 ${ST.V0} V。突然接入直流电源就是一个<b>阶跃</b>,其结果就是<b>阶跃响应</b>。</p>
      <p>每个含直流电源的一阶电路都有相同形式的解。只需求三个数:</p>
      <ol class="rules">
        <li><b>初值</b> <i>v</i>(0)。电容的电压不能跳变:<i>v</i>(0) = ${ST.V0} V。</li>
        <li><b>终值</b> <i>v</i>(∞)。很久以后,电容相当于开路,没有电流流过,<i>v</i>(∞) = ${ST.Vs} V。</li>
        <li><b>时间常数</b>,把电源置零后求:τ = <i>RC</i> = ${g(M.TAU_ST)} ms。</li>
      </ol>
      <div class="eq">${tex(String.raw`v(t) = v(\infty) + \big[v(0) - v(\infty)\big]\,e^{-t/\tau} = ${ST.Vs} - ${ST.Vs - ST.V0}\,e^{-t/${g(M.TAU_ST)}\,\text{ms}}\ \text{V}`)}</div>
      <p>响应从初值向终值变化,每过一个 τ 就走完剩余差距的 63.2%。电流为 (${ST.Vs} − <i>v</i>)/<i>R</i>:起始为 ${g(M.iST(0))} mA,衰减到零。</p>
      <p><i>v</i> 何时达到 6 V?解 ${ST.Vs} − ${ST.Vs - ST.V0}e<sup>−<i>t</i>/τ</sup> = 6:e<sup>−<i>t</i>/τ</sup> = ½,所以 <i>t</i> = τ ln 2 = ${g(M.T_HALF, 1)} ms。</p>
      <p>同样的步骤也适用于电感的电流(它的初值不能跳变;到了终值,电感相当于短路),以及电路中的任何电压或电流,因为它们共用同一个 τ。</p>`,
    cam: cam('step', 25, { az: 6, dx: -0.2 }), lit: 'stCurve', look: {}, scene: 'step',
    fig: "RC 电路的阶跃响应",
  },
  {
    kicker: '6.7', title: "输入 RC 电路的方波", sub: "一个阶跃接着一个阶跃",
    body: `
      <p class="lede">方波是一连串的阶跃:${SQ.V} V 持续一段时间,然后 0 V,然后又是 ${SQ.V} V。把它送入 RC 电路,每半个周期都是一次阶跃响应,从上一次结束的地方开始。</p>
      <p>这里每半个周期持续 ${SQ.half}τ。这不足以走完全程(2τ 之后只走完差距的 ${g((1 - Math.exp(-2)) * 100, 1)}%),所以电容永远到不了 0 V 或 ${SQ.V} V。经过最初几个周期后,它稳定在较低的 <i>V<sub>L</sub></i> 和较高的 <i>V<sub>H</sub></i> 之间摆动。每半个周期都必须把其中一个电平变到另一个:</p>
      <div class="eq">${tex(String.raw`V_H = ${SQ.V} + (V_L - ${SQ.V})\,e^{-2}, \qquad V_L = V_H\,e^{-2}`)}</div>
      <div class="eq">${tex(String.raw`V_H = \frac{${SQ.V}}{1 + e^{-2}} = ${f(M.SQ_HI)}\ \text{V}, \qquad V_L = ${f(M.SQ_LO)}\ \text{V}`)}</div>
      <p>把半个周期与 τ 比较,就能读出波形的形状:</p>
      <ul class="rules">
        <li><b>半周期远长于 τ:</b>电容能到达每个电平;输出是带圆角的方波。</li>
        <li><b>半周期远短于 τ:</b>输入还没反向,电容几乎没动;输出是围绕输入平均值 ${SQ.V / 2} V 的小三角波。电路把输入平滑了:这就是<b>低通滤波器</b>,第 9 章的主题。</li>
      </ul>
      <p>同样的思路,即时间常数与输入节奏的比较,也决定着开关的消抖、相机闪光灯的充电,以及电路板上每个数字信号的边沿。</p>`,
    cam: cam('square', 25, { az: -6, dx: -0.2 }), lit: 'sqOut', look: {}, scene: 'square',
    fig: "输入方波的 RC 电路",
  },
];

const r = (x, n = 2) => f(x, n);
const tRC = c => M.cursor(c, 50), tRL = c => M.cursor(c, 25), tST = c => M.cursor(c, 500);
export const PLATES = {
  opCircuit: { text: "一个电源、一个开关、一个电阻和一个电容串在同一个回路中。", facts: () => [['τ', `${g(M.TAU_ST)} ms`]] },
  opCurve: { text: "开关闭合后电容的电压:按指数规律趋近电源电压。", facts: s => { const t = tST(s.c); return [['t', `${r(t, 0)} ms`], ['v_C', `${r(M.vST(t))} V`]]; } },
  caCircuit: { text: "电压源驱动一个电容。红点:电荷在极板上进出。", facts: () => [['C', `${CAP.C * 1e6} µF`]] },
  caWaves: { text: "蓝:电压,三角波。红:电流,方波。i 随 v 的斜率变化。", facts: s => { const t = M.scroll1(s.c); return [['v', `${r(M.triV(t))} V`], ['i', `${r(M.capI(t))} mA`]]; } },
  inCircuit: { text: "电流源驱动一个电感。", facts: () => [['L', `${IND.L * 1e3} mH`]] },
  inWaves: { text: "蓝:电流,三角波。红:电压,方波。v 随 i 的斜率变化。", facts: s => { const t = M.scroll2(s.c); return [['i', `${r(M.triI(t))} A`], ['v', `${r(M.indV(t))} V`]]; } },
  coParallel: { text: "并联电容:电容值相加。", facts: () => [['C_eq', `${M.SUMP} µF`]] },
  coSeries: { text: "串联电容:倒数相加。", facts: () => [['C_eq', `${g(M.RECIP)} µF`]] },
  rnCircuit: { text: "一个充好电的电容接到电阻上。电流减小时,圆点也随之变慢。", facts: () => [['V₀', `${RC.V0} V`], ["τ = RC", `${g(M.TAU_RC)} ms`]] },
  rnCurve: { text: "电容的电压在衰减。", facts: s => { const t = tRC(s.c); return [['t', `${r(t, 1)} ms`], ['v', `${r(M.vRC(t))} V`], ['i', `${r(M.iRC(t))} mA`]]; } },
  rnTau: { text: "一个时间常数:电压降到起始值的 1/e,而起始斜率恰好在此处降到零。", facts: () => [['τ', `${g(M.TAU_RC)} ms`], ['v(τ)', `${r(M.vRC(M.TAU_RC))} V`]] },
  lnCircuit: { text: "电感的电流被迫通过一个电阻。", facts: () => [['I₀', `${RL.I0} A`], ["τ = L/R", `${g(M.TAU_RL)} ms`]] },
  lnCurve: { text: "电感的电流在衰减。", facts: s => { const t = tRL(s.c); return [['t', `${r(t, 1)} ms`], ['i', `${r(M.iRL(t))} A`], ['v_L', `${r(M.vRL(t), 1)} V`]]; } },
  stCircuit: { text: "一个直流电源接入 RC 电路。", facts: () => [['τ', `${g(M.TAU_ST)} ms`]] },
  stEnds: { text: "初值(开关闭合前电容的电压)和终值(电容相当于开路)。", facts: () => [['v(0)', `${ST.V0} V`], ['v(∞)', `${ST.Vs} V`]] },
  stCurve: { text: "阶跃响应:从初值到终值,每过一个 τ 走完剩余差距的 63%。", facts: s => { const t = tST(s.c); return [['t', `${r(t, 0)} ms`], ['v', `${r(M.vST(t))} V`], ['i', `${r(M.iST(t))} mA`]]; } },
  sqCircuit: { text: "由方波驱动的 RC 电路。", facts: () => [["半周期", `${SQ.half}τ`]] },
  sqIn: { text: "输入:10 V 与 0 V 交替。", facts: s => [['v_in', `${M.sqIn(M.scroll7(s.c) + 1e-9)} V`]] },
  sqOut: { text: "电容的电压:在它最终稳定的两个电平之间,走出一段段指数曲线。", facts: () => [['V_H', `${r(M.SQ_HI)} V`], ['V_L', `${r(M.SQ_LO)} V`]] },
};
