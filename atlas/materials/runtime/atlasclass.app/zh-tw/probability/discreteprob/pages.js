// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K = M.KICKS, U = M.URN, NB = M.NB, G = M.GUESS;

export const PAGES = [
  {
    kicker: "第 3 章", title: "離散型隨機變數", sub: "計數，以及可預期的結果",
    body: `
      <p class="lede">1898 年，統計學家拉迪斯勞斯·馮·波特基維茲發表了一張表，記錄普魯士騎兵中被自己的馬踢死的士兵人數。它成了稀有事件定律最有名的例子。</p>
      <p>10 個軍團、20 年，共有 ${M.CY} 個軍團年。其中 ${K.years[0]} 個沒有人死亡；${K.years[1]} 個死了一名士兵；${K.years[2]} 個死了兩名；${K.years[3]} 個死了三名；${K.years[4]} 個死了四名。這樣共有 ${M.TOTAL} 人死亡，每個軍團年平均 ${f(M.LAMBDA)} 人。</p>
      <p>圖中的紅色標記是平均數 ${f(M.LAMBDA)} 的 <b>卜瓦松分布</b> 所預測的值。它們只由一個數，也就是平均數，計算而來，卻幾乎完全吻合藍色長條：${M.EXPECT.map(e => f(e, 1)).join(', ')} 對 ${K.years.join(', ')}。</p>
      <p><b>隨機變數</b> 把實驗的每個結果變成一個數，例如一個軍團年的死亡人數。這一章用 PMF 與 CDF 來描述離散型隨機變數，認識一再出現的幾種有名的分布（白努利、二項、超幾何、幾何、負二項、卜瓦松），並建立概括一個隨機變數的兩個數：它的 <b>期望值</b> 與 <b>變異數</b>。</p>
`,
    cam: { target: [ST.poisson + 0.2, 3.0, 0], az: -6, el: 5, dist: 46 }, lit: 'expected', look: {}, scene: 'poisson',
    fig: "被馬踢死",
  },
  {
    kicker: '3.1', title: "隨機變數、PMF 與 CDF", sub: "把結果變成數",
    body: `
      <p class="lede"><b>隨機變數</b> X 是從樣本空間到實數的函數。如果它所有可能的值可以列舉出來：<i>x</i><sub>1</sub>、<i>x</i><sub>2</sub>、…，它就是 <b>離散型</b> 的。</p>
      <p>擲兩顆骰子，令 X 為點數和。結果 (3, 5) 使 X = 8，(2, 6)、(4, 4)、(5, 3) 與 (6, 2) 也是。</p>
      <p>X 的 <b>機率質量函數</b>（PMF）是 <i>p</i>(<i>x</i>) = P(X = <i>x</i>)。它不會是負的，在所有可能的值上加起來是 1。對兩顆骰子的點數和，數 36 種可能性相同的結果：</p>
      <div class="eq">${tex(String.raw`P(X = x) = \frac{6 - |x - 7|}{36}, \qquad x = 2, 3, \ldots, 12`)}</div>
      <p><b>累積分布函數</b>（CDF）是 F(<i>x</i>) = P(X ≤ <i>x</i>)。對離散型的 X，它是一個階梯：在各值之間是平的，在每個值上跳升 <i>p</i>(<i>x</i>)。它從 0 升到 1，絕不下降。F(4) = (1 + 2 + 3)/36 = ${f(M.P_SUM_LE4, 3)}。</p>
      <p>紅點是到目前為止落在每個點數和上的擲骰比例。隨著擲的次數增加，它們會穩定在長條上：PMF 是隨機變數取值的長期模式。</p>
      <p>兩個隨機變數可以有相同的分布，卻不相等。若 X 是第一顆骰子、Y 是第二顆，X 與 Y 有相同的 PMF，但 X = Y 只在 1/6 的情況下成立。</p>
`,
    cam: { target: [ST.dice - 0.4, 3.0, 0], az: 0, el: 3, dist: 44 }, lit: 'pmf', look: {}, scene: 'dice',
    fig: "兩顆骰子的點數和",
  },
  {
    kicker: '3.2', title: "白努利與二項", sub: "計算 n 次試驗中的成功次數",
    body: `
      <p class="lede"><b>白努利</b> 隨機變數以機率 <i>p</i> 取 1（成功），否則取 0。把 <i>n</i> 次獨立的 Bernoulli(<i>p</i>) 試驗加起來，成功次數就是 <b>二項</b> 分布，X ~ Bin(<i>n</i>, <i>p</i>)。</p>
      <p>任何一個恰有 <i>k</i> 次成功的特定序列，機率是 <i>p</i><sup><i>k</i></sup>(1 − <i>p</i>)<sup><i>n</i>−<i>k</i></sup>，這種序列有 C(<i>n</i>, <i>k</i>) 個：</p>
      <div class="eq">${tex(String.raw`P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}, \qquad k = 0, 1, \ldots, n`)}</div>
      <p>圖形固定 <i>n</i> = ${M.BIN.n}，讓 <i>p</i> 從 ${M.BIN.pLo} 滑到 ${M.BIN.pHi}。<i>p</i> 小時，長條堆在 0 附近並向右偏；<i>p</i> = 1/2 時是對稱的；<i>p</i> 大時則是鏡像。紅色楔形是平均數 <i>np</i>（在 3.6 證明）。</p>
      <p><b>例子：猜答案。</b>一份測驗有 ${G.n} 題選擇題，每題 4 個選項。一位學生每題都用猜的，所以 X ~ Bin(${G.n}, ${G.p})。最可能的分數是 ${G.n * G.p}，且 P(X = 5) = ${f(M.GUESS_5, 3)}。及格需要 ${G.pass}：</p>
      <div class="eq">${tex(String.raw`P(X \ge ${G.pass}) = \sum_{k=${G.pass}}^{${G.n}} \binom{${G.n}}{k} (0.25)^k (0.75)^{${G.n}-k} \approx ${f(M.GUESS_PASS, 4)}`)}</div>
      <p>大約每 ${Math.round(1 / M.GUESS_PASS)} 人中有 1 人。若 X ~ Bin(<i>n</i>, <i>p</i>)，則 <i>n</i> − X ~ Bin(<i>n</i>, 1 − <i>p</i>)：改數失敗次數。而且獨立的 Bin(<i>n</i>, <i>p</i>) 與 Bin(<i>m</i>, <i>p</i>) 的和是 Bin(<i>n</i> + <i>m</i>, <i>p</i>)。</p>
`,
    cam: { target: [ST.binom - 0.1, 2.4, 0], az: 0, el: 3, dist: 33 }, lit: 'binbars', look: {}, scene: 'binom',
    fig: "二十次試驗，p 在滑動",
  },
  {
    kicker: '3.3', title: "超幾何分布", sub: "不放回抽樣",
    body: `
      <p class="lede">一個甕裡有 <i>w</i> 顆白球（這裡是紅球）與 <i>b</i> 顆黑球。不放回地抽 <i>n</i> 顆，所有子集合的可能性相同。抽到的紅球數 X 服從 <b>超幾何</b> 分布，X ~ HGeom(<i>w</i>, <i>b</i>, <i>n</i>)：</p>
      <div class="eq">${tex(String.raw`P(X = k) = \frac{\binom{w}{k}\binom{b}{n-k}}{\binom{w+b}{n}}`)}</div>
      <p>從紅球中選 <i>k</i> 顆、黑球中選 <i>n</i> − <i>k</i> 顆，除以選 <i>n</i> 顆的所有方法數。圖形一次又一次地從 ${U.w} 顆紅球與 ${U.b} 顆黑球中抽 ${U.n} 顆。</p>
      <p>各次抽取並不獨立：每抽到一顆紅球，下一顆是紅球的可能性就變小。所以 X 不是二項分布，不過它的平均數相同，<i>n</i> · <i>w</i>/(<i>w</i> + <i>b</i>) = ${f(M.H_MU, 1)}。不放回時散布較小：變異數是 ${f(M.H_VAR, 3)}，而 Bin(${U.n}, 0.4) 是 ${f(M.B_VAR, 3)}。</p>
      ${tbl(["<i>k</i>", ...M.HKS], [['HGeom', ...M.HPMF.map(p => f(p, 3))], ["組", ...M.BPMF.map(p => f(p, 3))]])}
      <p>當甕相對於樣本很大時，不放回抽樣幾乎等同於有放回抽樣，超幾何分布會趨近二項分布。這就是為什麼從數百萬人中抽 1000 人的民意調查，可以當作二項分布處理。</p>
      <p><b>A（王牌）。</b>5 張撲克牌的一手牌中 A 的張數服從 HGeom(4, 48, 5)。P(沒有 A) = C(48, 5)/C(52, 5) = ${f(M.ACES[0], 4)}，所以 P(至少一張) = ${f(1 - M.ACES[0], 4)}。同一個公式也可用來計算再捕捉樣本中被標記的魚，以及檢驗一批貨中的瑕疵品。</p>
`,
    cam: { target: [ST.hyper - 0.6, 3.0, 0], az: 0, el: 3, dist: 38 }, lit: 'hpmf', look: {}, scene: 'hyper',
    fig: "從甕中抽六顆",
  },
  {
    kicker: '3.4', title: "幾何與負二項", sub: "等待成功",
    body: `
      <p class="lede">進行獨立的 Bernoulli(<i>p</i>) 試驗。<b>第一次成功之前的失敗次數</b> 服從 <b>幾何</b> 分布，X ~ Geom(<i>p</i>)：P(X = <i>k</i>) = (1 − <i>p</i>)<sup><i>k</i></sup><i>p</i>，<i>k</i> = 0, 1, 2, …。</p>
      <p>有些書改成計算直到（含）第一次成功的試驗次數；那是 X + 1，平均數是 1/<i>p</i>。用公式之前，先看清楚定義。</p>
      <p>第 <i>r</i> 次成功之前的失敗次數服從 <b>負二項</b> 分布，X ~ NBin(<i>r</i>, <i>p</i>)。最後一次試驗必須是第 <i>r</i> 次成功，其他 <i>r</i> − 1 次成功可以在前 <i>k</i> + <i>r</i> − 1 次試驗中的任何位置：</p>
      <div class="eq">${tex(String.raw`P(X = k) = \binom{k + r - 1}{r - 1} p^r (1-p)^k`)}</div>
      <p>圖形顯示 <i>r</i> = ${NB.r}，<i>p</i> = ${NB.p}。每次試驗序列會排開到第三次成功為止，然後在它的 X 值上放下一顆球。</p>
      <p>負二項分布是 <i>r</i> 個獨立幾何分布之和：第一次成功之前的失敗次數，然後是第二次之前的，依此類推。每個的平均數是 (1 − <i>p</i>)/<i>p</i> = ${f(M.GEO_MU, 1)}，所以</p>
      <div class="eq">${tex(String.raw`E(X) = \frac{r(1-p)}{p} = \frac{${NB.r}(${f(1 - NB.p, 1)})}{${NB.p}} = ${f(M.NB_MU, 1)}`)}</div>
      <p><b>無記憶性。</b>對幾何分布，P(X ≥ <i>j</i> + <i>k</i> | X ≥ <i>j</i>) = P(X ≥ <i>k</i>)：在 <i>j</i> 次失敗之後，接下來的等待與一開始的分布相同。在取值為 0, 1, 2, … 的離散分布中，只有幾何分布有這個性質。</p>
`,
    cam: { target: [ST.nbin - 0.2, 3.0, 0], az: 0, el: 3, dist: 35 }, lit: 'trials', look: {}, scene: 'nbin',
    fig: "直到第三次成功",
  },
  {
    kicker: '3.5', title: "卜瓦松分布", sub: "許多機會中的稀有事件",
    body: `
      <p class="lede">若</p>
      <div class="eq">${tex(String.raw`P(X = k) = \frac{e^{-\lambda} \lambda^k}{k!}, \qquad k = 0, 1, 2, \ldots`)}</div>
      <p>則 X ~ Pois(λ)。它們加起來是 1，因為 Σ λ<sup><i>k</i></sup>/<i>k</i>! = <i>e</i><sup>λ</sup>。卜瓦松分布的平均數與變異數都是 λ。</p>
      <p><b>卜瓦松典範。</b>當一個事件有很多次機會，每次都不太可能發生，而且彼此大致獨立時，發生的次數近似卜瓦松分布，λ 就是預期的次數。一小時內的電子郵件數、一頁上的錯字數、被馬踢死的人數。</p>
      <p>在圖中，λ = ${M.TOTAL}/${M.CY} = ${f(M.LAMBDA)} 人／軍團年，<i>k</i> 人死亡的預期個數是 ${M.CY} × <i>e</i><sup>−0.61</sup>(0.61)<sup><i>k</i></sup>/<i>k</i>!。</p>
      ${tbl(['deaths', ...K.deaths], [['corps-years', ...K.years], ["卜瓦松", ...M.EXPECT.map(e => f(e, 1))]])}
      <p>檢查它是否為卜瓦松的方法：資料的變異數是 ${f(M.K_VAR, 3)}，接近它的平均數 ${f(M.LAMBDA)}。</p>
      <p><b>用來近似二項分布。</b>若 <i>n</i> 很大、<i>p</i> 很小，則 Bin(<i>n</i>, <i>p</i>) ≈ Pois(<i>np</i>)。當 <i>n</i> = ${M.APPROX.n}、<i>p</i> = ${M.APPROX.p}：P(X = ${M.APPROX.k}) 的精確值是 ${f(M.APPROX_BIN, 4)}，用卜瓦松算是 ${f(M.APPROX_POIS, 4)}。</p>
      <p><b>再談生日。</b>23 個人有 C(23, 2) = 253 對，每對配成功的機率是 1/365，所以預期的配對數是 253/365 = ${f(M.BDAY_L, 3)}。這些配對並不完全獨立，但用卜瓦松可得 P(沒有配對) ≈ <i>e</i><sup>−${f(M.BDAY_L, 3)}</sup>，也就是 P(配對) ≈ ${f(M.BDAY_APPROX, 3)}。1.4 的精確答案是 ${f(M.BDAY_EXACT, 3)}。</p>
`,
    cam: { target: [ST.poisson + 0.2, 3.0, 0], az: 0, el: 3, dist: 45 }, lit: 'data', look: {}, scene: 'poisson',
    fig: "小數法則",
  },
  {
    kicker: '3.6', title: "期望值與線性性", sub: "平均，以及為什麼加總很容易",
    body: `
      <p class="lede">離散型 X 的 <b>期望值</b> 是它各個值的平均，每個值以其機率加權：</p>
      <div class="eq">${tex(String.raw`E(X) = \sum_x x\, P(X = x)`)}</div>
      <p>它是 PMF 的平衡點，也是許多獨立的 X 副本的長期平均。</p>
      <p><b>線性性。</b>對任何隨機變數 X、Y 與常數 <i>c</i>，</p>
      <div class="eq">${tex(String.raw`E(X + Y) = E(X) + E(Y), \qquad E(cX) = c\,E(X)`)}</div>
      <p>即使 X 與 Y 相依，這也成立，它是關於期望值最有用的事實。</p>
      <p><b>指示變數。</b>指示變數 I<sub>A</sub> 在 A 發生時是 1，不發生時是 0，所以 E(I<sub>A</sub>) = P(A)。要求某個計數的平均數，就把它寫成指示變數的和，再把它們的機率加起來。二項分布是 <i>n</i> 個 Bernoulli(<i>p</i>) 指示變數的和，所以 E(X) = <i>np</i>。超幾何分布是 <i>n</i> 個指示變數的和，每次抽取一個，每次抽到紅球的機率是 <i>w</i>/(<i>w</i> + <i>b</i>)；所以它的平均數相同。</p>
      <p><b>寄帽問題。</b>${M.HATS.n} 個人寄放帽子，帽子以隨機順序發還。令 I<sub><i>j</i></sub> 表示第 <i>j</i> 個人拿到自己的帽子；P(I<sub><i>j</i></sub> = 1) = 1/${M.HATS.n}。配對數是這 ${M.HATS.n} 個指示變數的和，所以</p>
      <div class="eq">${tex(String.raw`E(\text{matches}) = ${M.HATS.n} \cdot \tfrac{1}{${M.HATS.n}} = 1`)}</div>
      <p>不論有多少人。這些指示變數是相依的（如果 9 個人都配對成功，第 10 個人也一定成功），但線性性不在乎。圖中 ${M.HATS.rounds} 回合的平均是 ${f(M.meanSoFar(M.HATS.rounds - 1), 3)}。</p>
      <p>23 個人中不同生日的預期個數，對一年中的每一天設一個指示變數：365(1 − (364/365)<sup>23</sup>) = ${f(M.DISTINCT, 2)}。</p>
`,
    cam: { target: [ST.hats + 0.4, 2.6, 0], az: 0, el: 3, dist: 43 }, lit: 'hatsg', look: {}, scene: 'hats',
    fig: "發還帽子",
  },
  {
    kicker: '3.7', title: "變異數與 LOTUS", sub: "平均來說，與平均數差多遠",
    body: `
      <p class="lede">X 的 <b>變異數</b> 是它與平均數 μ = E(X) 的距離平方的期望值。它的平方根是 <b>標準差</b>，單位與 X 相同。</p>
      <div class="eq">${tex(String.raw`\operatorname{Var}(X) = E\big((X - \mu)^2\big) = E(X^2) - \mu^2`)}</div>
      <p><b>LOTUS</b>（無意識統計學家定律）不必先求 <i>g</i>(X) 的分布，就能求 E(<i>g</i>(X))：把每個 <i>g</i>(<i>x</i>) 以 P(X = <i>x</i>) 加權。</p>
      <div class="eq">${tex(String.raw`E\big(g(X)\big) = \sum_x g(x)\, P(X = x)`)}</div>
      <p><b>一顆骰子。</b>μ = 3.5，且由 LOTUS，E(X<sup>2</sup>) = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6。所以 Var(X) = 91/6 − 3.5<sup>2</sup> = 35/12 ≈ ${f(M.D_VAR, 3)}，σ ≈ ${f(M.D_SD, 3)}。在圖中，每個面帶著一個面積為 (<i>x</i> − 3.5)<sup>2</sup> 的正方形；變異數就是它們的平均面積。</p>
      <p><b>法則。</b>Var(<i>a</i>X + <i>b</i>) = <i>a</i><sup>2</sup> Var(X)：平移不改變任何東西，乘以 <i>a</i> 會讓距離變成 |<i>a</i>| 倍。與期望值不同，變異數只有在變數 <b>獨立</b> 時才能相加：Var(X + Y) = Var(X) + Var(Y)。兩顆骰子的和的變異數是 2 × 35/12 = 35/6 ≈ ${f(M.SUM_VAR, 3)}。</p>
      ${tbl(['distribution', 'mean', 'variance'], [['Bern(<i>p</i>)', "<i>p</i>", "<i>p</i>(1 − <i>p</i>)"], ['Bin(<i>n</i>, <i>p</i>)', "<i>np</i>", "<i>np</i>(1 − <i>p</i>)"], ['Geom(<i>p</i>)', "(1 − <i>p</i>)/<i>p</i>", "(1 − <i>p</i>)/<i>p</i><sup>2</sup>"], ['NBin(<i>r</i>, <i>p</i>)', "<i>r</i>(1 − <i>p</i>)/<i>p</i>", "<i>r</i>(1 − <i>p</i>)/<i>p</i><sup>2</sup>"], ['Pois(λ)', 'λ', 'λ']])}
      <p>二項分布的變異數是 <i>n</i> 個獨立白努利變異數的和。幾何分布的變異數則來自 LOTUS 與微分後的等比級數。</p>
`,
    cam: { target: [ST.spread - 0.6, 2.8, 0], az: 0, el: 3, dist: 40 }, lit: 'squares', look: {}, scene: 'spread',
    fig: "距離平方",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  // dice
  pmf: { text: "兩顆骰子點數和的 PMF：每種點數和對應的結果數（共 36 種），除以 36。", facts: () => [['P(X = 7)', f(M.P_SUM_7, 4)], ['P(X = 2)', f(1 / 36, 4)]] },
  rolls: { text: "到目前為止，每種點數和的擲骰比例。", facts: s => { const n = M.rollN(M.clk(s, 'dice')), fr = M.freqAt(n); return [['rolls', `${n}`], ["7 點的比例", f(fr[5], 3)], ['P(X = 7)', f(M.P_SUM_7, 3)]]; } },
  cdf: { text: "CDF，F(x) = P(X ≤ x)：一個從 0 升到 1 的階梯。", facts: () => [4, 7, 10].map(x => [`F(${x})`, f(M.CSUM[x - 2], 4)]) },
  // binom
  binbars: { text: "n = 20、目前 p 值下的二項 PMF。", facts: s => { const p = M.binP(M.clk(s, 'binom')); return [['p', f(p, 3)], ['P(X = 10)', f(M.binomPdf(10, 20, p), 4)], ["平均數 np", f(20 * p, 2)]]; } },
  binmean: { text: "Bin(n, p) 的平均數是 np。", facts: s => { const p = M.binP(M.clk(s, 'binom')); return [['np', f(20 * p, 2)], ["變異數 np(1 − p)", f(20 * p * (1 - p), 3)]]; } },
  slider: { text: "p，每次試驗成功的機率。", facts: s => [['p', f(M.binP(M.clk(s, 'binom')), 3)]] },
  // hyper
  urn: { text: `${U.w} 顆紅球與 ${U.b} 顆黑球。每次抽取都會拿走一顆，所以後面的抽取取決於前面的。`, facts: s => { const c = M.clk(s, 'hyper'), o = M.ORDERS[M.drawIdx(c)], st = Math.min(M.drawStep(c), U.n); return [['drawn', `${st} of ${U.n}`], ["目前為止的紅球", `${M.redOf(o.slice(0, st))}`]]; } },
  hpmf: { text: "超幾何 PMF：不放回地抽 6 顆，其中有 k 顆紅球。", facts: () => M.HPMF.slice(0, 5).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  bpmf: { text: "平均數相同的二項分布：同樣的抽取，但有放回。它的散布更大。", facts: () => [['mean', f(M.H_MU, 2)], ["變異數，二項", f(M.B_VAR, 3)], ["變異數，超幾何", f(M.H_VAR, 3)]] },
  // nbin
  nbars: { text: "負二項 PMF：p = 0.4 時，第 3 次成功之前的失敗次數。", facts: () => M.NPMF.slice(0, 5).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  nmean: { text: "平均數 r(1 − p)/p：三個幾何等待，每個是 (1 − p)/p。", facts: () => [['E(X)', f(M.NB_MU, 2)], ['Var(X)', f(M.NB_VAR, 2)]] },
  trials: { text: "一次試驗序列，直到第三次成功。", facts: s => { const g = M.nbAt(M.clk(s, 'nbin')), t = M.RUNS[g.i]; return [['run', `${g.i + 1}`], ["目前的試驗次數", `${g.open}`], ['X', g.done ? `${t.length - NB.r}` : '…']]; } },
  // poisson
  data: { text: "波特基維茲的資料：有 0、1、2、3、4 人死亡的軍團年，逐一顯示。", facts: s => { const c = M.countsAt(M.kickN(M.clk(s, 'poisson'))); return K.deaths.map(k => [`${k} deaths`, `${c[k]}`]); } },
  expected: { text: "λ = 0.61 的卜瓦松模型在 200 個軍團年中預期的結果。", facts: () => K.deaths.map(k => [`${k} deaths`, f(M.EXPECT[k], 1)]) },
  grid: { text: "200 個軍團年，每個一塊方格。", facts: s => { const n = M.kickN(M.clk(s, 'poisson')); return [['shown', `${n}`], ['deaths', `${M.YEARS.slice(0, n).reduce((a, b) => a + b, 0)}`]]; } },
  // hats
  people: { text: "十個人，每人都在等自己的帽子。", facts: () => [['people', `${M.HATS.n}`], ['P(person j matches)', '1/10']] },
  hatsg: { text: "帽子以隨機順序發還。紅色：回到了自己的主人手上。", facts: s => { const k = M.roundIdx(M.clk(s, 'hats')); return [['round', `${k + 1}`], ['matches', `${M.matches(M.SHUF[k])}`]]; } },
  average: { text: "到目前為止各回合的平均配對數。它的期望值是 1。", facts: s => { const k = M.roundIdx(M.clk(s, 'hats')); return [['rounds', `${k + 1}`], ['average', f(M.meanSoFar(k), 3)]]; } },
  // spread
  die: { text: "一顆公正的骰子：每一面的機率都是 1/6。", facts: () => [['E(X)', '3.5'], ['E(X²)', '91/6']] },
  dmean: { text: "平均數 3.5：骰子不可能擲出的值。", facts: () => [['μ', '3.5']] },
  dsd: { text: "平均數兩側各一個標準差。", facts: () => [['σ', f(M.D_SD, 4)], ['σ²', f(M.D_VAR, 4)]] },
  squares: { text: "每一面對應一個邊長為 |x − 3.5| 的正方形。各以 1/6 加權，它們的平均面積就是變異數。", facts: s => { const k = M.faceAt(M.clk(s, 'spread')), x = M.DIE[k]; return [['face', `${x}`], ["(x − μ)²", f((x - 3.5) ** 2, 2)], ['Var(X)', f(M.D_VAR, 4)]]; } },
};
