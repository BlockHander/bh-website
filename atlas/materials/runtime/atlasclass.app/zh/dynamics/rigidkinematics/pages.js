// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const C = M.SC60;

export const PAGES = [
  {
    kicker: "第 5 章", title: "刚体平面运动学", sub: "物体上每一点如何运动",
    body: `
      <p class="lede">质点只有一个速度。刚体在每一点的速度都不同,本章的任务是由少数几个量求出所有这些速度:一个点的运动,以及物体转动的快慢。</p>
      <p>在平面内运动的物体属于三种情形之一:</p>
      <ul>
        <li><b>平移</b>:物体内每条直线都保持方向不变,所以每个点的速度和加速度相同。它可以沿直线或曲线运动(摩天轮的吊舱)。</li>
        <li><b>定轴转动</b>:每个点都绕该轴作圆周运动(飞轮、门)。</li>
        <li><b>平面一般运动</b>:二者同时发生(滚动的车轮、连杆)。</li>
      </ul>
      <p>一个半径 ${M.WH.r} m 的车轮以 ${M.WH.v} m/s 纯滚动,所以它以 ${tex.inline(String.raw`\omega = v/r = ${M.W_WH}\text{ rad/s}`)} 转动。它的接触点在该瞬时静止。其他每个点的运动都好像车轮在绕接触点转动:中心为 ${M.WH.v} m/s,顶点为 ${g(M.V_TOP)} m/s,是车轮速度的两倍,与车轴等高的点为 ${g(M.V_SIDE, 2)} m/s,方向与水平成 45° 向下或向上。轮缘上的一个点描出一条摆线,每次接触路面时都会静止下来。</p>`,
    cam: cam('open', 20, { az: -3, el: 4 }), lit: 'wVel', look: {}, scene: 'open',
    fig: "顶点的速度是两倍",
  },
  {
    kicker: '5.1', title: "定轴转动", sub: "θ、ω 和 α,以及它们带动的各点",
    body: `
      <p class="lede">绕固定轴转动的物体用一个角 θ 描述,正如直线上的质点用一个位置描述。它的<b>角速度</b>和<b>角加速度</b>为</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \omega = \frac{d\theta}{dt}, \qquad \alpha = \frac{d\omega}{dt} \\ \alpha\,d\theta = \omega\,d\omega \end{gathered}`)}</div>
      <p>当 α 为常数时,第 1 章的公式可以照搬:${tex.inline(String.raw`\omega = \omega_0 + \alpha t`)},${tex.inline(String.raw`\theta = \omega_0 t + \tfrac12\alpha t^2`)},${tex.inline(String.raw`\omega^2 = \omega_0^2 + 2\alpha\theta`)}。</p>
      <p>半径为 <i>r</i> 处的点作圆周运动,所以第 1 章的法向和切向分量给出它的运动:</p>
      <div class="eq">${tex(String.raw`v = \omega r, \qquad a_t = \alpha r, \qquad a_n = \omega^2 r`)}</div>
      <p>一个半径 ${M.FW.r} m 的飞轮从静止开始,α = ${M.FW.al} rad/s²。${M.FW.T} s 后,${tex.inline(String.raw`\omega = ${M.W_FW}\text{ rad/s}`)},它转过了 ${tex.inline(String.raw`\theta = \tfrac12(${M.FW.al})(${M.FW.T})^2 = ${M.TH_FW}\text{ rad}`)},略少于一圈。此时轮缘上的一点以 ${g(M.VR_FW, 2)} m/s 运动,加速度为</p>
      <div class="eq">${tex(String.raw`\begin{gathered} a_t = ${n(M.AT_FW, 2)}, \quad a_n = ${M.W_FW}^2(${M.FW.r}) = ${n(M.AN_FW, 2)} \\ a = \sqrt{a_t^2 + a_n^2} = ${n(M.A_FW, 2)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>几乎全部指向轴心。随后图中让它滑行直到静止;在 ω 对 <i>t</i> 的图上,斜率是 α,面积是转过的角度。</p>`,
    cam: cam('spin', 23, { az: 2, el: 4, dx: 0.4 }), lit: 'fAcc', look: {}, scene: 'spin',
    fig: "斜率为 α,面积为 θ",
  },
  {
    kicker: '5.2', title: "齿轮与皮带", sub: "接触处速度相同",
    body: `
      <p class="lede">相啮合的两个齿轮,或用不打滑的皮带相连的两个带轮,有同一个速度:接触处的轮齿(或皮带)一起运动。这一个事实就把它们的转动联系起来。</p>
      <div class="eq">${tex(String.raw`v = \omega_A r_A = \omega_B r_B \qquad \frac{\omega_B}{\omega_A} = \frac{r_A}{r_B}`)}</div>
      <p>齿轮 A 半径 ${M.GR.rA} m,以 ${M.GR.wA} rad/s 转动,并带动半径 ${M.GR.rB} m 的齿轮 B。轮齿啮合处,两个轮缘都以 ${tex.inline(String.raw`${M.GR.wA}(${M.GR.rA}) = ${g(M.V_PITCH)}\text{ m/s}`)} 运动,所以</p>
      <div class="eq">${tex(String.raw`\omega_B = \frac{${g(M.V_PITCH)}}{${M.GR.rB}} = ${g(M.W_B)}\text{ rad/s}`)}</div>
      <p>方向相反。大齿轮转得慢 ${M.GR.rB / M.GR.rA} 倍;齿数之比也一样(这里为 8 比 20),因为两个轮缘上的轮齿间距相等。除非皮带交叉,皮带会保持转向而不是反向。</p>`,
    cam: cam('gears', 18, { az: 2, el: 6 }), lit: 'gV', look: {}, scene: 'gears',
    fig: "轮缘速度相同,转速不同",
  },
  {
    kicker: '5.3', title: "相对速度", sub: "由 A 的速度求 B 的速度",
    body: `
      <p class="lede">从物体上的一点 A 看,任何其他点 B 都只能绕 A 作圆周运动,因为它们的距离固定。所以 B 的速度等于 A 的速度加上绕 A 的转动速度:</p>
      <div class="eq">${tex(String.raw`\mathbf v_B = \mathbf v_A + \boldsymbol\omega\times\mathbf r_{B/A}`)}</div>
      <p>在平面内,${tex.inline(String.raw`\omega\,\mathbf k\times(x\,\mathbf i + y\,\mathbf j) = \omega(-y\,\mathbf i + x\,\mathbf j)`)}:相对部分等于 ω 乘以距离,方向垂直于 AB 连线。</p>
      <p>曲柄滑块机构:曲柄 OA 长 ${M.SC.r} m,以恒定的 ${M.SC.w} rad/s 逆时针转动;杆 AB 长 ${M.SC.l} m,带动滑块 B 沿过 O 的直线运动。在 θ = ${M.SC.deg}° 时,A 以 ${tex.inline(String.raw`\omega r = ${g(Math.hypot(...C.vA))}\text{ m/s}`)} 垂直于曲柄运动,${tex.inline(String.raw`\mathbf v_A = (${n(C.vA[0], 3)},\ ${n(C.vA[1], 3)})`)},且 ${tex.inline(String.raw`\mathbf r_{B/A} = (${n(C.rBA[0], 4)},\ ${n(C.rBA[1], 4)})`)} m。B 只沿 <i>x</i> 方向运动:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf j: \quad 0 &= ${n(C.vA[1], 3)} + ${n(C.rBA[0], 4)}\,\omega_{AB} \\ \mathbf i: \quad v_B &= ${n(C.vA[0], 3)} + ${n(-C.rBA[1], 4)}\,\omega_{AB} \end{aligned}`)}</div>
      <p>所以 ${tex.inline(String.raw`\omega_{AB} = ${n(C.wAB, 2)}\text{ rad/s}`)}(顺时针)且 ${tex.inline(String.raw`v_B = ${n(C.vB, 2)}\text{ m/s}`)}:滑块以 ${g(-C.vB, 2)} m/s 向 O 运动。B 处的细箭头把两部分相加。图中给出了整圈的 v<sub>B</sub>:在曲柄与杆共线的两个死点处为零。</p>`,
    cam: cam('crank', 19, { az: -2 }), lit: 'cRel', look: {}, scene: 'crank',
    fig: "两部分构成 B 的速度",
  },
  {
    kicker: '5.4', title: "速度瞬心", sub: "物体此刻绕其转动的点",
    body: `
      <p class="lede">在任一瞬时,作平面运动(非平移)的物体都有一个点(可能在物体之外)的速度为零:这就是它的<b>速度瞬心</b>,IC。在该瞬时,每个点的运动都好像物体在绕 IC 转动:</p>
      <div class="eq">${tex(String.raw`v = \omega\,r_{/IC}`)}</div>
      <p>方向垂直于该点到 IC 的连线。要找到它,过两个点作其速度的垂线;两条垂线相交于 IC。滚动车轮的 IC 就是它的接触点,正如开篇所示。</p>
      <p>一架 ${M.LD.L} m 长的梯子滑动,顶端 A 靠在墙上,脚 B 在地面上;B 以 ${M.LD.vB} m/s 被拉出。当梯子与地面成 ${M.LD.deg}° 时,垂直于 v<sub>B</sub> 的直线是过 B 的竖直线,垂直于 v<sub>A</sub> 的直线是过 A 的水平线,所以 IC 在 B 上方 ${n(M.LD.L * Math.sin(M.LD.deg * Math.PI / 180), 2)} m、A 外侧 ${n(M.LD.L * Math.cos(M.LD.deg * Math.PI / 180), 2)} m 处:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \omega = \frac{${M.LD.vB}}{${n(M.LD.L * Math.sin(M.LD.deg * Math.PI / 180), 2)}} = ${n(M.W_LD, 2)}\text{ rad/s} \\ v_A = ${n(M.W_LD, 2)}\,(${n(M.LD.L * Math.cos(M.LD.deg * Math.PI / 180), 3)}) = ${n(M.VA_LD, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>向下。中点 G 到 IC 的距离始终为 ${M.LD.L / 2} m(它是与墙角构成的矩形的半条对角线),所以 ${tex.inline(String.raw`v_G = ${n(M.W_LD, 2)}(${M.LD.L / 2}) = ${n(M.VG_LD, 2)}\text{ m/s}`)},G 沿绕墙角的圆周运动。梯子滑动时 IC 也在移动:它只是速度的瞬心,不是加速度的瞬心。</p>`,
    cam: cam('ladder', 17, { az: 2, el: 4 }), lit: 'lIC', look: {}, scene: 'ladder',
    fig: "绕运动的点转动",
  },
  {
    kicker: '5.5', title: "相对加速度", sub: "由 A 的加速度求 B 的加速度",
    body: `
      <p class="lede">对速度关系求导,就得到加速度关系。从 A 看,点 B 绕 A 作圆周运动,所以它的相对加速度有切向和法向两部分:</p>
      <div class="eq">${tex(String.raw`\mathbf a_B = \mathbf a_A + \boldsymbol\alpha\times\mathbf r_{B/A} - \omega^2\,\mathbf r_{B/A}`)}</div>
      <p>先由速度求出 ω;它是以平方进入的。这里 IC 帮不上忙:它自己的加速度不为零。</p>
      <p>同一曲柄滑块机构,在 θ = ${M.SC.deg}° 时。曲柄匀速转动,所以 A 的加速度全部指向 O,${tex.inline(String.raw`\omega^2 r = ${g(Math.hypot(...C.aA))}\text{ m/s}^2`)}:${tex.inline(String.raw`\mathbf a_A = (${n(C.aA[0], 2)},\ ${n(C.aA[1], 2)})`)}。取第 5.3 页的 ${tex.inline(String.raw`\omega_{AB}^2 = ${n(C.wAB ** 2, 3)}`)},法向部分为 ${tex.inline(String.raw`-\omega_{AB}^2\,\mathbf r_{B/A} = (${n(-(C.wAB ** 2) * C.rBA[0], 3)},\ ${n(-(C.wAB ** 2) * C.rBA[1], 3)})`)}。B 的加速度只沿 <i>x</i> 方向,所以:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} 0 &= ${n(C.aA[1], 2)} + ${n(C.rBA[0], 4)}\,\alpha_{AB} + ${n(-(C.wAB ** 2) * C.rBA[1], 3)} \\ a_B &= ${n(C.aA[0], 2)} + ${n(-C.rBA[1], 4)}\,\alpha_{AB} ${n(-(C.wAB ** 2) * C.rBA[0], 3)} \end{aligned}`)}</div>
      <p>于是 ${tex.inline(String.raw`\alpha_{AB} = ${n(C.aAB, 2)}\text{ rad/s}^2`)}(逆时针)且 ${tex.inline(String.raw`a_B = ${n(C.aB, 2)}\text{ m/s}^2`)}。图中给出整圈的 a<sub>B</sub>:在外死点最大,${tex.inline(String.raw`r\omega^2(1 + r/l)`)} = ${g(-M.crank(0).aB, 2)} m/s²,指向 O,在内死点较小,为 ${g(M.crank(Math.PI).aB, 2)} m/s²。活塞发动机的振动正是由这种不均匀性引起的。</p>`,
    cam: cam('crankacc', 19, { az: 2 }), lit: 'xRel', look: {}, scene: 'crankacc',
    fig: "三部分构成 B 的加速度",
  },
  {
    kicker: '5.6', title: "纯滚动", sub: "中心与转动,相互关联",
    body: `
      <p class="lede">纯滚动的车轮,每前进一个周长就转一圈,所以它的中心与自转相互关联:</p>
      <div class="eq">${tex(String.raw`v_G = \omega r, \qquad a_G = \alpha r`)}</div>
      <p>接触点的速度为零,但加速度不为零。对从 G 到接触点 C(在其正下方距离 <i>r</i> 处)应用相对加速度关系:α 部分为向后的 ${tex.inline(String.raw`\alpha r`)},它恰好抵消 ${tex.inline(String.raw`a_G`)},剩下的是</p>
      <div class="eq">${tex(String.raw`a_C = \omega^2 r \quad\text{straight up}`)}</div>
      <p>一个半径 ${M.RL.r} m 的圆盘以 ${M.RL.v} m/s 滚动并以 ${M.RL.a} m/s² 加速,所以 ω = ${M.W_RL} rad/s,α = ${M.AL_RL} rad/s²。它的接触点以 ${tex.inline(String.raw`${M.W_RL}^2(${M.RL.r}) = ${g(M.A_CONTACT[1])}\text{ m/s}^2`)} 向上加速:它正被抬离地面,而下一个点落下。顶点有向前的 ${tex.inline(String.raw`a_G + \alpha r = ${g(M.A_TOP[0])}`)} m/s² 和向下的 ${g(-M.A_TOP[1])} m/s²,合计 ${g(Math.hypot(...M.A_TOP), 2)} m/s²。图中加速时,ω² 部分随速度的平方增长,而 a<sub>G</sub> 保持不变。</p>`,
    cam: cam('roll', 20, { az: -2, el: 4 }), lit: 'rContact', look: {}, scene: 'roll',
    fig: "瞬时静止,但有加速度",
  },
];

const P = (scene, s) => M.phase(scene, s);
const deg = r => ((r * 180 / Math.PI) % 360 + 360) % 360;
const ck = (k, s) => M.crank(M.scTh(P(k, s)));
const lad = s => { const u = P('ladder', s), th = M.ldTh(u), vb = M.ldVB(u); return { th, vb, w: vb / (M.LD.L * Math.sin(th)) }; };

export const PLATES = {
  wWheel: { text: `一个半径 ${M.WH.r} m 的车轮以 ${M.WH.v} m/s 纯滚动。`, facts: () => [['ω', `${M.W_WH} rad/s`]] },
  wVel: { text: "竖直线上以及与车轴等高的各点的速度。每一个都是 ω 乘以它到地面接触点的距离,方向垂直于该连线。", facts: () => [['top', `${g(M.V_TOP)} m/s`], ['center', `${M.WH.v} m/s`], ["与轴等高", `${g(M.V_SIDE, 2)} m/s`]] },
  wIC: { text: "接触点:此刻静止。过箭头尖端的虚线与它相交。", facts: () => [['v', '0']] },
  wCyc: { text: "轮缘上的一个点。它的轨迹是摆线,每次落地时有一个尖点。", facts: s => [['rolled', `${g(M.whX(P('open', s)), 2)} m`]] },
  fWheel: { text: `一个半径 ${M.FW.r} m 的飞轮,装在固定轴上。`, facts: s => { const f = M.fw(M.fwT(P('spin', s))); return [['ω', `${g(f.w, 2)} rad/s`], ['α', `${g(f.al)} rad/s²`], ['θ', `${g(f.th, 2)} rad`]]; } },
  fPoint: { text: "轮缘上的一点。它的速度是 ωr,沿轮缘。", facts: s => [['v', `${g(M.fw(M.fwT(P('spin', s))).w * M.FW.r, 2)} m/s`]] },
  fAcc: { text: "轮缘点的加速度:沿轮缘的 αr 和指向轴心的 ω²r。", facts: s => { const f = M.fw(M.fwT(P('spin', s))); return [['aₜ', `${g(f.al * M.FW.r, 2)} m/s²`], ['aₙ', `${g(f.w * f.w * M.FW.r, 2)} m/s²`]]; } },
  fGraph: { text: "ω 对 t:以 3 rad/s² 上升,保持不变,再以 3 rad/s² 下降。阴影面积是转过的角度。", facts: () => [["全程", `${g(6 * Math.PI, 2)} rad(3 圈)`]] },
  gA: { text: `齿轮 A,半径 ${M.GR.rA} m,8 个齿。`, facts: () => [['ω', `${M.GR.wA} rad/s`]] },
  gB: { text: `齿轮 B,半径 ${M.GR.rB} m,20 个齿。`, facts: () => [['ω', `${g(M.W_B)} rad/s,方向相反`]] },
  gV: { text: "轮齿啮合处,两个轮缘一起运动。", facts: () => [['v', `${g(M.V_PITCH)} m/s`]] },
  cCrank: { text: `曲柄,${M.SC.r} m,绕 O 以恒定的 ${M.SC.w} rad/s 转动。`, facts: s => [['θ', `${g(deg(M.scTh(P('crank', s))), 0)}°`]] },
  cMain: { text: "A 的速度垂直于曲柄,B 的速度沿导轨。", facts: s => { const c = ck('crank', s); return [['v_A', `${g(Math.hypot(...c.vA), 2)} m/s`], ['v_B', `${g(c.vB, 2)} m/s`]]; } },
  cRel: { text: "在 B 处:先画 v_A 的复制,再从其尖端画 ω_AB × r_B/A。二者相加得 v_B。", facts: s => { const c = ck('crank', s); return [['ω_AB', `${g(c.wAB, 2)} rad/s`]]; } },
  cGraph: { text: "曲柄各个角度下滑块的速度。在两个死点处为零。", facts: () => [["在 60° 时", `${g(C.vB, 2)} m/s`]] },
  lLadder: { text: `一架 ${M.LD.L} m 长的梯子,它的脚被拉出,再以 ${M.LD.vB} m/s 推回。`, facts: s => [['angle', `${g(lad(s).th * 180 / Math.PI, 1)}°`]] },
  lIC: { text: "速度瞬心:由 A 和 B 的速度作垂线得到。梯子滑动时它也在移动。", facts: s => [['ω', `${g(lad(s).w, 2)} rad/s`]] },
  lVel: { text: "两端的速度,各为 ω 乘以它到 IC 的距离。", facts: s => { const { th, vb, w } = lad(s); return [['v_B', `${g(vb, 2)} m/s`], ['v_A', `${g(Math.abs(w) * M.LD.L * Math.cos(th), 2)} m/s`]]; } },
  lG: { text: "梯子的中点:到墙角的距离始终为 L/2,所以它沿圆周运动。", facts: s => [['v_G', `${g(Math.abs(lad(s).w) * M.LD.L / 2, 2)} m/s`]] },
  xCrank: { text: "第 5.3 页的曲柄滑块机构。", facts: s => [['θ', `${g(deg(M.scTh(P('crankacc', s))), 0)}°`]] },
  xMain: { text: "A 的加速度(指向 O)和 B 的加速度(沿导轨)。", facts: s => { const c = ck('crankacc', s); return [['a_A', `${g(Math.hypot(...c.aA), 1)} m/s²`], ['a_B', `${g(c.aB, 2)} m/s²`]]; } },
  xRel: { text: "在 B 处:先画 a_A 的复制,再画 α_AB × r_B/A,再画 −ω_AB² r_B/A。三者相加得 a_B。", facts: s => { const c = ck('crankacc', s); return [['α_AB', `${g(c.aAB, 2)} rad/s²`], ['ω_AB²', `${g(c.wAB ** 2, 2)} rad²/s²`]]; } },
  xGraph: { text: "曲柄各个角度下滑块的加速度。", facts: () => [["在 60° 时", `${g(C.aB, 2)} m/s²`], ["在 0° 时", `${g(M.crank(0).aB, 2)} m/s²`]] },
  rDisk: { text: `一个半径 ${M.RL.r} m 的圆盘,滚动并以 ${M.RL.a} m/s² 加速。`, facts: s => [['v_G', `${g(M.rlV(M.rlT(P('roll', s))), 2)} m/s`], ['α', `${M.AL_RL} rad/s²`]] },
  rAG: { text: "中心的加速度(沿地面)及其速度。", facts: () => [['a_G', `${M.RL.a} m/s²`]] },
  rContact: { text: "接触点:此刻静止,但以 ω²r 竖直向上加速。", facts: s => { const v = M.rlV(M.rlT(P('roll', s))); return [['a', `${g(v * v / M.RL.r, 2)} m/s²`]]; } },
  rRim: { text: "顶点以及与中心等高的两点,各为 a_G + α × r − ω² r。", facts: s => { const v = M.rlV(M.rlT(P('roll', s))); return [['top', `${g(Math.hypot(...M.rollA(Math.PI / 2, v)), 2)} m/s²`]]; } },
};
export const PRACTICE = {};   // the paid questions are in problems/rigidkinematics.mjs
