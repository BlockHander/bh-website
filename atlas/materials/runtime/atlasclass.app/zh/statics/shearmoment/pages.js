// Chapter 6 of Statics, page by page: internal forces (internal loadings at a section, shear and bending-moment
// equations and diagrams, the relations between load, shear and moment, the cantilever, and cables). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const PB = M.PB, UB = M.UB, CB = M.CB, CL = M.CBL;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -6, el: o.el ?? 6, dist: o.dist ?? 18 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 6 章", title: "内力", sub: "梁内部靠什么连在一起",
    body: `
      <p class="lede">支座反力使梁保持在原位。要设计它，我们需要知道梁的每一部分对相邻部分的作用：<b>内力</b>。</p>
      <p>在任意截面把梁截开。每一段都是处于平衡的物体，所以切面上必须有能使它平衡的力：沿梁方向的<b>轴力</b> <i>N</i>、垂直于梁的<b>剪力</b> <i>V</i> 和<b>弯矩</b> <i>M</i>。在另一个切面上，它们大小相等、方向相反（牛顿第三定律）。</p>
      <p>这就是第 4 章的那根梁：${PB.a} m 处有 ${PB.P} kN，所以 <i>A</i><sub>y</sub> = ${f(PB.Ay, 0)} kN，<i>B</i><sub>y</sub> = ${f(PB.By, 0)} kN。在载荷左侧的 <i>x</i> 处截开，左段给出</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ 8 - V = 0, \qquad \Sigma M_\text{cut} = 0:\ M - 8x = 0`)}</div>
      <p>没有水平载荷，所以 <i>N</i> = 0。通常的<b>符号约定</b>：在左段的右切面上，正的 <i>V</i> 向下，正的 <i>M</i> 逆时针转动。正弯矩使梁下垂，上部受压，下部受拉。</p>`,
    cam: cam('cut', 1.6, { dist: 19 }), lit: 'cut', scene: 'cut', look: {},
    fig: "在移动截面处被截开的梁",
  },
  {
    kicker: '6.1', title: "剪力图与弯矩图", sub: "画出 V(x) 和 M(x)",
    body: `
      <p class="lede">在每一个 <i>x</i> 处重复截开，并把结果画出来。<b>剪力图</b>和<b>弯矩图</b>一眼就能看出梁在哪里受力最大。</p>
      ${tbl(['region', "<i>V</i> (kN)", "<i>M</i> (kN·m)"], [["0 < <i>x</i> < 2 m", f(PB.Ay, 0), `${f(PB.Ay, 0)}<i>x</i>`], ["2 < <i>x</i> < 6 m", f(PB.Ay - PB.P, 0), `${f(PB.Ay, 0)}<i>x</i> − ${PB.P}(<i>x</i> − ${PB.a}) = 24 − 4<i>x</i>`]])}
      <p>集中载荷使剪力<b>突变</b>，突变量等于载荷：从 +${f(PB.Ay, 0)} 变到 ${f(PB.Ay - PB.P, 0)} kN。弯矩沿直线上升，在载荷正下方达到峰值 ${f(PB.Mmax, 0)} kN·m，然后在滚轴处降回零。</p>
      <p>峰值出现在剪力变号的地方。这不是巧合；下一页会说明原因。</p>`,
    cam: cam('diagram', 2.4, { dist: 23 }), lit: 'diagram', scene: 'diagram', look: {},
    fig: "梁及其上方的 V 图和 M 图",
  },
  {
    kicker: '6.2', title: "载荷、剪力与弯矩", sub: "每一个图都是下一个图的斜率",
    body: `
      <p class="lede">在分布载荷 <i>w</i>（向下为正）作用下，对梁上的一小段 d<i>x</i> 列平衡方程，就得到两个关系：</p>
      <div class="eq">${tex(String.raw`\frac{dV}{dx} = -w(x), \qquad \frac{dM}{dx} = V(x)`)}</div>
      <p>剪力图的斜率是负的载荷；弯矩图的斜率是剪力。积分后：两点之间 <i>M</i> 的变化，等于这两点之间 <i>V</i> 图下的面积。</p>
      <p>在 ${UB.L} m 长的梁上有 ${UB.w} kN/m 的载荷：每个支座承受 ${f(UB.R, 0)} kN，并且</p>
      <div class="eq">${tex(String.raw`V = 12 - 4x, \qquad M = 12x - 2x^2`)}</div>
      <p>剪力沿直线下降，在跨中穿过零，所以那里弯矩的斜率为零：这就是峰值，<i>wL</i>²/8 = ${f(UB.Mmax, 0)} kN·m。用面积检验：从 0 到 3 m 的 <i>V</i> 三角形面积是 ½(12)(3) = 18。均布载荷产生抛物线形的弯矩图。</p>`,
    cam: cam('udl', 2.4, { dist: 23 }), lit: 'udl', scene: 'udl', look: {},
    fig: "均布载荷作用的梁及其图",
  },
  {
    kicker: '6.3', title: "悬臂梁", sub: "上凸弯曲，以及固定端",
    body: `
      <p class="lede"><b>悬臂梁</b>只在一端由固定端支座（4.1）固定。跳水板、阳台和飞机机翼都是悬臂梁。</p>
      <p>在 <i>x</i> 处截开这根 ${CB.L} m 长的悬臂梁，保留<i>右</i>段：这样墙的反力就不会出现。只有 ${CB.P} kN 的端部载荷作用在它上面：</p>
      <div class="eq">${tex(String.raw`V = 5\ \text{kN}, \qquad M = -5(3 - x)\ \text{kN}\cdot\text{m}`)}</div>
      <p>弯矩处处为负：梁<b>上凸</b>弯曲，上部受拉。它在墙处最大，为 ${f(-CB.MA, 0)} kN·m，这正是墙必须提供的力矩，而在自由端为零。</p>
      <p>这就是悬臂梁根部最深的原因，也是机翼在与机身相接处最厚的原因。</p>`,
    cam: cam('cantilever', 2.4, { dist: 22 }), lit: 'cantilever', scene: 'cantilever', look: {},
    fig: "悬臂梁及其图",
  },
  {
    kicker: '6.4', title: "缆索", sub: "只受拉，所以形状承担了载荷",
    body: `
      <p class="lede">缆索不能承受剪力或弯矩。它会取一种形状，使纯拉力能与载荷平衡。在沿跨度均匀分布的载荷下，这种形状是<b>抛物线</b>。</p>
      <p>在缆索的最低点截开：那里的张力是水平的，<i>T</i><sub>0</sub>。对半个跨度，对塔取矩，得到</p>
      <div class="eq">${tex(String.raw`T_0 = \frac{wL^2}{8h}`)}</div>
      <p>张力的水平分量沿缆索处处相同；竖直分量向塔的方向增大，在塔处各承担桥面的一半。</p>
      ${tbl(['', 'value'], [["跨度 <i>L</i>，垂度 <i>h</i>", `${CL.L} m, ${CL.h} m`], ["桥面载荷 <i>w</i>", `${CL.w} kN/m`], ["<i>T</i><sub>0</sub> = 20(60²)/(8·6)", `${f(CL.T0, 0)} kN`], ["每个塔处的竖直分量，<i>wL</i>/2", `${f(CL.V, 0)} kN`], ["<i>T</i><sub>max</sub> = √(1500² + 600²)", `${f(CL.Tmax)} kN`]])}
      <p>把垂度减半，水平拉力就加倍：拉得几乎笔直的缆索需要极大的张力，就像第 2 章的圆环所显示的那样。</p>`,
    cam: cam('cable', 2.4, { dist: 19 }), lit: 'cable', scene: 'cable', look: {},
    fig: "承载桥面的悬索",
  },
];

export const PLATES = {
  cut: { text: "两段梁，以及它们切面上的剪力和弯矩：大小相等、方向相反。",
    facts: s => { const x = M.cutX(M.T(s, 'cut'), M.RUN.cut, PB.L), v = M.pointVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`]]; } },
  diagram: { text: "剪力在集中载荷处突变；弯矩在那里达到峰值。",
    facts: s => { const x = M.cutX(M.T(s, 'diagram'), M.RUN.diagram, PB.L, 0.02), v = M.pointVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`], ["最大 <i>M</i>", `${f(PB.Mmax, 0)} kN·m`]]; } },
  udl: { text: "直线形的剪力和抛物线形的弯矩，在剪力为零处达到峰值。",
    facts: s => { const x = M.cutX(M.T(s, 'udl'), M.RUN.udl, UB.L, 0.02), v = M.udlVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`], ["最大 <i>M</i>", `${f(UB.Mmax, 0)} kN·m`]]; } },
  cantilever: { text: "剪力不变；弯矩从自由端到墙逐渐增大。",
    facts: s => { const x = M.cutX(M.T(s, 'cantilever'), M.RUN.cantilever, CB.L, 0.02), v = M.cantVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`]]; } },
  cable: { text: "主缆、吊索和桥面。水平拉力在缆索各处相同。",
    facts: () => [["<i>T</i><sub>0</sub>", `${f(CL.T0, 0)} kN`], ["<i>T</i><sub>max</sub>", `${f(CL.Tmax)} kN`], ["塔处的角度", `${f(CL.ang)}°`]] },
};
