// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const v3 = (a, n = 2) => `⟨${a.map(x => f(x, n)).join(', ')}⟩`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 20, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "第 2 章", title: "空间曲线", sub: "一个在三维空间中运动的点",
    body: `
      <p class="lede">平面曲线需要两个关于 <i>t</i> 的函数。空间曲线需要三个，每个坐标一个，微积分对每一个分别进行。</p>
      <p>图中画出的是一条<b>螺旋线</b>，也就是弹簧或旋转楼梯的形状。它一边绕着圆走，一边以稳定的速率上升，所以它在地面上的影子是一个圆，它的高度就像一只钟。</p>
      <p>本章对空间曲线提出与运动有关的问题。它朝哪个方向走？它有多长？它弯得有多急？对于运动的物体：它的速度和加速度是多少？</p>`,
    cam: cam('helix', [0, 0, 1.6], 135, 22, 19), lit: 'hCurve', look: {}, scene: 'helix',
    fig: "一条螺旋线和它的影子",
  },
  {
    kicker: '2.1', title: "向量值函数", sub: "三个坐标，一个参数",
    body: `
      <p class="lede"><b>向量值函数</b>对每个 <i>t</i> 的值给出一个向量。从原点画出，这些向量的末端描出一条<b>空间曲线</b>：</p>
      <div class="eq">${tex(String.raw`\mathbf r(t) = \langle 2\cos t,\ 2\sin t,\ t/4\rangle`)}</div>
      <p>仅前两个分量就满足 <i>x</i>² + <i>y</i>² = 4。所以每个点都在绕 <i>z</i> 轴、半径为 2 的圆柱面上，地面上的影子就是那个圆。第三个分量稳定地上升，每转一圈上升 π/2 ≈ ${f(M.PITCH, 3)}。</p>
      <p><b>r</b>(<i>t</i>) 的极限、连续性、导数和积分都<b>逐个分量</b>进行：</p>
      <div class="eq">${tex(String.raw`\lim_{t\to a}\mathbf r(t) = \left\langle \lim_{t\to a} x(t),\ \lim_{t\to a} y(t),\ \lim_{t\to a} z(t)\right\rangle`)}</div>
      <p>所以只要三个分量都连续，<b>r</b> 就连续。螺旋线对每个 <i>t</i> 都连续。</p>`,
    cam: cam('helix', [0, 0, 1.6], 145, 18, 18), lit: 'hShadow', look: {}, scene: 'helix',
    fig: "r(t) = ⟨2 cos t, 2 sin t, t/4⟩",
  },
  {
    kicker: '2.2', title: "导数与切线", sub: "割向量的极限",
    body: `
      <p class="lede">导数是割向量的极限，割向量是从 <b>r</b>(<i>t</i>) 到 <b>r</b>(<i>t</i> + <i>h</i>) 的弦除以 <i>h</i>：</p>
      <div class="eq">${tex(String.raw`\mathbf r'(t) = \lim_{h\to0}\frac{\mathbf r(t+h) - \mathbf r(t)}{h} = \langle x'(t),\ y'(t),\ z'(t)\rangle`)}</div>
      <p>对螺旋线，<b>r</b>′(<i>t</i>) = ⟨−2 sin <i>t</i>, 2 cos <i>t</i>, 1/4⟩。在 <i>t</i> = π/3 处，点是 (1, √3, π/12)，<b>r</b>′ = ⟨−√3, 1, 1/4⟩。随着 <i>h</i> 缩小，蓝色的割向量摆向红色的切向量：</p>
      ${rows(["<i>h</i>", ...M.HS.map(String)], [["<i>x</i> 部分", ...M.HS.map(h => f(M.secant(M.TS, h)[0], 3))]])}
      <p>极限是 −√3 ≈ −1.732。该点处的<b>切线</b>沿 <b>r</b>′ 的方向：(1, √3, π/12) + <i>s</i>⟨−√3, 1, 1/4⟩。除以它的长度，就得到<b>单位切向量</b> <b>T</b> = <b>r</b>′/|<b>r</b>′|。</p>
      <p>通常的法则仍然成立，但有两个乘积要小心：(<b>u</b> · <b>v</b>)′ = <b>u</b>′ · <b>v</b> + <b>u</b> · <b>v</b>′，对叉积 × 也是同样的形式，只是要保持次序。</p>`,
    cam: cam('tangent', [0.5, 1, 1], 120, 22, 16), lit: 'tSecant', look: {}, scene: 'tangent',
    fig: "割线逼近 r′",
  },
  {
    kicker: '2.3', title: "弧长", sub: "把速率累加起来",
    body: `
      <p class="lede">在很短的时间 <i>dt</i> 内，点移动的距离是 |<b>r</b>′(<i>t</i>)| <i>dt</i>。把这些加起来就得到曲线的<b>长度</b>：</p>
      <div class="eq">${tex(String.raw`L = \int_a^b |\mathbf r'(t)|\,dt = \int_a^b \sqrt{x'^2 + y'^2 + z'^2}\,dt`)}</div>
      <p>对螺旋线，速率始终不变：|<b>r</b>′| = √(4 sin² <i>t</i> + 4 cos² <i>t</i> + 1/16) = √65/4 ≈ ${f(M.SPEED, 4)}。所以一圈的长度是</p>
      <div class="eq">${tex(String.raw`L = \int_0^{2\pi} \frac{\sqrt{65}}{4}\,dt = \frac{\pi\sqrt{65}}{2} \approx ${f(M.TURN, 3)}`)}</div>
      <p>这比影子的周长 4π ≈ ${f(4 * Math.PI, 3)} 略长一点，因为曲线同时还在上升。红色的弦从下方逼近这个长度：</p>
      ${rows(['chords', ...[3, 6, 12, 24].map(String)], [['total', ...[3, 6, 12, 24].map(n => f(M.chordLen(n), 3))]])}
      <p>沿曲线量出的长度给出<b>弧长参数</b> <i>s</i> = (√65/4)<i>t</i>。用 <i>s</i> 表示的曲线以速率 1 运动。</p>`,
    cam: cam('arc', [0, 0, 0.8], 140, 26, 16), lit: 'aChords', look: {}, scene: 'arc',
    fig: "弦逐渐逼近一圈的长度",
  },
  {
    kicker: '2.4', title: "曲率", sub: "曲线弯得有多急",
    body: `
      <p class="lede"><b>曲率</b> κ 是单位切向量沿曲线每走单位距离转动的快慢。直线的 κ = 0，半径为 <i>ρ</i> 的圆的 κ = 1/<i>ρ</i>：</p>
      <div class="eq">${tex(String.raw`\kappa = \left|\frac{d\mathbf T}{ds}\right| = \frac{|\mathbf r'(t) \times \mathbf r''(t)|}{|\mathbf r'(t)|^3}`)}</div>
      <p>对螺旋线，<b>r</b>″ = ⟨−2 cos <i>t</i>, −2 sin <i>t</i>, 0⟩，公式给出一个常数：</p>
      <div class="eq">${tex(String.raw`\kappa = \frac{a}{a^2 + b^2} = \frac{2}{4 + \frac1{16}} = \frac{32}{65} \approx ${f(M.KAPPA, 4)}`)}</div>
      <p>这比它那个半径为 2 的影子的 1/2 略小。上升使曲线变直了一些。</p>
      <p>蓝色的<b>密切圆</b>（“相吻”的圆）半径是 1/κ = 65/32 ≈ ${f(M.RHO, 3)}，是在该点处与曲线最贴合的圆。对图像 <i>y</i> = <i>f</i>(<i>x</i>)，κ = |<i>f</i>″|/(1 + <i>f</i>′²)<sup>3/2</sup>。抛物线 <i>y</i> = <i>x</i>² 在顶点处 κ = 2，随着抛物线变直，曲率逐渐减小趋向 0。</p>`,
    cam: cam('curv', [0, 0, 1.6], 135, 18, 19), lit: 'kCircle', look: {}, scene: 'curv',
    fig: "最贴合的圆",
  },
  {
    kicker: '2.5', title: "运动标架", sub: "T、N 和 B",
    body: `
      <p class="lede">在每个点上，有三个相互垂直的单位向量随曲线一起运动：</p>
      <div class="eq">${tex(String.raw`\mathbf T = \frac{\mathbf r'}{|\mathbf r'|},\qquad \mathbf N = \frac{\mathbf T'}{|\mathbf T'|},\qquad \mathbf B = \mathbf T \times \mathbf N`)}</div>
      <p><b>T</b> 指向曲线前进的方向。<b>N</b> 指向它转弯的方向，朝向密切圆的圆心。<b>B</b> 是<b>副法向量</b>，垂直于曲线弯曲所在的平面。</p>
      <p>对螺旋线，<b>N</b> = ⟨−cos <i>t</i>, −sin <i>t</i>, 0⟩ 始终水平地笔直指向轴。副法向量是 ⟨sin <i>t</i>, −cos <i>t</i>, 8⟩/√65，它始终与竖直方向保持 ${f(Math.acos(8 / Math.sqrt(65)) * 180 / Math.PI, 1)}° 的倾斜，并随螺旋线一起转动。</p>
      <p><b>B</b> 转得多快，度量的就是<b>挠率</b>，即曲线扭出平面的程度。平面曲线的挠率为零。螺旋线的挠率是常数 4/65。</p>`,
    cam: cam('frame', [0, 0, 1.6], 150, 20, 17), lit: 'fN', look: {}, scene: 'frame',
    fig: "T、N 和 B 沿螺旋线运动",
  },
  {
    kicker: '2.6', title: "空间中的运动", sub: "速度与加速度",
    body: `
      <p class="lede">对运动的物体，<b>r</b>′ 是<b>速度</b> <b>v</b>，|<b>v</b>| 是<b>速率</b>，<b>v</b>′ 是<b>加速度</b> <b>a</b>。反过来，对加速度积分，并用初始值。</p>
      <p>一个球以 <b>v</b>(0) = ⟨3, 2, 8⟩ m/s 离开地面，重力给出 <b>a</b> = ⟨0, 0, −9.8⟩ m/s²。从 <b>r</b>(0) = <b>0</b> 起积分两次：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf v(t) &= \langle 3,\ 2,\ 8 - 9.8t\rangle \\ \mathbf r(t) &= \langle 3t,\ 2t,\ 8t - 4.9t^2\rangle \end{aligned}`)}</div>
      <p>当 <i>z</i>′ = 0 时到达最高点，此时 <i>t</i> = 8/9.8 ≈ ${f(M.TTOP, 3)} s，高度是 ${f(M.ZTOP, 3)} m。它在 <i>t</i> = 16/9.8 ≈ ${f(M.TLAND, 3)} s 时落地，沿地面离发射点 ${f(M.RANGE, 2)} m。</p>
      <p>加速度分成沿路径的部分和垂直于路径的部分，<b>a</b> = <i>a</i><sub>T</sub><b>T</b> + <i>a</i><sub>N</sub><b>N</b>：</p>
      <div class="eq">${tex(String.raw`a_T = \frac{\mathbf v \cdot \mathbf a}{|\mathbf v|}, \qquad a_N = \frac{|\mathbf v \times \mathbf a|}{|\mathbf v|} = \kappa|\mathbf v|^2`)}</div>
      <p>发射时 <i>a</i><sub>T</sub> ≈ ${f(M.aT(0), 2)} m/s²，所以球在减速。在最高点 <i>a</i><sub>T</sub> = 0，全部 9.8 m/s² 都用来使路径弯曲。</p>`,
    cam: cam('motion', [2.4, 1.6, 1.5], 38, 14, 18), lit: 'mAcc', look: {}, scene: 'motion',
    fig: "空间中的抛体",
  },
];

export const PLATES = {
  hCurve: { text: "螺旋线 r(t) = ⟨2 cos t, 2 sin t, t/4⟩，0 ≤ t ≤ 4π：绕 z 轴两圈，每圈上升 π/2。", facts: s => [['t', f(s.helix)], ['r(t)', v3(M.R(s.helix))]] },
  hShadow: { text: "把每个点投到地面上，螺旋线就变成圆 x² + y² = 4。它丢掉的高度是 t/4。", facts: s => [['shadow', `(${f(M.R(s.helix)[0])}, ${f(M.R(s.helix)[1])}, 0)`], ["丢掉的高度", f(M.R(s.helix)[2])]] },
  hPoint: { text: "位置向量 r(t) 末端的点，从原点画出。", facts: s => [['|r(t)|', f(M.len(M.R(s.helix)), 3)], ['speed', `√65/4 ≈ ${f(M.SPEED, 3)}`]] },
  tCurve: { text: "螺旋线，以及 t = π/3 的点：(2 cos π/3, 2 sin π/3, π/12) = (1, √3, π/12)。", facts: () => [['r(π/3)', v3(M.R(M.TS), 3)]] },
  tSecant: { text: "到 r(t + h) 的弦，除以 h。随着 h 缩小，它摆到切线上，它的长度趋近速率。", facts: s => [['h', `${s.tangent}`], ['secant', v3(M.secant(M.TS, s.tangent), 3)], ['length', f(M.len(M.secant(M.TS, s.tangent)), 3)]] },
  tDeriv: { text: "导数 r′(π/3) = ⟨−√3, 1, 1/4⟩，从该点画出，以及过该点的切线。", facts: () => [['r′(π/3)', v3(M.R1(M.TS), 3)], ['|r′|', f(M.SPEED, 4)], ['T', v3(M.Tv(M.TS), 3)]] },
  aCurve: { text: "螺旋线的一圈，0 ≤ t ≤ 2π。它的速率是常数，所以长度 = 速率 × 时间。", facts: () => [['length', `π√65/2 ≈ ${f(M.TURN, 4)}`], ["影子圆", `4π ≈ ${f(4 * Math.PI, 4)}`]] },
  aChords: { text: "在 t 等间距的点之间画直弦。每条都比它所截的弧短，所以总和从下方逐渐增大到弧长。", facts: s => [['chords', `${s.arc}`], ['total', f(M.chordLen(s.arc), 4)], ["短了", f(M.TURN - M.chordLen(s.arc), 4)]] },
  kCurve: { text: "螺旋线上每个点都与其他点相同，所以曲率处处相同。", facts: () => [['κ', `32/65 ≈ ${f(M.KAPPA, 4)}`], ["影子圆的 κ", '1/2']] },
  kCircle: { text: "密切圆位于 T 和 N 所在的平面内，半径为 1/κ，圆心在沿 N 方向距离 1/κ 处。它在该点处与曲线的位置、方向和弯曲程度都吻合。", facts: s => [['radius', f(M.RHO, 4)], ['center', v3(M.add(M.R(s.curv), M.mul(M.RHO, M.Nv(s.curv))))]] },
  kPoint: { text: "圆与曲线相切的点。它的圆心刚好越过 z 轴，超出 65/32 − 2 = 1/32。", facts: s => [['r(t)', v3(M.R(s.curv))]] },
  fCurve: { text: "螺旋线，标架画在点当前所在的位置。", facts: s => [['t', f(s.frame)]] },
  fT: { text: "单位切向量 T = r′/|r′|。它处处以相同的角度上升：它的 z 部分始终是 1/√65 ≈ 0.124。", facts: s => [['T', v3(M.Tv(s.frame), 3)]] },
  fN: { text: "主法向量 N = T′/|T′|，指向曲率中心。对螺旋线，它水平地笔直指向轴。", facts: s => [['N', v3(M.Nv(s.frame), 3)], ["T · N", '0']] },
  fB: { text: "副法向量 B = T × N，垂直于弯曲所在的平面。对螺旋线，它在每个点都倾斜相同的角度，并随螺旋线转动。", facts: s => [['B', v3(M.Bv(s.frame), 3)], ["与竖直方向的夹角", `${f(Math.acos(8 / Math.sqrt(65)) * 180 / Math.PI, 1)}°`]] },
  mPath: { text: "球的路径，是过发射点、沿 ⟨3, 2⟩ 方向的竖直平面内的一条抛物线。它下方的淡线是它的影子。", facts: () => [['top', `${f(M.ZTOP, 3)} m，在 ${f(M.TTOP, 3)} s`], ['range', `${f(M.RANGE, 3)} m`]] },
  mBall: { text: "时刻 t 的球，以及它在地面上的影子，以 √13 ≈ 3.606 m/s 的恒定速度移动。", facts: s => [['t', `${f(s.motion)} s`], ['r', `${v3(M.P(s.motion))} m`]] },
  mVel: { text: "速度，与路径相切，每 1 m/s 画成 0.25 m。只有它的 z 部分在变化。", facts: s => [['v', `${v3(M.PV(s.motion))} m/s`], ['speed', `${f(M.len(M.PV(s.motion)))} m/s`]] },
  mAcc: { text: "重力加速度，每个瞬间都是笔直向下的 9.8 m/s²，每 1 m/s² 画成 0.1 m。它沿 v 的部分在上升时使球减速，在下降时使球加速。", facts: s => [['a_T', `${f(M.aT(s.motion))} m/s²`], ['a_N', `${f(M.aN(s.motion))} m/s²`]] },
};
