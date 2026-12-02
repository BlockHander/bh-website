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
    kicker: "第 7 章", title: "通量、斯托克斯定理與散度", sub: "穿過曲面的流量",
    body: `
      <p class="lede">第 6 章是<i>沿著</i>曲線把場加起來。這一章是把它加起來<i>穿過</i>曲面：每秒有多少水穿過一張網，有多少電場離開一個封閉的盒子。這個總量就是<b>通量</b>。</p>
      <p>圖中是 <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩ 離開半徑為 2 的球面。在每個點上，它都垂直穿過曲面。</p>
      <p>場的兩種新導數，<b>散度</b>與<b>旋度</b>，引出最後兩個大定理。<b>斯托克斯定理</b>把穿過曲面的旋度與繞其邊界的環流連起來。<b>散度定理</b>把流出封閉曲面的通量與內部的散度連起來。</p>`,
    cam: cam('flux', [0, 0, 0], 140, 22, 15), lit: 'xArrows', look: {}, scene: 'flux',
    fig: "F = ⟨x, y, z⟩ 離開球面",
  },
  {
    kicker: '7.1', title: "旋度與散度", sub: "場如何旋轉與擴散",
    body: `
      <p class="lede">對 <b>F</b> = ⟨<i>P</i>, <i>Q</i>, <i>R</i>⟩，把 ∇ = ⟨∂/∂<i>x</i>, ∂/∂<i>y</i>, ∂/∂<i>z</i>⟩ 當成一個向量。它與 <b>F</b> 的內積是<b>散度</b>，外積是<b>旋度</b>：</p>
      <div class="eq">${tex(String.raw`\operatorname{div}\mathbf F = \nabla\cdot\mathbf F = P_x + Q_y + R_z`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}\nabla\times\mathbf F = \langle &R_y - Q_z,\\ &P_z - R_x,\ Q_x - P_y\rangle\end{aligned}`)}</div>
      <p>散度是一個數：流從一個點向外擴散得多快。旋度是一個向量：它的方向是小風車旋轉所繞的軸，它的長度是風車轉速的兩倍。</p>
      <p>螺旋場 <b>S</b> = ⟨<i>x</i> − <i>y</i>, <i>x</i> + <i>y</i>, 0⟩ 的散度 div <b>S</b> = 1 + 1 = 2，旋度 curl <b>S</b> = ⟨0, 0, 1 − (−1)⟩ = ⟨0, 0, 2⟩。它的粒子向外盤旋，風車每秒轉 1 弧度。</p>
      ${rows(['field', 'div', 'curl'], [["⟨<i>x</i>, <i>y</i>, <i>z</i>⟩", '3', '<b>0</b>'], ["⟨−<i>y</i>, <i>x</i>, 0⟩", '0', '⟨0, 0, 2⟩'], ["⟨<i>x</i> − <i>y</i>, <i>x</i> + <i>y</i>, 0⟩", '2', '⟨0, 0, 2⟩']])}
      <p>對任何光滑的 <i>f</i> 與 <b>F</b>，有兩個恆等式成立：curl(∇<i>f</i>) = <b>0</b>，所以梯度場永遠不旋轉；以及 div(curl <b>F</b>) = 0。</p>`,
    cam: cam('spiral', [0, 0, 0.3], 150, 50, 15), lit: 'dWheel', look: {}, scene: 'spiral',
    fig: "同時擴散與旋轉",
  },
  {
    kicker: '7.2', title: "參數曲面與面積", sub: "由一個長方形得到曲面",
    body: `
      <p class="lede">曲線需要一個參數；曲面需要兩個。<b>r</b>(<i>u</i>, <i>v</i>) 把 <i>uv</i> 平面上的一個區域映到空間中的曲面。當 <i>x</i>² + <i>y</i>² ≤ 1 時，拋物面 <i>z</i> = <i>x</i>² + <i>y</i>² 是</p>
      <div class="eq">${tex(String.raw`\mathbf r(u, \theta) = \langle u\cos\theta,\ u\sin\theta,\ u^2\rangle`)}</div>
      <p>其中 0 ≤ <i>u</i> ≤ 1，0 ≤ θ ≤ 2π。一個 Δ<i>u</i> 乘 Δθ 的小長方形會映成一小塊，幾乎是邊長為 <b>r</b><sub><i>u</i></sub>Δ<i>u</i> 與 <b>r</b><sub>θ</sub>Δθ 的平行四邊形。它的面積是 |<b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub>| Δ<i>u</i> Δθ，所以</p>
      <div class="eq">${tex(String.raw`\text{Area} = \iint_D |\mathbf r_u \times \mathbf r_\theta|\,du\,d\theta`)}</div>
      <p>這裡 <b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub> = ⟨−2<i>u</i>² cos θ, −2<i>u</i>² sin θ, <i>u</i>⟩，長度為 <i>u</i>√(1 + 4<i>u</i>²)：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\int_0^{2\pi}\!\!\int_0^1 u\sqrt{1+4u^2}\,du\,d\theta\\ &\quad= \frac{\pi(5\sqrt5 - 1)}{6} \approx ${f(M.PAR_AREA, 3)}\end{aligned}`)}</div>
      <p>向量 <b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub> 也是曲面的<b>法向量</b>，7.3 會用到。對圖形 <i>z</i> = <i>g</i>(<i>x</i>, <i>y</i>)，公式變成 ∬ √(1 + <i>g<sub>x</sub></i>² + <i>g<sub>y</sub></i>²) <i>dA</i>。</p>`,
    cam: cam('surf', [0, 0, 0.7], 150, 46, 14), lit: 'pVecs', look: {}, scene: 'surf',
    fig: "一小塊：|r_u × r_θ| Δu Δθ",
  },
  {
    kicker: '7.3', title: "穿過曲面的通量", sub: "F · n 的曲面積分",
    body: `
      <p class="lede">如果 <b>F</b> 是流體的速度，每秒穿過一小塊的量，就是 <b>F</b> 沿單位法向量 <b>n</b> 的那一部分，乘上這一小塊的面積。把這些加起來就得到<b>通量</b>：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\iint_S \mathbf F\cdot\mathbf n\,dS &= \iint_D \mathbf F(\mathbf r)\cdot(\mathbf r_u\times\mathbf r_v)\\ &\qquad du\,dv\end{aligned}`)}</div>
      <p>第二種寫法不需要單位向量：<b>r</b><sub><i>u</i></sub> × <b>r</b><sub><i>v</i></sub> 同時帶有方向與面積。曲面必須是<b>有定向的</b>，也就是選定一側；封閉曲面則取外側。把 <b>n</b> 翻過來，正負號也翻過來。</p>
      <p><b>流出球面。</b>在半徑為 2 的球面上，<b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩ 筆直向外，長度為 2，所以 <b>F</b> · <b>n</b> = 2。通量是 2 乘以面積 16π：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\iint_S \mathbf F\cdot\mathbf n\,dS &= 2\cdot 16\pi = 32\pi\\ &\approx ${f(M.SPH_FLUX, 2)}\end{aligned}`)}</div>
      <p><b>向上穿過拋物面。</b>對 <b>F</b> = ⟨0, 0, 1⟩，<b>F</b> · (<b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub>) = <i>u</i>，而 ∬ <i>u du d</i>θ = π。一股穩定的垂直水流穿過碗面的量，恰好等於穿過它下方平坦圓盤的量。</p>`,
    cam: cam('flux', [0, 0, 0], 150, 28, 14), lit: 'xPatch', look: {}, scene: 'flux',
    fig: "通量 = 2 × 16π",
  },
  {
    kicker: '7.4', title: "斯托克斯定理", sub: "穿過曲面的旋度，由它的邊界得到",
    body: `
      <p class="lede">令 <i>S</i> 是有定向的曲面，它的邊界是封閉曲線 <i>C</i>，描出的方向是：頭朝 <b>n</b> 的方向沿 <i>C</i> 行走時，<i>S</i> 在你的左邊。那麼</p>
      <div class="eq">${tex(String.raw`\oint_C \mathbf F\cdot d\mathbf r = \iint_S (\nabla\times\mathbf F)\cdot\mathbf n\,dS`)}</div>
      <p>這就是把平坦區域抬到空間中的格林定理。每個小塊的旋轉在共用的邊上與鄰居抵消，只留下外邊界。</p>
      <p>取漩渦場 <b>F</b> = ⟨−<i>y</i>, <i>x</i>, 0⟩，<i>C</i> 是 <i>xy</i> 平面上半徑為 2 的圓，從上方看是逆時針。在 <i>C</i> 上，<b>F</b> · <b>r</b>′ = 4，所以環流是 4 · 2π = 8π ≈ ${f(M.EDGE_WORK, 3)}。</p>
      <p>在右邊，curl <b>F</b> = ⟨0, 0, 2⟩ 穿過一個曲面，這個曲面從平坦的圓盤逐漸鼓成完整的半球面。每一小塊讓通過的量是它在地面上的影子的 2 倍。影子加起來永遠是 4π，所以旋度的通量每次都是 8π。</p>
      <p>所以任何兩個邊界相同的曲面，得到的旋度通量都相同。在沒有洞的區域中，無旋場繞每個迴圈的環流都為零，這又是 6.4 的保守場檢驗。</p>`,
    cam: cam('stokes', [0, 0, 0.8], 135, 22, 15), lit: 'kCap', look: {}, scene: 'stokes',
    fig: "任何曲面帽，都是同一個 8π",
  },
  {
    kicker: '7.5', title: "散度定理", sub: "流出的量等於內部產生的量",
    body: `
      <p class="lede">令 <i>E</i> 是一個立體，它的邊界 <i>S</i> 是封閉曲面，<b>n</b> 指向外側。那麼</p>
      <div class="eq">${tex(String.raw`\iint_S \mathbf F\cdot\mathbf n\,dS = \iiint_E \operatorname{div}\mathbf F\,dV`)}</div>
      <p>散度是流體在一個點上產生的速率。內部產生的一切，都必須從曲面離開。</p>
      <p><b>球。</b>對 <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩，div <b>F</b> = 3。在半徑為 2 的球上，3 乘以體積 32π/3 是 32π，也就是 7.3 中不碰球面就算出的通量。</p>
      <p><b>立方體。</b>對 [0, 1]³ 上的 <b>F</b> = ⟨<i>x</i>², <i>y</i>², <i>z</i>²⟩，∭ (2<i>x</i> + 2<i>y</i> + 2<i>z</i>) <i>dV</i> = 1 + 1 + 1 = ${M.CUBE}。一個面一個面看：在 <i>x</i>, <i>y</i>, <i>z</i> = 1 的面各讓出 1，在 0 的面什麼也沒讓出。</p>
      <p>本書的每個定理都是同一個形狀：導數在一個區域上的積分，等於函數在它邊界上的值。</p>
      ${rows(['theorem', 'inside', 'boundary'], [['FTC', "∫ <i>f</i> ′ <i>dx</i>", "<i>f</i>(<i>b</i>) − <i>f</i>(<i>a</i>)"], ["線積分", "∫ ∇φ · <i>d</i><b>r</b>", "φ(end) − φ(start)"], ["格林、斯托克斯", "∬ curl <b>F</b> · <b>n</b> <i>dS</i>", "∮ <b>F</b> · <i>d</i><b>r</b>"], ['divergence', "∭ div <b>F</b> <i>dV</i>", "∯ <b>F</b> · <b>n</b> <i>dS</i>"]])}`,
    cam: cam('div', [0, 0, 0], 140, 22, 15), lit: 'vFlow', look: {}, scene: 'div',
    fig: "內部產生，向外流出",
  },
];

export const PLATES = {
  dArrows: { text: "S = ⟨x − y, x + y, 0⟩，箭頭畫成原長的 0.15。每個箭頭一部分背離原點，一部分繞著原點。", facts: () => [["div S", '2'], ["curl S", '⟨0, 0, 2⟩']] },
  dFlow: { text: "粒子以速度 S 移動。每個粒子以 r = r₀eᵗ 向外盤旋，同時每秒轉 1 弧度。它們所形成的一小塊，面積以每單位面積 div S = 2 的速率增長。", facts: () => [['r(t)', 'r₀eᵗ'], ['θ(t)', "θ₀ + t"]] },
  dWheel: { text: "水流中的小風車以旋度的一半轉動，也就是每秒 1 弧度，繞著旋度向量。", facts: s => [['angle', `${f(s.spiral, 2)} rad`], ["curl S", '⟨0, 0, 2⟩']] },
  pSurf: { text: "拋物面 z = x² + y²（x² + y² ≤ 1），寫成 r(u, θ)。格線是 u = 常數 與 θ = 常數。", facts: () => [['area', `π(5√5 − 1)/6 ≈ ${f(M.PAR_AREA, 3)}`]] },
  pPatch: { text: "uθ 平面上一個小長方形的像，大小為 1/5 乘 π/6。它幾乎是一個平行四邊形。", facts: s => { const u = s.surfU + 0.1; return [['u', f(u)], ["面積 ≈", f(u * Math.sqrt(1 + 4 * u * u) * 0.2 * Math.PI / 6, 4)]]; } },
  pVecs: { text: "r_u 與 r_θ（墨色）撐出這一小塊。它們的外積（紅色）垂直於曲面，長度就是每單位 u θ 的面積。", facts: s => { const u = s.surfU + 0.1; return [["|r_u × r_θ|", f(u * Math.sqrt(1 + 4 * u * u), 3)]]; } },
  xSphere: { text: "半徑為 2、朝外定向的球面。", facts: () => [['area', `16π ≈ ${f(M.SPH_AREA, 2)}`]] },
  xArrows: { text: "F = ⟨x, y, z⟩ 在球面各點上。它在那裡等於 2n，所以每個點上 F · n = 2。", facts: () => [["F · n", '2'], ['flux', `32π ≈ ${f(M.SPH_FLUX, 2)}`]] },
  xPatch: { text: "球面上的一小塊與它的法向量。穿過它的通量是 F · n = 2 乘以它的面積。", facts: s => [["小塊面積", f(4 * 0.4 * (Math.cos(s.fluxP) - Math.cos(s.fluxP + 0.32)), 3)]] },
  kCap: { text: "一個曲面，它的邊界是半徑為 2 的圓。它的高度從 0（圓盤）變到 2（半球面）。", facts: s => [['top', f(M.RC * s.stokes)], ["∬ curl F · n dS", `8π ≈ ${f(M.CAP_FLUX, 3)}`]] },
  kCurl: { text: "curl F = ⟨0, 0, 2⟩ 在曲面各點上。穿過每一小塊時，它帶過的量是這一小塊在地面上的影子的 2 倍。", facts: () => [["影子面積", '4π']] },
  kEdge: { text: "邊界，從上方看是逆時針。F · r′ 一路上都是 4。", facts: () => [["∮ F · dr", `8π ≈ ${f(M.EDGE_WORK, 3)}`]] },
  vBall: { text: "半徑為 2 的球與它的邊界球面。", facts: () => [['volume', `32π/3 ≈ ${f(32 * Math.PI / 3, 3)}`]] },
  vFlow: { text: "被 F = ⟨x, y, z⟩ 帶著走的粒子從中心向外湧出。到處都有 div F = 3，所以球每秒產生 3 × 32π/3 = 32π，全部都穿過球面。", facts: () => [["∭ div F dV", `32π ≈ ${f(M.BALL, 2)}`]] },
};
