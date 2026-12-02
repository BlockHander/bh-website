// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), f4 = x => x.toFixed(4), pc = (x, d = 1) => `${(100 * x).toFixed(d)}%`;
const big = n => n.toLocaleString('en-US');
const ph = "<i>p̂</i>", p0 = "<i>p</i><sub>0</sub>", H0 = "H<sub>0</sub>", Ha = "H<sub>a</sub>";
const S = M.SIM, W = M.WHY, Bk = M.BIKE, T = M.TEST, Z = M.SIZE, P = M.POWER, D = M.DIFF, F = M.FLU;
const BI = M.BIG_CI, SM = M.SMALL_CI;
const zs = f3(M.ZS), zs90 = f3(M.zStar(0.90)), zs99 = f3(M.zStar(0.99));
const ci = (lo, hi) => `(${f3(lo)}, ${f3(hi)})`;
const NBIG = Bk.n * M.WIDTH.big, ME4 = M.meAt(0.95, NBIG);
const PW = P.ns.map(n => M.powerOf(n)), PW10 = M.powerOf(P.n0, P.alpha2), PWN = M.powerOf(P.n0);
const zLow = M.zCrit(T.alphaLow), zA = M.zCrit(T.alpha);

export const PAGES = [
  {
    kicker: "第 6 章", title: "比例的推論", sub: "p 的區間與檢定",
    body: `
      <p class="lede">樣本比例可以估計母體比例。推論則告訴我們該相信它到什麼程度。</p>
      <p>圖中從一個城市抽取 ${S.reps} 個隨機樣本,每個樣本有 ${S.n} 位成年人,該城市支持新設自行車道的比例為 <i>p</i> = ${f2(S.p)}。圖形知道 <i>p</i>;真實的調查卻永遠不知道。</p>
      <p>每個樣本各有自己的 ${ph}(一個圓點),以及圍繞它的 95% <b>信賴區間</b>(一根桿)。垂直線是 <i>p</i>。${S.reps} 個區間中有 ${S.reps - M.MISSES} 個涵蓋了它;${M.MISSES} 個以紅色標示,沒有涵蓋。</p>
      <p>本章會建立這些區間,並說明「95% 信心」代表什麼、不代表什麼。接著把問題倒過來:<b>顯著性檢定</b>要問的是,如果宣稱的 <i>p</i> 值為真,這個樣本是否會令人意外,以及這個決定可能犯哪些錯誤。最後,把同樣兩種工具用在兩個比例之差上。</p>
    `,
    cam: { target: [ST.rods + 0.2, 3.6, 0], az: 14, el: 8, dist: 31 }, lit: 'misses', look: {}, scene: 'rods',
    fig: "五十個樣本,五十個區間",
  },
  {
    kicker: '6.1', title: "為什麼要用常態?", sub: "p̂ 的抽樣分布",
    body: `
      <p class="lede">樣本比例會隨樣本不同而變動。當樣本夠大時,其分布近似常態,因此可以用常態模型判斷哪些結果不尋常。</p>
      <p>圖中從 <i>p</i> = ${W.p} 的母體隨機抽取樣本,每個樣本的 ${ph} 會落入直方圖:左邊是大小為 ${W.ns[0]} 的樣本,右邊是大小為 ${W.ns[1]} 的樣本。紅色曲線是常態模型。</p>
      <div class="eq">${tex(String.raw`\mu_{\hat p} = p \qquad \sigma_{\hat p} = \sqrt{\frac{p(1-p)}{n}}`)}</div>
      <p>${ph} 的中心在 <i>p</i>:它是<b>不偏</b>估計量。其離散程度會隨 <i>n</i> 增大而縮小:<i>n</i> = ${W.ns[0]} 時 σ 為 ${f3(M.whySd[0])},<i>n</i> = ${W.ns[1]} 時為 ${f3(M.whySd[1])}。樣本變為 ${W.ns[1] / W.ns[0]} 倍,離散程度變為原來的 1/√${W.ns[1] / W.ns[0]}。</p>
      <p><b>大數量條件。</b>當 <i>np</i> ≥ 10 且 <i>n</i>(1 − <i>p</i>) ≥ 10 時,分布形狀近似常態。當 <i>n</i> = ${W.ns[0]},<i>np</i> = ${M.whyCounts[0][0].toFixed(0)}:直方圖右偏並堆積在 0 附近,常態曲線有 ${pc(M.whyBelow0[0])} 的面積落在 0 以下,而 ${ph} 不可能小於 0。當 <i>n</i> = ${W.ns[1]},<i>np</i> = ${M.whyCounts[1][0].toFixed(0)} 且 <i>n</i>(1 − <i>p</i>) = ${M.whyCounts[1][1].toFixed(0)}:曲線擬合良好。</p>
      <p><b>10% 條件。</b>σ 的公式假設各觀測值獨立。進行不放回抽樣時,只要樣本不超過母體的 10%,這個假設就足夠接近成立。</p>
      <p><b>範例。</b>當 <i>n</i> = ${W.ns[1]},${ph} ≥ ${M.FAR.at} 的可能性有多大?<i>z</i> = (${M.FAR.at} − ${W.p})/${f4(M.whySd[1])} = ${f2(M.farZ)},P(<i>Z</i> ≥ ${f2(M.farZ)}) = ${f4(M.farP)}。樣本比例比 ${W.p} 高出這麼多,單靠機遇是非常不尋常的。</p>`,
    cam: { target: [ST.why, 2.4, 0], az: -4, el: 4, dist: 36 }, lit: 'big', look: {}, scene: 'why',
    fig: "樣本數 20 與樣本數 200",
  },
  {
    kicker: '6.2', title: "建構信賴區間", sub: "統計量 ± (臨界值)(標準誤)",
    body: `
      <p class="lede"><b>信賴區間</b>給出 <i>p</i> 的一個合理值範圍:樣本的 ${ph},加減一個<b>誤差界限</b>。</p>
      <p>隨機抽取某城市 ${Bk.n} 位成人:有 ${Bk.x} 位支持新的自行車道,所以 ${ph} = ${Bk.x}/${Bk.n} = ${f3(M.bikeP)}。<i>p</i> 的單一樣本 <i>z</i> 區間:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\hat p &\pm z^*\sqrt{\frac{\hat p(1-\hat p)}{n}} \\ &= ${f3(M.bikeP)} \pm ${zs}\sqrt{\frac{(${f2(M.bikeP)})(${f2(1 - M.bikeP)})}{${Bk.n}}} \\ &= ${f3(M.bikeP)} \pm ${f3(M.bikeME)} = (${f3(M.BIKE_CI[0])},\ ${f3(M.BIKE_CI[1])})\end{aligned}`)}</div>
      <p>95% 時 <i>z</i>* = ${zs}:標準常態分布中間 95% 位於 −${zs} 與 ${zs} 之間。<b>標準誤</b>以 ${ph} 取代未知的 <i>p</i>。誤差界限為 <i>z</i>* × SE = ${f3(M.bikeME)}。</p>
      <table class="data">
        <tr><th>條件</th><th>檢查</th></tr>
        <tr><td>隨機</td><td>成人的隨機樣本</td></tr>
        <tr><td>10%</td><td>${Bk.n} ≤ 該城市 ${big(Bk.N)} 位成人的 10%</td></tr>
        <tr><td>大數量條件</td><td><i>n</i>${ph} = ${Bk.x} 且 <i>n</i>(1 − ${ph}) = ${Bk.n - Bk.x},皆 ≥ 10</td></tr>
      </table>
      <p><b>為什麼可行。</b>在 95% 的樣本中,${ph} 落在 <i>p</i> 的 ${f2(M.ZS)}σ 範圍內(藍色帶)。只要如此,以 ${ph} 為中心、左右各 ${f2(M.ZS)} 個 SE 的區間就會涵蓋 <i>p</i>。圖中,樣本 ${M.SAMPLES.findIndex(s => !s.hit) + 1} 落在帶外,它的區間就沒有涵蓋到。</p>
      <p>在考試中,要寫出所用的方法、檢查條件、完成計算,並在情境中說明區間。</p>`,
    cam: { target: [ST.build, 1.9, 0], az: -3, el: 3, dist: 28 }, lit: 'interval', look: {}, scene: 'build',
    fig: "一個樣本,一個區間",
  },
  {
    kicker: '6.2', title: "誤差界限與樣本大小", sub: "抽樣前先決定 n",
    body: `
      <p class="lede">誤差界限會隨 <i>n</i> 增大而縮小,但很慢:大約與 1/√<i>n</i> 成正比。規劃調查時,先決定誤差界限,再解出 <i>n</i>。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&z^*\sqrt{\frac{p^*(1-p^*)}{n}} \le \text{ME} \\ &n \ge \Big(\frac{z^*}{\text{ME}}\Big)^2 p^*(1-p^*)\end{aligned}`)}</div>
      <p><i>p</i>* 是對 <i>p</i> 的猜測值。若沒有任何依據,就用 <i>p</i>* = 0.5:這會使 <i>p</i>*(1 − <i>p</i>*) = 0.25,是它的最大值,因此不論 <i>p</i> 實際是多少,算出的 <i>n</i> 都夠用。</p>
      <p><b>範例。</b>在 95% 信賴水準下,誤差界限至多為 ${Z.ME}:</p>
      <div class="eq">${tex(String.raw`n \ge \Big(\frac{${zs}}{${Z.ME}}\Big)^2(0.5)(0.5) = ${(M.ZS ** 2 * 0.25 / Z.ME ** 2).toFixed(1)}`)}</div>
      <p>所以 <i>n</i> = ${M.N_NEED}。一律<b>無條件進位</b>:${M.N_NEED - 1} 會使誤差界限略大於 ${Z.ME}。若用前導研究的估計值 <i>p</i>* = ${Z.pilot},則 ${M.N_PILOT} 就夠了(藍色曲線)。</p>
      <p>誤差界限減半,需要四倍的樣本:<i>n</i> 在平方根之下。</p>
      <p>誤差界限只涵蓋隨機抽樣的機遇變異。對於涵蓋不足、無回應或誘導式問題所造成的偏誤,它完全沒有說明。</p>`,
    cam: { target: [ST.size, 2.3, 0], az: -3, el: 3, dist: 28 }, lit: 'need', look: {}, scene: 'size',
    fig: "該抽多少樣本",
  },
  {
    kicker: '6.3', title: "解讀信賴區間", sub: "「95% 信心」是什麼意思,又不是什麼意思",
    body: `
      <p class="lede">區間是關於 <i>p</i> 的陳述。信賴水準則是關於產生這個區間的方法的陳述。</p>
      <p><b>區間。</b>「我們有 95% 的信心,從 ${f3(M.BIKE_CI[0])} 到 ${f3(M.BIKE_CI[1])} 的區間涵蓋了該城市所有支持自行車道的成人的真實比例。」要在情境中指出母體參數。</p>
      <p><b>信賴水準。</b>「如果我們多次抽取大小為 ${Bk.n} 的隨機樣本,並各自建立 95% 區間,大約有 95% 的區間會涵蓋真實比例。」圖中,${S.reps} 個區間中有 ${S.reps - M.MISSES} 個涵蓋;${M.MISSES} 個紅色的沒有涵蓋,而且沒有任何跡象事先警告我們。</p>
      <p><b>不能說:</b>「<i>p</i> 介於 ${f3(M.BIKE_CI[0])} 與 ${f3(M.BIKE_CI[1])} 之間的機率是 95%。」<i>p</i> 是固定的;這個區間不是涵蓋它,就是沒有涵蓋。它也不是指 95% 的成人,或 95% 的樣本比例。</p>
      <p><b>為主張提供佐證。</b>區間內的每個值都是 <i>p</i> 的<b>合理</b>值。</p>
      <table class="data">
        <tr><th>主張</th><th>根據 ${ci(...M.BIKE_CI)}</th></tr>
        <tr><td>多數人支持,<i>p</i> &gt; ${Bk.claim}</td><td>具說服力:每個合理值都高於 ${Bk.claim}</td></tr>
        <tr><td><i>p</i> = ${f2(Bk.guess)}</td><td>合理:它在區間內</td></tr>
        <tr><td><i>p</i> ≥ ${f2(Bk.high)}</td><td>不合理:區間低於它</td></tr>
      </table>
      <p>合理不等於已證明:區間並不能顯示 <i>p</i> = ${f2(Bk.guess)},只表示不能排除 ${f2(Bk.guess)}。</p>`,
    cam: { target: [ST.rods, 3.4, 0], az: -3, el: 3, dist: 29 }, lit: 'misses', look: {}, scene: 'rods',
    fig: "大多數區間都涵蓋 p",
  },
  {
    kicker: '6.3', title: "信賴水準與區間寬度", sub: "信心越高,區間越寬;資料越多,可以把寬度換回來",
    body: `
      <p class="lede">信賴水準越高,需要的 <i>z</i>* 越大,區間也就越寬。樣本越大,標準誤越小,區間也就越窄。</p>
      <table class="data">
        <tr><th>水準</th><th><i>z</i>*</th><th>誤差界限</th><th>區間</th></tr>
        ${M.WIDTH.levels.map(C => { const me = M.meAt(C); return `<tr><td>${C * 100}%</td><td>${f3(M.zStar(C))}</td><td>${f3(me)}</td><td>${ci(M.bikeP - me, M.bikeP + me)}</td></tr>`; }).join('')}
        <tr><td>95%,<i>n</i> = ${big(NBIG)}</td><td>${zs}</td><td>${f3(ME4)}</td><td>${ci(M.bikeP - ME4, M.bikeP + ME4)}</td></tr>
      </table>
      <p>全都來自同一個 ${ph} = ${f2(M.bikeP)}。圖中紅色區間從 ${pc(M.WIDTH.lo)} 掃到 ${pc(M.WIDTH.hi)} 的各個水準;藍色區間的樣本是四倍,誤差界限則是一半。</p>
      <p>99% 的區間更常涵蓋 <i>p</i>,但提供的資訊較少。想要同時有高信心與窄區間,就需要更大的樣本。</p>
      <p>信賴水準是在取得資料之前選定的;它不是某一個特定區間正確的機率。不論水準或 <i>n</i> 如何改變,區間的中心都不變:${ph}。</p>`,
    cam: { target: [ST.width - 0.5, 2.4, 0], az: -3, el: 3, dist: 26 }, lit: 'live', look: {}, scene: 'width',
    fig: "信賴度越高,區間越寬",
  },
  {
    kicker: '6.4', title: "設定檢定", sub: "假設與條件,使用 <i>p</i><sub>0</sub>",
    body: `
      <p class="lede"><b>顯著性檢定</b>要問的是:樣本是否提供了令人信服的證據,反對某個關於 <i>p</i> 的主張。</p>
      <p>某手機廠商宣稱,${pc(T.p0, 0)} 的手機會在兩年內需要維修。一個消費者團體懷疑比例更高。隨機抽取該廠商 ${T.n} 支手機,其中 ${T.x} 支需要維修:${ph} = ${f3(M.testP)}。</p>
      <div class="eq">${tex(String.raw`H_0\!: p = ${T.p0} \qquad H_a\!: p > ${T.p0}`)}</div>
      <p>其中 <i>p</i> 是該廠商<b>所有</b>手機在兩年內需要維修的比例。<b>虛無假設</b> ${H0} 是「與 ${T.p0} 沒有差異」的主張;<b>對立假設</b> ${Ha} 是該團體希望找到證據支持的內容。假設是關於母體參數 <i>p</i>,絕不是關於 ${ph},而且要在看到資料之前就設定好。</p>
      <p>當問題有方向時,${Ha} 是<b>單尾</b>(&gt; 或 &lt;);當任何差異都重要時,則是<b>雙尾</b>(≠)。</p>
      <table class="data">
        <tr><th>條件</th><th>檢查</th></tr>
        <tr><td>隨機</td><td>該廠商手機的隨機樣本</td></tr>
        <tr><td>10%</td><td>${T.n} ≤ 其所有手機的 10%</td></tr>
        <tr><td>大數量條件</td><td><i>n</i>${p0} = ${M.testCounts[0]} 且 <i>n</i>(1 − ${p0}) = ${M.testCounts[1]},皆 ≥ 10</td></tr>
      </table>
      <p>大數量條件使用 ${p0},而不是 ${ph}:檢定計算的是 ${H0} 為真時會發生什麼。圖中從 <i>p</i> = ${T.p0} 抽取 ${T.sims} 個大小為 ${T.n} 的樣本;它們堆積在常態曲線周圍,曲線的中心為 ${T.p0},標準差為 ${f4(M.sd0)}。</p>
      <div class="eq">${tex(String.raw`z = \frac{\hat p - p_0}{\sqrt{\frac{p_0(1-p_0)}{n}}} = \frac{${f3(M.testP)} - ${T.p0}}{${f4(M.sd0)}} = ${f2(M.testZ)}`)}</div>`,
    cam: { target: [ST.nul, 3.2, 0], az: -3, el: 3, dist: 29 }, lit: 'sims', look: {}, scene: 'nul',
    fig: "單憑機會會得到什麼",
  },
  {
    kicker: '6.5', title: "解讀 p 值", sub: "如果 H<sub>0</sub> 為真,結果有多令人意外",
    body: `
      <p class="lede"><b>p 值</b>是在假設 ${H0} 為真的前提下,得到至少與觀察到的統計量一樣極端(依 ${Ha} 的方向)之結果的機率。</p>
      <div class="eq">${tex(String.raw`\text{p-value} = P(Z \ge ${f2(M.testZ)}) = ${f3(M.testPV)}`)}</div>
      <p>在圖中,以 <i>p</i> = ${T.p0} 抽出的 ${T.sims} 個樣本中,有 ${M.NULL_BEYOND} 個達到 ${f3(M.testP)} 或更高:比例為 ${f3(M.NULL_BEYOND / T.sims)},與常態模型的 ${f3(M.testPV)} 很接近。</p>
      <p><b>放回情境:</b>「假設該廠牌所有手機中有 ${pc(T.p0, 0)} 需要維修,那麼在 ${T.n} 支手機的隨機樣本中,單靠機遇得到樣本比例 ${f3(M.testP)} 或更高的機率為 ${f3(M.testPV)}。」</p>
      <p>p 值很小,表示若 ${H0} 為真,這樣的資料很少見:這是反對 ${H0} 的證據。p 值很大,表示這樣的資料正是 ${H0} 常會產生的:沒有反對它的證據。</p>
      <p><b>不是:</b>${H0} 為真的機率,也不是結果由機遇造成的機率。p 值是在<i>假設</i> ${H0} 成立下算出來的。</p>
      <p>若為雙尾 ${Ha},要計入兩側尾部:p 值是 |<i>z</i>| 之外面積的兩倍。</p>`,
    cam: { target: [ST.nul + 0.8, 3.0, 0], az: -3, el: 3, dist: 26 }, lit: 'tail', look: {}, scene: 'nul',
    fig: "p 值是一段尾部機率",
  },
  {
    kicker: '6.6', title: "下檢定結論", sub: "比較 p 值與 α",
    body: `
      <p class="lede">在取得資料之前,先選定<b>顯著水準</b> α。若 p 值小於 α,就拒絕 ${H0};否則,就無法拒絕 ${H0}。</p>
      <p><b>在 α = ${T.alpha} 時:</b>${f3(M.testPV)} &lt; ${T.alpha},所以拒絕 ${H0}。「因為 p 值 ${f3(M.testPV)} 小於 α = ${T.alpha},我們拒絕 ${H0}。我們有具說服力的證據顯示,該廠牌所有手機中,有超過 ${pc(T.p0, 0)} 在兩年內需要維修。」</p>
      <p><b>在 α = ${T.alphaLow} 時:</b>${f3(M.testPV)} &gt; ${T.alphaLow},所以無法拒絕 ${H0}。「我們沒有具說服力的證據顯示有超過 ${pc(T.p0, 0)} 需要維修。」</p>
      <p>絕不說「接受 ${H0}」:找不到反對某個主張的證據,並不能證明它為真。</p>
      <p>用檢定統計量也能做出相同的決定:當 <i>z</i> 超過臨界值時就拒絕,α = ${T.alpha} 單尾時 <i>z</i>* = ${f3(zA)},${T.alphaLow}時為 ${f3(zLow)}。圖中 α 從 ${M.DECIDE.amin} 變化到 ${M.DECIDE.amax};藍色區域在 <i>z</i>* 之外,當它越過 <i>z</i> = ${f2(M.testZ)} 時,決定就會翻轉。</p>
      <p>p 值低於 α 的結果,稱為在該水準下<b>具統計顯著性</b>。顯著不等於很大或很重要。</p>`,
    cam: { target: [ST.decide, 2.3, 0], az: -3, el: 3, dist: 27 }, lit: 'alpha', look: {}, scene: 'decide',
    fig: "拒絕,或不拒絕",
  },
  {
    kicker: '6.7', title: "錯誤與檢定力", sub: "第一型錯誤、第二型錯誤與檢定力",
    body: `
      <p class="lede">檢定可能以兩種方式出錯。<b>檢定力</b>是指當 ${H0} 為假時,檢定能正確拒絕它的機率。</p>
      <table class="data">
        <tr><th></th><th>${H0} 為真</th><th>${H0} 為假</th></tr>
        <tr><td>拒絕 ${H0}</td><td><b>第一型錯誤</b>,機率為 α</td><td>正確:檢定力</td></tr>
        <tr><td>無法拒絕</td><td>正確</td><td><b>第二型錯誤</b>,機率為 β</td></tr>
      </table>
      <p>放回情境:第一型錯誤是斷定有超過 ${pc(T.p0, 0)} 的手機需要維修,但實際上只有 ${pc(T.p0, 0)};廠商因此被冤枉。第二型錯誤是沒有發現真實存在的過高比例;車主繼續為維修付費。</p>
      <p>假設真實情況是 <i>p</i> = ${P.pa}。在 α = ${T.alpha} 時,當 ${ph} &gt; ${f4(PWN.crit)} 檢定就拒絕。當 <i>n</i> = ${P.n0}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{power} &= P(\hat p > ${f4(PWN.crit)} \mid p = ${f2(P.pa)}) \\ &= ${f3(PWN.power)} \\ \beta &= 1 - \text{power} = ${f3(PWN.beta)}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>n</i></th>${P.ns.map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th>檢定力</th>${PW.map(r => `<td>${f3(r.power)}</td>`).join('')}</tr>
      </table>
      <p><b>檢定力會提高</b>,當樣本變大(曲線變窄,如圖所示)、α 變大(在 α = ${P.alpha2} 且 <i>n</i> = ${P.n0} 時,${f3(PW10.power)}),以及真實的 <i>p</i> 離 ${p0} 更遠。降低 α 會減少第一型錯誤,但會提高 β:在固定的 <i>n</i> 下,兩者互相消長。</p>`,
    cam: { target: [ST.power, 2.4, 0], az: -3, el: 3, dist: 28 }, lit: 'power', look: {}, scene: 'power',
    fig: "α、β 與檢定力",
  },
  {
    kicker: '6.8', title: "差異的信賴區間", sub: "p̂<sub>1</sub> − p̂<sub>2</sub>,來自兩個獨立樣本",
    body: `
      <p class="lede">要比較兩個比例,就估計它們的差:(${ph}<sub>1</sub> − ${ph}<sub>2</sub>) ± <i>z</i>* × SE。</p>
      <p>獨立隨機抽取 ${D.n1} 位青少年與 ${D.n2} 位成人:有 ${D.x1} 位青少年與 ${D.x2} 位成人表示主要從社群媒體獲得新聞。${ph}<sub>1</sub> = ${f2(BI.p1)},${ph}<sub>2</sub> = ${f2(BI.p2)},差為 ${f2(BI.d)}。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{SE} &= \sqrt{\frac{\hat p_1(1-\hat p_1)}{n_1} + \frac{\hat p_2(1-\hat p_2)}{n_2}} \\ &= \sqrt{${(BI.p1 * (1 - BI.p1) / D.n1).toFixed(6)} + ${(BI.p2 * (1 - BI.p2) / D.n2).toFixed(6)}} \\ &= ${f4(BI.se)}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}(\hat p_1 - \hat p_2) &\pm z^*\,\text{SE} \\ &= ${f2(BI.d)} \pm ${zs}(${f4(BI.se)}) \\ &= ${f2(BI.d)} \pm ${f3(BI.me)} \\ &= (${f3(BI.lo)},\ ${f3(BI.hi)})\end{aligned}`)}</div>
      <p>相加的是變異數,不是標準誤:兩個獨立估計值的差,變動比任何一個都大。</p>
      <table class="data">
        <tr><th>條件</th><th>檢查</th></tr>
        <tr><td>隨機</td><td>兩個獨立的隨機樣本(或隨機化實驗中的兩組)</td></tr>
        <tr><td>10%</td><td>每個樣本 ≤ 其母體的 10%</td></tr>
        <tr><td>大數條件</td><td>${D.x1}、${D.n1 - D.x1}、${D.x2}、${D.n2 - D.x2}:四者皆 ≥ 10</td></tr>
      </table>
      <p>要說明哪一組是第 1 組。順序決定正負號:成人減青少年會得到 ${ci(-BI.hi, -BI.lo)}。</p>`,
    cam: { target: [ST.diff - 1.8, 2.0, 0], az: -3, el: 3, dist: 34 }, lit: 'bigci', look: {}, scene: 'diff',
    fig: "差異加上誤差界限",
  },
  {
    kicker: '6.9', title: "為關於差異的主張提供依據", sub: "0 是 p<sub>1</sub> − p<sub>2</sub> 的合理值嗎?",
    body: `
      <p class="lede">若 0 在區間之外,資料就提供了具說服力的證據,顯示兩個比例不同。若 0 在區間之內,則沒有。</p>
      <p><b>放回情境:</b>「我們有 95% 的信心,從 ${f3(BI.lo)} 到 ${f3(BI.hi)} 的區間涵蓋了主要從社群媒體獲得新聞者的比例之真實差(青少年減成人)。」</p>
      <p>區間內每個值都大於 0,所以有具說服力的證據顯示,青少年中這樣做的比例高於成人:高出約 ${(100 * BI.lo).toFixed(1)} 到 ${(100 * BI.hi).toFixed(1)} 個百分點。</p>
      <p><b>較小的研究。</b>同樣的 ${ph},但樣本為 ${M.SMALL.n1} 位青少年與 ${M.SMALL.n2} 位成人,得到 ${ci(SM.lo, SM.hi)}(藍色)。0 在區間內:差為 0 是合理的,所以這些資料並未提供具說服力的證據顯示有差異。</p>
      <p>這並不是說<i>沒有</i>差異的證據:該區間也容許差大到 ${f2(SM.hi)}。樣本越大,區間越窄。</p>
      <p>完全為負的區間,會是 <i>p</i><sub>1</sub> &lt; <i>p</i><sub>2</sub> 的證據。含有 0 的區間,與在 α = 1 − <i>C</i> 的雙尾檢定中無法拒絕是相同的結論。</p>`,
    cam: { target: [ST.diff + 1.2, 1.7, 0], az: -3, el: 3, dist: 25 }, lit: 'zero', look: {}, scene: 'diff',
    fig: "區間內是否包含 0?",
  },
  {
    kicker: '6.10', title: "設定雙樣本檢定", sub: "H<sub>0</sub>:沒有差異,以及合併比例",
    body: `
      <p class="lede">雙樣本 <i>z</i> 檢定探討的是:兩個樣本比例之間的差,是否大於機遇所能造成的。</p>
      <p>在一項實驗中,${F.n1 + F.n2} 位志願者被隨機分派:${F.n1} 位收到簡訊提醒,${F.n2} 位沒有。提醒組中有 ${F.x1} 人接種流感疫苗(${f2(M.fluP1)}),其他組有 ${F.x2} 人(${f2(M.fluP2)})。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}H_0\!&: p_1 - p_2 = 0 \\ H_a\!&: p_1 - p_2 > 0\end{aligned}`)}</div>
      <p>其中 <i>p</i><sub>1</sub> 與 <i>p</i><sub>2</sub> 分別是有提醒與沒有提醒時會接種流感疫苗的真實比例。</p>
      <p><b>合併。</b>${H0} 認為兩個比例相同,所以檢定用兩組合在一起,估計那個共同的值,稱為<b>合併</b>(綜合)比例。圖中兩組合併,接種者在兩組間均勻分布:</p>
      <div class="eq">${tex(String.raw`\hat p_c = \frac{X_1 + X_2}{n_1 + n_2} = \frac{${F.x1} + ${F.x2}}{${F.n1} + ${F.n2}} = ${f3(M.fluPc)}`)}</div>
      <table class="data">
        <tr><th>條件</th><th>檢查</th></tr>
        <tr><td>隨機</td><td>隨機分派到兩種處理</td></tr>
        <tr><td>10%</td><td>不需要:沒有從母體抽樣</td></tr>
        <tr><td>大數條件</td><td>使用 ${ph}<sub>c</sub>:${M.fluCounts.map(v => v.toFixed(1)).join(', ')},皆 ≥ 10</td></tr>
      </table>`,
    cam: { target: [ST.two, -0.5, 0], az: -3, el: 4, dist: 30 }, lit: 'groups', look: {}, scene: 'two',
    fig: "在虛無假設下,合併成一個樣本",
  },
  {
    kicker: '6.11', title: "進行雙樣本檢定", sub: "z、p 值,以及放回情境的結論",
    body: `
      <p class="lede">檢定統計量以標準誤為單位,衡量觀察到的差,而標準誤是用 ${ph}<sub>c</sub> 算出的。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{SE} &= \sqrt{\hat p_c(1-\hat p_c)\Big(\frac{1}{n_1} + \frac{1}{n_2}\Big)} \\ &= \sqrt{(${f2(M.fluPc)})(${f2(1 - M.fluPc)})\Big(\frac{1}{${F.n1}} + \frac{1}{${F.n2}}\Big)} \\ &= ${f4(M.fluSE)}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}z &= \frac{(\hat p_1 - \hat p_2) - 0}{\text{SE}} \\ &= \frac{${f2(M.fluP1)} - ${f2(M.fluP2)}}{${f4(M.fluSE)}} = ${f2(M.fluZ)}\end{aligned}`)}</div>
      <p>p 值 = P(<i>Z</i> ≥ ${f2(M.fluZ)}) = ${f4(M.fluPV)},即圖中的紅色尾部。</p>
      <p><b>結論。</b>「因為 p 值 ${f4(M.fluPV)} 小於 α = ${F.alpha},我們拒絕 ${H0}。我們有具說服力的證據顯示,簡訊提醒會提高像這些志願者一樣的人接種流感疫苗的比例。」</p>
      <p>隨機分派使結論可以談因果。但志願者不是隨機樣本,所以結論只適用於和他們相似的人。</p>
      <p>檢定時要合併,因為 ${H0} 認為 <i>p</i><sub>1</sub> = <i>p</i><sub>2</sub>。區間則不要合併,因為區間沒有這樣的假設。</p>`,
    cam: { target: [ST.two + 0.3, -1.0, 0], az: -3, el: 3, dist: 29 }, lit: 'tail2', look: {}, scene: 'two',
    fig: "0.14 距離中心有多遠?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const shownRods = s => M.rodsShown(M.clk(s, 'rods'));
const build = s => M.SAMPLES[M.buildAt(M.clk(s, 'build')).i];
export const PLATES = {
  rods: { text: `每根灰色線段是一個樣本的 95% 區間,${ph} ± ${f2(M.ZS)}√(${ph}(1 − ${ph})/<i>n</i>),圓點是它的${ph}。每個區間都橫跨 <i>p</i> 所在的線。`,
    facts: s => { const m = shownRods(s); return [["目前的樣本數", `${m}`], ["涵蓋 p", `${M.caught(m)}`], ['rate', pc(M.caught(m) / m)]]; } },
  misses: { text: `沒有涵蓋 <i>p</i> 的區間:它們的${ph}落在離 <i>p</i> 超過 ${f2(M.ZS)} 個標準誤之處。約有 5% 的 95% 區間如此,而只憑一個樣本,你無法得知自己的是否是其中之一。`,
    facts: () => M.SAMPLES.map((s, i) => [s, i]).filter(([s]) => !s.hit).map(([s, i]) => [`sample ${i + 1}`, `${ci(s.lo, s.hi)}`]) },
  truth: { text: "母體比例,是一個固定的數。區間會隨樣本而變,p 不會。", facts: () => [['p', f2(S.p)], ["每個樣本的 n", `${S.n}`]] },
  small: { text: `${ph} 來自大小為 ${W.ns[0]} 的樣本,依序出現。可能的值為 0、0.05、0.10、…;當 <i>np</i> = ${M.whyCounts[0][0]} 時,直方圖呈右偏。`,
    facts: s => [["目前的樣本數", `${M.whyDrawn(M.clk(s, 'why'))}`], ['np', `${M.whyCounts[0][0]}`], ['σ', f3(M.whySd[0])]] },
  big: { text: `${ph} 來自大小為 ${W.ns[1]} 的樣本。當 <i>np</i> = ${M.whyCounts[1][0]} 且 <i>n</i>(1 − <i>p</i>) = ${M.whyCounts[1][1]},兩者都至少為 10,直方圖呈現常態的形狀。`,
    facts: s => [["目前的樣本數", `${M.whyDrawn(M.clk(s, 'why'))}`], ["np、n(1 − p)", `${M.whyCounts[1][0]}, ${M.whyCounts[1][1]}`], ['σ', f3(M.whySd[1])]] },
  fit20: { text: `平均數為 ${W.p}、σ = ${f3(M.whySd[0])} 的常態曲線。它並不吻合:它在 0 以下仍有面積,也沒有反映偏態。`, facts: () => [["0 以下的面積", pc(M.whyBelow0[0])]] },
  fit200: { text: `平均數為 ${W.p}、σ = ${f3(M.whySd[1])} 的常態曲線:在這裡是 ${ph} 的良好模型。`, facts: () => [['P(p̂ ≥ 0.15)', f4(M.farP)]] },
  sdist: { text: `在所有大小為 ${S.n} 的樣本中,${ph}落在何處:以 <i>p</i> 為中心,標準差為 √(<i>p</i>(1 − <i>p</i>)/<i>n</i>)。`, facts: () => [['centre', f2(S.p)], ['σ', f4(M.simSd)]] },
  band: { text: `抽樣分布中間的 95%,在 <i>p</i> 的 ${f2(M.ZS)}σ 以內。${ph}落在這裡的區間會涵蓋 <i>p</i>。`, facts: () => [['from', f3(S.p - M.ZS * M.simSd)], ['to', f3(S.p + M.ZS * M.simSd)]] },
  phat: { text: "一個隨機樣本的比例,落在抽樣分布中的某處。", facts: s => [['p̂', f3(build(s).ph)]] },
  interval: { text: `目前樣本的 ${ph} ± <i>z</i>*·SE。未涵蓋 <i>p</i> 時顯示為紅色。`, facts: s => { const b = build(s); return [['p̂', f3(b.ph)], ['interval', ci(b.lo, b.hi)], ["涵蓋 p", b.hit ? 'yes' : 'no']]; } },
  mecurve: { text: "各個 n 在 95% 信賴水準下的誤差界限,p* = ${Z.pstar}:這是它可能的最大值。它以 1/√n 的速度縮小。", facts: s => { const n = M.sizeN(M.clk(s, 'size')); return [['n', `${Math.round(n)}`], ['ME', f3(M.meOf(n))]]; } },
  pilot: { text: `猜測 p* = ${Z.pilot} 時,p*(1 − p*) 較小,因此在相同的誤差界限下所需樣本數較少。`, facts: () => [["達到此誤差界限所需的 n " + Z.ME, `${M.N_PILOT}`]] },
  need: { text: `目標誤差界限與達到它所需的樣本數:(z*/ME)² × p*(1 − p*),無條件進位。`, facts: () => [['ME', `${Z.ME}`], ['n', `${M.N_NEED}`]] },
  now: { text: "樣本數沿著曲線移動,以及它所對應的誤差界限。", facts: s => { const n = M.sizeN(M.clk(s, 'size')); return [['n', `${Math.round(n)}`], ['ME', f3(M.meOf(n))]]; } },
  levels: { text: `同一個樣本在三種信賴水準下:水準越高,區間越寬。`, facts: () => M.WIDTH.levels.map(C => [`${C * 100}%`, ci(M.bikeP - M.meAt(C), M.bikeP + M.meAt(C))]) },
  bign: { text: `同樣是 95%,但成年人有 ${big(NBIG)} 人,而不是 ${Bk.n} 人:標準誤減半,誤差界限也減半。`, facts: () => [["誤差界限", f3(ME4)]] },
  live: { text: "信賴水準從 ${pc(M.WIDTH.lo)} 變動到 ${pc(M.WIDTH.hi)},以及它所給出的區間。", facts: s => { const C = M.widthC(M.clk(s, 'width')); return [['C', pc(C)], ['z*', f3(M.zStar(C))], ['width', f3(2 * M.meAt(C))]]; } },
  nullcurve: { text: `若 ${H0} 為真,${ph} 的抽樣分布:中心 ${T.p0},標準差 √(${T.p0} × ${1 - T.p0}/${T.n})。`, facts: () => [['centre', `${T.p0}`], ['σ', f4(M.sd0)]] },
  sims: { text: `以 <i>p</i> = ${T.p0} 抽取大小為 ${T.n} 的樣本:純粹由機遇產生的結果。紅色的樣本達到 ${f3(M.testP)} 或更高。`,
    facts: s => { const m = M.nulShown(M.clk(s, 'nul')), k = M.NULL_SIMS.slice(0, m).filter(v => v >= M.testP - 1e-12).length; return [['samples', `${m}`], ["大於或等於 0.295", `${k}`], ['fraction', f3(k / m)]]; } },
  tail: { text: `p 值:在假設 ${H0} 的分布下,觀察到的 ${f3(M.testP)} 及更極端值所對應的面積。`, facts: () => [['z', f2(M.testZ)], ['p-value', f4(M.testPV)]] },
  zcurve: { text: "標準常態分布:H₀ 為真時,檢定統計量 z 的分布。", facts: () => [['mean', '0'], ['SD', '1']] },
  alpha: { text: "拒絕域:z 超過 z*,面積為 α。z 落在此處就拒絕 H₀。α 要在取得資料之前決定。", facts: s => { const a = M.decideA(M.clk(s, 'decide')); return [['α', f3(a)], ['z*', f3(M.zCrit(a))], ['decision', M.testPV < a ? "拒絕 H₀" : "無法拒絕 H₀"]]; } },
  zstat: { text: `觀察到的 z,以及它的 p 值,即其外側的面積。`, facts: () => [['z', f2(M.testZ)], ['p-value', f4(M.testPV)]] },
  h0: { text: `若 ${H0} 為真,${ph} 的分布。它會隨 n 增大而變窄。`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['σ', f4(M.se1(T.p0, n))]]; } },
  ha: { text: `若真實情況是 p = ${P.pa},${ph} 的分布。`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['σ', f4(M.se1(P.pa, n))]]; } },
  alphaR: { text: "在 H₀ 下超過臨界值的部分:會錯誤拒絕真實 H₀ 的樣本。它的面積是 α。", facts: s => [['cut-off', f4(M.powerOf(M.powerN(M.clk(s, 'power'))).crit)], ['α', `${T.alpha}`]] },
  beta: { text: `在 p = ${P.pa} 下未達臨界值的部分:會錯誤保留 H₀ 的樣本。它的面積是 β。`, facts: s => [['β', f3(M.powerOf(M.powerN(M.clk(s, 'power'))).beta)]] },
  power: { text: `在 p = ${P.pa} 下超過臨界值的部分:會正確拒絕 H₀ 的樣本。它的面積是檢定力 1 − β。`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['power', f3(M.powerOf(n).power)]]; } },
  props: { text: "兩個樣本比例,以及它們的差(紅色)。", facts: () => [['teens', f2(BI.p1)], ['adults', f2(BI.p2)], ['difference', f2(BI.d)]] },
  bigci: { text: `(${ph}₁ − ${ph}₂) ± ${f2(M.ZS)} SE,其中合併了兩個樣本的標準誤。0 不在區間內。`, facts: () => [['SE', f4(BI.se)], ['interval', ci(BI.lo, BI.hi)]] },
  smallci: { text: "同樣的比例,但樣本數為 100:標準誤較大,區間較寬,且 0 落在區間內。", facts: () => [['SE', f4(SM.se)], ['interval', ci(SM.lo, SM.hi)]] },
  zero: { text: "差為 0:兩個母體比例相等。在區間內表示可能成立;在區間外則表示不太可能。", facts: () => [["紅色區間", BI.lo > 0 ? "不含 0" : "含 0"], ["藍色區間", SM.lo > 0 ? "不含 0" : "含 0"]] },
  groups: { text: `每個球代表一位志願者;深色的人接種了流感疫苗。在 ${H0} 下,兩組有相同的比例,所以要合併:${F.n1 + F.n2} 中的 ${F.x1 + F.x2}。`, facts: () => [['reminder', f3(M.fluP1)], ["無提醒", f3(M.fluP2)], ["合併 p̂c", f3(M.fluPc)]] },
  nul2: { text: `若 ${H0} 為真,${ph}₁ − ${ph}₂ 的分布:中心為 0,標準誤由 ${ph}c 計算。`, facts: () => [['SE', f4(M.fluSE)]] },
  tail2: { text: `p 值:觀察到的差 ${f2(M.fluD)} 及更極端值所對應的面積。`, facts: () => [['z', f2(M.fluZ)], ['p-value', f4(M.fluPV)]] },
};
