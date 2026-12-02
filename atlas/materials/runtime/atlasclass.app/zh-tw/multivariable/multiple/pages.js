// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "第 5 章", title: "多重積分", sub: "體積，一根柱子一根柱子地算",
    body: `
      <p class="lede">單積分把細長條加起來得到面積。<b>二重積分</b>把細柱子加起來得到體積，<b>三重積分</b>把填滿一個立體的小盒子加起來。</p>
      <p>圖中把柱子立在方格上，頭頂是彎曲的屋頂，每根柱子的高度等於屋頂在它中心的高度。隨著格子越來越細，它們的總體積逼近曲面下的體積。</p>
      <p>這一章說明如何精確算出這些和。把一個單積分疊在另一個裡面。區域是圓形時，換成極座標、柱座標或球座標。更一般的情形用雅可比行列式做變數變換。一路上，同樣的積分還能算出質量與質心。</p>`,
    cam: cam('boxes', [1, 1, 1.7], 135, 24, 20), lit: 'bCols', look: {}, scene: 'boxes',
    fig: "曲面下的柱子",
  },
  {
    kicker: '5.1', title: "長方形上的二重積分", sub: "黎曼和與富比尼定理",
    body: `
      <p class="lede">把長方形 <i>R</i> 切成面積為 Δ<i>A</i> 的小正方形，在每一個上立一根高度為 <i>f</i>(<i>x</i>, <i>y</i>) 的柱子，再相加。極限就是<b>二重積分</b>，即曲面下的體積：</p>
      <div class="eq">${tex(String.raw`\iint_R f\,dA = \lim \sum f(x_i, y_j)\,\Delta A`)}</div>
      <p>對 [0, 2] × [0, 2] 上的 <i>f</i> = 4 − <i>x</i>²/2 − <i>y</i>²/4，每根柱子都取中心的高度：</p>
      ${rows(['grid', ...M.NS.slice(0, 4).map(n => `${n} × ${n}`)], [['sum', ...M.NS.slice(0, 4).map(n => f(M.mid(n), 4))]])}
      <p><b>富比尼定理</b>給出精確值。先固定 <i>x</i> 對 <i>y</i> 積分，再把結果對 <i>x</i> 積分：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int_0^2 f\,dy &= \tfrac{22}{3} - x^2 \\ \int_0^2 \left(\tfrac{22}{3} - x^2\right) dx &= \tfrac{44}{3} - \tfrac83 = ${M.V1} \end{aligned}`)}</div>
      <p>在長方形上，兩種順序給出相同的答案。</p>`,
    cam: cam('boxes', [1, 1, 1.7], 120, 22, 19), lit: 'bSurf', look: {}, scene: 'boxes',
    fig: "n × n 根柱子，逼近 12",
  },
  {
    kicker: '5.2', title: "一般區域上的二重積分", sub: "積分上下限跟著邊界走",
    body: `
      <p class="lede">當區域 <i>D</i> 不是長方形時，內層的上下限就變成函數。這裡 <i>D</i> 位於拋物線 <i>y</i> = <i>x</i>²/2 與直線 <i>y</i> = <i>x</i> 之間，它們在 <i>x</i> = 0 與 <i>x</i> = 2 處相交。</p>
      <p>固定 <i>x</i>。橫過 <i>D</i> 的切片從 <i>y</i> = <i>x</i>²/2 到 <i>y</i> = <i>x</i>，它在屋頂 <i>z</i> = 1 + <i>y</i> 下的面積是</p>
      <div class="eq">${tex(String.raw`A(x) = \int_{x^2/2}^{x} (1 + y)\,dy = x - \frac{x^4}{8}`)}</div>
      <p>讓紅色切片掃過 <i>D</i>，就把體積加起來：</p>
      <div class="eq">${tex(String.raw`V = \int_0^2 \left(x - \frac{x^4}{8}\right) dx = 2 - \frac{32}{40} = ${M.V2}`)}</div>
      <p>同一個區域換個方向看，是 0 ≤ <i>y</i> ≤ 2 且 <i>y</i> ≤ <i>x</i> ≤ √(2<i>y</i>)。交換積分順序，意思是根據圖形重新畫出上下限。照抄是行不通的。當 <i>f</i> = 1 時，積分就是 <i>D</i> 的面積，這裡是 2/3。</p>`,
    cam: cam('iter', [1, 1, 0.8], 150, 26, 13), lit: 'iSlice', look: {}, scene: 'iter',
    fig: "掃過 D 的切片",
  },
  {
    kicker: '5.3', title: "極座標中的二重積分", sub: "dA = r dr dθ",
    body: `
      <p class="lede">圓形區域用圓與射線來切比較容易。從 <i>r</i> 到 <i>r</i> + Δ<i>r</i>、θ 到 θ + Δθ 的極座標小盒，面積接近 <i>r</i> Δ<i>r</i> Δθ。越往外越寬，這就是多出來的 <i>r</i> 的由來：</p>
      <div class="eq">${tex(String.raw`\iint_D f\,dA = \int_\alpha^\beta \int_a^b f(r\cos\theta,\ r\sin\theta)\,r\,dr\,d\theta`)}</div>
      <p>在圓盤 <i>r</i> ≤ 2 上，<i>z</i> = 2 − <i>r</i>²/2 之下的體積：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} V &= \int_0^{2\pi}\!\!\int_0^2 \left(2 - \frac{r^2}{2}\right) r\,dr\,d\theta \\ &= 2\pi\Big[r^2 - \frac{r^4}{8}\Big]_0^2 = 4\pi \end{aligned}`)}</div>
      ${rows(["極座標小盒", ...M.WEDGES.map(([a, b]) => `${a * b}`)], [['sum', ...M.WEDGES.map(w => f(M.wedgeSum(w), 3))]])}
      <p>精確值是 4π ≈ ${f(M.V3, 3)}。極座標也解決了一個有名的積分。在整個平面上 ∬ e<sup>−(<i>x</i>²+<i>y</i>²)</sup> <i>dA</i> 是 π，所以在整條直線上 ∫ e<sup>−<i>x</i>²</sup> <i>dx</i> 是 √π。</p>`,
    cam: cam('polar', [0, 0, 0.6], 135, 34, 15), lit: 'pWedges', look: {}, scene: 'polar',
    fig: "拋物面下的極座標小盒",
  },
  {
    kicker: '5.4', title: "質量與質心", sub: "帶有密度的積分",
    body: `
      <p class="lede">密度為 ρ(<i>x</i>, <i>y</i>)（每單位面積的質量）的薄板，質量是 ∬ ρ <i>dA</i>。它的<b>質心</b>，也就是它能保持平衡的那一點，是以密度為權重對 <i>x</i> 與 <i>y</i> 取平均：</p>
      <div class="eq">${tex(String.raw`\bar x = \frac{1}{m}\iint_D x\,\rho\,dA, \qquad \bar y = \frac{1}{m}\iint_D y\,\rho\,dA`)}</div>
      <p>三角形 0 ≤ <i>y</i> ≤ 2 − <i>x</i>，密度 ρ = 1 + <i>x</i>，越往右越密。在圖中這以厚度表示：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} m &= \int_0^2 (1 + x)(2 - x)\,dx = \tfrac{10}{3} \\ \iint x\rho\,dA &= \tfrac83, \qquad \iint y\rho\,dA = 2 \end{aligned}`)}</div>
      <p>所以 (<i>x̄</i>, <i>ȳ</i>) = (8/10, 6/10) = (${M.XBAR}, ${M.YBAR})。若密度均勻，它會在形心 (2/3, 2/3) 保持平衡。右邊多出來的質量把平衡點往右拉，又因為右邊比較窄，所以稍微往下。</p>`,
    cam: cam('mass', [0.9, 0.9, 0.7], 140, 26, 11), lit: 'mBal', look: {}, scene: 'mass',
    fig: "別在針上的薄板",
  },
  {
    kicker: '5.5', title: "三重積分", sub: "把一個立體加起來",
    body: `
      <p class="lede"><b>三重積分</b>把 <i>f</i>(<i>x</i>, <i>y</i>, <i>z</i>) Δ<i>V</i> 加遍填滿立體 <i>E</i> 的小盒子。當 <i>f</i> = 1 時，它是 <i>E</i> 的體積；帶有密度時，它是質量。它以三個巢狀的單積分來計算，上下限由立體讀出。</p>
      <p>由 <i>x</i> + <i>y</i> + <i>z</i> = 2 從第一卦限切出的四面體：</p>
      <div class="eq">${tex(String.raw`V = \int_0^2\!\!\int_0^{2-x}\!\!\int_0^{2-x-y} dz\,dy\,dx = \frac43`)}</div>
      <p>圖中改成最後對 <i>dz</i> 積分。在高度 <i>z</i> 處，截面是三角形 <i>x</i> + <i>y</i> ≤ 2 − <i>z</i>，面積為 (2 − <i>z</i>)²/2。把切片疊起來得到</p>
      <div class="eq">${tex(String.raw`V = \int_0^2 \frac{(2 - z)^2}{2}\,dz = \frac{8}{6} = \frac43`)}</div>
      <p>三重積分有 6 種順序，它們都給出相同的答案。挑上下限最簡單的那一種。</p>`,
    cam: cam('triple', [0.8, 0.8, 0.8], 135, 24, 13), lit: 'tSlice', look: {}, scene: 'triple',
    fig: "穿過四面體的切片",
  },
  {
    kicker: '5.6', title: "柱座標與球座標", sub: "圓形的立體，圓形的小盒",
    body: `
      <p class="lede"><b>柱</b>座標是極座標加上高度：(<i>r</i>, θ, <i>z</i>)，<i>dV</i> = <i>r</i> <i>dz</i> <i>dr</i> <i>d</i>θ。<b>球</b>座標用到原點的距離 ρ、從正 <i>z</i> 軸往下量的角 φ，以及同樣的 θ：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x &= \rho\sin\varphi\cos\theta \\ y &= \rho\sin\varphi\sin\theta \\ z &= \rho\cos\varphi \\ dV &= \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta \end{aligned}`)}</div>
      <p>紅色的球座標小盒顯示了 ρ² sin φ 從哪裡來。它的邊長約為 Δρ、ρ Δφ 與 ρ sin φ Δθ。</p>
      <p>在球面 ρ = 2 之內、錐面 φ = π/4 之上的冰淇淋甜筒，在球座標中是一個長方盒：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} V &= \int_0^{2\pi}\!\!\int_0^{\pi/4}\!\!\int_0^2 \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta \\ &= \frac{16\pi}{3}\left(1 - \frac{\sqrt2}{2}\right) \end{aligned}`)}</div>
      <p>約為 ${f(M.V6, 3)}。若 φ 改成一直到 π，同樣的積分給出整個球，32π/3 ≈ ${f(M.BALL, 2)}。</p>`,
    cam: cam('sph', [0, 0, 1.1], 135, 22, 14), lit: 'sBox', look: {}, scene: 'sph',
    fig: "冰淇淋甜筒與球形小盒",
  },
  {
    kicker: '5.7', title: "變數變換", sub: "雅可比行列式",
    body: `
      <p class="lede">代換 <i>x</i> = <i>x</i>(<i>u</i>, <i>v</i>)、<i>y</i> = <i>y</i>(<i>u</i>, <i>v</i>) 會把小面積拉伸，倍數是<b>雅可比行列式</b>的絕對值：</p>
      <div class="eq">${tex(String.raw`\iint_R f\,dx\,dy = \iint_S f\,\left|\frac{\partial(x,y)}{\partial(u,v)}\right| du\,dv`)}</div>
      <p>對 <i>x</i> = 2<i>u</i> + <i>v</i>、<i>y</i> = <i>u</i> − <i>v</i>：</p>
      <div class="eq">${tex(String.raw`\frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} 2 & 1 \\ 1 & -1 \end{vmatrix} = -3`)}</div>
      <p><i>u</i>, <i>v</i> 平面上的單位正方形映成頂點為 (0, 0)、(2, 1)、(3, 0) 與 (1, −1) 的平行四邊形。它的面積是 3，每個面積為 1/16 的藍色小格，都落在面積為 3/16 的紅色小格上。所以</p>
      <div class="eq">${tex(String.raw`\iint_R x\,dA = \int_0^1\!\!\int_0^1 (2u + v)\cdot 3\,du\,dv = ${M.XINT}`)}</div>
      <p>極座標也是一種變數變換。對 <i>x</i> = <i>r</i> cos θ、<i>y</i> = <i>r</i> sin θ，雅可比行列式是 <i>r</i>，也就是 <i>r</i> <i>dr</i> <i>d</i>θ 裡的那個 <i>r</i>。</p>`,
    cam: cam('jac', [1.4, 0, 0.5], 165, 40, 11), lit: 'jCell', look: {}, scene: 'jac',
    fig: "單位正方形，被拉伸成 3 倍",
  },
];

export const PLATES = {
  bSurf: { text: "屋頂 z = 4 − x²/2 − y²/4，在正方形 [0, 2] × [0, 2] 之上。它下方的體積是 12。", facts: () => [['f(0, 0)', '4'], ['f(2, 2)', '1']] },
  bCols: { text: "每個方格一根柱子，高度等於屋頂在方格中心的高度。它們的總和就是黎曼和。", facts: s => { const n = M.NS[s.boxes]; return [['grid', `${n} × ${n}`], ['sum', f(M.mid(n), 4)], ['error', f(M.mid(n) - M.V1, 4)]]; } },
  iRegion: { text: "D：位於下方的拋物線 y = x²/2 與上方的直線 y = x 之間，0 ≤ x ≤ 2。", facts: () => [['area', '2/3']] },
  iSurf: { text: "屋頂 z = 1 + y，只立在 D 之上。", facts: () => [['volume', '6/5 = 1.2']] },
  iSlice: { text: "固定 x 的切片：y 從 x²/2 到 x。它的面積 A(x) 是內層積分，體積是 ∫ A(x) dx。", facts: s => [['x', f(s.iter)], ["y 從", `${f(M.LO(s.iter))} to ${f(M.HI(s.iter))}`], ['A(x)', f(M.A2(s.iter), 4)]] },
  pSurf: { text: "z = 2 − r²/2，一個與地面在 r = 2 相接的拋物面帽。", facts: () => [['volume', `4π ≈ ${f(M.V3, 4)}`]] },
  pWedges: { text: "極座標小盒：把圓環切成扇形。每一個在中間半徑處的面積是 r Δr Δθ，所以外圈的比較大。", facts: s => { const w = M.WEDGES[s.polar]; return [["扇形 × 圓環", `${w[0]} × ${w[1]}`], ['sum', f(M.wedgeSum(w), 4)]]; } },
  mPlate: { text: "三角形薄板，每單位密度畫 0.25 厚：左邊密度 1，右端尖角密度 3。", facts: () => [['mass', `10/3 ≈ ${f(M.MASS, 3)}`]] },
  mBal: { text: "質心，針把薄板托平的地方。它輕輕晃動，仍然停在上面。", facts: () => [['x̄', '(8/3)/(10/3) = 0.8'], ['ȳ', '2/(10/3) = 0.6']] },
  mCen: { text: "形心，密度均勻時的平衡點：各頂點的平均，(2/3, 2/3)。", facts: () => [['centroid', '(0.667, 0.667)']] },
  tTet: { text: "頂點為 (0, 0, 0)、(2, 0, 0)、(0, 2, 0) 與 (0, 0, 2) 的四面體。", facts: () => [['volume', '(1/6)·2³ = 4/3']] },
  tSlice: { text: "高度 z 處的切片：第一象限中的三角形 x + y ≤ 2 − z。", facts: s => [['z', f(s.triple)], ['area', f(M.slice5(s.triple), 4)]] },
  sCone: { text: "冰淇淋甜筒：下方是錐面 φ = π/4，上方以球面 ρ = 2 封頂。", facts: () => [['volume', f(M.V6, 4)], ["球的比例", f(M.V6 / M.BALL, 4)]] },
  sBox: { text: "由兩個球面、兩個錐面與兩個半平面圍成的盒子。它的體積約為 ρ² sin φ Δρ Δφ Δθ。", facts: () => [["ρ 從", "1.3 到 1.7"], ["φ 從", "0.42 到 0.67"]] },
  sRho: { text: "從原點到盒子遠角的線：它的長度是 ρ，從 +z 往下量的角度是 φ，它的影子在地面上的角度是 θ。", facts: s => [['θ', f(s.sph % (2 * Math.PI))]] },
  jSquare: { text: "u, v 平面的單位正方形，畫在 x, y 平面上方，好把兩者區分開來。", facts: () => [['area', '1']] },
  jImage: { text: "正方形在 x = 2u + v、y = u − v 下的像：面積為 3 的平行四邊形，等於正方形面積乘以 |J|。", facts: () => [['corners', '(0, 0), (2, 1), (3, 0), (1, −1)'], ['area', '3']] },
  jCell: { text: "一個小格與它的像。線性映射把每個小格都拉伸相同的倍數，|J| = 3。", facts: s => [['cell', `16 中的 ${s.jac + 1}`], ['area', '1/16 → 3/16']] },
};
