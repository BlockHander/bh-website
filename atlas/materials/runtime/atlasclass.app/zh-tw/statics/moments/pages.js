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
    kicker: "第 3 章", title: "力矩", sub: "力的轉動效應",
    body: `
      <p class="lede">力可以推著物體前進，也可以使它轉動。它使物體繞某點 O 轉動的傾向，就是它對 O 的<b>力矩</b>。</p>
      <div class="eq">${tex(String.raw`M_O = F\,d`)}</div>
      <p><i>d</i> 是<b>力臂</b>：從 O 到力的<i>作用線</i>的垂直距離，而不是到力作用點的距離。力矩的單位是 N·m，靜力學把逆時針視為正。</p>
      <p>在離螺栓 ${M.WR.r} m 的扳手上用 ${M.WR.F} N 的力拉，當力與手柄垂直時，得到 ${f(M.WR.M90, 0)} N·m。把力轉到與手柄成 30°，它的作用線就更靠近螺栓：<i>d</i> = ${M.WR.r} sin 30° = ${f(M.WR.r * 0.5, 3)} m，<i>M</i> = ${f(M.WR.F * M.WR.r * 0.5, 0)} N·m。</p>
      <p>作用線通過 O 的力，不論多大，對 O 完全沒有力矩。</p>`,
    cam: cam('wrench', 1.7, { dx: 0.2, dist: 14 }), lit: 'wrench', scene: 'wrench', look: {},
    fig: "扳手上的力與它的力臂",
  },
  {
    kicker: '3.1', title: "瓦里農定理", sub: "用分量求力矩",
    body: `
      <p class="lede">一個力對某點的力矩，等於它的各分量對該點的力矩之和。求 <i>d</i> 常常很難；求分量則很少如此。</p>
      <p>一個 ${VR.F} N 的力作用在托架上的 A 點，A 點在銷 O 右方 ${VR.x} m、上方 ${VR.y} m 處，沿 3-4-5 的斜率：<i>F</i><sub>x</sub> = ${f(VR.Fx, 0)} N，<i>F</i><sub>y</sub> = ${f(VR.Fy, 0)} N。</p>
      <div class="eq">${tex(String.raw`M_O = xF_y - yF_x`)}</div>
      ${tbl(['component', 'arm', 'moment'], [["<i>F</i><sub>y</sub> = 300 N 向上", `${VR.x} m`, `+${f(VR.MFy, 0)} N·m`], ["<i>F</i><sub>x</sub> = 400 N 向右", `${VR.y} m`, `${f(VR.MFx, 0)} N·m`], ["<b>總和</b>", '', `<b>+${f(VR.M, 0)} N·m</b>`]])}
      <p>向上的分量使托架逆時針轉，向右的分量使它順時針轉。總和是逆時針 ${f(VR.M, 0)} N·m，所以這個力自己的力臂必定是 ${f(VR.M, 0)}/${VR.F} = ${f(VR.d, 1)} m。</p>`,
    cam: cam('varignon', 1.4, { dx: -0.2, dist: 14 }), lit: 'varignon', scene: 'varignon', look: {},
    fig: "托架上的一個力與它的兩個分量",
  },
  {
    kicker: '3.2', title: "外積", sub: "三維中的 M = r × F",
    body: `
      <p class="lede">在 3D 中，力矩是向量：<b>M</b><sub>O</sub> = <b>r</b> × <b>F</b>，其中 <b>r</b> 從 O 指向力作用線上的任一點。依右手定則，它指向力使物體轉動所繞的軸。</p>
      <div class="eq">${tex(String.raw`\mathbf M_O = \begin{vmatrix}\mathbf i & \mathbf j & \mathbf k\\ r_x & r_y & r_z\\ F_x & F_y & F_z\end{vmatrix}`)}</div>
      <p>一個力 <b>F</b> = ${vec(CR.F)} N 作用在彎管的末端，<b>r</b> = (${CR.r.join(', ')}) m，從牆上的 O 點量起：</p>
      ${tbl(['', 'expansion', 'N·m'], [["<i>M</i><sub>x</sub>", "<i>r</i><sub>y</sub><i>F</i><sub>z</sub> − <i>r</i><sub>z</sub><i>F</i><sub>y</sub>", f(CR.M[0], 0)], ["<i>M</i><sub>y</sub>", "<i>r</i><sub>z</sub><i>F</i><sub>x</sub> − <i>r</i><sub>x</sub><i>F</i><sub>z</sub>", f(CR.M[1], 0)], ["<i>M</i><sub>z</sub>", "<i>r</i><sub>x</sub><i>F</i><sub>y</sub> − <i>r</i><sub>y</sub><i>F</i><sub>x</sub>", f(CR.M[2], 0)]])}
      <p>所以 <b>M</b><sub>O</sub> = {${CR.M.map(c => f(c, 0)).join(', ')}} N·m，大小為 ${f(CR.Mm)} N·m。牆必須抵抗這個力矩：它使管子繞 <i>x</i> 軸扭轉，並繞 <i>y</i> 與 <i>z</i> 軸彎曲。順序很重要：<b>F</b> × <b>r</b> 會得到相反的向量。</p>`,
    cam: cam('cross', 1.5, { az: -34, el: 16, dist: 14 }), lit: 'cross', scene: 'cross', look: {},
    fig: "彎管上的一個力與它的力矩 r × F",
  },
  {
    kicker: '3.3', title: "對軸的力矩", sub: "M_a = u · (r × F)",
    body: `
      <p class="lede">門只能繞它的鉸鏈線轉動。重要的不是對某一點的整個力矩，而是它沿該軸的分量。</p>
      <div class="eq">${tex(String.raw`M_a = \mathbf u_a\cdot(\mathbf r\times\mathbf F)`)}</div>
      <p>一個推力 <b>F</b> = ${vec(AX.F)} N 作用在門把上，位置 <b>r</b> = (${AX.r.join(', ')}) m，從下方鉸鏈量起；鉸鏈線是 <i>z</i> 軸，<b>u</b> = <b>k</b>。對鉸鏈點的完整力矩是 <b>r</b> × <b>F</b> = ${vec(AX.MO)} N·m，但只有它的 <i>z</i> 分量能使門轉動：</p>
      <div class="eq">${tex(String.raw`M_z = r_xF_y - r_yF_x = 0.9(-200) - 0(100) = -180\ \text{N}\cdot\text{m}`)}</div>
      <p>這就是推力橫過門的 <i>F</i><sub>y</sub> 分量，乘上門把到鉸鏈的 0.9 m。<i>F</i><sub>x</sub> 直指鉸鏈線，<i>F</i><sub>z</sub> 與它平行：兩者都不能使門轉動。<b>r</b> × <b>F</b> 的另外兩個分量只是對鉸鏈施加載荷。</p>`,
    cam: cam('axis', 1.8, { az: -40, el: 14, dist: 13 }), lit: 'axis', scene: 'axis', look: {},
    fig: "推門的力與它對鉸鏈的力矩",
  },
  {
    kicker: '3.4', title: "力偶", sub: "純粹的轉動效應",
    body: `
      <p class="lede"><b>力偶</b>是兩個大小相等、方向相反、作用線平行且相距 <i>d</i> 的力。它們相加為零力，所以力偶不能使物體平移；只能使它轉動。</p>
      <div class="eq">${tex(String.raw`M = F\,d`)}</div>
      <p>兩隻手各用 ${M.CPL.F} N、方向相反地推一個直徑 ${M.CPL.D} m 的方向盤：<i>M</i> = ${M.CPL.F} × ${M.CPL.D} = ${f(M.CPL.M)} N·m。</p>
      <p>對任何一點取力矩，答案都一樣：力偶的力矩與你在哪裡量無關。它是<b>自由向量</b>。圖中雙手繞著輪緣轉了一整圈，力矩始終不變。</p>
      <p>因此力偶可以移到物體上的任何位置而不改變它的效果，下一頁就會用到這一點。</p>`,
    cam: cam('couple', 1.6), lit: 'couple', scene: 'couple', look: {},
    fig: "方向盤上的兩隻手：一個力偶",
  },
  {
    kicker: '3.5', title: "等效力系", sub: "許多力，一個合力",
    body: `
      <p class="lede">作用在物體上的任何一組力，都可以用在點 O 的一個力 <b>F</b><sub>R</sub> 加上一個力偶 <b>M</b><sub>O</sub> 取代，而不改變物體所感受到的效果：</p>
      <div class="eq">${tex(String.raw`F_R = \Sigma F, \qquad M_O = \Sigma M_O`)}</div>
      ${tbl(['load', 'at', "對 O 的力矩"], [...EQ.loads.map(l => [`${f(Math.abs(l.P), 0)} kN ${l.P < 0 ? 'down' : 'up'}`, `${l.x} m`, `${f(l.x * l.P)} kN·m`]), ["<b>總和</b>", '', `<b>${f(EQ.MO)} kN·m</b>`]])}
      <p>所以 <i>F</i><sub>R</sub> = −4 − 6 + 2 = ${f(EQ.FR, 0)} kN（向下 ${f(-EQ.FR, 0)} kN），<i>M</i><sub>O</sub> = ${f(EQ.MO, 0)} kN·m（順時針）。</p>
      <p>對於平行力，力偶可以省去：沿樑滑動 <b>F</b><sub>R</sub>，直到它自己對 O 的力矩等於 <i>M</i><sub>O</sub>。這發生在離 O <i>d</i> = ${f(-EQ.MO, 0)}/${f(-EQ.FR, 0)} = ${f(EQ.d, 3)} m 處。在那裡的一個 ${f(-EQ.FR, 0)} kN 的力，作用效果和這三個載重完全一樣。</p>`,
    cam: cam('equiv', 1.3, { dist: 17 }), lit: 'equiv', scene: 'equiv', look: {},
    fig: "三個載重簡化成一個力",
  },
  {
    kicker: '3.6', title: "分布載重", sub: "面積與形心",
    body: `
      <p class="lede">屋頂上的雪、水壩上的水、樓板自己的重量：沿著樑分布的載重，用單位為 kN/m 的強度 <i>w</i>(<i>x</i>) 來描述。</p>
      <p>它的合力就是總載重，也就是載重曲線下的<b>面積</b>，並且通過該面積的<b>形心</b>作用：</p>
      <div class="eq">${tex(String.raw`F_R = \int_0^L w\,dx, \qquad \bar x = \frac{\int_0^L x\,w\,dx}{\int_0^L w\,dx}`)}</div>
      <p>這個載重在 ${DL.L} m 長的樑上，從零增加到 <i>w</i><sub>0</sub> = ${DL.w0} kN/m：一個三角形。它的面積是 ½(${DL.w0})(${DL.L}) = ${f(DL.F)} kN，而三角形的形心位於朝高端三分之二的位置，即 ${f(DL.xbar, 0)} m 處。</p>
      <p>求支承反力時，這一個 ${f(DL.F)} kN 的力就是你所需要的一切。（至於樑內部的情形，第 6 章會讓載重保持分布的狀態。）</p>`,
    cam: cam('distributed', 1.4, { dist: 15 }), lit: 'distributed', scene: 'distributed', look: {},
    fig: "三角形載重與它的合力",
  },
];

export const PLATES = {
  wrench: { text: "力臂是垂直於力的作用線量的。隨著力轉向手柄，力臂與力矩都縮小。",
    facts: s => { const w = M.wrenchAt(M.T(s, 'wrench')); return [['force', `${M.WR.F} N`], ["與手柄的夾角", `${f(w.th, 0)}°`], ["力臂 <i>d</i>", `${f(w.d, 3)} m`], ["<i>M</i><sub>O</sub>", `${f(w.M)} N·m`]]; } },
  varignon: { text: "這個力與它的兩個分量。每個分量的力臂就是 A 的一個座標。",
    facts: () => [["<i>xF</i><sub>y</sub>", `${f(VR.MFy, 0)} N·m`], ["−<i>yF</i><sub>x</sub>", `${f(VR.MFx, 0)} N·m`], ["<i>M</i><sub>O</sub>", `${f(VR.M, 0)} N·m`]] },
  cross: { text: "力矩向量垂直於 r 與 F，沿著力使管子轉動所繞的軸。",
    facts: () => [["<b>r</b>", `(${CR.r.join(', ')}) m`], ["<b>F</b>", `${vec(CR.F)} N`], ["<b>M</b><sub>O</sub>", `${vec(CR.M)} N·m`], ["|<b>M</b><sub>O</sub>|", `${f(CR.Mm)} N·m`]] },
  axis: { text: "只有推力中橫過門、離鉸鏈線有一段距離的那部分，才能使門轉動。",
    facts: () => [["<b>r</b> × <b>F</b>", `${vec(AX.MO)} N·m`], ["對鉸鏈線", `${f(AX.Ma, 0)} N·m`]] },
  couple: { text: "大小相等、方向相反、作用線平行的力。不論手在哪裡，力矩都是 F 乘上兩者之間的距離。",
    facts: () => [["每隻手", `${M.CPL.F} N`], ["<i>d</i>", `${M.CPL.D} m`], ["<i>M</i>", `${f(M.CPL.M)} N·m`]] },
  equiv: { text: "三個載重，一個合力：總力相同，對 O 的力矩也相同。",
    facts: () => [["<i>F</i><sub>R</sub>", `向下 ${f(-EQ.FR, 0)} kN`], ["<i>M</i><sub>O</sub>", `${f(EQ.MO, 0)} kN·m`], ["作用於", `${f(EQ.d, 3)} m`]] },
  distributed: { text: "沿著樑分布的載重。它的合力是它下方的面積，通過該面積的形心。",
    facts: () => [["<i>w</i><sub>0</sub>", `${DL.w0} kN/m`], ["<i>F</i><sub>R</sub> = ½<i>w</i><sub>0</sub><i>L</i>", `${f(DL.F)} kN`], ["<i>x̄</i> = ⅔<i>L</i>", `${f(DL.xbar, 0)} m`]] },
};
