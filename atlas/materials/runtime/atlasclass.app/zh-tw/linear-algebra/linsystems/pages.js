// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d) || 0);                                              // a number inside LaTeX
const vec = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const NL = String.raw` \\ `;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const aug = A => String.raw`\left[\begin{array}{rr|r} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{array}\right]`;
// the camera: aimed at a page's sheet (dx, dy from its center), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);

export const PAGES = [
  {
    kicker: "第 1 章", title: "線性方程式", sub: "直線、平面與它們的交會處",
    body: `
      <p class="lede">線性方程式是把各個未知數各乘上一個數後相加，並令總和等於一個數：${tex.inline(String.raw`2x_1 - x_2 + 5x_3 = 7`)}。沒有平方，沒有未知數的乘積，也沒有平方根。<b>方程組</b>是必須同時成立的幾個這樣的方程式。</p>
      <p>三個未知數的每個方程式，在空間中是一個平面。圖形顯示了三個：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x_1 + x_2 + x_3 &= ${M.B3[0]} \\ x_1 - x_2 + 2x_3 &= ${M.B3[1]} \\ 2x_1 + x_2 - x_3 &= ${M.B3[2]} \end{aligned}`)}</div>
      <p>當右側改變時，平面會平行滑動而不轉動，三個平面的交點也隨之移動。當平面停在方程式所指定的位置時，它們恰好交於一點，${tex.inline(String.raw`(${M.X3.map(x => n(x)).join(', ')})`)}：檢查看看它是否滿足這三個方程式。</p>
      <p>線性代數研究這類方程組，以及描述它們的向量與矩陣。它是電腦圖學、資料擬合、搜尋引擎、機器學習、電路與量子力學的基礎，因為許多問題本身就是線性的，或者可以用線性的東西來近似後求解。</p>`,
    cam: cam('open', 13, { az: -28, el: 18, dy: 0.6 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "三個平面，一個點",
  },
  {
    kicker: '1.1', title: "線性方程組", sub: "一組解、無解，或無限多組解",
    body: `
      <p class="lede">方程組的<b>解</b>是一串數，使每個方程式同時成立。<b>解集合</b>就是所有的解。若兩個方程組有相同的解集合，就稱它們<b>等價</b>。</p>
      <p>有兩個未知數時，每個方程式是一條直線，解是在每條直線上的點。兩條直線只有三種相交的方式，在圖形中由左至右依序顯示：</p>
      <ul>
        <li><b>交於一點。</b>${tex.inline("x + y = 3")} 與 ${tex.inline("x - y = 1")} 交於 ${tex.inline(String.raw`(${M.CASE_X.join(', ')})`)}：恰有一組解。</li>
        <li><b>永不相交。</b>${tex.inline("x + y = 3")} 與 ${tex.inline("x + y = 1")} 平行。沒有任何一點的和同時是 3 與 1：無解。這個方程組<b>不一致</b>。</li>
        <li><b>處處相交。</b>${tex.inline("2x + 2y = 6")} 是第一個方程式的兩倍，是同一條直線。直線上的每一點都是解：有無限多組解。</li>
      </ul>
      <p>灰色的點沿著第一條直線移動。只有在它同時也落在藍色直線上時，它才是方程組的解。</p>
      <p>不論有多少方程式與未知數，同樣的三種結果都成立。線性方程組<b>無解、恰有一組解，或有無限多組解</b>；絕不會恰好有兩組解。若有兩組解，通過這兩點的直線上的每一點也都是解。</p>`,
    cam: cam('cases', 22, { az: 4 }), lit: 'c0Sol', look: {}, scene: 'cases',
    fig: "兩條直線交於一點、永不相交，或處處相交",
  },
  {
    kicker: '1.2', title: "列簡化與階梯形", sub: "化簡方程式，保留解",
    body: `
      <p class="lede">方程組以它的<b>增廣矩陣</b>儲存：先是係數，然後是一條豎線，再是右側的常數。三種<b>基本列運算</b>可以把它變成等價的方程組：把某一列換成它自己加上另一列的倍數（<b>取代</b>）、交換兩列（<b>互換</b>），以及把某一列乘上一個非零的數（<b>倍縮</b>）。</p>
      <p>每一種都可逆，而且保持每一個解，所以可以自由地用來化簡。取 ${tex.inline("x + 2y = 5")}，${tex.inline("3x - y = 1")}：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} &${aug(M.AUG)} \\ \xrightarrow{R_2 - 3R_1} &${aug(M.STEP1)} \\ \xrightarrow{-\frac{1}{7}R_2} &${aug(M.STEP2)} \\ \xrightarrow{R_1 - 2R_2} &${aug(M.STEP3)} \end{aligned}`)}</div>
      <p>最後的矩陣讀作 ${tex.inline(String.raw`x = ${n(M.ROWX[0])},\ y = ${n(M.ROWX[1])}`)}。圖形中每個運算都會轉動一條直線，但總是繞著同一個點 (1, 2)：新的一列是 (1, 2) 已經滿足的各列的組合。</p>
      <p>若全為零的列都在最下面，而且每一列的第一個非零元素（它的<b>樞軸</b>）都在上一列樞軸的右邊，則這個矩陣是<b>階梯形</b>。在<b>簡約階梯形</b>中，每個樞軸都是 1，而且是它所在行中唯一的非零元素。每個矩陣經列簡化，都恰好得到唯一的簡約階梯形。</p>
      <p>有樞軸的行屬於<b>基本變數</b>；其餘的是<b>自由變數</b>，可以取任何值。方程組一致，若且唯若沒有任何一列化簡成 ${tex.inline(String.raw`[\,0 \ \cdots \ 0 \mid c\,]`)} 且 ${tex.inline(String.raw`c \ne 0`)}；這時若沒有自由變數，就只有一組解，若至少有一個，就有無限多組解。這個程序稱為<b>高斯消去法</b>，不過中國數學家在約兩千年前就已在算籌上使用它，記載於《<i>九章算術</i>》。</p>`,
    cam: cam('rows', 12.5, { az: -6, dy: 0.4 }), lit: 'rSol', look: {}, scene: 'rows',
    fig: "列運算轉動的是直線，不是解",
  },
  {
    kicker: '1.3', title: "向量方程式", sub: "同一個方程組，沿著各行來讀",
    body: `
      <p class="lede">${tex.inline(String.raw`\mathbb{R}^n`)} 中的<b>向量</b>是 <i>n</i> 個數的列表，寫成一行。向量逐項相加，也逐項乘以純量。${tex.inline(String.raw`\mathbf{v}_1, \dots, \mathbf{v}_p`)} 的<b>線性組合</b>是 ${tex.inline(String.raw`c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p`)}，其中 ${tex.inline('c_i')} 為某些權重。</p>
      <p>上一頁的方程組，是在問各行的權重：</p>
      <div class="eq">${tex(String.raw`x_1${cv(M.A1)} + x_2${cv(M.A2)} = ${cv(M.BV)}`)}</div>
      <p>橫著讀，這又是那兩個方程式。當成向量來讀，它問的是：多少個 ${tex.inline(String.raw`\mathbf{a}_1 = ${cv(M.A1)}`)} 與多少個 ${tex.inline(String.raw`\mathbf{a}_2 = ${cv(M.A2)}`)} 相加等於 <b>b</b>？圖形把 ${tex.inline(String.raw`x_1\mathbf{a}_1`)} 與 ${tex.inline(String.raw`x_2\mathbf{a}_2`)} 首尾相接。用列簡化得到的權重，${tex.inline(String.raw`x_1 = ${n(M.W[0])}`)} 與 ${tex.inline(String.raw`x_2 = ${n(M.W[1])}`)}，它們恰好落在 <b>b</b> 上：</p>
      <div class="eq">${tex(String.raw`${n(M.W[0])}${cv(M.A1)} + ${n(M.W[1])}${cv(M.A2)} = ${cv(M.add(M.A1, M.scale(2, M.A2)))}`)}</div>
      <p>同一個問題的兩種圖像：<b>列的圖像</b>（直線相交）與<b>行的圖像</b>（箭頭組合）。向量方程式 ${tex.inline(String.raw`x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n = \mathbf{b}`)} 與增廣矩陣為 ${tex.inline(String.raw`[\,\mathbf{a}_1 \ \cdots \ \mathbf{a}_n \mid \mathbf{b}\,]`)} 的方程組有相同的解。</p>`,
    cam: cam('cols', 12.5, { az: 6, dy: 0.3 }), lit: 'vX1', look: {}, scene: 'cols',
    fig: "x₁a₁ + x₂a₂ = b，首尾相接",
  },
  {
    kicker: '1.4', title: "矩陣方程式 Ax = b", sub: "與各行的生成空間",
    body: `
      <p class="lede">各行為 ${tex.inline(String.raw`\mathbf{a}_1, \dots, \mathbf{a}_n`)} 的矩陣 <i>A</i> 與 ${tex.inline(String.raw`\mathbb{R}^n`)} 中的向量 <b>x</b> 的乘積，是以 <b>x</b> 的各項為權重的各行組合：${tex.inline(String.raw`A\mathbf{x} = x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n`)}。所以方程組、向量方程式與<b>矩陣方程式</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)}，是同一個問題的三種寫法。</p>
      <p>一組向量的<b>生成空間</b>，是它們的所有線性組合。${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} 有解，若且唯若 <b>b</b> 在 <i>A</i> 各行的生成空間中。</p>
      <p>圖形中，${tex.inline(String.raw`\mathbf{a}_1 = ${cv(M.S1)}`)} 與 ${tex.inline(String.raw`\mathbf{a}_2 = ${cv(M.S2)}`)} 張成一個通過原點的平面，即平面 ${tex.inline("x_3 = x_1 + x_2")}。紅色箭頭是權重在游走的一個組合；它從不離開這個平面。向量 ${tex.inline(String.raw`${cv(M.BIN)} = \mathbf{a}_1 + \mathbf{a}_2`)} 在平面上。向量 ${tex.inline(cv(M.BOUT))} 不在，因為 ${tex.inline(`${M.BOUT[0]} + ${M.BOUT[1]} \\ne ${M.BOUT[2]}`)}，列簡化也這樣說：</p>
      <div class="eq">${tex(String.raw`\left[\begin{array}{rr|r} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \end{array}\right] \xrightarrow{R_3 - R_1 - R_2} \left[\begin{array}{rr|r} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & ${n(M.offBy(M.BOUT))} \end{array}\right]`)}</div>
      <p>最後一列說 ${tex.inline(`0 = ${n(M.offBy(M.BOUT))}`)}：無解。對於 <i>m</i> × <i>n</i> 矩陣，下列敘述全真或全假：${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} 對每個 <b>b</b> 都有解；各行張成 ${tex.inline(String.raw`\mathbb{R}^m`)}；<i>A</i> 的每一列都有樞軸。兩個行向量永遠無法張成 ${tex.inline(String.raw`\mathbb{R}^3`)}：三列最多只能有兩個樞軸。</p>`,
    cam: cam('span', 11.5, { az: -32, el: 20, dy: 0.2 }), lit: 'sComb', look: {}, scene: 'span',
    fig: "兩個向量張成 R³ 中的一個平面",
  },
  {
    kicker: '1.5', title: "線性方程組的解集合", sub: "一個特解加上齊次解",
    body: `
      <p class="lede">方程組 ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} 稱為<b>齊次</b>方程組。它一定有<b>零解</b> ${tex.inline(String.raw`\mathbf{x} = \mathbf{0}`)}，而且只有在有自由變數時才有其他解。</p>
      <p>取單一方程式 ${tex.inline("x_1 + 2x_2 = 0")}。令 ${tex.inline("x_2 = t")} 為自由變數；則 ${tex.inline("x_1 = -2t")}，而每個解都是</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = t${cv(M.NULLV)}`)}</div>
      <p>這是<b>參數向量式</b>：通過原點的直線，在圖形中是藍色。現在把右側改為 ${M.EQ[2]}：${tex.inline(`x_1 + 2x_2 = ${M.EQ[2]}`)}。其中一個解是 ${tex.inline(String.raw`\mathbf{p} = ${cv(M.PART)}`)}，因為 ${tex.inline(`${M.PART[0]} + 2(${M.PART[1]}) = ${M.EQ[2]}`)}。所有的解是</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = \mathbf{p} + t\mathbf{v} = ${cv(M.PART)} + t${cv(M.NULLV)}`)}</div>
      <p>紅色的直線：就是藍色直線平移 <b>p</b>。圖形移動 <i>t</i>：藍色箭頭 ${tex.inline(String.raw`t\mathbf{v}`)} 是齊次解，而從 <b>p</b> 的箭頭尖端出發的同一個箭頭，會終止在紅色直線上。</p>
      <p>每個一致的方程組都是如此：<b>${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} 的解</b>是<b>一個特解加上 ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} 的每一個解</b>。原因只需要一行：若 ${tex.inline(String.raw`A\mathbf{p} = \mathbf{b}`)} 且 ${tex.inline(String.raw`A\mathbf{v} = \mathbf{0}`)}，則 ${tex.inline(String.raw`A(\mathbf{p} + \mathbf{v}) = \mathbf{b} + \mathbf{0} = \mathbf{b}`)}。</p>`,
    cam: cam('sols', 14.5, { az: 5, dy: 0.2 }), lit: 'xT', look: {}, scene: 'sols',
    fig: "x = p + tv，與 x = tv 並列",
  },
  {
    kicker: '1.6', title: "線性獨立", sub: "沒有任何向量是多餘的",
    body: `
      <p class="lede">若使 ${tex.inline(String.raw`c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p = \mathbf{0}`)} 的權重只有全為零的那一組，則向量 ${tex.inline(String.raw`\mathbf{v}_1, \dots, \mathbf{v}_p`)} <b>線性獨立</b>。若有某些不全為零的權重使和為零，這些向量就<b>線性相依</b>，而那個等式稱為<b>相依關係</b>。</p>
      <p>取 ${tex.inline(String.raw`\mathbf{v}_1 = ${cv(M.V1)},\ \mathbf{v}_2 = ${cv(M.V2)},\ \mathbf{v}_3 = ${cv(M.V3)}`)}。因為 ${tex.inline(String.raw`\mathbf{v}_3 = \mathbf{v}_1 + \mathbf{v}_2`)}，</p>
      <div class="eq">${tex(String.raw`\mathbf{v}_1 + \mathbf{v}_2 - \mathbf{v}_3 = \mathbf{0}`)}</div>
      <p>圖形中，三個加權的向量首尾相接，圍成一個迴圈，終點回到起點。這就是相依的樣子：其中一個向量是其他向量的組合，對它們的生成空間沒有任何貢獻。這裡 ${tex.inline(String.raw`\mathbf{v}_1`)} 與 ${tex.inline(String.raw`\mathbf{v}_2`)} 單獨就已經張成整個 ${tex.inline(String.raw`\mathbb{R}^2`)}。</p>
      <p>檢驗的方法是列簡化：<i>A</i> 的各行獨立，若且唯若 ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} 只有零解，也就是每一行都有樞軸。幾個捷徑：</p>
      <ul>
        <li>兩個向量相依，若且唯若其中一個是另一個的倍數。</li>
        <li>任何含有 <b>0</b> 的集合都相依。</li>
        <li>向量個數多於分量個數時，一定相依：${tex.inline(String.raw`\mathbb{R}^n`)} 中的 <i>p</i> 個向量，若 ${tex.inline("p > n")}，就不可能全都有樞軸，因為只有 <i>n</i> 列。像這樣 ${tex.inline(String.raw`\mathbb{R}^2`)} 中的三個向量，不必做任何計算就知道相依。</li>
      </ul>`,
    cam: cam('indep', 11.5, { az: -6, dy: 0.3 }), lit: 'iL3', look: {}, scene: 'indep',
    fig: "一個相依關係，圍成迴圈",
  },
];

const sol = s => M.solve(M.P3, M.openB(P('open', s)));
const at = v => `(${v.map(x => g(x, 2)).join(', ')})`;
export const PLATES = {
  // opener
  oPlane0: { text: "x₁ + x₂ + x₃ = 6：座標之和為 6 的每一點。它的法向量 ⟨1, 1, 1⟩ 就是係數所成的列。", facts: () => [['normal', '⟨1, 1, 1⟩'], ["右邊", `${M.B3[0]}`]] },
  oPlane1: { text: "x₁ − x₂ + 2x₃ = 5。改變右側，會使平面沿著法向量 ⟨1, −1, 2⟩ 滑動，而不會轉動。", facts: s => [['normal', '⟨1, −1, 2⟩'], ["目前的右側", g(M.openB(P('open', s))[1], 2)]] },
  oPlane2: { text: "2x₁ + x₂ − x₃ = 1，第三個平面。任兩個平面交於一條直線；第三個平面與這條直線交於一點。", facts: s => [['normal', '⟨2, 1, −1⟩'], ["目前的右側", g(M.openB(P('open', s))[2], 2)]] },
  oPoint: { text: "三個平面共有的那一點。因為沒有任何一個平面的法向量是另外兩個的組合，所以不論平面如何滑動，永遠恰好有一個。", facts: s => [["(x₁, x₂, x₃)", at(sol(s))], ["靜止", '(1, 2, 3)']] },
  // 1.1
  c0L1: { text: "x + y = 3：座標之和為 3 的所有點。", facts: () => [['slope', '−1'], ['y-intercept', '3']] },
  c0L2: { text: "x − y = 1，斜率 1。斜率不同：兩條直線恰好相交一次。", facts: () => [['slope', '1'], ['y-intercept', '−1']] },
  c0Sol: { text: "兩條直線共有的那一點：2 + 1 = 3 且 2 − 1 = 1。", facts: () => [["(x, y)", '(2, 1)']] },
  c0Ride: { text: "沿著 x + y = 3 移動的一個點。只有在 (2, 1) 時它才是方程組的解。", facts: s => { const x = M.rideX(P('cases', s)); return [["(x, y)", at([x, 3 - x])], ["x − y", g(2 * x - 3, 2)]]; } },
  c1L1: { text: "x + y = 3。", facts: () => [['slope', '−1']] },
  c1L2: { text: "x + y = 1：斜率相同，截距不同。平行線永不相交。", facts: () => [['slope', '−1'], ['y-intercept', '1']] },
  c1Ride: { text: "第一條直線上的每一點都有 x + y = 3，絕不是 1：這個方程組不一致。", facts: s => { const x = M.rideX(P('cases', s)); return [["x + y", '3'], ['needed', '1']]; } },
  c2L1: { text: "x + y = 3。", facts: () => [['slope', '−1']] },
  c2L2: { text: "2x + 2y = 6 就是 x + y = 3 乘以 2：同樣的點，同一條直線。", facts: () => [['slope', '−1'], ['y-intercept', '3']] },
  c2Ride: { text: "直線上的每一點都是兩個方程式的解：有無限多組解，每個 x 各一組。", facts: s => { const x = M.rideX(P('cases', s)); return [["(x, y)", at([x, 3 - x])], ["2x + 2y", '6']]; } },
  // 1.2
  rR1: { text: "第 1 列。最後一步從它減去 2 × 第 2 列，剩下 x = 1：一條鉛直線。", facts: s => [['row', `[${M.rowsAt(P('rows', s))[0].map(x => g(x, 2)).join(', ')}]`]] },
  rR2: { text: "第 2 列。減去 3 × 第 1 列消去 x，剩下 −7y = −14：一條水平線，y = 2。", facts: s => [['row', `[${M.rowsAt(P('rows', s))[1].map(x => g(x, 2)).join(', ')}]`], ['step', M.rowStage(P('rows', s))]] },
  rSol: { text: "解。每個列運算都是把某一列換成幾列的組合，而 (1, 2) 滿足的方程式，其任何組合也被 (1, 2) 滿足。", facts: () => [['x', '1'], ['y', '2']] },
  // 1.3
  vCols: { text: "係數矩陣的各行，a₁ = ⟨1, 3⟩ 與 a₂ = ⟨2, −1⟩：x 的係數與 y 的係數。", facts: () => [['a₁', vec(M.A1)], ['a₂', vec(M.A2)]] },
  vX1: { text: "x₁ 個 a₁。x₁ 增加時，會沿著通過 a₁ 的直線滑動。", facts: s => [['x₁', g(M.wts(P('cols', s))[0], 2)], ['x₁a₁', vec(M.scale(M.wts(P('cols', s))[0], M.A1).map(v => +v.toFixed(2)))]] },
  vX2: { text: "x₂ 個 a₂，從 x₁a₁ 結束的地方開始。當 x₁ = 1 且 x₂ = 2 時，兩者合起來到達 b。", facts: s => [['x₂', g(M.wts(P('cols', s))[1], 2)], ['x₂a₂', vec(M.scale(M.wts(P('cols', s))[1], M.A2).map(v => +v.toFixed(2)))]] },
  vB: { text: "右側當作向量，b = ⟨5, 1⟩。", facts: () => [["1·a₁ + 2·a₂", vec(M.add(M.A1, M.scale(2, M.A2)))]] },
  // 1.4
  sPlane: { text: "a₁ 與 a₂ 的每一個組合。每個點都有 x₃ = x₁ + x₂，因為兩個行向量都是如此。它通過原點（兩個權重都是 0）。", facts: () => [['equation', "x₃ = x₁ + x₂"], ['dimension', '2']] },
  sVecs: { text: "兩個行向量。兩者都不是對方的倍數，所以合起來張成一個平面，而不只是一條直線。", facts: () => [['a₁', vec(M.S1)], ['a₂', vec(M.S2)]] },
  sComb: { text: "組合 s·a₁ + t·a₂，s 與 t 在游走。不論權重怎麼變，箭頭尖端都留在平面上。", facts: s => { const [a, b] = M.comb(P('span', s)); return [['s', g(a, 2)], ['t', g(b, 2)], ['sum', vec(M.add(M.scale(a, M.S1), M.scale(b, M.S2)).map(v => +v.toFixed(2)))]]; } },
  sIn: { text: "⟨1, 1, 2⟩ = a₁ + a₂。它在生成空間中，所以 Ax = b 有解 x = ⟨1, 1⟩。", facts: () => [["x₁ + x₂", '2'], ['x₃', '2']] },
  sOut: { text: "⟨1, 1, 0⟩ 不在平面上：在它的正上方，平面的高度是 2，⟨1, 1, 2⟩ 就在那裡，而它的高度是 0。沒有任何權重能到達它。", facts: () => [["x₁ + x₂", '2'], ['x₃', '0']] },
  // 1.5
  xHom: { text: "x₁ + 2x₂ = 0 的解：通過原點、方向為 v = ⟨−2, 1⟩ 的直線。", facts: () => [['v', vec(M.NULLV)], ['through', '(0, 0)']] },
  xSol: { text: "x₁ + 2x₂ = 4 的解：方向相同，通過 p。與齊次直線平行，不通過原點。", facts: s => [['x', at(M.solAt(M.tSol(P('sols', s))))], ["x₁ + 2x₂", '4']] },
  xP: { text: "一個特解，p = ⟨2, 1⟩。換成任何其他的特解也行：⟨4, 0⟩ 得到同一條直線。", facts: () => [['p', vec(M.PART)]] },
  xT: { text: "t·v，齊次方程式的一個解，從原點畫一次，再從 p 畫一次。", facts: s => [['t', g(M.tSol(P('sols', s)), 2)], ['t·v', at(M.homAt(M.tSol(P('sols', s))))]] },
  // 1.6
  iVecs: { text: "R² 中的三個向量。每個只有兩個分量，所以最多兩個樞軸：它們一定相依。", facts: () => [['v₁', vec(M.V1)], ['v₂', vec(M.V2)], ['v₃', vec(M.V3)]] },
  iL1: { text: "第一段，v₁ 的權重為 1。", facts: () => [['weight', '1']] },
  iL2: { text: "第二段，v₂ 的權重為 1，從 v₁ 的箭頭尖端出發。合起來到達 ⟨3, 3⟩ = v₃。", facts: () => [['weight', '1'], ["至目前為止", vec(M.V3)]] },
  iL3: { text: "v₃ 的權重為 −1，使路徑回到起點：v₁ + v₂ − v₃ = 0，是一個相依關係。", facts: () => [['weight', '−1'], ['total', '⟨0, 0⟩']] },
};
