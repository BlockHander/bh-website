// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const v3 = (a, n = 3) => `⟨${a.map(x => g(x, n)).join(', ')}⟩`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 125, el = 20, dist = 15) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "第 1 章", title: "向量與空間", sub: "每個點都有三個數",
    body: `
      <p class="lede">單變數微積分存在於一條直線上與平面之中。多變數微積分進入空間，在那裡一個點需要三個數，一個方向需要一個向量。</p>
      <p>這一章建立全書所用的語言：三維座標、向量與兩種相乘的方式，以及空間中最簡單的物件：直線與平面，還有彎曲的二次曲面。</p>
      <p>圖中從原點走到點 (3, 2, 4)，一次走一個軸，然後再走直線過去。它的長度 √29，是用兩次畢氏定理得到的。</p>
      <p>之後的一切都建立在這些工具上。切平面需要法向量（第 3 章），梯度是向量（第 4 章），通量需要外積（第 7 章）。</p>`,
    cam: cam('coords', [1.5, 1.5, 1.8], 128, 22, 21), lit: 'diag', look: {}, scene: 'coords',
    fig: "三步，或一步",
  },
  {
    kicker: '1.1', title: "三維座標", sub: "x、y、z 與兩點之間的距離",
    body: `
      <p class="lede">三條互相垂直的軸相交於原點 <i>O</i>。把右手的手指沿著正 <i>x</i> 軸伸直，再朝正 <i>y</i> 軸彎過去：拇指就指向正 <i>z</i> 軸。這是<b>右手</b>系，每本教科書都用它。</p>
      <p>點 <i>P</i>(3, 2, 4) 是一個 3 乘 2 乘 4 的長方體的一個頂點，它的對角頂點是 <i>O</i>。它到 <i>O</i> 的距離就是長方體的體對角線。底面的對角線是 √(3² + 2²)，它是一個直角三角形的一股，另一股是高 4：</p>
      <div class="eq">${tex(String.raw`|OP| = \sqrt{3^2 + 2^2 + 4^2} = \sqrt{29} \approx ${f(M.DIST0, 3)}`)}</div>
      <p>對任意兩點，同樣的想法給出<b>距離公式</b>：</p>
      <div class="eq">${tex(String.raw`d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}`)}</div>
      <p>從 (1, −1, 1) 到 (3, 2, 4)，各座標的差是 2、3 與 3，所以 <i>d</i> = √22 ≈ ${f(M.D12, 3)}。</p>
      <p>到中心 (<i>a</i>, <i>b</i>, <i>c</i>) 的距離固定為 <i>r</i> 的點，構成一個<b>球面</b>：(<i>x</i> − <i>a</i>)² + (<i>y</i> − <i>b</i>)² + (<i>z</i> − <i>c</i>)² = <i>r</i>²。在空間中，方程式 <i>z</i> = 4 不是一條直線，而是一整個與地面平行的平面。</p>`,
    cam: cam('coords', [1.5, 1.5, 1.8], 118, 18, 19), lit: 'pt', look: {}, scene: 'coords',
    fig: "點 (3, 2, 4)",
  },
  {
    kicker: '1.2', title: "向量", sub: "一個長度與一個方向",
    body: `
      <p class="lede"><b>向量</b>有長度與方向，但沒有固定的位置。它的分量是它沿每個軸走了多遠：<b>u</b> = ⟨2, 1, 2⟩ = 2<b>i</b> + <b>j</b> + 2<b>k</b>，其中 <b>i</b>、<b>j</b>、<b>k</b> 是沿著各軸的單位向量。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf u| &= \sqrt{2^2 + 1^2 + 2^2} = 3 \\ |\mathbf v| &= \sqrt{1^2 + 3^2 + 0^2} = \sqrt{10} \end{aligned}`)}</div>
      <p><b>相加</b>是逐個分量進行，並以首尾相接的方式畫出：把 <b>v</b> 平移到從 <b>u</b> 的終點開始，和就從 <b>u</b> 的起點走到 <b>v</b> 的終點。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u + \mathbf v &= \langle 2 + 1,\ 1 + 3,\ 2 + 0\rangle \\ &= \langle 3, 4, 2\rangle \end{aligned}`)}</div>
      <p>和是兩個向量所張成的平行四邊形的對角線，而且 <b>u</b> + <b>v</b> = <b>v</b> + <b>u</b>。</p>
      <p><b>縮放</b>是把每個分量都乘上同一個數：2<b>u</b> = ⟨4, 2, 4⟩ 的長度是兩倍，−<b>u</b> 指向相反的方向。把向量除以它的長度，就得到它方向上的<b>單位向量</b>：</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf u} = \frac{\mathbf u}{|\mathbf u|} = \left\langle \tfrac23, \tfrac13, \tfrac23 \right\rangle`)}</div>`,
    cam: cam('vectors', [1.4, 1.6, 0.9], 150, 24, 17), lit: 'sum', look: {}, scene: 'vectors',
    fig: "u + v,首尾相接",
  },
  {
    kicker: '1.3', title: "內積", sub: "兩個向量有多一致",
    body: `
      <p class="lede"><b>內積</b>把對應的分量相乘再相加。答案是一個數，不是向量：</p>
      <div class="eq">${tex(String.raw`\mathbf u \cdot \mathbf v = 2(1) + 1(3) + 2(0) = ${M.DOT}`)}</div>
      <p>它也能用餘弦定律來度量向量之間的夾角 θ：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u \cdot \mathbf v &= |\mathbf u|\,|\mathbf v| \cos\theta \\ \cos\theta &= \frac{5}{3\sqrt{10}} \approx ${f(M.COS, 3)} \\ \theta &\approx ${f(M.deg(M.ANG), 1)}^\circ \end{aligned}`)}</div>
      <p>正負號說明了一切。正表示夾角是銳角，零表示向量<b>互相垂直</b>（正交），負表示夾角是鈍角。圖中 <b>v</b> 在保持長度的同時擺動，讀數顯示 <b>u</b> · <b>v</b> 跟著 |<b>u</b>||<b>v</b>| cos θ 變化。</p>
      <p><b>v</b> 在 <b>u</b> 上的<b>投影</b>，就是 <b>v</b> 投在 <b>u</b> 所在直線上的影子：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \operatorname{proj}_{\mathbf u}\mathbf v &= \frac{\mathbf u \cdot \mathbf v}{|\mathbf u|^2}\,\mathbf u = \frac59\langle 2, 1, 2\rangle \\ \operatorname{comp}_{\mathbf u}\mathbf v &= \frac{\mathbf u \cdot \mathbf v}{|\mathbf u|} = \frac53 \end{aligned}`)}</div>
      <p>力 <b>F</b> 在位移 <b>D</b> 上所做的功是 <b>F</b> · <b>D</b>：只有力沿著運動方向的那一部分才算數。</p>`,
    cam: cam('dot', [1.2, 1.4, 1.1], 150, 24, 17), lit: 'dProj', look: {}, scene: 'dot',
    fig: "v 在 u 上的影子",
  },
  {
    kicker: '1.4', title: "外積", sub: "同時垂直於兩者的向量",
    body: `
      <p class="lede">空間中兩個向量的<b>外積</b>是第三個向量，同時垂直於兩者。用行列式來算最容易：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u \times \mathbf v &= \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ 2 & 1 & 2 \\ 1 & 3 & 0 \end{vmatrix} \\ &= \langle 0 - 6,\ 2 - 0,\ 6 - 1\rangle \\ &= \langle ${M.CROSS.join(', ').replace(/-/g, '−')}\rangle \end{aligned}`)}</div>
      <p>檢查它是否垂直於兩者：⟨−6, 2, 5⟩ · ⟨2, 1, 2⟩ = −12 + 2 + 10 = 0，而 ⟨−6, 2, 5⟩ · ⟨1, 3, 0⟩ = −6 + 6 + 0 = 0。</p>
      <p>它的<b>長度就是面積</b>，也就是 <b>u</b> 與 <b>v</b> 所張成的平行四邊形的面積：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf u \times \mathbf v| &= |\mathbf u|\,|\mathbf v| \sin\theta \\ &= \sqrt{36 + 4 + 25} = \sqrt{65} \approx ${f(M.AREA, 3)} \end{aligned}`)}</div>
      <p>它的方向遵循<b>右手定則</b>：把手指從 <b>u</b> 彎向 <b>v</b>，拇指就指向 <b>u</b> × <b>v</b>。交換順序會使它反向，所以 <b>v</b> × <b>u</b> = −(<b>u</b> × <b>v</b>)。平行的向量張不出面積，所以它們的外積是 <b>0</b>。圖中 <b>v</b> 擺動時，夾角為 90° 時箭頭最長。</p>
      <p>有了第三個向量 <b>w</b>，<b>純量三重積</b> |<b>w</b> · (<b>u</b> × <b>v</b>)| 就是這三個向量所張成的斜盒的體積。</p>`,
    cam: cam('cross', [0.6, 1.2, 1.6], 150, 16, 20), lit: 'xC', look: {}, scene: 'cross',
    fig: "u × v，立在它的平行四邊形上",
  },
  {
    kicker: '1.5', title: "空間中的直線", sub: "一個點與一個方向",
    body: `
      <p class="lede">空間中的直線由線上的一個點 <b>r</b><sub>0</sub> 與一個方向向量 <b>d</b> 決定。線上的每個點都是 <b>r</b><sub>0</sub> 加上 <b>d</b> 的某個倍數：</p>
      <div class="eq">${tex(String.raw`\mathbf r(t) = \mathbf r_0 + t\,\mathbf d = \langle 1, 0, 3\rangle + t\langle 2, 1, -1\rangle`)}</div>
      <p>一個座標一個座標地寫出來，就是<b>參數式</b> <i>x</i> = 1 + 2<i>t</i>、<i>y</i> = <i>t</i>、<i>z</i> = 3 − <i>t</i>。把每一個解成 <i>t</i>，得到<b>對稱式</b>：</p>
      <div class="eq">${tex(String.raw`\frac{x - 1}{2} = \frac{y}{1} = \frac{z - 3}{-1}`)}</div>
      <p>在平面上，兩條直線不是相交就是平行。在空間中還有第三種可能。藍色的直線 ⟨0, 3, 1⟩ + <i>s</i>⟨1, −1, 1⟩ 與第一條不平行，因為它的方向不是 ⟨2, 1, −1⟩ 的倍數，但兩條線也永遠不相交。它們是<b>歪斜線</b>。</p>
      <p>它們之間的最短距離沿著 <b>d</b><sub>1</sub> × <b>d</b><sub>2</sub> = ⟨0, −3, −3⟩，它同時垂直於兩條線。把兩個基點之間的向量投影到它上面：|⟨−1, 3, −2⟩ · ⟨0, −3, −3⟩| / √18 = 3/√18 ≈ ${f(M.SKEW, 3)}。</p>`,
    cam: cam('line', [0.5, 1.2, 1.8], 140, 16, 21), lit: 'lTd', look: {}, scene: 'line',
    fig: "r₀ + t d",
  },
  {
    kicker: '1.6', title: "平面", sub: "一個點與一個法向量",
    body: `
      <p class="lede">平面由平面上的一個點 <b>r</b><sub>0</sub> 與垂直於它的<b>法向量</b> <b>n</b> 決定。點 <b>r</b> 在平面上，恰好當從 <b>r</b><sub>0</sub> 到 <b>r</b> 的箭頭垂直於 <b>n</b> 時：</p>
      <div class="eq">${tex(String.raw`\mathbf n \cdot (\mathbf r - \mathbf r_0) = 0`)}</div>
      <p>取 <b>n</b> = ⟨1, 2, 2⟩ 與 <b>r</b><sub>0</sub> = (1, 1, 1)：1(<i>x</i> − 1) + 2(<i>y</i> − 1) + 2(<i>z</i> − 1) = 0，也就是</p>
      <div class="eq">${tex(String.raw`x + 2y + 2z = 5`)}</div>
      <p><i>x</i>、<i>y</i>、<i>z</i> 的係數就是法向量，所以可以直接從任何平面的方程式讀出法向量。從點 (<i>x</i><sub>0</sub>, <i>y</i><sub>0</sub>, <i>z</i><sub>0</sub>) 到平面 <i>ax</i> + <i>by</i> + <i>cz</i> = <i>d</i> 的距離如下；從原點出發則是 |0 − 5|/√9 = 5/3。</p>
      <div class="eq">${tex(String.raw`D = \frac{|a x_0 + b y_0 + c z_0 - d|}{\sqrt{a^2 + b^2 + c^2}}`)}</div>
      <p>要找出直線穿過平面的位置，就把它代入。對 1.5 節的直線：(1 + 2<i>t</i>) + 2<i>t</i> + 2(3 − <i>t</i>) = 5 給出 7 + 2<i>t</i> = 5，所以 <i>t</i> = ${M.TMEET}，點是 (${M.MEET.join(', ').replace(/-/g, '−')})。</p>`,
    cam: cam('plane', [1, 1, 1.2], 130, 22, 20), lit: 'pNormal', look: {}, scene: 'plane',
    fig: "x + 2y + 2z = 5 與它的法向量",
  },
  {
    kicker: '1.7', title: "二次曲面", sub: "二次方程式，從它們的截痕來看",
    body: `
      <p class="lede"><i>x</i>、<i>y</i>、<i>z</i> 的一次方程式是平面。二次方程式則是<b>二次曲面</b>。6 種形狀涵蓋了幾乎所有情形，每一種都靠它的<b>截痕</b>來辨認，也就是它與平面 <i>x</i> = <i>k</i>、<i>y</i> = <i>k</i> 或 <i>z</i> = <i>k</i> 相交的曲線。</p>
      ${rows(['surface', 'equation', 'traces'], [
        ['ellipsoid', "<i>x</i>²/4 + <i>y</i>²/4 + <i>z</i>² = 1", "全是橢圓"],
        ["橢圓拋物面", "<i>z</i> = <i>x</i>² + <i>y</i>²", "橫向是圓，縱向是拋物線"],
        ["雙曲拋物面", "<i>z</i> = <i>x</i>² − <i>y</i>²", "橫向是雙曲線，縱向是拋物線"],
        ['cone', "<i>z</i>² = <i>x</i>² + <i>y</i>²", "橫向是圓；穿過軸的兩條相交直線"],
        ["單葉雙曲面", "<i>x</i>² + <i>y</i>² − <i>z</i>² = 1", "橫向是圓，縱向是雙曲線"],
        ["雙葉雙曲面", "<i>z</i>² − <i>x</i>² − <i>y</i>² = 1", "|<i>z</i>| &gt; 1 時是圓，在其間沒有"]])}
      <p><b>鞍面</b> <i>z</i> = <i>x</i>² − <i>y</i>² 沿 <i>x</i> 軸上升、沿 <i>y</i> 軸下降，所以原點朝一個方向是極小值，朝另一個方向是極大值。第 4 章會把這樣的點稱為鞍點。</p>
      <p>圖中把一個曲面變成下一個。數一數負號。一個也沒有時，曲面是封閉的（橢球面）。有一個時，是單葉雙曲面。有兩個時，是雙葉雙曲面。當某個變數只以一次方出現時，曲面是拋物面。</p>`,
    cam: cam('quadric', [0, 0, 0.5], 128, 20, 19), lit: 'quad', look: {}, scene: 'quadric',
    fig: "5 個二次曲面，一個接著一個",
  },
];

const q = s => M.quadricAt(s.quadric);
export const PLATES = {
  box: { text: "一個頂點在原點、對角頂點在 P 的長方體。它的稜沿著座標軸，長度為 3、2 與 4。", facts: () => [['edges', '3, 2, 4'], ["底面對角線", `√13 ≈ ${f(Math.sqrt(13), 3)}`]] },
  walk: { text: "座標所描述的三步：沿 x 走 3，沿 y 走 2，沿 z 往上走 4。順序無關緊要；每條路線都停在同一個頂點。", facts: () => [['x', '3'], ['y', '2'], ['z', '4']] },
  diag: { text: "從 O 到 P 的直線路線，也就是長方體的體對角線。用兩次畢氏定理得到它的長度。", facts: () => [['|OP|²', '9 + 4 + 16 = 29'], ['|OP|', `√29 ≈ ${f(M.DIST0, 3)}`]] },
  pt: { text: "點 P(3, 2, 4)。從任何一點，往下落到地面，再走到每個軸，就能讀出它的座標。", facts: () => [["(x, y, z)", '(3, 2, 4)'], ["到 O 的距離", f(M.DIST0, 3)]] },
  u: { text: "向量 u = ⟨2, 1, 2⟩，從原點畫出。在別處畫出的同一個箭頭，是同一個向量。", facts: () => [['components', '⟨2, 1, 2⟩'], ['length', '3']] },
  v: { text: "向量 v = ⟨1, 3, 0⟩。它是平的，因為它的 z 分量是 0。一個複本滑到 u 的箭頭尖端，把兩者相加。", facts: () => [['components', '⟨1, 3, 0⟩'], ['length', `√10 ≈ ${f(M.LW, 3)}`]] },
  sum: { text: "u + v，從 u 的起點到被移動的 v 的終點：兩個向量所張成的平行四邊形的對角線。", facts: () => [["u + v", '⟨3, 4, 2⟩'], ['length', `√29 ≈ ${f(M.len(M.SUM), 3)}`]] },
  hat: { text: "單位向量 û = u/|u|：u 的方向，長度為 1。", facts: () => [['û', '⟨2/3, 1/3, 2/3⟩'], ['length', '1']] },
  dU: { text: "固定的向量 u = ⟨2, 1, 2⟩ 與穿過它的整條直線，v 的影子就落在這條直線上。", facts: () => [['u', '⟨2, 1, 2⟩'], ['|u|', '3']] },
  dV: { text: "v 保持長度 √10，同時它與 u 的夾角在改變。它與 u 的內積是 |u||v| cos θ。", facts: s => [['θ', `${f(M.deg(s.dot), 1)}°`], ["u · v", f(M.LU * M.LW * Math.cos(s.dot))]] },
  dProj: { text: "v 在 u 上的投影：從 v 的尖端向 u 所在直線作垂線的垂足。θ < 90° 時它沿著 u，θ > 90° 時它與 u 反向。", facts: s => [["純量分量", f(M.LW * Math.cos(s.dot))], ['projection', v3(M.mul(M.LW * Math.cos(s.dot) / 3, M.UHAT), 2)]] },
  xU: { text: "u = ⟨2, 1, 2⟩，平行四邊形的一邊。", facts: () => [['u', '⟨2, 1, 2⟩']] },
  xV: { text: "v，另一邊，朝 u 擺過去又擺開。它的長度保持 √10。", facts: s => [['θ', `${f(M.deg(s.cross), 1)}°`], ['v', v3(M.swing(s.cross), 2)]] },
  xPar: { text: "由 u 與 v 張成的平行四邊形。它的面積是底乘高：|u| · |v| sin θ。", facts: s => [['area', f(M.LU * M.LW * Math.sin(s.cross), 3)]] },
  xC: { text: "u × v，垂直於平行四邊形，畫成原長的 0.4。右手定則決定它指向哪一邊。", facts: s => { const c = M.cross(M.U, M.swing(s.cross)); return [["u × v", v3(c, 2)], ["|u × v|", f(M.len(c), 3)], ["(u × v) · u", f(M.dot(c, M.U))]]; } },
  lLine: { text: "直線 r(t) = ⟨1, 0, 3⟩ + t⟨2, 1, −1⟩，畫出 −2.6 ≤ t ≤ 1.6 的部分。它向兩端無限延伸。", facts: () => [['parametric', "x = 1 + 2t, y = t, z = 3 − t"]] },
  lR0: { text: "基點 r₀ = ⟨1, 0, 3⟩，在 t = 0 處。直線上任何其他的點也都可以當基點。", facts: () => [['r₀', '⟨1, 0, 3⟩']] },
  lTd: { text: "t 乘以方向向量，再加到 r₀ 上。隨著 t 變動，尖端沿著整條直線跑。", facts: s => [['t', f(s.line)], ['r(t)', v3(M.LINE(s.line), 2)]] },
  lSkew: { text: "第二條直線 ⟨0, 3, 1⟩ + s⟨1, −1, 1⟩。與第一條不平行，也永遠不相交：歪斜線只存在於三維或更高的維度。", facts: () => [["d₁ × d₂", '⟨0, −3, −3⟩'], ["最近距離", `1/√2 ≈ ${f(M.SKEW, 3)}`]] },
  pPlane: { text: "平面 x + 2y + 2z = 5。它的截距是 x = 5、y = 5/2 與 z = 5/2。", facts: () => [['equation', "x + 2y + 2z = 5"], ['through', '(1, 1, 1)']] },
  pNormal: { text: "法向量 n = ⟨1, 2, 2⟩ 在 r₀ = (1, 1, 1)，畫成原長的 0.6。它的分量就是方程式中的係數。", facts: () => [['n', '⟨1, 2, 2⟩'], ['|n|', '3']] },
  pMove: { text: "一個點 r 在平面內繞著 r₀ 轉圈，以及從 r₀ 指向它的向量 r − r₀。它始終垂直於 n。", facts: s => { const a = s.plane; return [["n · (r − r₀)", '0'], ["繞 r₀ 的角度", `${f(M.deg(a % (2 * Math.PI)), 0)}°`]]; } },
  pFoot: { text: "從原點到平面的最短線段沿著 n，並在 (5/9)⟨1, 2, 2⟩ 處與平面相交。", facts: () => [['foot', v3(M.FOOT, 3)], ['distance', `5/3 ≈ ${f(M.PDIST, 3)}`]] },
  pMeet: { text: "1.5 節的直線穿過平面的位置，是它的座標滿足 x + 2y + 2z = 5 之處，在 t = −1。", facts: () => [['t', `${M.TMEET}`], ['point', '(−1, −1, 4)']] },
  quad: { text: "一張曲面從每個二次曲面變成下一個。在每一個中，平行於某個座標平面的每個切片都是圓錐曲線：橢圓、拋物線或雙曲線。", facts: s => { const Q = M.QUADRICS[q(s).e < 0.5 ? q(s).k : q(s).next]; return [['surface', Q.name], ['equation', Q.eq]]; } },
};
