// Chapter 5, page by page: the control volume, and the three conservation laws written for it: mass, momentum
// and energy. Text on the left page; on the right, the camera, the one lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const T = M.TANK, J = M.JET, N = M.NOZ, P = M.PUMP, TU = M.TURB;
const kW = (w, n = 1) => `${f(w / 1000, n)} kW`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "控制体", sub: "流动流体的守恒定律",
    body: `
      <p class="lede">牛顿定律针对的是<b>系统</b>：一团固定的物质。但水不会停在原地。水泵、喷嘴或喷气发动机里都有流体进进出出，工程师想知道的是硬件受到的力，或者所需的功率。</p>
      <p>所以要画一个<b>控制体</b>：空间中固定的一个区域，硬件就在其中。里面的水时时刻刻都在变化。<b>雷诺输运定理</b>把针对系统的定律转换成针对控制体的形式。对流体携带的任意量 <i>B</i>，设 <i>b</i> = 单位质量的 <i>B</i>，有</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{dB_\text{sys}}{dt} &= \frac{\partial}{\partial t}\int_\text{CV} \rho\, b\, dV \\ &\quad + \int_\text{CS} \rho\, b\, \mathbf V\cdot\hat{\mathbf n}\, dA\end{aligned}`)}</div>
      <p>系统的变化量等于盒子内部储存量的变化，加上通过其表面净带出的量。图中，红色的水就是系统，起初恰好充满盒子；片刻之后，一部分已从右侧面流出，新的水从左侧面流入。</p>
      <p>取 <i>B</i> 为质量、动量和能量，就得到本章的三个方程。</p>`,
    cam: cam('rtt', 1.6, { dy: 0.9, el: 10, az: -16 }), lit: 'system', look: {}, scene: 'rtt',
    fig: "系统与控制体",
  },
  {
    kicker: '5.1', title: "质量守恒", sub: "流入的、留下的与流出的",
    body: `
      <p class="lede">取 <i>B</i> = 质量，则 <i>dm</i><sub>sys</sub>/<i>dt</i> = 0，由该定理可知，控制体内储存的质量只会因穿过其表面的质量而改变：</p>
      <div class="eq">${tex(String.raw`\frac{d}{dt}\int_\text{CV}\rho\,dV = \sum \dot m_\text{in} - \sum \dot m_\text{out}`)}</div>
      <p>第 4 章的喷嘴是定常情形：没有储存，所以流入 = 流出。水箱注水则是非定常情形。其控制体就是水箱，有 ${f(T.Qin * 1000, 0)} L/s 流入、${f(T.Qout * 1000, 0)} L/s 流出，箱底面积为 ${T.A} m²：</p>
      <div class="eq">${tex(String.raw`A\frac{dh}{dt} = Q_\text{in} - Q_\text{out}`)}</div>
      <div class="eq">${tex(String.raw`\frac{dh}{dt} = \frac{${f(T.Qin, 3)} - ${f(T.Qout, 3)}}{${T.A}} = ${f(M.dhdt() * 100, 1)}\ \text{cm/s}`)}</div>
      <p>在 ${T.T} s 内，液面上升 ${f(M.dhdt() * T.T, 2)} m，从 ${f(T.h0, 1)} 升到 ${f(M.tankH(1), 1)} m。把两个数对调，水箱就会排空；让它们相等，则无论流过多少水，液面都保持不变。</p>`,
    cam: cam('tank', 1.15, { dx: 0.05, dy: 0.95, el: 10, az: -16 }), lit: 'tankc', look: {}, scene: 'tank',
    fig: "水箱注水",
  },
  {
    kicker: '5.2', title: "动量方程", sub: "由动量流量的变化求力",
    body: `
      <p class="lede">取 <i>B</i> = 动量，牛顿第二定律就变成：控制体内物体所受的力，等于动量流出的速率减去流入的速率（再加上储存量的变化，定常流中为零）：</p>
      <div class="eq">${tex(String.raw`\sum \mathbf F = \sum \dot m\,\mathbf V_\text{out} - \sum \dot m\,\mathbf V_\text{in}`)}</div>
      <p>这些力包括表面上的压力，以及表面所截断的任何固体的推力。这是一个矢量方程，要一个方向一个方向地求解。</p>
      <p>直径 ${f(J.D * 100, 0)} cm、速度 ${J.V} m/s 的射流，携带的质量流量为 ṁ = ρ<i>AV</i> = ${f(M.jetMdot(), 1)} kg/s。它垂直撞到一块平板上，向两侧散开，离开时完全没有 <i>x</i> 方向的速度。自由射流各处都是大气压，所以水在 <i>x</i> 方向受到的唯一的力就是平板的作用力：</p>
      <div class="eq">${tex(String.raw`F = \dot m V = \rho A V^2 = ${f(M.plateF(), 0)}\ \text{N}`)}</div>
      <p>力与 <i>V</i>² 成正比：图中射流速度从 6 m/s 增大到 12 m/s 时，力从 ${f(M.plateF(6), 0)} N 增大到 ${f(M.plateF(12), 0)} N。</p>`,
    cam: cam('plate', 1.35, { dx: -0.2, dy: 0.9, el: 8, az: -24 }), lit: 'plate', look: {}, scene: 'plate',
    fig: "射流冲击平板",
  },
  {
    kicker: '5.3', title: "使射流转向", sub: "叶片与动叶",
    body: `
      <p class="lede">光滑的弯曲叶片能使射流转向而不使其减速（忽略摩擦，在大气压下由伯努利方程可知速率不变）。它只改变方向，而这需要一个力。</p>
      <p>射流沿 <i>x</i> 方向射入，以角度 θ 离开。对每个方向应用动量方程，就得到叶片所受的力：</p>
      <div class="eq">${tex(String.raw`F_x = \dot m V(1 - \cos\theta)`)}</div>
      <div class="eq">${tex(String.raw`F_y = \dot m V\sin\theta`)}</div>
      ${rows(['θ', 'F_x', 'F_y', 'total'], [60, 90, 180].map(t => [`${t}°`, `${f(M.vaneFx(t), 0)} N`, `${f(M.vaneFy(t), 0)} N`, `${f(M.vaneF(t), 0)} N`]))}
      <p>使射流完全折返（θ = 180°）时，力是平板的两倍：动量不只是被止住，而是被反向了。这就是每一个涡轮叶片背后的原理，也是佩尔顿水轮机分瓣斗叶的设计思路。</p>`,
    cam: cam('vane', 1.3, { dx: -0.2, dy: 0.95, el: 8, az: -14 }), lit: 'vane', look: {}, scene: 'vane',
    fig: "叶片使射流转向",
  },
  {
    kicker: '5.4', title: "运动的叶片", sub: "从射流中获取功率",
    body: `
      <p class="lede">要从射流中获取功率，叶片必须运动：对静止的物体施力不做功。把叶片装在以 <i>U</i> 的速度远离射流的小车上，并在小车参考系中分析，这时流动是定常的。</p>
      <p>相对于小车，水以 <i>V</i> − <i>U</i> 的速度到达，每秒碰到叶片的水也少了：ρ<i>A</i>(<i>V</i> − <i>U</i>)。于是</p>
      <div class="eq">${tex(String.raw`F = \rho A (V - U)^2 (1 - \cos\theta)`)}</div>
      <div class="eq">${tex(String.raw`P = FU`)}</div>
      <p>当 <i>U</i> = 0 时有力但没有功率；当 <i>U</i> = <i>V</i> 时射流追不上叶片。在两者之间，令 <i>dP</i>/<i>dU</i> = 0 可得最佳速度 <i>U</i> = <i>V</i>/3 = ${f(M.MOV_U, 2)} m/s：此时力为 ${f(M.movF(M.MOV_U), 0)} N，功率为 ${f(M.movP(M.MOV_U), 0)} W，占射流功率 ${f(M.jetPower(), 0)} W 的 ${f(M.movP(M.MOV_U) / M.jetPower() * 100, 0)}%。</p>
      <div class="charts">${chart({ x0: 0, x1: J.V, y0: 0, y1: 1000, xlabel: "U (m/s)", ylabel: "功率 (W)", label: "功率随叶片速度的变化：单个叶片在射流速度的三分之一处达到峰值，斗叶水轮则在二分之一处", h: 150,
        series: [{ pts: sample(U => M.movP(U), 0, J.V), tag: [1.2, M.movP(1.2) + 20, "单个叶片"] }, { pts: sample(U => M.peltonP(U), 0, J.V), cls: 'trend', tag: [6.8, M.peltonP(6.8) + 40, "水轮"] }],
        marks: [[M.MOV_U, M.movP(M.MOV_U), 'V/3'], [J.V / 2, M.peltonP(J.V / 2), 'V/2', 6, 16]], ticksX: [[0, '0'], [5, '5'], [10, '10']], ticksY: [[500, '500'], [1000, '1000']] })}</div>
      <p><b>佩尔顿水轮机</b>做得更好：一个接一个的斗叶迎接射流，所以射流全部被接住，ṁ = ρ<i>AV</i>。它的最佳速度是 <i>V</i>/2，此时水离开斗叶时静止，全部 ${f(M.jetPower(), 0)} W 都被取走（忽略摩擦）。</p>`,
    cam: cam('moving', 1.45, { dx: -0.4, dy: 0.8, el: 8, az: -14 }), lit: 'cart', look: {}, scene: 'moving',
    fig: "小车上的叶片",
  },
  {
    kicker: '5.5', title: "管道与喷嘴所受的力", sub: "压力也要计入",
    body: `
      <p class="lede">管道末端的喷嘴使水加速，所以必须把水向前推。围着喷嘴内的水画出控制体，把 <i>x</i> 方向的力加起来：入口面上的压力 <i>p</i><sub>1</sub>、喷嘴的推力 <i>F<sub>x</sub></i>，以及出口处的大气压（表压为零）。</p>
      <div class="eq">${tex(String.raw`p_1A_1 + F_x = \dot m\,(V_2 - V_1)`)}</div>
      <p>采用第 4 章的喷嘴（从 ${f(N.D1 * 100, 0)} cm 缩到 ${f(N.D2 * 100, 0)} cm，流速从 ${f(N.V1, 0)} m/s 增到 ${f(M.nozV2(), 0)} m/s），对自由射流应用伯努利方程，得 <i>p</i><sub>1</sub> = ½ρ(<i>V</i><sub>2</sub>² − <i>V</i><sub>1</sub>²) = ${f(M.nozP1() / 1000, 2)} kPa。动量变化为 ṁ(<i>V</i><sub>2</sub> − <i>V</i><sub>1</sub>) = ${f(M.nozMdot(), 2)} × ${f(M.nozV2() - N.V1, 0)} N，压力为 <i>p</i><sub>1</sub><i>A</i><sub>1</sub> = ${big(M.nozP1())} × ${f(M.area(N.D1), 5)} N，所以</p>
      <div class="eq">${tex(String.raw`F_x = ${f(M.nozMdot() * (M.nozV2() - N.V1), 1)} - ${f(M.nozP1() * M.area(N.D1), 1)} = ${f(M.nozFonWater(), 1)}\ \text{N}`)}</div>
      <p>出人意料的是符号：喷嘴是把水向<i>后</i>推的。水后面的压力比使它加速所需的还大。作为回报，水沿下游方向推喷嘴的力为 ${f(M.nozBolts(), 0)} N，法兰螺栓必须以拉力承受它。消防水带会向后蹦，也是同样的道理。</p>`,
    cam: cam('nozzle', 1.45, { dx: -0.3, dy: 1.0, el: 10, az: -16 }), lit: 'bolts', look: {}, scene: 'nozzle',
    fig: "与管道相连的喷嘴",
  },
  {
    kicker: '5.6', title: "能量方程", sub: "水泵与水头损失",
    body: `
      <p class="lede">取 <i>B</i> = 能量，对入口 1 与出口 2 之间的定常流，热力学第一定律用水头表示，就是伯努利方程再加两项：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{p_1}{\gamma} + \frac{V_1^2}{2g} + z_1 + h_p \\ &\quad = \frac{p_2}{\gamma} + \frac{V_2^2}{2g} + z_2 + h_T + h_L\end{aligned}`)}</div>
      <p><i>h<sub>p</sub></i> 是水泵增加的水头，<i>h<sub>T</sub></i> 是水轮机取走的水头，<i>h<sub>L</sub></i> 是因摩擦而损失、变成热的水头。第 6 章会计算 <i>h<sub>L</sub></i>。</p>
      <p>用水泵在相距 ${P.dz} m 的两个水库之间输送 ${f(P.Q * 1000, 0)} L/s 的水，摩擦损失 ${P.hL} m。从液面到液面，<i>p</i> = 0 且 <i>V</i> ≈ 0，所以</p>
      <div class="eq">${tex(String.raw`h_p = (z_2 - z_1) + h_L = ${M.pumpHead()}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`\dot W = \gamma Q h_p = ${f(M.pumpPower() / 1000, 2)}\ \text{kW}`)}</div>
      <p>这就是水得到的功率。效率为 ${f(P.eta * 100, 0)}% 时，电动机必须提供 ${kW(M.pumpShaft(), 1)}。能量线（EGL）显示了这笔账：在水库中是平的，经过水泵时跳升 <i>h<sub>p</sub></i>，然后随着摩擦带走 ${P.hL} m 而向下倾斜。</p>`,
    cam: cam('pump', 1.75, { dx: 0.1, dy: 1.15, el: 8, az: -12 }), lit: 'pline', look: {}, scene: 'pump',
    fig: "把水抽到高处的水泵",
  },
  {
    kicker: '5.7', title: "水轮机", sub: "从落水中获取功率",
    body: `
      <p class="lede">水轮机把能量方程反过来用：水放出水头，水轮机把它变成轴功。</p>
      <p>水从水库落下 ${TU.dz} m，流到大坝下方的河里，流量为 ${f(TU.Q, 0)} m³/s，在压力水管中摩擦损失 ${TU.hL} m。从液面到液面，</p>
      <div class="eq">${tex(String.raw`h_T = (z_1 - z_2) - h_L = ${M.turbHead()}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`\dot W = \gamma Q h_T = ${f(M.turbPower() / 1000, 0)}\ \text{kW}`)}</div>
      ${rows(['', 'power'], [["若无损失：γQ Δz", kW(M.turbIdeal(), 0)], ["传给水轮机：γQ h_T", kW(M.turbPower(), 0)], [`传给轴（η = ${TU.eta}）`, kW(M.turbShaft(), 0)]])}
      <p>功率是 γ<i>Q</i> 乘以水头，所以水电站要么需要大量的水，要么需要很高的落差：在大河上建径流式电站，或在山上建落差很大的电站。水轮机的效率在大型电站中超过 90%，是所有机器中最高的之一。</p>`,
    cam: cam('turbine', 1.75, { dx: 0.1, dy: 1.2, el: 8, az: -12 }), lit: 'turb', look: {}, scene: 'turbine',
    fig: "大坝下方的水轮机",
  },
];

export const PLATES = {
  cv: { text: "控制体：空间中固定的一个盒子。水从左侧面流入，从右侧面流出。它的内容在变，它本身不变。", facts: () => [['length', `${f(M.RTT.cv[1] - M.RTT.cv[0], 1)} m`], ["流入 = 流出", "定常流"]] },
  system: { text: "系统：某一时刻充满盒子的那团水，随着它的运动一路跟踪。牛顿定律适用于它。", facts: s => [["已流走", `${f(M.rttShift(ph('rtt', s)), 2)} m`], ["仍在盒内", `${f(M.rttInside(ph('rtt', s)) * 100, 0)}%`]] },
  tankc: { text: "控制体就是整个水箱。其中的质量以 ρ(Q_in − Q_out) 的速率增长。", facts: s => { const u = ph('tank', s); return [['t', `${f(M.tankT(u), 0)} s`], ['h', `${f(M.tankH(u), 2)} m`], ['dh/dt', `${f(M.dhdt() * 100, 1)} cm/s`]]; } },
  flows: { text: "水穿过水箱表面的两处。对液面有影响的只是它们的差。", facts: () => [['Q_in', `${f(T.Qin * 1000, 0)} L/s`], ['Q_out', `${f(T.Qout * 1000, 0)} L/s`], ['net', `流入 ${f((T.Qin - T.Qout) * 1000, 0)} L/s`]] },
  jetp: { text: "自由射流：内部为大气压，所以沿 x 方向没有压力作用于它。它携带的动量流量为 ṁV。", facts: s => { const V = M.plateV(ph('plate', s)); return [['V', `${f(V, 1)} m/s`], ["ṁ = ρAV", `${f(M.RHO * M.jetA() * V, 1)} kg/s`], ['ṁV', `${f(M.plateF(V), 0)} N`]]; } },
  plate: { text: "平板挡住了射流的 x 方向动量。它所受的力就是它消除的动量流量，即 ρAV²。", facts: s => { const V = M.plateV(ph('plate', s)); return [['F', `${f(M.plateF(V), 0)} N`], ["在 10 m/s 时", `${f(M.plateF(), 0)} N`]]; } },
  vjet: { text: "射流射向叶片，又从叶片射出：速率相同，方向改变。", facts: () => [['ṁ', `${f(M.jetMdot(), 1)} kg/s`], ['V', `${J.V} m/s`]] },
  vane: { text: "叶片所受的力：沿射流方向为 ṁV(1 − cos θ)；垂直于射流方向为 ṁV sin θ，指向射流来的一侧。", facts: s => { const t = M.vaneTheta(ph('vane', s)); return [['θ', `${f(t, 0)}°`], ['F_x', `${f(M.vaneFx(t), 0)} N`], ['F_y', `${f(M.vaneFy(t), 0)} N`], ['total', `${f(M.vaneF(t), 0)} N`]]; } },
  mjet: { text: "固定的喷嘴。水相对于小车以 V − U 的速度追上小车，又以相对于小车 V − U 的速度向后离开叶片。", facts: () => [['V', `${J.V} m/s`], ["V − U", `${f(J.V - M.MOV_U, 2)} m/s`], ["离开（相对于地面）", `向后 ${f(J.V - 2 * M.MOV_U, 2)} m/s`]] },
  cart: { text: "叶片使水转过 180°，并被 F = ρA(V − U)²(1 − cos θ) 推着前进。在 U = V/3 时，功率 FU 最大。", facts: () => [['U', `${f(M.MOV_U, 2)} m/s`], ['F', `${f(M.movF(M.MOV_U), 0)} N`], ["P = FU", `${f(M.movP(M.MOV_U), 0)} W`], ["射流的功率", `${f(M.jetPower(), 0)} W`]] },
  noz: { text: "控制体装着喷嘴里的水。压力把水推入入口；水从出口更快地流出。", facts: () => [['p₁', `${f(M.nozP1() / 1000, 2)} kPa`], ['p₁A₁', `${f(M.nozP1() * M.area(N.D1), 1)} N`], ["ṁ(V₂ − V₁)", `${f(M.nozMdot() * (M.nozV2() - N.V1), 1)} N`]] },
  bolts: { text: "水把喷嘴向下游推；六颗螺栓将它固定，承受拉力。", facts: () => [["喷嘴所受的力", `${f(M.nozBolts(), 1)} N`], ["每颗螺栓", `${f(M.nozBolts() / 6, 1)} N`]] },
  res: { text: "两个液面都处于大气压下，且几乎静止，所以它们的水头就是各自的高度。", facts: () => [["Δz", `${P.dz} m`], ['Q', `${f(P.Q * 1000, 0)} L/s`]] },
  pumpu: { text: "叶轮旋转，把水向外甩出，使其压强升高：h_p 米的水头。", facts: () => [['h_p', `${M.pumpHead()} m`], ["传给水", kW(M.pumpPower(), 2)], [`轴（η = ${P.eta}）`, kW(M.pumpShaft(), 2)]] },
  pline: { text: "能量线（EGL）：在下水库中是平的，经过水泵上升 h_p，再沿管道下降 h_L，到达上水库的液面。", facts: () => [['h_p', `${M.pumpHead()} m`], ['h_L', `${P.hL} m`], ["Δz", `${P.dz} m`]] },
  dam: { text: `水库液面与尾水相距 ${TU.dz} m，两者都处于大气压下。`, facts: () => [["Δz", `${TU.dz} m`], ['Q', `${f(TU.Q, 0)} m³/s`]] },
  turb: { text: "水流过时，转轮随之转动，带动上方的发电机。水离开时水头减少了 h_T。", facts: () => [['h_T', `${M.turbHead()} m`], ["送往汽轮机", kW(M.turbPower(), 0)], [`传给轴（η = ${TU.eta}）`, kW(M.turbShaft(), 0)]] },
  tline: { text: "能量线在压力水管中下降 h_L，然后在水轮机处下降 h_T，到达尾水。", facts: () => [['h_L', `${TU.hL} m`], ['h_T', `${M.turbHead()} m`]] },
};
