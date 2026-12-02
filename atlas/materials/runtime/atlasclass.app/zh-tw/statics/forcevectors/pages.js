// Chapter 1 of Statics, page by page: force vectors (after the order of a first engineering-mechanics course:
// scalars and vectors, the parallelogram law, components, Cartesian vectors, position vectors, the dot product).
// Text on the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.PAR, C = M.CMP, CA = M.CART, PL = M.POLE, D = M.DOT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 13 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 1 章", title: "力的向量", sub: "什麼是力，以及力如何相加",
    body: `
      <p class="lede"><b>靜力學</b>研究不加速的物體：橋梁、起重機、架子、骨骼。其中每個問題都歸結為一個要求：作用在物體上的力必須平衡。</p>
      <p>所以首先要問，力是什麼。力是一個<b>向量</b>：它有<b>大小</b>（多用力，單位是牛頓）、<b>方向</b>（一個角度，或它沿著作用的直線）以及<b>作用點</b>（它作用在物體上的位置）。</p>
      <p>純量，如質量或長度，只有大小。兩個純量像數字一樣相加；兩個力則不然。300 N 的拉力與 400 N 的拉力，加起來可以是 100 N 到 700 N 之間的任何值，取決於它們之間的夾角。</p>
      <p>圖中有一個 ${M.EYE.F} N 的力拉著眼環螺栓，它的方向從 ${M.EYE.a0}° 擺動到 ${M.EYE.a1}°，從 <i>x</i> 軸逆時針量起。大小始終不變；變的是它對螺栓的效果。</p>`,
    cam: cam('eyebolt', 1.3), lit: 'eyebolt', scene: 'eyebolt', look: {},
    fig: "眼環螺栓上的一個力",
  },
  {
    kicker: '1.1', title: "平行四邊形法則", sub: "兩個力相加",
    body: `
      <p class="lede">作用在同一點的兩個力，相加後是它們所張平行四邊形的對角線。這條對角線就是<b>合力</b> <b>F</b><sub>R</sub>。</p>
      <p>平行四邊形的一半是三角形：把 <b>F</b><sub>2</sub> 平移，使它的尾端接在 <b>F</b><sub>1</sub> 的箭頭上（首尾相接），<b>F</b><sub>R</sub> 就從第一個力的尾端指向最後一個力的箭頭。接著用三角形的兩個定律得到答案：</p>
      <div class="eq">${tex(String.raw`F_R^2 = F_1^2 + F_2^2 - 2F_1F_2\cos\phi`)}</div>
      <div class="eq">${tex(String.raw`\frac{F_2}{\sin\alpha} = \frac{F_R}{\sin\phi}`)}</div>
      <p>其中 φ 是三角形中兩邊的夾角，此處為 180° − ${P.between}° = ${P.inner}°。</p>
      ${tbl(['', 'magnitude', 'direction'], [["<b>F</b><sub>1</sub>", `${P.F1} N`, `${P.a1}°`], ["<b>F</b><sub>2</sub>", `${P.F2} N`, `${P.a2}°`], ["<b>F</b><sub>R</sub>", `${f(P.R)} N`, `${f(P.aR)}°`]])}
      <p>由正弦定律，<b>F</b><sub>R</sub> 比 <b>F</b><sub>1</sub> 多轉 ${f(P.alpha)}°，所以在 ${P.a1}° + ${f(P.alpha)}° = ${f(P.aR)}°。注意 ${f(P.R)} N 小於 ${P.F1} + ${P.F2} = ${P.F1 + P.F2} N：成一角度的力會部分互相抵銷。</p>`,
    cam: cam('parallelogram', 1.5, { dx: -0.4 }), lit: 'parallelogram', scene: 'parallelogram', look: {},
    fig: "平行四邊形法則",
  },
  {
    kicker: '1.2', title: "直角分量", sub: "一個力變成兩個力",
    body: `
      <p class="lede">平面上的任何力，都可以用兩個互相垂直的<b>分量</b>取代，它們相加後又回到原來的力：<b>F</b> = <i>F</i><sub>x</sub><b>i</b> + <i>F</i><sub>y</sub><b>j</b>。</p>
      <p>設與 <i>x</i> 軸的夾角為 θ，則 <i>F</i><sub>x</sub> = <i>F</i> cos θ，<i>F</i><sub>y</sub> = <i>F</i> sin θ。圖上常常給的是斜率三角形而不是角度，這時不需要三角函數：每個分量就是力乘上它那一邊與斜邊的比。</p>
      <p>這個 ${C.F} N 的力沿著 ${C.rise}-${C.run}-${C.hyp} 的斜率：</p>
      <div class="eq">${tex(String.raw`F_x = 500\left(\tfrac{4}{5}\right) = 400\ \text{N}, \quad F_y = 500\left(\tfrac{3}{5}\right) = 300\ \text{N}`)}</div>
      <p>檢查：√(${f(C.Fx, 0)}² + ${f(C.Fy, 0)}²) = ${f(Math.hypot(C.Fx, C.Fy), 0)} N，角度是 tan⁻¹(3/4) = ${f(C.a, 2)}°。</p>
      <p>分量的正負號表示它的方向：向左的力，其 <i>F</i><sub>x</sub> 為負。把正負號記在數字裡，而不是記在一張你會忘記的圖上。</p>`,
    cam: cam('components', 1.3, { dx: -0.2 }), lit: 'components', scene: 'components', look: {},
    fig: "一個 500 N 的力與它的分量",
  },
  {
    kicker: '1.3', title: "多個力相加", sub: "把分量加起來",
    body: `
      <p class="lede">對三個以上的力，平行四邊形就太繁瑣了。把每個力分解成分量，把 <i>x</i> 分量相加，把 <i>y</i> 分量相加，再合成一個合力。</p>
      ${tbl(['force', "<i>F</i><sub>x</sub> (N)", "<i>F</i><sub>y</sub> (N)"], [
        ...M.SUM.map(s => [`${s.name} = ${s.F} N`, f(s.x), f(s.y)]),
        ["<b>總和</b>", `<b>${f(M.SUMX)}</b>`, `<b>${f(M.SUMY)}</b>`]])}
      <p><b>F</b><sub>3</sub> 沿著 12-5-13 的斜率指向右下方，所以它的分量是 260(12/13) = 240 N 與 −260(5/13) = −100 N。</p>
      <div class="eq">${tex(String.raw`F_R = \sqrt{(\Sigma F_x)^2 + (\Sigma F_y)^2}, \quad \theta = \tan^{-1}\frac{\Sigma F_y}{\Sigma F_x}`)}</div>
      <p>所以 <i>F</i><sub>R</sub> = ${f(M.SUMR)} N，在 <i>x</i> 軸上方 ${f(M.SUMA)}°。圖中各力首尾相接，紅色的合力封閉多邊形：答案相同，只是畫出來。</p>`,
    cam: cam('sum', 1.4, { dx: -0.2 }), lit: 'sum', scene: 'sum', look: {},
    fig: "首尾相接相加的三個力",
  },
  {
    kicker: '1.4', title: "3D 直角座標向量", sub: "三個分量與三個角",
    body: `
      <p class="lede">在空間中，力有三個分量，<b>F</b> = <i>F</i><sub>x</sub><b>i</b> + <i>F</i><sub>y</sub><b>j</b> + <i>F</i><sub>z</sub><b>k</b>，它們是一個方盒的三條邊，而盒子的對角線就是這個力。</p>
      <p>它的方向由它與 +<i>x</i>、+<i>y</i>、+<i>z</i> 軸所成的<b>座標方向角</b> α、β、γ 給出。它們的餘弦是單位向量 <b>u</b> = <b>F</b>/<i>F</i> 的各分量，所以三者互相牽制：</p>
      <div class="eq">${tex(String.raw`\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1`)}</div>
      <p>這個 ${CA.F} N 的力，α = ${CA.alpha}°，β = ${CA.beta}°。於是 cos²γ = 1 − 0.25 − 0.5 = 0.25，所以 cos γ = ±0.5；它指向上方，因此 γ = ${f(CA.gamma, 0)}°。</p>
      ${tbl(['component', 'value'], [["<i>F</i><sub>x</sub> = <i>F</i> cos α", `${f(CA.Fx)} N`], ["<i>F</i><sub>y</sub> = <i>F</i> cos β", `${f(CA.Fy)} N`], ["<i>F</i><sub>z</sub> = <i>F</i> cos γ", `${f(CA.Fz)} N`]])}
      <p>靜力學把 <i>z</i> 軸畫成向上，如圖所示。3D 力的相加與 1.3 完全一樣，只是多一欄。</p>`,
    cam: cam('cartesian', 1.0, { az: -32, el: 18, dist: 11 }), lit: 'cartesian', scene: 'cartesian', look: {},
    fig: "一個 900 N 的力與它的分量方盒",
  },
  {
    kicker: '1.5', title: "沿著一條線的力", sub: "位置向量與 F = F u",
    body: `
      <p class="lede">纜索與撐桿沿著自身的長度拉。當圖上給的是兩個點而不是角度時，就把力寫成大小乘上沿該直線的單位向量。</p>
      <p>一條拉線從 ${PL.A[2]} m 高的桿頂 A (${PL.A.join(', ')}) m 拉到錨點 B (${PL.B.join(', ')}) m，拉力為 ${f(PL.F / 1000)} kN。從 A 到 B 的<b>位置向量</b>是終點減起點：</p>
      <div class="eq">${tex(String.raw`\mathbf r_{AB} = \{4\,\mathbf i + 4\,\mathbf j - 7\,\mathbf k\}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`r_{AB} = \sqrt{4^2+4^2+7^2} = 9\ \text{m}`)}</div>
      <p>除以長度得到單位向量，再乘上力：</p>
      <div class="eq">${tex(String.raw`\mathbf F = 1800\left(\tfrac{4}{9}\mathbf i + \tfrac{4}{9}\mathbf j - \tfrac{7}{9}\mathbf k\right)\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\mathbf F = \{800\,\mathbf i + 800\,\mathbf j - 1400\,\mathbf k\}\ \text{N}`)}</div>
      <p>纜索把桿頂拉向錨點：向外、向側面、向下。向下的 ${f(-PL.Fv[2], 0)} N 分力，就是有拉線的桿子需要穩固基礎的原因。</p>`,
    cam: cam('cable', 1.4, { az: -30, el: 12, dist: 12 }), lit: 'cable', scene: 'cable', look: {},
    fig: "從桿到錨點的拉線",
  },
  {
    kicker: '1.6', title: "內積", sub: "一個力有多少沿著某條線作用",
    body: `
      <p class="lede">兩個向量的<b>內積</b>（點積），<b>A</b> · <b>B</b> = <i>A</i><sub>x</sub><i>B</i><sub>x</sub> + <i>A</i><sub>y</sub><i>B</i><sub>y</sub> + <i>A</i><sub>z</sub><i>B</i><sub>z</sub> = <i>AB</i> cos θ，提供靜力學需要的兩樣東西：兩條直線之間的夾角，以及力沿某條線的分量。</p>
      <p>力 <b>F</b> = {${D.F.map(c => f(c, 0)).join(', ')}} N 作用在沿 (${D.u.join(', ')}) 方向的管子上，所以它的單位向量是 <b>u</b> = (2/7, 3/7, 6/7)。沿管子的分量：</p>
      <div class="eq">${tex(String.raw`F_\parallel = \mathbf F\cdot\mathbf u = \tfrac{300(2) - 200(3) + 600(6)}{7}`)}</div>
      <div class="eq">${tex(String.raw`F_\parallel = \tfrac{3600}{7} = 514.3\ \text{N}`)}</div>
      <p>力的大小是 √(300² + 200² + 600²) = ${f(D.Fm, 0)} N，所以力與管子的夾角是 cos⁻¹(${f(D.par)}/${f(D.Fm, 0)}) = ${f(D.theta)}°，橫向的分量是 √(${f(D.Fm, 0)}² − ${f(D.par)}²) = ${f(D.perp)} N。</p>
      <p>沿管子的分量把管子沿長度方向拉；橫向的分量把它彎曲。第 3 章用同樣的乘積求對軸的力矩。</p>`,
    cam: cam('dot', 2.0, { dx: -0.2, az: -26, el: 14, dist: 11 }), lit: 'dot', scene: 'dot', look: {},
    fig: "投影到管子上的力",
  },
];

export const PLATES = {
  eyebolt: { text: `一個力，要知道三件事：${M.EYE.F} N、它與 <i>x</i> 軸的夾角，以及它作用的眼環螺栓。這裡只有角度會變。`,
    facts: s => { const a = M.eyeAt(M.T(s, 'eyebolt')), [x, y] = M.polar(M.EYE.F, a); return [['magnitude', `${M.EYE.F} N`], ['direction', `${f(a)}°`], ["<i>F</i><sub>x</sub>", `${f(x)} N`], ["<i>F</i><sub>y</sub>", `${f(y)} N`]]; } },
  parallelogram: { text: "作用在同一點的兩個力與它們的合力：它們所張平行四邊形的對角線，或首尾相接三角形的第三邊。",
    facts: () => [["<i>F</i><sub>1</sub>", `${P.F1} N，${P.a1}°`], ["<i>F</i><sub>2</sub>", `${P.F2} N，${P.a2}°`], ["<i>F</i><sub>R</sub>", `${f(P.R)} N，${f(P.aR)}°`]] },
  components: { text: "這個力與相加後回到它的兩個互相垂直的分量。在 3-4-5 的斜率上，它們分別是力的 4/5 與 3/5。",
    facts: () => [["<i>F</i>", `${C.F} N`], ["<i>F</i><sub>x</sub> = <i>F</i>(4/5)", `${f(C.Fx, 0)} N`], ["<i>F</i><sub>y</sub> = <i>F</i>(3/5)", `${f(C.Fy, 0)} N`], ['angle', `${f(C.a, 2)}°`]] },
  sum: { text: "連接板上的三個力，首尾相接。合力封閉多邊形；它的分量是各力分量的總和。",
    facts: () => [["Σ<i>F</i><sub>x</sub>", `${f(M.SUMX)} N`], ["Σ<i>F</i><sub>y</sub>", `${f(M.SUMY)} N`], ["<i>F</i><sub>R</sub>", `${f(M.SUMR)} N`], ['direction', `${f(M.SUMA)}°`]] },
  cartesian: { text: "空間中的力是它三個分量所張方盒的對角線。它方向角的餘弦就是它單位向量的各分量。",
    facts: () => [["α, β, γ", `${CA.alpha}°, ${CA.beta}°, ${f(CA.gamma, 0)}°`], ["<i>F</i><sub>x</sub>", `${f(CA.Fx)} N`], ["<i>F</i><sub>y</sub>", `${f(CA.Fy)} N`], ["<i>F</i><sub>z</sub>", `${f(CA.Fz)} N`]] },
  cable: { text: "纜索作用在桿上的力從 A 指向 B。它的單位向量是 r<sub>AB</sub> 除以纜索的長度。",
    facts: () => [["<b>r</b><sub>AB</sub>", `(${PL.r.join(', ')}) m`], ['length', `${f(PL.L, 0)} m`], ["<b>F</b>", `(${PL.Fv.map(c => f(c, 0)).join(', ')}) N`]] },
  dot: { text: "力分成沿管子的分量（F · u）與橫向的分量。兩者互相垂直，相加後回到 F。",
    facts: () => [["<i>F</i>", `${f(D.Fm, 0)} N`], ["沿管子", `${f(D.par)} N`], ["橫向", `${f(D.perp)} N`], ['angle', `${f(D.theta)}°`]] },
};
