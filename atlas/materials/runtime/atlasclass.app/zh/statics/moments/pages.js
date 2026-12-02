// Chapter 3 of Statics, page by page: force system resultants (the moment of a force in scalar and vector form,
// Varignon's theorem, the moment about an axis, couples, equivalent systems and distributed loads). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const VR = M.VAR, CR = M.CR, AX = M.AX, EQ = M.EQ, DL = M.DL;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 12 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const vec = v => `(${v.map(c => f(c, 0)).join(', ')})`;

export const PAGES = [
  {
    kicker: "第 3 章", title: "力矩", sub: "力的转动效应",
    body: `
      <p class="lede">力可以推动物体前进，也可以使它转动。它使物体绕 O 点转动的趋势，就是它对 O 的<b>力矩</b>。</p>
      <div class="eq">${tex(String.raw`M_O = F\,d`)}</div>
      <p><i>d</i> 是<b>力臂</b>：从 O 到力的<i>作用线</i>的垂直距离，而不是到力的作用点的距离。力矩的单位是 N·m，静力学中逆时针为正。</p>
      <p>用 ${M.WR.F} N 的力拉一把距螺栓 ${M.WR.r} m 的扳手，当力垂直于手柄时，得到 ${f(M.WR.M90, 0)} N·m。把力转到与手柄成 30°，它的作用线离螺栓更近：<i>d</i> = ${M.WR.r} sin 30° = ${f(M.WR.r * 0.5, 3)} m，<i>M</i> = ${f(M.WR.F * M.WR.r * 0.5, 0)} N·m。</p>
      <p>作用线通过 O 的力，对 O 完全没有力矩，不论它多大。</p>`,
    cam: cam('wrench', 1.7, { dx: 0.2, dist: 14 }), lit: 'wrench', scene: 'wrench', look: {},
    fig: "扳手上的力及其力臂",
  },
  {
    kicker: '3.1', title: "瓦里尼翁定理", sub: "用分量求力矩",
    body: `
      <p class="lede">力对一点的力矩，等于它的各分量对该点的力矩之和。求 <i>d</i> 往往很难；求分量却很少有困难。</p>
      <p>一个 ${VR.F} N 的力作用在支架的 A 点上，A 在销钉 O 右方 ${VR.x} m、上方 ${VR.y} m 处，沿 3-4-5 的斜坡方向：<i>F</i><sub>x</sub> = ${f(VR.Fx, 0)} N，<i>F</i><sub>y</sub> = ${f(VR.Fy, 0)} N。</p>
      <div class="eq">${tex(String.raw`M_O = xF_y - yF_x`)}</div>
      ${tbl(['component', 'arm', 'moment'], [["<i>F</i><sub>y</sub> = 300 N，向上", `${VR.x} m`, `+${f(VR.MFy, 0)} N·m`], ["<i>F</i><sub>x</sub> = 400 N，向右", `${VR.y} m`, `${f(VR.MFx, 0)} N·m`], ["<b>合计</b>", '', `<b>+${f(VR.M, 0)} N·m</b>`]])}
      <p>向上的分量使支架逆时针转动，向右的分量使它顺时针转动。合计为逆时针 ${f(VR.M, 0)} N·m，所以这个力自己的力臂一定是 ${f(VR.M, 0)}/${VR.F} = ${f(VR.d, 1)} m。</p>`,
    cam: cam('varignon', 1.4, { dx: -0.2, dist: 14 }), lit: 'varignon', scene: 'varignon', look: {},
    fig: "支架上的力及其两个分量",
  },
  {
    kicker: '3.2', title: "叉积", sub: "三维中的 M = r × F",
    body: `
      <p class="lede">在 3D 中，力矩是一个矢量：<b>M</b><sub>O</sub> = <b>r</b> × <b>F</b>，其中 <b>r</b> 从 O 指向力的作用线上的任一点。按右手定则，它沿着力使物体转动所绕的轴的方向。</p>
      <div class="eq">${tex(String.raw`\mathbf M_O = \begin{vmatrix}\mathbf i & \mathbf j & \mathbf k\\ r_x & r_y & r_z\\ F_x & F_y & F_z\end{vmatrix}`)}</div>
      <p>一个力 <b>F</b> = ${vec(CR.F)} N 作用在一根弯管的末端，从墙上的 O 点到该处 <b>r</b> = (${CR.r.join(', ')}) m：</p>
      ${tbl(['', 'expansion', 'N·m'], [["<i>M</i><sub>x</sub>", "<i>r</i><sub>y</sub><i>F</i><sub>z</sub> − <i>r</i><sub>z</sub><i>F</i><sub>y</sub>", f(CR.M[0], 0)], ["<i>M</i><sub>y</sub>", "<i>r</i><sub>z</sub><i>F</i><sub>x</sub> − <i>r</i><sub>x</sub><i>F</i><sub>z</sub>", f(CR.M[1], 0)], ["<i>M</i><sub>z</sub>", "<i>r</i><sub>x</sub><i>F</i><sub>y</sub> − <i>r</i><sub>y</sub><i>F</i><sub>x</sub>", f(CR.M[2], 0)]])}
      <p>所以 <b>M</b><sub>O</sub> = {${CR.M.map(c => f(c, 0)).join(', ')}} N·m，大小为 ${f(CR.Mm)} N·m。墙必须抵抗这个力矩：它使管子绕 <i>x</i> 扭转，并绕 <i>y</i> 和 <i>z</i> 弯曲。顺序很重要：<b>F</b> × <b>r</b> 得到的是相反的矢量。</p>`,
    cam: cam('cross', 1.5, { az: -34, el: 16, dist: 14 }), lit: 'cross', scene: 'cross', look: {},
    fig: "弯管上的力及其力矩 r × F",
  },
  {
    kicker: '3.3', title: "对轴的力矩", sub: "M_a = u · (r × F)",
    body: `
      <p class="lede">门只能绕它的铰链线转动。重要的不是对某一点的整个力矩，而是它沿那条轴的分量。</p>
      <div class="eq">${tex(String.raw`M_a = \mathbf u_a\cdot(\mathbf r\times\mathbf F)`)}</div>
      <p>一个推力 <b>F</b> = ${vec(AX.F)} N 作用在把手上，从下铰链到把手的位置为 <b>r</b> = (${AX.r.join(', ')}) m；铰链线就是 <i>z</i> 轴，<b>u</b> = <b>k</b>。对铰链点的完整力矩是 <b>r</b> × <b>F</b> = ${vec(AX.MO)} N·m，但只有它的 <i>z</i> 分量使门转动：</p>
      <div class="eq">${tex(String.raw`M_z = r_xF_y - r_yF_x = 0.9(-200) - 0(100) = -180\ \text{N}\cdot\text{m}`)}</div>
      <p>这就是推力垂直于门的 <i>F</i><sub>y</sub> 分量，乘以把手到铰链的 0.9 m。<i>F</i><sub>x</sub> 直指铰链线，<i>F</i><sub>z</sub> 与铰链线平行：两者都不能使门转动。<b>r</b> × <b>F</b> 的另外两个分量只是给铰链加载。</p>`,
    cam: cam('axis', 1.8, { az: -40, el: 14, dist: 13 }), lit: 'axis', scene: 'axis', look: {},
    fig: "门上的推力及其对铰链的力矩",
  },
  {
    kicker: '3.4', title: "力偶", sub: "纯粹的转动效应",
    body: `
      <p class="lede"><b>力偶</b>是两个大小相等、方向相反、作用线平行且相距 <i>d</i> 的力。它们的合力为零，所以力偶不能推动物体前进；它只能使物体转动。</p>
      <div class="eq">${tex(String.raw`M = F\,d`)}</div>
      <p>两只手各用 ${M.CPL.F} N 的力，沿相反方向推一个直径 ${M.CPL.D} m 的方向盘：<i>M</i> = ${M.CPL.F} × ${M.CPL.D} = ${f(M.CPL.M)} N·m。</p>
      <p>对任何一点取矩，结果都一样：力偶的力矩与你在哪里测量无关。它是一个<b>自由矢量</b>。图中，两只手沿着轮缘转了一整圈，力矩始终不变。</p>
      <p>所以力偶可以移到物体上的任何位置而不改变它的效果，下一页会用到这一点。</p>`,
    cam: cam('couple', 1.6), lit: 'couple', scene: 'couple', look: {},
    fig: "方向盘上的两只手：一个力偶",
  },
  {
    kicker: '3.5', title: "等效力系", sub: "许多力，一个合力",
    body: `
      <p class="lede">物体上的任何一组力，都可以用 O 点处的一个力 <b>F</b><sub>R</sub> 加上一个力偶 <b>M</b><sub>O</sub> 来代替，而不改变物体的受力效果：</p>
      <div class="eq">${tex(String.raw`F_R = \Sigma F, \qquad M_O = \Sigma M_O`)}</div>
      ${tbl(['load', 'at', "对 O 的力矩"], [...EQ.loads.map(l => [`${f(Math.abs(l.P), 0)} kN ${l.P < 0 ? 'down' : 'up'}`, `${l.x} m`, `${f(l.x * l.P)} kN·m`]), ["<b>合计</b>", '', `<b>${f(EQ.MO)} kN·m</b>`]])}
      <p>所以 <i>F</i><sub>R</sub> = −4 − 6 + 2 = ${f(EQ.FR, 0)} kN（向下 ${f(-EQ.FR, 0)} kN），<i>M</i><sub>O</sub> = ${f(EQ.MO, 0)} kN·m（顺时针）。</p>
      <p>对于平行力，力偶可以消去：沿梁平移 <b>F</b><sub>R</sub>，直到它自己对 O 的力矩等于 <i>M</i><sub>O</sub>。这发生在距 O 为 <i>d</i> = ${f(-EQ.MO, 0)}/${f(-EQ.FR, 0)} = ${f(EQ.d, 3)} m 处。那里的一个 ${f(-EQ.FR, 0)} kN 的力，所起的作用与这三个载荷完全相同。</p>`,
    cam: cam('equiv', 1.3, { dist: 17 }), lit: 'equiv', scene: 'equiv', look: {},
    fig: "三个载荷简化为一个力",
  },
  {
    kicker: '3.6', title: "分布载荷", sub: "面积与形心",
    body: `
      <p class="lede">屋顶上的雪、水坝上的水、楼板自身的重量：这些载荷沿梁分布，用单位为 kN/m 的强度 <i>w</i>(<i>x</i>) 来描述。</p>
      <p>它的合力就是总载荷，即载荷曲线下的<b>面积</b>，作用线通过该面积的<b>形心</b>：</p>
      <div class="eq">${tex(String.raw`F_R = \int_0^L w\,dx, \qquad \bar x = \frac{\int_0^L x\,w\,dx}{\int_0^L w\,dx}`)}</div>
      <p>这个载荷在 ${DL.L} m 长的梁上从零增大到 <i>w</i><sub>0</sub> = ${DL.w0} kN/m：是一个三角形。它的面积是 ½(${DL.w0})(${DL.L}) = ${f(DL.F)} kN，三角形的形心位于从尖端向高端三分之二的地方，即 ${f(DL.xbar, 0)} m 处。</p>
      <p>在求支座反力时，只需要这一个 ${f(DL.F)} kN 的力。（至于梁内部会发生什么，第 6 章会让载荷保持分布状态。）</p>`,
    cam: cam('distributed', 1.4, { dist: 15 }), lit: 'distributed', scene: 'distributed', look: {},
    fig: "三角形载荷及其合力",
  },
];

export const PLATES = {
  wrench: { text: "力臂是从垂直于力的作用线的方向量得的。当力转向手柄时，力臂和力矩都会变小。",
    facts: s => { const w = M.wrenchAt(M.T(s, 'wrench')); return [['force', `${M.WR.F} N`], ["与手柄的夹角", `${f(w.th, 0)}°`], ["力臂 <i>d</i>", `${f(w.d, 3)} m`], ["<i>M</i><sub>O</sub>", `${f(w.M)} N·m`]]; } },
  varignon: { text: "这个力及其两个分量。每个分量的力臂就是 A 点的一个坐标。",
    facts: () => [["<i>xF</i><sub>y</sub>", `${f(VR.MFy, 0)} N·m`], ["−<i>yF</i><sub>x</sub>", `${f(VR.MFx, 0)} N·m`], ["<i>M</i><sub>O</sub>", `${f(VR.M, 0)} N·m`]] },
  cross: { text: "力矩矢量垂直于 r 和 F，沿着力使管子转动所绕的轴。",
    facts: () => [["<b>r</b>", `(${CR.r.join(', ')}) m`], ["<b>F</b>", `${vec(CR.F)} N`], ["<b>M</b><sub>O</sub>", `${vec(CR.M)} N·m`], ["|<b>M</b><sub>O</sub>|", `${f(CR.Mm)} N·m`]] },
  axis: { text: "只有推力中垂直于门、且离铰链线有一段距离的那部分，才能使门转动。",
    facts: () => [["<b>r</b> × <b>F</b>", `${vec(AX.MO)} N·m`], ["绕铰链线", `${f(AX.Ma, 0)} N·m`]] },
  couple: { text: "大小相等、方向相反、作用线平行的力。无论手在哪里，力矩都等于 F 乘以两力之间的距离。",
    facts: () => [["每只手", `${M.CPL.F} N`], ["<i>d</i>", `${M.CPL.D} m`], ["<i>M</i>", `${f(M.CPL.M)} N·m`]] },
  equiv: { text: "三个载荷，一个合力：总力相同，对 O 的力矩也相同。",
    facts: () => [["<i>F</i><sub>R</sub>", `向下 ${f(-EQ.FR, 0)} kN`], ["<i>M</i><sub>O</sub>", `${f(EQ.MO, 0)} kN·m`], ["作用于", `${f(EQ.d, 3)} m`]] },
  distributed: { text: "沿梁分布的载荷。它的合力是其下的面积，作用线通过该面积的形心。",
    facts: () => [["<i>w</i><sub>0</sub>", `${DL.w0} kN/m`], ["<i>F</i><sub>R</sub> = ½<i>w</i><sub>0</sub><i>L</i>", `${f(DL.F)} kN`], ["<i>x̄</i> = ⅔<i>L</i>", `${f(DL.xbar, 0)} m`]] },
};
