// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 16) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "第 6 章", title: "向量场与线积分", sub: "每个点上的一支箭头，以及穿过它们所做的功",
    body: `
      <p class="lede">风、河流的水流、重力、电场：每一种都在空间的<b>每个点上放一支箭头</b>。这样的函数叫作<b>向量场</b>。</p>
      <p>图中是最简单的一个，<b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩。每个红色粒子都随所在位置的箭头运动，所以场带着它们绕圈。</p>
      <p>本章沿一条路径把场加起来。<b>线积分</b>衡量一个力对沿曲线运动的物体所做的功。有些场，即<b>保守场</b>，只在乎路径的起点和终点。<b>格林定理</b>把绕闭合回路的线积分换成回路内部区域上的二重积分。</p>`,
    cam: cam('field', [0, 0, 0], 150, 50, 15), lit: 'fFlow', look: {}, scene: 'field',
    fig: "被 F = ⟨−y, x⟩ 带动的粒子",
  },
  {
    kicker: '6.1', title: "向量场", sub: "每个点上的一支箭头",
    body: `
      <p class="lede">平面上的<b>向量场</b>给每个点指定一个向量：</p>
      <div class="eq">${tex(String.raw`\mathbf F(x, y) = \langle P(x, y),\ Q(x, y)\rangle`)}</div>
      <p>要画出它，先取一个点阵，在每个点上画出 <b>F</b>，并按比例缩小，免得箭头相互碰撞。这里 <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩。在 (1, 0) 处它是 ⟨0, 1⟩，笔直向上。在 (0, 2) 处它是 ⟨−2, 0⟩，指向左边。</p>
      <p>有两点一眼就能看出。⟨−<i>y</i>, <i>x</i>⟩ · ⟨<i>x</i>, <i>y</i>⟩ = 0，所以每支箭头都<b>垂直于从原点出发的连线</b>。而且 |<b>F</b>| = √(<i>x</i>² + <i>y</i>²)，所以箭头随距离增大而变长。</p>
      <p><b>流线</b>是速度始终等于场的路径：<b>r</b>′(<i>t</i>) = <b>F</b>(<b>r</b>(<i>t</i>))。对这个场，流线是圆，每绕一圈用 2π 秒。</p>
      <p><b>梯度场</b>是某个函数 <i>f</i> 的 ∇<i>f</i>，就像第 4 章的梯度箭头。牛顿的引力 <b>F</b> = −<i>GMm</i> <b>r</b>/|<b>r</b>|³ 就是一个，它指向质量所在处，并按 1/<i>r</i>² 减弱。</p>`,
    cam: cam('field', [0, 0, 0], 150, 62, 14), lit: 'fArrows', look: {}, scene: 'field',
    fig: "网格上的 F = ⟨−y, x⟩",
  },
  {
    kicker: '6.2', title: "函数的线积分", sub: "沿曲线把 f 加起来",
    body: `
      <p class="lede">要沿曲线 <i>C</i> 把函数 <i>f</i> 加起来，就把曲线切成长度为 Δ<i>s</i> 的小段，每段乘以那里的 <i>f</i>，再求和。取极限，设 <i>C</i> 由 <b>r</b>(<i>t</i>)（<i>a</i> ≤ <i>t</i> ≤ <i>b</i>）画出：</p>
      <div class="eq">${tex(String.raw`\int_C f\,ds = \int_a^b f(\mathbf r(t))\,|\mathbf r'(t)|\,dt`)}</div>
      <p>如果 <i>f</i> 是高度，这就是立在 <i>C</i> 上的<b>栅栏的面积</b>。取 <i>C</i> 为四分之一圆 <b>r</b> = ⟨2 cos <i>t</i>, 2 sin <i>t</i>⟩，0 ≤ <i>t</i> ≤ π/2，且 <i>f</i> = 1 + <i>xy</i>/2。于是 |<b>r</b>′| = 2，<i>f</i> = 1 + sin 2<i>t</i>：</p>
      <div class="eq">${tex(String.raw`\int_0^{\pi/2} (1 + \sin 2t)\,2\,dt = \pi + 2 \approx ${f(M.FENCE_AREA, 3)}`)}</div>
      <p>当 <i>f</i> = 1 时，结果是曲线的长度 π。结果与 <i>C</i> 如何画出、沿哪个方向画出都无关，因为 <i>ds</i> 总是正的。</p>
      <p>对 <i>dx</i> 而不是 <i>ds</i> 积分就不同了：这里 <i>dx</i> = −2 sin <i>t dt</i>，所以 ∫<sub><i>C</i></sub> <i>f dx</i> = −10/3。方向一反，这个积分就变号。</p>`,
    cam: cam('scalar', [1.1, 1.1, 0.8], 135, 22, 14), lit: 'sFence', look: {}, scene: 'scalar',
    fig: "∫ f ds 是栅栏的面积",
  },
  {
    kicker: '6.3', title: "场的功与线积分", sub: "F 沿路径的那一部分",
    body: `
      <p class="lede">力 <b>F</b> 推着物体沿 <i>C</i> 运动，就做了功。只有 <b>F</b> 沿路径的那一部分才算，即 <b>F</b> · <b>T</b>，其中 <b>T</b> 是单位切向量：</p>
      <div class="eq">${tex(String.raw`W = \int_C \mathbf F\cdot d\mathbf r = \int_a^b \mathbf F(\mathbf r(t))\cdot \mathbf r'(t)\,dt`)}</div>
      <p>它也写作 ∫<sub><i>C</i></sub> <i>P dx</i> + <i>Q dy</i>。取 <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩，用两种方式从 (2, 0) 走到 (0, 2)。</p>
      <p><b>圆弧</b> ⟨2 cos <i>t</i>, 2 sin <i>t</i>⟩：<b>F</b> · <b>r</b>′ = 4 sin² <i>t</i> + 4 cos² <i>t</i> = 4，所以 <i>W</i> = 4 · π/2 = 2π ≈ ${f(M.WORK_ARC, 3)}。</p>
      <p><b>直线</b> ⟨2 − 2<i>t</i>, 2<i>t</i>⟩，0 ≤ <i>t</i> ≤ 1：<b>F</b> · <b>r</b>′ = 4<i>t</i> + (4 − 4<i>t</i>) = 4，所以 <i>W</i> = ${f(M.WORK_SEG, 0)}。</p>
      <p>起点和终点相同，做的功却不同。沿圆弧时 <b>F</b> 正好指向路径方向。沿直线时只有一部分指向路径方向。把路径反过来，功的符号也反过来。</p>`,
    cam: cam('work', [1.1, 1.1, 0], 150, 55, 13), lit: 'wArc', look: {}, scene: 'work',
    fig: "圆弧上是 2π，直线上是 4",
  },
  {
    kicker: '6.4', title: "保守场", sub: "只有两端要紧",
    body: `
      <p class="lede">如果对某个函数 φ（即<b>势函数</b>）有 <b>F</b> = ∇φ，那么 <b>F</b> 是<b>保守场</b>。<b>线积分基本定理</b>说</p>
      <div class="eq">${tex(String.raw`\int_C \nabla\varphi\cdot d\mathbf r = \varphi(\text{end}) - \varphi(\text{start})`)}</div>
      <p>所以在同样两端之间的<i>每一条</i>路径上，功都相同，绕任何闭合回路一周，功为零。</p>
      <p><b>F</b> = ⟨<i>y</i>, <i>x</i>⟩ 就是 ∇(<i>xy</i>)。从 (0, 0) 到 (2, 1)，每条路径都得到 φ(2, 1) − φ(0, 0) = 2：</p>
      ${rows(['path', 'work'], M.PATHS.map((p, i) => [p.name, f(M.WORKS[i], 3)]))}
      <p><b>判别法。</b>如果 ⟨<i>P</i>, <i>Q</i>⟩ = ∇φ，那么 <i>P<sub>y</sub></i> = φ<sub><i>xy</i></sub> = <i>Q<sub>x</sub></i>。在没有洞的开区域上，∂<i>P</i>/∂<i>y</i> = ∂<i>Q</i>/∂<i>x</i> 也是充分条件。对 ⟨<i>y</i>, <i>x</i>⟩，两者都是 1。对旋涡场 ⟨−<i>y</i>, <i>x</i>⟩，它们是 −1 和 1，这就是 6.3 中会得到两个不同答案的原因。</p>
      <p>要求 φ，就对 <i>P</i> 关于 <i>x</i> 积分：∫ <i>y dx</i> = <i>xy</i> + <i>g</i>(<i>y</i>)。然后 φ<sub><i>y</i></sub> = <i>x</i> + <i>g</i>′(<i>y</i>) 必须等于 <i>Q</i> = <i>x</i>，所以 <i>g</i> 是常数。</p>`,
    cam: cam('cons', [1.1, 0.8, 1.1], 40, 24, 14), lit: 'cPaths', look: {}, scene: 'cons',
    fig: "三条路径，同一段攀升",
  },
  {
    kicker: '6.5', title: "格林定理", sub: "由内部的旋转得到边界",
    body: `
      <p class="lede">设 <i>C</i> 是围绕区域 <i>D</i>、按<b>逆时针</b>方向画出的简单闭曲线。则</p>
      <div class="eq">${tex(String.raw`\oint_C P\,dx + Q\,dy = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA`)}</div>
      <p>被积函数是<b>旋度</b>：每个点上的一个微小叶轮会转多快。相邻小格的旋转在它们的公共边上相互抵消，只剩下最外面的边。</p>
      <p>对旋涡场 ⟨−<i>y</i>, <i>x</i>⟩，处处有 <i>Q<sub>x</sub></i> − <i>P<sub>y</sub></i> = 1 − (−1) = 2，每个叶轮都以每秒 1 弧度转动。在半径为 2 的圆盘上：</p>
      <div class="eq">${tex(String.raw`\oint_C \mathbf F\cdot d\mathbf r = 2 \cdot 4\pi = 8\pi \approx ${f(M.CIRC, 3)}`)}</div>
      <p>直接计算：在圆上 <b>F</b> · <b>r</b>′ = 4，乘以 2π，同样得到 8π。</p>
      <p><b>由边界求面积。</b>旋度为 1 的场，例如 ½⟨−<i>y</i>, <i>x</i>⟩，给出面积 = ½∮ <i>x dy</i> − <i>y dx</i>。对椭圆 ⟨<i>a</i> cos <i>t</i>, <i>b</i> sin <i>t</i>⟩，被积函数是 <i>ab dt</i>，所以面积是 π<i>ab</i>。</p>`,
    cam: cam('green', [0, 0, 0], 150, 55, 14), lit: 'gWheels', look: {}, scene: 'green',
    fig: "内部的旋转，边界上的环流",
  },
];

export const PLATES = {
  fArrows: { text: "F = ⟨−y, x⟩，取点间距 0.6，箭头画成原长的四分之一。每支箭头都与从原点出发的连线成直角。", facts: () => [['F(1, 0)', '⟨0, 1⟩'], ['|F|', "√(x² + y²)"]] },
  fFlow: { text: "粒子以速度 F 运动。它们以每秒 1 弧度绕圆运动，所以无论远近，每绕一圈都用 2π 秒。", facts: s => [['time', `${f(s.field, 1)} 秒，共 ${f(2 * Math.PI, 2)}`]] },
  sCurve: { text: "C：从 (2, 0) 到 (0, 2) 的四分之一圆 ⟨2 cos t, 2 sin t⟩。它的速率是 |r′| = 2。", facts: () => [['length', `π ≈ ${f(Math.PI, 3)}`]] },
  sFence: { text: "高度为 f = 1 + xy/2 的栅栏立在 C 上，随读数一起建起来。它的面积是 ∫ f ds。", facts: s => { const [x, y] = M.QC(s.scalar * Math.PI / 2); return [["此处的 f", f(M.FENCE(x, y))], ["总面积", `π + 2 ≈ ${f(M.FENCE_AREA, 3)}`]]; } },
  wField: { text: "作为参照的旋涡场 F = ⟨−y, x⟩。", facts: () => [['curl', '2']] },
  wArc: { text: "沿圆弧，F（蓝色）正好指向路径方向，全程 |F| = 2。红色箭头 F · T 就是 F 的全部。", facts: s => [["目前做的功", f(2 * Math.PI * s.work, 3)], ['total', `2π ≈ ${f(M.WORK_ARC, 3)}`]] },
  wSeg: { text: "沿直线，F（蓝色）与路径成一个夹角。只有墨色的那一部分 F · T = √2 在做功。", facts: s => [["目前做的功", f(4 * s.work, 3)], ['total', f(M.WORK_SEG, 3)]] },
  cPhi: { text: "势函数 φ = xy 画成曲面。它的梯度是 ⟨y, x⟩ = F。", facts: () => [['P_y', '1'], ['Q_x', '1']] },
  cPaths: { text: "通向 (2, 1) 的三条路径，每条都被抬升到 φ 上。沿一条路径做的功，就是它被抬升后的那条曲线爬升的高度。", facts: () => M.PATHS.map((p, i) => [p.name, f(M.WORKS[i], 3)]) },
  cEnds: { text: "起点和终点。无论走哪条路线，功 = φ(终点) − φ(起点)。", facts: () => [["φ(0, 0)", '0'], ["φ(2, 1)", f(M.DPHI, 0)]] },
  gDisk: { text: "半径为 2 的圆盘 D。", facts: () => [['area', `4π ≈ ${f(M.AREA_G, 3)}`]] },
  gWheels: { text: "旋涡场中的小叶轮。每个都以旋度的一半转动，即每秒 1 弧度，处处相同。", facts: () => [["Q_x − P_y", '2'], ["∬ curl dA", '8π']] },
  gEdge: { text: "边界，逆时针。F · r′ = 4 绕一整圈都成立，所以环流是 4 · 2π。", facts: () => [["∮ F · dr", `8π ≈ ${f(M.CIRC, 3)}`]] },
};
