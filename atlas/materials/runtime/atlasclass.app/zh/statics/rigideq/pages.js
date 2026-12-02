// Chapter 4 of Statics, page by page: equilibrium of a rigid body (conditions, supports and their reactions, free-body
// diagrams and the three equations in 2D, two- and three-force members, equilibrium in 3D, and constraints and
// statical determinacy). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const SB = M.SB, BR = M.BR, PT = M.PLT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 15 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 4 章", title: "刚体的平衡", sub: "力和力矩都平衡",
    body: `
      <p class="lede">质点只需要它受的力平衡。真实的物体还可以转动，所以还需要多一个条件：力矩也必须平衡。</p>
      <div class="eq">${tex(String.raw`\Sigma \mathbf F = \mathbf 0, \qquad \Sigma \mathbf M_O = \mathbf 0`)}</div>
      <p>在平面内这就是三个方程：Σ<i>F</i><sub>x</sub> = 0、Σ<i>F</i><sub>y</sub> = 0，以及对你喜欢的任意一点 O 的 Σ<i>M</i><sub>O</sub> = 0。</p>
      <p>一个 ${M.BM.P} kN 的载荷放在一根 ${M.BM.L} m 长的梁上，A 处是铰，B 处是滚轴。对 A 取矩，这样 A 处的未知量就消去了：</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ 6B_y - 12a = 0 \ \Rightarrow\ B_y = 2a`)}</div>
      <p>载荷距 A 为 ${M.A_TEXT} m 时，<i>B</i><sub>y</sub> = ${f(M.R_TEXT.By, 0)} kN，再由 Σ<i>F</i><sub>y</sub> = 0 得到 <i>A</i><sub>y</sub> = ${f(M.R_TEXT.Ay, 0)} kN。像图中那样让载荷滚动，离它更近的支座总是承受更大的力。</p>`,
    cam: cam('beam', 1.0, { dist: 19 }), lit: 'beam', scene: 'beam', look: {},
    fig: "沿梁滚动的载荷",
  },
  {
    kicker: '4.1', title: "支座与反力", sub: "支座以阻止运动的方式反推回来",
    body: `
      <p class="lede">支座在每个它阻止物体运动的方向上施加一个力；如果它阻止转动，还会施加一个力矩。这些就是<b>反力</b>，也就是受力图中的未知量。</p>
      ${tbl(['support', 'unknowns', "它能施加什么"], M.SUPPORTS.map(s => [s.name, s.n, s.what]))}
      <p><b>滚轴</b>只阻止物体向它的表面运动，所以只给出一个垂直于表面的力。<b>铰</b>阻止各个方向的滑动，但允许构件转动：两个力分量。<b>固定端</b>连转动也阻止，所以还增加一个力矩。<b>缆索</b>或两端为铰的连杆沿着自己的直线拉。</p>
      <p>画未知量时选哪个方向并不重要：结果为负，只是说明它的方向相反。重要的是画出支座能给的每一个反力，而不画它不能给的。</p>`,
    cam: cam('supports', 1.3, { dx: -0.8, dist: 24 }), lit: 'supports', scene: 'supports', look: {},
    fig: "四种支座及其反力",
  },
  {
    kicker: '4.2', title: "二维求解", sub: "先画分离体，再列三个方程",
    body: `
      <p class="lede">步骤是：把物体分离出来，用反力代替每个支座，分解每一个载荷，然后列出三个方程，并选择能消去最多未知量的矩心。</p>
      <p>这根梁在 ${SB.xP} m 处承受一个沿 3-4-5 斜坡的 ${SB.P} kN 载荷（<i>F</i><sub>x</sub> = ${f(SB.Px, 0)} kN，<i>F</i><sub>y</sub> = ${f(SB.Py, 0)} kN），并在最后 3 m 上承受 ${SB.w} kN/m 的分布载荷，它相当于 ${SB.xW} m 处的 ${f(SB.W, 0)} kN（3.6）。</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ 6B_y - 12(2) - 12(4.5) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ A_y + B_y - 12 - 12 = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ A_x - 9 = 0`)}</div>
      ${tbl(['reaction', 'value'], [["<i>B</i><sub>y</sub>", `向上 ${f(SB.By, 0)} kN`], ["<i>A</i><sub>y</sub>", `向上 ${f(SB.Ay, 0)} kN`], ["<i>A</i><sub>x</sub>", `向右 ${f(SB.Ax, 0)} kN`]])}
      <p>用第四个方程检验，对 B 取矩：−11(6) + 12(4) + 12(1.5) = −66 + 48 + 18 = 0。平衡。</p>`,
    cam: cam('solve', 1.3, { dist: 19 }), lit: 'solve', scene: 'solve', look: {},
    fig: "分离出来的梁及其反力",
  },
  {
    kicker: '4.3', title: "二力构件", sub: "大小相等、方向相反、沿着构件",
    body: `
      <p class="lede">只在两点受力、两点之间没有载荷的构件，叫<b>二力构件</b>。要使它平衡，这两个力必须大小相等、方向相反，并沿着通过这两点的直线。</p>
      <p>所以它的方向不用任何计算就能知道，只剩一个未知量：大小。撑杆、连杆和桁架杆件都是二力构件。</p>
      <p>撑杆 CD 支撑着一根 ${BR.L} m 长的支架梁，梁的端部承受 ${BR.P} kN。撑杆倾斜 45°，所以它在 D 处沿这条线推梁。对梁上的销钉 A 取矩：</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ F_{CD}\sin 45^\circ(2) - 6(3) = 0`)}</div>
      <p>得到 <i>F</i><sub>CD</sub> = ${f(BR.F, 2)} kN，受压。撑杆承受的力超过载荷的两倍，因为它连接的位置比载荷更靠近墙。</p>`,
    cam: cam('twoforce', 1.6, { dx: -0.3, dist: 16 }), lit: 'twoforce', scene: 'twoforce', look: {},
    fig: "由二力撑杆支撑的支架",
  },
  {
    kicker: '4.4', title: "三力构件", sub: "三个力交于一点",
    body: `
      <p class="lede">如果一个物体在恰好三个力的作用下平衡，这三个力的作用线必须全部通过同一点（或者全部平行）。否则，第三个力对另外两个力的交点就会有力矩。</p>
      <p>支架梁 AB 是一个三力构件：${BR.P} kN 的载荷、D 处的撑杆力和 A 处的销钉力。载荷的作用线（<i>x</i> = 3 m）与撑杆的作用线（<i>y</i> = <i>x</i> − 2）交于 K (${BR.K.map(v => f(v, 0)).join(', ')}) m。所以 A 处的销钉力必须沿着 AK 的方向，斜率是 1 比 3。</p>
      <p>方程的结果与此一致：对梁来说，Σ<i>F</i><sub>x</sub> = 0 给出 <i>A</i><sub>x</sub> = ${f(BR.Ax, 0)} kN，Σ<i>F</i><sub>y</sub> = 0 给出 <i>A</i><sub>y</sub> = 6 − 9 = ${f(BR.Ay, 0)} kN。合力为 ${f(BR.A, 2)} kN，向内、向下拉 A，沿着通过 K 的 3 比 1 的直线。</p>
      <p>销钉向下拉，是因为撑杆向上推的力比载荷向下压的力更大。</p>`,
    cam: cam('threeforce', 1.8, { dx: -0.2, dist: 16 }), lit: 'threeforce', scene: 'threeforce', look: {},
    fig: "交于 K 点的三条作用线",
  },
  {
    kicker: '4.5', title: "三维中的平衡", sub: "六个方程",
    body: `
      <p class="lede">在空间中，ΣF = 0 和 ΣM = 0 各是三个方程：一共六个。由更一般的支座（球窝铰、轴颈轴承、铰链）支承的物体，可能需要用到全部六个。</p>
      <p>一块 ${PT.a} m × ${PT.b} m 的板放在 A (0, 0)、B (${PT.a}, 0) 和 C (0, ${PT.b}) m 处的柱子上，在 (${PT.x}, ${PT.y}) m 处承受 ${PT.P} kN。所有的力都是竖直的，所以只有三个方程有用：Σ<i>F</i><sub>z</sub>，以及对通过 A 的 <i>x</i> 轴和 <i>y</i> 轴的力矩。</p>
      <div class="eq">${tex(String.raw`\Sigma M_x = 0:\ \ 3C_z - 30(1.2) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma M_y = 0:\ \ 30(2) - 4B_z = 0`)}</div>
      ${tbl(['column', 'reaction'], [['C', `${f(PT.C, 0)} kN`], ['B', `${f(PT.B, 0)} kN`], ['A', `${PT.P} − ${f(PT.B, 0)} − ${f(PT.C, 0)} = ${f(PT.A, 0)} kN`]])}
      <p>如果把载荷移到直线 BC 的另一侧，<i>A</i><sub>z</sub> 的结果就会是负的：柱子 A 就得把板向下拉，而只能推的柱子会让板翘起来。</p>`,
    cam: cam('plate', 1.4, { dx: -0.2, az: -30, el: 22, dist: 16 }), lit: 'plate', scene: 'plate', look: {},
    fig: "由三根柱子支承的板",
  },
  {
    kicker: '4.6', title: "约束与静定性", sub: "支座够不够，对不对",
    body: `
      <p class="lede">三个方程可以求出三个未知量。反力能不能只靠静力学求出，取决于它们有多少个，以及怎样排列。</p>
      ${tbl(['beam', 'reactions', 'verdict'], M.DET.map(d => [d.name, d.r, d.verdict]))}
      <p><b>超静定</b>：反力比方程多。多出来的支座是<b>多余约束</b>；要求出它们分担的部分，需要梁的刚度（材料力学），而不是静力学。</p>
      <p><b>约束不当</b>：反力的数目够，但全部平行（或全部通过一点），所以不能抵抗每一种运动。平面上的三个滚轴给出三个竖直的力，却无法阻止梁向侧面滚动，图中的轻推就显示了这一点。</p>
      <p>在求解之前，先数一数未知量，并检查它们的作用线能否抵抗两个方向的滑动和转动。</p>`,
    cam: cam('determinacy', 2.1, { dist: 18 }), lit: 'determinacy', scene: 'determinacy', look: {},
    fig: "三根梁，三种支座",
  },
];

export const PLATES = {
  beam: { text: "分离出来的梁：载荷和两个支座反力。它们的力和力矩都平衡。",
    facts: s => { const a = M.beamA(M.T(s, 'beam')), r = M.reactions(a); return [["载荷位于", `${f(a, 2)} m`], ["<i>A</i><sub>y</sub>", `${f(r.Ay, 2)} kN`], ["<i>B</i><sub>y</sub>", `${f(r.By, 2)} kN`]]; } },
  supports: { text: "滚轴、铰、固定端和缆索，各自画出它能给出的反力。",
    facts: () => M.SUPPORTS.map(s => [s.name, `${s.n} unknown${s.n > 1 ? 's' : ''}`]) },
  solve: { text: "支座被反力代替：三个未知量，三个方程。",
    facts: () => [["<i>A</i><sub>x</sub>", `${f(SB.Ax, 0)} kN`], ["<i>A</i><sub>y</sub>", `${f(SB.Ay, 0)} kN`], ["<i>B</i><sub>y</sub>", `${f(SB.By, 0)} kN`]] },
  twoforce: { text: "撑杆被抽出来：每个销钉处有一个力，大小相等、方向相反，沿着 CD。",
    facts: () => [["<i>F</i><sub>CD</sub>", `${f(BR.F, 2)} kN（受压）`], ['angle', '45°']] },
  threeforce: { text: "梁的三个力：载荷、撑杆的推力和销钉的拉力，都通过 K。",
    facts: () => [['K', `(${BR.K.map(v => f(v, 0)).join(', ')}) m`], ["<i>A</i><sub>x</sub>, <i>A</i><sub>y</sub>", `${f(BR.Ax, 0)}, ${f(BR.Ay, 0)} kN`], ["|<i>F</i><sub>A</sub>|", `${f(BR.A, 2)} kN`]] },
  plate: { text: "一块板，带有一个载荷和三个柱子反力，都是竖直的。",
    facts: () => [["<i>A</i><sub>z</sub>", `${f(PT.A, 0)} kN`], ["<i>B</i><sub>z</sub>", `${f(PT.B, 0)} kN`], ["<i>C</i><sub>z</sub>", `${f(PT.C, 0)} kN`]] },
  determinacy: { text: "三根梁：三个排列得当的反力，五个反力，以及三个全部平行的反力。",
    facts: () => M.DET.map(d => [d.name, `${d.r} reactions`]) },
};
