// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.APX;

export const PAGES = [
  {
    kicker: "第 6 章", title: "不等式與極限定理", sub: "為什麼平均會穩定、總和會變成常態",
    body: `
      <p class="lede">擲一顆骰子，每一面的可能性都相同：分布是平的。把兩顆加起來，它是一頂帳篷。加五顆、十顆、三十顆，形狀就一目了然。它是鐘形曲線，雖然骰子裡沒有任何東西是鐘形的。</p>
      <p>圖形畫出 <i>n</i> 顆骰子點數和的精確分布，經過平移與縮放使平均數為 0、標準差為 1，並與紅色的標準常態密度比較。到 <i>n</i> = 5 時，兩者已經很難分辨。</p>
      <p>這就是 <b>中央極限定理</b>，也是為什麼只要有許多微小而獨立的部分加在一起，就會出現常態分布。它的搭檔是 <b>大數法則</b>：許多獨立抽樣的平均會穩定在平均數上。</p>
      <p>這一章從簡單的不等式，也就是馬可夫與柴比雪夫不等式，證明這兩者；它們只用平均數或變異數就能為機率設定界限。一路上還會認識動差生成函數，也就是 CLT 背後的工具，以及能快速估計二項機率的常態近似。</p>
`,
    cam: { target: [ST.clt - 0.6, 3.0, 0], az: -6, el: 5, dist: 38 }, lit: 'sumpmf', look: {}, scene: 'clt',
    fig: "骰子點數和逐漸變成常態",
  },
  {
    kicker: '6.1', title: "馬可夫與柴比雪夫", sub: "由平均數與變異數得到的界限",
    body: `
      <p class="lede">若 X 不會是負的，且 <i>a</i> &gt; 0，<b>馬可夫不等式</b> 說</p>
      <div class="eq">${tex(String.raw`P(X \ge a) \le \frac{E(X)}{a}`)}</div>
      <p>原因是：X ≥ <i>a</i> · 1(X ≥ <i>a</i>) 總是成立，取期望值就得到 E(X) ≥ <i>a</i> P(X ≥ <i>a</i>)。所以不論分布如何，最多只有 1/5 的人口，收入會超過平均收入的 5 倍。</p>
      <p>這個界限很粗略。對平均數為 1 的 X ~ Expo(1)，馬可夫給出 P(X ≥ 3) ≤ 1/3，而真實值是 e<sup>−3</sup> = ${f(M.P_GE3, 4)}。在圖中，藍色曲線 1/<i>a</i> 永遠在紅色尾巴 e<sup>−<i>a</i></sup> 之上，本來就該如此。</p>
      <p>把馬可夫用在 (X − μ)² 上，就用到了變異數：這就是 <b>柴比雪夫不等式</b>。</p>
      <div class="eq">${tex(String.raw`P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2}`)}</div>
      <p>任何分布中，與平均數相差 2 個以上標準差的機率最多是 1/4，相差 3 個以上則最多是 1/9。對常態分布，2 處的真實比例是 ${f(M.NORM2, 4)}；對 Expo(1)，P(X ≥ 3) = ${f(M.P_GE3, 4)}。柴比雪夫對任何一個分布都很寬鬆，但它對所有分布都成立，這正是它在證明中有用的原因。</p>
`,
    cam: { target: [ST.ineq + 0.2, 3.2, 0], az: 0, el: 3, dist: 50 }, lit: 'bound', look: {}, scene: 'ineq',
    fig: "馬可夫界限在真實尾巴之上",
  },
  {
    kicker: '6.2', title: "大數法則", sub: "平均會穩定在平均數",
    body: `
      <p class="lede">令 X<sub>1</sub>, X<sub>2</sub>, … 為獨立且分布相同的隨機變數，平均數為 μ，變異數為 σ²。它們的移動平均是 X̄<sub><i>n</i></sub> = (X<sub>1</sub> + ⋯ + X<sub><i>n</i></sub>)/<i>n</i>。</p>
      <p>E(X̄<sub><i>n</i></sub>) = μ，而且因為獨立各項的變異數會相加，Var(X̄<sub><i>n</i></sub>) = σ²/<i>n</i>。由柴比雪夫就得到 <b>弱大數法則</b>：對任何 ε &gt; 0，</p>
      <div class="eq">${tex(String.raw`P\big(|\bar X_n - \mu| \ge \varepsilon\big) \le \frac{\sigma^2}{n\varepsilon^2} \to 0`)}</div>
      <p>對一顆骰子，σ² = 35/12。擲 100 次後，P(|X̄ − 3.5| ≥ 0.5) ≤ ${f(M.CHEB_100, 4)}。<b>強大數法則</b> 說得更多：以機率 1，數列 X̄<sub><i>n</i></sub> 收斂到 μ。</p>
      <p>圖中顯示五次各擲 ${M.LLN.n} 次的過程。一開始它們擺盪得很大；到最後都很接近 3.5：${M.PATHS.map(p => f(p[M.LLN.n - 1], 2)).join(', ')}。</p>
      <p>這個法則並沒有說一連串的高點數會被之後的低點數「修正」。骰子沒有記憶。早先的偏差不會被抵銷，只是被後面許多次的擲骰稀釋了。相信相反的說法就是 <b>賭徒謬誤</b>。</p>
`,
    cam: { target: [ST.lln + 0.8, 3.6, 0], az: 0, el: 3, dist: 38 }, lit: 'path', look: {}, scene: 'lln',
    fig: "五次移動平均",
  },
  {
    kicker: '6.3', title: "動差生成函數", sub: "把一個分布濃縮成一個函數",
    body: `
      <p class="lede">當 X 的 <b>動差生成函數</b>（MGF）<i>M</i>(<i>t</i>) = E(e<sup><i>tX</i></sup>) 在 0 附近某個區間內的 <i>t</i> 都是有限的，我們就說它存在。</p>
      <p>把 e<sup><i>tX</i></sup> 展開成冪級數並取期望值：係數就是各階動差。</p>
      <div class="eq">${tex(String.raw`M(t) = \sum_{n=0}^{\infty} E(X^n)\,\frac{t^n}{n!}, \qquad M^{(n)}(0) = E(X^n)`)}</div>
      <p>對 X ~ Expo(1)，<i>M</i>(<i>t</i>) = ∫ e<sup><i>tx</i></sup> e<sup>−<i>x</i></sup> <i>dx</i> = 1/(1 − <i>t</i>)，其中 <i>t</i> &lt; 1。那是等比級數 1 + <i>t</i> + <i>t</i>² + ⋯，所以 E(X<sup><i>n</i></sup>) = <i>n</i>!。在圖中，紅色切線沿著曲線滑動；在 <i>t</i> = 0 時，它的斜率是 E(X) = 1。藍色曲線是 N(0, 1) 的 MGF，e<sup><i>t</i>²/2</sup>，在 0 處是平的，因為它的平均數是 0。</p>
      <p>有兩個事實讓 MGF 很強大。若 X 與 Y 獨立，X + Y 的 MGF 是乘積，<i>M</i><sub>X</sub>(<i>t</i>) <i>M</i><sub>Y</sub>(<i>t</i>)。而且 MGF 決定了它的分布：兩個在 0 附近有相同 MGF 的變數，分布相同。</p>
      <p>合起來就能處理和的問題。N(μ<sub>1</sub>, σ<sub>1</sub>²) 的 MGF 是 e<sup>μ<sub>1</sub><i>t</i> + σ<sub>1</sub>²<i>t</i>²/2</sup>；把兩個這樣的 MGF 相乘，指數相加，所以獨立常態的和仍是常態。CLT 也是用同樣的方式證明：標準化的和的 MGF 趨近 e<sup><i>t</i>²/2</sup>。</p>
`,
    cam: { target: [ST.mgf + 1.2, 3.6, 0], az: 0, el: 3, dist: 40 }, lit: 'tangent', look: {}, scene: 'mgf',
    fig: "Expo(1) 的 MGF",
  },
  {
    kicker: '6.4', title: "中央極限定理", sub: "許多部分的和幾乎是常態",
    body: `
      <p class="lede">令 X<sub>1</sub>, X<sub>2</sub>, … 為獨立且分布相同的隨機變數，平均數為 μ，變異數 σ² 有限。<b>中央極限定理</b> 說，標準化的和趨近標準常態：</p>
      <div class="eq">${tex(String.raw`\frac{X_1 + \cdots + X_n - n\mu}{\sigma\sqrt n} \;\to\; N(0, 1) \quad \text{in distribution}`)}</div>
      <p>同樣地，當 <i>n</i> 很大時，和 S<sub><i>n</i></sub> 近似於 N(<i>n</i>μ, <i>n</i>σ²)，平均 X̄<sub><i>n</i></sub> 近似於 N(μ, σ²/<i>n</i>)。原本分布的形狀並不重要，只有它的平均數與變異數有關。</p>
      <p>圖形讓 <i>n</i> 走過 ${M.CLT.ns.join(', ')} 顆骰子。每根長條是 P(S<sub><i>n</i></sub> = <i>s</i>)，由卷積精確算出，並在標準化的尺度上畫成密度。</p>
      <p><b>例子。</b>擲 30 顆骰子。點數和的平均數是 105，標準差是 √(30 × 35/12) = ${f(Math.sqrt(30 * M.D_VAR), 2)}。CLT 給出 P(S ≤ 100) ≈ Φ((100.5 − 105)/${f(Math.sqrt(30 * M.D_VAR), 2)}) = ${f(M.P30_CLT, 4)}；精確答案是 ${f(M.P30_EXACT, 4)}。</p>
      <p>這個定理需要有限的變異數。柯西分布沒有變異數，它的平均永遠不會穩定下來：<i>n</i> 個柯西抽樣的平均仍是柯西分布，散布程度與單一個抽樣相同。</p>
`,
    cam: { target: [ST.clt - 0.6, 3.0, 0], az: 0, el: 3, dist: 36 }, lit: 'phi', look: {}, scene: 'clt',
    fig: "n 顆骰子的和與常態比較",
  },
  {
    kicker: '6.5', title: "常態近似", sub: "快速求二項機率",
    body: `
      <p class="lede">Bin(<i>n</i>, <i>p</i>) 是 <i>n</i> 個獨立 Bernoulli(<i>p</i>) 的和，所以由 CLT，當 <i>n</i> 很大時，它接近 N(<i>np</i>, <i>np</i>(1 − <i>p</i>))。常見的經驗法則要求 <i>np</i> 與 <i>n</i>(1 − <i>p</i>) 都至少是 10。</p>
      <p>擲一枚公正硬幣 ${A.n} 次。X ~ Bin(${A.n}, 1/2)，平均數是 ${M.A_MU}，標準差是 ${M.A_SD}。P(X ≥ ${A.cut}) 是多少？</p>
      <p>X 的每個值 <i>k</i> 是一根從 <i>k</i> − ½ 到 <i>k</i> + ½ 的長條。要對上從 ${A.cut} 開始往上的長條，常態面積應該從 ${A.cut - 0.5} 起算：這就是 <b>連續性校正</b>。</p>
      <div class="eq">${tex(String.raw`P(X \ge ${A.cut}) \approx P\!\left(Z \ge \frac{${A.cut - 0.5} - ${M.A_MU}}{${M.A_SD}}\right) = 1 - \Phi(${(A.cut - 0.5 - M.A_MU) / M.A_SD}) = ${f(M.P60.cc, 4)}`)}</div>
      <p>精確的二項和是 ${f(M.P60.exact, 4)}。沒有校正時，P(Z ≥ ${(A.cut - M.A_MU) / M.A_SD}) = ${f(M.P60.raw, 4)}，明顯偏小。圖形把截斷線從 ${A.lo} 移到 ${A.hi}，並比較這三種結果。</p>
      <p>當 <i>p</i> 很小、<i>n</i> 很大，且 <i>np</i> 不大不小時，第 3 章的卜瓦松近似比常態近似更好。</p>
`,
    cam: { target: [ST.approx - 0.6, 3.4, 0], az: 0, el: 3, dist: 40 }, lit: 'narea', look: {}, scene: 'approx',
    fig: "Bin(100, ½) 與常態",
  },
];

export const PLATES = {
  // 6.1
  edens: { text: "Expo(1) 的密度 e^(−x)：非負，平均數為 1。", facts: () => [['E(X)', '1'], ['SD(X)', '1']] },
  etail: { text: "真正的尾巴，P(X ≥ a) = e^(−a)。", facts: s => { const a = M.aAt(M.clk(s, 'ineq')); return [['a', f(a, 2)], ['P(X ≥ a)', f(M.tailE(a), 4)]]; } },
  bound: { text: "馬可夫界限 E(X)/a = 1/a：對每個平均數為 1 的非負 X 都成立。", facts: s => { const a = M.aAt(M.clk(s, 'ineq')); return [['a', f(a, 2)], ['bound', f(M.markov(a), 4)], ['true', f(M.tailE(a), 4)]]; } },
  truth: { text: "Expo(1) 真正的尾巴 e^(−a)，用來比較。", facts: () => [['P(X ≥ 3)', f(M.P_GE3, 4)], ["a = 3 處的馬可夫界限", f(M.MARKOV3, 4)]] },
  // 6.2
  path: { text: "一串擲骰結果的移動平均。", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [['n', `${n}`], ["目前的平均", f(M.PATHS[0][n - 1], 3)]]; } },
  paths: { text: "另外四次獨立的過程。", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return M.PATHS.slice(1).map((p, i) => [`run ${i + 2}`, f(p[n - 1], 3)]); } },
  mu: { text: "擲一次的平均數 3.5。", facts: () => [['μ', '3.5'], ['σ²', '35/12']] },
  // 6.3
  mgfe: { text: "Expo(1) 的 MGF：t < 1 時是 1/(1 − t)。過了 t = 1 就是無限大。", facts: () => [['M(0)', '1'], ['M(0.5)', '2'], ['E(Xⁿ)', 'n!']] },
  mgfn: { text: "N(0, 1) 的 MGF：e^(t²/2)。", facts: () => [['E(Z)', '0'], ['E(Z²)', '1']] },
  tangent: { text: "M 在 t 處的切線。它在 t = 0 的斜率就是平均數。", facts: s => { const t = M.tAt(M.clk(s, 'mgf')); return [['t', f(t, 2)], ['M(t)', f(M.mgfE(t), 3)], ['M′(t)', f(M.dmgfE(t), 3)]]; } },
  // 6.4
  sumpmf: { text: "n 顆骰子點數和標準化後的精確 PMF：每根長條的面積是 P(Sₙ = s)。", facts: s => { const n = M.nAt(M.clk(s, 'clt')); return [['n', `${n}`], ['mean', f(3.5 * n, 1)], ['SD', f(Math.sqrt(M.D_VAR * n), 3)]]; } },
  phi: { text: "標準常態密度。", facts: () => [['φ(0)', f(M.normPdf(0), 4)]] },
  // 6.5
  binbars: { text: "Bin(100, 1/2) 的 PMF，截斷線以下的部分。", facts: () => [['mean', `${M.A_MU}`], ['SD', `${M.A_SD}`]] },
  binTail: { text: "截斷線上及其右側的長條。它們的和就是精確的 P(X ≥ cut)。", facts: s => { const c = M.cutAt(M.clk(s, 'approx')); return [['cut', `${c}`], ['exact', f(M.exactGE(c), 4)]]; } },
  ncurve: { text: "平均數 50、標準差 5 的常態密度。", facts: () => [['μ', `${M.A_MU}`], ['σ', `${M.A_SD}`]] },
  narea: { text: "從 cut − ½ 起算的常態面積：經過連續性校正的估計值。", facts: s => { const c = M.cutAt(M.clk(s, 'approx')); return [['cut', `${c}`], ['corrected', f(M.ccGE(c), 4)], ['uncorrected', f(M.rawGE(c), 4)], ['exact', f(M.exactGE(c), 4)]]; } },
};
