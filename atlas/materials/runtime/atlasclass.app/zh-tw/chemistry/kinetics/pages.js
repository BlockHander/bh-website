// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

// 3.47 × 10⁻⁵, as HTML; and the same inside tex
const sci = (x, d = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${(m < 0 ? '−' : '') + Math.abs(m).toFixed(d)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, d = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(d)}\\times10^{${e}}`; };
const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const D = M.DECAY, N2O5 = "N<sub>2</sub>O<sub>5</sub>", NO2 = "NO<sub>2</sub>", O2 = "O<sub>2</sub>", NO3 = "NO<sub>3</sub>", CO2 = "CO<sub>2</sub>";
const N2O2 = "N<sub>2</sub>O<sub>2</sub>", H2O2 = "H<sub>2</sub>O<sub>2</sub>", H2O = "H<sub>2</sub>O";
const tA = D.avg[1], A1 = M.A(tA), RAT = M.useRate(D.at), LATER = M.A(D.later);
const TR = M.INIT.trials, R0 = M.RATES0;
const kUnits = M.INIT.k;
const MK = M.MECH_K, MR = M.MECH_RATE, MECH_RATE = MK * MR.no2 ** 2;

export const PAGES = [
  {
    kicker: "第 5 章", title: "反應動力學", sub: "反應有多快,走哪條路徑",
    body: `
      <p class="lede">熱力學告訴我們反應能不能進行。動力學告訴我們反應進行得多快,以及經過哪些步驟。</p>
      <p>容器中有 ${N2O5} 個分子(黑色)正在分解:2 ${N2O5} → 4 ${NO2} + ${O2}。每分解一個,就產生兩個 ${NO2}(藍色)和半個 ${O2}(灰色)。圖表會即時追蹤濃度的變化。</p>
      <p>反應在一開始最快,隨著 ${N2O5} 減少而變慢。經過 ${D.half} s 後,一半已經消耗;再過 ${D.half} s,剩下的又消耗一半。</p>
      <p>本章會測量速率,找出把速率與濃度聯繫起來的<b>速率定律</b>,追蹤濃度隨時間的變化,然後深入內部:分子的碰撞、它們必須越過的能障、反應所經歷的步驟序列,以及催化劑如何開闢更快的路徑。</p>
`,
    cam: { target: [ST.decay - 0.9, 2.8, 0], az: 10, el: 6, dist: 46 }, lit: 'box', look: {}, scene: 'decay',
    fig: "N₂O₅ 的分解",
  },
  {
    kicker: '5.1', title: "反應速率", sub: "單位時間內的濃度變化",
    body: `
      <p class="lede">反應的<b>速率</b>,是反應物濃度下降或生成物濃度上升的快慢,單位為 M/s。</p>
      <p>係數決定各速率之間的比例。對 2 ${N2O5} → 4 ${NO2} + ${O2} 而言,${NO2} 的生成速率是 ${N2O5} 消耗速率的兩倍,${O2} 則是一半。把各速率除以它的係數,結果就會一致:這就是<b>反應速率</b>。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{rate} &= -\frac{1}{2}\frac{\Delta[\mathrm{N_2O_5}]}{\Delta t} \\ &= \frac{1}{4}\frac{\Delta[\mathrm{NO_2}]}{\Delta t} = \frac{\Delta[\mathrm{O_2}]}{\Delta t}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>t</i> (s)</th>${M.DTABLE.map(([t]) => `<td>${t}</td>`).join('')}</tr>
        <tr><th>[${N2O5}] (M)</th>${M.DTABLE.map(([, a]) => `<td>${+a.toPrecision(3)}</td>`).join('')}</tr>
      </table>
      <p><b>平均速率。</b>從 0 到 ${tA} s,Δ[${N2O5}]/Δ<i>t</i> = (${+A1.toPrecision(3)} − ${D.A0.toFixed(3)}) M / ${tA} s = ${sci(M.AVG)} M/s。所以 ${N2O5} 以 ${sci(-M.AVG)} M/s 消耗,${NO2} 以 ${sci(-2 * M.AVG)} M/s 生成,${O2} 以 ${sci(-M.AVG / 2)} M/s 生成。</p>
      <p><b>瞬時速率。</b>紅色切線的斜率:在 <i>t</i> = ${D.at} s 時,${N2O5} 以 ${sci(RAT)} M/s 消耗,小於平均速率,因為隨著 ${N2O5} 被用掉,速率會下降。</p>
      <p>速率取決於反應物濃度、溫度、固體反應物的表面積,以及催化劑。任何隨濃度變化的性質(吸光度顯示的顏色、氣體壓力、導電度)都可以用來測量速率。</p>
`,
    cam: { target: [ST.decay + 2.3, 3.0, 0], az: -5, el: 3, dist: 30 }, lit: 'tangent', look: {}, scene: 'decay',
    fig: "速率就是斜率",
  },
  {
    kicker: '5.2', title: "速率定律", sub: "由實驗以初始速率法求得",
    body: `
      <p class="lede">以反應物濃度表示速率的式子稱為<b>速率定律</b>:速率 = <i>k</i>[A]<sup><i>m</i></sup>[B]<sup><i>n</i></sup>。</p>
      <p><i>m</i> 與 <i>n</i> 是各反應物的<b>級數</b>;兩者之和是總級數。<i>k</i> 是<b>速率常數</b>:在同一溫度下為定值,溫度越高則越大。級數必須由實驗測得:對總反應而言,不一定與係數相同。</p>
      <p><b>初始速率法。</b>對 2 NO + ${O2} → 2 ${NO2},速率 = −Δ[${O2}]/Δ<i>t</i>,在最開始時測量(即 <i>t</i> = 0 的切線):</p>
      <table class="data">
        <tr><th>實驗</th><th>[NO]<sub>0</sub> (M)</th><th>[${O2}]<sub>0</sub> (M)</th><th>初始速率 (M/s)</th></tr>
        ${TR.map(([a, b], i) => `<tr><td>${i + 1}</td><td>${a.toFixed(3)}</td><td>${b.toFixed(3)}</td><td>${sci(R0[i], 1)}</td></tr>`).join('')}
      </table>
      <p>實驗 1 → 2:[NO] 加倍,[${O2}] 不變,速率增為 ×${(R0[1] / R0[0]).toFixed(0)} = 2<sup>${M.ORDER_M}</sup>。所以此反應對 NO 為二級。實驗 1 → 3:[${O2}] 加倍,速率也加倍:對 ${O2} 為一級。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{rate} &= k[\mathrm{NO}]^2[\mathrm{O_2}] \\ k &= \frac{${sciT(R0[0], 1)}}{(0.010)^2(0.010)} \\ &= ${sciT(kUnits, 1)}\ \mathrm{M^{-2}\,s^{-1}}\end{aligned}`)}</div>
      <p><i>k</i> 的單位使速率以 M/s 表示。它們也顯示總級數:零級為 M/s,一級為 s<sup>−1</sup>,二級為 M<sup>−1</sup> s<sup>−1</sup>,三級為 M<sup>−2</sup> s<sup>−1</sup>。圖中的長條顯示各實驗此刻的速率:隨著反應物被消耗,全都在下降。</p>
`,
    cam: { target: [ST.initial + 0.9, 2.8, 0], az: -4, el: 3, dist: 45 }, lit: 'tangents0', look: {}, scene: 'initial',
    fig: "三次實驗,三個初始速率",
  },
  {
    kicker: '5.3', title: "濃度隨時間的變化", sub: "積分速率定律、半衰期與直線檢驗",
    body: `
      <p class="lede">每一種簡單級數都給出 [A] 隨時間變化的函數。有一種作圖方式會得到直線,而這就能告訴我們級數。</p>
      <table class="data">
        <tr><th></th><th>零級</th><th>一級</th><th>二級</th></tr>
        <tr><td>速率</td><td><i>k</i></td><td><i>k</i>[A]</td><td><i>k</i>[A]<sup>2</sup></td></tr>
        <tr><td>時間 <i>t</i> 時的 [A]</td><td>[A]<sub>0</sub> − <i>kt</i></td><td>ln[A] = ln[A]<sub>0</sub> − <i>kt</i></td><td>1/[A] = 1/[A]<sub>0</sub> + <i>kt</i></td></tr>
        <tr><td>呈直線的圖</td><td>[A] 對 <i>t</i></td><td>ln[A] 對 <i>t</i></td><td>1/[A] 對 <i>t</i></td></tr>
        <tr><td>斜率</td><td>−<i>k</i></td><td>−<i>k</i></td><td>+<i>k</i></td></tr>
      </table>
      <p>5.1 的 ${N2O5} 數據,以三種方式作圖:只有 ln[A] 對 <i>t</i> 是直線,所以此衰減為一級,斜率為 −<i>k</i> = −${sci(M.kD, 2)} s<sup>−1</sup>。</p>
      <p><b>半衰期。</b>一級反應減半所需的時間,在任何濃度下都相同:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t_{1/2} &= \frac{\ln 2}{k} = \frac{0.693}{${sciT(M.kD)}\ \mathrm{s^{-1}}} \\ &= ${D.half}\ \mathrm{s}\end{aligned}`)}</div>
      <p>${D.tmax} s 是 ${D.tmax / D.half} 個半衰期,所以 ${D.A0.toFixed(3)} M 會降到 ${D.A0.toFixed(3)}/2<sup>${D.tmax / D.half}</sup> = ${+M.A(D.tmax).toPrecision(3)} M。放射性衰變也是一級。零級與二級的半衰期會隨 [A] 下降而改變。</p>
      <p><b>範例。</b>${D.later} s 後的 [${N2O5}]:ln[A] = ln ${D.A0.toFixed(3)} − (${sci(M.kD)})(${D.later}) = ${f(Math.log(LATER), 3)},所以 [A] = ${LATER.toFixed(4)} M。</p>
`,
    cam: { target: [ST.plots, 2.6, 0], az: -3, el: 3, dist: 58 }, lit: 'lnplot', look: {}, scene: 'plots',
    fig: "哪一種圖是直線?",
  },
  {
    kicker: '5.4', title: "基本反應", sub: "一次碰撞,一條可以寫出的速率定律",
    body: `      <p class="lede"><b>基元反應</b>是單一的分子事件:一個分子分解,或兩個分子碰撞。它的速率定律可直接由反應式得出。</p>
      <p>兩個分子要相遇才能反應,每秒 A–B 相遇的次數與 [A] × [B] 成正比。圖中每一對 A–B 以一條線表示,兩者靠近時為紅色:A 加倍時,配對數從 ${M.PAIRS.left[0] * M.PAIRS.left[1]} 增加到 ${M.PAIRS.right[0] * M.PAIRS.right[1]},平均而言,相遇次數也隨之加倍。</p>
      <table class="data">
        <tr><th>基元步驟</th><th>分子數</th><th>速率定律</th></tr>
        <tr><td>A → 產物</td><td>單分子</td><td><i>k</i>[A]</td></tr>
        <tr><td>A + B → 產物</td><td>雙分子</td><td><i>k</i>[A][B]</td></tr>
        <tr><td>2 A → 產物</td><td>雙分子</td><td><i>k</i>[A]<sup>2</sup></td></tr>
        <tr><td>A + B + C → 產物</td><td>三分子</td><td><i>k</i>[A][B][C]</td></tr>
      </table>
      <p>只有基元步驟的反應級數才等於係數。三個粒子同時相遇很罕見,所以三分子步驟很少見;四分子步驟則從未發現。</p>
      <p>單分子步驟不需要夥伴:每個分子每秒發生反應的機率相同,所以反應的數量與現有數量成正比。這就是 5.1 中的 ${N2O5} 方塊呈一級衰減的原因。</p>`,
    cam: { target: [ST.pairs, 2.6, 0], az: 6, el: 10, dist: 36 }, lit: 'pairsR', look: {}, scene: 'pairs',
    fig: "每一對 A–B 都可能碰撞",
  },
  {
    kicker: '5.5', title: "碰撞模型", sub: "碰得夠用力,而且方向要對",
    body: `      <p class="lede">碰撞只有在分子以正確的<b>取向</b>相遇,且能量至少達到<b>活化能</b> <i>E</i><sub>a</sub> 時,才會產生產物。</p>
      <p>在 NO + O<sub>3</sub> → ${NO2} + ${O2} 中,NO 的 N 必須撞上臭氧末端的 O。圖中嘗試了三次:O 端先撞,被彈開;N 端先撞但速度慢,被彈開;N 端先撞且速度快,一個 O 轉移過去。氣體中大多數碰撞都不會成功。</p>
      <p><b>能量有分布。</b>在任何溫度下,分子的動能都有一個範圍,稱為<b>馬克士威–波茲曼分布</b>(見下)。只有能量達到或超過 <i>E</i><sub>a</sub> 的尾端(紅色)才能反應。</p>
      <table class="data">
        <tr><th><i>T</i></th><td>${M.MB.T1} K</td><td>${M.MB.T2} K</td></tr>
        <tr><th><i>E</i> ≥ ${M.MB.Ea} kJ/mol 的分子比例</th><td>${M.FRAC.T1.toFixed(3)}</td><td>${M.FRAC.T2.toFixed(3)}</td></tr>
      </table>
      <p>升溫使曲線變平並向右移動;曲線下的面積仍為 1。升高 ${M.MB.T2 - M.MB.T1} K,這裡越過能障的分子數變為 ${(M.FRAC.T2 / M.FRAC.T1).toFixed(1)} 倍:溫度的小變化就能使速率大幅改變。碰撞也會更頻繁,但這個效應小得多。</p>`,
    cam: { target: [ST.collide, -1.2, 0], az: 0, el: 4, dist: 46 }, lit: 'tail', look: {}, scene: 'collide',
    fig: "碰撞方向與能量尾端",
  },
  {
    kicker: '5.6', title: "反應能量圖", sub: "越過能障,再降到生成物",
    body: `      <p class="lede"><b>能量圖</b>描繪反應中的分子從反應物變成產物時的能量變化。</p>
      <p>最高點是<b>過渡態</b>(或稱活化錯合物,‡):鍵斷了一半,也形成了一半。它存在的時間不比一次振動長,無法被單獨分離出來。</p>
      <p>從反應物爬到最高點的能量是 <i>E</i><sub>a</sub> = ${M.PROF.Ea} kJ/mol。從反應物下降到產物的能量是 Δ<i>H</i> = ${f(M.PROF.dH, 0)} kJ/mol:這個反應是放熱反應。逆反應必須爬升 ${M.PROF.Ea} − (${f(M.PROF.dH, 0)}) = ${M.EaRev} kJ/mol。</p>
      <p>大多數分子對只爬到一半就退回來,就像球在越過之前先退回三次。加熱使更多分子對有足夠的能量到達頂點,所以 <i>k</i> 上升。<b>阿瑞尼斯方程式</b>說明了其中的關係:</p>
      <div class="eq">${tex(String.raw`k = A\,e^{-E_a/RT}`)}</div>
      <p><i>A</i> 代表取向正確的碰撞次數;指數項是能量足夠的分子所占的比例。<i>E</i><sub>a</sub> 越大,<i>k</i> 越小,且 <i>k</i> 對溫度越敏感。ln <i>k</i> 對 1/<i>T</i> 的圖是一條直線,斜率為 −<i>E</i><sub>a</sub>/<i>R</i>。</p>`,
    cam: { target: [ST.profile, 1.0, 0], az: -4, el: 3, dist: 35 }, lit: 'ea', look: {}, scene: 'profile',
    fig: "越過能障",
  },
  {
    kicker: '5.7', title: "反應機構", sub: "反應實際經過的步驟",
    body: `      <p class="lede">大多數反應分為數個基元步驟進行。這個步驟的順序稱為<b>反應機構</b>;各步驟加起來必須等於總反應式。</p>
      <p>在約 500 K 以下,NO<sub>2</sub> + CO → NO + ${CO2} 分兩步進行,如圖所示:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mathrm{NO_2 + NO_2} &\to \mathrm{NO_3 + NO} \\ \mathrm{NO_3 + CO} &\to \mathrm{NO_2 + CO_2} \\ \hline \mathrm{NO_2 + CO} &\to \mathrm{NO + CO_2}\end{aligned}`)}</div>
      <p>把各步驟相加,並消去兩邊都有的物質:${NO3},以及一個 ${NO2}。</p>
      <p>${NO3} 是<b>中間產物</b>:在一個步驟中生成,在之後的步驟中耗盡(圖中為紅色)。它不會出現在總反應式中。</p>
      <p><b>催化劑</b>則相反:在較早的步驟中被消耗,在之後的步驟中又重新生成。它同樣不出現在總反應式中,但一開始就存在。</p>
      <p>反應機構只是假說。它必須加起來等於正確的反應式,並與實測的速率定律一致(5.8);找到中間產物則能支持它。一致只能使機構合理,無法證明它正確。</p>`,
    cam: { target: [ST.mech, 1.3, 0], az: 0, el: 4, dist: 38 }, lit: 'intermediate', look: {}, scene: 'mech',
    fig: "NO₂ + CO,一步一步看",
  },
  {
    kicker: '5.8', title: "反應機構與速率定律", sub: "慢步驟決定整體速率",
    body: `      <p class="lede">反應的速度不會比最慢的步驟更快:這個步驟稱為<b>速率決定步驟</b>。當它是第一步時,速率定律就是這個慢步驟本身的速率定律。</p>
      <p>對 NO<sub>2</sub> + CO 而言,步驟 1 是慢的基元步驟,所以速率定律可由它直接寫出:</p>
      <div class="eq">${tex(String.raw`\text{rate} = k_1[\mathrm{NO_2}]^2`)}</div>
      <p>CO 沒有出現:它只參與快速的步驟 2,而步驟 2 消耗 ${NO3} 的速度與步驟 1 生成它的速度一樣快。這個反應對 ${NO2} 是二級,對 CO 是零級,與實驗結果相符。從總反應式你可能會猜是 <i>k</i>[${NO2}][CO],那是錯的。</p>
      <p><b>範例。</b>當 <i>k</i><sub>1</sub> = ${MK} M<sup>−1</sup> s<sup>−1</sup>、[${NO2}] = ${MR.no2.toFixed(2)} M 時,速率 = ${MK} × ${MR.no2.toFixed(2)}<sup>2</sup> = ${MECH_RATE.toFixed(3)} M/s,不論 [CO] 是 ${MR.co.toFixed(2)} M 還是它的兩倍。將 [${NO2}] 加倍,速率變為 ${(4 * MECH_RATE).toFixed(3)} M/s。</p>
      <p>以中間產物表示的速率定律尚未完成:實驗室中無法設定中間產物的濃度。若慢步驟在後面且用到中間產物,見 5.9。</p>`,
    cam: { target: [ST.mech, 0.8, 0], az: 0, el: 4, dist: 41 }, lit: 'step1', look: {}, scene: 'mech',
    fig: "步驟 1 是瓶頸",
  },
  {
    kicker: '5.9', title: "前置平衡近似", sub: "慢步驟之前先達成快速平衡",
    body: `      <p class="lede">當快速的可逆步驟在慢步驟之前時,第一步會達到平衡,而這個平衡決定了中間產物的濃度。</p>
      <p>2 NO + ${O2} → 2 ${NO2} 的一種反應機構:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\text{1 (fast):}\ \ \mathrm{NO + NO} \rightleftharpoons \mathrm{N_2O_2} \\ &\text{2 (slow):}\ \ \mathrm{N_2O_2 + O_2} \to \mathrm{2\,NO_2}\end{aligned}`)}</div>
      <p>慢步驟給出速率 = <i>k</i><sub>2</sub>[${N2O2}][${O2}],但 ${N2O2} 是中間產物。步驟 1 每經過一次步驟 2(球越過能障),就已來回進行許多次,所以正反應與逆反應的速率相等:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}k_1[\mathrm{NO}]^2 &= k_{-1}[\mathrm{N_2O_2}] \\ [\mathrm{N_2O_2}] &= K_1[\mathrm{NO}]^2,\ \ K_1 = k_1/k_{-1} \\ \text{rate} &= k_2K_1[\mathrm{NO}]^2[\mathrm{O_2}]\end{aligned}`)}</div>
      <p>這就是 5.2 中測得的速率定律,其中 <i>k</i> = <i>k</i><sub>2</sub><i>K</i><sub>1</sub>。當 <i>K</i><sub>1</sub> = ${M.PRE.K1} M<sup>−1</sup>、<i>k</i><sub>2</sub> = ${M.PRE.k2} M<sup>−1</sup> s<sup>−1</sup> 時,<i>k</i> = ${sci(M.PRE_KOBS, 1)} M<sup>−2</sup> s<sup>−1</sup>。</p>
      <p>單一的三分子步驟 2 NO + ${O2} → 2 ${NO2} 也會得到相同的速率定律。光靠速率定律無法在兩者之間做出判斷。</p>`,
    cam: { target: [ST.pre, 0.5, 0], az: -4, el: 3, dist: 35 }, lit: 'preBall', look: {}, scene: 'pre',
    fig: "來回進行,然後越過能障",
  },
  {
    kicker: '5.10', title: "多步驟反應的能量圖", sub: "每個步驟一個峰,每個中間產物一個谷",
    body: `      <p class="lede">反應機構的能量圖中,每個基元步驟有一個能障,每個中間產物有一個谷。</p>
      <p>以 NO<sub>2</sub> + CO 為例:第一個峰是步驟 1,它的頂點是第一個過渡態。谷是 ${NO3} + NO + CO,即中間階段。第二個峰是步驟 2。</p>
      <p>每個步驟的 <i>E</i><sub>a</sub> 是從它之前的谷底量起。步驟 1 的較大,所以步驟 1 較慢:<b>速率決定步驟的活化能最大</b>。</p>
      <p>不論路徑如何,總 Δ<i>H</i> 都是產物減去反應物。由生成焓可得:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H &= (${M.HF.NO} + (${M.HF.CO2})) \\ &\quad - (${M.HF.NO2} + (${M.HF.CO})) \\ &= ${M.MULTI_DH.toFixed(1)}\ \text{kJ/mol}\end{aligned}`)}</div>
      <p>讀能量圖的方法:數峰的個數,得到步驟數;峰之間的谷是中間產物;最高的能障標示出慢步驟;兩端的能階則決定 Δ<i>H</i> 的正負。</p>`,
    cam: { target: [ST.multi, -0.6, 0], az: -4, el: 3, dist: 35 }, lit: 'ea1', look: {}, scene: 'multi',
    fig: "兩個步驟,兩道能障",
  },
  {
    kicker: '5.11', title: "催化", sub: "另一條能障較低的新路徑",
    body: `      <p class="lede"><b>催化劑</b>提供活化能較低的新反應機構,從而加快反應。它在一個步驟中被使用,在之後的步驟中又重新生成,所以不會被消耗掉。</p>
      <p>過氧化氫分解得很慢,2 ${H2O2} → 2 ${H2O} + ${O2}。碘離子能使它加快:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\text{1 (slow):}\ \ \mathrm{H_2O_2 + I^-} \to \mathrm{H_2O + IO^-} \\ &\text{2 (fast):}\ \ \mathrm{H_2O_2 + IO^-} \to \mathrm{H_2O + O_2 + I^-}\end{aligned}`)}</div>
      <p>I<sup>−</sup> 進入後又重新出現;IO<sup>−</sup> 是中間產物。由慢步驟得出的速率定律是 <i>k</i>[${H2O2}][I<sup>−</sup>]:催化劑可以出現在速率定律中,但不會出現在總反應式中。</p>
      <p><i>E</i><sub>a</sub> 從約 ${M.CAT.Ea} 降到約 ${M.CAT.EaCat} kJ/mol。在 ${M.CAT.T} K 下,其他條件不變時,<i>e</i><sup>Δ<i>E</i><sub>a</sub>/<i>RT</i></sup> 使 <i>k</i> 增大約 ${sci(M.SPEEDUP, 0)} 倍。起點和終點的能階不變,所以 Δ<i>H</i>(${M.CAT.dH} kJ)不變,反應達到的平衡也不變。正反應和逆反應被加快的程度相同。</p>
      <p><b>催化的種類。</b><b>酸鹼</b>催化中,反應物得到或失去質子,因而反應更快。<b>表面</b>催化(例如金屬)中,反應物結合在表面上,形成新的中間產物,或使它們以正確的取向靠在一起。<b>酵素</b>將反應物結合在活性位址,以這些相同的方式發揮作用。</p>`,
    cam: { target: [ST.cat, -1.1, 0], az: -4, el: 3, dist: 35 }, lit: 'catpath', look: {}, scene: 'cat',
    fig: "較低的路徑",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const decay = s => M.decayT(M.clk(s, 'decay'));
export const PLATES = {
  box: { text: `每顆黑球代表一個 ${N2O5} 分子。每個分解的分子會留下兩個 ${NO2}(藍色),而且每兩個就多一個 ${O2}(灰色)。每個分子在每一秒內分解的機率都相同,所以分解的數量與剩餘的數量成正比:一級反應。`,
    facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], [`${N2O5} left`, `${(100 * M.A(t) / D.A0).toFixed(1)}%`], ['half-life', `${D.half} s`]]; } },
  reactant: { text: `[${N2O5}] 對時間的變化:每經過 ${D.half} s 就減半,而且下降得越來越慢。`, facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], [`[${N2O5}]`, `${M.A(t).toFixed(4)} M`]]; } },
  products: { text: `[${NO2}](藍色)上升的速率是 [${N2O5}] 下降速率的兩倍;[${O2}](灰色)則是一半。三者合起來呈現出方程式中的 4 : 1。`, facts: s => { const t = decay(s); return [[`[${NO2}]`, `${M.NO2(t).toFixed(4)} M`], [`[${O2}]`, `${M.O2(t).toFixed(4)} M`]]; } },
  tangent: { text: `[${N2O5}] 曲線在此刻的切線。它的斜率是負數,即此刻的 Δ[${N2O5}]/Δt:${N2O5} 被消耗的瞬時速率。`,
    facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], ['slope', `${sci(-M.useRate(t))} M/s`], [`${NO2} 的生成速率`, `${sci(2 * M.useRate(t))} M/s`], ["反應速率", `${sci(M.useRate(t) / 2)} M/s`]]; } },
  trials: { text: `[${O2}] 在三種 NO 與 ${O2} 混合物中的變化。實驗 2 開始時的 NO 是實驗 1 的兩倍;實驗 3 開始時的 ${O2} 是實驗 1 的兩倍。`, facts: s => { const t = M.initT(M.clk(s, 'initial')); return TR.map((_, i) => [`實驗 ${i + 1},[${O2}]`, `${M.o2At(i, t).toFixed(4)} M`]); } },
  tangents0: { text: "t = 0 時的切線。它們的斜率是初速率的負值,測量時濃度尚未改變,所以每次實驗的起始濃度都是確切已知的。", facts: () => R0.map((r, i) => [`trial ${i + 1}`, `${sci(r, 1)} M/s`]) },
  bars: { text: `反應進行時各次實驗的速率 k[NO]²[${O2}];直線標示其初速率。隨著反應物被消耗,每個速率都會下降,所以才要比較初速率。`,
    facts: s => { const t = M.initT(M.clk(s, 'initial')); return TR.map(([no0, o20], i) => { const o = M.o2At(i, t), no = no0 - 2 * (o20 - o); return [`trial ${i + 1}`, `${sci(M.INIT.k * no * no * o, 1)} M/s`]; }); } },
  aplot: { text: `[A] 對 t:呈曲線。每 ${D.half} s 減半,這是一級衰減的特徵。`, facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['t', `${t.toFixed(0)} s`], ['[A]', `${M.A(t).toFixed(4)} M`]]; } },
  lnplot: { text: "ln[A] 對 t:呈直線,所以這是一級反應。斜率為 −k。", facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['ln[A]', f(Math.log(M.A(t)), 3)], ['slope', `−${sci(M.kD)} s⁻¹`]]; } },
  invplot: { text: "1/[A] 對 t:向上彎曲。若是二級反應,這裡會是一條直線。", facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['1/[A]', `${(1 / M.A(t)).toFixed(1)} M⁻¹`]]; } },
  pairsL: { text: `${M.PAIRS.left[0]} 個 A 與 ${M.PAIRS.left[1]} 個 B:共 ${M.PAIRS.left[0] * M.PAIRS.left[1]} 組 A–B 配對。當一組配對靠得夠近、可能發生碰撞時,連線會變紅。`, facts: () => [['pairs', `${M.PAIRS.left[0] * M.PAIRS.left[1]}`]] },
  pairsR: { text: `A 加倍:有 ${M.PAIRS.right[0] * M.PAIRS.right[1]} 組配對,平均碰撞次數也加倍。速率 = k[A][B]。`, facts: () => [['pairs', `${M.PAIRS.right[0] * M.PAIRS.right[1]}`], ["與左側方框的比值", `${(M.PAIRS.right[0] * M.PAIRS.right[1]) / (M.PAIRS.left[0] * M.PAIRS.left[1])}`]] },
  o3: { text: "臭氧,呈彎曲形。它兩端的氧原子結合得較弱:若 NO 以 N 端撞上來,而且撞得夠重,就能取走一個氧原子。", facts: () => [['reaction', "NO + O₃ → NO₂ + O₂"]] },
  no: { text: "一氧化氮。箭頭是它的速度:短表示慢。只有第三次嘗試同時具備正確的方向與足夠的能量。", facts: s => [["這次嘗試", { wrong: "方向錯誤", slow: "能量不足", good: 'reacts' }[M.collTry(M.clk(s, 'collide')).kind]]] },
  mbcurve: { text: "各動能下的分子數。淡色曲線分別是 300 K(較高)和 400 K(較平、偏右);深色曲線在兩者之間移動。每條曲線下的面積都是 1。", facts: s => { const T = s.reduced ? M.MB.T2 : M.mbT(s.c); return [['T', `${T.toFixed(0)} K`], ["最可能的能量", `${(M.RT(T) / 2).toFixed(2)} kJ/mol`]]; } },
  tail: { text: "能量至少為 Eₐ 的分子。溫度小幅上升,就會使這一段尾部大幅變大。", facts: s => { const T = s.reduced ? M.MB.T2 : M.mbT(s.c); return [['T', `${T.toFixed(0)} K`], ["≥ Eₐ 的比例", M.above(M.MB.Ea, T).toFixed(3)]]; } },
  eaLine: { text: "活化能:一次碰撞要發生反應所需的最小能量。它不隨溫度改變。", facts: () => [['Eₐ', `${M.MB.Ea} kJ/mol`]] },
  curve: { text: "反應過程中,反應粒子對的能量變化。峰頂是過渡態。", facts: () => [['Eₐ', `${M.PROF.Ea} kJ/mol`], ['ΔH', `${M.PROF.dH} kJ/mol`]] },
  ea: { text: "活化能:從反應物的能階到過渡態。它越大,反應越慢。", facts: () => [["Eₐ(正向)", `${M.PROF.Ea} kJ/mol`], ["Eₐ(逆向)", `${M.EaRev} kJ/mol`]] },
  dh: { text: "ΔH:產物的能階減去反應物的能階。為負值:放熱反應。它對反應速率沒有影響。", facts: () => [['ΔH', `${M.PROF.dH} kJ/mol`]] },
  ball: { text: "一對正在反應的粒子。大多數只爬到一半就退回;能量足夠的才會越過頂點。", facts: () => [["至少需要", `${M.PROF.Ea} kJ/mol`]] },
  nitro: { text: `兩個 ${NO2} 分子。在步驟 1 中,一個 O 從一個分子轉移到另一個:${NO3} + NO。`, facts: () => [["步驟 1", "NO₂ + NO₂ → NO₃ + NO"]] },
  co: { text: `CO 在步驟 1 中等待。在步驟 2 中,它從 ${NO3} 取走一個 O,變成 ${CO2},並留下 ${NO2}。`, facts: () => [["步驟 2", "NO₃ + CO → NO₂ + CO₂"]] },
  intermediate: { text: `${NO3},中間產物:在步驟 1 生成,在步驟 2 用掉,不出現在總反應方程式中。`, facts: s => [['now', M.mechStep(M.mechT(M.clk(s, 'mech'))) === 1 ? "步驟 1" : M.mechStep(M.mechT(M.clk(s, 'mech'))) === 3 ? 'done' : "有 NO₃ 存在"]] },
  step1: { text: "慢步驟。它的速率定律 k₁[NO₂]² 就是整個反應的速率定律。", facts: () => [["速率定律", 'k₁[NO₂]²'], ["對 CO 的級數", '0']] },
  step2: { text: "快步驟:步驟 1 一生成 NO₃ 就立刻被用掉,所以它對速率沒有影響。", facts: () => [["該步驟的速率定律", 'k₂[NO₃][CO]']] },
  preCurve: { text: "第一道能障低(快速、可逆的步驟),谷底淺(N₂O₂ + O₂),第二道能障高(慢步驟)。", facts: () => [['K₁', `${M.PRE.K1} M⁻¹`], ['k₂', `${M.PRE.k2} M⁻¹ s⁻¹`]] },
  preBall: { text: "系統來回越過第一道能障許多次,才越過第二道一次:步驟 1 維持在平衡。", facts: s => { const t = M.preT(M.clk(s, 'pre')), [a, b] = M.crossings(M.PRE_WAY, 1.7, t); return [["步驟 1,正向", `${a}`], ["步驟 1,逆向", `${b}`], ["步驟 2", `${M.crossings(M.PRE_WAY, 4.6, t)[0]}`]]; } },
  multiCurve: { text: "兩個峰:兩個基本步驟。中間的谷是中間階段,NO₃ + NO + CO。", facts: () => [['steps', '2'], ['ΔH', `${M.MULTI_DH.toFixed(1)} kJ/mol`]] },
  ea1: { text: "步驟 1 從反應物起算的活化能:較大者,所以步驟 1 是速率決定步驟。", facts: () => [["速率定律", 'k[NO₂]²']] },
  ea2: { text: "步驟 2 從中間產物的谷底往上量的活化能:較小,所以步驟 2 很快。", facts: () => [["步驟 2", "NO₃ + CO → NO₂ + CO₂"]] },
  multiDH: { text: "由生成焓求得的總 ΔH。無論走哪條途徑,它都相同。", facts: () => [['ΔH', `${M.MULTI_DH.toFixed(1)} kJ/mol`]] },
  multiBall: { text: "系統依序越過兩道能障,各一次。", facts: () => [] },
  uncat: { text: "未催化的途徑:只有一道高能障。黑球嘗試後又退回。", facts: () => [['Eₐ', `約 ${M.CAT.Ea} kJ/mol`]] },
  catpath: { text: "加入 I⁻:兩道較低的能障,對應新機制的兩個步驟。紅球越過去了。", facts: () => [["Eₐ(慢步驟)", `約 ${M.CAT.EaCat} kJ/mol`], ["k 增大為原來的", `about ${sci(M.SPEEDUP, 0)}`]] },
  eaCat: { text: "有催化劑與沒有催化劑時的能障。催化劑降低 Eₐ;起點與終點的能階保持不變。", facts: () => [['without', `${M.CAT.Ea} kJ/mol`], ["含 I⁻", `${M.CAT.EaCat} kJ/mol`]] },
  catDH: { text: "ΔH 由起點與終點的能階決定:催化劑不會改變它。", facts: () => [['ΔH', `${M.CAT.dH} kJ`]] },
};
