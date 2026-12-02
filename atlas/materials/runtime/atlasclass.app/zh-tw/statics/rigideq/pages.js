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
    kicker: "第 4 章", title: "剛體的平衡", sub: "力與力矩都要平衡",
    body: `
      <p class="lede">質點只需要力平衡。真實的物體還可能轉動，所以還需要多一個條件：力矩也必須平衡。</p>
      <div class="eq">${tex(String.raw`\Sigma \mathbf F = \mathbf 0, \qquad \Sigma \mathbf M_O = \mathbf 0`)}</div>
      <p>在平面上，這是三個方程式：Σ<i>F</i><sub>x</sub> = 0、Σ<i>F</i><sub>y</sub> = 0，以及對你喜歡的任何一點 O，Σ<i>M</i><sub>O</sub> = 0。</p>
      <p>一個 ${M.BM.P} kN 的載重放在長 ${M.BM.L} m 的樑上，A 處是銷，B 處是滾動支承。對 A 取力矩，這樣 A 自己的未知數就消去了：</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ 6B_y - 12a = 0 \ \Rightarrow\ B_y = 2a`)}</div>
      <p>載重離 A ${M.A_TEXT} m 時，<i>B</i><sub>y</sub> = ${f(M.R_TEXT.By, 0)} kN，再由 Σ<i>F</i><sub>y</sub> = 0 得 <i>A</i><sub>y</sub> = ${f(M.R_TEXT.Ay, 0)} kN。像圖中那樣把載重滾動，離它較近的支承總是承受較多。</p>`,
    cam: cam('beam', 1.0, { dist: 19 }), lit: 'beam', scene: 'beam', look: {},
    fig: "沿著樑滾動的載重",
  },
  {
    kicker: '4.1', title: "支承與反力", sub: "支承以它能阻止運動的方式反推",
    body: `
      <p class="lede">支承在它阻止物體移動的每個方向上施加一個力，若阻止轉動則施加一個力矩。這些就是<b>反力</b>，也就是自由體圖的未知數。</p>
      ${tbl(['support', 'unknowns', "它能施加什麼"], M.SUPPORTS.map(s => [s.name, s.n, s.what]))}
      <p><b>滾動支承</b>只阻止朝向它表面的運動，所以只給出一個垂直於表面的力。<b>銷</b>阻止各個方向的滑動，但讓構件可以轉動：兩個力分量。<b>固定支承</b>連轉動也阻止，所以還多一個力矩。<b>纜索</b>或兩端為銷的連桿，沿著自己的直線拉。</p>
      <p>你畫未知數的方向並不重要：算出負值只是表示它朝相反方向作用。重要的是畫出支承能提供的每個反力，而且不畫它不能提供的。</p>`,
    cam: cam('supports', 1.3, { dx: -0.8, dist: 24 }), lit: 'supports', scene: 'supports', look: {},
    fig: "四種支承與它們的反力",
  },
  {
    kicker: '4.2', title: "在二維中求解", sub: "先畫自由體，再列三個方程式",
    body: `
      <p class="lede">步驟如下：把物體分離出來，用反力取代每個支承，分解每個載重，然後列出三個方程式，選擇能消去最多未知數的力矩點。</p>
      <p>這根樑在 ${SB.xP} m 處承受一個沿 3-4-5 斜率的 ${SB.P} kN 載重（<i>F</i><sub>x</sub> = ${f(SB.Px, 0)} kN，<i>F</i><sub>y</sub> = ${f(SB.Py, 0)} kN），並在最後 3 m 承受 ${SB.w} kN/m 的載重，等效為作用在 ${SB.xW} m 處的 ${f(SB.W, 0)} kN（3.6）。</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ 6B_y - 12(2) - 12(4.5) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ A_y + B_y - 12 - 12 = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ A_x - 9 = 0`)}</div>
      ${tbl(['reaction', 'value'], [["<i>B</i><sub>y</sub>", `向上 ${f(SB.By, 0)} kN`], ["<i>A</i><sub>y</sub>", `向上 ${f(SB.Ay, 0)} kN`], ["<i>A</i><sub>x</sub>", `向右 ${f(SB.Ax, 0)} kN`]])}
      <p>用第四個方程式檢查，對 B 取力矩：−11(6) + 12(4) + 12(1.5) = −66 + 48 + 18 = 0。力矩平衡。</p>`,
    cam: cam('solve', 1.3, { dist: 19 }), lit: 'solve', scene: 'solve', look: {},
    fig: "分離出來的樑與它的反力",
  },
  {
    kicker: '4.3', title: "二力構件", sub: "大小相等、方向相反、沿著構件",
    body: `
      <p class="lede">只在兩點受力、兩點之間沒有載重的構件是<b>二力構件</b>。要使它平衡，這兩個力必須大小相等、方向相反，並沿著通過這兩點的直線。</p>
      <p>所以它的方向不需要任何計算就已知，只剩一個未知數：大小。撐桿、連桿與桁架桿件都是二力構件。</p>
      <p>撐桿 CD 撐住一根長 ${BR.L} m 的托架樑，樑的末端承受 ${BR.P} kN。撐桿以 45° 傾斜，所以它沿那條線在 D 點推樑。對樑上的銷 A 取力矩：</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ F_{CD}\sin 45^\circ(2) - 6(3) = 0`)}</div>
      <p>得到 <i>F</i><sub>CD</sub> = ${f(BR.F, 2)} kN，受壓。撐桿承受的力超過載重的兩倍，因為它接在比載重更靠近牆的位置。</p>`,
    cam: cam('twoforce', 1.6, { dx: -0.3, dist: 16 }), lit: 'twoforce', scene: 'twoforce', look: {},
    fig: "由二力撐桿撐住的托架",
  },
  {
    kicker: '4.4', title: "三力構件", sub: "三個力交於一點",
    body: `
      <p class="lede">若物體恰在三個力的作用下平衡，這三個力的作用線必定都通過同一點（或全都平行）。否則第三個力對另外兩個力的交點就會有力矩。</p>
      <p>托架樑 AB 是三力構件：${BR.P} kN 的載重、D 點的撐桿力，以及 A 點的銷作用力。載重的作用線（<i>x</i> = 3 m）與撐桿的作用線（<i>y</i> = <i>x</i> − 2）相交於 K (${BR.K.map(v => f(v, 0)).join(', ')}) m。所以 A 點的銷作用力必須沿著 AK 方向，斜率為 1 比 3。</p>
      <p>方程式的結果也一致：在樑上，Σ<i>F</i><sub>x</sub> = 0 得 <i>A</i><sub>x</sub> = ${f(BR.Ax, 0)} kN，Σ<i>F</i><sub>y</sub> = 0 得 <i>A</i><sub>y</sub> = 6 − 9 = ${f(BR.Ay, 0)} kN。合力為 ${f(BR.A, 2)} kN，把 A 向內、向下拉，沿著通過 K 的 3 比 1 的直線。</p>
      <p>銷向下拉，是因為撐桿向上推的力比載重向下推的力更大。</p>`,
    cam: cam('threeforce', 1.8, { dx: -0.2, dist: 16 }), lit: 'threeforce', scene: 'threeforce', look: {},
    fig: "交於 K 的三條作用線",
  },
  {
    kicker: '4.5', title: "三維中的平衡", sub: "六個方程式",
    body: `
      <p class="lede">在空間中，ΣF = 0 與 ΣM = 0 各有三個方程式：一共六個。由更一般的支承（球窩接頭、軸頸軸承、鉸鏈）支撐的物體，可能需要全部六個。</p>
      <p>一塊 ${PT.a} m × ${PT.b} m 的板放在 A (0, 0)、B (${PT.a}, 0) 與 C (0, ${PT.b}) m 的柱上，並在 (${PT.x}, ${PT.y}) m 處承受 ${PT.P} kN。所有的力都是鉛直的，所以只有三個方程式有用：Σ<i>F</i><sub>z</sub>，以及對通過 A 的 <i>x</i> 軸與 <i>y</i> 軸取的力矩。</p>
      <div class="eq">${tex(String.raw`\Sigma M_x = 0:\ \ 3C_z - 30(1.2) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma M_y = 0:\ \ 30(2) - 4B_z = 0`)}</div>
      ${tbl(['column', 'reaction'], [['C', `${f(PT.C, 0)} kN`], ['B', `${f(PT.B, 0)} kN`], ['A', `${PT.P} − ${f(PT.B, 0)} − ${f(PT.C, 0)} = ${f(PT.A, 0)} kN`]])}
      <p>把載重移到 BC 線之外，<i>A</i><sub>z</sub> 就會算出負值：柱 A 必須把板往下拉，而只能推的柱無法阻止板傾倒。</p>`,
    cam: cam('plate', 1.4, { dx: -0.2, az: -30, el: 22, dist: 16 }), lit: 'plate', scene: 'plate', look: {},
    fig: "三根柱上的板",
  },
  {
    kicker: '4.6', title: "約束與靜定性", sub: "支承夠多，而且配置正確",
    body: `
      <p class="lede">三個方程式可以求出三個未知數。能否單靠靜力學求出反力，取決於反力有幾個，以及它們如何配置。</p>
      ${tbl(['beam', 'reactions', 'verdict'], M.DET.map(d => [d.name, d.r, d.verdict]))}
      <p><b>靜不定</b>：反力比方程式多。多出來的支承是<b>贅餘</b>支承；要求出它們分擔的份量，需要樑的勁度（材料力學），而不是靜力學。</p>
      <p><b>約束不當</b>：反力數量夠，但全都平行（或全都通過同一點），所以無法抵抗每一種運動。平面上的三個滾動支承給出三個鉛直力，卻沒有任何東西阻止樑往側面滾動，如圖中輕推一下所示。</p>
      <p>求解之前，先數未知數，並檢查它們的作用線能否抵抗兩個方向的滑動與轉動。</p>`,
    cam: cam('determinacy', 2.1, { dist: 18 }), lit: 'determinacy', scene: 'determinacy', look: {},
    fig: "三根樑，三種支承",
  },
];

export const PLATES = {
  beam: { text: "分離出來的樑：載重與兩個支承反力。它們的力與力矩都平衡。",
    facts: s => { const a = M.beamA(M.T(s, 'beam')), r = M.reactions(a); return [["載重位於", `${f(a, 2)} m`], ["<i>A</i><sub>y</sub>", `${f(r.Ay, 2)} kN`], ["<i>B</i><sub>y</sub>", `${f(r.By, 2)} kN`]]; } },
  supports: { text: "滾動支承、銷、固定支承與纜索，各附它能提供的反力。",
    facts: () => M.SUPPORTS.map(s => [s.name, `${s.n} unknown${s.n > 1 ? 's' : ''}`]) },
  solve: { text: "支承換成它們的反力：三個未知數，三個方程式。",
    facts: () => [["<i>A</i><sub>x</sub>", `${f(SB.Ax, 0)} kN`], ["<i>A</i><sub>y</sub>", `${f(SB.Ay, 0)} kN`], ["<i>B</i><sub>y</sub>", `${f(SB.By, 0)} kN`]] },
  twoforce: { text: "把撐桿拉出來：每個銷上各有一個力，大小相等方向相反，沿著 CD。",
    facts: () => [["<i>F</i><sub>CD</sub>", `${f(BR.F, 2)} kN（受壓）`], ['angle', '45°']] },
  threeforce: { text: "樑的三個力：載重、撐桿的推力與銷的拉力，全都通過 K。",
    facts: () => [['K', `(${BR.K.map(v => f(v, 0)).join(', ')}) m`], ["<i>A</i><sub>x</sub>, <i>A</i><sub>y</sub>", `${f(BR.Ax, 0)}, ${f(BR.Ay, 0)} kN`], ["|<i>F</i><sub>A</sub>|", `${f(BR.A, 2)} kN`]] },
  plate: { text: "一塊板，一個載重與三個柱反力，全都鉛直。",
    facts: () => [["<i>A</i><sub>z</sub>", `${f(PT.A, 0)} kN`], ["<i>B</i><sub>z</sub>", `${f(PT.B, 0)} kN`], ["<i>C</i><sub>z</sub>", `${f(PT.C, 0)} kN`]] },
  determinacy: { text: "三根樑：三個配置良好的反力、五個反力，以及三個全都平行的反力。",
    facts: () => M.DET.map(d => [d.name, `${d.r} reactions`]) },
};
