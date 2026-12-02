// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const p3 = x => x < 0.01 ? x.toFixed(4) : x.toFixed(3);
const O = M.ONE, F = M.FILL, PD = M.PD, W = M.WRONG, TT = M.TT, A = TT.A, B = TT.B;
const xb = String.raw`\bar{x}`;
const row = (vals, n = 1) => vals.map(v => `<td>${f(v, n)}</td>`).join('');
const FILL_ROWS = [M.FILLD.slice(0, 8), M.FILLD.slice(8)];
const nOut = M.COND_OUT.length;

export const PAGES = [
  {
    kicker: "第 7 章", title: "平均數的推論", sub: "μ 的 t 程序",
    body: `
      <p class="lede">樣本平均數是母體平均數的良好估計,但終究只是估計。平均數的推論告訴我們它有多好,而且只用樣本本身。</p>
      <p>這張圖是模擬,所以難得知道真相:母體平均數 <i>μ</i> = ${M.CAP.mu},標準差為 ${M.CAP.sigma}。一次又一次地抽取大小為 ${M.CAP.n} 的隨機樣本,並只靠每個樣本建立一個區間,<i>x̄</i> ± <i>t</i>*·<i>s</i>/√<i>n</i>。</p>
      <p>區間會隨著樣本而移動。這 ${M.CAP.reps} 個區間中有 ${M.CAP_HITS} 個涵蓋 <i>μ</i>;沒有涵蓋的那個以紅色表示。長期來看,有 ${M.CAP.C * 100}% 的區間會涵蓋它,這就是「95% 信心」的意思。</p>
      <p>本章內容:為什麼用 <i>t</i> 而不是 <i>z</i>(7.1);單一平均數的信賴區間與顯著性檢定(7.2–7.5),包括成對資料;兩個平均數之差的同類方法(7.6–7.9);以及如何選擇適當的方法(7.10)。</p>`,
    cam: { target: [ST.cap + 0.3, 0.1, 0], az: 0, el: 3, dist: 34 }, lit: 'intervals', look: {}, scene: 'cap',
    fig: "二十個樣本,二十個信賴區間",
  },
  {
    kicker: '7.1', title: "t 分布", sub: "我該擔心誤差嗎?",
    body: `
      <p class="lede">要把 <i>x̄</i> 標準化,我們需要 <i>σ</i>,但我們幾乎never知道它。用樣本的 <i>s</i> 取代它,得到的統計量比 <i>z</i> 變動更大:它服從 <b><i>t</i> 分布</b>。</p>
      <p>對隨機樣本而言,<i>x̄</i> 的平均數為 <i>μ</i>,標準差為 <i>σ</i>/√<i>n</i>。以 <i>s</i> 代替 <i>σ</i>,則 <i>x̄</i> 的<b>標準誤</b>為 <i>s</i>/√<i>n</i>,而且</p>
      <div class="eq">${tex(String.raw`t = \frac{${xb} - \mu}{s/\sqrt{n}}, \qquad df = n - 1`)}</div>
      <p><i>s</i> 也會隨樣本而變,而且在小樣本中常常偏小,所以 <i>t</i> 比 <i>z</i> 更常落在遠離 0 的地方。<i>t</i> 分布以 0 為中心,對稱,呈鐘形,尾部比標準常態分布<b>更厚</b>。它的<b>自由度</b>決定其形狀:隨著 <i>df</i> 增大,<i>s</i> 對 <i>σ</i> 的估計更準確,曲線也趨近常態分布。</p>
      <table class="data">
        <tr><th><i>df</i></th>${M.TTABLE.map(([d]) => `<td>${d}</td>`).join('')}<td>∞ (<i>z</i>)</td></tr>
        <tr><th>95% 的 <i>t</i>*</th>${M.TTABLE.map(([, t]) => `<td>${t.toFixed(3)}</td>`).join('')}<td>${M.Z95.toFixed(3)}</td></tr>
      </table>
      <p>圖中:當 <i>df</i> = 4 時,P(|<i>t</i>| > ${M.TD.beyond}) = ${M.tailBeyond(M.TD.beyond, 4).toFixed(3)},而 <i>z</i> 為 ${M.normBeyond(M.TD.beyond).toFixed(3)}。若在小樣本中使用 <i>z</i>* = ${M.Z95.toFixed(2)},區間會太窄:它們涵蓋 <i>μ</i> 的頻率低於宣稱的水準。<i>t</i>* 修正了這一點。</p>
      <p><b>錯誤永遠可能發生。</b>區間可能沒有涵蓋 <i>μ</i>;檢定可能拒絕為真的虛無假設(型 I 錯誤),或未能拒絕為假的虛無假設(型 II 錯誤)。這些方法能告訴我們發生的頻率,卻不能告訴我們這一次有沒有發生。</p>`,
    cam: { target: [ST.tdist, 0.1, 0], az: 0, el: 3, dist: 34 }, lit: 'tails', look: {}, scene: 'tdist',
    fig: "尾部比常態分布更厚",
  },
  {
    kicker: '7.2', title: "μ 的信賴區間", sub: "統計量 ± (臨界值)(標準誤)",
    body: `      <p class="lede"><b>單一樣本 <i>t</i> 信賴區間</b>利用一組隨機樣本來估計母體平均數 <i>μ</i>。</p>
      <p>一台咖啡機設定每杯倒出 ${F.mu0} mL。隨機抽取 ${F.n} 杯,容量如下(mL):</p>
      <table class="data">${FILL_ROWS.map(r => `<tr>${row(r)}</tr>`).join('')}</table>
      <p><i>x̄</i> = ${f(O.xbar)} mL,<i>s</i> = ${f(O.s)} mL。自由度 <i>df</i> = ${O.df},95% 信心水準下的 <i>t</i>* = ${O.ts.toFixed(3)}。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}${xb} \pm t^*\frac{s}{\sqrt{n}} &= ${f(O.xbar)} \pm ${O.ts.toFixed(3)}\cdot\frac{${f(O.s)}}{\sqrt{${F.n}}} \\ &= ${f(O.xbar)} \pm ${f(O.me)} \\ &= (${f(O.lo)},\ ${f(O.hi)})\ \text{mL}\end{aligned}`)}</div>
      <p>圖中藍色球是 <i>x̄</i>,深色桿向左右各延伸一個標準誤,紅色桿代表整個區間:向左右各延伸 <i>t</i>* 個標準誤。</p>
      <p><b>用情境解釋:</b>我們有 95% 的信心,從 ${f(O.lo)} 到 ${f(O.hi)} mL 的區間涵蓋了這台機器所倒出所有杯子的真實平均容量。</p>
      <p><b>誤差界限</b> <i>t</i>*·<i>s</i>/√<i>n</i> 會隨信心水準增加而變大(90%:±${f(M.ONE90.me)};99%:±${f(M.ONE99.me)}),並隨 <i>n</i> 增加而按 1/√<i>n</i> 縮小:樣本數變為四倍,誤差界限減半。</p>`,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'ci1', look: {}, scene: 'one',
    fig: "x̄ ± t* 個標準誤",
  },
  {
    kicker: '7.2', title: "檢查條件", sub: "隨機、10% 條件,以及常態或大樣本",
    body: `      <p class="lede">只有在三個條件都成立時,<i>t</i> 區間或檢定才可信。計算之前,先用情境逐一說明每個條件。</p>
      <p><b>隨機。</b>資料來自隨機抽樣或隨機分派實驗。</p>
      <p><b>10%。</b>不放回抽樣時,<i>n</i> ≤ 母體的 10%,這樣各觀測值才接近獨立。</p>
      <p><b>常態/大樣本。</b>母體近似常態,或 <i>n</i> ≥ 30。若 <i>n</i> < 30 且母體形狀未知,就畫出樣本圖:不能有明顯偏態,也不能有離群值。</p>
      <p>圖中在同一刻度上有三組樣本。</p>
      <table class="data">
        <tr><th></th><th><i>n</i></th><th>樣本</th><th>常態/大樣本?</th></tr>
        <tr><td>A</td><td>${M.COND.A.length}</td><td>大致對稱,無離群值</td><td>是</td></tr>
        <tr><td>B</td><td>${M.COND.B.length}</td><td>強烈右偏,有 ${nOut} 個離群值</td><td>否</td></tr>
        <tr><td>C</td><td>${M.COND.C.length}</td><td>右偏</td><td>是,<i>n</i> ≥ 30</td></tr>
      </table>
      <p>在 B 中,<i>Q</i><sub>1</sub> = ${f(M.COND_5.q1)},<i>Q</i><sub>3</sub> = ${f(M.COND_5.q3)},所以任何高於 ${f(M.COND_5.q3)} + 1.5(${f(M.COND_F.iqr)}) = ${f(M.COND_F.hi)} 的值都是離群值:${M.COND_OUT.map(v => f(v, 1)).join(', ')} 就是。只有 ${M.COND.B.length} 個數值時,<i>x̄</i> 和 <i>s</i> 會被它拉動,<i>t</i> 程序就不安全。C 也是偏態,但有 ${M.COND.C.length} 個數值,中央極限定理使 <i>x̄</i> 的抽樣分布接近常態。</p>
      <p>就咖啡杯而言,${F.n} < 30,但點圖顯示沒有明顯偏態或離群值,所以 7.2 的區間成立。</p>`,
    cam: { target: [ST.cond, 0.5, 0], az: 0, el: 3, dist: 32 }, lit: 'skewed', look: {}, scene: 'cond',
    fig: "哪個樣本適用 t?",
  },
  {
    kicker: '7.3', title: "用區間來說明論點", sub: "μ 的合理數值",
    body: `      <p class="lede">信賴區間給出 <i>μ</i> 的合理數值。落在區間外的宣稱值不合理;落在區間內的值雖然合理,但未被證明。</p>
      <p>機器製造商宣稱平均每杯倒出 ${F.mu0} mL。95% 區間 ${f(O.lo)} 到 ${f(O.hi)} mL 不包含 ${F.mu0}(藍線)。所有合理的值都低於它:此區間提供了有說服力的證據,顯示這台機器平均倒出的量少於 ${F.mu0} mL。</p>
      <p>在 99% 信心水準下,區間是 ${f(M.ONE99.lo)} 到 ${f(M.ONE99.hi)} mL。它確實包含 ${F.mu0},所以在這個水準下該宣稱是合理的。信心愈高,區間愈寬,被排除的值也愈少。</p>
      <p><b>「95% 有信心」的意思。</b>此方法在所有可能的隨機樣本中,有 95% 會涵蓋 <i>μ</i>,就像開頭那張圖所示。這一個區間要嘛涵蓋 <i>μ</i>,要嘛沒有;我們不知道是哪一種。</p>
      <p><b>常見錯誤。</b></p>
      <ul>
        <li>「<i>μ</i> 介於 ${f(O.lo)} 和 ${f(O.hi)} 之間的機率是 95%。」不對:<i>μ</i> 是固定的;機率屬於方法。</li>
        <li>「95% 的杯子容量介於 ${f(O.lo)} 和 ${f(O.hi)} mL 之間。」不對:區間針對的是<i>平均數</i>,不是單一杯子,單一杯子的變異大得多。</li>
        <li>「250 在 99% 區間內,所以平均數就是 250。」不對:它只是許多合理值中的一個。</li>
      </ul>`,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'mu0', look: {}, scene: 'one',
    fig: "250 是合理的平均數嗎?",
  },
  {
    kicker: '7.4', title: "建立 μ 的檢定", sub: "關於母體平均數的假設",
    body: `      <p class="lede"><b>單一樣本 <i>t</i> 檢定</b>探討樣本是否提供有說服力的證據,來反對母體平均數的宣稱值 <i>μ</i><sub>0</sub>。</p>
      <p>品管人員檢查機器是否偏離目標,不論偏高或偏低:</p>
      <div class="eq">${tex(String.raw`H_0\!: \mu = ${F.mu0} \qquad H_a\!: \mu \ne ${F.mu0}`)}</div>
      <p>其中 <i>μ</i> 是這台機器所倒出所有杯子的真實平均容量(mL)。假設針對的是母數 <i>μ</i>,絕不是 <i>x̄</i>,而且要在看資料之前先決定。如果只在意倒不滿,<i>H</i><sub>a</sub>: <i>μ</i> < ${F.mu0} 就是單尾。</p>
      <p>顯著水準 <i>α</i> = 0.05 也要事先決定:它是犯第一型錯誤的機率,也就是在 <i>H</i><sub>0</sub> 為真時拒絕它。</p>
      <p>條件與區間相同:隨機樣本;${F.n} 杯少於所倒出所有杯子的 10%;樣本沒有明顯偏態或離群值,因為 ${F.n} < 30。</p>
      <p>這個檢定要回答的問題:樣本平均數 ${f(O.xbar)} mL(藍色)低於 ${F.mu0}。以標準誤計算,它低得夠多,使得單靠機遇不太可能解釋嗎?</p>`,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'xbar1', look: {}, scene: 'one',
    fig: "x̄ 與 250 相差多遠?",
  },
  {
    kicker: '7.5', title: "進行 μ 的檢定", sub: "t 統計量與其 p 值",
    body: `      <p class="lede">檢定統計量計算 <i>x̄</i> 與 <i>μ</i><sub>0</sub> 相差幾個標準誤。<b>p 值</b>是在 <i>H</i><sub>0</sub> 為真時,出現至少同樣極端結果的機率。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${xb} - \mu_0}{s/\sqrt{n}} = \frac{${f(O.xbar)} - ${F.mu0}}{${f(O.s)}/\sqrt{${F.n}}} \\ &= ${f(M.T1)}, \quad df = ${O.df}\end{aligned}`)}</div>
      <p>對於 <i>H</i><sub>a</sub>: <i>μ</i> ≠ ${F.mu0},兩側尾部都要算(紅色):p 值 = 2P(<i>t</i> ≤ ${f(M.T1)}) = ${p3(M.P1)}。</p>
      <p><b>用情境下結論。</b>因為 ${p3(M.P1)} < <i>α</i> = 0.05,所以我們拒絕 <i>H</i><sub>0</sub>。有說服力的證據顯示,這台機器所倒出所有杯子的真實平均容量不是 ${F.mu0} mL。</p>
      <p><b>解釋 p 值:</b>假設真實平均數是 ${F.mu0} mL,在 ${F.n} 杯的隨機樣本中,單靠機遇得到與 ${F.mu0} 相差至少 ${f(O.xbar)} mL(任一方向)的樣本平均數,其機率為 ${p3(M.P1)}。</p>
      <p>此檢定與 7.3 的 95% 區間一致,該區間排除了 ${F.mu0}:<i>α</i> = 0.05 的雙尾檢定,恰好會拒絕 95% 區間所排除的值。在 <i>α</i> = 0.01 時,我們不會拒絕,因為 ${F.mu0} 落在 99% 區間內。</p>
      <p>未能拒絕絕不表示 <i>H</i><sub>0</sub> 為真;它只說明證據不夠有說服力。</p>`,
    cam: { target: [ST.one + 5.5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'pval1', look: {}, scene: 'one',
    fig: "p 值:雙尾",
  },
  {
    kicker: '7.5', title: "成對資料", sub: "一組差值樣本",
    body: `      <p class="lede">當每個個體被測量兩次,或個體成對配對時,要分析<b>差值</b>:它們是一組樣本,可以使用單一樣本 <i>t</i> 程序。</p>
      <p>隨機選出 ${M.PAIR.n} 名學生,在一個短期課程前後各做一次閱讀速度測驗(每分鐘字數)。圖中每位學生是一根桿,連接前測(灰色)與後測(黑色)。桿會滑動到從 0 開始,長度即差值 <i>d</i> = 後測 − 前測:</p>
      <table class="data">
        <tr><th>前測</th>${M.BEFORE.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><th>後測</th>${M.AFTER.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><th><i>d</i></th>${M.DIFF.map(v => `<td>${f(v, 0)}</td>`).join('')}</tr>
      </table>
      <p><i>x̄</i><sub><i>d</i></sub> = ${f(PD.xbar)},<i>s</i><sub><i>d</i></sub> = ${f(PD.s)}。檢定 <i>H</i><sub>0</sub>: <i>μ</i><sub><i>d</i></sub> = 0 對 <i>H</i><sub>a</sub>: <i>μ</i><sub><i>d</i></sub> > 0,其中 <i>μ</i><sub><i>d</i></sub> 是像這樣的學生的真實平均進步量。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${xb}_d - 0}{s_d/\sqrt{n}} = \frac{${f(PD.xbar)}}{${f(PD.s)}/\sqrt{${PD.n}}} \\ &= ${f(M.T_PAIR)}, \quad df = ${PD.df}\end{aligned}`)}</div>
      <p>p 值 = ${p3(M.P_PAIR)}:有說服力的證據顯示該課程提高了平均閱讀速度。<i>μ</i><sub><i>d</i></sub> 的 95% 區間是每分鐘 ${f(PD.lo)} 到 ${f(PD.hi)} 字(紅色)。</p>
      <p>條件要對差值檢查:隨機樣本,${PD.n} < 所有此類學生的 10%,而且因為 ${PD.n} < 30,差值的點圖不能有明顯偏態或離群值。</p>`,
    cam: { target: [ST.paired - 0.3, 0.7, 0], az: 0, el: 3, dist: 48 }, lit: 'diffs', look: {}, scene: 'paired',
    fig: "成對資料化為差值",
  },
  {
    kicker: '7.6', title: "μ₁ − μ₂ 的信賴區間", sub: "兩個獨立樣本",
    body: `      <p class="lede">要比較兩個母體(或兩種處理)的平均數,使用 <i>μ</i><sub>1</sub> − <i>μ</i><sub>2</sub> 的<b>雙樣本 <i>t</i> 信賴區間</b>。</p>
      <p>一位評測者用同一支手電筒,對兩個品牌的電池各做隨機抽樣測試(照明時數):</p>
      <table class="data">
        <tr><th></th><th><i>n</i></th><th><i>x̄</i>(h)</th><th><i>s</i>(h)</th></tr>
        <tr><td>品牌 A</td><td>${A.n}</td><td>${f(A.xbar)}</td><td>${f(A.s)}</td></tr>
        <tr><td>品牌 B</td><td>${B.n}</td><td>${f(B.xbar)}</td><td>${f(B.s)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}SE &= \sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}} \\ &= \sqrt{\frac{${f(A.s)}^2}{${A.n}} + \frac{${f(B.s)}^2}{${B.n}}} = ${TT.se.toFixed(3)} \\[4pt] &(${xb}_1 - ${xb}_2) \pm t^*\,SE \\ &= ${f(TT.d)} \pm ${TT.ts.toFixed(3)}(${TT.se.toFixed(3)}) \\ &= (${f(TT.lo)},\ ${f(TT.hi)})\ \text{h}\end{aligned}`)}</div>
      <p><b>自由度。</b>使用科技工具的公式,此處得到 <i>df</i> = ${TT.df.toFixed(1)},所以 <i>t</i>* = ${TT.ts.toFixed(3)}。若不用該公式,保守的做法是取較小的 <i>n</i> − 1 = ${TT.dfc},<i>t</i>* = ${TT.tsc.toFixed(3)}:區間稍寬,為(${f(M.CI_C[0])}, ${f(M.CI_C[1])})。要說明你用的是哪一種。</p>
      <p><b>條件:</b>兩組獨立的隨機樣本(或由隨機分派形成的兩組);每個 <i>n</i> ≤ 其母體的 10%;每個 <i>n</i> ≥ 30,或兩組樣本都沒有明顯偏態或離群值。</p>
      <p><b>解釋:</b>我們有 95% 的信心,從 ${f(TT.lo)} 到 ${f(TT.hi)} 小時的區間涵蓋了電池壽命平均數的真實差異(品牌 A 減品牌 B)。</p>`,
    cam: { target: [ST.two - 4, 0.6, 0], az: 0, el: 3, dist: 31 }, lit: 'diffCI', look: {}, scene: 'two',
    fig: "兩個樣本,一個差",
  },
  {
    kicker: '7.7', title: "用區間說明關於 μ₁ − μ₂ 的論點", sub: "0 落在哪裡?",
    body: `
      <p class="lede">對於平均數差,要找的值通常是 0:表示沒有差異。如果 0 不在區間內,這個區間就提供了有說服力的證據,顯示兩者有差異。</p>
      <p><b>論點 1:A 牌電池的平均壽命較長。</b>從 ${f(TT.lo)} 到 ${f(TT.hi)} 小時之間的每個值都是正的,所以 0 不是可信的值:有說服力的證據顯示 <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> > 0,也就是 A 牌電池的平均壽命較長。</p>
      <p><b>論點 2:A 牌電池的平均壽命至少多 ${M.TWO.claim} 小時。</b>${M.TWO.claim} 在區間內,所以是可信的值,但遠低於它的值也一樣可信,低至 ${f(TT.lo)}。這個區間並未提供有說服力的證據支持這個論點(也沒有反對它)。</p>
      <p>要依照相減的順序來判讀正負號。A − B 從 ${f(TT.lo)} 到 ${f(TT.hi)},與 B − A 從 ${f(-TT.hi)} 到 ${f(-TT.lo)} 是同一個說法。</p>
      <p>這個結論談的是被抽樣母體的平均數。如果資料來自隨機化實驗,結論也會涉及因果關係;如果來自隨機抽樣,則不會。</p>`,
    cam: { target: [ST.two - 4, -0.8, 0], az: 0, el: 3, dist: 27 }, lit: 'claims2', look: {}, scene: 'two',
    fig: "0 不在區間內;2 在區間內",
  },
  {
    kicker: '7.8', title: "建立 μ₁ − μ₂ 的檢定", sub: "成對還是雙樣本?",
    body: `
      <p class="lede">先判斷資料是如何產生的。每個個體有兩次測量,或是配對資料,要對差值做<b>成對 <i>t</i> 檢定</b>;兩個獨立組別則要做<b>雙樣本 <i>t</i> 檢定</b>。</p>
      <p>對於兩個獨立組別:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&H_0\!: \mu_1 - \mu_2 = 0 \\ &H_a\!: \mu_1 - \mu_2 > 0,\ < 0 \text{ or } \ne 0\end{aligned}`)}</div>
      <p>要在情境中定義 <i>μ</i><sub>1</sub> 和 <i>μ</i><sub>2</sub>,並說明是哪一個減去哪一個。對於配對資料,參數是單一的平均差 <i>μ</i><sub><i>d</i></sub>。</p>
      <p><b>為什麼重要。</b>7.5 的閱讀速度,若被錯誤地當成兩個獨立樣本:</p>
      <table class="data">
        <tr><th></th><th><i>SE</i></th><th><i>t</i></th><th>p 值</th></tr>
        <tr><td>成對(正確)</td><td>${f(PD.se)}</td><td>${f(M.T_PAIR)}</td><td>${p3(M.P_PAIR)}</td></tr>
        <tr><td>雙樣本(錯誤)</td><td>${f(W.se)}</td><td>${f(M.T_WRONG)}</td><td>${p3(M.P_WRONG)}</td></tr>
      </table>
      <p>平均數相同,差值也相同,都是 ${f(W.d)}。但學生彼此之間的差異(<i>s</i> ≈ ${f(W.B.s, 0)} 字/分鐘)遠大於任何一位學生自己的變化(<i>s</i><sub><i>d</i></sub> = ${f(PD.s)})。雙樣本分析把學生之間的所有差異都當成雜訊;配對則能消除它。圖中藍色區間是錯誤的分析,紅色是正確的。</p>
      <p>雙樣本程序還要求各組彼此獨立,而同一位學生的前後分數並不獨立。</p>`,
    cam: { target: [ST.paired - 0.3, 0.7, 0], az: 0, el: 3, dist: 48 }, lit: 'twoCI', look: {}, scene: 'paired',
    fig: "相同的資料,兩種分析",
  },
  {
    kicker: '7.9', title: "進行 μ₁ − μ₂ 的檢定", sub: "雙樣本 t 檢定",
    body: `
      <p class="lede">檢定統計量是樣本平均數的差,減去它在 <i>H</i><sub>0</sub> 下的值,再以標準誤為單位來計算。</p>
      <p>7.6 的評論者事先就想知道 A 牌電池是否壽命較長。<i>H</i><sub>0</sub>:<i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> = 0,<i>H</i><sub>a</sub>:<i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> > 0,其中每個 <i>μ</i> 是該品牌電池在這支手電筒中的真實平均壽命,顯著水準 <i>α</i> = 0.05。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{(${xb}_A - ${xb}_B) - 0}{\sqrt{\dfrac{s_A^2}{n_A} + \dfrac{s_B^2}{n_B}}} \\ &= \frac{${f(A.xbar)} - ${f(B.xbar)}}{${TT.se.toFixed(3)}} = ${f(M.T2)}\end{aligned}`)}</div>
      <p>以 <i>df</i> = ${TT.df.toFixed(1)}(使用科技工具)計算,p 值為 P(<i>t</i> ≥ ${f(M.T2)}) = ${p3(M.P2)},即紅色尾部(在角落放大);若用保守的 <i>df</i> = ${TT.dfc},則為 ${p3(M.P2C)}。兩種算法都小於 0.05。</p>
      <p><b>結論:</b>拒絕 <i>H</i><sub>0</sub>。有說服力的證據顯示,在這支手電筒中,A 牌電池的平均壽命比 B 牌長。</p>
      <p>不要合併兩個標準差:AP 課程使用上面的未合併標準誤。也不要分別做兩個單樣本檢定再比較:問題是關於差值,所以程序也必須針對差值。</p>`,
    cam: { target: [ST.two + 7, 0.6, 0], az: 0, el: 3, dist: 28 }, lit: 'pval2', look: {}, scene: 'two',
    fig: "A 的壽命比較長嗎?",
  },
  {
    kicker: '7.10', title: "選擇適當的程序", sub: "選擇、執行與表達",
    body: `
      <p class="lede">大部分的功夫在於選擇。依序問:是什麼參數、有幾個樣本、要估計還是檢定?</p>
      <p><b>平均數還是比例?</b>量化資料(每個個體有一個測量值)對應平均數 <i>μ</i> 與 <i>t</i>。類別資料(是或否)對應比例 <i>p</i> 與 <i>z</i>(第 6 章)。平均數使用 <i>t</i>,是因為 <i>σ</i> 是以 <i>s</i> 來估計的。</p>
      <p><b>單樣本、成對,還是雙樣本?</b>配對資料是由差值構成的一個樣本。兩個獨立樣本或兩個處理組,則使用雙樣本程序。</p>
      <p><b>區間還是檢定?</b>「估計」或「多少」要用區間;「是否有說服力的證據」要用檢定。</p>
      <table class="data">
        <tr><th>程序</th><th>標準誤</th><th><i>df</i></th></tr>
        <tr><td>單樣本 <i>t</i></td><td><i>s</i>/√<i>n</i></td><td><i>n</i> − 1</td></tr>
        <tr><td>成對 <i>t</i></td><td><i>s</i><sub><i>d</i></sub>/√<i>n</i></td><td><i>n</i> − 1(配對數)</td></tr>
        <tr><td>雙樣本 <i>t</i></td><td>√(<i>s</i><sub>1</sub><sup>2</sup>/<i>n</i><sub>1</sub> + <i>s</i><sub>2</sub><sup>2</sup>/<i>n</i><sub>2</sub>)</td><td>用科技工具,或取較小的 <i>n</i> − 1</td></tr>
      </table>
      <p><b>接著表達</b>,分四步:<b>陳述</b>:在情境中說明參數與假設(或信賴水準);<b>計畫</b>:指出所用程序,並檢查隨機性、10% 條件與常態/大樣本條件;<b>執行</b>:算出統計量、<i>df</i> 與 p 值或區間;<b>結論</b>:在情境中說明,連結到 <i>α</i>,且不要超出研究設計所能支持的範圍。</p>`,
    cam: { target: [ST.choose + 0.6, 1.6, 0], az: 0, el: 3, dist: 45 }, lit: 'path', look: {}, scene: 'choose',
    fig: "該用哪個程序?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cap = s => M.capAt(M.clk(s, 'cap'));
const df = s => M.dfAt(M.clk(s, 'tdist'));
export const PLATES = {
  pop: { text: `母體,只有在模擬中才知道:常態分布,平均數 ${M.CAP.mu},標準差 ${M.CAP.sigma}。在現實中,這正是我們看不到的。`, facts: () => [['μ', `${M.CAP.mu}`], ['σ', `${M.CAP.sigma}`]] },
  sample0: { text: `從母體中隨機抽出 ${M.CAP.n} 個的樣本,以及它的平均數 x̄(藍色)。每個新樣本都有不同的 x̄ 和不同的 s。`,
    facts: s => { const a = cap(s), c = M.CAPS[Math.min(a.k, M.CAP.reps - 1)]; return [['sample', `${Math.min(a.k, M.CAP.reps - 1) + 1}`], ['x̄', f(c.xbar)], ['s', f(c.s)]]; } },
  intervals: { text: `每個樣本一個 95% t 區間,x̄ ± t*·s/√n,其中 t* = ${M.CAPS[0].ts.toFixed(3)}(df = ${M.CAP.n - 1})。黑色的涵蓋 μ,紅色的沒有。抽樣很多次之後,95% 的區間會涵蓋它。`,
    facts: s => { const a = cap(s), hit = M.CAPS.slice(0, a.done).filter(c => c.hit).length; return [['intervals', `${a.done}`], ["涵蓋 μ", `${hit}`], ['miss', `${a.done - hit}`]]; } },
  mu: { text: "母體平均數 μ,是每個區間都想涵蓋的參數。它不會動;會動的是區間。", facts: () => [['μ', `${M.CAP.mu}`]] },
  normal: { text: "標準常態曲線:當 σ 已知時,z = (x̄ − μ)/(σ/√n) 的分布。", facts: () => [['P(|z| > 2)', M.normBeyond(2).toFixed(3)], ["z*(95%)", M.Z95.toFixed(3)]] },
  tcurve: { text: "目前自由度下的 t 分布:中心在 0、左右對稱,尾部比常態分布厚。隨著 df 增大,它會愈來愈接近常態分布。",
    facts: s => { const d = df(s); return [['df', d < 10 ? d.toFixed(1) : d.toFixed(0)], ['P(|t| > 2)', M.tailBeyond(2, d).toFixed(3)]]; } },
  tails: { text: "最外側的 5%:在 ±t* 之外。自由度很小時,t* 離中心很遠;隨著 df 增大,它會愈來愈接近 z* = 1.96。",
    facts: s => { const d = df(s); return [['df', d < 10 ? d.toFixed(1) : d.toFixed(0)], ["t*(95%)", M.tStarOf(d).toFixed(3)], ['z*', M.Z95.toFixed(3)]]; } },
  symm: { text: `樣本 A:${M.COND.A.length} 個值,大致對稱,沒有離群值。雖然很小,但可以放心使用 t 程序。`, facts: () => [['n', `${M.COND.A.length}`], ['Normal/Large', 'met']] },
  skewed: { text: `樣本 B:只有 ${M.COND.B.length} 個值,明顯右偏,且有一個離群值(紅色)超出 Q₃ + 1.5·IQR。常態/大樣本條件不成立:不要使用 t。`,
    facts: () => [["Q₁、Q₃", `${f(M.COND_5.q1)}, ${f(M.COND_5.q3)}`], ["上圍籬", f(M.COND_F.hi)], ['outlier', M.COND_OUT.map(v => f(v, 1)).join(', ')]] },
  large: { text: `樣本 C:同樣右偏,但 n = ${M.COND.C.length} ≥ 30,所以 x̄ 的抽樣分布接近常態(中央極限定理)。`, facts: () => [['n', `${M.COND.C.length}`], ['Normal/Large', 'met']] },
  sample1: { text: `隨機選出機器倒出的 ${F.n} 杯:容量(單位 mL)。`, facts: () => [['n', `${F.n}`], ['x̄', `${f(O.xbar)} mL`], ['s', `${f(O.s)} mL`]] },
  xbar1: { text: "樣本平均數 x̄:μ 的點估計,也是區間的中心。", facts: () => [['x̄', `${f(O.xbar)} mL`], ["SE = s/√n", `${O.se.toFixed(3)} mL`], ["x̄ − 250", `${f(O.xbar - F.mu0)} mL`]] },
  ci1: { text: `95% 區間:x̄ ± t*·SE。深色的棒向兩側各延伸 1 個 SE;紅色的棒向兩側各延伸 t* = ${O.ts.toFixed(3)} 個 SE。`, facts: () => [['SE', `${O.se.toFixed(3)} mL`], ['t*', O.ts.toFixed(3)], ['margin', `${f(O.me)} mL`], ['interval', `${f(O.lo)} to ${f(O.hi)}`]] },
  mu0: { text: `宣稱的平均數 ${F.mu0} mL。它落在 95% 區間之外,所以不是 μ 的可信值。`, facts: () => [['μ₀', `${F.mu0} mL`], ["95% 信賴區間", `${f(O.lo)} to ${f(O.hi)}`], ["99% 信賴區間", `${f(M.ONE99.lo)} to ${f(M.ONE99.hi)}`]] },
  tcurve1: { text: `df = ${O.df} 的 t 分布:如果 μ 真的是 ${F.mu0},t = (x̄ − ${F.mu0})/SE 在不同樣本之間會如何變動。`, facts: () => [['df', `${O.df}`]] },
  pval1: { text: "這個樣本的 t 所在的位置,以及 p 值:因為 Hₐ 是雙尾的,所以是它外側兩個尾部的面積。", facts: () => [['t', f(M.T1)], ['p-value', p3(M.P1)], ['α', '0.05']] },
  pairs: { text: "每根棒代表一位學生:前測(灰色)與後測(黑色)。學生彼此差異很大;每個人自己的變化很小。", facts: () => [['students', `${PD.n}`], ["之前的標準差", f(W.B.s)], ["之後的標準差", f(W.A.s)]] },
  diffs: { text: "同樣的棒,各自平移到從 0 開始:它的長度就是該學生的差值,即後測 − 前測。這些差值就是要分析的那一個樣本。", facts: () => [['x̄_d', f(PD.xbar)], ['s_d', f(PD.s)], ['t', f(M.T_PAIR)], ['p-value', p3(M.P_PAIR)]] },
  pairedCI: { text: "平均差 μ_d 的成對 95% 區間。0 遠在區間之外。", facts: () => [['interval', `${f(PD.lo)} to ${f(PD.hi)}`], ['SE', f(PD.se)]] },
  twoCI: { text: "錯誤的分析:把同樣的資料當成兩個獨立樣本。它的標準誤包含了學生之間的所有差異,所以區間很寬,而且包含 0。", facts: () => [['interval', `${f(W.lo)} to ${f(W.hi)}`], ['SE', f(W.se)], ['p-value', p3(M.P_WRONG)]] },
  brandA: { text: `${A.n} 顆 A 牌電池的壽命,以及它們的平均數(藍色棒)。`, facts: () => [['n', `${A.n}`], ['x̄', `${f(A.xbar)} h`], ['s', `${f(A.s)} h`]] },
  brandB: { text: `${B.n} 顆 B 牌電池的壽命,以及它們的平均數(藍色棒)。`, facts: () => [['n', `${B.n}`], ['x̄', `${f(B.xbar)} h`], ['s', `${f(B.s)} h`]] },
  diffCI: { text: "μ_A − μ_B 的 95% 雙樣本 t 區間:樣本平均數的差 ± t*·SE。", facts: () => [["x̄_A − x̄_B", `${f(TT.d)} h`], ['SE', TT.se.toFixed(3)], ['df', TT.df.toFixed(1)], ['interval', `${f(TT.lo)} to ${f(TT.hi)}`]] },
  claims2: { text: `以區間檢視兩個論點:0(沒有差異)在區間之外,所以不可信;${M.TWO.claim} 小時在區間之內,所以可信,但並未獲得證實。`, facts: () => [['0', 'outside'], [`${M.TWO.claim} h`, 'inside']] },
  tcurve2: { text: `df = ${TT.df.toFixed(1)} 的 t 分布,由雙樣本公式求得。`, facts: () => [['df', TT.df.toFixed(1)], ["保守自由度", `${TT.dfc}`]] },
  pval2: { text: "雙樣本 t 所在的位置,以及 p 值:因為 Hₐ 是 μ_A − μ_B > 0,所以是它上方的面積。", facts: () => [['t', f(M.T2)], ['p-value', p3(M.P2)], ["自由度 df = " + TT.dfc, p3(M.P2C)]] },
  tree: { text: "用來選擇程序的問題:是什麼類型的資料(也就決定了參數),然後是資料如何產生。", facts: () => [['quantitative', "平均數,t"], ['categorical', "比例,z"]] },
  path: { text: "這個例子在這些問題中走過的路徑,最後得到它的程序。", facts: s => { const { k } = M.chooseAt(M.clk(s, 'choose')); return [['example', M.CHOOSE.ex[k][0]], ['procedure', M.NODE[M.CHOOSE.ex[k][1][2]]]]; } },
};
