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
    kicker: "第 6 章", title: "內力", sub: "樑內部是什麼把它維繫在一起",
    body: `
      <p class="lede">支承反力使樑保持在原位。要設計它，我們需要知道樑的每一部分對下一部分施加什麼作用：<b>內部載重</b>。</p>
      <p>在任何截面把樑切開。每一段都是處於平衡的物體，所以切面必須承受足以使它平衡的力：沿著樑的<b>軸力</b> <i>N</i>、橫過樑的<b>剪力</b> <i>V</i>，以及<b>彎矩</b> <i>M</i>。在另一個切面上，它們大小相等、方向相反（牛頓第三定律）。</p>
      <p>這是第 4 章的樑：${PB.a} m 處有 ${PB.P} kN，所以 <i>A</i><sub>y</sub> = ${f(PB.Ay, 0)} kN，<i>B</i><sub>y</sub> = ${f(PB.By, 0)} kN。在載重左側的 <i>x</i> 處切開，左段給出</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ 8 - V = 0, \qquad \Sigma M_\text{cut} = 0:\ M - 8x = 0`)}</div>
      <p>沒有水平載重，所以 <i>N</i> = 0。通常的<b>正負號規定</b>：在左段的右切面上，正的 <i>V</i> 指向下，正的 <i>M</i> 使其逆時針轉。正彎矩使樑下垂，擠壓它的上緣、拉伸它的下緣。</p>`,
    cam: cam('cut', 1.6, { dist: 19 }), lit: 'cut', scene: 'cut', look: {},
    fig: "在移動截面處切開的樑",
  },
  {
    kicker: '6.1', title: "剪力圖與彎矩圖", sub: "畫出 V(x) 與 M(x)",
    body: `
      <p class="lede">在每個 <i>x</i> 處重複切開，並把答案畫出來。<b>剪力圖</b>與<b>彎矩圖</b>讓你一眼看出樑在哪裡最吃力。</p>
      ${tbl(['region', "<i>V</i> (kN)", "<i>M</i> (kN·m)"], [["0 < <i>x</i> < 2 m", f(PB.Ay, 0), `${f(PB.Ay, 0)}<i>x</i>`], ["2 < <i>x</i> < 6 m", f(PB.Ay - PB.P, 0), `${f(PB.Ay, 0)}<i>x</i> − ${PB.P}(<i>x</i> − ${PB.a}) = 24 − 4<i>x</i>`]])}
      <p>集中載重使剪力<b>跳躍</b>一個載重的量：從 +${f(PB.Ay, 0)} 到 ${f(PB.Ay - PB.P, 0)} kN。彎矩沿直線上升，在載重正下方達到峰值 ${f(PB.Mmax, 0)} kN·m，然後在滾動支承處降回零。</p>
      <p>峰值發生在剪力變號的地方。這不是巧合；下一頁會說明原因。</p>`,
    cam: cam('diagram', 2.4, { dist: 23 }), lit: 'diagram', scene: 'diagram', look: {},
    fig: "樑與它上方的 V 圖和 M 圖",
  },
  {
    kicker: '6.2', title: "載重、剪力與彎矩", sub: "每一個圖都是下一個圖的斜率",
    body: `
      <p class="lede">在分布載重 <i>w</i>（向下為正）作用下，使一小段厚度 d<i>x</i> 的樑平衡，得出兩個關係：</p>
      <div class="eq">${tex(String.raw`\frac{dV}{dx} = -w(x), \qquad \frac{dM}{dx} = V(x)`)}</div>
      <p>剪力圖的斜率是負的載重；彎矩圖的斜率是剪力。積分後：兩點之間 <i>M</i> 的變化量，等於兩點之間 <i>V</i> 圖下方的面積。</p>
      <p>在 ${UB.L} m 的樑上有 ${UB.w} kN/m 的載重：每個支承承受 ${f(UB.R, 0)} kN，並且</p>
      <div class="eq">${tex(String.raw`V = 12 - 4x, \qquad M = 12x - 2x^2`)}</div>
      <p>剪力沿直線下降，在跨度中點穿過零，所以彎矩在該處的斜率為零：這就是峰值，<i>wL</i>²/8 = ${f(UB.Mmax, 0)} kN·m。用面積檢驗：從 0 到 3 m 的 <i>V</i> 三角形是 ½(12)(3) = 18。均布載重產生拋物線形的彎矩圖。</p>`,
    cam: cam('udl', 2.4, { dist: 23 }), lit: 'udl', scene: 'udl', look: {},
    fig: "承受均布載重的樑與它的圖",
  },
  {
    kicker: '6.3', title: "懸臂樑", sub: "負彎矩，以及固定端",
    body: `
      <p class="lede"><b>懸臂樑</b>只在一端由固定支承（4.1）支撐。跳水板、陽臺與飛機的機翼都是懸臂樑。</p>
      <p>在 <i>x</i> 處切開這根 ${CB.L} m 的懸臂樑，保留<i>右</i>段：這樣牆的反力就不會出現。只有 ${CB.P} kN 的末端載重作用在它上面：</p>
      <div class="eq">${tex(String.raw`V = 5\ \text{kN}, \qquad M = -5(3 - x)\ \text{kN}\cdot\text{m}`)}</div>
      <p>彎矩全程為負：樑呈<b>上凸</b>，拉伸它的上緣。它在牆邊最大，為 ${f(-CB.MA, 0)} kN·m，這正是牆必須提供的力矩，而在自由端為零。</p>
      <p>這就是懸臂樑在根部最深的原因，也是機翼在與機身相接處最厚的原因。</p>`,
    cam: cam('cantilever', 2.4, { dist: 22 }), lit: 'cantilever', scene: 'cantilever', look: {},
    fig: "懸臂樑與它的圖",
  },
  {
    kicker: '6.4', title: "纜索", sub: "只有張力，所以形狀承擔載重",
    body: `
      <p class="lede">纜索不能承受剪力或彎矩。它會採取讓純張力能平衡載重的任何形狀。在沿跨度均勻分布的載重下，這個形狀是<b>拋物線</b>。</p>
      <p>在纜索的最低點切開：該處的張力是水平的，<i>T</i><sub>0</sub>。對半個跨度，對塔取力矩，得到</p>
      <div class="eq">${tex(String.raw`T_0 = \frac{wL^2}{8h}`)}</div>
      <p>張力的水平分量沿著整條纜索都相同；鉛直分量朝塔的方向增加，在塔處各承擔半個橋面。</p>
      ${tbl(['', 'value'], [["跨度 <i>L</i>，垂度 <i>h</i>", `${CL.L} m，${CL.h} m`], ["橋面載重 <i>w</i>", `${CL.w} kN/m`], ["<i>T</i><sub>0</sub> = 20(60²)/(8·6)", `${f(CL.T0, 0)} kN`], ["每個塔處的鉛直分量，<i>wL</i>/2", `${f(CL.V, 0)} kN`], ["<i>T</i><sub>max</sub> = √(1500² + 600²)", `${f(CL.Tmax)} kN`]])}
      <p>把垂度減半，水平拉力就加倍：拉得幾乎筆直的纜索需要極大的張力，如第 2 章的環所示。</p>`,
    cam: cam('cable', 2.4, { dist: 19 }), lit: 'cable', scene: 'cable', look: {},
    fig: "承載橋面的吊纜",
  },
];

export const PLATES = {
  cut: { text: "兩段，以及它們切面上的剪力與彎矩：大小相等、方向相反。",
    facts: s => { const x = M.cutX(M.T(s, 'cut'), M.RUN.cut, PB.L), v = M.pointVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`]]; } },
  diagram: { text: "剪力在集中載重處跳躍；彎矩在該處達到峰值。",
    facts: s => { const x = M.cutX(M.T(s, 'diagram'), M.RUN.diagram, PB.L, 0.02), v = M.pointVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`], ["最大 <i>M</i>", `${f(PB.Mmax, 0)} kN·m`]]; } },
  udl: { text: "直線的剪力與拋物線的彎矩，在剪力為零處達到峰值。",
    facts: s => { const x = M.cutX(M.T(s, 'udl'), M.RUN.udl, UB.L, 0.02), v = M.udlVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`], ["最大 <i>M</i>", `${f(UB.Mmax, 0)} kN·m`]]; } },
  cantilever: { text: "恆定的剪力；彎矩從末端往牆邊增大。",
    facts: s => { const x = M.cutX(M.T(s, 'cantilever'), M.RUN.cantilever, CB.L, 0.02), v = M.cantVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`]]; } },
  cable: { text: "主纜、吊索與橋面。水平拉力沿著纜索各處都相同。",
    facts: () => [["<i>T</i><sub>0</sub>", `${f(CL.T0, 0)} kN`], ["<i>T</i><sub>max</sub>", `${f(CL.Tmax)} kN`], ["塔處的角度", `${f(CL.ang)}°`]] },
};
