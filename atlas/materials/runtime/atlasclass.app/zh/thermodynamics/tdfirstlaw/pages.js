// The chapter, page by page (engineering thermodynamics, chapter 3: energy and the first law for closed systems): text
// on the left, and for the figure on the right the camera, the one lit thing and what is shown. Every number comes
// from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.PIST, A = M.AIR, [P0, P1, P13] = M.POLY;

export const PAGES = [
  {
    kicker: "第 3 章", title: "能量与热力学第一定律", sub: "热、功与闭口系统",
    body: `
      <p class="lede">能量既不能产生也不会消失,只能转移并改变形式。对一个系统来说,这就意味着一本账:流入的能量减去流出的能量,就是系统增加的能量。这就是<b>热力学第一定律</b>。</p>
      <p>在气缸里,${f(P.m, 3)} kg 空气在带配重的活塞下从 ${P.T1} K 加热到 ${P.T2} K,活塞使它保持在 ${P.P} kPa。加入了 ${f(M.Q12, 1)} kJ 的热量。其中 ${f(M.DU12, 1)} kJ 留了下来,变成更快的分子:空气的内能增加了。另外的 ${f(M.W12, 1)} kJ 又以功的形式离开,把活塞顶了起来。在 <i>P</i>–<i>V</i> 图上,这份功就是路径下方的面积。</p>
      <p>本章为<b>闭口系统</b>(质量固定)建立这本账:能量有哪些形式,它穿过边界的两种方式,如何计算边界功,以及把温度变化转换成能量变化的比热。</p>`,
    cam: { target: [ST.piston - 0.6, -0.2, 0], az: 4, el: 6, dist: 42 }, lit: 'bars', look: {}, scene: 'piston',
    fig: "热进、功出、能量储存",
  },
  {
    kicker: '3.1', title: "能量的形式", sub: "动能、势能和内能",
    body: `
      <p class="lede">系统的总能量 <i>E</i> 有一部分是看得见的,即系统整体的运动和高度,另一部分是看不见的,即分子的能量:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= U + KE + PE \\ &= U + \frac{mV^2}{2} + mgz\end{aligned}`)}</div>
      <p><b>内能</b> <i>U</i> 是所有微观形式的总和:分子的平动、转动和振动(显能),相变所要克服的分子间作用力(潜能),以及化学键和核能。按单位质量写,<i>e</i> = <i>u</i> + <i>V</i>²/2 + <i>gz</i>。(在本书中,动能项里的 <i>V</i> 是速度,其他地方是体积;看上下文便知。)</p>
      <p><b>例题。</b>比较 ${f(M.FORM.m, 1)} kg 水的三种变化:</p>
      <ul><li>把它加速到 ${M.FORM.V} m/s:KE = ½(${M.FORM.m})(${M.FORM.V})² = ${f(M.KE * 1000, 0)} J = ${f(M.KE, 2)} kJ;</li>
      <li>把它举高 ${M.FORM.z} m:PE = (${M.FORM.m})(${M.G})(${M.FORM.z}) = ${f(M.PE * 1000, 0)} J = ${f(M.PE, 2)} kJ;</li>
      <li>把它升温 ${M.FORM.dT} K:Δ<i>U</i> = <i>mc</i>Δ<i>T</i> = (${M.FORM.m})(${M.C_WATER})(${M.FORM.dT}) = ${f(M.DU_W, 1)} kJ。</li></ul>
      <p>水以 ${M.FORM.V} m/s 的速度运动,和赛车一样快,但它所带的能量只相当于升温 ${f(M.KE_dT, 1)} K 所增加的能量。所以,工程分析中通常忽略动能和势能的变化,除非速度很高,比如在喷管和喷气发动机中(第 4 章)。</p>`,
    cam: { target: [ST.forms - 2.2, -0.4, 0], az: 0, el: 6, dist: 35 }, lit: 'forms', look: {}, scene: 'forms',
    fig: "三份能量",
  },
  {
    kicker: '3.2', title: "热与功", sub: "能量穿过闭口系统边界的仅有两种方式",
    body: `
      <p class="lede">对闭口系统,能量恰好有两种方式穿过边界。<b>热量</b> <i>Q</i> 是由于温度差而传递的能量。<b>功</b> <i>W</i> 是其他所有的传递:力通过一段距离、转动的轴、电流。</p>
      <p>两者都是<b>边界现象</b>:只有穿过边界时才存在。系统含有能量,但绝不含有“热”或“功”。两者也都是<b>路径函数</b>:穿过的量取决于过程,而不只是首末状态,所以它们的微小量写成 δ<i>Q</i>、δ<i>W</i>,而不是 d<i>Q</i>、d<i>W</i>。</p>
      <p>这里采用的符号约定与大多数工程教材相同:<i>Q</i> 以<i>流入</i>系统为正,<i>W</i> 以系统<i>对外</i>做功为正。(物理课程常把 <i>W</i> 取为<i>对</i>系统做的功;物理本质相同。)实际上,最简单的办法是把每个传递连同方向一起写出,如 <i>Q</i><sub>in</sub>、<i>W</i><sub>out</sub>,并让它们保持为正。</p>
      <p>常见的功的形式:边界功(见下一页);轴功 <i>W</i><sub>sh</sub> = 2π<i>nT</i>,其中转矩为 <i>T</i>、转数为 <i>n</i>;以及电功 <i>W</i><sub>e</sub> = <i>VI</i>Δ<i>t</i>。罐内的加热器对系统做电功;只有当加热器在边界之外时,才算作热量。</p>
      <p><b>例题。</b>一个装有空气的刚性罐里有一个 ${M.TANK.heater} kW 的电加热器和一个以 ${M.TANK.paddle * 1000} W 驱动的叶轮。在 ${M.TANK.t} 分钟内:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}W_{e,\text{in}} &= (${M.TANK.heater})(${M.TANK.t * 60}) = ${M.W_ELEC}\ \text{kJ} \\ W_{sh,\text{in}} &= (${M.TANK.paddle})(${M.TANK.t * 60}) = ${M.W_SHAFT}\ \text{kJ}\end{aligned}`)}</div>
      <p>与此同时,有 ${M.TANK.Qout} kJ 的热量通过罐壁漏出,因为里面的空气比室温更热。罐壁不动,所以没有边界功。</p>`,
    cam: { target: [ST.tank - 0.6, -0.2, 0], az: 8, el: 8, dist: 30 }, lit: 'works', look: {}, scene: 'tank',
    fig: "穿过边界的热与功",
  },
  {
    kicker: '3.3', title: "边界功", sub: "过程曲线下的面积",
    body: `
      <p class="lede">当气体克服压强 <i>P</i> 把活塞推出 d<i>V</i> 时,它做的功为 δ<i>W</i><sub>b</sub> = <i>P</i> d<i>V</i>。在准平衡过程中,</p>
      <div class="eq">${tex(String.raw`W_b = \int_1^2 P\,dV`)}</div>
      <p>这就是 <i>P</i>–<i>V</i> 图上过程曲线下的面积。膨胀为正(气体对外做功),压缩为负。两个相同状态之间的不同路径所围的面积不同,这就是功是路径函数的原因。</p>
      <p>许多真实的膨胀和压缩遵循<b>多变</b>过程,<i>PV</i><sup><i>n</i></sup> = 常数,其积分只需算一次:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n = 0:&\quad W_b = P(V_2 - V_1) \\ n = 1:&\quad W_b = P_1V_1\ln\frac{V_2}{V_1} \\ n \ne 1:&\quad W_b = \frac{P_2V_2 - P_1V_1}{1 - n}\end{aligned}`)}</div>
      <p><i>n</i> = 1 是恒温的理想气体(<i>PV</i> = <i>mRT</i>)。</p>
      <p><b>例题。</b>压强 ${M.BW.P1} kPa、体积 ${f(M.BW.V1, 2)} m³ 的气体膨胀到 ${f(M.BW.V2, 2)} m³:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n = 0:&\quad W_b = (${M.BW.P1})(${f(M.BW.V2 - M.BW.V1, 2)}) \\ &\quad\phantom{W_b} = ${f(P0.W, 1)}\ \text{kJ} \\ n = 1:&\quad W_b = (${M.BW.P1})(${f(M.BW.V1, 2)})\ln 3 \\ &\quad\phantom{W_b} = ${f(P1.W, 1)}\ \text{kJ} \\ n = 1.3:&\quad P_2 = ${M.BW.P1}\,(1/3)^{1.3} \\ &\quad\phantom{P_2} = ${f(P13.P2, 1)}\ \text{kPa} \\ &\quad W_b = \frac{${f(P13.P2 * M.BW.V2, 2)} - ${f(M.BW.P1 * M.BW.V1, 1)}}{1 - 1.3} \\ &\quad\phantom{W_b} = ${f(P13.W, 1)}\ \text{kJ}\end{aligned}`)}</div>
      <p>起点相同,终体积也相同:路径越平,做的功越多。(kPa·m³ = kJ。)</p>`,
    cam: { target: [ST.bw - 0.3, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'bwNow', look: {}, scene: 'bw',
    fig: "三条路径,三块面积",
  },
  {
    kicker: '3.4', title: "闭口系统的热力学第一定律", sub: "Q − W = ΔE",
    body: `
      <p class="lede">穿过边界的净能量等于系统能量的变化:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E_\text{in} - E_\text{out} &= \Delta E_\text{system} \\ Q - W &= \Delta U + \Delta KE + \Delta PE\end{aligned}`)}</div>
      <p>这里 <i>Q</i> 是净输入热量,<i>W</i> 是净输出功。对于静止系统,ΔKE = ΔPE = 0,定律化为 <i>Q</i> − <i>W</i> = Δ<i>U</i>。对于循环,系统回到起点,所以 Δ<i>E</i> = 0,<i>Q</i><sub>net</sub> = <i>W</i><sub>net</sub>。</p>
      <p><b>例 1。</b>上一页的储罐:输入 ${M.W_ELEC} + ${M.W_SHAFT} kJ 的功,放出 ${M.TANK.Qout} kJ 的热量,所以 Δ<i>U</i> = ${M.W_ELEC} + ${M.W_SHAFT} − ${M.TANK.Qout} = ${M.DU_TANK} kJ。</p>
      <p><b>例 2。</b>气缸:${f(P.m, 3)} kg 空气,压强恒为 ${P.P} kPa,${P.T1} K → ${P.T2} K,<i>c</i><sub>v</sub> = ${A.cv} kJ/(kg·K),<i>R</i> = ${A.R}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_1 &= \frac{mRT_1}{P} = ${f(M.V1, 4)}\ \text{m}^3 \\ V_2 &= ${f(M.V2, 4)}\ \text{m}^3 \\ W_b &= P(V_2 - V_1) = ${f(M.W12, 1)}\ \text{kJ} \\ \Delta U &= mc_v\Delta T \\ &= (${P.m})(${A.cv})(${P.T2 - P.T1}) = ${f(M.DU12, 1)}\ \text{kJ} \\ Q &= \Delta U + W_b = ${f(M.Q12, 1)}\ \text{kJ}\end{aligned}`)}</div>
      <p>在定压下,Δ<i>U</i> + <i>W</i><sub>b</sub> = Δ<i>U</i> + <i>P</i>Δ<i>V</i> = Δ<i>H</i>,即<b>焓</b> <i>H</i> = <i>U</i> + <i>PV</i> 的变化。所以热量就是 <i>m</i>Δ<i>h</i> = <i>mc</i><sub>p</sub>Δ<i>T</i> = (${P.m})(${A.cp})(${P.T2 - P.T1}) = ${f(M.Q12_CP, 1)} kJ:一步就得到同样的答案。</p>`,
    cam: { target: [ST.piston - 0.6, -0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'area', look: {}, scene: 'piston',
    fig: "一个过程的能量账本",
  },
  {
    kicker: '3.5', title: "比热容", sub: "c_v、c_p,以及理想气体的 u 和 h",
    body: `
      <p class="lede"><b>比热容</b>是使 1 kg 物质升温 1 K 所需的能量,它取决于加热的方式。定容时,所有能量都留在物质内部,<i>c</i><sub>v</sub> = (∂<i>u</i>/∂<i>T</i>)<sub>v</sub>。定压时,物质还要膨胀并做功,所以需要更多能量,<i>c</i><sub>p</sub> = (∂<i>h</i>/∂<i>T</i>)<sub>P</sub>。</p>
      <p>对于<b>理想气体</b>,<i>u</i> 和 <i>h</i> 只取决于温度,并且</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta u &= c_v\,\Delta T, \quad \Delta h = c_p\,\Delta T \\ c_p &= c_v + R, \quad k = \frac{c_p}{c_v}\end{aligned}`)}</div>
      <p>(比热容随温度变化时,取平均温度下的值)。300 K 时的数值,单位 kJ/(kg·K):</p>
      <table class="data"><tr><th>气体</th><th><i>R</i></th><th><i>c</i><sub>p</sub></th><th><i>c</i><sub>v</sub></th><th><i>k</i></th></tr>
      ${Object.values(M.GAS).map(g => `<tr><td>${g.name}</td><td>${g.R}</td><td>${g.cp}</td><td>${g.cv}</td><td>${g.k}</td></tr>`).join('')}</table>
      <p>用两种方式把同样的 ${f(P.m, 3)} kg 空气从 ${P.T1} K 加热到 ${P.T2} K:刚性储罐需要 <i>mc</i><sub>v</sub>Δ<i>T</i> = ${f(M.QV, 1)} kJ,气缸需要 <i>mc</i><sub>p</sub>Δ<i>T</i> = ${f(M.QP, 1)} kJ。二者之差 ${f(M.QP - M.QV, 1)} kJ = <i>mR</i>Δ<i>T</i>,就是边界功。两者的 Δ<i>U</i> 相同,因为 <i>u</i> 只取决于 <i>T</i>。</p>
      <p>单原子的氦只以平动形式储存能量,所以它的 <i>k</i> 是 5/3;空气分子还会转动,它的 <i>k</i> 是 1.4。</p>
      <p><b>液体和固体</b>几乎是<b>不可压缩</b>的:<i>c</i><sub>p</sub> = <i>c</i><sub>v</sub> = <i>c</i>,Δ<i>u</i> = <i>c</i>Δ<i>T</i>,Δ<i>h</i> = <i>c</i>Δ<i>T</i> + <i>v</i>Δ<i>P</i>。水的 <i>c</i> 是 ${M.C_WATER} kJ/(kg·K)。</p>`,
    cam: { target: [ST.cv - 2.0, -0.3, 0], az: 4, el: 6, dist: 27 }, lit: 'qbars', look: {}, scene: 'cv',
    fig: "定容与定压的对比",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kJ = x => `${f(x, 1)} kJ`;
export const PLATES = {
  air: { text: `${f(P.m, 3)} kg 空气:一个闭口系统。它的内能只取决于温度。`, facts: s => { const T = M.pistT(s.c); return [['T', `${T.toFixed(0)} K`], ['V', `${f(M.pistV(T), 4)} m³`], ["U − U₁", kJ(M.pistDU(T))]]; } },
  piston: { text: `加重的活塞使空气保持在 ${P.P} kPa。空气膨胀时顶起活塞:对外做功。`, facts: () => [['P', `${P.P} kPa`]] },
  heat: { text: "热量穿过气缸底部,因为燃烧器比空气热(返回时则是比空气冷)。", facts: s => [["至今的 Q", kJ(M.pistQ(M.pistT(s.c)))]] },
  bars: { text: "空气从状态 1 出发的热力学第一定律:输入的热量减去输出的功,等于内能的变化。", facts: s => { const T = M.pistT(s.c); return [['Q', kJ(M.pistQ(T))], ['W', kJ(M.pistW(T))], ["ΔU = Q − W", kJ(M.pistDU(T))]]; } },
  pv: { text: "定压:一条水平路径。空气膨胀并升温时,状态向右移动。", facts: s => [['P', `${P.P} kPa`], ['V', `${f(M.pistV(M.pistT(s.c)), 4)} m³`]] },
  area: { text: "路径下的面积就是边界功,这里是 P(V − V₁)。", facts: s => [['W_b', kJ(M.pistW(M.pistT(s.c)))]] },
  kilo: { text: `一千克水,以 ${M.FORM.V} m/s 的速度运动。`, facts: () => [['KE', `${f(M.KE, 2)} kJ`]] },
  forms: { text: "与加热引起的内能变化相比,整块质量的动能和势能都很小。", facts: () => [["100 m/s 时的 KE", `${f(M.KE, 2)} kJ`], ["升高 100 m 的 PE", `${f(M.PE, 2)} kJ`], ["升温 10 K 的 ΔU", `${f(M.DU_W, 1)} kJ`]] },
  tank: { text: "一个装空气的刚性储罐。罐壁不动,所以没有边界功;但功仍可通过轴或导线输入。", facts: () => [["10 min 内的 ΔU", `${M.DU_TANK} kJ`]] },
  paddle: { text: "桨轮搅拌空气:输入轴功,摩擦把它转化为内能。", facts: () => [['power', `${M.TANK.paddle * 1000} W`], ["10 min 内", `${M.W_SHAFT} kJ`]] },
  heater: { text: "边界内的电阻加热器:穿过边界的电流是电功,不是热量。", facts: () => [['power', `${M.TANK.heater} kW`], ["10 min 内", `${M.W_ELEC} kJ`]] },
  works: { text: "两个箭头都是穿过边界进入系统的功。", facts: () => [['electrical', `${M.W_ELEC} kJ`], ['shaft', `${M.W_SHAFT} kJ`]] },
  loss: { text: "热量通过罐壁散失到较冷的房间。", facts: () => [['Q_out', `${M.TANK.Qout} kJ`]] },
  ledger: { text: "十分钟内输入的能量减去输出的能量:空气内能的变化。", facts: () => [['in', `${M.W_ELEC + M.W_SHAFT} kJ`], ['out', `${M.TANK.Qout} kJ`], ['ΔU', `${M.DU_TANK} kJ`]] },
  paths: { text: "从同一状态到同一终态体积的三种膨胀:n = 0(水平)、n = 1 和 n = 1.3(更陡)。每种的终态压强各不相同。", facts: () => M.POLY.map(p => [`n = ${p.n}`, `W_b = ${f(p.W, 1)} kJ`]) },
  bwNow: { text: "正在进行的路径及其到目前为止下方的面积。", facts: s => { const p = M.POLY[M.bwStage(s.c)]; return [['path', p.name], ["至今的 W_b", kJ(M.bwWork(p, M.bwU(s.c)))], ["W_b 总计", kJ(p.W)]]; } },
  rigid: { text: "在刚性储罐中加热空气:没有功,所以每一千焦的热量都变成内能。", facts: s => [['Q', kJ(P.m * A.cv * (M.pistT(s.c) - 300))]] },
  free: { text: "在自由活塞下加热空气:内能升高相同,外加顶起活塞的功。", facts: s => [['Q', kJ(P.m * A.cp * (M.pistT(s.c) - 300))], ['W', kJ(M.pistW(M.pistT(s.c)))]] },
  piston2: { text: "重物使压强保持不变。", facts: () => [['P', `${P.P} kPa`]] },
  heat2: { text: "输入各自的热量,足以使两者从 300 K 升到同一温度。", facts: s => [['T', `${M.pistT(s.c).toFixed(0)} K`]] },
  qbars: { text: "各自所需的热量。定压的柱更高,高出的部分是所做的功 mRΔT。", facts: () => [['Q_v', kJ(M.QV)], ['Q_p', kJ(M.QP)], ["c_p − c_v = R", `${f(A.cp - A.cv, 3)} kJ/(kg·K)`]] },
};
