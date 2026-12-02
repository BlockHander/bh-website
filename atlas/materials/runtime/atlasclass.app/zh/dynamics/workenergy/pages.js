// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

export const PAGES = [
  {
    kicker: "第 3 章", title: "功和能", sub: "力在一段距离上的作用",
    body: `
      <p class="lede">ΣF = <i>ma</i> 给出某一瞬时的加速度。我们常常只想知道物体到达某处时的速度有多大:山坡底部、弹簧推力结束时。沿轨迹对牛顿定律积分可以直接回答,而且不出现时间。</p>
      <p>把定律的切向部分写成 ${tex.inline(String.raw`F_t = m v\,dv/ds`)},并从位置 1 积分到位置 2:</p>
      <div class="eq">${tex(String.raw`\int_{s_1}^{s_2} F_t\,ds = \tfrac12 m v_2^2 - \tfrac12 m v_1^2`)}</div>
      <p>左边是各力所做的<b>功</b>;右边是<b>动能</b>的变化 ${tex.inline(String.raw`T = \tfrac12 mv^2`)}。两者都是标量,单位为焦耳(1 J = 1 N·m),所以不需要分解方向。</p>
      <p>一个 ${M.PEN.m} kg、${M.PEN.L} m 长的单摆从 ${M.PEN.deg}° 处释放。下摆途中重力做功 ${g(M.PEN_E, 2)} J,所以在底部 ${tex.inline(String.raw`v = \sqrt{2(${n(M.PEN_E, 2)})/${M.PEN.m}} = ${n(M.PEN_V, 2)}\text{ m/s}`)},与圆弧的形状无关。然后它在上摆时把这份功还回去。能量柱显示能量在动能与势能之间转移,而总量保持不变。</p>`,
    cam: cam('open', 19, { az: -4, el: 5, dx: -0.2 }), lit: 'oBars', look: {}, scene: 'open',
    fig: "T 与 V 互换位置",
  },
  {
    kicker: '3.1', title: "力的功", sub: "力乘以沿运动方向的位移",
    body: `
      <p class="lede">力 <b>F</b> 在其作用点移动时做功 ${tex.inline(String.raw`U = \int \mathbf F\cdot d\mathbf r`)}。只有沿运动方向的那部分力起作用:与运动垂直的力,例如在表面上滑动的物体所受的法向力,不做功。</p>
      <ul>
        <li><b>恒力</b>与直线位移 Δ<i>s</i> 成角 θ:${tex.inline(String.raw`U = F\cos\theta\,\Delta s`)}。${M.CF.F} N 的拉力与运动方向成 ${M.CF.deg}°,移动 ${M.CF.d} m,做功 ${g(M.U_CF, 1)} J。</li>
        <li><b>重力</b>:${tex.inline(String.raw`U = -W\,\Delta y`)},上升时为负,下降时为正,与路径无关。</li>
        <li><b>弹簧</b>刚度为 <i>k</i>,自由长度处伸长量为 <i>s</i>:对所连接的物体 ${tex.inline(String.raw`U = -\tfrac12 k(s_2^2 - s_1^2)`)}。</li>
        <li><b>动摩擦力</b>:${tex.inline(String.raw`U = -\mu_k N\,\Delta s`)},总是为负,并且取决于路径的长度。</li>
      </ul>
      <p>在力对位置的图上,功就是曲线下的面积。弹簧的力 <i>ks</i> 是一条直线,所以两个伸长量之间的功是一个梯形。把物块从 ${M.SPR.s1} m 拉到 ${M.SPR.s2} m,对抗刚度 ${M.SPR.k} N/m 的弹簧,弹簧做的功为</p>
      <div class="eq">${tex(String.raw`U = -\tfrac12(${M.SPR.k})(${M.SPR.s2}^2 - ${M.SPR.s1}^2) = ${n(M.U_SPR, 2)}\text{ J}`)}</div>
      <p>对物块而言。它为负,因为物块向外移动时弹簧向后拉;放回去时,弹簧做功 +${g(-M.U_SPR)} J。这个功不是 ½<i>k</i>(Δ<i>s</i>)²,那只会给出 ${g(0.5 * M.SPR.k * (M.SPR.s2 - M.SPR.s1) ** 2)} J:弹簧本来就已被拉伸了。</p>`,
    cam: cam('work', 20, { az: 3, dy: 0.4 }), lit: 'wArea', look: {}, scene: 'work',
    fig: "功就是 F 曲线下的面积",
  },
  {
    kicker: '3.2', title: "动能定理(功能原理)", sub: "T₁ + ΣU₁₋₂ = T₂",
    body: `
      <p class="lede">把作用在质点上每个力所做的功相加,就得到它的动能变化:</p>
      <div class="eq">${tex(String.raw`T_1 + \sum U_{1\to2} = T_2`)}</div>
      <p>画出受力图,判断哪些力做功,把它们沿路径的功加起来,速度就出来了。不做功的力(这里的法向力、销钉的反力)根本不进入方程。</p>
      <p>再看第 2 章的斜面:一个 ${M.RAMP.m} kg 的木箱在 ${M.RAMP.deg}° 的斜面上放手,μ<sub>k</sub> = ${M.RAMP.mu},滑下 ${M.RAMP.d} m 后。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} U_W &= mg\sin\theta\,d = ${n(M.U_W, 2)}\text{ J} \\ U_f &= -\mu_k mg\cos\theta\,d = ${n(M.U_F, 2)}\text{ J} \\ T_2 &= ${n(M.U_W, 2)} - ${n(-M.U_F, 2)} = ${n(M.T_END, 2)}\text{ J} \end{aligned}`)}</div>
      <p>所以 ${tex.inline(String.raw`v_2 = \sqrt{2T_2/m} = ${n(M.V_END, 2)}\text{ m/s}`)},与 ΣF = <i>ma</i> 给出的答案相同,但不必求加速度或时间。能量柱记录了木箱下滑时的情形:重力的功(正)、摩擦力的功(负,按其大小画出)以及它们留下的动能。</p>
      <p>该原理也适用于质点系,只要计入内力的功。对于由绷紧的不可伸长的绳连接的物体,这些内力的功成对抵消。</p>`,
    cam: cam('ramp', 19.5, { az: -3, dx: -0.3 }), lit: 'rBars', look: {}, scene: 'ramp',
    fig: "功的统计",
  },
  {
    kicker: '3.3', title: "功率与效率", sub: "做功的快慢",
    body: `
      <p class="lede"><b>功率</b>是做功的快慢。对运动质点上的力,</p>
      <div class="eq">${tex(String.raw`P = \frac{dU}{dt} = \mathbf F\cdot\mathbf v`)}</div>
      <p>单位为瓦特(1 W = 1 J/s)。机器按它能提供的功率而不是功来额定:同样的提升若慢慢做,只需较小的电动机。</p>
      <p>一台起重机以恒定的 ${M.HOIST.v} m/s 提升 ${M.HOIST.m} kg 的重物。匀速时缆绳张力等于重力,所以传递给重物的功率为</p>
      <div class="eq">${tex(String.raw`\begin{gathered} P_{\text{out}} = Tv = mgv \\ = (${M.HOIST.m})(${M.G})(${M.HOIST.v}) = ${n(M.P_OUT, 0)}\text{ W} \end{gathered}`)}</div>
      <p>没有哪台机器能把输入全部输出;摩擦和电损耗把一部分变成热。<b>效率</b>为 ${tex.inline(String.raw`\varepsilon = P_{\text{out}}/P_{\text{in}}`)}。对于效率为 ${g(M.HOIST.eff * 100)}% 的电动机,${tex.inline(String.raw`P_{\text{in}} = ${n(M.P_OUT, 0)}/${M.HOIST.eff} = ${n(M.P_IN / 1000, 2)}\text{ kW}`)},损失了 ${g((M.P_IN - M.P_OUT) / 1000, 2)} kW。</p>
      <p>同一个公式也可用来确定汽车发动机的大小:在 ${M.CAR.v} m/s 时克服 ${M.CAR.F} N 的空气阻力和滚动阻力,巡航需要车轮处 ${tex.inline(String.raw`Fv = ${n(M.P_CAR / 1000, 0)}\text{ kW}`)},约 20 马力。由于阻力按 <i>v</i>² 增长,巡航功率按 <i>v</i>³ 增长。</p>`,
    cam: cam('hoist', 19.5, { az: 3, dx: -0.6 }), lit: 'hBars', look: {}, scene: 'hoist',
    fig: "输入功率,输出功率",
  },
  {
    kicker: '3.4', title: "保守力", sub: "功只与始末位置有关",
    body: `
      <p class="lede">重力在两点之间所做的功是 −<i>W</i>Δ<i>y</i>,与路径无关;弹簧的功 −½<i>k</i>(<i>s</i>₂² − <i>s</i>₁²) 也是如此。这类力是<b>保守力</b>,每个都有一个<b>势能</b> <i>V</i>,使它的功为 ${tex.inline(String.raw`U_{1\to2} = V_1 - V_2`)}:</p>
      <div class="eq">${tex(String.raw`V_g = Wy \qquad V_e = \tfrac12 ks^2`)}</div>
      <p>力是势能的斜率,指向下坡方向:${tex.inline(String.raw`\mathbf F = -\nabla V`)}。摩擦力和阻力不是保守力:它们的功取决于物体走过的路程,并且总是带走能量。</p>
      <p>两条无摩擦轨道把高 ${M.DROP.h} m 的 A 与底部水平距离 ${M.DROP.w} m 的 B 连接起来。重力在两条轨道上做的功相同,所以小球无论走哪条,到达 B 的速度都相同:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_B = \sqrt{2gh} \\ = \sqrt{2(${M.G})(${M.DROP.h})} = ${n(M.V_DROP, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>但到达的时间不同。直轨道用 ${g(M.LINE.T, 2)} s;曲轨道先陡降、很早就获得速度,用 ${g(M.CYC.T, 2)} s。它的形状是摆线,是两点之间最快的路径(最速降线)。能量给出速度;只有运动方程才给出时间。</p>`,
    cam: cam('paths', 16.5, { az: -4 }), lit: 'cSpeed', look: {}, scene: 'paths',
    fig: "同样的下降高度,同样的速度,不同的时间",
  },
  {
    kicker: '3.5', title: "能量守恒", sub: "T₁ + V₁ = T₂ + V₂",
    body: `
      <p class="lede">当每个做功的力都是保守力时,它的功可以移到另一侧作为势能,剩下的就是一条守恒定律:</p>
      <div class="eq">${tex(String.raw`T_1 + V_1 = T_2 + V_2`)}</div>
      <p>一个发射弹簧,<i>k</i> = ${M.LAU.k} N/m,抵着 ${M.LAU.m} kg 的物块被压缩 ${M.LAU.x} m,然后释放,物块冲上一条向上弯曲的光滑轨道。一开始全部是弹性势能:</p>
      <div class="eq">${tex(String.raw`V_e = \tfrac12(${M.LAU.k})(${M.LAU.x})^2 = ${n(M.LAU_E, 1)}\text{ J}`)}</div>
      <p>它离开弹簧时速度为 ${tex.inline(String.raw`\sqrt{2(${n(M.LAU_E)})/${M.LAU.m}} = ${n(M.LAU_V0, 2)}\text{ m/s}`)}。在轨道上升 ${M.LAU_Y} m 处,${g(M.LAU.m * M.G * M.LAU_Y, 2)} J 是重力势能,所以</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \tfrac12(${M.LAU.m})v^2 = ${n(M.LAU_E)} - ${n(M.LAU.m * M.G * M.LAU_Y, 3)} \\ \Rightarrow\ v = ${n(M.LAU_VY, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>它一直爬升到全部 ${g(M.LAU_E)} J 都成为重力势能,即 ${tex.inline(String.raw`h = ${n(M.LAU_E)}/(${M.LAU.m} \cdot ${M.G}) = ${n(M.LAU_H, 2)}\text{ m}`)},然后滑回来,把弹簧压缩到与开始时一样。轨道的形状改变行程的时间,但不改变物块能到达的高度。</p>
      <p>有摩擦时,把它写成 ${tex.inline(String.raw`T_1 + V_1 + U_{\text{nc}} = T_2 + V_2`)},其中非保守力的功 <i>U</i><sub>nc</sub> 为负:这就是变成热的能量。</p>`,
    cam: cam('launch', 21, { az: 3, dx: 0.8 }), lit: 'lBars', look: {}, scene: 'launch',
    fig: "弹簧、重力、运动:总量唯一",
  },
  {
    kicker: '3.6', title: "能量与力结合:圆环轨道", sub: "从多高处开始",
    body: `
      <p class="lede">能量给出每一点的速度;法向方程再给出轨道必须提供的力。两者合起来回答一个经典问题:小球必须从多高处出发才能通过圆环?</p>
      <p>在半径为 <i>R</i> 的圆环顶部,轨道以 <i>N</i> 向下推,重力以 <i>mg</i> 向下拉;两者合起来必须提供 <i>mv</i>²/<i>R</i>。轨道只能推,所以 <i>N</i> ≥ 0,小球所能达到的最小速度为</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg = \frac{mv_{\text{top}}^2}{R} \\ \Rightarrow\ v_{\text{top}} = \sqrt{gR} = ${n(M.V_TOP, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>对 <i>R</i> = ${M.LOOP.R} m。从释放点(静止,高度 <i>h</i>)到顶部(高度 2<i>R</i>)的能量方程:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mgh = mg(2R) + \tfrac12 m(gR) \\ \Rightarrow\ h = 2.5R = ${n(M.H_MIN)}\text{ m} \end{gathered}`)}</div>
      <p>再低一点,小球就会在到达顶部之前脱离轨道。在底部它的速度为 ${g(M.V_BOT, 2)} m/s,轨道必须以</p>
      <div class="eq">${tex(String.raw`\begin{gathered} N = mg + \frac{mv^2}{R} \\ = mg + 5mg = 6mg \end{gathered}`)}</div>
      <p>向上推,是球重力的六倍,对任何圆环和任何小球都是如此。(实际的球还会滚动,一部分能量转化为转动;第 6 章会把它补上。)</p>`,
    cam: cam('loop', 22, { az: -2, dx: -0.4 }), lit: 'pNormal', look: {}, scene: 'loop',
    fig: "刚好通过圆环",
  },
];

const P = (scene, s) => M.phase(scene, s);
const pen = s => M.penTh(P('open', s));
export const PLATES = {
  oPend: { text: `一个 ${M.PEN.m} kg 的摆锤,系在 ${M.PEN.L} m 的绳上,从 ${M.PEN.deg}° 处摆动。`, facts: s => [['angle', `${g(pen(s) * 180 / Math.PI, 1)}°`], ['height', `${g(M.PEN.L * (1 - Math.cos(pen(s))), 2)} m`]] },
  oVel: { text: "摆锤沿圆弧的速度。", facts: s => [['v', `${g(Math.sqrt(2 * Math.max(M.penT(pen(s)), 0) / M.PEN.m), 2)} m/s`]] },
  oBars: { text: "动能 T、势能 V(底部为零),以及两者之和。", facts: s => [['T', `${g(M.penT(pen(s)), 2)} J`], ['V', `${g(M.penV(pen(s)), 2)} J`], ["T + V", `${g(M.PEN_E, 2)} J`]] },
  wSpring: { text: `刚度为 ${M.SPR.k} N/m 的弹簧。它的力是 ks,指向自由长度。`, facts: s => [['s', `${g(M.sprS(P('work', s)), 3)} m`], ['F', `${g(M.SPR.k * M.sprS(P('work', s)), 1)} N`]] },
  wBlock: { text: "物块,在光滑地面上被拉出,再放回。", facts: () => [] },
  wLine: { text: "力与伸长量:F = ks。", facts: () => [['slope', `${M.SPR.k} N/m`]] },
  wArea: { text: "从 s₁ 到当前伸长量之间,直线下的面积:到目前为止克服弹簧所做的功。", facts: s => { const sv = Math.max(M.sprS(P('work', s)), M.SPR.s1); return [['area', `${g(0.5 * M.SPR.k * (sv * sv - M.SPR.s1 ** 2), 2)} J`]]; } },
  rCrate: { text: "木箱,它的重力、法向力(不做功)和摩擦力。", facts: s => [['s', `${g(M.rampS(P('ramp', s)), 2)} m`]] },
  rBars: { text: "重力的功(+),摩擦力的功(−,按其大小画出),以及它们留下的动能。", facts: s => { const sd = M.rampS(P('ramp', s)), uw = M.U_W * sd / M.RAMP.d, uf = M.U_F * sd / M.RAMP.d; return [['U_W', `${g(uw, 1)} J`], ['U_f', `${g(uf, 1)} J`], ['T', `${g(uw + uf, 1)} J`]]; } },
  hMotor: { text: "电动机带动卷筒,把缆绳收进来。", facts: () => [['P_in', `${g(M.P_IN / 1000, 2)} kW`], ['ε', `${M.HOIST.eff}`]] },
  hCrate: { text: `${M.HOIST.m} kg 以恒定速度上升:张力等于重力。`, facts: () => [['T', `${g(M.HOIST.m * M.G, 0)} N`], ['v', `${M.HOIST.v} m/s`]] },
  hBars: { text: "输入功率、传给重物的功率,以及作为热量损失的差值。", facts: () => [['P_out', `${g(M.P_OUT / 1000, 2)} kW`], ['lost', `${g((M.P_IN - M.P_OUT) / 1000, 3)} kW`]] },
  cLine: { text: "从 A 到 B 的一条无摩擦直轨道。", facts: () => [['time', `${g(M.LINE.T, 3)} s`]] },
  cCurve: { text: "从 A 到 B 的摆线:先陡,所以更早获得速度。", facts: () => [['time', `${g(M.CYC.T, 3)} s`]] },
  cSpeed: { text: `在任何无摩擦轨道上,下降 ${M.DROP.h} m 在底部给出 √(2gh)。`, facts: () => [['v_B', `${g(M.V_DROP, 2)} m/s`]] },
  lTrack: { text: "一条光滑轨道:先是平的,然后按 y = (x − 2.5)²/2.5 向上弯曲。", facts: () => [["到达顶点", `${g(M.LAU_H, 2)} m`]] },
  lSpring: { text: `刚度 ${M.LAU.k} N/m 的弹簧,被压缩 ${M.LAU.x} m。`, facts: () => [['stored', `${g(M.LAU_E)} J`]] },
  lBlock: { text: `${M.LAU.m} kg 的物块。`, facts: s => { const [x, y] = M.lauPos(P('launch', s)); return [['height', `${g(y, 2)} m`], ['speed', `${g(M.lauV([x, y]), 2)} m/s`]]; } },
  lBars: { text: "弹性势能、重力势能和动能。它们的总和始终是同一个 40 J。", facts: s => { const [x, y] = M.lauPos(P('launch', s)), Ve = 0.5 * M.LAU.k * Math.max(-x, 0) ** 2, Vg = M.LAU.m * M.G * y; return [['V_e', `${g(Ve, 1)} J`], ['V_g', `${g(Vg, 1)} J`], ['T', `${g(Math.max(M.LAU_E - Ve - Vg, 0), 1)} J`]]; } },
  pTrack: { text: `通向半径 ${M.LOOP.R} m 圆环的斜坡。`, facts: () => [["最小起始高度", `${M.H_MIN} m`]] },
  pBall: { text: "一个小球,从静止开始,在恰好 2.5R 的高度释放。", facts: s => { const [, y] = M.loopPos(P('loop', s)); return [['height', `${g(y, 2)} m`], ['speed', `${g(M.loopV([0, y]), 2)} m/s`]]; } },
  pNormal: { text: "在圆环上:轨道的推力与重力。顶部推力为零;底部为 6mg。", facts: () => [["顶点处的 v", `${g(M.V_TOP, 2)} m/s`], ["底部的 N", `${g(M.N_BOT, 1)} N(对 1 kg)`]] },
  pBars: { text: "沿途的重力势能和动能。", facts: () => [['total', `${g(M.LOOP.m * M.G * M.H_MIN, 2)} J`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/workenergy.mjs
