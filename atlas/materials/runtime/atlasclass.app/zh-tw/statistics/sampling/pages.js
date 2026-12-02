// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = x => `${+(100 * x).toFixed(1)}%`;
const D = M.DRAW, S = M.SIM, A = M.APPLE, P = M.PROP, PD = M.PD, X = M.XB, MD = M.MD;
const xbar = "<i>x̄</i>", phat = "<i>p̂</i>";
const lastSum = M.CLT_SUM[2], firstSum = M.CLT_SUM[0];

export const PAGES = [
  {
    kicker: "第 5 章", title: "抽樣分布", sub: "統計量如何變動",
    body: `
      <p class="lede">由隨機樣本算出的統計量,會因樣本不同而改變。它的<b>抽樣分布</b>說明了變動的幅度與型態。</p>
      <p>最上方的板子是一個母體:某所大型學校每位學生去年暑假閱讀的書本數。它呈右偏,平均數 μ = ${M.MU.toFixed(2)} 本,標準差 σ = ${M.SIGMA.toFixed(2)} 本。</p>
      <p>每次隨機選出十位學生(紅色)。他們的平均數 ${xbar} 就是圓錐使他們達到平衡的位置,並落入下方的點圖。抽了 ${D.k} 個樣本後,這些平均數的中心為 ${M.DRAW_SUM.mean.toFixed(2)},接近 μ,標準差只有 ${M.DRAW_SUM.sd.toFixed(2)}。它們堆成的分布比母體對稱得多。</p>
      <p>本章談的就是這堆平均數:樣本為何會不同、常態模型怎麼描述它們,以及 ${phat} 與 ${xbar} 單獨和作為差時,抽樣分布的中心、分散程度與形狀。它們是後續各單元所有信賴區間與檢定的基礎。</p>
    `,
    cam: { target: [ST.draw, -1.5, 0], az: 6, el: 6, dist: 38 }, lit: 'xbars', look: {}, scene: 'draw',
    fig: "一個又一個樣本",
  },
  {
    kicker: '5.1', title: "為什麼我的樣本和你的不一樣?", sub: "抽樣變異",
    body: `
      <p class="lede">從同一個母體抽出不同的隨機樣本,統計量的值也會不同。這就是<b>抽樣變異</b>,而不是錯誤。</p>
      <p>開場圖中前 ${M.FIRST} 個各含 ${D.n} 位學生的樣本,以及它們的平均數:</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\sum x_i}{n}`)}</div>
      <table class="data">
        <tr><th>樣本</th><th>閱讀書本數</th><th>${xbar}</th></tr>
        ${M.FIRST_S.map((r, i) => `<tr><td>${i + 1}</td><td>${r.s.join(', ')}</td><td>${r.m.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>沒有一個樣本恰好等於母體平均數 μ = ${M.MU.toFixed(2)};每一個都只因機遇而有偏差。哪些學生被選中是隨機的,所以統計量也是隨機的。</p>
      <p>這種變動有其規律。在許多樣本中,${xbar} 的值會聚集在 μ 附近,而且樣本越大,聚集得越緊密。知道這個規律,我們就能說明樣本結果可能離真實值多遠,進而判斷結果是否令人意外。</p>
      <p>隨機選取使這個規律可以預測。方便取樣(例如只找某一個班級的學生)可能每次都朝同一個方向偏差,而且沒有任何公式能說明偏差多大。</p>
    `,
    cam: { target: [ST.draw, -1.3, 0], az: 3, el: 5, dist: 36 }, lit: 'tray', look: {}, scene: 'draw',
    fig: "每次十位學生",
  },
  {
    kicker: '5.1', title: "只是機遇嗎?", sub: "用模擬估計機率",
    body: `
      <p class="lede"><b>模擬</b>是將一個隨機過程重複進行許多次。某事件在重複試驗中出現的比例,可用來估計它的機率。</p>
      <p>某鎮議會宣稱,有一半的選民支持興建新公園,即 <i>p</i> = ${S.p}。在隨機抽取的 ${S.n} 位選民中,有 ${S.obs} 位回答支持:${phat} = ${M.SIM_OBS.toFixed(3)}。如果議會的宣稱正確,這個結果是否高於隨機變異容易產生的程度?</p>
      <p><b>模型。</b>每位選民以機率 ${S.p} 回答支持(像擲硬幣,或用隨機數字:0–4 表示支持,5–9 表示不支持)。一次試驗抽 ${S.n} 位選民,記錄 ${phat}。重複 ${S.k} 次。圖中會執行這個模擬:紅球代表支持。</p>
      <p><b>結果。</b>在 ${S.k} 個模擬樣本中,有 ${M.SIM_TAIL} 個的 ${phat} ≥ ${M.SIM_OBS.toFixed(3)},所以估計的機率為 ${M.SIM_TAIL}/${S.k} = ${M.SIM_EST.toFixed(2)}。(精確的二項分布值為 ${M.SIM_EXACT.toFixed(3)}。)</p>
      <p><b>結論。</b>如果有一半的選民支持公園,出現至少這麼高的結果,只有大約 ${Math.round(100 * M.SIM_EST)}% 的機會。這相當不尋常,所以樣本提供了一些證據,顯示支持的人超過一半。但這並不能證明宣稱是錯的:不太可能的結果也是會發生的。</p>
      <p>再執行一次 ${S.k},得到的次數會稍有不同。重複的次數越多,對機率的估計就越準確。</p>
    `,
    cam: { target: [ST.sim, -1.5, 0], az: -4, el: 4, dist: 37 }, lit: 'simTail', look: {}, scene: 'sim',
    fig: "如果這個宣稱為真",
  },
  {
    kicker: '5.2', title: "再談常態分布", sub: "面積與臨界值",
    body: `
      <p class="lede">對常態分布而言,機率就是曲線下的面積。先標準化,再求面積。</p>
      <p>某果園蘋果的重量近似常態分布,μ = ${A.mu} g,σ = ${A.sigma} g。<b>z 分數</b>表示一個值距離平均數有幾個標準差:</p>
      <div class="eq">${tex(String.raw`z = \frac{x - \mu}{\sigma}`)}</div>
      <p><b>求面積。</b>重量介於 ${A.a} g 與 ${A.b} g 之間的蘋果占多少比例?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z_1 &= \frac{${A.a} - ${A.mu}}{${A.sigma}} = ${f(M.Z_A)} \\ z_2 &= \frac{${A.b} - ${A.mu}}{${A.sigma}} = ${f(M.Z_B)} \\ P(${A.a} < X < ${A.b}) &= P(${f(M.Z_A)} < Z < ${f(M.Z_B)}) \\ &= ${M.P_AB.toFixed(3)} \end{aligned}`)}</div>
      <p>約有 ${pct(M.P_AB)} 的蘋果(紅色)。重量超過 ${A.b} g 的占其中的 ${M.P_OVER_B.toFixed(3)}。</p>
      <p><b>求臨界值。</b>蘋果要多重,才會落在最重的 10% 之內?左側面積為 0.90 的 z 值是 ${f(M.Z_TOP)},所以 <i>x</i> = ${A.mu} + ${f(M.Z_TOP)} × ${A.sigma} = ${M.CUT.toFixed(1)} g(藍色)。</p>
      <p>考試時要寫出過程:說明分布及其參數、邊界與所求的面積,或畫出標示清楚的圖。只寫計算機指令,例如 normalcdf(…),不會得分。</p>
    `,
    cam: { target: [ST.normal, -0.3, 0], az: -3, el: 3, dist: 31 }, lit: 'area', look: { calc: 1 }, scene: 'normal',
    fig: "機率就是面積",
  },
  {
    kicker: '5.2', title: "母數與統計量", sub: "一個固定的數與一個隨機的數",
    body: `
      <p class="lede"><b>母數</b>描述母體;<b>統計量</b>描述樣本。我們用統計量來估計母數。</p>
      <table class="data">
        <tr><th></th><th>母數</th><th>統計量</th></tr>
        <tr><td>平均數</td><td>μ</td><td>${xbar}</td></tr>
        <tr><td>標準差</td><td>σ</td><td><i>s</i></td></tr>
        <tr><td>比例</td><td><i>p</i></td><td>${phat}</td></tr>
      </table>
      <p>果園所有蘋果的平均重量 μ = ${A.mu} g(藍色)是母數:它是一個固定的數,通常未知。隨機抽取 ${M.APS.n} 顆蘋果,得到 ${xbar} = ${M.APS_M[0].toFixed(1)} g 和 <i>s</i> = ${M.APS_S[0].toFixed(1)} g:這些是統計量。下一個樣本得到 ${xbar} = ${M.APS_M[1].toFixed(1)} g。</p>
      <p>因為樣本是隨機抽取的,統計量是一個隨機變數。它的機率分布,也就是同樣大小的所有可能樣本所得到的值,稱為<b>抽樣分布</b>。</p>
      <p>如何區分:問問這個數是來自整個母體(母數),還是來自手上的資料(統計量)。母數用希臘字母或 <i>p</i>;統計量用英文字母或帶帽符號。</p>
    `,
    cam: { target: [ST.normal, -0.6, 0], az: 3, el: 3, dist: 31 }, lit: 'xbarMark', look: { sample: 1 }, scene: 'normal',
    fig: "μ 不變,x̄ 會變",
  },
  {
    kicker: '5.3', title: "中央極限定理", sub: "平均數趨近常態",
    body: `
      <p class="lede"><b>中央極限定理</b>(CLT):當 <i>n</i> 夠大時,不論母體的形狀如何,${xbar} 的抽樣分布都近似常態分布。</p>
      <p>圖中從開頭那個右偏的母體,對每種樣本大小各抽取 ${M.CLT.k} 個隨機樣本,並畫出它們的平均數:</p>
      <table class="data">
        <tr><th><i>n</i></th><th>${xbar} 的平均數</th><th>${xbar} 的標準差</th><th>σ/√<i>n</i></th></tr>
        ${M.CLT_SUM.map(c => `<tr><td>${c.n}</td><td>${c.mean.toFixed(2)}</td><td>${c.sd.toFixed(2)}</td><td>${c.se.toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>有三件事同時成立。中心維持在 μ = ${M.MU.toFixed(2)}。離散程度依 σ/√<i>n</i> 縮小。形狀也會改變:在 <i>n</i> = ${firstSum.n} 時,平均數仍然右偏;在 <i>n</i> = ${lastSum.n} 時,紅色的常態曲線與它們非常吻合。</p>
      <div class="eq">${tex(String.raw`\mu_{\bar{x}} = \mu \qquad \sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}}`)}</div>
      <p>多大才算夠大,要看母體:母體越偏,<i>n</i> 就要越大。AP 的經驗法則是 <i>n</i> ≥ 30。</p>
      <p>常見的錯誤:CLT 談的是 ${xbar} 的分布,而不是資料本身的分布。從偏斜母體抽出的大樣本,看起來仍然是偏斜的;堆成常態形狀的,是許多這樣的樣本的平均數。</p>
    `,
    cam: { target: [ST.clt, 0.4, 0], az: -3, el: 3, dist: 41 }, lit: 'n30', look: {}, scene: 'clt',
    fig: "從偏態到常態",
  },
  {
    kicker: '5.4', title: "有偏與無偏的點估計", sub: "準確度與精確度",
    body: `
      <p class="lede">用來估計母數的統計量稱為<b>點估計量</b>。當它的抽樣分布的平均數等於母數時,它就是<b>不偏</b>的。</p>
      <p>每個靶代表一個估計量。藍色的靶心是母數;每支飛鏢是從一個隨機樣本得到的估計值。</p>
      <p><b>偏誤</b>與中心有關。上方兩個估計量以靶心為中心:不偏。下方兩個則一次又一次偏向同一側:有偏。</p>
      <p><b>變異性</b>與離散程度有關:估計值在不同樣本之間散開多遠。左邊兩個變異小,右邊兩個變異大。最好的估計量(紅色)偏誤低、變異性也低。</p>
      <p>${xbar} 是 μ 的不偏估計量,${phat} 是 <i>p</i> 的不偏估計量:在 5.3 中,不論 <i>n</i> 多大,${xbar} 都以 μ 為中心。樣本最大值則是母體最大值的有偏估計量:它永遠不可能更大,而且通常較小。</p>
      <p><b>增大樣本能降低變異性,但不能消除偏誤。</b>由 5.3 可知,${xbar} 的標準差從 <i>n</i> = ${M.N_SMALL.n} 時的 ${M.N_SMALL.sd.toFixed(2)} 降到 <i>n</i> = ${M.N_LARGE.n} 時的 ${M.N_LARGE.sd.toFixed(2)}。但有偏的方法,例如自願回應調查,不論多少人回答,仍然是有偏的:只是錯得更精確而已。</p>
    `,
    cam: { target: [ST.targets, -0.2, 0], az: 0, el: 3, dist: 30 }, lit: 'tA', look: {}, scene: 'targets',
    fig: "瞄準與離散",
  },
  {
    kicker: '5.5', title: "p̂ 的抽樣分布", sub: "中心 p,離散程度 √(p(1 − p)/n)",
    body: `
      <p class="lede">樣本比例 ${phat} 的抽樣分布,平均數為 <i>p</i>,標準差則隨 <i>n</i> 增大而縮小。</p>
      <p>某學區有 ${P.N.toLocaleString('en-US')} 名學生,其中 ${P.p * 100}% 步行上學(紅珠)。圖中隨機抽取 ${P.n} 名學生為一個樣本,並把每個樣本的 ${phat} 放進點圖。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mu_{\hat{p}} &= p = ${P.p} \\ \sigma_{\hat{p}} &= \sqrt{\frac{p(1-p)}{n}} \\ &= \sqrt{\frac{${P.p}(${f(1 - P.p)})}{${P.n}}} = ${M.PROP_SD.toFixed(4)} \end{aligned}`)}</div>
      <table class="data">
        <tr><th></th><th>${phat} 的平均數</th><th>${phat} 的標準差</th></tr>
        <tr><td>${P.k} 個模擬樣本</td><td>${M.PROP_SUM.mean.toFixed(3)}</td><td>${M.PROP_SUM.sd.toFixed(4)}</td></tr>
        <tr><td>公式</td><td>${P.p}</td><td>${M.PROP_SD.toFixed(4)}</td></tr>
      </table>
      <p><b>解釋標準差。</b>從這個學區隨機抽取 ${P.n} 名學生時,步行上學的樣本比例與真實比例 ${P.p} 通常相差約 ${M.PROP_SD.toFixed(3)}。</p>
      <p>因為 <i>n</i> 在根號內,樣本大小變為四倍,標準差就減半:樣本大小為 ${4 * P.n} 時,標準差會是 ${(M.PROP_SD / 2).toFixed(4)}。</p>
    `,
    cam: { target: [ST.prop, -0.5, 0], az: 3, el: 4, dist: 35 }, lit: 'phats', look: {}, scene: 'prop',
    fig: "一勺又一勺",
  },
  {
    kicker: '5.5', title: "p̂ 何時近似常態", sub: "10% 條件與大計數條件",
    body: `
      <p class="lede">有兩個條件成立時,才能對 ${phat} 使用這些公式和常態模型。計算之前,先依情境檢查這兩個條件。</p>
      <p><b>10% 條件。</b>不放回抽樣時,若 <i>n</i> ≤ 母體的 10%,各次抽取就足夠接近獨立。這裡 ${P.n} ≤ 0.10(${P.N.toLocaleString('en-US')}) = ${0.1 * P.N},所以可以使用 σ<sub>${phat}</sub> = ${M.PROP_SD.toFixed(4)}。</p>
      <p><b>大數條件。</b>當 <i>np</i> ≥ 10 且 <i>n</i>(1 − <i>p</i>) ≥ 10 時,抽樣分布近似常態。這裡 ${P.n}(${P.p}) = ${M.PROP_NP},${P.n}(${f(1 - P.p)}) = ${M.PROP_NQ}:兩者都至少為 10。若次數較小,分布會偏斜,偏離較近的那一端,也就是 0 或 1。</p>
      <p><b>求機率。</b>樣本大小為 ${P.n} 時,步行者至少占 ${P.cut * 100}% 的可能性有多大?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{${P.cut} - ${P.p}}{${M.PROP_SD.toFixed(4)}} = ${f(M.PROP_Z)} \\ P(\hat{p} \ge ${P.cut}) &= P(Z \ge ${f(M.PROP_Z)}) = ${M.PROP_TAIL.toFixed(3)} \end{aligned}`)}</div>
      <p>陰影部分是尾部。在 ${P.k} 個模擬樣本中,有 ${Math.round(M.PROP_SIMTAIL * P.k)} 個的 ${phat} ≥ ${P.cut}:${M.PROP_SIMTAIL.toFixed(2)},與模型很接近。</p>
      <p>在這些條件中,要用母數 <i>p</i>,而不是 ${phat}:抽樣分布屬於真實的比例。</p>
    `,
    cam: { target: [ST.prop, -0.8, 0], az: -3, el: 3, dist: 35 }, lit: 'phatCurve', look: { curve: 1 }, scene: 'prop',
    fig: "p̂ 的常態模型",
  },
  {
    kicker: '5.6', title: "樣本比例的差", sub: "以比例比較兩組",
    body: `
      <p class="lede">對兩個獨立的隨機樣本,差 ${phat}<sub>1</sub> − ${phat}<sub>2</sub> 有自己的抽樣分布,中心在 <i>p</i><sub>1</sub> − <i>p</i><sub>2</sub>。</p>
      <p>學區 1 就是 5.5 中的學區:${P.p * 100}% 步行上學;樣本大小為 ${PD.n1}。在學區 2,${PD.p2 * 100}% 步行上學;樣本大小為 ${PD.n2}。每一對樣本得到一個差(紅色長條),並落入點圖中。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{\hat{p}_1 - \hat{p}_2} &= p_1 - p_2 = ${f(M.PD_MU)} \\ \sigma_{\hat{p}_1 - \hat{p}_2} &= \sqrt{\frac{p_1(1-p_1)}{n_1} + \frac{p_2(1-p_2)}{n_2}} \\ &= \sqrt{\frac{${PD.p1}(${f(1 - PD.p1)})}{${PD.n1}} + \frac{${PD.p2}(${f(1 - PD.p2)})}{${PD.n2}}} = ${M.PD_SD.toFixed(4)}\end{aligned}`)}</div>
      <p>即使是求差,變異數也是相加:兩個獨立的隨機來源使差的變動比單獨一個更大。標準差不能相加;變異數才能相加。</p>
      <p><b>條件。</b>獨立的隨機樣本;每個樣本都小於其母體的 10%;且四個計數都至少為 10:${M.PD_COUNTS.map(c => +c.toFixed(1)).join(', ')}。這樣抽樣分布就近似常態。</p>
      <p><b>求機率。</b>學區 2 的樣本顯示較高比例的情況,多常發生?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{0 - ${f(M.PD_MU)}}{${M.PD_SD.toFixed(4)}} = ${f(M.PD_Z)} \\ P(\hat{p}_1 - \hat{p}_2 < 0) &= P(Z < ${f(M.PD_Z)}) = ${M.PD_LESS0.toFixed(3)} \end{aligned}`)}</div>
      <p>大約有 ${Math.round(100 * M.PD_LESS0)}% 的時候,即使學區 1 實際上步行者較多。在圖中,${PD.k} 個差裡有 ${Math.round(M.PD_SIMLESS * PD.k)} 個低於 0。</p>
    `,
    cam: { target: [ST.pdiff, -0.9, 0], az: 3, el: 4, dist: 35 }, lit: 'diffs', look: {}, scene: 'pdiff',
    fig: "兩個樣本,一個差",
  },
  {
    kicker: '5.7', title: "x̄ 的抽樣分布", sub: "中心 μ,離散程度 σ/√n",
    body: `      <p class="lede">樣本平均數 ${xbar} 的抽樣分布,平均數為 μ,標準差為 σ/√<i>n</i>。</p>
      <div class="eq">${tex(String.raw`\mu_{\bar{x}} = \mu \qquad \sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}} = \frac{${X.sigma}}{\sqrt{${X.n}}} = ${M.XB_SE}\ \text{g}`)}</div>
      <p>以果園的蘋果 N(${X.mu}, ${X.sigma}) 為例,隨機抽取 ${X.n} 顆的平均重量,其標準差為 ${M.XB_SE} g:紅色曲線,寬度只有母體的三分之一。</p>
      <p><b>形狀。</b>若母體為常態分布,則不論 <i>n</i> 多大,${xbar} 都是常態分布。若不是,當 <i>n</i> ≥ 30 時,中央極限定理使 ${xbar} 近似常態分布。若樣本很小,且母體偏斜或未知,兩者都不成立,就不能做常態計算。標準差公式還需要滿足 10% 條件。</p>
      <p><b>機率。</b>一顆蘋果重於 ${X.cut} g 的 <i>z</i> = (${X.cut} − ${X.mu})/${X.sigma} = ${f(M.XB_Z1)}。${X.n} 顆的平均重於 ${X.cut} g 的 <i>z</i> = (${X.cut} − ${X.mu})/${M.XB_SE} = ${f(M.XB_Z)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} P(X > ${X.cut}) &= P(Z > ${f(M.XB_Z1)}) = ${M.XB_P1.toFixed(3)} \\ P(\bar{x} > ${X.cut}) &= P(Z > ${f(M.XB_Z)}) = ${M.XB_P.toFixed(3)} \end{aligned}`)}</div>
      <p>蘋果偏重很常見;但 ${X.n} 顆的平均偏重卻不常見,因為樣本中輕與重的蘋果會互相抵消。最常見的錯誤,是題目問 ${xbar} 時卻除以 σ。</p>`,
    cam: { target: [ST.xbar, -0.4, 0], az: -3, el: 3, dist: 31 }, lit: 'xbarX', look: {}, scene: 'xbar',
    fig: "變窄為 √n 分之一",
  },
  {
    kicker: '5.8', title: "樣本平均數的差", sub: "以平均數比較兩組",
    body: `      <p class="lede">從兩個母體各抽取獨立隨機樣本時,${xbar}<sub>1</sub> − ${xbar}<sub>2</sub> 的平均數為 μ<sub>1</sub> − μ<sub>2</sub>,其變異數為兩個變異數之和。</p>
      <p>A 品種蘋果的重量(單位:公克)為 N(${MD.A.mu}, ${MD.A.sigma}),B 品種為 N(${MD.B.mu}, ${MD.B.sigma})。隨機各取 ${MD.A.n} 顆 A 和 ${MD.B.n} 顆 B,比較兩者的平均數(上方板子上的紅色長條)。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{\bar{x}_1 - \bar{x}_2} &= \mu_1 - \mu_2 = ${MD.A.mu} - ${MD.B.mu} = ${M.MD_MU}\ \text{g} \\ \sigma_{\bar{x}_1 - \bar{x}_2} &= \sqrt{\frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}} \\ &= \sqrt{\frac{${MD.A.sigma}^2}{${MD.A.n}} + \frac{${MD.B.sigma}^2}{${MD.B.n}}} = ${M.MD_SD.toFixed(2)}\ \text{g}\end{aligned}`)}</div>
      <p><b>形狀。</b>兩個母體都是常態分布,所以差也是常態分布。否則,每個樣本都需要 <i>n</i> ≥ 30,才能用中央極限定理。每個樣本也都必須少於其母體的 10%,且兩個樣本彼此獨立。</p>
      <p><b>機率。</b>B 樣本的平均重量較重的可能性有多大?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{0 - ${M.MD_MU}}{${M.MD_SD.toFixed(2)}} = ${f(M.MD_Z)} \\ P(\bar{x}_A - \bar{x}_B < 0) &= P(Z < ${f(M.MD_Z)}) = ${M.MD_LESS0.toFixed(3)} \end{aligned}`)}</div>
      <p>很罕見:在這樣的樣本大小下,較重的品種幾乎總是平均也較重。樣本越小,紅色曲線越寬,陰影面積也越大。</p>`,
    cam: { target: [ST.mdiff, -0.4, 0], az: 3, el: 3, dist: 33 }, lit: 'mdiff', look: {}, scene: 'mdiff',
    fig: "兩個平均數,一個差",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const drawNow = s => M.drawAt(M.clk(s, 'draw'));
const landedSd = (vals, k) => k > 1 ? Math.sqrt(vals.slice(0, k).reduce((a, v, _, arr) => a + (v - arr.reduce((p, q) => p + q, 0) / k) ** 2, 0) / (k - 1)) : 0;
const avg = (vals, k) => k ? vals.slice(0, k).reduce((a, b) => a + b, 0) / k : 0;
export const PLATES = {
  pop: { text: `全校每位學生去年夏天讀的書本數。多數人讀得少,少數人讀得多:右偏。平均數 μ(藍色)被長長的尾巴拉到峰值右側。`,
    facts: () => [['μ', `${M.MU.toFixed(2)} books`], ['σ', `${M.SIGMA.toFixed(2)} books`], ["尚未讀取", `${M.POP.pct[0]}%`]] },
  tray: { text: `隨機選出 ${D.n} 位學生,每顆球放在該學生讀的書本數上。圓錐是樣本平均數 x̄:樣本的平衡點。`,
    facts: s => { const { i } = drawNow(s); return i < D.k ? [['sample', `${i + 1} of ${D.k}`], ['values', D.samples[i].join(', ')], ['x̄', M.DRAW_M[i].toFixed(1)]] : [['samples', `已全部抽出 ${D.k} 個`]]; } },
  xbars: { text: `每個點代表一個樣本的平均數。這些點以 μ(藍色)為中心,散布遠比母體小:這就是 x̄ 的抽樣分布,由一個一個樣本累積而成。`,
    facts: s => { const { i } = drawNow(s); return [["目前的平均數", `${i}`], ["它們的平均數", i ? avg(M.DRAW_M, i).toFixed(2) : '–'], ["它們的標準差", i > 1 ? landedSd(M.DRAW_M, i).toFixed(2) : '–'], ['σ/√n', M.DRAW_SE.toFixed(2)]]; } },
  flips: { text: `一個含 ${S.n} 位選民的模擬樣本,依照該宣稱產生:每人以機率 ${S.p} 回答「是」(紅色)。`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')); return i < S.k ? [['trial', `${i + 1}`], ['yes', `${M.SIM_X[i]} of ${S.n}`], ['p̂', M.SIM_PH[i].toFixed(3)]] : [['trials', `${S.k}`]]; } },
  simDots: { text: `每個模擬樣本的 p̂。這是 p = ${S.p} 時單靠機遇所產生的結果:這些點集中在 ${S.p} 附近。`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')); return [["目前的試驗次數", `${i}`], ["p̂ 的平均數", i ? avg(M.SIM_PH, i).toFixed(3) : '–']]; } },
  simTail: { text: `至少與實際樣本一樣極端的模擬樣本(p̂ ≥ ${M.SIM_OBS.toFixed(3)})。它們所占的比例,估計了宣稱為真時出現這種結果的機率。`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')), t = M.SIM_X.slice(0, i).filter(x => x >= S.obs).length; return [["大於或等於(極端或更極端)", `${t} of ${i}`], ['estimate', i ? (t / i).toFixed(3) : '–'], ["精確值(二項)", M.SIM_EXACT.toFixed(3)]]; } },
  apples: { text: `隨機挑選一顆蘋果的重量:近似常態分布。曲線下的總面積為 1。`, facts: () => [['μ', `${A.mu} g`], ['σ', `${A.sigma} g`]] },
  area: { text: `重量介於 ${A.a} g 與 ${A.b} g 之間的蘋果。它們所占的比例就是這塊面積:將兩端標準化,再求中間的面積。`, facts: () => [['z', `${f(M.Z_A)} to ${f(M.Z_B)}`], ['area', M.P_AB.toFixed(3)]] },
  cut: { text: `最重的 10% 蘋果位於這條線之外。反向推算:下方面積 0.90 對應 z,再由 x = μ + zσ 求得。`, facts: () => [['z', f(M.Z_TOP)], ['cut-off', `${M.CUT.toFixed(1)} g`]] },
  sampleN: { text: `隨機挑選 ${M.APS.n} 顆蘋果,每顆球放在它的重量上。每隔幾秒換一個新樣本。`,
    facts: s => { const { i } = M.apsAt(M.clk(s, 'normal')); return [["重量(g)", M.APS.samples[i].map(x => x.toFixed(1)).join(', ')]]; } },
  xbarMark: { text: `樣本平均數:一個統計量。每個樣本都不同,用來估計 μ。`,
    facts: s => { const { i } = M.apsAt(M.clk(s, 'normal')); return [['x̄', `${M.APS_M[i].toFixed(1)} g`], ['s', `${M.APS_S[i].toFixed(1)} g`], ["x̄ − μ", `${f(M.APS_M[i] - A.mu, 1)} g`]]; } },
  muMark: { text: `母體平均數:一個母數。是固定的一個數,不論抽到哪個樣本都相同。`, facts: () => [['μ', `${A.mu} g`]] },
  popC: { text: `開頭的母體:右偏。下方每個直方圖都由它的樣本建構而成。`, facts: () => [['μ', M.MU.toFixed(2)], ['σ', M.SIGMA.toFixed(2)]] },
  ...Object.fromEntries(M.CLT_SUM.map((c, j) => [`n${c.n}`, {
    text: `${M.CLT.k} 個大小為 ${c.n} 的隨機樣本,其平均數以直方圖呈現,並疊上平均數 μ、標準差 σ/√${c.n} 的常態曲線。${j === 0 ? "仍然偏斜:n 太小。" : j === 1 ? "已經接近對稱。" : "常態曲線吻合:這就是中央極限定理。"}`,
    facts: s => { const L = M.cltAt(M.clk(s, 'clt')); return [["目前的樣本數", `${L}`], ["x̄ 的平均數", L ? avg(M.CLT_M[j], L).toFixed(2) : '–'], ["x̄ 的標準差", L > 1 ? landedSd(M.CLT_M[j], L).toFixed(2) : '–'], ['σ/√n', c.se.toFixed(2)]]; },
  }])),
  ...Object.fromEntries(M.TG.list.map(t => [t.key, {
    text: `${t.title}. ${t.bias ? "飛鏢集中在遠離母數的位置:每個樣本都以同樣方式出錯。" : "飛鏢集中在母數附近。"} ${t.sd > 0.4 ? "它們散得很開:任何一個估計值都可能差很遠。" : "它們緊密聚集。"}`,
    facts: s => [['samples', `${M.tgAt(M.clk(s, 'targets'))} of ${M.TG.darts}`], ['biased', t.bias ? 'yes' : 'no'], ['variability', t.sd > 0.4 ? 'high' : 'low']],
  }])),
  jar: { text: `以罐中的珠子表示母體:紅色代表走路上學的學生。這個罐子代表全部 ${P.N.toLocaleString('en-US')} 位學生。`, facts: () => [['p', `${P.p}`], ['N', P.N.toLocaleString('en-US')]] },
  scoop: { text: `一個含 ${P.n} 位學生的隨機樣本。其中紅色的比例是 p̂。`,
    facts: s => { const { i } = M.propAt(M.clk(s, 'prop')); return i < P.k ? [['sample', `${i + 1}`], ['walk', `${M.PROP_X[i]} of ${P.n}`], ['p̂', M.PROP_PH[i].toFixed(2)]] : [['samples', `${P.k}`]]; } },
  phats: { text: `到目前為止每個樣本的 p̂:以 p(藍色)為中心,標準差接近 √(p(1 − p)/n)。`,
    facts: s => { const { i } = M.propAt(M.clk(s, 'prop')); return [["目前的樣本數", `${i}`], ["p̂ 的平均數", i ? avg(M.PROP_PH, i).toFixed(3) : '–'], ["p̂ 的標準差", i > 1 ? landedSd(M.PROP_PH, i).toFixed(4) : '–'], ['formula', M.PROP_SD.toFixed(4)]]; } },
  phatCurve: { text: `常態模型 N(p, √(p(1 − p)/n)),由大量計數條件支持。陰影尾部是 P(p̂ ≥ ${P.cut})。`, facts: () => [["np、n(1 − p)", `${M.PROP_NP}, ${M.PROP_NQ}`], ['z', f(M.PROP_Z)], ["P(p̂ ≥ " + P.cut + ')', M.PROP_TAIL.toFixed(3)]] },
  jars: { text: `兩個學區,各自獨立抽樣。它們的真實比例相差 ${f(M.PD_MU)}。`, facts: () => [['p₁', `${PD.p1}`], ['p₂', `${PD.p2}`]] },
  pstrip: { text: `一對樣本:p̂₁(墨色)與 p̂₂(藍色)在同一刻度上。兩者之間的紅色長條是 p̂₁ − p̂₂。`,
    facts: s => { const { i } = M.pdAt(M.clk(s, 'pdiff')); return i < PD.k ? [['p̂₁', f(PD.pairs[i][0])], ['p̂₂', f(PD.pairs[i][1])], ["p̂₁ − p̂₂", f(M.PD_D[i])]] : [['pairs', `${PD.k}`]]; } },
  diffs: { text: `到目前為止每一對樣本的差:p̂₁ − p̂₂ 的抽樣分布。`,
    facts: s => { const { i } = M.pdAt(M.clk(s, 'pdiff')); return [["目前的配對數", `${i}`], ['mean', i ? f(avg(M.PD_D, i), 3) : '–'], ['SD', i > 1 ? landedSd(M.PD_D, i).toFixed(4) : '–'], ["公式算出的標準差", M.PD_SD.toFixed(4)]]; } },
  diffModel: { text: `p̂₁ − p̂₂ 的常態模型。0 左側的陰影面積,是學區 2 的樣本比例較高的機率。`, facts: () => [['mean', f(M.PD_MU)], ['SD', M.PD_SD.toFixed(4)], ['P(< 0)', M.PD_LESS0.toFixed(3)]] },
  popX: { text: `一顆蘋果的重量。陰影:重於 ${X.cut} g 的蘋果。`, facts: () => [['σ', `${X.sigma} g`], [`P(X > ${X.cut})`, M.XB_P1.toFixed(3)]] },
  xbarX: { text: `${X.n} 顆蘋果的平均重量:中心相同,散布只有三分之一。陰影:平均數大於 ${X.cut} g 的樣本。`, facts: () => [['σ/√n', `${M.XB_SE} g`], ['z', f(M.XB_Z)], [`P(x̄ > ${X.cut})`, M.XB_P.toFixed(3)]] },
  sampleX: { text: `一個含 ${X.n} 顆蘋果的隨機樣本(墨色)及其平均數(紅色)。數值的散布與母體相近;平均數幾乎不動。`,
    facts: s => { const { i } = M.xbAt(M.clk(s, 'xbar')); return [['x̄', `${M.XB_M[i].toFixed(1)} g`], ["最輕、最重", `${Math.min(...X.samples[i]).toFixed(1)},${Math.max(...X.samples[i]).toFixed(1)} g`]]; } },
  xbarA: { text: `${MD.A.n} 顆 A 品種蘋果的樣本平均數。`, facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["這個 A 樣本的 x̄", `${MD.pairs[i][0].toFixed(1)} g`], ['SD', `${MD.A.se} g`]]; } },
  xbarB: { text: `${MD.B.n} 顆 B 品種蘋果的樣本平均數。`, facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["這個 B 樣本的 x̄", `${MD.pairs[i][1].toFixed(1)} g`], ['SD', `${MD.B.se} g`]]; } },
  mdiff: { text: `x̄<sub>A</sub> − x̄<sub>B</sub>:因為兩個母體都是常態,所以也是常態。圓點是目前看到的差;陰影面積是 P(x̄<sub>A</sub> − x̄<sub>B</sub> &lt; 0)。`,
    facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["這個差", `${f(MD.pairs[i][0] - MD.pairs[i][1], 1)} g`], ['mean', `${M.MD_MU} g`], ['SD', `${M.MD_SD.toFixed(2)} g`], ['P(< 0)', M.MD_LESS0.toFixed(3)]]; } },
};
