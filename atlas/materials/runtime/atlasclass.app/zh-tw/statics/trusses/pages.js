// Chapter 5 of Statics, page by page: structural analysis (simple trusses, the method of joints, zero-force members,
// the method of sections, frames and machines). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.SOL_A, B = M.SOL_B, PL = M.PLI;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -6, el: o.el ?? 8, dist: o.dist ?? 24 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const nm = k => k.replace(/(\d)/g, '<sub>$1</sub>');
const st = v => Math.abs(v) < 1e-9 ? '0' : v > 0 ? `${f(v, 2)} kN（拉）` : `${f(-v, 2)} kN（壓）`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "桁架", sub: "承載橋梁的三角形",
    body: `
      <p class="lede"><b>桁架</b>是由兩端互相連接的直桿件組成的骨架。它由三角形構成，除非有桿件伸長或縮短，否則形狀不會改變，所以輕巧而且非常堅固。</p>
      <p>靜力學用兩個假設來分析它：節點是無摩擦的銷，載重只作用在節點上。這樣每根桿件都是二力構件（4.3）：不是被拉，處於<b>拉力</b>（紅色），就是被推，處於<b>壓力</b>（藍色）。</p>
      <p>這座普拉特桁架跨度 ${M.SPAN} m，分成四個 ${M.PANEL} m 的節間，高 ${M.DEPTH} m，在每個內部橋面節點承受 ${M.CASE_A.L1} kN。由對稱性，每個支承承受 ${f(A.R0, 0)} kN。</p>
      <p>它有 <i>m</i> = ${M.MEMBERS.length} 根桿件與 <i>j</i> = ${Object.keys(M.JOINTS).length} 個節點。每個節點給出兩個方程式，而 <i>m</i> + 3 = 2<i>j</i>（${M.MEMBERS.length} + 3 = 16），所以所有桿件力與三個反力都能單靠靜力學求出：這個桁架是靜定的。</p>
      <p>下弦桿受拉，上弦桿受壓：桁架的作用就像一根很深的樑（第 6 章）。</p>`,
    cam: cam('truss', 1.4), lit: 'truss', scene: 'truss', look: {},
    fig: "承受橋面載重的普拉特桁架",
  },
  {
    kicker: '5.1', title: "節點法", sub: "一次一個銷",
    body: `
      <p class="lede">把一個節點分離出來。它的力交於銷上，所以它是一個質點（第 2 章）：兩個方程式，所以每個節點最多只能有兩個未知的桿件。從符合這個條件的地方開始。</p>
      <p>在 L<sub>0</sub>，支承向上推 ${f(M.J0.R, 0)} kN，有兩根桿件交會：45° 的端柱 L<sub>0</sub>U<sub>1</sub> 與下弦桿 L<sub>0</sub>L<sub>1</sub>。假設兩者都受拉（拉離銷）：</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ 30 + F_{L_0U_1}\sin 45^\circ = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ F_{L_0L_1} + F_{L_0U_1}\cos 45^\circ = 0`)}</div>
      <p>所以 <i>F</i><sub>L0U1</sub> = ${f(M.J0.L0U1, 2)} kN：為負，所以端柱受<b>壓</b>，${f(-M.J0.L0U1, 2)} kN。接著 <i>F</i><sub>L0L1</sub> = ${f(M.J0.L0L1, 0)} kN，受<b>拉</b>。</p>
      <p>換到只剩兩個未知數的節點，重複同樣的步驟。所有的力：</p>
      ${tbl(['member', 'force'], ['L0L1', 'L1L2', 'U1U2', 'L0U1', 'U1L1', 'U1L2', 'U2L2'].map(k => [nm(k), st(M.kN(A, k))]))}`,
    cam: cam('joints', 1.4, { dx: -0.8, dist: 9 }), lit: 'joints', scene: 'joints', look: {},
    fig: "節點 L₀ 與它的三個力",
  },
  {
    kicker: '5.2', title: "零力桿件", sub: "計算之前先找出它們",
    body: `
      <p class="lede">在某個載重下，有些桿件什麼力也不承受。有兩個規則可以靠觀察找出它們：</p>
      <p><b>1.</b>在沒有外加載重、只有兩根桿件且不共線的節點，兩根都是零力桿。</p>
      <p><b>2.</b>在沒有外加載重、有三根桿件的節點，若其中兩根共線，第三根是零力桿。</p>
      <p>在跨度中點放一個 ${M.CASE_B.L2} kN 的載重。在 L<sub>1</sub>，兩根弦桿共線且沒有外加力，所以鉛直桿 U<sub>1</sub>L<sub>1</sub> 的力為零（規則 2）。L<sub>3</sub> 也一樣，U<sub>2</sub> 也是，那裡的兩根上弦桿共線：${M.ZEROS_B.map(nm).join(', ')} 全都不承受力。</p>
      ${tbl(['member', 'force'], ['L0U1', 'U1U2', 'U1L2', 'L1L2', 'U1L1'].map(k => [nm(k), st(M.kN(B, k))]))}
      <p>它們並非無用：它們支撐弦桿以防挫曲，而且載重一移動，它們就承受力。在第一頁的橋面載重下，U<sub>1</sub>L<sub>1</sub> 承受 ${f(M.kN(A, 'U1L1'), 0)} kN。</p>`,
    cam: cam('zero', 1.4), lit: 'zero', scene: 'zero', look: {},
    fig: "一個載重下的零力桿件",
  },
  {
    kicker: '5.3', title: "截面法", sub: "切過去，取力矩",
    body: `
      <p class="lede">要求桁架深處某一根桿件的力，不必一個節點一個節點地走。讓切面通過那根桿件（最多再通過另外兩根），然後把任一部分當作剛體：三個方程式（第 4 章）。</p>
      <p>切過第二個節間。左半部承受 ${f(A.R0, 0)} kN 的反力與 L<sub>1</sub> 處的 ${M.CASE_A.L1} kN 載重。選擇力矩點，使三條未知力的作用線中有兩條在此相交：</p>
      <div class="eq">${tex(String.raw`\Sigma M_{L_2} = 0:\ \ -30(6) + 20(3) - F_{U_1U_2}(3) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma M_{U_1} = 0:\ \ -30(3) + F_{L_1L_2}(3) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ 30 - 20 - F_{U_1L_2}\sin 45^\circ = 0`)}</div>
      ${tbl(['member', 'force'], ['U1U2', 'L1L2', 'U1L2'].map(k => [nm(k), st(M.SEC[k])]))}
      <p>每個方程式都直接給出一個答案，與節點法得到的值相同。斜桿承擔這個節間的<b>剪力</b>，30 − 20 = 10 kN，所以它需要 10/sin 45° = ${f(M.SEC.U1L2, 2)} kN。</p>`,
    cam: cam('sections', 1.4, { dx: 0.6 }), lit: 'sections', scene: 'sections', look: {},
    fig: "在某一節間切開的桁架",
  },
  {
    kicker: '5.4', title: "構架與機械", sub: "有三個或更多受力點的構件",
    body: `
      <p class="lede"><b>構架</b>或<b>機械</b>至少含有一個在三個以上的點受力、或在兩端之間有載重的構件。它的構件不是二力構件，所以要把它拆開，對每一塊都套用三個方程式。</p>
      <p>構架靜止不動並承受載重；機械會動，把輸入的力轉變成不同的輸出力。鉗子就是一種機械。</p>
      <p>用 ${PL.F} N 的力捏住每個手柄，離銷 <i>a</i> = ${PL.a * 1000} mm。螺栓位在銷另一側 <i>b</i> = ${PL.b * 1000} mm 處。單獨取出其中一半，對銷取力矩：</p>
      <div class="eq">${tex(String.raw`\Sigma M_\text{pin} = 0:\ \ 100(0.15) - F_\text{grip}(0.03) = 0`)}</div>
      <p>所以夾力是 ${f(PL.grip, 0)} N，機械利益為 <i>a</i>/<i>b</i> = ${f(PL.MA, 0)}。對同一半取 ΣF<sub>y</sub> = 0，顯示銷承受 ${f(PL.pin, 0)} N，是手的力與螺栓的力之和。</p>
      <p>兩半之間在銷處與螺栓上的力，對各半來說大小相等、方向相反：在兩個自由體圖上都要這樣畫。</p>`,
    cam: cam('pliers', 1.6, { dist: 10 }), lit: 'pliers', scene: 'pliers', look: {},
    fig: "鉗子夾住螺栓",
  },
];

export const PLATES = {
  truss: { text: "每根桿件沿著它的長度承受一個拉力（紅色，拉）或一個推力（藍色，壓）。",
    facts: () => [["上弦桿 U<sub>1</sub>U<sub>2</sub>", st(M.kN(A, 'U1U2'))], ["下弦桿 L<sub>1</sub>L<sub>2</sub>", st(M.kN(A, 'L1L2'))], ["端柱 L<sub>0</sub>U<sub>1</sub>", st(M.kN(A, 'L0U1'))], ['reactions', `各 ${f(A.R0, 0)} kN`]] },
  joints: { text: "一個銷與作用在它上面的三個力：反力與兩根桿件的力，它們互相平衡。",
    facts: () => [['reaction', `${f(M.J0.R, 0)} kN`], ["L<sub>0</sub>U<sub>1</sub>", st(M.J0.L0U1)], ["L<sub>0</sub>L<sub>1</sub>", st(M.J0.L0L1)]] },
  zero: { text: "在跨度中點的一個載重下，三根鉛直桿不承受力。",
    facts: () => [['zero-force', M.ZEROS_B.map(nm).join(', ')], ["U<sub>1</sub>L<sub>2</sub>", st(M.kN(B, 'U1L2'))]] },
  sections: { text: "分離出來的左半部，在反力、一個載重與三根被切桿件的力作用下平衡。",
    facts: () => ['U1U2', 'L1L2', 'U1L2'].map(k => [nm(k), st(M.SEC[k])]) },
  pliers: { text: "每一半都是繞銷的槓桿：長柄上用小力，短鉗口處得到大力。",
    facts: () => [['hand', `${PL.F} N`], ['grip', `${f(PL.grip, 0)} N`], ['pin', `${f(PL.pin, 0)} N`], ['advantage', `${f(PL.MA, 0)}×`]] },
};
