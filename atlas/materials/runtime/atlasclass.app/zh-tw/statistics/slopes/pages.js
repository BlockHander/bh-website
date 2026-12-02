// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.POP, O = M.OUT, I95 = M.CI95, I99 = M.CI99;
const ts = I95.ts.toFixed(3), ts99 = I99.ts.toFixed(3);
const R = Math.sqrt(O.r2 / 100);
const iv = I => `(${f(I.lo, 3)}, ${f(I.hi, 3)})`;
const maxRes = Math.max(...M.RES.map(Math.abs));

export const PAGES = [
  {
    kicker: "第 9 章", title: "斜率的推論", sub: "趨勢是真的嗎?",
    body: `
      <p class="lede">最小平方直線描述的是一個樣本。推論要問的是:這條直線能告訴我們整個母體的直線是什麼樣子。</p>
      <p>一位老師隨機選出 ${P.n} 名學生,記錄每人為一次考試讀了幾小時的書,以及各自的成績。整體來看,讀書時數越多,成績越高。但這個趨勢是真的,還是這麼小的樣本也可能偶然出現?</p>
      <p>圖中建立了一個答案已知的母體。黑線是它的<b>母體迴歸直線</b>:每個讀書時數下的平均成績。在每個 <i>x</i> 處,成績以這條線為中心呈常態分布(藍色曲線)。每位學生的成績,都是從其讀書時數所對應的曲線中抽出的。</p>
      <p>紅線是由樣本配適出來的:斜率 <i>b</i> = ${f(O.b, 3)},而母體的斜率為 β = ${P.beta}。實際上 β 永遠未知,我們手上只有 <i>b</i>。</p>
      <p>本章會先說明模型,再說明 <i>b</i> 如何隨樣本而變動,檢查條件,為 β 建立<b>信賴區間</b>,<b>檢定</b> β = 0 是否成立,並從電腦輸出中讀出這一切,最後在課程所有的方法中選出適當的程序。</p>`,
    cam: { target: [ST.model + 0.4, 2.7, 0.6], az: 30, el: 13, dist: 33 }, lit: 'sample', look: {}, scene: 'model',
    fig: "一條母體直線,和一個樣本",
  },
  {
    kicker: '9.1', title: "母體迴歸模型", sub: "每個 x 處的 y 都呈常態分布",
    body: `
      <p class="lede">斜率的推論建立在一個模型上:在每個 <i>x</i> 值處,反應變數 <i>y</i> 呈常態分布,以一條直線為中心,且變異程度相同。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_y &= \alpha + \beta x \\ y &= \alpha + \beta x + \varepsilon,\quad \varepsilon \sim N(0,\ \sigma)\end{aligned}`)}</div>
      <p><b>α</b>、<b>β</b> 與 <b>σ</b> 是母數:分別為母體迴歸直線的截距和斜率,以及 <i>y</i> 對這條直線的標準差,且每個 <i>x</i> 處都相同。樣本以統計量來估計各個母數:</p>
      <table class="data">
        <tr><th>母數</th><th>統計量</th><th>圖中數值</th></tr>
        <tr><td>α(截距)</td><td><i>a</i></td><td>${P.alpha} → ${f(O.a, 3)}</td></tr>
        <tr><td>β(斜率)</td><td><i>b</i></td><td>${P.beta} → ${f(O.b, 3)}</td></tr>
        <tr><td>σ(對直線的標準差)</td><td><i>s</i></td><td>${P.sigma} → ${f(O.s, 3)}</td></tr>
        <tr><td>μ<sub><i>y</i></sub>(<i>x</i> 處的 <i>y</i> 平均數)</td><td><i>ŷ</i></td><td>α + β<i>x</i> → <i>a</i> + <i>bx</i></td></tr>
      </table>
      <p>β 是全校學生每多讀一小時,<b>平均</b>成績的變化量。這裡 β = ${P.beta}:讀 ${M.BELLS[1]} 小時時平均為 ${M.mu(M.BELLS[1])},讀 ${M.BELLS[2]} 小時時平均為 ${M.mu(M.BELLS[2])}。</p>
      <p><i>s</i> 由殘差來估計 σ,因為先估計了兩個數(<i>a</i> 與 <i>b</i>),所以除以 <i>n</i> − 2:</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (y_i - \hat y_i)^2}{n-2}} = ${f(O.s, 3)}`)}</div>
      <p>本章每個檢定背後的問題是:這些點是否真的呈直線排列,還是即使 β 為 0,也可能偶然出現像 <i>b</i> 這樣的斜率?</p>`,
    cam: { target: [ST.model + 0.6, 2.8, 0.7], az: 42, el: 11, dist: 30 }, lit: 'bells', look: {}, scene: 'model',
    fig: "每個 x 處都是常態,且 σ 相同",
  },
  {
    kicker: '9.1', title: "樣本斜率會變動", sub: "b 的抽樣分布",
    body: `
      <p class="lede">同一母體的另一個樣本,會得到另一條直線和另一個斜率。所有可能樣本的斜率構成 <b><i>b</i> 的抽樣分布</b>。</p>
      <p>圖中保持相同的 ${P.n} 個讀書時數,重新抽出成績,共 ${M.NFAN} 次。每條配適的直線(先紅後灰)相對於真實直線都有些不同的傾斜,每個斜率都會落入點圖中。</p>
      <p>當模型成立時,<i>b</i> 的抽樣分布呈常態,以 β 為中心(<i>b</i> 是<b>不偏</b>估計量),標準差為</p>
      <div class="eq">${tex(String.raw`\sigma_b = \frac{\sigma}{\sigma_x\sqrt n} = \frac{${P.sigma}}{${f(M.SIGMA_X, 3)}\sqrt{${P.n}}} = ${f(M.SIGMA_B, 3)}`)}</div>
      <p>其中 σ<sub><i>x</i></sub> 是 <i>x</i> 值的標準差(除以 <i>n</i>)。這 ${M.NFAN} 個斜率的平均數為 ${f(M.FAN_MEAN, 2)},標準差為 ${f(M.FAN_SD, 2)},接近 ${P.beta} 與 ${f(M.SIGMA_B, 2)}。</p>
      <p><b>什麼會讓 <i>b</i> 的變異變小:</b>對直線的離散較小(σ 較小)、<i>x</i> 的分散較大(σ<sub><i>x</i></sub> 較大),以及樣本較大。把 <i>x</i> 值分散開來,比擠在一起更能確定一條直線。</p>
      <p>σ 未知,所以用 <i>s</i> 取代,並以 <i>s<sub>x</sub></i>√(<i>n</i> − 1) 取代 σ<sub><i>x</i></sub>√<i>n</i>。這就得到斜率的<b>標準誤</b>,用它標準化後會得到自由度為 <i>n</i> − 2 的 <i>t</i> 分布:</p>
      <div class="eq">${tex(String.raw`SE_b = \frac{s}{s_x\sqrt{n-1}} = \frac{${f(O.s, 3)}}{${f(M.FIT.sx, 3)}\sqrt{${P.n - 1}}} = ${f(O.seB, 3)}`)}</div>
      <div class="eq">${tex(String.raw`t = \frac{b-\beta}{SE_b},\qquad df = n-2`)}</div>`,
    cam: { target: [ST.fan - 0.6, 2.7, 0], az: 0, el: 4, dist: 50 }, lit: 'dotplot', look: {}, scene: 'fan',
    fig: "每個樣本都有一個斜率",
  },
  {
    kicker: '9.2', title: "推論的條件", sub: "LINER:線性、獨立、常態、等標準差、隨機",
    body: `
      <p class="lede">只有在模型適用時,區間和檢定才可靠。在做任何計算之前,先用資料檢查五個條件。</p>
      <table class="data">
        <tr><th>條件</th><th>檢查方式</th></tr>
        <tr><td><b>L</b>inear(線性)</td><td>散布圖大致呈直線;殘差圖沒有曲線趨勢</td></tr>
        <tr><td><b>I</b>ndependent(獨立)</td><td>不放回抽樣:<i>n</i> ≤ 母體的 10%</td></tr>
        <tr><td><b>N</b>ormal(常態)</td><td>殘差的直方圖或點圖:沒有明顯偏態或離群值</td></tr>
        <tr><td><b>E</b>qual SD(等標準差)</td><td>殘差圖:沒有扇形,每個 <i>x</i> 處的離散程度相同</td></tr>
        <tr><td><b>R</b>andom(隨機)</td><td>隨機樣本或隨機化實驗</td></tr>
      </table>
      <p>對這 ${P.n} 名學生:殘差圖(中)是以 0 為中心、沒有規律的帶狀分布,沒有曲線也沒有扇形,所以線性與等標準差條件成立。殘差的直方圖(右)只有一個峰,沒有明顯偏態;最大的殘差為 ${f(maxRes, 1)},約為 ${f(maxRes / O.s, 1)} 個 <i>s</i>,不算極端離群值。這些學生是隨機樣本,而且 ${P.n} ≤ 全校 ${M.SCHOOL} 名學生的 10%。</p>
      <p><b>常見錯誤。</b>常態性要檢查<b>殘差</b>,而不是 <i>x</i> 或 <i>y</i>。在這裡,沒有任何「<i>n</i> ≥ 30」的規則可以讓偏態的殘差圖過關。殘差圖呈曲線,代表斜率並不是合適的摘要:任何區間都無法補救。</p>`,
    cam: { target: [ST.resid + 3.4, 2.5, 0], az: 0, el: 4, dist: 40 }, lit: 'residplot', look: {}, scene: 'resid',
    fig: "殘差:無曲線,無扇形",
  },
  {
    kicker: '9.2', title: "解讀迴歸輸出", sub: "Coef、SE Coef、T、P、S 與 R-Sq",
    body: `
      <p class="lede">軟體會把迴歸結果印成標準表格。本章需要的每個數字都在裡面。</p>
      ${M.OUTPUT}
      <p><b>Coef.</b>「Constant」列給出截距 <i>a</i>;以解釋變數命名的那一列給出斜率 <i>b</i>:</p>
      <div class="eq">${tex(String.raw`\widehat{\text{score}} = ${f(O.a, 3)} + ${f(O.b, 3)}\,(\text{hours})`)}</div>
      <p>Hours 的 <b>SE Coef</b> 為 <i>SE<sub>b</sub></i> = ${f(O.seB, 3)}。<b>T</b> = Coef/SE Coef = ${O.t}:這是 H<sub>0</sub>: β = 0 的檢定統計量。<b>P</b> = ${O.p.toFixed(3)} 是它的雙尾 P 值。</p>
      <p><b>S</b> = <i>s</i> = ${f(O.s, 3)}:實際成績與預測成績通常相差約 ${f(O.s, 1)} 分。<b>R-Sq</b> = <i>r</i><sup>2</sup>:成績變異中有 ${O.r2}% 可由讀書時數的線性模型解釋。於是 <i>r</i> = +√${(O.r2 / 100).toFixed(3)} = ${R.toFixed(3)},與斜率一樣為正。</p>
      <p><b>解讀斜率:</b>每多讀一小時,預測成績約增加 ${f(O.b, 3)} 分。</p>
      <p><b>常見錯誤。</b>Constant 列的 T 和 P 檢定的是 α = 0,這很少是值得問的問題。S 不是 <i>SE<sub>b</sub></i>。本課程不需要 R-Sq(adj)。</p>`,
    cam: { target: [ST.resid - 9.8, 2.8, 0], az: -6, el: 4, dist: 31 }, lit: 'fit', look: {}, scene: 'resid',
    fig: "由報表得到的迴歸直線",
  },
  {
    kicker: '9.2', title: "斜率的信賴區間", sub: "<i>b</i> ± <i>t</i>*·<i>SE<sub>b</sub></i>,自由度為 <i>n</i> − 2",
    body: `
      <p class="lede">β 的信賴區間就是樣本斜率加減誤差界限。</p>
      <div class="eq">${tex(String.raw`b \pm t^*\,SE_b, \qquad df = n - 2`)}</div>
      <p><b>計算。</b>當 <i>n</i> = ${P.n}、df = ${M.DF},且信賴水準為 95% 時,<i>t</i>* = ${ts}。由輸出結果可得:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}${f(O.b, 3)} &\pm ${ts}\,(${f(O.seB, 3)}) \\ = ${f(O.b, 3)} &\pm ${f(I95.me, 3)} = (${f(I95.lo, 3)},\ ${f(I95.hi, 3)})\end{aligned}`)}</div>
      <p><b>結論。</b>我們有 95% 的信心,從 ${f(I95.lo, 3)} 到 ${f(I95.hi, 3)} 的這個區間,涵蓋了這所學校學生考試成績對讀書時數的母體迴歸直線斜率。也就是說,每多讀一小時,平均成績會增加 ${f(I95.lo, 2)} 到 ${f(I95.hi, 2)} 分。</p>
      <p><b>信賴水準</b>說的是方法:在重複抽樣下,以這種方式建立的區間約有 95% 會涵蓋 β。右側的 ${M.NSTACK} 個樣本中,有 ${M.NSTACK - M.MISSES} 個(共 ${M.NSTACK} 個區間)涵蓋了 β。任何一個特定的區間,不是涵蓋 β,就是沒有涵蓋。</p>
      <p>圖中將信賴水準從 80% 調到 99%:水準越高,需要的 <i>t</i>* 越大,區間也越寬。在 99% 時,<i>t</i>* = ${ts99},區間為 ${iv(I99)}。</p>
      <p>完整的答案要寫出所用的程序(斜率的 <i>t</i> 區間),檢查條件,進行計算,並在情境中下結論。</p>`,
    cam: { target: [ST.ci - 1.7, 2.6, 0], az: 0, el: 4, dist: 46 }, lit: 'interval', look: {}, scene: 'ci',
    fig: "β 的區間",
  },
  {
    kicker: '9.3', title: "用區間來說明論點", sub: "所宣稱的斜率是否在可信的數值範圍內?",
    body: `
      <p class="lede">信賴區間內的值,就是 β 的可能值。若某個宣稱的值落在區間之外,就是反對該宣稱的證據。</p>
      <p><b>兩者有關係嗎?</b>若 β = 0,平均分數不會隨時數改變:兩者沒有線性關係。0 不在 95% 區間 ${iv(I95)} 內,而且區間內的每個值都是正的。所以資料提供了令人信服的證據,顯示 β > 0:在母體中,時數越多,平均分數越高。</p>
      <p>在 99% 時,區間是 ${iv(I99)}。它包含 0,所以在該信賴水準下,0 是可能的值:證據不夠強,無法排除沒有關係的可能。</p>
      <p><b>一項宣稱。</b>某家補習公司說,每多讀一小時,平均可多得 ${M.CLAIM} 分。${M.CLAIM} 高於兩個區間,所以資料提供了令人信服的證據來反對這項宣稱:真正的斜率似乎比較小。</p>
      <p><i>C</i>% 區間與顯著水準 α = 1 − <i>C</i> 的雙尾檢定結果一致:當 β<sub>0</sub> 落在區間之外時,檢定恰好會拒絕 β = β<sub>0</sub>。區間告訴我們更多:斜率可能有多大。</p>
      <p><b>常見錯誤。</b>區間內的值是可能的,而不是已證實的:「0 在區間內,所以沒有關係」是錯的。而「β 有 95% 的機率在區間內」也是錯的:β 是固定的;95% 是這個方法涵蓋真值的比率。</p>
    `,
    cam: { target: [ST.ci - 5.4, 2.3, 0], az: 0, el: 4, dist: 28 }, lit: 'claims', look: {}, scene: 'ci',
    fig: "0 合理嗎?宣稱的值合理嗎?",
  },
  {
    kicker: '9.4', title: "建立斜率的檢定", sub: "H<sub>0</sub>:β = 0,對立假設是你想要證明的那一個",
    body: `
      <p class="lede">斜率的顯著性檢定要問的是:樣本斜率與假設值(通常是 0)相差太遠,以致無法歸因於偶然嗎?</p>
      <p><b>假設</b>是關於母體斜率 β,絕不是關於 <i>b</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}H_0\!&: \beta = 0 \\ H_a\!&: \beta > 0,\ \ \beta < 0\ \ \text{or}\ \ \beta \neq 0\end{aligned}`)}</div>
      <p>H<sub>0</sub>:β = 0 表示沒有線性關係:在每個 <i>x</i> 上,<i>y</i> 的平均數都相同。要在情境中定義 β:「該校所有學生的測驗分數對讀書時數的母體迴歸線斜率」。H<sub>a</sub> 要依題目來選,而且要在看到資料之前決定。</p>
      <p>老師想知道分數與時數到底有沒有線性關係,所以 H<sub>a</sub>:β ≠ 0,α = 0.05。這個程序是<b>斜率的 <i>t</i> 檢定</b>,條件與 LINER 相同,已在 9.2 檢查過。</p>
      <p><b>為什麼需要檢定。</b>右邊是 H<sub>0</sub> 成立的世界:真正的直線是水平的,樣本從中抽出,時數和離散程度都與我們的相同。它們的迴歸線仍然會因偶然而傾斜。在 ${M.NNULL} 個這樣的樣本中,有 ${M.NULL_STEEP} 個的斜率和我們的一樣陡,${f(O.b, 3)},不論正負方向。如果 H<sub>0</sub> 為真,我們的斜率就算罕見。</p>
      <p>H<sub>0</sub> 也可以是另一個值 β = β<sub>0</sub>,例如某個宣稱的斜率;檢定方式相同,只是用 β<sub>0</sub> 取代 0。</p>
    `,
    cam: { target: [ST.nul + 0.4, 2.8, 0], az: 4, el: 5, dist: 30 }, lit: 'nullfan', look: {}, scene: 'nul',
    fig: "β = 0 的世界",
  },
  {
    kicker: '9.5', title: "進行斜率的檢定", sub: "<i>t</i> = (<i>b</i> − β<sub>0</sub>)/<i>SE<sub>b</sub></i>,而 <i>P</i> 值來自 <i>t</i> 分布",
    body: `
      <p class="lede">檢定統計量計算的是:樣本斜率與假設斜率相差幾個標準誤。</p>
      <div class="eq">${tex(String.raw`t = \frac{b - \beta_0}{SE_b} = \frac{${f(O.b, 3)} - 0}{${f(O.seB, 3)}} = ${f(M.T_OBS, 2)}`)}</div>
      <p>其中 df = <i>n</i> − 2 = ${M.DF}。輸出顯示 T = ${O.t},是用未四捨五入的 <i>b</i> 和 <i>SE<sub>b</sub></i> 算出的;用哪個都可以。</p>
      <p><b>P 值</b>是在 H<sub>0</sub> 為真時,得到至少這麼極端的 <i>t</i> 的機率。H<sub>a</sub> 是雙尾的,所以兩側尾部都要算:<i>P</i> = 2<i>P</i>(<i>t</i> ≥ ${O.t}) = ${O.p.toFixed(3)},與輸出所示相同。在圖中,9.4 的虛無樣本把它們的 <i>t</i> 值落到 <i>t</i> 曲線上;${M.NNULL} 個中有 ${M.NULL_EXTREME} 個,${(M.NULL_EXTREME / M.NNULL).toFixed(3)},落在紅色的尾部。</p>
      <p><b>解讀。</b>假設母體中讀書時數與分數之間沒有線性關係,那麼單憑偶然,得到與 0 相差至少 ${f(O.b, 3)} 的樣本斜率的機率是 ${O.p.toFixed(3)}。</p>
      <p><b>下結論。</b>因為 <i>P</i> = ${O.p.toFixed(3)} < α = 0.05,所以拒絕 H<sub>0</sub>。有令人信服的證據顯示,這所學校學生的讀書時數與測驗分數之間有線性關係。</p>
      <p><b>常見錯誤。</b>絕不說「接受 H<sub>0</sub>」:應說未能拒絕。P 值不是 H<sub>0</sub> 為真的機率。而且這些學生是自己選擇讀書時間的:這是觀察性研究,只能顯示關聯,不能說多讀書<i>導致</i>分數較高。只有隨機化實驗才能支持因果關係。</p>
    `,
    cam: { target: [ST.tdist, 2.4, 0], az: 0, el: 4, dist: 35 }, lit: 'pvalue', look: {}, scene: 'tdist',
    fig: "我們的 t 有多極端?",
  },
  {
    kicker: '9.5', title: "單尾檢定、其他宣稱與錯誤", sub: "當報表上的 P 值不是答案時",
    body: `
      <p class="lede">輸出中的 T 和 P 回答的是一個問題:β = 0 的雙尾檢定。其他問題還需要多做一小步。</p>
      <p><b>單尾。</b>若 H<sub>a</sub>:β > 0,P 值只取一側尾部。當 <i>b</i> 在 H<sub>a</sub> 所預測的那一側時,把輸出的 P 減半:${O.p.toFixed(3)}/2 = ${M.P_ONE.toFixed(4)}。當 <i>b</i> 在另一側時,P 值是 1 減去該值,而且沒有支持 H<sub>a</sub> 的證據。</p>
      <p><b>另一個 β<sub>0</sub>。</b>要檢定補習公司的宣稱,H<sub>0</sub>:β = ${M.CLAIM},對立假設 H<sub>a</sub>:β < ${M.CLAIM},要手算 <i>t</i>:</p>
      <div class="eq">${tex(String.raw`t = \frac{${f(O.b, 3)} - ${M.CLAIM}}{${f(O.seB, 3)}} = ${f(M.T_CLAIM, 2)}`)}</div>
      <div class="eq">${tex(String.raw`P = P(t \le ${f(M.T_CLAIM, 2)}) = ${(M.P_CLAIM / 2).toFixed(4)}`)}</div>
      <p>df = ${M.DF} 時:有強力證據顯示真正的斜率小於 ${M.CLAIM},與 9.3 的區間所顯示的相同。</p>
      <p><b>檢定與區間一致。</b><i>P</i> = ${O.p.toFixed(3)} < 0.05,而 95% 區間不含 0。<i>P</i> = ${O.p.toFixed(3)} > 0.01,而 99% 區間包含 0。</p>
      <p><b>錯誤。</b>這裡的<b>第一型錯誤</b>,是在母體中時數與分數其實沒有線性關係時,卻斷定兩者有線性關係;其機率為 α。<b>第二型錯誤</b>則是漏掉了確實存在的關係。較大的樣本、較大的 <i>x</i> 離散程度,以及較大的 α,都會讓第二型錯誤較不容易發生。</p>
    `,
    cam: { target: [ST.tdist + 0.6, 2.0, 0], az: 0, el: 4, dist: 34 }, lit: 'tstat', look: {}, scene: 'tdist',
    fig: "t 之外的尾部",
  },
  {
    kicker: '9.6', title: "選擇推論方法", sub: "讓方法符合問題",
    body: `
      <p class="lede">課程中的每一種程序,都在回答某一類問題。針對資料問三個問題,就能找出該用哪一種。</p>
      <p><b>1. 測量的是什麼?</b>每個個體的一個類別(比例、次數)、一個數值(平均數),或每個個體的兩個數值(斜率)。<b>2. 有幾個樣本或組別,</b>它們是否配對?<b>3. 是估計還是檢定?</b>「多大……」或「估計……」要用信賴區間;「是否有足夠證據……」則用檢定。</p>
      <table class="data">
        <tr><th>程序</th><th>適用時機</th></tr>
        <tr><td>1-prop <i>z</i></td><td>一個類別變數,一個樣本:<i>p</i></td></tr>
        <tr><td>2-prop <i>z</i></td><td>一個類別變數,兩個組別:<i>p</i><sub>1</sub> − <i>p</i><sub>2</sub></td></tr>
        <tr><td>χ² 適合度檢定</td><td>一個類別變數,以整個分布對照某個宣稱</td></tr>
        <tr><td>1-sample <i>t</i></td><td>一個數值變數,一個樣本:μ</td></tr>
        <tr><td>paired <i>t</i></td><td>每個個體有兩次測量:μ<sub>diff</sub></td></tr>
        <tr><td>2-sample <i>t</i></td><td>一個數值變數,兩個獨立組別:μ<sub>1</sub> − μ<sub>2</sub></td></tr>
        <tr><td>χ² 同質性檢定</td><td>一個類別變數,多個獨立樣本或多種處理</td></tr>
        <tr><td>χ² 獨立性檢定</td><td>一個樣本中的兩個類別變數</td></tr>
        <tr><td>斜率的 <i>t</i></td><td>兩個數值變數,線性關係:β</td></tr>
      </table>
      <p><b>題目用字的線索:</b>「比例」、「百分比」→ <i>z</i>;「平均數」、「平均」→ <i>t</i>;類別變數之間的「關係」→ χ²;數值變數之間的關係 → 斜率。</p>
      <p><b>常見錯誤。</b>把配對資料當成兩個樣本來分析(同一批人測量兩次就是配對)。混淆同質性與獨立性:要看研究設計是多個樣本還是一個樣本。談相關的問題要用斜率檢定,而不是 χ² 檢定。</p>`,
    cam: { target: [ST.choose + 1.1, 3.2, 0], az: 0, el: 6, dist: 39 }, lit: 'pick', look: {}, scene: 'choose',
    fig: "該用哪個程序?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const n = s => M.fanCount(M.fanT(M.clk(s, 'fan')));
export const PLATES = {
  popline: { text: "母體迴歸線 μ<sub>y</sub> = α + βx:這所學校所有讀 x 小時的學生的平均分數。在這裡畫出來是為了讓人看得見;實際上它是未知的。", facts: () => [['α', `${P.alpha}`], ['β', `每小時 ${P.beta} 分`]] },
  bells: { text: "每個讀書時數下的分數分布:常態分布,以直線為中心,在每個 x 上標準差 σ 都相同。這就是斜率推論所假設的模型。", facts: () => [['σ', `${P.sigma}`], ...M.BELLS.slice(1, 4).map(x => [`${x} 小時的平均`, `${M.mu(x)}`])] },
  sample: { text: `一個由 ${P.n} 位學生組成的隨機樣本。每個點先出現在直線上,再滑到它的分數處:這是在該時數的常態曲線上抽出的一個值。`,
    facts: s => { const t = M.modelT(M.clk(s, 'model')); return [['drawn', `${M.DATA.x.filter((_, i) => M.drawn(i, t) > 0).length} of ${P.n}`], ["x̄(小時)", f(M.FIT.mx, 2)], ["ȳ(分數)", f(M.FIT.my, 2)]]; } },
  fit0: { text: "這個樣本的最小平方直線。它的斜率 b 用來估計 β;換一個樣本,就會得到不同的直線。", facts: () => [['b', f(O.b, 3)], ['β', `${P.beta}`], ['a', f(O.a, 3)]] },
  fan: { text: `在相同時數下,取 ${P.n} 個分數的新樣本,每個都有自己的迴歸線(紅色),最近幾條為灰色。它們都圍繞真正的直線傾斜。`,
    facts: s => { const k = n(s), c = M.FAN[Math.max(k - 1, 0)]; return [['sample', `${k}`], ["它的斜率 b", f(c.b, 3)], ["它的 SE_b", f(c.se, 3)]]; } },
  dotplot: { text: "每個球代表一個樣本的斜率。合起來就是 b 的抽樣分布:以 β 為中心,呈常態,標準差 σ_b = σ/(σ_x√n)。",
    facts: s => { const k = n(s), bs = M.FAN.slice(0, k).map(q => q.b), m = bs.reduce((a, b) => a + b, 0) / Math.max(k, 1); return [['samples', `${k}`], ["目前 b 的平均數", k ? f(m, 3) : '–'], ['β', `${P.beta}`], ['σ_b', f(M.SIGMA_B, 3)]]; } },
  data: { text: `這 ${P.n} 位學生:讀書時數與測驗分數。`, facts: () => [['n', `${P.n}`], ['r', R.toFixed(3)]] },
  fit: { text: "最小平方直線,如輸出所示:分數預測值 = a + b(時數)。", facts: () => [["a(常數項 Coef)", f(O.a, 3)], ["b(小時數 Coef)", f(O.b, 3)], ['S', f(O.s, 3)], ['R-Sq', `${O.r2}%`]] },
  resids: { text: "每條藍色線段是一個殘差,y − ŷ:表示該點在直線上方(+)或下方(−)多遠。", facts: s => { const t = M.residT(M.clk(s, 'resid')), i = Math.min(Math.floor(t / M.RES_RUN.each), P.n - 1); return [['student', `${i + 1}`], ['hours', `${M.DATA.x[i]}`], ['residual', f(M.RES[i], 2)]]; } },
  residplot: { text: "殘差對 x 的圖。以 0 為中心、沒有規律的帶狀分布,表示直線適配(線性),且每個 x 上的離散程度相同(標準差相等)。若出現曲線或扇形,就違反了某項條件。", facts: () => [["最大的 |殘差|", f(maxRes, 2)], ['s', f(O.s, 3)]] },
  hist: { text: "殘差的直方圖:只有一個峰,大致對稱,沒有明顯的離群值。所以常態條件是合理的。", facts: () => M.HIST.filter(h => h[2]).map(([a, b, c]) => [`${a} to ${b}`, `${c}`]) },
  sampdist: { text: "一條以 b 為中心、離散程度為 SE_b、df = n − 2 的 t 曲線:根據這份樣本,β 可能落在哪裡。紅色的中間區域就是信賴水準。", facts: s => { const I = M.interval(M.ciC(s)); return [['C', `${(100 * I.C).toFixed(1)}%`], ['t*', I.ts.toFixed(3)]]; } },
  interval: { text: "b ± t*·SE_b。信賴水準越高,需要的 t* 越大,區間也越寬。", facts: s => { const I = M.interval(M.ciC(s)); return [['C', `${(100 * I.C).toFixed(1)}%`], ['t*', I.ts.toFixed(3)], ['interval', `${f(I.lo, 3)} to ${f(I.hi, 3)}`]]; } },
  claims: { text: `要檢驗兩個 β 值:0(沒有線性關係)與 ${M.CLAIM}(家教公司的宣稱)。只有區間涵蓋某個值時,該值才是合理的。`,
    facts: s => { const I = M.interval(M.ciC(s)), inn = v => v >= I.lo && v <= I.hi ? "區間內:合理" : 'outside'; return [['C', `${(100 * I.C).toFixed(1)}%`], ['0', inn(0)], [`${M.CLAIM}`, inn(M.CLAIM)]]; } },
  stack: { text: `來自同一母體的 ${M.NSTACK} 個不同樣本所得的區間。這類區間中約有 95% 會涵蓋 β;紅色的則沒有涵蓋。`, facts: () => [["涵蓋 β", `${M.NSTACK - M.MISSES} of ${M.NSTACK}`], ['β', `${P.beta}`]] },
  nullfan: { text: `β = 0 的母體:一條位於 ȳ 的水平線,散布程度為 s。從中抽出的樣本,在相同的時數下,仍會因機遇而得到傾斜的直線。`, facts: () => [["虛無樣本", `${M.NNULL}`], ["斜率與我們一樣陡", `${M.NULL_STEEP}`]] },
  ours: { text: "我們的樣本與其配適直線。若 H₀: β = 0 為真,這個斜率就會很不尋常。", facts: () => [['b', f(O.b, 3)], ['SE_b', f(O.seB, 3)]] },
  tcurve: { text: `df = n − 2 = ${M.DF} 的 t 分布:當 β = 0 時,t = b/SE_b 的抽樣分布。此處已縮放到 ${M.NNULL} 個虛無樣本的尺度。`, facts: () => [['df', `${M.DF}`], ["95% 的 t*", ts]] },
  pvalue: { text: "P 值:因為 Hₐ 是 β ≠ 0,所以取 ±t 之外的兩側尾部。P 值很小:若 β 為 0,像我們這樣的資料很少會出現。", facts: () => [['t', `${O.t}`], ["P(雙尾)", O.p.toFixed(3)], ["P(單尾)", M.P_ONE.toFixed(4)]] },
  tstat: { text: "我們的 t 統計量:樣本斜率比 0 高出這麼多個標準誤。", facts: () => [['b', f(O.b, 3)], ['SE_b', f(O.seB, 3)], ["t = b/SE_b", f(M.T_OBS, 3)], ["T(輸出)", `${O.t}`]] },
  nullts: { text: "9.4 中每個虛無樣本的 t 值,落在 t 曲線上。紅色的點至少與我們的一樣偏離中心:它們所占的比例可估計 P 值。", facts: s => { const t = M.nullT(M.clk(s, 'tdist')), k = Math.min(Math.floor(t / M.NULL_RUN.each) + 1, M.NNULL); return [["虛無樣本", `${k}`], ["一樣極端", `${M.NULLS.slice(0, k).filter(q => Math.abs(q.t) >= M.T_OBS).length}`]]; } },
  question: { text: "一道考試風格的題目。讀清楚測量了什麼、有幾組,以及題目要求的是估計還是檢定。", facts: s => [['now', M.CASES[M.caseAt(M.clk(s, 'choose'))][0]]] },
  pick: { text: "本課程的九種程序:類別資料用比例與 χ²,平均數用 t,兩個量化變數則用斜率檢定。", facts: s => [['fits', M.PROCS[M.CASES[M.caseAt(M.clk(s, 'choose'))][1]][0]]] },
};
