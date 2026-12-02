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
    kicker: "第 6 章", title: "向量場與線積分", sub: "每個點上都有一個箭頭，以及沿著它們移動所做的功",
    body: `
      <p class="lede">風、河水的水流、重力、電場：每一種都在空間的<b>每個點上放一個箭頭</b>。能做到這件事的函數叫做<b>向量場</b>。</p>
      <p>圖中是最簡單的一種，<b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩。每個紅色粒子都跟著它所在位置的箭頭移動，所以這個場帶著它們繞圈。</p>
      <p>這一章要沿著路徑把場加起來。<b>線積分</b>衡量的是力對沿曲線移動的物體所做的功。有些場，也就是<b>保守場</b>，只在乎路徑的起點和終點。<b>格林定理</b>把繞一個迴圈的線積分，換成對迴圈內部區域的二重積分。</p>`,
    cam: cam('field', [0, 0, 0], 150, 50, 15), lit: 'fFlow', look: {}, scene: 'field',
    fig: "被 F = ⟨−y, x⟩ 帶著走的粒子",
  },
  {
    kicker: '6.1', title: "向量場", sub: "每個點上的一個箭頭",
    body: `
      <p class="lede">平面上的<b>向量場</b>為每個點指定一個向量：</p>
      <div class="eq">${tex(String.raw`\mathbf F(x, y) = \langle P(x, y),\ Q(x, y)\rangle`)}</div>
      <p>要畫出它，先選一個格點，在每個點上畫出 <b>F</b>，並縮小一些，免得箭頭互相碰撞。這裡 <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩。在 (1, 0) 處它是 ⟨0, 1⟩，筆直向上。在 (0, 2) 處它是 ⟨−2, 0⟩，指向左邊。</p>
      <p>有兩件事看得出來。⟨−<i>y</i>, <i>x</i>⟩ · ⟨<i>x</i>, <i>y</i>⟩ = 0，所以每個箭頭都<b>垂直於從原點出發的連線</b>。而且 |<b>F</b>| = √(<i>x</i>² + <i>y</i>²)，所以離原點越遠箭頭越長。</p>
      <p><b>流線</b>是一條路徑，它的速度永遠等於場：<b>r</b>′(<i>t</i>) = <b>F</b>(<b>r</b>(<i>t</i>))。對這個場來說，流線是圓，每繞一圈要 2π 秒。</p>
      <p><b>梯度場</b>是某個函數 <i>f</i> 的 ∇<i>f</i>，就像第 4 章的梯度箭頭。牛頓的重力 <b>F</b> = −<i>GMm</i> <b>r</b>/|<b>r</b>|³ 就是一個，它指向質量所在處，並以 1/<i>r</i>² 的方式減弱。</p>`,
    cam: cam('field', [0, 0, 0], 150, 62, 14), lit: 'fArrows', look: {}, scene: 'field',
    fig: "格點上的 F = ⟨−y, x⟩",
  },
  {
    kicker: '6.2', title: "函數的線積分", sub: "沿曲線把 f 加起來",
    body: `
      <p class="lede">要沿曲線 <i>C</i> 把函數 <i>f</i> 加起來，先把曲線切成長度為 Δ<i>s</i> 的小段，每一段乘上那裡的 <i>f</i>，再相加。取極限後，若 <i>C</i> 由 <b>r</b>(<i>t</i>) 描出，<i>a</i> ≤ <i>t</i> ≤ <i>b</i>：</p>
      <div class="eq">${tex(String.raw`\int_C f\,ds = \int_a^b f(\mathbf r(t))\,|\mathbf r'(t)|\,dt`)}</div>
      <p>如果 <i>f</i> 是高度，這就是立在 <i>C</i> 上的<b>柵欄面積</b>。取 <i>C</i> 為四分之一圓 <b>r</b> = ⟨2 cos <i>t</i>, 2 sin <i>t</i>⟩，0 ≤ <i>t</i> ≤ π/2，且 <i>f</i> = 1 + <i>xy</i>/2。那麼 |<b>r</b>′| = 2，而 <i>f</i> = 1 + sin 2<i>t</i>：</p>
      <div class="eq">${tex(String.raw`\int_0^{\pi/2} (1 + \sin 2t)\,2\,dt = \pi + 2 \approx ${f(M.FENCE_AREA, 3)}`)}</div>
      <p>若 <i>f</i> = 1，答案就是曲線的長度 π。答案與 <i>C</i> 的描法或方向無關，因為 <i>ds</i> 永遠是正的。</p>
      <p>對 <i>dx</i> 積分而不是對 <i>ds</i> 積分就不一樣了：這裡 <i>dx</i> = −2 sin <i>t dt</i>，所以 ∫<sub><i>C</i></sub> <i>f dx</i> = −10/3。這一個在方向反過來時會變號。</p>`,
    cam: cam('scalar', [1.1, 1.1, 0.8], 135, 22, 14), lit: 'sFence', look: {}, scene: 'scalar',
    fig: "∫ f ds 就是柵欄的面積",
  },
  {
    kicker: '6.3', title: "功與場的線積分", sub: "F 沿著路徑的那一部分",
    body: `
      <p class="lede">力 <b>F</b> 讓物體沿 <i>C</i> 移動，就對它做功。只有 <b>F</b> 沿著路徑的那一部分算數，也就是 <b>F</b> · <b>T</b>，其中 <b>T</b> 是單位切向量：</p>
      <div class="eq">${tex(String.raw`W = \int_C \mathbf F\cdot d\mathbf r = \int_a^b \mathbf F(\mathbf r(t))\cdot \mathbf r'(t)\,dt`)}</div>
      <p>它也寫成 ∫<sub><i>C</i></sub> <i>P dx</i> + <i>Q dy</i>。取 <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩，用兩種方式從 (2, 0) 走到 (0, 2)。</p>
      <p><b>圓弧</b> ⟨2 cos <i>t</i>, 2 sin <i>t</i>⟩：<b>F</b> · <b>r</b>′ = 4 sin² <i>t</i> + 4 cos² <i>t</i> = 4，所以 <i>W</i> = 4 · π/2 = 2π ≈ ${f(M.WORK_ARC, 3)}。</p>
      <p><b>直線</b> ⟨2 − 2<i>t</i>, 2<i>t</i>⟩，0 ≤ <i>t</i> ≤ 1：<b>F</b> · <b>r</b>′ = 4<i>t</i> + (4 − 4<i>t</i>) = 4，所以 <i>W</i> = ${f(M.WORK_SEG, 0)}。</p>
      <p>端點相同，功卻不同。在圓弧上，<b>F</b> 正好沿著路徑。在直線上，只有一部分沿著路徑。把路徑反過來走，功的正負號也會反過來。</p>`,
    cam: cam('work', [1.1, 1.1, 0], 150, 55, 13), lit: 'wArc', look: {}, scene: 'work',
    fig: "圓弧上是 2π，直線上是 4",
  },
  {
    kicker: '6.4', title: "保守場", sub: "只有端點重要",
    body: `
      <p class="lede">如果 <b>F</b> = ∇φ，其中 φ 是某個函數，稱為<b>位勢</b>，那麼 <b>F</b> 是<b>保守場</b>。<b>線積分基本定理</b>說</p>
      <div class="eq">${tex(String.raw`\int_C \nabla\varphi\cdot d\mathbf r = \varphi(\text{end}) - \varphi(\text{start})`)}</div>
      <p>所以在相同端點之間的<i>每一條</i>路徑上，功都一樣，而繞任何封閉迴圈一圈的功為零。</p>
      <p><b>F</b> = ⟨<i>y</i>, <i>x</i>⟩ 就是 ∇(<i>xy</i>)。從 (0, 0) 到 (2, 1)，每條路徑都得到 φ(2, 1) − φ(0, 0) = 2：</p>
      ${rows(['path', 'work'], M.PATHS.map((p, i) => [p.name, f(M.WORKS[i], 3)]))}
      <p><b>檢驗法。</b>如果 ⟨<i>P</i>, <i>Q</i>⟩ = ∇φ，那麼 <i>P<sub>y</sub></i> = φ<sub><i>xy</i></sub> = <i>Q<sub>x</sub></i>。在沒有洞的開區域上，∂<i>P</i>/∂<i>y</i> = ∂<i>Q</i>/∂<i>x</i> 也就足夠了。對 ⟨<i>y</i>, <i>x</i>⟩，兩者都是 1。對漩渦場 ⟨−<i>y</i>, <i>x</i>⟩，它們是 −1 和 1，這就是 6.3 得到兩個答案的原因。</p>
      <p>要找 φ，先對 <i>x</i> 積分 <i>P</i>：∫ <i>y dx</i> = <i>xy</i> + <i>g</i>(<i>y</i>)。然後 φ<sub><i>y</i></sub> = <i>x</i> + <i>g</i>′(<i>y</i>) 必須等於 <i>Q</i> = <i>x</i>，所以 <i>g</i> 是常數。</p>`,
    cam: cam('cons', [1.1, 0.8, 1.1], 40, 24, 14), lit: 'cPaths', look: {}, scene: 'cons',
    fig: "三條路徑，同一段爬升",
  },
  {
    kicker: '6.5', title: "格林定理", sub: "由內部的旋轉得到邊界",
    body: `
      <p class="lede">令 <i>C</i> 是繞著區域 <i>D</i>、<b>逆時針</b>描出的簡單封閉曲線。那麼</p>
      <div class="eq">${tex(String.raw`\oint_C P\,dx + Q\,dy = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA`)}</div>
      <p>被積函數是<b>旋度</b>：每個點上的一個小風車轉得多快。相鄰小格的旋轉在共用的邊上互相抵消，只剩下最外面的邊。</p>
      <p>對漩渦場 ⟨−<i>y</i>, <i>x</i>⟩，處處都有 <i>Q<sub>x</sub></i> − <i>P<sub>y</sub></i> = 1 − (−1) = 2，每個風車每秒轉 1 弧度。在半徑為 2 的圓盤上：</p>
      <div class="eq">${tex(String.raw`\oint_C \mathbf F\cdot d\mathbf r = 2 \cdot 4\pi = 8\pi \approx ${f(M.CIRC, 3)}`)}</div>
      <p>直接算：在圓上 <b>F</b> · <b>r</b>′ = 4，乘以 2π，也得到 8π。</p>
      <p><b>由邊界求面積。</b>旋度為 1 的場，例如 ½⟨−<i>y</i>, <i>x</i>⟩，給出面積 = ½∮ <i>x dy</i> − <i>y dx</i>。對橢圓 ⟨<i>a</i> cos <i>t</i>, <i>b</i> sin <i>t</i>⟩，被積函數是 <i>ab dt</i>，所以面積是 π<i>ab</i>。</p>`,
    cam: cam('green', [0, 0, 0], 150, 55, 14), lit: 'gWheels', look: {}, scene: 'green',
    fig: "內部的旋轉，邊界的環流",
  },
];

export const PLATES = {
  fArrows: { text: "F = ⟨−y, x⟩，取間距 0.6 的點，箭頭畫成原長的四分之一。每個箭頭都與從原點出發的連線成直角。", facts: () => [['F(1, 0)', '⟨0, 1⟩'], ['|F|', "√(x² + y²)"]] },
  fFlow: { text: "粒子以速度 F 移動。它們以每秒 1 弧度繞圈，所以不論遠近，每繞一圈都要 2π 秒。", facts: s => [['time', `${f(s.field, 1)} 秒，共 ${f(2 * Math.PI, 2)}`]] },
  sCurve: { text: "C：從 (2, 0) 到 (0, 2) 的四分之一圓 ⟨2 cos t, 2 sin t⟩。它的速率是 |r′| = 2。", facts: () => [['length', `π ≈ ${f(Math.PI, 3)}`]] },
  sFence: { text: "高度為 f = 1 + xy/2 的柵欄立在 C 上，隨著讀數運行而逐步建起。它的面積是 ∫ f ds。", facts: s => { const [x, y] = M.QC(s.scalar * Math.PI / 2); return [["此處的 f", f(M.FENCE(x, y))], ["完整面積", `π + 2 ≈ ${f(M.FENCE_AREA, 3)}`]]; } },
  wField: { text: "漩渦場 F = ⟨−y, x⟩，作為參考。", facts: () => [['curl', '2']] },
  wArc: { text: "沿著圓弧，F（藍色）正好沿著路徑，全程 |F| = 2。紅色箭頭 F · T 就是整個 F。", facts: s => [["目前所做的功", f(2 * Math.PI * s.work, 3)], ['total', `2π ≈ ${f(M.WORK_ARC, 3)}`]] },
  wSeg: { text: "沿著直線，F（藍色）與路徑有夾角。只有墨色的那一部分 F · T = √2 在做功。", facts: s => [["目前所做的功", f(4 * s.work, 3)], ['total', f(M.WORK_SEG, 3)]] },
  cPhi: { text: "位勢 φ = xy 畫成曲面。它的梯度是 ⟨y, x⟩ = F。", facts: () => [['P_y', '1'], ['Q_x', '1']] },
  cPaths: { text: "通往 (2, 1) 的三條路徑，每條都被抬到 φ 上。沿一條路徑所做的功，就是它被抬起的那一份爬升了多高。", facts: () => M.PATHS.map((p, i) => [p.name, f(M.WORKS[i], 3)]) },
  cEnds: { text: "起點與終點。功 = φ(終點) − φ(起點)，不管走哪條路。", facts: () => [["φ(0, 0)", '0'], ["φ(2, 1)", f(M.DPHI, 0)]] },
  gDisk: { text: "半徑為 2 的圓盤 D。", facts: () => [['area', `4π ≈ ${f(M.AREA_G, 3)}`]] },
  gWheels: { text: "漩渦場中的小風車。每個都以旋度的一半旋轉，也就是每秒 1 弧度，處處相同。", facts: () => [["Q_x − P_y", '2'], ["∬ curl dA", '8π']] },
  gEdge: { text: "邊界，逆時針。F · r′ 一路上都是 4，所以環流是 4 · 2π。", facts: () => [["∮ F · dr", `8π ≈ ${f(M.CIRC, 3)}`]] },
};
