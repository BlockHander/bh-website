// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const pt = (x, y) => `(${[x, y].map(v => (v < 0 ? '−' : '') + Math.abs(v)).join(', ')})`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "第 4 章", title: "梯度與最佳化", sub: "哪邊是上坡，頂端在哪裡",
    body: `
      <p class="lede">站在山坡上，你可以朝任何方向踏出一步，每個方向都有它自己的斜率。一個向量，也就是<b>梯度</b>，一次就包含了所有這些斜率。</p>
      <p>圖中站在第 3 章那座山的 (1, 1) 處。當藍色的方向在地面上轉動時，紅色的切線顯示山朝那個方向升或降得有多陡。當藍色箭頭與梯度對齊時，上坡最陡。</p>
      <p>本章的後半用梯度來找曲面的最高點與最低點。在區域內部，找梯度為零的地方。在邊界上或有限制條件時，用<b>拉格朗日乘數</b>。</p>`,
    cam: cam('dir', [0.6, 0.6, 1.4], 140, 26, 18), lit: 'dSlope', look: {}, scene: 'dir',
    fig: "每個方向上的斜率",
  },
  {
    kicker: '4.1', title: "方向導數", sub: "任何方向上的斜率",
    body: `
      <p class="lede">偏導數給出朝東與朝北的斜率。對朝向其他任何方向的單位向量 <b>u</b> = ⟨<i>a</i>, <i>b</i>⟩，斜率是<b>方向導數</b>：</p>
      <div class="eq">${tex(String.raw`D_{\mathbf u}f = f_x a + f_y b = \nabla f \cdot \mathbf u`)}</div>
      <p>在 (1, 1)，∇<i>f</i> = ⟨−1/4, −3/4⟩。面向東北，<b>u</b> = ⟨1, 1⟩/√2：</p>
      <div class="eq">${tex(String.raw`D_{\mathbf u}f = \frac{-\tfrac14 - \tfrac34}{\sqrt2} = -\frac1{\sqrt2} \approx ${f(M.U45, 3)}`)}</div>
      <p>面向 ⟨3, 4⟩/5 得到 −3/20 − 3/5 = ${f(M.U34)}。方向必須是<i>單位</i>向量。否則答案會被它的長度放大或縮小。</p>
      <p>因為 ∇<i>f</i> · <b>u</b> = |∇<i>f</i>| cos θ，當 <b>u</b> 沿著 ∇<i>f</i> 時，斜率最大，為 |∇<i>f</i>| = √10/4 ≈ ${f(M.GN, 3)}。朝相反方向時最負，與 ∇<i>f</i> 成直角、也就是沿著等值線時為零。讀數會隨方向轉一整圈而跟著斜率變化。</p>`,
    cam: cam('dir', [0.6, 0.6, 1.4], 155, 20, 16), lit: 'dU', look: {}, scene: 'dir',
    fig: "D_u f = ∇f · u",
  },
  {
    kicker: '4.2', title: "梯度", sub: "最陡上升，橫越等值線",
    body: `
      <p class="lede"><b>梯度</b>把偏導數收集成地面上的一個向量：</p>
      <div class="eq">${tex(String.raw`\nabla f = \langle f_x,\ f_y\rangle = \left\langle -\frac x2 + \frac y4,\ -y + \frac x4 \right\rangle`)}</div>
      <p>由 4.1 可得兩個事實。∇<i>f</i> 指向 <i>f</i> 增加最快的方向，它的長度就是那個最快的變化率。而且 ∇<i>f</i> <b>垂直於通過該點的等值線</b>，因為沿著等值線，變化率為零。</p>
      <p>在地圖上，紅色的梯度箭頭以直角橫越每條藍色等高線。等高線擠在一起的地方，箭頭最長。墨色的球從 (1.8, −1.6) 出發，沿著它們往上走，並彎向山頂。那就是水倒過來會走的路徑。</p>
      <p>在三個變數中，∇<i>F</i> 垂直於<b>等值面</b> <i>F</i>(<i>x</i>, <i>y</i>, <i>z</i>) = <i>k</i>，因此它是切平面的法向量。對球面 <i>x</i>² + <i>y</i>² + <i>z</i>² = 9 在 (2, 2, 1) 處，∇<i>F</i> = ⟨4, 4, 2⟩，切平面是 2<i>x</i> + 2<i>y</i> + <i>z</i> = 9。</p>`,
    cam: cam('grad', [0, 0, 0], 150, 58, 16), lit: 'gField', look: {}, scene: 'grad',
    fig: "等高線圖上的梯度場",
  },
  {
    kicker: '4.3', title: "局部極值與鞍點", sub: "二階導數檢驗",
    body: `
      <p class="lede">在光滑的局部極大值或極小值處，曲面是水平的，所以兩個偏導數都是 0。這些 ∇<i>f</i> = <b>0</b> 的點，就是<b>臨界點</b>。對</p>
      <div class="eq">${tex(String.raw`g(x, y) = \frac{x^3 - 3x - y^3 + 3y}{4}`)}</div>
      <p><i>g<sub>x</sub></i> = (3<i>x</i>² − 3)/4 與 <i>g<sub>y</sub></i> = (3 − 3<i>y</i>²)/4 在 <i>x</i> = ±1、<i>y</i> = ±1 處為零：共四個臨界點。<b>二階導數檢驗</b>用 <i>D</i> = <i>f<sub>xx</sub></i><i>f<sub>yy</sub></i> − <i>f<sub>xy</sub></i>² 把它們分類：</p>
      ${rows(['point', "<i>D</i>", "<i>f<sub>xx</sub></i>", 'type'], M.CRIT.map(c => [pt(c.x, c.y), f(c.D), f(c.fxx, 1), c.kind]))}
      <p>若 <i>D</i> &gt; 0，該點是極大值（<i>f<sub>xx</sub></i> &lt; 0）或極小值（<i>f<sub>xx</sub></i> &gt; 0）。若 <i>D</i> &lt; 0，它是<b>鞍點</b>，朝一個方向上升，朝另一個方向下降。若 <i>D</i> = 0，檢驗無法判斷。</p>
      <p>小圓環顯示了這一點。極大值周圍的圓環都在它中心之下，極小值周圍的圓環都在它之上。鞍點周圍的圓環每繞一圈會升降兩次。</p>`,
    cam: cam('crit', [0, 0, 0], 135, 30, 17), lit: 'cSad1', look: {}, scene: 'crit',
    fig: "一個山峰、一個坑與兩個鞍點",
  },
  {
    kicker: '4.4', title: "絕對極值", sub: "在封閉有界的區域上",
    body: `
      <p class="lede">在<b>封閉</b>（包含邊界）且<b>有界</b>的區域上，連續函數一定會取到絕對最大值與絕對最小值。這就是<b>極值定理</b>。候選點是內部的臨界點與邊界上最好的點。</p>
      <p>取圓盤 <i>x</i>² + <i>y</i>² ≤ 4 上的 <i>h</i> = <i>x</i>² + 2<i>y</i>² − 2<i>x</i>。</p>
      <p><b>內部</b>：<i>h<sub>x</sub></i> = 2<i>x</i> − 2 = 0 與 <i>h<sub>y</sub></i> = 4<i>y</i> = 0 給出 (1, 0)，那裡 <i>h</i> = −1。</p>
      <p><b>邊界上</b>：<i>y</i>² = 4 − <i>x</i>²，所以 −2 ≤ <i>x</i> ≤ 2 時 <i>h</i> = 8 − <i>x</i>² − 2<i>x</i>。它的導數 −2<i>x</i> − 2 在 <i>x</i> = −1 處為 0，那裡 <i>h</i> = 9。區間的兩端給出 <i>h</i>(2, 0) = 0 與 <i>h</i>(−2, 0) = 8。</p>
      ${rows(['candidate', '(1, 0)', '(−1, ±√3)', '(2, 0)', '(−2, 0)'], [["<i>h</i>", '−1', '9', '0', '8']])}
      <p>最大值是 9，在邊界上的 (−1, ±√3)。最小值是 −1，在內部的 (1, 0)。繞著圖形邊緣跑的那個點，會經過所有邊界上的值而起伏。</p>`,
    cam: cam('abs', [0, 0, 1.2], 125, 22, 19), lit: 'aEdge', look: {}, scene: 'abs',
    fig: "最低在內部，最高在邊緣",
  },
  {
    kicker: '4.5', title: "拉格朗日乘數", sub: "限制條件上的最佳點",
    body: `
      <p class="lede">要在留在曲線 <i>g</i>(<i>x</i>, <i>y</i>) = <i>k</i> 上的同時，讓 <i>f</i>(<i>x</i>, <i>y</i>) 盡可能大，就沿著曲線走，並觀察你穿過的 <i>f</i> 的等值線。在最佳點，你不再穿過它們：等值線剛好與限制條件<b>相切</b>。相切的曲線有平行的法向量，所以</p>
      <div class="eq">${tex(String.raw`\nabla f = \lambda\,\nabla g, \qquad g(x, y) = k`)}</div>
      <p>在圓 <i>x</i>² + <i>y</i>² = 2 上使 <i>f</i> = <i>xy</i> 最大。那麼 ⟨<i>y</i>, <i>x</i>⟩ = λ⟨2<i>x</i>, 2<i>y</i>⟩，所以 <i>y</i> = 2λ<i>x</i> 且 <i>x</i> = 2λ<i>y</i>。合起來得到 <i>x</i>² = <i>y</i>²。加上限制條件，<i>x</i>² = <i>y</i>² = 1：</p>
      ${rows(['point', '(1, 1), (−1, −1)', '(1, −1), (−1, 1)'], [["<i>xy</i>", "最大值 1", "最小值 −1"], ['λ', '1/2', '−1/2']])}
      <p>圖中紅色的 ∇<i>f</i> 與藍色的 ∇<i>g</i> 沿著圓移動。它們恰好在圓與紅色雙曲線 <i>xy</i> = ±1 相切的地方對齊，這些就是圓在極端處碰到的 <i>f</i> 的等值線。</p>
      <p>λ 有它的意義：它是最佳值隨限制值 <i>k</i> 改變而變化的速率。</p>`,
    cam: cam('lagr', [0, 0, 0], 150, 48, 16), lit: 'lGrads', look: {}, scene: 'lagr',
    fig: "∇f 平行於 ∇g",
  },
];

export const PLATES = {
  dSurf: { text: "第 3 章的山，與我們站的點 (1, 1, 2.5)。", facts: () => [['f(1, 1)', '2.5'], ["∇f(1, 1)", '⟨−0.25, −0.75⟩']] },
  dU: { text: "地面上的單位向量 u，轉一整圈。每個方向都有自己的斜率。", facts: s => [['u', `⟨${f(Math.cos(s.dir))}, ${f(Math.sin(s.dir))}⟩`]] },
  dSlope: { text: "山在方向 u 上的切線。它的斜率是 D_u f = ∇f · u，介於 −|∇f| 與 |∇f| 之間。", facts: s => [["D_u f", f(M.DU(s.dir), 3)], ["最大可能值", f(M.GN, 3)]] },
  dGrad: { text: "∇f(1, 1) = ⟨−1/4, −3/4⟩，畫成兩倍長。面向這個方向時斜率最陡，為 √10/4。", facts: () => [['|∇f|', f(M.GN, 4)], ['direction', `與 +x 夾 ${f(M.UPHILL * 180 / Math.PI, 1)}°`]] },
  gMap: { text: "山在高度 0.5 到 2.5 的等值線，從上方看。", facts: () => [['top', '(0, 0)']] },
  gField: { text: "每個格點上的梯度，畫成原長的 0.6。它筆直指向上坡，以直角橫越每條等值線，只在山頂為零。", facts: () => [["∇f(1, 1)", '⟨−0.25, −0.75⟩'], ["∇f(0, 0)", '⟨0, 0⟩']] },
  gClimb: { text: "一條永遠沿著 ∇f 前進的路徑。它以直角穿過每條等值線，終點在山頂，那裡 ∇f = 0。", facts: s => [['progress', `${f(100 * s.grad, 0)}%`]] },
  cSurf: { text: "g(x, y) = (x³ − 3x − y³ + 3y)/4，截取在 −1.6 ≤ z ≤ 1.6。它的梯度在四個點為零。", facts: () => [['g_x', "(3x² − 3)/4"], ['g_y', "(3 − 3y²)/4"]] },
  cMax: { text: "局部極大值：D > 0 且 g_xx < 0。附近每個點都比較低；它周圍的圓環都在它之下。", facts: () => [['g(−1, 1)', '1'], ['D', '2.25']] },
  cMin: { text: "局部極小值：D > 0 且 g_xx > 0。它周圍的圓環都在它之上。", facts: () => [['g(1, −1)', '−1'], ['D', '2.25']] },
  cSad1: { text: "鞍點：D < 0。沿 x 方向曲面向上彎（g_xx > 0），沿 y 方向向下彎（g_yy < 0）。圓環每繞一圈升降兩次。", facts: () => [['g(1, 1)', '0'], ['D', '−2.25']] },
  cSad2: { text: "另一個鞍點，在 (−1, −1)：這裡曲面沿 x 方向向下彎，沿 y 方向向上彎。", facts: () => [['g(−1, −1)', '0'], ['D', '−2.25']] },
  aSurf: { text: "h(x, y) = x² + 2y² − 2x 在半徑為 2 的圓盤上，畫成三分之一的高度。", facts: () => [['h_x', "2x − 2"], ['h_y', '4y']] },
  aEdge: { text: "圓盤的邊界，抬到曲面上。在它上面 h = 8 − x² − 2x，是一個單變數函數。", facts: s => { const x = M.HR * Math.cos(s.abs), y = M.HR * Math.sin(s.abs); return [['point', `(${f(x)}, ${f(y)})`], ['h', f(M.Hf(x, y))]]; } },
  aMin: { text: "圓盤內部唯一的臨界點，也是所有點中最低的。", facts: () => [['(1, 0)', "h = −1"]] },
  aMax: { text: "最高點，在邊界上，8 − x² − 2x 在 x = −1 達到峰值。內部的臨界點不可能找到它們。", facts: () => [['(−1, ±√3)', "h = 9"]] },
  lSurf: { text: "z = xy，一個鞍面。沒有限制條件時，它根本沒有最大值。", facts: () => [['∇(xy)', "⟨y, x⟩"]] },
  lCon: { text: "地面上的限制條件 x² + y² = 2，以及抬到曲面上的樣子。抬起的曲線上升兩次、下降兩次。", facts: s => [["此處的 xy", f(Math.cos(s.lagr) * Math.sin(s.lagr) * 2)]] },
  lLevel: { text: "雙曲線 xy = 1 與 xy = −1。每條與圓相切於兩點，那就是受限制的極值。", facts: () => [['max', "在 (1, 1)、(−1, −1) 為 1"], ['min', "在 (1, −1)、(−1, 1) 為 −1"]] },
  lGrads: { text: "∇f（紅色，縮放 0.75）與 ∇g（藍色，縮放 0.3）在沿圓移動的一點上。它們平行的地方，∇f = λ∇g。", facts: s => { const t = s.lagr, x = M.LR * Math.cos(t), y = M.LR * Math.sin(t); return [['∇f', `⟨${f(y)}, ${f(x)}⟩`], ['∇g', `⟨${f(2 * x)}, ${f(2 * y)}⟩`]]; } },
};
