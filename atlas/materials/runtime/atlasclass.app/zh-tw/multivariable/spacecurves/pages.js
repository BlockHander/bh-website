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
    kicker: "第2章", title: "空間曲線", sub: "在三維中移動的點",
    body: `
      <p class="lede">平面上的曲線需要兩個 <i>t</i> 的函數。空間中的曲線需要三個，每個座標一個，而微積分對每一個分別運作。</p>
      <p>圖中描出一條<b>螺旋線</b>，也就是彈簧或旋轉樓梯的形狀。它一邊繞圓，一邊以固定的速率上升，所以它在地面上的影子是圓，它的高度就像時鐘。</p>
      <p>這一章對空間曲線提出與運動有關的重要問題。它朝哪個方向前進？它有多長？它彎得多急？對於移動的物體：它的速度與加速度是什麼？</p>`,
    cam: cam('helix', [0, 0, 1.6], 135, 22, 19), lit: 'hCurve', look: {}, scene: 'helix',
    fig: "螺旋線與它的影子",
  },
  {
    kicker: '2.1', title: "向量值函數", sub: "三個座標，一個參數",
    body: `
      <p class="lede"><b>向量值函數</b>為每個 <i>t</i> 值給出一個向量。從原點畫出，這些向量的尖端描出一條<b>空間曲線</b>：</p>
      <div class="eq">${tex(String.raw`\mathbf r(t) = \langle 2\cos t,\ 2\sin t,\ t/4\rangle`)}</div>
      <p>光是前兩個分量就滿足 <i>x</i>² + <i>y</i>² = 4。所以每個點都落在以 <i>z</i> 軸為軸、半徑為 2 的圓柱面上，而地面上的影子就是那個圓。第三個分量穩定地上升，每圈上升 π/2 ≈ ${f(M.PITCH, 3)}。</p>
      <p><b>r</b>(<i>t</i>) 的極限、連續性、導數與積分，全都<b>逐個分量</b>進行：</p>
      <div class="eq">${tex(String.raw`\lim_{t\to a}\mathbf r(t) = \left\langle \lim_{t\to a} x(t),\ \lim_{t\to a} y(t),\ \lim_{t\to a} z(t)\right\rangle`)}</div>
      <p>所以只要三個分量都連續的地方，<b>r</b> 就連續。螺旋線對每個 <i>t</i> 都連續。</p>`,
    cam: cam('helix', [0, 0, 1.6], 145, 18, 18), lit: 'hShadow', look: {}, scene: 'helix',
    fig: "r(t) = ⟨2 cos t, 2 sin t, t/4⟩",
  },
  {
    kicker: '2.2', title: "導數與切線", sub: "割線向量的極限",
    body: `
      <p class="lede">導數是割線向量的極限，也就是從 <b>r</b>(<i>t</i>) 到 <b>r</b>(<i>t</i> + <i>h</i>) 的弦除以 <i>h</i>：</p>
      <div class="eq">${tex(String.raw`\mathbf r'(t) = \lim_{h\to0}\frac{\mathbf r(t+h) - \mathbf r(t)}{h} = \langle x'(t),\ y'(t),\ z'(t)\rangle`)}</div>
      <p>對螺旋線，<b>r</b>′(<i>t</i>) = ⟨−2 sin <i>t</i>, 2 cos <i>t</i>, 1/4⟩。在 <i>t</i> = π/3 時，點是 (1, √3, π/12)，<b>r</b>′ = ⟨−√3, 1, 1/4⟩。隨著 <i>h</i> 縮小而畫出的藍色割線，會擺到紅色的切向量上：</p>
      ${rows(["<i>h</i>", ...M.HS.map(String)], [["<i>x</i> 的部分", ...M.HS.map(h => f(M.secant(M.TS, h)[0], 3))]])}
      <p>極限是 −√3 ≈ −1.732。該點的<b>切線</b>沿著 <b>r</b>′：(1, √3, π/12) + <i>s</i>⟨−√3, 1, 1/4⟩。除以長度，得到<b>單位切向量</b> <b>T</b> = <b>r</b>′/|<b>r</b>′|。</p>
      <p>通常的規則仍然成立，但有兩種乘積要留意：(<b>u</b> · <b>v</b>)′ = <b>u</b>′ · <b>v</b> + <b>u</b> · <b>v</b>′，× 也是同樣的模式，並且要保持順序。</p>`,
    cam: cam('tangent', [0.5, 1, 1], 120, 22, 16), lit: 'tSecant', look: {}, scene: 'tangent',
    fig: "割線逼近 r′",
  },
  {
    kicker: '2.3', title: "弧長", sub: "把速率加總起來",
    body: `
      <p class="lede">在很短的時間 <i>dt</i> 內，點移動的距離是 |<b>r</b>′(<i>t</i>)| <i>dt</i>。把這些加起來，就得到曲線的<b>長度</b>：</p>
      <div class="eq">${tex(String.raw`L = \int_a^b |\mathbf r'(t)|\,dt = \int_a^b \sqrt{x'^2 + y'^2 + z'^2}\,dt`)}</div>
      <p>對螺旋線，速率從不改變：|<b>r</b>′| = √(4 sin² <i>t</i> + 4 cos² <i>t</i> + 1/16) = √65/4 ≈ ${f(M.SPEED, 4)}。所以一圈是</p>
      <div class="eq">${tex(String.raw`L = \int_0^{2\pi} \frac{\sqrt{65}}{4}\,dt = \frac{\pi\sqrt{65}}{2} \approx ${f(M.TURN, 3)}`)}</div>
      <p>這比影子的圓周 4π ≈ ${f(4 * Math.PI, 3)} 稍微多一點，因為曲線同時也在上升。紅色的弦從下方逼近這個長度：</p>
      ${rows(['chords', ...[3, 6, 12, 24].map(String)], [['total', ...[3, 6, 12, 24].map(n => f(M.chordLen(n), 3))]])}
      <p>沿著曲線量，得到<b>弧長參數</b> <i>s</i> = (√65/4)<i>t</i>。用 <i>s</i> 寫出的曲線，移動的速率是 1。</p>`,
    cam: cam('arc', [0, 0, 0.8], 140, 26, 16), lit: 'aChords', look: {}, scene: 'arc',
    fig: "弦，逼近一圈",
  },
  {
    kicker: '2.4', title: "曲率", sub: "曲線彎得多急",
    body: `
      <p class="lede"><b>曲率</b> κ 是單位切向量每沿曲線走一單位距離轉得多快。直線的 κ = 0，半徑為 <i>ρ</i> 的圓的 κ = 1/<i>ρ</i>：</p>
      <div class="eq">${tex(String.raw`\kappa = \left|\frac{d\mathbf T}{ds}\right| = \frac{|\mathbf r'(t) \times \mathbf r''(t)|}{|\mathbf r'(t)|^3}`)}</div>
      <p>對螺旋線，<b>r</b>″ = ⟨−2 cos <i>t</i>, −2 sin <i>t</i>, 0⟩，公式給出一個常數：</p>
      <div class="eq">${tex(String.raw`\kappa = \frac{a}{a^2 + b^2} = \frac{2}{4 + \frac1{16}} = \frac{32}{65} \approx ${f(M.KAPPA, 4)}`)}</div>
      <p>這比它半徑為 2 的影子的 1/2 稍微小一點。上升使曲線變得比較直。</p>
      <p>藍色的<b>密切圓</b>（「親吻」圓）的半徑是 1/κ = 65/32 ≈ ${f(M.RHO, 3)}，它是在該點最貼合曲線的圓。對圖形 <i>y</i> = <i>f</i>(<i>x</i>)，κ = |<i>f</i>″|/(1 + <i>f</i>′²)<sup>3/2</sup>。拋物線 <i>y</i> = <i>x</i>² 在頂點的 κ = 2，隨著拋物線變直，曲率逐漸減小趨近 0。</p>`,
    cam: cam('curv', [0, 0, 1.6], 135, 18, 19), lit: 'kCircle', look: {}, scene: 'curv',
    fig: "最貼合的圓",
  },
  {
    kicker: '2.5', title: "移動的標架", sub: "T、N 與 B",
    body: `
      <p class="lede">在每個點上，有三個互相垂直的單位向量隨著曲線一起移動：</p>
      <div class="eq">${tex(String.raw`\mathbf T = \frac{\mathbf r'}{|\mathbf r'|},\qquad \mathbf N = \frac{\mathbf T'}{|\mathbf T'|},\qquad \mathbf B = \mathbf T \times \mathbf N`)}</div>
      <p><b>T</b> 指向曲線前進的方向。<b>N</b> 指向它轉彎的方向，朝向密切圓的圓心。<b>B</b> 是<b>副法向量</b>，垂直於曲線彎曲所在的平面。</p>
      <p>對螺旋線，<b>N</b> = ⟨−cos <i>t</i>, −sin <i>t</i>, 0⟩ 永遠與地面平行，筆直指向軸心。副法向量是 ⟨sin <i>t</i>, −cos <i>t</i>, 8⟩/√65，它與鉛直方向保持 ${f(Math.acos(8 / Math.sqrt(65)) * 180 / Math.PI, 1)}° 的傾斜，並隨著螺旋線一起轉動。</p>
      <p><b>B</b> 轉得多快，度量的是<b>撓率</b>，也就是脫離平面的扭轉。平面曲線的撓率為零。螺旋線有固定的撓率 4/65。</p>`,
    cam: cam('frame', [0, 0, 1.6], 150, 20, 17), lit: 'fN', look: {}, scene: 'frame',
    fig: "T、N 與 B 沿著螺旋線移動",
  },
  {
    kicker: '2.6', title: "空間中的運動", sub: "速度與加速度",
    body: `
      <p class="lede">對移動的物體，<b>r</b>′ 是<b>速度</b> <b>v</b>，|<b>v</b>| 是<b>速率</b>，<b>v</b>′ 是<b>加速度</b> <b>a</b>。反過來，對加速度積分，再用起始值。</p>
      <p>一顆球以 <b>v</b>(0) = ⟨3, 2, 8⟩ m/s 離開地面，重力給出 <b>a</b> = ⟨0, 0, −9.8⟩ m/s²。從 <b>r</b>(0) = <b>0</b> 開始積分兩次：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf v(t) &= \langle 3,\ 2,\ 8 - 9.8t\rangle \\ \mathbf r(t) &= \langle 3t,\ 2t,\ 8t - 4.9t^2\rangle \end{aligned}`)}</div>
      <p>它在 <i>z</i>′ = 0 時達到最高，在 <i>t</i> = 8/9.8 ≈ ${f(M.TTOP, 3)} s，高度為 ${f(M.ZTOP, 3)} m。它在 <i>t</i> = 16/9.8 ≈ ${f(M.TLAND, 3)} s 落地，沿著地面離發射點 ${f(M.RANGE, 2)} m。</p>
      <p>加速度分成沿著路徑的部分與橫越路徑的部分，<b>a</b> = <i>a</i><sub>T</sub><b>T</b> + <i>a</i><sub>N</sub><b>N</b>：</p>
      <div class="eq">${tex(String.raw`a_T = \frac{\mathbf v \cdot \mathbf a}{|\mathbf v|}, \qquad a_N = \frac{|\mathbf v \times \mathbf a|}{|\mathbf v|} = \kappa|\mathbf v|^2`)}</div>
      <p>在發射時 <i>a</i><sub>T</sub> ≈ ${f(M.aT(0), 2)} m/s²，所以球正在減速。在最高點 <i>a</i><sub>T</sub> = 0，全部的 9.8 m/s² 都用來使路徑轉彎。</p>`,
    cam: cam('motion', [2.4, 1.6, 1.5], 38, 14, 18), lit: 'mAcc', look: {}, scene: 'motion',
    fig: "空間中的拋體",
  },
];

export const PLATES = {
  hCurve: { text: "螺旋線 r(t) = ⟨2 cos t, 2 sin t, t/4⟩，0 ≤ t ≤ 4π：繞 z 軸兩圈，每圈上升 π/2。", facts: s => [['t', f(s.helix)], ['r(t)', v3(M.R(s.helix))]] },
  hShadow: { text: "把每個點投到地面上，螺旋線就變成圓 x² + y² = 4。它忽略的高度是 t/4。", facts: s => [['shadow', `(${f(M.R(s.helix)[0])}, ${f(M.R(s.helix)[1])}, 0)`], ["損失的高度", f(M.R(s.helix)[2])]] },
  hPoint: { text: "位置向量 r(t) 尖端的點，從原點畫出。", facts: s => [['|r(t)|', f(M.len(M.R(s.helix)), 3)], ['speed', `√65/4 ≈ ${f(M.SPEED, 3)}`]] },
  tCurve: { text: "螺旋線，以及 t = π/3 的點：(2 cos π/3, 2 sin π/3, π/12) = (1, √3, π/12)。", facts: () => [['r(π/3)', v3(M.R(M.TS), 3)]] },
  tSecant: { text: "通往 r(t + h) 的弦，除以 h。隨著 h 縮小，它擺到切線上，它的長度逼近速率。", facts: s => [['h', `${s.tangent}`], ['secant', v3(M.secant(M.TS, s.tangent), 3)], ['length', f(M.len(M.secant(M.TS, s.tangent)), 3)]] },
  tDeriv: { text: "導數 r′(π/3) = ⟨−√3, 1, 1/4⟩，從該點畫出，以及穿過它的切線。", facts: () => [['r′(π/3)', v3(M.R1(M.TS), 3)], ['|r′|', f(M.SPEED, 4)], ['T', v3(M.Tv(M.TS), 3)]] },
  aCurve: { text: "螺旋線的一圈，0 ≤ t ≤ 2π。它的速率是常數，所以長度 = 速率 × 時間。", facts: () => [['length', `π√65/2 ≈ ${f(M.TURN, 4)}`], ["影子的圓", `4π ≈ ${f(4 * Math.PI, 4)}`]] },
  aChords: { text: "在 t 等間隔的點之間的直線弦。每一條都比它所截的弧短，所以總和從下方上升到長度。", facts: s => [['chords', `${s.arc}`], ['total', f(M.chordLen(s.arc), 4)], ["短少了", f(M.TURN - M.chordLen(s.arc), 4)]] },
  kCurve: { text: "螺旋線上的每個點都和其他每個點一樣，所以它的曲率處處相同。", facts: () => [['κ', `32/65 ≈ ${f(M.KAPPA, 4)}`], ["影子圓的 κ", '1/2']] },
  kCircle: { text: "密切圓位於 T 與 N 所在的平面上，半徑為 1/κ，圓心沿著 N 方向距離 1/κ。它在該點與曲線的位置、方向與彎曲程度都吻合。", facts: s => [['radius', f(M.RHO, 4)], ['center', v3(M.add(M.R(s.curv), M.mul(M.RHO, M.Nv(s.curv))))]] },
  kPoint: { text: "圓與曲線相切的點。它的圓心剛好在 z 軸之外，超過軸 65/32 − 2 = 1/32。", facts: s => [['r(t)', v3(M.R(s.curv))]] },
  fCurve: { text: "螺旋線，標架畫在點現在所在的位置。", facts: s => [['t', f(s.frame)]] },
  fT: { text: "單位切向量 T = r′/|r′|。它處處以相同的角度上升：它的 z 部分永遠是 1/√65 ≈ 0.124。", facts: s => [['T', v3(M.Tv(s.frame), 3)]] },
  fN: { text: "主法向量 N = T′/|T′|，朝向曲率中心。對螺旋線，它與地面平行，筆直指向軸心。", facts: s => [['N', v3(M.Nv(s.frame), 3)], ["T · N", '0']] },
  fB: { text: "副法向量 B = T × N，垂直於彎曲平面。對螺旋線，它在每個點傾斜的量都相同，並隨著它轉動。", facts: s => [['B', v3(M.Bv(s.frame), 3)], ["與鉛直方向的夾角", `${f(Math.acos(8 / Math.sqrt(65)) * 180 / Math.PI, 1)}°`]] },
  mPath: { text: "球的路徑，是沿 ⟨3, 2⟩ 方向穿過發射點的鉛直平面中的拋物線。它下方的淡線是它的影子。", facts: () => [['top', `在 ${f(M.TTOP, 3)} s 時為 ${f(M.ZTOP, 3)} m`], ['range', `${f(M.RANGE, 3)} m`]] },
  mBall: { text: "球在時間 t 的位置，以及它在地面上的影子，以 √13 ≈ 3.606 m/s 的穩定速率移動。", facts: s => [['t', `${f(s.motion)} s`], ['r', `${v3(M.P(s.motion))} m`]] },
  mVel: { text: "速度，與路徑相切，每 1 m/s 畫 0.25 m。只有它的 z 部分在改變。", facts: s => [['v', `${v3(M.PV(s.motion))} m/s`], ['speed', `${f(M.len(M.PV(s.motion)))} m/s`]] },
  mAcc: { text: "重力加速度，每一瞬間都是筆直向下的 9.8 m/s²，每 1 m/s² 畫 0.1 m。它沿著 v 的部分，在上升途中使球減速，在下降途中使球加速。", facts: s => [['a_T', `${f(M.aT(s.motion))} m/s²`], ['a_N', `${f(M.aN(s.motion))} m/s²`]] },
};
