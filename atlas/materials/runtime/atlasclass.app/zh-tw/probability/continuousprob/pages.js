// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const B = M.BUS, IQ = M.IQ, PP = M.PP;

export const PAGES = [
  {
    kicker: "第 4 章", title: "連續型隨機變數", sub: "密度、面積與變數變換",
    body: `
      <p class="lede">1733 年，亞伯拉罕·棣美弗發現，試驗次數很多時，二項分布會接近一條平滑的鐘形曲線。後來高斯用同一條曲線描述天文測量的誤差，它就成了 <b>常態分布</b>。</p>
      <p>連續型隨機變數可以取區間內的任何值：身高、等待時間、誤差。任何單一精確值的機率都是 0，所以改用 <b>密度</b> 來描述，而機率就是密度曲線下的 <b>面積</b>。</p>
      <p>圖中是標準常態密度。紅色區域是距平均數 1、2、3 個標準差內的面積：分別佔整體的 ${f(100 * M.WITHIN[0], 1)}%、${f(100 * M.WITHIN[1], 1)}% 與 ${f(100 * M.WITHIN[2], 1)}%。</p>
      <p>這一章要建立機率密度函數（PDF）與累積分布函數（CDF）、用積分求期望值、均勻分布以及它為何能產生任何其他分布、指數分布及其無記憶性、常態分布、隨機變數的函數，以及把指數分布和卜瓦松計數連在一起的卜瓦松過程。</p>
`,
    cam: { target: [ST.normal - 1.0, 2.8, 0], az: -6, el: 5, dist: 40 }, lit: 'band', look: {}, scene: 'normal',
    fig: "鐘形曲線",
  },
  {
    kicker: '4.1', title: "PDF 與 CDF", sub: "機率就是曲線下的面積",
    body: `
      <p class="lede">若隨機變數 X 有一個 <b>機率密度函數</b>（PDF）<i>f</i>，則 X 是 <b>連續型</b> 的：這個函數滿足 <i>f</i>(<i>x</i>) ≥ 0 且總面積為 1，使得</p>
      <div class="eq">${tex(String.raw`P(a < X < b) = \int_a^b f(x)\,dx`)}</div>
      <p>密度不是機率。它可以大於 1；只有它下方的面積才是機率。任何單一點的面積是 0，所以 P(X = <i>a</i>) = 0，用 &lt; 或 ≤ 得到的答案相同。</p>
      <p>取 [0, 2] 上的 <i>f</i>(<i>x</i>) = ¾ <i>x</i>(2 − <i>x</i>)。它的面積是 ¾ (4 − 8/3) = 1。<b>CDF</b> F(<i>x</i>) = P(X ≤ <i>x</i>) 是從左邊到 <i>x</i> 的面積：</p>
      <div class="eq">${tex(String.raw`F(x) = \int_0^x \tfrac34 t(2-t)\,dt = \frac{3x^2 - x^3}{4}, \qquad 0 \le x \le 2`)}</div>
      <p>在圖中，紅色面積掃過 PDF，右邊的圓點沿著 CDF 爬升到同一個數值。反過來，PDF 是 CDF 的斜率：<i>f</i> = F′。所以 P(${M.A1} &lt; X &lt; ${M.B1}) = F(${M.B1}) − F(${M.A1}) = ${f(M.P_AB, 4)}。</p>
      <p>期望值是把總和換成積分，LOTUS 也是一樣的做法：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} E(X) &= \int x f(x)\,dx = ${M.E1} \\ E(X^2) &= \int x^2 f(x)\,dx = ${f(M.EX2_1, 1)} \\ \operatorname{Var}(X) &= E(X^2) - (EX)^2 = ${f(M.VAR1, 1)} \end{aligned}`)}</div>
`,
    cam: { target: [ST.pdf - 0.4, 3.0, 0], az: 0, el: 3, dist: 46 }, lit: 'area', look: {}, scene: 'pdf',
    fig: "PDF 下的面積，CDF 上的高度",
  },
  {
    kicker: '4.2', title: "均勻分布與普適性", sub: "一個均勻分布就能產生任何分布",
    body: `
      <p class="lede">若 X 的密度是平的，則 X 在 (<i>a</i>, <i>b</i>) 上 <b>均勻分布</b>：在這個區間上 <i>f</i>(<i>x</i>) = 1/(<i>b</i> − <i>a</i>)。機率與長度成正比。它的平均數是中點 (<i>a</i> + <i>b</i>)/2，變異數是 (<i>b</i> − <i>a</i>)²/12。</p>
      <p>(0, 1) 上的均勻分布是所有其他分布的原料。<b>均勻分布的普適性：</b>若 F 是連續且遞增的 CDF，且 U ~ Unif(0, 1)，則</p>
      <div class="eq">${tex(String.raw`X = F^{-1}(U) \ \text{has CDF } F, \qquad \text{because } P(F^{-1}(U) \le x) = P(U \le F(x)) = F(x)`)}</div>
      <p>反方向也成立：若 X 的 CDF 是 F，則 F(X) 服從 Unif(0, 1)。</p>
      <p>圖中以 CDF 為 F(<i>x</i>) = 1 − e<sup>−<i>x</i></sup> 的指數分布示範。解 <i>u</i> = 1 − e<sup>−<i>x</i></sup> 得 <i>x</i> = −ln(1 − <i>u</i>)。每顆紅球從左邊的均勻高度 <i>u</i> 出發，橫向跑到曲線，再落到下方的 <i>x</i>。${M.UNI.n} 個均勻抽樣堆成的直方圖，形狀像 e<sup>−<i>x</i></sup>。</p>
      <p>電腦就是這樣模擬的：亂數產生器給出均勻分布的數，再用反 CDF 把它們變成任何其他分布。Expo(1) 的中位數是 F<sup>−1</sup>(0.5) = ln 2 = ${f(M.MEDIAN_E, 3)}。</p>
`,
    cam: { target: [ST.universal - 1.9, 1.0, 0], az: 0, el: 3, dist: 42 }, lit: 'udraws', look: {}, scene: 'universal',
    fig: "均勻的高度經過反 CDF",
  },
  {
    kicker: '4.3', title: "指數分布", sub: "沒有記憶的等待時間",
    body: `
      <p class="lede">X ~ Expo(λ) 在 <i>x</i> &gt; 0 時的密度為 λe<sup>−λ<i>x</i></sup>，所以 P(X &gt; <i>x</i>) = e<sup>−λ<i>x</i></sup>。它的平均數是 1/λ，變異數是 1/λ²。它可用來描述等待時間：一通電話、一次衰變、一次故障。</p>
      <p>假設公車的等待時間服從平均 ${B.mean} 分鐘的指數分布，λ = 1/${B.mean}。等超過 ${B.s} 分鐘的機率是 e<sup>−1</sup> = ${f(M.P_GT10, 4)}，等待時間的中位數是 ${B.mean} ln 2 = ${f(B.mean * M.MEDIAN_E, 2)} 分鐘，比平均數短。</p>
      <p>現在假設你已經等了 ${B.s} 分鐘。指數分布是 <b>無記憶的</b>：</p>
      <div class="eq">${tex(String.raw`P(X > ${B.s + B.t} \mid X > ${B.s}) = \frac{e^{-${B.s + B.t}/${B.mean}}}{e^{-${B.s}/${B.mean}}} = e^{-${B.t}/${B.mean}} = P(X > ${B.t}) = ${f(M.P_GT15_GIVEN_10, 4)}`)}</div>
      <p>已經等了多久都沒有影響。圖形說明了原因：取密度在 ${B.s} 之後的紅色尾巴，往回平移 ${B.s} 分鐘，再放大 1/P(X &gt; ${B.s}) = e 倍。它恰好與整條曲線重合。已知你等了一段時間，剩下的等待時間又是一個全新的 Expo(1/${B.mean})。</p>
      <p>指數分布是唯一具有這個性質的連續分布。燈泡和人的壽命不是無記憶的（它們會老化），但距離下一次放射性衰變的時間是。</p>
`,
    cam: { target: [ST.expo - 0.2, 3.2, 0], az: 0, el: 3, dist: 43 }, lit: 'tail', look: {}, scene: 'expo',
    fig: "尾巴又變回整條曲線",
  },
  {
    kicker: '4.4', title: "常態分布", sub: "鐘形曲線與 68–95–99.7 法則",
    body: `
      <p class="lede"><b>標準常態</b> Z ~ N(0, 1) 的密度是 φ(<i>z</i>) = e<sup>−<i>z</i>²/2</sup>/√(2π)。它的 CDF Φ 無法用初等函數寫出公式；要查表，或用計算的。</p>
      <p>平均數為 μ、標準差為 σ 的常態分布是 X = μ + σZ，記為 N(μ, σ²)。要求機率，就要 <b>標準化</b>：減去平均數，再除以 σ。</p>
      <div class="eq">${tex(String.raw`P(X \le x) = \Phi\!\left(\frac{x - \mu}{\sigma}\right)`)}</div>
      <p>智商分數被調整為 N(${IQ.mu}, ${IQ.sd}²)。高於 ${IQ.cut} 的分數是 <i>z</i> = (${IQ.cut} − ${IQ.mu})/${IQ.sd} = ${(IQ.cut - IQ.mu) / IQ.sd} 個標準差以上，所以 P(X &gt; ${IQ.cut}) = 1 − Φ(2) = ${f(M.P_IQ, 4)}：大約每 ${Math.round(1 / M.P_IQ)} 人中有 1 人。</p>
      <p>圖中的區域依序走過 ±1σ、±2σ 與 ±3σ：${f(100 * M.WITHIN[0], 2)}%、${f(100 * M.WITHIN[1], 2)}% 與 ${f(100 * M.WITHIN[2], 2)}%。精確的 95% 點是 Φ<sup>−1</sup>(0.975) = ${f(M.Z95, 2)}。</p>
      <p>常態分布是對稱的，所以 Φ(−<i>z</i>) = 1 − Φ(<i>z</i>)。獨立常態的和仍是常態，平均數與變異數分別相加。而且根據中央極限定理（第 6 章），許多獨立的、幾乎任何形狀的部分加起來，會接近常態，這就是鐘形曲線無所不在的原因。</p>
`,
    cam: { target: [ST.normal - 1.0, 2.8, 0], az: 0, el: 3, dist: 36 }, lit: 'band', look: {}, scene: 'normal',
    fig: "1、2、3 個標準差之內",
  },
  {
    kicker: '4.5', title: "隨機變數的函數", sub: "CDF 法與變數變換",
    body: `
      <p class="lede">若 X 是連續的，且 Y = <i>g</i>(X)，則 Y 的密度不是 <i>f</i><sub>X</sub>(<i>g</i>(<i>x</i>))。最穩當的做法是透過 CDF 來求。</p>
      <p>令 X ~ Unif(0, 1)，Y = X²。對 0 &lt; <i>y</i> &lt; 1，</p>
      <div class="eq">${tex(String.raw`F_Y(y) = P(X^2 \le y) = P(X \le \sqrt y) = \sqrt y, \qquad f_Y(y) = F_Y'(y) = \frac{1}{2\sqrt y}`)}</div>
      <p>所以 P(Y &lt; 0.25) = P(X &lt; 0.5) = ${f(M.P_Y_LT_QUARTER, 1)}：一半的平方值落在最下面的四分之一。小於 1 的數平方後會變小，越靠近 0 變得越多，所以抽樣會堆積在那裡。圖中每顆紅球從均勻的 <i>x</i> 升到曲線，再向左轉到它的 <i>y</i> = <i>x</i>²；左邊的藍色長條是 Y 的直方圖，位於曲線 1/(2√<i>y</i>) 之下。</p>
      <p>對遞增（或遞減）的 <i>g</i>，若反函數為 <i>x</i> = <i>g</i><sup>−1</sup>(<i>y</i>)，就得到 <b>變數變換</b> 公式：</p>
      <div class="eq">${tex(String.raw`f_Y(y) = f_X(x) \left| \frac{dx}{dy} \right|`)}</div>
      <p>這裡 <i>dx</i>/<i>dy</i> = 1/(2√<i>y</i>)。如果只求平均數，就不需要密度：LOTUS 給出 E(Y) = ∫<sub>0</sub><sup>1</sup> <i>x</i>² <i>dx</i> = 1/3 = ${f(M.E_Y, 3)}。這不等於 (EX)² = 1/4：一般來說 E(<i>g</i>(X)) ≠ <i>g</i>(E X)。</p>
`,
    cam: { target: [ST.transform - 1.0, 3.2, 0], az: 0, el: 3, dist: 45 }, lit: 'yhist', look: {}, scene: 'transform',
    fig: "均勻抽樣取平方",
  },
  {
    kicker: '4.6', title: "卜瓦松過程", sub: "指數間隔與卜瓦松計數",
    body: `
      <p class="lede">速率為 λ 的 <b>卜瓦松過程</b> 是一串隨時間到達的事件，在任何長度為 <i>t</i> 的區間內的到達數服從 Pois(λ<i>t</i>)，且不相交的區間內的計數互相獨立。</p>
      <p>同一個過程也可以用它的間隔來描述。第一次到達的時間大於 <i>t</i>，恰好等價於 [0, <i>t</i>] 內沒有任何到達，所以</p>
      <div class="eq">${tex(String.raw`P(T_1 > t) = P(N_t = 0) = e^{-\lambda t}`)}</div>
      <p>第一次等待服從 Expo(λ)，而由無記憶性，之後每個間隔都是全新且獨立的 Expo(λ)。第 <i>n</i> 次到達的時間是其中 <i>n</i> 個的總和，服從 Gamma(<i>n</i>, λ)。</p>
      <p>圖形模擬了一小時，速率為每分鐘 λ = ${PP.rate}：共 ${M.ARRIVALS.length} 次到達（預期次數是 ${PP.rate * PP.minutes}），平均間隔是 ${f(M.MEAN_GAP, 3)} 分鐘，而 1/${PP.rate} = ${f(1 / PP.rate, 3)}。在右邊，藍色長條計算有 0、1、2、… 次到達的分鐘數，紅色標記是 60 個獨立的 Pois(${PP.rate}) 計數所預期的結果。</p>
      <p>某一分鐘內沒有到達的機率 = e<sup>−${PP.rate}</sup> = ${f(M.P_NONE_MIN, 4)}，間隔超過半分鐘的機率 = e<sup>−1.5</sup> = ${f(M.P_GAP_GT_HALF, 4)}。客服專線的來電、蓋革計數器的點擊聲，以及一場比賽中的進球，常以這種方式建立模型。</p>
`,
    cam: { target: [ST.process, 3.0, 0], az: 0, el: 3, dist: 52 }, lit: 'arrivals', look: {}, scene: 'process',
    fig: "一小時內的到達",
  },
];

export const PLATES = {
  // 4.1
  density: { text: "PDF f(x) = ¾ x(2 − x)，定義在 [0, 2]。它的總面積是 1；它的高度是密度，不是機率。", facts: () => [['f(1)', '0.75'], ['E(X)', `${M.E1}`], ['Var(X)', f(M.VAR1, 1)]] },
  area: { text: "f 在 x 以左的面積：P(X ≤ x)。", facts: s => { const x = M.pdfX(M.clk(s, 'pdf')); return [['x', f(x, 2)], ['P(X ≤ x)', f(M.cdf1(x), 4)]]; } },
  cdfc: { text: "CDF，F(x) = (3x² − x³)/4。它從 0 升到 1，在每個 x 的斜率是 f(x)。", facts: () => [[`F(${M.A1})`, f(M.cdf1(M.A1), 4)], [`F(${M.B1})`, f(M.cdf1(M.B1), 4)], [`P(${M.A1} < X < ${M.B1})`, f(M.P_AB, 4)]] },
  // 4.2
  ecdf: { text: "Expo(1) 的 CDF，F(x) = 1 − e^(−x)。反過來讀，它把高度 u 變成 x = −ln(1 − u)。", facts: () => [['F⁻¹(0.5)', f(M.MEDIAN_E, 4)], ['F⁻¹(0.9)', f(M.toExpo(0.9), 4)]] },
  ehist: { text: "到目前為止的抽樣中，x = −ln(1 − u) 的直方圖（以密度標度），與 e^(−x) 比較。", facts: s => { const k = M.landedU(M.uniT(M.clk(s, 'universal'))); return [['draws', `${k}`], ["目前的平均", k ? f(M.XS.slice(0, k).reduce((a, b) => a + b, 0) / k, 3) : '–'], ['E(X)', '1']]; } },
  udraws: { text: "(0, 1) 上的均勻抽樣 u：每個先橫向跑到高度 u 的 CDF，再落到它的 x。", facts: () => [['draws', `${M.UNI.n}`], ['distribution', 'Unif(0, 1)']] },
  // 4.3
  epdf: { text: `平均 ${B.mean} 分鐘的等待時間的密度：λe^(−λx)，λ = 1/${B.mean}。`, facts: () => [['mean', `${B.mean} min`], ['median', `${f(B.mean * M.MEDIAN_E, 2)} min`], ['sd', `${B.mean} min`]] },
  tail: { text: `密度在 ${B.s} 分鐘之後的部分。往回平移並放大 e 倍後，它就是整條曲線：這個等待時間沒有記憶。`, facts: () => [[`P(X > ${B.s})`, f(M.P_GT10, 4)], [`P(X > ${B.s + B.t} | X > ${B.s})`, f(M.P_GT15_GIVEN_10, 4)], [`P(X > ${B.t})`, f(M.P_GT5, 4)]] },
  // 4.4
  npdf: { text: "標準常態密度，φ(z) = e^(−z²/2)/√(2π)。下方是同樣的點在智商量表 N(100, 15²) 上的位置。", facts: () => [['φ(0)', f(M.normPdf(0), 4)], [`P(IQ > ${IQ.cut})`, f(M.P_IQ, 4)]] },
  band: { text: "距平均數 k 個標準差內的面積。", facts: s => { const k = M.bandK(M.clk(s, 'normal')); return [['k', `${k}`], ['P(|Z| < k)', f(M.WITHIN[k - 1], 4)], ["智商範圍", `${IQ.mu - k * IQ.sd} to ${IQ.mu + k * IQ.sd}`]]; } },
  // 4.5
  square: { text: "y = x²：(0, 1) 中的每個 x 都對應到較小的 y。", facts: () => [['F_Y(y)', '√y'], ['P(Y < 0.25)', f(M.P_Y_LT_QUARTER, 2)]] },
  yhist: { text: "到目前為止的抽樣中，Y = X² 的直方圖（以密度標度），與 1/(2√y) 比較。", facts: s => { const k = M.landedT(M.trT(M.clk(s, 'transform'))); return [['draws', `${k}`], ["目前的平均", k ? f(M.TYS.slice(0, k).reduce((a, b) => a + b, 0) / k, 3) : '–'], ['E(Y)', f(M.E_Y, 3)]]; } },
  xdraws: { text: "X 在 (0, 1) 上的均勻抽樣。", facts: () => [['draws', `${M.TR.n}`], ['E(X)', '0.5'], ['(EX)²', '0.25']] },
  // 4.6
  timeline: { text: "一小時，每列十分鐘，每分鐘一個刻度。", facts: s => [['minutes', `${Math.floor(M.ppT(M.clk(s, 'process')))}`]] },
  arrivals: { text: `每分鐘 ${PP.rate} 次的到達速率。它們之間的間隔是獨立的 Expo(${PP.rate})。`, facts: s => { const T = M.ppT(M.clk(s, 'process')); return [["目前的到達數", `${M.ARRIVALS.filter(t => t < T).length}`], ["平均間隔", f(M.MEAN_GAP, 3)], ['1/λ', f(1 / PP.rate, 3)]]; } },
  counts: { text: "到目前為止的分鐘中，有 0、1、2、… 次到達的分鐘數。", facts: s => { const h = M.histPP(M.ppT(M.clk(s, 'process'))); return [0, 2, 3, 4].map(k => [`${k} arrivals`, `${h[k]}`]); } },
  ppois: { text: `60 個獨立的 Pois(${PP.rate}) 計數所預期的結果。`, facts: () => [0, 2, 3, 4].map(k => [`${k} arrivals`, f(60 * M.pois(k, PP.rate), 1)]) },
};
