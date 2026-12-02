// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const [SP, DI, HO] = M.SHAPES;

export const PAGES = [
  {
    kicker: "第 6 章", title: "刚体平面动力学", sub: "力、力矩以及它们引起的运动",
    body: `
      <p class="lede">让一个实心球、一个实心圆盘和一个圆环从斜面顶端同时滚下。不论它们的质量和大小如何,到达底部的先后顺序每次都相同:先是球,然后是圆盘,最后是圆环。</p>
      <p>第 2 章会说三者的加速度都是 <i>g</i> sin θ。这对无摩擦滑动的物块是对的,但滚动的物体还必须被带动旋转,而这有多难取决于质量分布在哪里。<b>质量转动惯量</b> <i>I</i> 衡量的就是这一点:圆环的全部质量都在边缘,所以在质量和半径相同时,它最难被加速旋转。</p>
      <p>本章在 ΣF = <i>ma</i> 之外增加了一个力矩方程。对于 ${M.RACE.deg}°、长 ${M.RACE.L} m 的斜面,${tex.inline(String.raw`I = k\,mr^2`)} 的物体以 ${tex.inline(String.raw`a = \dfrac{g\sin\theta}{1 + k}`)} 滚下(第 6.4 页说明原因)。加速度以及到达底部的时间:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{sphere, } k = \tfrac25&: \ ${n(SP.a, 2)}\text{ m/s}^2,\ ${n(SP.t, 2)}\text{ s} \\ \text{disk, } k = \tfrac12&: \ ${n(DI.a, 2)}\text{ m/s}^2,\ ${n(DI.t, 2)}\text{ s} \\ \text{hoop, } k = 1&: \ ${n(HO.a, 2)}\text{ m/s}^2,\ ${n(HO.t, 2)}\text{ s} \end{aligned}`)}</div>
      <p>质量和半径都被消去,只有形状起作用。无摩擦滑动的物块会胜过这三者,用时 ${n(M.T_SLIDE, 2)} s。</p>`,
    cam: cam('open', 21, { az: -3, el: 4 }), lit: 'oHoop', look: {}, scene: 'open',
    fig: "圆环总是输",
  },
  {
    kicker: '6.1', title: "质量转动惯量", sub: "质量如何抵抗转动",
    body: `
      <p class="lede">对于转动,转动惯量扮演的角色相当于直线运动中的质量。每一小块质量按它到轴的距离的平方计入:</p>
      <div class="eq">${tex(String.raw`I = \int r^2\,dm`)}</div>
      <p>单位为 kg·m²。几个反复出现的例子,均相对于通过质心 G 的轴:细杆,${tex.inline(String.raw`\tfrac1{12}mL^2`)};实心圆盘或圆柱,${tex.inline(String.raw`\tfrac12 mr^2`)};圆环或细环,${tex.inline(String.raw`mr^2`)};实心球,${tex.inline(String.raw`\tfrac25 mr^2`)}。</p>
      <p>对于与过 G 的轴相距 <i>d</i> 的任何平行轴,<b>平行轴定理</b>给出</p>
      <div class="eq">${tex(String.raw`I = I_G + md^2`)}</div>
      <p>一根质量 ${M.ROD.m} kg、长 ${M.ROD.L} m 的杆,${tex.inline(String.raw`I_G = \tfrac1{12}(${M.ROD.m})(${M.ROD.L})^2 = ${n(M.I_G, 2)}\text{ kg}\cdot\text{m}^2`)}。绕其端点,${tex.inline(String.raw`I_O = ${n(M.I_G, 2)} + ${M.ROD.m}(${M.ROD.L / 2})^2 = ${n(M.I_END, 2)}\text{ kg}\cdot\text{m}^2`)},是前者的四倍。同样 ${M.TORQUE} N·m 的力矩,使第一根的角加速度为 ${g(M.AL_G)} rad/s²,第二根只有 ${g(M.AL_END)} rad/s²:图中,绕中点转的杆转了四圈,另一根才转一圈。</p>`,
    cam: cam('inertia', 20, { el: 4 }), lit: 'iMoment', look: {}, scene: 'inertia',
    fig: "转动惯量相同,转速只有四分之一",
  },
  {
    kicker: '6.2', title: "平移", sub: "移动但不转动",
    body: `
      <p class="lede">作平面运动的刚体服从三个方程:两个对应质心,一个对应转动,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_x = m(a_G)_x \\ \sum F_y = m(a_G)_y \\ \sum M_G = I_G\,\alpha \end{gathered}`)}</div>
      <p>当它只作平移时,α = 0,所以对 G 的力矩必须平衡。仅这一个条件就决定了载荷在各支承之间如何分配。</p>
      <p>一个 ${M.CAB.m} kg 的柜子,宽 ${M.CAB.w} m、高 ${M.CAB.h} m,G 在其中心,放在以 ${M.CAB.a} m/s² 加速的卡车上。脚处的摩擦力必须给它 ${tex.inline(String.raw`ma = ${M.F_CAB}\text{ N}`)} 的向前的力,作用在地面高度,即 G 下方 ${M.CAB.h / 2} m。取 ${tex.inline(String.raw`N_r + N_f = mg`)} 并对 G 取矩,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} (N_r - N_f)\,\tfrac{${M.CAB.w}}{2} = ${M.F_CAB}\,(${M.CAB.h / 2}) \\ N_r = ${n(M.N_REAR, 2)}\text{ N}, \quad N_f = ${n(M.N_FRONT, 2)}\text{ N} \end{gathered}`)}</div>
      <p>后脚承受的力约为前脚的四倍。在 ${tex.inline(String.raw`a = g\,w/h = ${n(M.A_TIP, 2)}\text{ m/s}^2`)} 时前脚的支持力降为零,柜子向后翻倒,前提是摩擦力(在 2 m/s² 时 μ 大于 ${n(M.MU_MIN, 3)})使它不先滑动。</p>`,
    cam: cam('tip', 20, { az: 2, el: 4 }), lit: 'tFeet', look: {}, scene: 'tip',
    fig: "后脚承受载荷",
  },
  {
    kicker: '6.3', title: "定轴转动", sub: "绕销钉转动",
    body: `
      <p class="lede">绕固定销钉 O 转动的物体,其质心在圆周上,所以 ${tex.inline(String.raw`(a_G)_t = \alpha r_G`)} 且 ${tex.inline(String.raw`(a_G)_n = \omega^2 r_G`)}。对销钉取矩,可使它未知的作用力不出现在方程中:</p>
      <div class="eq">${tex(String.raw`\sum M_O = I_O\,\alpha`)}</div>
      <p>第 6.1 页的杆一端用销钉固定,从水平位置放手。释放瞬间 ω = 0,它的重力作用在距销钉 ${M.ROD.L / 2} m 处:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\,\tfrac{L}{2} = \tfrac13 mL^2\,\alpha \\ \alpha = \frac{3g}{2L} = ${n(M.AL0, 2)}\text{ rad/s}^2 \end{gathered}`)}</div>
      <p>所以 G 开始以 ${tex.inline(String.raw`\alpha L/2 = ${n(M.AG0, 2)}\text{ m/s}^2`)} 下降,小于 <i>g</i>:销钉仍在托着杆,${tex.inline(String.raw`mg - ma_G = ${n(M.A_T0, 2)}\text{ N}`)},即其重力的四分之一。(自由端开始以 1.5<i>g</i> 下降,比自由落体的球还快。)</p>
      <p>杆摆动时,同样两个方程给出销钉在水平线以下每个角度 θ 处的作用力:垂直于杆的 ${tex.inline(String.raw`\tfrac14 mg\cos\theta`)} 和沿杆指向销钉的 ${tex.inline(String.raw`\tfrac52 mg\sin\theta`)}。</p>`,
    cam: cam('pinned', 17, { dx: -1.4, el: 4 }), lit: 'pPin', look: {}, scene: 'pinned',
    fig: "销钉承担四分之一",
  },
  {
    kicker: '6.4', title: "平面一般运动", sub: "滚动,以及何时打滑",
    body: `
      <p class="lede">既移动又转动的物体需要全部三个方程,外加 a<sub>G</sub> 与 α 之间的运动学关系。对于纯滚动,这个关系是 ${tex.inline(String.raw`a_G = \alpha r`)}。</p>
      <p>一个 ${M.DK.m} kg、半径 ${M.DK.r} m 的圆盘从静止开始沿 ${M.DK.deg}° 的斜面滚下。沿斜面方向,以及对 G 取矩(只有摩擦力 <i>F</i> 有矩):</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\sin\theta - F = m a_G \\ F r = \tfrac12 m r^2\,\alpha \\ a_G = \tfrac23 g\sin\theta = ${n(M.A_DK, 2)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>其中 α = ${n(M.AL_DK, 1)} rad/s²,摩擦力 ${tex.inline(String.raw`F = \tfrac13 mg\sin\theta = ${n(M.F_DK, 2)}\text{ N}`)} 沿斜面向上,${tex.inline(String.raw`N = mg\cos\theta = ${n(M.N_DK, 2)}\text{ N}`)}。这里摩擦力不做功(接触点不滑动),但没有它,圆盘根本无法转动。</p>
      <p>这个答案只有在地面能提供该摩擦力时才成立:${tex.inline(String.raw`F \le \mu_s N`)},所以 μ<sub>s</sub> 至少为 ${tex.inline(String.raw`\tfrac13\tan\theta = ${n(M.MU_DK, 3)}`)}。在更光滑的斜面上,它边转边滑。此时 <i>F</i> = μ<sub>k</sub><i>N</i>,纯滚动关系不再成立:当 μ<sub>k</sub> = ${M.MU_SL} 时,${tex.inline(String.raw`a_G = ${n(M.A_SL, 2)}\text{ m/s}^2`)},但 α 只有 ${n(M.AL_SL, 2)} rad/s²。</p>`,
    cam: cam('incline', 19, { az: -2, el: 4 }), lit: 'dFric', look: {}, scene: 'incline',
    fig: "摩擦使它转动",
  },
  {
    kicker: '6.5', title: "功和能", sub: "平移与转动中的能量",
    body: `
      <p class="lede">刚体的动能由质心运动的部分和转动的部分组成:</p>
      <div class="eq">${tex(String.raw`T = \tfrac12 m v_G^2 + \tfrac12 I_G\,\omega^2`)}</div>
      <p>对于绕固定销钉 O 的转动,两部分合并为 ${tex.inline(String.raw`T = \tfrac12 I_O\,\omega^2`)}。由此,第 3 章的 ${tex.inline(String.raw`T_1 + V_1 = T_2 + V_2`)} 对刚体就像对质点一样成立,而且它通常是求速度的最快方法。</p>
      <p>再看那根带销钉的杆,从水平位置摆到竖直位置。G 下降 ${M.ROD.L / 2} m:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\,\tfrac{L}{2} = \tfrac12\left(\tfrac13 mL^2\right)\omega^2 \\ \omega = \sqrt{\frac{3g}{L}} = ${n(M.W_BOT, 2)}\text{ rad/s} \end{gathered}`)}</div>
      <p>底部的 ${n(M.T_BOT, 2)} J 动能全部来自释放的势能。现在销钉的作用力可由 ΣF = <i>ma</i><sub>G</sub> 求出:G 沿圆周运动,加速度为 ${tex.inline(String.raw`\omega^2 L/2`)},指向销钉,所以销钉向上的拉力为 ${tex.inline(String.raw`mg + m\omega^2 L/2 = ${n(M.A_BOT, 2)}\text{ N}`)},是重力的两倍半。销钉无摩擦时,杆会一直摆到另一侧的水平位置再摆回来,永不停止。</p>`,
    cam: cam('pinned', 21, { dx: 0.6, el: 4 }), lit: 'pBars', look: {}, scene: 'pinned',
    fig: "T 与 V 相互转换,总量不变",
  },
  {
    kicker: '6.6', title: "冲量与动量", sub: "对销钉的动量矩",
    body: `
      <p class="lede">对刚体,动量为 ${tex.inline(String.raw`m\mathbf v_G`)},对 G 的动量矩为 ${tex.inline(String.raw`I_G\,\omega`)}。对固定销钉 O 则为 ${tex.inline(String.raw`I_O\,\omega`)}。冲量使它们改变,与第 4 章相同:</p>
      <div class="eq">${tex(String.raw`I_O\,\omega_1 + \sum\int M_O\,dt = I_O\,\omega_2`)}</div>
      <p>在突然的打击中,销钉的冲量未知,但它对销钉没有矩。所以,碰撞过程中对销钉的动量矩守恒,尽管动量并不守恒。</p>
      <p>一个 ${M.HIT.m} kg 的球以 ${M.HIT.v} m/s 撞击悬挂杆的端点并粘在上面。对销钉:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} ${M.HIT.m}(${M.HIT.v})(${M.ROD.L}) = \left(${n(M.I_END, 2)} + ${M.HIT.m}(${M.ROD.L})^2\right)\omega \\ \omega = \frac{${n(M.H_HIT, 2)}}{${n(M.I_HIT, 3)}} = ${n(M.W_HIT, 3)}\text{ rad/s} \end{gathered}`)}</div>
      <p>之后由能量求得它上摆到 ${n(M.PHI_HIT * 180 / Math.PI, 1)}°。打击过程中,销钉沿打击方向提供了 ${n(M.J_PIN, 2)} N·s 的冲量。若改在销钉下方 ${tex.inline(String.raw`\tfrac23 L = ${M.X_PERC}\text{ m}`)} 处打击,即<b>撞击中心</b>,销钉就感受不到任何力:这就是球棒或锤柄的最佳击球点。</p>`,
    cam: cam('strike', 19, { el: 4 }), lit: 'sSwing', look: {}, scene: 'strike',
    fig: "对销钉守恒",
  },
];

const P = (scene, s) => M.phase(scene, s);
const pin = s => M.pinTh(P('pinned', s));

export const PLATES = {
  oSphere: { text: "实心球:质量中离中心远的部分最少。", facts: () => [['a', `${g(SP.a, 3)} m/s²`], ['time', `${g(SP.t, 2)} s`]] },
  oDisk: { text: "一个实心圆盘。", facts: () => [['a', `${g(DI.a, 3)} m/s²`], ['time', `${g(DI.t, 2)} s`]] },
  oHoop: { text: "圆环:全部质量在边缘,所以大部分能量都用于转动。", facts: () => [['a', `${g(HO.a, 3)} m/s²`], ['time', `${g(HO.t, 2)} s`]] },
  oFinish: { text: `沿 ${M.RACE.deg}° 斜面下滑 ${M.RACE.L} m。`, facts: s => [['t', `${g(M.raceT(P('open', s)), 2)} s`]] },
  iMid: { text: "绕中点转动的杆。", facts: s => [['α', `${g(M.AL_G)} rad/s²`], ['ω', `${g(M.inW(M.AL_G, P('inertia', s)), 2)} rad/s`]] },
  iEnd: { text: "同一根杆绕其端点转动:I = I_G + m(L/2)²。", facts: s => [['α', `${g(M.AL_END)} rad/s²`], ['ω', `${g(M.inW(M.AL_END, P('inertia', s)), 2)} rad/s`]] },
  iMoment: { text: "每根杆上施加相同的力矩,然后反向,使两根杆都回到静止。", facts: () => [['M', `${M.TORQUE} N·m`]] },
  tTruck: { text: "卡车车厢,正在加速。路面向后卷动得越来越快。", facts: s => [['a', `${M.tipOn(P('tip', s)) ? M.CAB.a : 0} m/s²`]] },
  tCab: { text: "柜子,被带着前进,既不滑动也不翻倒。", facts: () => [["倾倒于", `${g(M.A_TIP, 2)} m/s²`]] },
  tFeet: { text: "地面在每只脚处的支持力和摩擦力。只有摩擦力的总和是确定的(ma),而不是它如何分配。", facts: s => { const a = M.tipOn(P('tip', s)) ? M.CAB.a : 0, nr = M.CAB.m * M.G / 2 + M.CAB.m * a * M.CAB.h / (2 * M.CAB.w); return [["N 后", `${g(nr, 1)} N`], ["N 前", `${g(M.CAB.m * M.G - nr, 1)} N`]]; } },
  tKin: { text: "G 处的重力,以及 ma:各力之和。", facts: () => [['W', `${g(M.CAB.m * M.G, 1)} N`], ['ma', `${M.F_CAB} N`]] },
  pRod: { text: `${M.ROD.m} kg、${M.ROD.L} m 的杆,在无摩擦销钉上摆动。`, facts: s => { const th = pin(s); return [["水平线以下 θ", `${g(th * 180 / Math.PI, 1)}°`], ['ω', `${g(M.pinW(th), 2)} rad/s`], ['α', `${g(M.pinAl(th), 2)} rad/s²`]]; } },
  pPin: { text: "销钉对杆的作用力:垂直于杆为 ¼mg cos θ,沿杆为 2.5mg sin θ。", facts: s => { const th = pin(s); return [['across', `${g(M.pinAt(th), 2)} N`], ['along', `${g(M.pinAn(th), 2)} N`]]; } },
  pBars: { text: "动能 ½I_Oω²,以 G 的最低点为零点的势能,以及两者之和。", facts: s => { const T = 0.5 * M.I_END * M.pinW(pin(s)) ** 2; return [['T', `${g(T, 2)} J`], ['V', `${g(M.T_BOT - T, 2)} J`]]; } },
  dDisk: { text: `一个 ${M.DK.m} kg、半径 ${M.DK.r} m 的圆盘,作纯滚动。`, facts: s => { const t = M.dkT(P('incline', s)); return [['v_G', `${g(M.A_DK * t, 2)} m/s`], ['ω', `${g(M.A_DK * t / M.DK.r, 2)} rad/s`]]; } },
  dForces: { text: "重力,作用于 G,以及法向力,通过 G 垂直于斜面。", facts: () => [['W', `${g(M.DK.m * M.G, 1)} N`], ['N', `${g(M.N_DK, 2)} N`]] },
  dFric: { text: "接触点处的摩擦力,沿斜面向上(画成三倍长)。只有它使圆盘转动。", facts: () => [['F', `${g(M.F_DK, 2)} N`], ["需要 μ ≥", `${g(M.MU_DK, 3)}`]] },
  dAcc: { text: "质心的加速度,沿斜面向下。", facts: () => [['a_G', `${g(M.A_DK, 2)} m/s²`], ['α', `${g(M.AL_DK, 1)} rad/s²`]] },
  sRod: { text: `悬挂在销钉上的 ${M.ROD.m} kg 的杆。`, facts: () => [['I_O', `${g(M.I_END, 2)} kg·m²`]] },
  sBall: { text: `一个 ${M.HIT.m} kg 的球,速度 ${M.HIT.v} m/s。它对销钉的动量矩是 mvd。`, facts: () => [['H_O', `${g(M.H_HIT, 2)} kg·m²/s`]] },
  sSwing: { text: "撞击后的杆和球,以及它们摆起的高度。", facts: () => [["刚碰后的 ω", `${g(M.W_HIT, 3)} rad/s`], ["摆到", `${g(M.PHI_HIT * 180 / Math.PI, 1)}°`]] },
  sPerc: { text: "撞击中心,在下方三分之二处。在这里打击,销钉不受力。", facts: () => [["销钉下方", `${M.X_PERC} m`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/rigidforces.mjs
