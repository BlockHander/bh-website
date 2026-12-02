// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const HT = M.HT;

export const PAGES = [
  {
    kicker: "第 5 章", title: "聯合分布", sub: "同時看兩個變數",
    body: `
      <p class="lede">1888 年，法蘭西斯·高爾頓在測量前臂與身高時，用一個數來描述兩種測量值一起變動的緊密程度。他稱之為「co-relation」；我們稱它為 <b>相關係數</b>。</p>
      <p>圖中每個紅點是一對 (X, Y) 的一次抽樣。X 與 Y 各自是標準常態；變的是它們如何綁在一起。在 ρ = 0.9 時，點雲是一道緊密向上的條紋；在 0 時是圓的；在 −0.9 時則向下傾斜。</p>
      <p>一次只看一個變數，分不出這些情形：在每個畫面中，單獨的 X 與單獨的 Y 分布都相同。不同的是它們的 <b>聯合分布</b>。</p>
      <p>這一章用聯合、邊際與條件分布來描述成對的隨機變數，用共變異數與相關係數衡量它們如何一起變動，用卷積把它們相加，並先對其中一個設條件來計算平均數與變異數。</p>
`,
    cam: { target: [ST.cloud + 0.4, 3.4, 0], az: -8, el: 6, dist: 40 }, lit: 'points', look: {}, scene: 'cloud',
    fig: "相關係數，從 −0.9 到 0.9",
  },
  {
    kicker: '5.1', title: "聯合分布與邊際分布", sub: "每一對的表",
    body: `
      <p class="lede">兩個離散型隨機變數的 <b>聯合 PMF</b> 是 <i>p</i>(<i>x</i>, <i>y</i>) = P(X = <i>x</i>, Y = <i>y</i>)，對每一對值都有定義。它不會是負的，在所有數對上加起來是 1。</p>
      <p>擲兩顆骰子。令 L 為較小的點數，H 為較大的點數。L = H 的一對，例如 (3, 3)，只來自一種結果，所以機率是 1/36。L &lt; H 的一對，例如 (2, 5)，來自兩種結果，(2, 5) 與 (5, 2)，所以是 2/36。L &gt; H 的一對是不可能的。圖形在這張表的每個格子上立起一根長條。</p>
      <p>一個變數的 <b>邊際</b> PMF，是把聯合 PMF 對另一個變數加總而得：</p>
      <div class="eq">${tex(String.raw`P(H = j) = \sum_i P(L = i, H = j) = \frac{2j - 1}{36}, \qquad P(L = i) = \frac{13 - 2i}{36}`)}</div>
      <p>沿著每一欄往下加，得到後方的藍色長條；沿著每一列往旁邊加，得到側面的藍色長條。較大的骰子偏高：E(H) = 161/36 = ${f(M.EH, 3)}；較小的偏低，E(L) = 91/36 = ${f(M.EL, 3)}。它們加起來是 7，因為 L + H 就是兩顆骰子的和。</p>
      <p>對連續型的 X 與 Y，聯合 PDF <i>f</i>(<i>x</i>, <i>y</i>) 把機率變成曲面下的體積，邊際 PDF 則對另一個變數積分掉：<i>f</i><sub>X</sub>(<i>x</i>) = ∫ <i>f</i>(<i>x</i>, <i>y</i>) <i>dy</i>。</p>
`,
    cam: { target: [ST.grid + 2.4, 1.6, 0.4], az: -12, el: 26, dist: 44 }, lit: 'margH', look: {}, scene: 'grid',
    fig: "兩顆骰子中較小與較大的",
  },
  {
    kicker: '5.2', title: "條件分布與獨立", sub: "一個變數，已知另一個",
    body: `
      <p class="lede">固定一個變數的值，來看另一個。在 L = <i>i</i> 的條件下，H 的 <b>條件 PMF</b> 是聯合表中的一個切片，重新縮放到加起來等於 1：</p>
      <div class="eq">${tex(String.raw`P(H = j \mid L = i) = \frac{P(L = i, H = j)}{P(L = i)}`)}</div>
      <p>圖中的紅色切片依序走過 L = 1 到 6，右邊的板子顯示它除以 P(L = <i>i</i>) 之後的樣子。已知 L = 2，H 是 2 的機率是 1/9，3 到 6 各自的機率是 2/9，所以 E(H | L = 2) = ${f(M.E_H_GIVEN_L[1], 3)}。已知 L = 6，H 一定是 6。</p>
      <p>若對每一對值，聯合 PMF 都等於邊際 PMF 的乘積，則 X 與 Y <b>獨立</b>：</p>
      <div class="eq">${tex(String.raw`P(X = x, Y = y) = P(X = x)\,P(Y = y)`)}</div>
      <p>同樣地，在 X 的條件下 Y 的每個條件分布都與 Y 的邊際分布相同：得知 X 並不會告訴你關於 Y 的任何事。L 與 H 不滿足這一點。P(L = 6, H = 1) = 0，但 P(L = 6) P(H = 1) = (1/36)(1/36) 不是 0。兩顆骰子本身是獨立的；它們的較小者與較大者則不是。</p>
      <p>要檢查是否獨立，只要有一對值使乘積法則不成立，就足以排除。要證明獨立，則這條法則必須處處成立，或可由變數的產生方式推得，例如分開的骰子或分開的人。</p>
`,
    cam: { target: [ST.grid + 3.4, 1.8, 0.4], az: -8, el: 22, dist: 42 }, lit: 'slice', look: {}, scene: 'grid',
    fig: "聯合 PMF 的一個切片，重新縮放",
  },
  {
    kicker: '5.3', title: "共變異數與相關係數", sub: "兩個變數如何一起變動",
    body: `
      <p class="lede">X 與 Y 的 <b>共變異數</b> 衡量它們是否傾向同時高於各自的平均數：</p>
      <div class="eq">${tex(String.raw`\operatorname{Cov}(X, Y) = E\big[(X - EX)(Y - EY)\big] = E(XY) - E(X)E(Y)`)}</div>
      <p>它的大小取決於單位，所以要縮放成 <b>相關係數</b>，Corr(X, Y) = Cov(X, Y)/(SD(X) SD(Y))，它一定介於 −1 與 1 之間。只有在 Y 是 X 的精確線性函數時，它才是 ±1。</p>
      <p>對兩顆骰子中較小與較大者，L·H 是兩顆骰子的乘積，所以 E(LH) = 3.5² = ${f(M.ELH, 2)}。於是 Cov(L, H) = ${f(M.ELH, 2)} − ${f(M.EL, 4)} × ${f(M.EH, 4)} = ${f(M.COV_LH, 4)}，而 Var(L) = Var(H) = ${f(M.VL, 4)}，所以 Corr(L, H) = 35/73 = ${f(M.CORR_LH, 3)}。</p>
      <p>和的變異數需要共變異數：</p>
      <div class="eq">${tex(String.raw`\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)`)}</div>
      <p>對圖中的標準常態對，這是 2 + 2ρ，也就是右邊的那條線。兩位兄弟姊妹的身高，各自標準差 ${HT.sx} 英寸、相關係數 ${HT.r}（假設的數字），得到 Var(X + Y) = ${M.VAR_SUM_HT}，Var(X − Y) = ${M.VAR_DIFF_HT}：差的變動較小，因為他們一起變動。</p>
      <p>獨立的變數共變異數是 0，但反過來不成立。若 Z ~ N(0, 1)，則 Cov(Z, Z²) = E(Z³) = 0，但 Z² 是 Z 的函數。</p>
`,
    cam: { target: [ST.cloud + 0.8, 3.2, 0], az: 0, el: 3, dist: 40 }, lit: 'varsum', look: {}, scene: 'cloud',
    fig: "點雲，與和的變異數",
  },
  {
    kicker: '5.4', title: "和與卷積", sub: "X + Y 的分布",
    body: `
      <p class="lede">若 X 與 Y 獨立，它們的和 T = X + Y 的分布是一個 <b>卷積</b>：對把 <i>t</i> 拆成 <i>x</i> + (<i>t</i> − <i>x</i>) 的每一種方式，把兩個機率相乘，再加起來。</p>
      <div class="eq">${tex(String.raw`P(T = t) = \sum_x P(X = x)\,P(Y = t - x), \qquad f_T(t) = \int f_X(x)\,f_Y(t - x)\,dx`)}</div>
      <p>取兩個獨立的 Unif(0, 1)。數對 (U<sub>1</sub>, U<sub>2</sub>) 均勻分布在單位正方形上，所以 P(T ≤ <i>t</i>) 是正方形中直線 <i>u</i><sub>1</sub> + <i>u</i><sub>2</sub> = <i>t</i> 下方的面積。當 <i>t</i> ≤ 1 時，那是面積 <i>t</i>²/2 的三角形；當 <i>t</i> ≥ 1 時，那是除了一個角之外的全部，1 − (2 − <i>t</i>)²/2。</p>
      <p>它的導數是 <b>三角形</b> 密度，在 1 達到頂點。兩個平坦的密度相加，得到一頂帳篷。P(T ≤ 0.5) = ${f(M.P_T_LE_HALF, 3)}，P(T ≤ 1.5) = ${f(M.P_T_LE_1_5, 3)}。在圖中，直線掃過正方形，它下方的紅色數對計入右邊的面積。</p>
      <p>有些分布族對獨立成員相加是封閉的：Pois(λ) + Pois(μ) 是 Pois(λ + μ)，Bin(<i>n</i>, <i>p</i>) + Bin(<i>m</i>, <i>p</i>) 是 Bin(<i>n</i> + <i>m</i>, <i>p</i>)，N(μ<sub>1</sub>, σ<sub>1</sub>²) + N(μ<sub>2</sub>, σ<sub>2</sub>²) 是 N(μ<sub>1</sub> + μ<sub>2</sub>, σ<sub>1</sub>² + σ<sub>2</sub>²)。再加第三個均勻分布，帳篷就變圓成三段二次曲線；繼續加下去，形狀就會趨向常態（第 6 章）。</p>
`,
    cam: { target: [ST.conv - 0.3, 3.2, 0], az: 0, el: 3, dist: 46 }, lit: 'tarea', look: {}, scene: 'conv',
    fig: "兩個均勻分布相加成三角形",
  },
  {
    kicker: '5.5', title: "條件期望值", sub: "亞當定律與夏娃定律",
    body: `
      <p class="lede">E(Y | X) 是已知 X 之後 Y 的平均。它本身是一個隨機變數，是 X 的函數。對 X 平均，就會得到整體的平均數：<b>亞當定律</b>，E(Y) = E(E(Y | X))。</p>
      <p>擲一顆骰子得 X，再擲 X 枚公正硬幣。令 Y 為正面的個數。已知 X = <i>x</i>，Y 服從 Bin(<i>x</i>, 1/2)，所以 E(Y | X) = X/2，也就是圖中的紅色標記。於是</p>
      <div class="eq">${tex(String.raw`E(Y) = E\!\left(\frac{X}{2}\right) = \frac{3.5}{2} = ${f(M.E_Y, 2)}`)}</div>
      <p>變異數分成兩部分，這是 <b>夏娃定律</b>：X 每個值內部的平均散布，加上各個平均數之間的散布。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \operatorname{Var}(Y) &= E\big(\operatorname{Var}(Y \mid X)\big) + \operatorname{Var}\big(E(Y \mid X)\big) \\ &= E\!\left(\frac{X}{4}\right) + \operatorname{Var}\!\left(\frac{X}{2}\right) = ${f(M.E_VAR, 3)} + ${f(M.VAR_E, 3)} = ${f(M.VAR_Y, 3)} \end{aligned}`)}</div>
      <p>Var(Y | X) = X/4 是二項變異數 <i>np</i>(1 − <i>p</i>)，而 Var(X/2) = (35/12)/4。藍點是到目前為止的試驗，藍線是它們的平均，逐漸穩定在虛線標示的 ${f(M.E_Y, 2)}。</p>
      <p>用全機率定理求 Y 的 PMF 會得到相同的答案，但要做七個各含六項的和。對你最想知道的事設條件，往往是求平均數最短的路。</p>
`,
    cam: { target: [ST.adam - 1.2, 3.8, 0], az: 0, el: 3, dist: 38 }, lit: 'condmean', look: {}, scene: 'adam',
    fig: "一顆骰子，然後擲那麼多枚硬幣",
  },
];

export const PLATES = {
  // 5.1, 5.2
  floor: { text: "兩顆骰子的 36 種可能性相同的結果，依較小與較大的點數分組。", facts: () => [["L = H 的格子", '6'], ["L < H 的格子", '15']] },
  joint: { text: "L 與 H 的聯合 PMF。長條加起來是 1。", facts: () => [['P(L = H = 3)', '1/36'], ['P(L = 2, H = 5)', '2/36'], ['P(L = 5, H = 2)', '0']] },
  slice: { text: "聯合 PMF 的一列：L = i 的數對。", facts: s => { const i = M.sliceOf(M.clk(s, 'grid')) + 1; return [['L', `${i}`], ['P(L = i)', `${13 - 2 * i}/36`]]; } },
  margH: { text: "H（較大的骰子）的邊際 PMF：每一欄加起來。", facts: () => [['P(H = 6)', '11/36'], ['P(H = 1)', '1/36'], ['E(H)', f(M.EH, 4)]] },
  margL: { text: "L（較小的骰子）的邊際 PMF：每一列加起來。", facts: () => [['P(L = 1)', '11/36'], ['P(L = 6)', '1/36'], ['E(L)', f(M.EL, 4)]] },
  cond: { text: "已知 L = i 時 H 的條件 PMF：切片除以 P(L = i)。它加起來是 1。", facts: s => { const i = M.sliceOf(M.clk(s, 'grid')) + 1; return [['L', `${i}`], ['P(H = i | L = i)', f(M.condH(i)[i - 1], 3)], ['E(H | L = i)', f(M.E_H_GIVEN_L[i - 1], 3)]]; } },
  // 5.3
  points: { text: "標準雙變量常態對的抽樣：X = Z₁，Y = ρZ₁ + √(1 − ρ²) Z₂。", facts: s => { const r = M.rhoAt(M.clk(s, 'cloud')); return [['ρ', f(r, 2)], ["樣本 r", f(M.corrOf(r), 3)]]; } },
  rhoLine: { text: "直線 y = ρx。對這一對，E(Y | X = x) = ρx：一條迴歸線。", facts: s => [['slope', f(M.rhoAt(M.clk(s, 'cloud')), 2)]] },
  varsum: { text: "Var(X + Y) = 1 + 1 + 2ρ。正相關增加變異數；負相關則減少。", facts: s => { const r = M.rhoAt(M.clk(s, 'cloud')); return [['ρ', f(r, 2)], ['Var(X + Y)', f(2 + 2 * r, 2)], ['Var(X − Y)', f(2 - 2 * r, 2)]]; } },
  // 5.4
  pairs: { text: "400 對獨立的 Unif(0, 1)：若 U₁ + U₂ ≤ t 則為紅色。", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ["直線下方的比例", f(M.belowShare(t), 3)]]; } },
  tline: { text: "直線 u₁ + u₂ = t。正方形在它下方的面積是 P(T ≤ t)。", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ["下方的面積", f(M.triCdf(t), 3)]]; } },
  tri: { text: "T = U₁ + U₂ 的密度：t ≤ 1 時是 t，之後是 2 − t。", facts: () => [['peak', "f(1) = 1"], ['E(T)', '1'], ['Var(T)', '1/6']] },
  tarea: { text: "三角形在 t 以左的面積：P(T ≤ t)。", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ['P(T ≤ t)', f(M.triCdf(t), 4)]]; } },
  // 5.5
  trials: { text: "每次試驗：擲骰子，擲那麼多枚硬幣，數正面。", facts: s => { const k = M.trialAt(M.clk(s, 'adam')); return [['trials', `${k}`], ["Y 的平均", f(M.meanY(k), 3)]]; } },
  condmean: { text: "已知 X = x，Y 服從 Bin(x, 1/2)，平均數是 x/2。", facts: () => [['E(Y | X = 1)', '0.5'], ['E(Y | X = 6)', '3'], ['Var(Y | X = x)', 'x/4']] },
  mean: { text: "由亞當定律，E(Y) = E(X/2) = 1.75。", facts: () => [['E(Y)', f(M.E_Y, 2)], ['Var(Y)', f(M.VAR_Y, 4)]] },
  avg: { text: "到目前為止各次試驗中正面個數的平均。", facts: s => { const k = M.trialAt(M.clk(s, 'adam')); return [['trials', `${k}`], ['average', f(M.meanY(k), 3)]]; } },
  coins: { text: "這次試驗：骰子，以及那麼多枚硬幣。紅色硬幣是正面。", facts: s => { const t = M.TRIALS[M.trialAt(M.clk(s, 'adam')) - 1]; return [['X', `${t.x}`], ['Y', `${t.y}`]]; } },
};
