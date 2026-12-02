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
    kicker: "第 4 章", title: "冲量与动量", sub: "力在一段时间内的作用",
    body: `
      <p class="lede">第 3 章把牛顿定律沿轨迹积分,得到了功与能。若改为对时间积分,则得到力学中另一条重要的记账规则:力的<b>冲量</b>改变受力物体的<b>动量</b>。</p>
      <div class="eq">${tex(String.raw`\int_{t_1}^{t_2}\mathbf F\,dt = m\mathbf v_2 - m\mathbf v_1`)}</div>
      <p>当力很大而作用时间很短,短到无法逐刻测量时,这正是最自然的工具。球棒击中一个以 ${M.BAT.u} m/s 飞来的 ${M.BAT.m} kg 棒球,并将它以 ${M.BAT.v} m/s 击回。取向外的方向为正,冲量为</p>
      <div class="eq">${tex(String.raw`\begin{gathered} J = m(v_2 - v_1) \\ = ${M.BAT.m}\,(${M.BAT.v} - (-${M.BAT.u})) = ${n(M.J_BAT, 2)}\text{ N}\cdot\text{s} \end{gathered}`)}</div>
      <p>接触约 ${M.BAT.tau * 1000} ms,平均力为 ${tex.inline(String.raw`J/\Delta t \approx ${n(M.F_AVG / 1000, 1)}\text{ kN}`)},相当于一辆小汽车的重量。真实的力先升后降:这里画成面积相同的光滑脉冲,峰值接近 ${n(M.F_PK / 1000, 1)} kN。对球来说,只有这块面积才重要。</p>`,
    cam: cam('open', 19, { az: -3, el: 4 }), lit: 'bPulse', look: {}, scene: 'open',
    fig: "脉冲下的面积",
  },
  {
    kicker: '4.1', title: "线动量定理(冲量-动量定理)", sub: "mv₁ + Σ∫F dt = mv₂",
    body: `
      <p class="lede">质点的<b>动量</b>为 ${tex.inline(String.raw`\mathbf L = m\mathbf v`)},是沿速度方向的矢量,单位为 kg·m/s(与 N·s 相同)。把 ΣF = <i>m</i> d<b>v</b>/d<i>t</i> 积分得到:</p>
      <div class="eq">${tex(String.raw`m\mathbf v_1 + \sum\int_{t_1}^{t_2}\mathbf F\,dt = m\mathbf v_2`)}</div>
      <p>这是矢量方程,因此在各个方向上分别成立。当力以<b>时间</b>的函数给出时,它是合适的工具,正如力以位置的函数给出时用功与能。</p>
      <p>一个 ${M.CR.m} kg 的木箱放在 μ = ${M.CR.mu} 的地面上。一个 ${tex.inline(String.raw`P = ${M.CR.k}t`)} N 的推力作用 ${M.CR.T} s。摩擦力最大可达 ${tex.inline(String.raw`\mu mg = ${n(M.F_FR, 2)}\text{ N}`)},所以木箱直到 ${tex.inline(String.raw`t_0 = ${n(M.F_FR, 2)}/${M.CR.k} = ${n(M.T0, 3)}\text{ s}`)} 才开始滑动。此后,在水平方向上:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.CR.m}\,v_2 &= \int_{t_0}^{4} ${M.CR.k}t\,dt - ${n(M.F_FR, 2)}\,(4 - t_0) \\ v_2 &= ${n(M.V_CR, 1)}\text{ m/s} \end{aligned}`)}</div>
      <p>仅推力就提供了 ${tex.inline(String.raw`\int_0^4 ${M.CR.k}t\,dt = ${M.J_P}\text{ N}\cdot\text{s}`)},但 <i>t</i><sub>0</sub> 之前的那一部分只是在克服静摩擦,之后摩擦也要分走一份。在图上,木箱的动量就是推力与摩擦力之间的面积。</p>`,
    cam: cam('crate', 21.5, { az: 2 }), lit: 'kImp', look: {}, scene: 'crate',
    fig: "动量等于 P 与 f 之间的面积",
  },
  {
    kicker: '4.2', title: "线动量守恒", sub: "当外冲量为零时",
    body: `
      <p class="lede">两个物体相互推压时,两个力大小相等、方向相反,作用时间相同,所以它们的冲量相互抵消。若在某个方向上,这一对物体之外没有冲量,则沿该方向的总动量不变:</p>
      <div class="eq">${tex(String.raw`\sum m\mathbf v_1 = \sum m\mathbf v_2`)}</div>
      <p>水平地面上,重力和法向力都是竖直的,所以水平方向动量守恒。在短暂碰撞中作用的小力(这里是滚动阻力)给出的冲量也可忽略。</p>
      <p>一节以 ${M.CPL.u1} m/s 滚动的 ${M.CPL.m1} kg 火车车厢撞上一节静止的 ${M.CPL.m2} kg 车厢,两节连挂在一起:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} ${M.CPL.m1}(${M.CPL.u1}) + 0 = (${M.CPL.m1} + ${M.CPL.m2})\,v \\ v = ${n(M.V_CPL, 3)}\text{ m/s} \end{gathered}`)}</div>
      <p>动量守恒,但能量不守恒:动能从 ${g(M.KE1 / 1000, 1)} kJ 降到 ${g(M.KE2 / 1000, 2)} kJ,有 ${g(M.KE_LOST, 0)} J(${g(M.KE_LOST / M.KE1 * 100, 0)}%)变成了车钩变形、声音和热。这里即使用功与能也求不出答案,因为没人知道连挂力所做的功;而动量方法并不需要它。</p>`,
    cam: cam('couple', 24, { az: -2, dx: 0.6, dy: -0.4 }), lit: 'uBars', look: {}, scene: 'couple',
    fig: "总量保持不变",
  },
  {
    kicker: '4.3', title: "碰撞", sub: "恢复系数",
    body: `
      <p class="lede">在<b>对心碰撞</b>中,两个物体沿着连接质心的直线运动。碰撞过程中动量守恒,但这只是一个方程,却有两个未知的末速度。第二个方程来自接触的弹性程度。</p>
      <p><b>恢复系数</b>比较分离时的速度与接近时的速度:</p>
      <div class="eq">${tex(String.raw`e = \frac{v'_B - v'_A}{u_A - u_B}`)}</div>
      <p>它取决于材料和碰撞速度,取值从 1(完全<b>弹性</b>:没有能量损失)到 0(完全<b>塑性</b>:粘在一起,像那两节车厢)。</p>
      <p>球 A 质量 ${M.CI.mA} kg,速度 ${M.CI.uA} m/s,撞上静止的球 B(质量 ${M.CI.mB} kg),e = ${M.CI.e}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.CI.mA}(${M.CI.uA}) + 0 &= ${M.CI.mA}\,v'_A + ${M.CI.mB}\,v'_B \\ v'_B - v'_A &= ${M.CI.e}\,(${M.CI.uA}) = ${M.CI.e * M.CI.uA} \end{aligned}`)}</div>
      <p>于是 ${tex.inline(String.raw`v'_A = ${g(M.CI_OUT.v1)}`)} 且 ${tex.inline(String.raw`v'_B = ${g(M.CI_OUT.v2)}\text{ m/s}`)}:A 刚好停住。动能从 ${g(M.CI_KE[0])} J 降到 ${g(M.CI_KE[1])} J。若 e = 1,A 会以 ${g(-M.CI_EL.v1)} m/s 弹回,B 以 ${g(M.CI_EL.v2)} 离开;若 e = 0,两者将以 ${g(M.CI_PL.v1)} 一起前进。图中给出了二者之间的每一种情形。</p>`,
    cam: cam('central', 20, { az: 2, dy: 0.3 }), lit: 'eGraph', look: {}, scene: 'central',
    fig: "反弹由 e 决定",
  },
  {
    kicker: '4.4', title: "斜碰撞", sub: "沿撞击线方向,以及垂直于撞击线方向",
    body: `
      <p class="lede">当速度不沿连心线方向时,把每个速度分解为沿<b>撞击线</b> <i>n</i>(接触时通过两个球心)的分量和垂直于它的分量 <i>t</i>。</p>
      <ul>
        <li><b>沿 n 方向</b>,碰撞起作用:这一对物体动量守恒,恢复系数规则成立,与对心碰撞相同。</li>
        <li><b>沿 t 方向</b>,光滑表面只沿 <i>n</i> 方向施力,因此每个物体自己的动量和速度都不变。</li>
      </ul>
      <p>两个相同的光滑圆盘:A 以 ${M.OB.u} m/s 运动并撞上静止的 B,撞击线与 A 的路径成 ${M.OB.deg}° 角,e = ${M.OB.e}。A 的速度沿 <i>n</i> 方向的分量为 ${tex.inline(String.raw`${M.OB.u}\cos ${M.OB.deg}° = ${n(M.UN, 2)}`)},垂直方向的分量为 ${tex.inline(String.raw`${M.OB.u}\sin ${M.OB.deg}° = ${n(M.UT, 2)}`)}。沿 <i>n</i> 方向,质量相等时:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v'_{An} + v'_{Bn} = ${n(M.UN, 2)} \\ v'_{Bn} - v'_{An} = ${M.OB.e}\,(${n(M.UN, 2)}) \\ v'_{An} = ${n(M.VAN, 3)}, \quad v'_{Bn} = ${n(M.VBN, 3)}\text{ m/s} \end{gathered}`)}</div>
      <p>B 沿 <i>n</i> 方向以 ${g(M.VB_OB, 2)} m/s 离开。A 垂直于撞击线方向的 ${n(M.UT, 2)} m/s 保持不变,所以它以 ${tex.inline(String.raw`\sqrt{${n(M.VAN, 3)}^2 + ${n(M.UT, 2)}^2} = ${n(M.VA_OB, 2)}\text{ m/s}`)} 离开,偏离 B 一侧。(若 e = 1,两者恰好成直角离开,打台球的人都知道这一点。)</p>`,
    cam: cam('oblique', 19, { el: 6 }), lit: 'qComp', look: {}, scene: 'oblique',
    fig: "两个分量,两条规律",
  },
  {
    kicker: '4.5', title: "动量矩", sub: "动量的矩",
    body: `
      <p class="lede">质点对点 O 的<b>动量矩</b>(角动量)是其动量对 O 的矩:</p>
      <div class="eq">${tex(String.raw`\mathbf H_O = \mathbf r\times m\mathbf v, \qquad \sum\mathbf M_O = \dot{\mathbf H}_O`)}</div>
      <p>在平面内,其大小为 <i>m v d</i>,其中 <i>d</i> 是 O 到速度作用线的垂直距离,单位为 kg·m²/s。对时间积分后,力矩的角冲量改变动量矩。所以,若各力<b>对 O 无矩</b>,则 H<sub>O</sub> 守恒。</p>
      <p>一个 ${M.ST.m} kg 的小球在光滑桌面上以 ${M.ST.v1} m/s 沿半径 ${M.ST.r1} m 的圆周滑动,由穿过小孔的细绳拉住。然后把绳向下拉,直到半径变为 ${M.ST.r2} m。绳的拉力始终指向小孔,所以对小孔没有矩:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} m r_1 v_1 = m r_2 v_2 \\ v_2 = \frac{${M.ST.r1}\,(${M.ST.v1})}{${M.ST.r2}} = ${g(M.V2_ST)}\text{ m/s} \end{gathered}`)}</div>
      <p>半径减半,速度加倍,转一圈的时间降为四分之一。能量不守恒:拉绳的手做了 ${tex.inline(String.raw`\tfrac12(${M.ST.m})(${g(M.V2_ST)}^2 - ${M.ST.v1}^2) = ${n(M.W_ST, 2)}\text{ J}`)} 的功。行星对太阳保持动量矩不变也是同样的道理,这就是开普勒第二定律。</p>`,
    cam: cam('string', 15, { el: 8 }), lit: 'sVel', look: {}, scene: 'string',
    fig: "收近后,转得更快",
  },
  {
    kicker: '4.6', title: "变质量", sub: "火箭方程",
    body: `
      <p class="lede">火箭向排出的气体施力,气体反过来推火箭。在短时间 d<i>t</i> 内,它相对于自身以速度 <i>u</i> 抛出质量 d<i>m</i>。在没有外力时,火箭与排出气体的动量给出</p>
      <div class="eq">${tex(String.raw`m\,\frac{dv}{dt} = \dot m_e\,u`)}</div>
      <p>其中 ${tex.inline(String.raw`\dot m_e`)} 是气体的排出速率。右边是<b>推力</b>:它的作用像一个力,尽管并没有火箭之外的物体提供它。由于 ${tex.inline(String.raw`\dot m_e = -dm/dt`)},从满质量 <i>m</i><sub>0</sub> 到燃尽质量 <i>m</i><sub>f</sub> 分离变量并积分:</p>
      <div class="eq">${tex(String.raw`\Delta v = u\ln\frac{m_0}{m_f}`)}</div>
      <p>排气速度为 ${M.RK.u} m/s,燃料占起始质量的四分之三(质量比为 ${M.RK.ratio}),则 ${tex.inline(String.raw`\Delta v = ${M.RK.u}\ln ${M.RK.ratio} = ${n(M.DV_RK, 0)}\text{ m/s}`)},条件是在没有引力或阻力的真空中。对数是航天的难点:每多增加一个 <i>u</i> 的速度,质量比就要再乘以 <i>e</i> ≈ 2.72,这就是火箭要抛弃空的级的原因。火箭可以比自己的排气更快:这里当起始质量损失了 ${g((1 - Math.exp(-1)) * 100, 0)}% 时,它越过 ${M.RK.u} m/s。</p>`,
    cam: cam('rocket', 20, { el: 3, dy: 0.3 }), lit: 'tCurve', look: {}, scene: 'rocket',
    fig: "速度来自对数",
  },
];

const P = (scene, s) => M.phase(scene, s);
const bt = s => M.batT(P('open', s));
const ct = s => (P('couple', s) - M.TC) * 3.2;
const it = s => P('central', s) - 0.45;
const it4 = s => P('oblique', s) - 0.42;

export const PLATES = {
  bBat: { text: "球棒在这里保持不动:冲量改变的是球的运动。", facts: () => [['contact', `${M.BAT.tau * 1000} ms`]] },
  bBall: { text: `一个 ${M.BAT.m} kg 的棒球。`, facts: s => [['v', `${g(M.batV(bt(s)), 1)} m/s`], ['mv', `${g(M.BAT.m * M.batV(bt(s)), 2)} kg·m/s`]] },
  bPulse: { text: "球棒对球的力随时间的变化。其下的面积就是冲量。", facts: s => [["当前 F", `${g(M.batF(bt(s)) / 1000, 1)} kN`], ["目前的面积", `${g(M.batJ(bt(s)), 2)} N·s`], ['average', `${g(M.F_AVG / 1000, 2)} kN`]] },
  bVel: { text: "球的速度,随着面积累积而增加 J/m。", facts: () => [["Δv", `${M.BAT.u + M.BAT.v} m/s`]] },
  kCrate: { text: `${M.CR.m} kg 的木箱放在 μ = ${M.CR.mu} 的地面上。`, facts: s => [['t', `${g(M.crT(P('crate', s)), 2)} s`], ['v', `${g(M.crV(M.crT(P('crate', s))), 2)} m/s`]] },
  kPush: { text: "推力每秒增大 100 N。", facts: s => [['P', `${g(M.CR.k * M.crT(P('crate', s)), 0)} N`]] },
  kFric: { text: "摩擦力:在达到 μmg 之前与推力相等,木箱一旦滑动,则保持为定值 μmg。", facts: () => [['μmg', `${g(M.F_FR, 2)} N`], ["滑行自", `${g(M.T0, 3)} s`]] },
  kImp: { text: "推力与摩擦力之间的面积:合冲量,等于木箱的动量。", facts: s => { const t = M.crT(P('crate', s)); return [['area', `${g(M.CR.m * M.crV(t), 1)} N·s`]]; } },
  uCar1: { text: `一节 ${M.CPL.m1} kg 的火车车厢。`, facts: s => [['v', `${g(ct(s) < 0 ? M.CPL.u1 : M.V_CPL, 3)} m/s`]] },
  uCar2: { text: `一节 ${M.CPL.m2} kg 的火车车厢,被撞之前静止。`, facts: s => [['v', `${g(ct(s) < 0 ? 0 : M.V_CPL, 3)} m/s`]] },
  uBars: { text: "每节车厢的动量以及总动量。连挂把动量从一节车厢转移到另一节,总量保持不变。", facts: () => [['total', `${M.CPL.m1 * M.CPL.u1} kg·m/s`]] },
  uKE: { text: "碰撞前后的动能:连挂过程中不守恒。", facts: () => [['before', `${g(M.KE1, 0)} J`], ['after', `${g(M.KE2, 0)} J`]] },
  eA: { text: `球 A,${M.CI.mA} kg。`, facts: s => [['v', `${g(it(s) < 0 ? M.CI.uA : M.CI_OUT.v1, 2)} m/s`]] },
  eB: { text: `球 B,${M.CI.mB} kg。`, facts: s => [['v', `${g(it(s) < 0 ? 0 : M.CI_OUT.v2, 2)} m/s`]] },
  eGraph: { text: "碰撞后两个速度,e 从 0(塑性)到 1(弹性)。圆点标出 e = 0.5。", facts: () => [["e = 0", `${g(M.CI_PL.v1)}, ${g(M.CI_PL.v2)} m/s`], ["e = 1", `${g(M.CI_EL.v1)}, ${g(M.CI_EL.v2)} m/s`]] },
  qLine: { text: "撞击线 n:接触时通过两个球心。接触力只沿它作用。", facts: () => [["与 A 的路径的夹角", `${M.OB.deg}°`]] },
  qA: { text: "圆盘 A:其 t 分量不变;其 n 分量因碰撞而减小。", facts: s => [['speed', `${g(it4(s) < 0 ? M.OB.u : M.VA_OB, 3)} m/s`]] },
  qB: { text: "圆盘 B 沿 n 方向离开:它只受到沿 n 方向的力。", facts: s => [['speed', `${g(it4(s) < 0 ? 0 : M.VB_OB, 3)} m/s`]] },
  qComp: { text: "A 的速度,分解为沿撞击线和垂直于撞击线两个分量。", facts: s => it4(s) < 0 ? [['n', `${g(M.UN, 2)} m/s`], ['t', `${g(M.UT, 2)} m/s`]] : [['n', `${g(M.VAN, 3)} m/s`], ['t', `${g(M.UT, 2)} m/s`]] },
  sHole: { text: "小孔 O。绳拉向小孔,所以绳对小孔没有矩。", facts: () => [['H_O', `${g(M.H_ST, 2)} kg·m²/s`]] },
  sBall: { text: `一个 ${M.ST.m} kg 的小球在光滑桌面上滑动。`, facts: s => { const r = M.stR(P('string', s)); return [['r', `${g(r, 3)} m`], ["m r v", `${g(M.H_ST, 2)} kg·m²/s`]]; } },
  sVel: { text: "速度在此始终垂直于绳。r v 保持不变,所以 r 减小时 v 增大。", facts: s => { const r = M.stR(P('string', s)); return [['v', `${g(M.H_ST / (M.ST.m * r), 2)} m/s`]]; } },
  sPull: { text: "绳的张力,为 mv²/r,指向小孔。绳被拉进时它做功。", facts: s => { const r = M.stR(P('string', s)), v = M.H_ST / (M.ST.m * r); return [['T', `${g(M.ST.m * v * v / r, 2)} N`]]; } },
  tRocket: { text: `一枚火箭,其排出气体相对火箭的速度为 ${M.RK.u} m/s。起始质量的四分之三是燃料。`, facts: s => [["剩余质量", `${g(M.rkM(M.rkF(P('rocket', s))) * 100, 0)}%`]] },
  tThrust: { text: "推力:排出气体的速率乘以它的相对速度。", facts: () => [['u', `${M.RK.u} m/s`]] },
  tCurve: { text: "速度与燃烧燃料量的关系:v = u ln(m₀/m)。火箭越轻,速度增长越快。", facts: s => [['v', `${g(M.rkV(M.rkF(P('rocket', s))), 0)} m/s`], ["燃尽时", `${g(M.DV_RK, 0)} m/s`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/impulse.mjs
