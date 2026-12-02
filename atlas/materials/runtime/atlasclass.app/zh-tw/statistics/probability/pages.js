// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, GB } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const HT = seq => seq.map(v => v ? 'H' : 'T').join('');
const G = M.GAL, D = M.CARS, W = M.WHEEL, T = M.TXT, TS = M.TEST, P = M.PRIZE, FT = M.FT;
const MID = [4, 5, 6], P_MID = MID.reduce((s, k) => s + M.PMF[k], 0), N_MID = MID.reduce((s, k) => s + M.COUNTS[k], 0);
const L10 = M.LLN_AT;
const S4 = M.SIM4_TRIALS.slice(0, M.SIM4.show);

export const PAGES = [
  {
    kicker: "第 4 章", title: "機率與隨機變數", sub: "機率,數一數",
    body: `
      <p class="lede">機率無法逐一預測個別事件,但在長期下卻可以預測。機率就是研究這種長期規律的數學。</p>
      <p>在圖中,每顆球會穿過 ${G.n} 排釘子。在每根釘子處,球向左或向右的機會均等,所以沒有人能說出下一顆球會落在哪裡。</p>
      <p>然而 ${G.balls} 顆球堆成的形狀卻可以預測。紅色標記是每一格的期望高度,在任何球落下之前就已算出。中間三格應該裝有 ${f(100 * P_MID, 1)}% 的球;實際上 ${G.balls} 顆中有 ${N_MID} 顆,也就是 ${f(100 * N_MID / G.balls, 1)}%。</p>
      <p>本章要問:一個規律何時只是偶然?如何以模擬來估計機率?並建立組合機率的規則:餘事件、「或」、「且」、條件機率與獨立性。接著把結果轉換成數字。<b>隨機變數</b>有一個具平均數與標準差的分布,而這些量會以固定的方式組合。有兩種分布會一再出現:<b>二項分布</b>(圖中的高爾頓板)與<b>幾何分布</b>。</p>`,
    cam: { target: [GB.cx, 3.0, 0], az: -7, el: 6, dist: 37 }, lit: 'balls', look: {}, scene: 'galton',
    fig: "高爾頓板",
  },
  {
    kicker: '4.1', title: "隨機與非隨機的規律", sub: "只是巧合嗎?",
    body: `
      <p class="lede"><b>隨機過程</b>會依機率產生結果。連續出現同一結果和聚集成群,都是它會產生的現象,所以隨機資料中的規律不一定代表什麼。</p>
      <p>圖中有一個格子是公平硬幣擲 ${M.RUNS.n} 次的結果,另一個則是由人刻意寫成看起來很隨機的樣子。人會避免連續出現相同結果,這反而露出破綻:</p>
      ${tbl(['', "真實投擲", "人為編造"], [['heads', M.HEADS_REAL, M.HEADS_INV], ["正反面轉換次數 H ↔ T", M.REAL_SW, M.INV_SW], ["最長連續次數", M.REAL_RUN.len, M.INV_RUN.len]])}
      <p>公平硬幣每擲一次,下一次與前一次不同的機率是 1/2,所以典型情況下約有 ${(M.RUNS.n - 1) / 2} 次轉換。人為編造的序列轉換了 ${M.INV_SW} 次;真正的序列轉換了 ${M.REAL_SW} 次。</p>
      <p><b>光靠機率,這種情況有多常出現?</b>在 ${M.RUNS.sims.toLocaleString('en-US')} 組模擬中,每組擲公平硬幣 ${M.RUNS.n} 次(長條圖),有 ${f(100 * M.P_GE5, 0)}% 出現了連續 5 次或以上的情形。最長連續次數小於或等於 ${M.INV_RUN.len} 的只有 ${f(100 * M.P_LE_INV, 1)}%。連續 ${M.REAL_RUN.len} 次反面是很平常的。反而是人為編造的序列比較不尋常。</p>
      <p>所以籃球員的連續命中,或某個城鎮出現的一群疾病病例,本身並不能證明什麼。要先問:純粹靠隨機機率,出現這樣的規律有多常見?這個問題會貫穿本課程的其餘部分。</p>
    `,
    cam: { target: [ST.runs - 0.3, 3.6, 0], az: 0, el: 3, dist: 44 }, lit: 'longest', look: {}, scene: 'runs',
    fig: "哪一個是隨機的?",
  },
  {
    kicker: '4.2', title: "用模擬估計機率", sub: "長期相對頻率",
    body: `
      <p class="lede">某個結果的<b>機率</b>,是在非常長的一連串重複試驗中,該結果出現的比例。</p>
      <p><b>大數法則。</b>隨機過程重複的次數越來越多時,某個結果的相對頻率會越來越接近它的機率。圖中第 1 次試驗在前 ${L10[0].n} 次擲出中有 ${L10[0].sixes} 個六點(${f(L10[0].prop, 3)}),在 ${L10[1].n} 次中有 ${L10[1].sixes} 個(${f(L10[1].prop, 3)}),在 ${L10[2].n} 次中有 ${L10[2].sixes} 個(${f(L10[2].prop, 3)})。每一次試驗一開始都會起伏不定,最後穩定在 1/6 ≈ ${f(1 / 6, 3)} 附近。</p>
      <p>這個說法只適用於長期。骰子沒有記憶:連續沒擲出六點之後,下一次擲出六點的機率並不會比較高。早期的偏差不會被補回來,而是被後面大量的擲出稀釋掉了。</p>
      <p><b>模擬</b>是用模仿隨機過程的方式來估計機率:</p>
      <p>1. 說明如何用隨機數模擬一次試驗。2. 說明要記錄什麼。3. 進行許多次試驗。4. 以相對頻率作為估計值。</p>
      <p><b>例題。</b>擲一顆骰子四次,至少出現一次六點的機率是多少?一次試驗:取四個 1 到 6 的隨機整數,每個代表一次擲出。記錄其中是否有 6。前 ${M.SIM4.show} 次試驗:</p>
      ${tbl(['trial', ...S4.map((_, i) => i + 1)], [['rolls', ...S4.map(t => t.join(' '))], ["擲出六點?", ...S4.map(t => t.includes(6) ? 'yes' : 'no')]])}
      <p>在 ${M.SIM4.trials} 次試驗中,有 ${M.SIM4_HITS} 次出現六點:估計值為 ${f(M.SIM4_HITS / M.SIM4.trials, 3)}。精確值(4.3)為 1 − (5/6)<sup>4</sup> = ${f(M.SIM4_EXACT, 3)}。平均來說,試驗次數越多,估計值會越接近精確值。若使用隨機數表,用 1–6 代表各個點數,並跳過 0、7、8 和 9。</p>
    `,
    cam: { target: [ST.lln - 0.2, 2.8, 0], az: 0, el: 3, dist: 44 }, lit: 'path', look: {}, scene: 'lln',
    fig: "比例趨於穩定",
  },
  {
    kicker: '4.3', title: "機率入門", sub: "樣本空間、事件與餘事件",
    body: `
      <p class="lede">隨機過程的<b>樣本空間</b> S 是所有可能結果所成的集合。<b>事件</b>是一些結果所成的集合,它的機率是 0 到 1 之間的數。</p>
      <p>擲兩顆骰子。樣本空間有 6 × 6 = 36 種結果,在圖中各以一個方塊表示,而且都是<b>等可能</b>的。當各結果等可能時,</p>
      <div class="eq">${tex(String.raw`P(A) = \frac{\text{number of outcomes in } A}{\text{number of outcomes in } S}`)}</div>
      <p>事件 A「點數和為 7」有 ${M.SEVENS.length} 種結果(紅色):(1, 6)、(2, 5)、(3, 4)、(4, 3)、(5, 2)、(6, 1)。所以 P(A) = ${M.SEVENS.length}/36 = ${f(M.P7, 3)}。順序很重要:(1, 6) 與 (6, 1) 是不同的結果。</p>
      <p>每個事件都滿足 0 ≤ P(A) ≤ 1,且 P(S) = 1:S 中必定有某件事發生。機率為 0 的事件絕不會發生;機率為 1 的事件一定會發生。</p>
      <p><b>餘事件</b> A<sup>C</sup> 是 A 不發生的事件。A 與 A<sup>C</sup> 沒有共同的結果,合起來又恰好是 S,所以</p>
      <div class="eq">${tex(String.raw`P(A^C) = 1 - P(A) = 1 - \tfrac{${M.SEVENS.length}}{36} = \tfrac{${36 - M.SEVENS.length}}{36}`)}</div>
      <p>要算「至少一個」,用餘事件最快。P(至少一個六點) = 1 − P(沒有六點) = 1 − ${36 - M.AT_LEAST_ONE6}/36 = ${M.AT_LEAST_ONE6}/36:數一數最上面一列和最右邊一行的方塊,共有 ${M.AT_LEAST_ONE6} 個。</p>
    `,
    cam: { target: [ST.dice + 1.0, 3.0, 0], az: 0, el: 4, dist: 34 }, lit: 'sevens', look: {}, scene: 'dice',
    fig: "三十六種結果",
  },
  {
    kicker: '4.4', title: "互斥事件", sub: "不可能同時發生的事件",
    body: `
      <p class="lede">兩個事件<b>互斥</b>(不相交),表示它們不可能同時發生:P(A ∩ B) = 0。</p>
      <p>符號說明:A ∩ B(「A 且 B」)是兩者都發生的事件;A ∪ B(「A 或 B」)是至少有一個發生的事件。在<b>文氏圖</b>中,矩形代表樣本空間,而這裡的面積是按比例繪製的:每個區域的面積就是它的機率。</p>
      <p>捐血者的 ABO 血型是四種之一:</p>
      ${tbl(['type', 'O', 'A', 'B', 'AB'], [['probability', ...['O', 'A', 'B', 'AB'].map(k => f(M.BLOOD[k], 2))]])}
      <p>「A 型」與「B 型」這兩個事件互斥:沒有人同時是兩者(AB 型是獨立的另一種血型)。它們的圓盤不重疊,所以面積直接相加:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(A \cup B) &= P(A) + P(B) \\ &= ${f(M.BLOOD.A)} + ${f(M.BLOOD.B)} = ${f(M.P_A_OR_B)}\end{aligned}`)}</div>
      <p>圖中的飛鏢隨機落下,所以落在某區域的比例會趨近它的面積:落在 A 或 B 的比例趨近 ${f(M.P_A_OR_B)}。其餘的,也就是 O 或 AB,機率為 ${f(M.BLOOD.O + M.BLOOD.AB)} = 1 − ${f(M.P_A_OR_B)}。</p>
      <p>只有在事件互斥時,才能這樣直接把機率相加。如果事件可能重疊,重疊的部分會被算兩次(4.6)。</p>
    `,
    cam: { target: [ST.venn - 5.6, 2.9, 0], az: 0, el: 3, dist: 33 }, lit: 'disjoint', look: {}, scene: 'venn',
    fig: "沒有重疊",
  },
  {
    kicker: '4.5', title: "條件機率", sub: "在 B 發生的條件下,A 發生的機率",
    body: `
      <p class="lede"><b>條件機率</b> P(A | B) 是在 B 已經發生的條件下,A 發生的機率。知道 B 發生,就把樣本空間縮小為 B。</p>
      <p>一項調查詢問 ${M.TOT} 位駕駛,過去一個月是否曾在開車時傳簡訊:</p>
      ${tbl(['', T.cols[0], T.cols[1], 'total'], [...T.rows.map((r, i) => [r, ...T.n[i], M.ROWT[i]]), ['total', ...M.COLT, M.TOT]])}
      <p>隨機選一位駕駛。令 T 為「傳過簡訊」,Y 為「年齡 16–24 歲」。P(T) = ${M.COLT[0]}/${M.TOT} = ${f(M.P_T, 3)}。但若已知這位駕駛是 16–24 歲,就只看那一列:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(T \mid Y) &= \frac{P(T \cap Y)}{P(Y)} = \frac{${T.n[0][0]}/${M.TOT}}{${M.ROWT[0]}/${M.TOT}} \\ &= \frac{${T.n[0][0]}}{${M.ROWT[0]}} = ${f(M.P_T_GIVEN_Y, 3)}\end{aligned}`)}</div>
      <p>右邊的圖分別呈現每一列:年輕駕駛中有 ${f(M.P_T_GIVEN_Y)} 傳過簡訊,年長駕駛則是 ${f(M.P_T_GIVEN_O)}。</p>
      <p><b>順序很重要。</b>P(Y | T) = ${T.n[0][0]}/${M.COLT[0]} = ${f(M.P_Y_GIVEN_T, 3)}:在傳過簡訊的駕駛中,有 ${f(100 * M.P_Y_GIVEN_T, 1)}% 是年輕人。分子相同,分母則是所給定的條件。</p>
      <p>把定義改寫,就得到<b>乘法法則</b> P(A ∩ B) = P(B) · P(A | B):P(T ∩ Y) = ${f(M.P_Y, 2)} × ${f(M.P_T_GIVEN_Y, 2)} = ${f(M.P_TY, 3)} = ${T.n[0][0]}/${M.TOT}。</p>
    `,
    cam: { target: [ST.table + 0.1, 2.7, 0], az: 0, el: 3, dist: 46 }, lit: 'given', look: {}, scene: 'table',
    fig: "給定該列",
  },
  {
    kicker: '4.5', title: "樹狀圖", sub: "沿著分支相乘,跨分支相加",
    body: `
      <p class="lede">當隨機過程分成幾個階段進行時,<b>樹狀圖</b>會把每個階段的結果畫成分支。一條路徑的機率,是沿途各機率的乘積。</p>
      <p>某族群中有 ${f(100 * TS.prev, 0)}% 的人患有某種病況。篩檢試驗對有此病況的人中有 ${f(100 * TS.sens, 0)}% 呈陽性,對沒有此病況的人中有 ${f(100 * TS.fpr, 0)}% 呈陽性。第二階段的分支是條件機率:${TS.sens} 是 P(+ | 病況)。</p>
      ${tbl(['path', 'probability', "每 1000 人"], [["有病,陽性", `${TS.prev} × ${TS.sens} = ${f(M.LEAVES[0][2], 3)}`, M.NAT[0]], ["有病,陰性", `${TS.prev} × ${f(1 - TS.sens)} = ${f(M.LEAVES[1][2], 3)}`, M.NAT[1]], ["無病,陽性", `${f(1 - TS.prev)} × ${TS.fpr} = ${f(M.LEAVES[2][2], 3)}`, M.NAT[2]], ["無病,陰性", `${f(1 - TS.prev)} × ${f(1 - TS.fpr)} = ${f(M.LEAVES[3][2], 3)}`, M.NAT[3]]])}
      <p>有兩條路徑會得到陽性結果。它們互斥,所以機率相加:P(+) = ${f(M.LEAVES[0][2], 3)} + ${f(M.LEAVES[2][2], 3)} = ${f(M.P_POS, 3)}。</p>
      <p>某人的試驗結果為陽性。他患有此病況(C)的機率是多少?</p>
      <div class="eq">${tex(String.raw`P(C \mid +) = \frac{P(C \cap +)}{P(+)} = \frac{${f(M.LEAVES[0][2], 3)}}{${f(M.P_POS, 3)}} = ${f(M.P_D_POS, 3)}`)}</div>
      <p>只有約 ${f(100 * M.P_D_POS, 0)}%。在 1000 人中,有 ${M.NAT[0]} 個真陽性和 ${M.NAT[2]} 個偽陽性:這種病況很罕見,所以眾多健康者中的少數誤判,數量比真正的病例還多。圖中隨機讓 ${M.TREE.tokens} 個人沿著樹狀圖走下去;請觀察紅色和藍色的末端。</p>
    `,
    cam: { target: [ST.tree - 0.2, 3.0, 0], az: 0, el: 3, dist: 42 }, lit: 'positive', look: {}, scene: 'tree',
    fig: "一項篩檢測試",
  },
  {
    kicker: '4.6', title: "獨立事件與聯集事件", sub: "加法法則,以及何時知道其一並不能告訴我們什麼",
    body: `
      <p class="lede">若知道事件 A、B 其中之一已經發生,並不會改變另一個事件的機率,則 A 與 B <b>獨立</b>:P(A | B) = P(A)。</p>
      <p>在某所學校,有 ${f(100 * M.COURSE.S, 0)}% 的學生修 AP Statistics(S),${f(100 * M.COURSE.B, 0)}% 修 AP Biology(B),${f(100 * M.COURSE.SB, 0)}% 兩者都修。兩個圓盤有重疊。</p>
      <p><b>加法法則。</b>把 P(S) 與 P(B) 相加,會把重疊的部分(紅色)算兩次,所以要減去一次:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(S \cup B) &= P(S) + P(B) \\ &\quad - P(S \cap B) \\ &= ${f(M.COURSE.S)} + ${f(M.COURSE.B)} - ${f(M.COURSE.SB)} \\ &= ${f(M.P_UNION)}\end{aligned}`)}</div>
      <p>所以兩者都不修的有 ${f(M.P_NEITHER)}。對於互斥事件,P(A ∩ B) = 0,這個法則就變成 4.4 中的那一個。</p>
      <p><b>檢驗獨立性。</b>P(S | B) = ${f(M.COURSE.SB)}/${f(M.COURSE.B)} = ${f(M.P_S_GIVEN_B)},但 P(S) = ${f(M.COURSE.S)}。知道某位學生修生物,會提高他修統計的機會,所以 S 與 B 不獨立。換個方式檢驗:若兩者獨立,P(S ∩ B) 應該等於 P(S) · P(B) = ${f(M.P_S_TIMES_B, 4)},而不是 ${f(M.COURSE.SB)}。</p>
      <p>對於獨立事件,而且只有在此時,乘法法則會變成 P(A ∩ B) = P(A) · P(B)。兩顆分開的骰子是獨立的:P(兩個都是六點) = 1/6 × 1/6 = 1/36。</p>
      <p>不要把這兩個概念搞混。互斥事件(機率為正時)絕不會獨立:若其中一個發生,另一個的機率就降為 0。在 4.5 中,P(傳過簡訊 | 16–24 歲) = ${f(M.P_T_GIVEN_Y, 3)} ≠ P(傳過簡訊) = ${f(M.P_T, 3)},所以傳簡訊與年齡層並不獨立。</p>
    `,
    cam: { target: [ST.venn + 5.6, 2.9, 0], az: 0, el: 3, dist: 33 }, lit: 'inter', look: {}, scene: 'venn',
    fig: "重複計算了兩次",
  },
  {
    kicker: '4.7', title: "隨機變數與機率分布", sub: "以數字表示結果",
    body: `
      <p class="lede"><b>隨機變數</b>的數值取決於隨機過程的結果。它的<b>機率分布</b>列出所有可能的值及其機率。</p>
      <p>令 X 為某個城鎮中隨機選出的一戶家庭所擁有的汽車數。X 是<b>離散</b>的:它只取一些彼此分開的值。</p>
      ${tbl(["<i>x</i>", ...D.x], [['P(X = <i>x</i>)', ...D.p.map(p => f(p))], ['P(X ≤ <i>x</i>)', ...M.CUM.map(p => f(p))]])}
      <p>有效的機率分布,每個機率都介於 0 與 1 之間,而且總和為 1。圖中的長條表示 P(X = <i>x</i>)。黑色階梯表示<b>累積</b>機率 P(X ≤ <i>x</i>),也就是從左邊開始把長條加起來。</p>
      <p>要仔細讀題目的用語:</p>
      <p>P(X ≥ 2),「至少兩輛」:${D.p.slice(2).map(p => f(p)).join(' + ')} = ${f(M.P_GE2)},或 1 − P(X ≤ 1) = 1 − ${f(M.CUM[1])}。<br>P(X > 2),「多於兩輛」:${f(1 - M.CUM[2])},不含 2。<br>P(1 ≤ X ≤ 3) = P(X ≤ 3) − P(X ≤ 0) = ${f(M.CUM[3])} − ${f(M.CUM[0])} = ${f(M.P_1TO3)}。</p>
      <p>紅點是隨機抽出的家庭:每個值目前所占的比例。抽得越多,紅點就越接近長條。這又是大數法則:機率分布就是這些值長期下來的規律。</p>`,
    cam: { target: [ST.rv + 0.2, 2.4, 0], az: 0, el: 3, dist: 36 }, lit: 'bars', look: {}, scene: 'rv',
    fig: "X,每戶的汽車數",
  },
  {
    kicker: '4.8', title: "隨機變數的平均數與標準差", sub: "平衡點,以及與平衡點的典型距離",
    body: `
      <p class="lede">隨機變數的<b>平均數</b>(期望值)μ<sub>X</sub> 是它長期下來的平均值。<b>標準差</b> σ<sub>X</sub> 是它的值與平均數之間的典型距離。</p>
      <p>每個值都依其機率加權:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_X &= \sum x_i P(x_i) \\ &= ${D.x.slice(0, 3).map((x, i) => `${x}(${f(D.p[i])})`).join(' + ')} \\ &\quad + ${D.x.slice(3).map((x, i) => `${x}(${f(D.p[i + 3])})`).join(' + ')} = ${f(M.MU_X)} \\ \sigma_X &= \sqrt{\textstyle\sum (x_i - \mu_X)^2 P(x_i)} \\ &= \sqrt{${f(M.SD_X ** 2, 4)}} = ${f(M.SD_X, 3)}\end{aligned}`)}</div>
      <p>平均數是直方圖的<b>平衡點</b>(紅色楔形)。它不一定是 X 能取的值:沒有一戶家庭擁有 ${f(M.MU_X)} 輛汽車。</p>
      <p><b>放回情境。</b>「如果隨機選出許多家庭,每戶的平均汽車數會約為 ${f(M.MU_X)}。」「隨機選出的一戶家庭所擁有的汽車數,通常與平均數 ${f(M.MU_X)} 相差約 ${f(M.SD_X)} 輛。」</p>
      <p>變異數為 σ<sup>2</sup><sub>X</sub> = ${f(M.SD_X ** 2, 4)}。用捷徑算出的數值相同:Σ<i>x</i><sup>2</sup>P(<i>x</i>) − μ<sup>2</sup> = ${f(M.EX2, 2)} − ${f(M.MU_X)}<sup>2</sup> = ${f(M.EX2 - M.MU_X ** 2, 4)}。</p>
      <p>在座標軸下方,黑球是目前已抽出所有家庭的平均數。它先上下游移,然後穩定在 μ:這就是平均數的大數法則。</p>`,
    cam: { target: [ST.rv + 0.1, 2.0, 0], az: 0, el: 3, dist: 34 }, lit: 'balance', look: {}, scene: 'rv',
    fig: "平衡點",
  },
  {
    kicker: '4.9', title: "隨機變數的組合", sub: "線性變換:Y = a + bX",
    body: `
      <p class="lede">對隨機變數加上一個常數,平均數會平移,離散程度不變。乘上一個常數,則兩者都會乘上該常數。</p>
      <p>轉動一次轉盤。X 是轉盤停下的數字,其分布如下:</p>
      ${tbl(["<i>x</i>", ...W.x], [['P(X = <i>x</i>)', ...W.p.map(p => f(p, 1))]])}
      <p>μ<sub>X</sub> = ${M.MU_W},σ<sub>X</sub> = ${M.SD_W}。玩一次要花 $${-W.a},獎金是該數字的 $${W.b} 倍。淨收益為 Y = ${W.b}X − ${-W.a} 元。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{a+bX} &= a + b\mu_X \\ \sigma_{a+bX} &= |b|\,\sigma_X \\ \mu_Y &= ${W.b}(${M.MU_W}) - ${-W.a} = ${f(M.MU_G, 0)} \\ \sigma_Y &= ${W.b}(${M.SD_W}) = ${f(M.SD_G, 0)}\end{aligned}`)}</div>
      <p>圖中分兩步進行。乘以 ${W.b} 會使長條之間的距離拉開為 ${W.b} 倍:平均數與標準差都變成三倍。減去 ${-W.a} 則使每個長條向下平移 ${-W.a}:平均數改變,離散程度不變。這兩步都不會改變長條的高度,所以形狀維持不變。</p>
      <p><b>放回情境。</b>玩很多次之後,玩家平均每次虧損 $${f(-M.MU_G, 0)}。只有在 X ≥ 3 時,玩家才會贏錢:P(Y > 0) = ${f(M.P_WIN, 1)}。</p>
      <p>變異數會乘上 <i>b</i><sup>2</sup>:σ<sup>2</sup><sub>Y</sub> = ${W.b}<sup>2</sup> × ${M.SD_W ** 2} = ${f(M.SD_G ** 2, 0)}。加上常數會改變中心(平均數、中位數、四分位數);乘上常數則會改變中心以及每一種離散程度的量數(標準差、IQR、全距)。</p>`,
    cam: { target: [ST.linear, 2.0, 0], az: 0, el: 3, dist: 40 }, lit: 'ydist', look: {}, scene: 'linear',
    fig: "先伸縮,再平移",
  },
  {
    kicker: '4.9', title: "隨機變數的和與差", sub: "平均數相加;若變數獨立,變異數也相加",
    body: `
      <p class="lede">和的平均數等於各平均數之和。當變數彼此獨立時,和與差的變異數,都等於各變異數之和。</p>
      <p>轉動轉盤(X,即上一頁的變數),再擲一顆公正的骰子(Y,平均數 ${M.MU_D},標準差 ${f(M.SD_D, 3)})。轉盤與骰子彼此獨立。它們的總和 T = X + Y 的分布以紅色表示,是把每一對結果相加得到的。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{X+Y} &= \mu_X + \mu_Y = ${M.MU_W} + ${M.MU_D} = ${f(M.MU_T, 1)} \\ \sigma^2_{X+Y} &= \sigma^2_X + \sigma^2_Y \\ &= ${f(M.SD_W ** 2, 3)} + ${f(M.SD_D ** 2, 3)} = ${f(M.SD_T ** 2, 3)} \\ \sigma_{X+Y} &= \sqrt{${f(M.SD_T ** 2, 3)}} = ${f(M.SD_T, 3)}\end{aligned}`)}</div>
      <p>標準差不能直接相加:${M.SD_W} + ${f(M.SD_D)} = ${f(M.SD_W + M.SD_D)} 太大了。它們的組合方式像直角三角形的邊(圖的右側)。</p>
      <p><b>差。</b>D = Y − X 的平均數為 ${M.MU_D} − ${M.MU_W} = ${f(M.MU_DF, 1)},變異數仍是 σ<sup>2</sup><sub>X</sub> + σ<sup>2</sup><sub>Y</sub>,所以 σ<sub>D</sub> = ${f(M.SD_DF, 3)}。減去一個隨機的量會增加變異性,絕不會減少。</p>
      <p>平均數的規則對任何隨機變數都成立。變異數的規則則需要<b>獨立性</b>。此外,轉兩次轉盤 X<sub>1</sub> + X<sub>2</sub> 並不等於 2X:它的標準差是 √2 σ<sub>X</sub>,而 2X 的標準差是 2σ<sub>X</sub>。</p>
      <p><b>常態變數。</b>獨立常態隨機變數的和或差仍是常態分布。接力賽的兩段分別服從 N(${M.RUNW.mu1}, ${M.RUNW.sd1}) 與 N(${M.RUNW.mu2}, ${M.RUNW.sd2}) 分鐘。總時間為 N(${f(M.RUNW_MU, 1)}, ${f(M.RUNW_SD, 1)}),其中 √(${M.RUNW.sd1}<sup>2</sup> + ${M.RUNW.sd2}<sup>2</sup>) = ${f(M.RUNW_SD, 1)}。P(總時間 < ${M.RUNW_T}) = P(<i>z</i> < ${f(M.RUNW_Z, 2)}) = ${f(M.RUNW_P, 4)}。</p>`,
    cam: { target: [ST.sum - 0.7, 2.4, 0], az: 0, el: 3, dist: 47 }, lit: 'tbars', look: {}, scene: 'sum',
    fig: "轉一次轉盤加擲一次骰子",
  },
  {
    kicker: '4.10', title: "二項分布簡介", sub: "計算 n 次試驗中的成功次數",
    body: `
      <p class="lede"><b>二項隨機變數</b>計算固定次數的獨立試驗中成功的次數,每次試驗的成功機率都相同。</p>
      <p>檢查四個條件(<b>BINS</b>):<b>B</b>inary(二元),每次試驗不是成功就是失敗;<b>I</b>ndependent(獨立)試驗;試驗次數 <i>n</i> 固定(<b>N</b>umber);每次試驗的成功機率 <i>p</i> 都<b>S</b>ame(相同)。</p>
      <p>在釘板上,每根釘子是一次試驗,「向右」是成功:<i>n</i> = ${G.n},<i>p</i> = ${G.p}。X 是向右的次數,也就是球落入的格子。要落入第 ${M.GK} 格,球必須在 ${G.n} 根釘子中有 ${M.GK} 次向右。每條這樣的路徑機率為 (1/2)<sup>${G.n}</sup>,共有 C(${G.n}, ${M.GK}) = ${M.PATHS_K} 條:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(X = x) &= \binom{n}{x}p^x(1-p)^{n-x} \\ P(X = ${M.GK}) &= \tbinom{${G.n}}{${M.GK}}(0.5)^{${M.GK}}(0.5)^{${G.n - M.GK}} \\ &= \tfrac{${M.PATHS_K}}{${2 ** G.n}} = ${f(M.PMF[M.GK], 3)}\end{aligned}`)}</div>
      <p>第 ${M.GK} 格應該得到 ${G.balls} × ${f(M.PMF[M.GK], 3)} ≈ ${f(G.balls * M.PMF[M.GK], 0)} 的球;實際得到 ${M.COUNTS[M.GK]}。</p>
      <p><b>放回情境。</b>一位球員的罰球命中率是 ${f(100 * FT.p, 0)}%,她投了 ${FT.n} 次,我們視為彼此獨立。X 是命中次數,服從二項分布,<i>n</i> = ${FT.n},<i>p</i> = ${FT.p}。</p>
      <p>P(X = ${FT.k}) = C(${FT.n}, ${FT.k})(${FT.p})<sup>${FT.k}</sup>(${f(1 - FT.p, 1)})<sup>${FT.n - FT.k}</sup> = ${f(M.FT_P, 4)}。<br>P(X ≥ ${FT.k}) = 1 − P(X ≤ ${FT.k - 1}) = 1 − ${f(M.FT_LE, 4)} = ${f(M.FT_GE, 4)}:「至少」要用餘事件的累積機率。</p>
      <p>不是二項分布的例子:不放回地抽牌(試驗不獨立);計算擲到第一次正面為止的擲幣次數(沒有固定的 <i>n</i>:那是 4.12)。</p>`,
    cam: { target: [ST.galton + 1.9, 3.0, 0], az: 0, el: 3, dist: 56 }, lit: 'pmf6', look: {}, scene: 'galton',
    fig: "每顆球十次試驗",
  },
  {
    kicker: '4.11', title: "二項分布的參數", sub: "μ = np,σ = √(np(1 − p))",
    body: `
      <p class="lede">二項分布由兩個參數 <i>n</i> 和 <i>p</i> 決定。它的平均數與標準差也由這兩個參數得出。</p>
      <div class="eq">${tex(String.raw`\mu_X = np \qquad \sigma_X = \sqrt{np(1-p)}`)}</div>
      <p>對這個釘板,μ = ${G.n}(${G.p}) = ${M.MU_B},σ = √(${G.n} × ${G.p} × ${G.p}) = ${f(M.SD_B, 2)}。與平均數相差在一個 σ 以內的格子 ${MID.join(', ')},含有 ${f(M.IN_1SD, 3)} 的機率。</p>
      <p>這是 4.9 的規則在實際運用。X 是 ${G.n} 次獨立試驗的和,每次試驗以機率 <i>p</i> 得 1,否則得 0。一次試驗的平均數為 <i>p</i>,變異數為 <i>p</i>(1 − <i>p</i>)。平均數相加,變異數也相加。</p>
      <p><b>放回情境。</b>對於罰球,μ = ${FT.n}(${FT.p}) = ${f(M.FT_MU, 0)},σ = √(${FT.n} × ${FT.p} × ${f(1 - FT.p, 1)}) = ${f(M.FT_SD, 2)}。「在許多組各 ${FT.n} 次的罰球中,她平均命中 ${f(M.FT_MU, 0)} 次;命中次數通常與 ${f(M.FT_MU, 0)} 相差約 ${f(M.FT_SD, 2)}。」</p>
      <p><b>形狀。</b><i>p</i> = 0.5 時,分布是對稱的。<i>p</i> 接近 0 或 1 時,分布是偏斜的,而 <i>n</i> 越大,偏斜越不明顯。當 <i>np</i> ≥ 10 且 <i>n</i>(1 − <i>p</i>) ≥ 10 時,分布接近常態,第 5 單元會用到這一點。</p>
      <p><b>10% 條件。</b>不放回抽樣會使各次試驗彼此相依。如果樣本不超過母體的 10%,相依性很小,二項模型仍然適用。</p>`,
    cam: { target: [ST.galton + 7.75, 0.9, 0], az: 0, el: 3, dist: 28 }, lit: 'musd', look: {}, scene: 'galton',
    fig: "中心與離散程度",
  },
  {
    kicker: '4.12', title: "幾何分布", sub: "直到第一次成功為止的試驗次數",
    body: `
      <p class="lede"><b>幾何隨機變數</b>計算獨立試驗中直到(含)第一次成功為止的試驗次數,每次試驗的成功機率都相同。</p>
      <p>某穀片品牌在 ${f(100 * P.p, 0)}% 的盒子裡放了贈品。一次打開一盒,直到找到贈品為止;X 是打開的盒數。試驗次數並不固定,所以 X 不是二項分布。要在第 <i>x</i> 次試驗才第一次成功(<i>x</i> = 1, 2, 3, …),前 <i>x</i> − 1 次試驗都必須失敗:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(X = x) &= (1-p)^{x-1}p \\ P(X = ${M.G_K}) &= (${f(1 - P.p, 1)})^{${M.G_K - 1}}(${P.p}) = ${f(M.P_G3, 3)}\end{aligned}`)}</div>
      <p>每個長條都是前一個的 ${f(1 - P.p, 1)} 倍,所以這個分布永遠是右偏的,而且最可能的值永遠是 1。</p>
      <p>P(X ≤ ${M.G_K}) = 1 − P(前 ${M.G_K} 盒都沒有贈品) = 1 − ${f(1 - P.p, 1)}<sup>${M.G_K}</sup> = ${f(M.P_LE3, 3)}。<br>P(X > 5) = ${f(1 - P.p, 1)}<sup>5</sup> = ${f(M.P_GT5, 3)}:前五盒全部失敗。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_X &= \frac{1}{p} = ${f(M.MU_GE, 0)} \\ \sigma_X &= \frac{\sqrt{1-p}}{p} = \frac{\sqrt{${f(1 - P.p, 1)}}}{${P.p}} = ${f(M.SD_GE, 2)}\end{aligned}`)}</div>
      <p><b>放回情境。</b>「如果重複許多次,平均要打開 ${f(M.MU_GE, 0)} 盒才能找到贈品。」圖中一次接一次地模擬:一直打開盒子,直到出現紅色那一盒,然後球會標出該次的 X。</p>`,
    cam: { target: [ST.geom - 0.2, 2.4, 0], az: 0, el: 3, dist: 40 }, lit: 'gbars', look: {}, scene: 'geom',
    fig: "直到抽中頭獎",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gal = s => M.countsAt(M.galT(M.clk(s, 'galton')));
const landed = s => gal(s).reduce((a, b) => a + b, 0);
export const PLATES = {
  // runs
  real: { text: `公正硬幣擲五十次,依每一列閱讀。黑色是正面,白色是反面。`, facts: () => [['heads', `${M.HEADS_REAL} of ${M.RUNS.n}`], ['switches', `${M.REAL_SW}`], ['sequence', HT(M.REAL).replace(/(.{10})/g, '$1 ')]] },
  longest: { text: `真實擲硬幣中最長的連續紀錄:連續 ${M.REAL_RUN.len} 次反面。在模擬中,每 50 次公平擲硬幣為一組,有 ${f(100 * M.P_GE_REAL, 0)}% 的組別出現至少這麼長的連續紀錄。`, facts: () => [['length', `${M.REAL_RUN.len}`], ['tosses', `${M.REAL_RUN.start + 1} to ${M.REAL_RUN.start + M.REAL_RUN.len}`]] },
  invented: { text: `由人寫出的五十次「擲硬幣」。它們切換得太頻繁,而且連續相同的長度從未超過 ${M.INV_RUN.len}(藍色):真正的硬幣不會這麼整齊。`, facts: () => [['heads', `${M.HEADS_INV} of ${M.RUNS.n}`], ['switches', `${M.INV_SW}`], ["最長連續次數", `${M.INV_RUN.len}`]] },
  simruns: { text: `${M.RUNS.sims.toLocaleString('en-US')} 組模擬的 50 次公平擲硬幣中,每組的最長連續紀錄。線條標出真實序列(紅色)與編造序列(藍色)。`, facts: () => [["最長連續次數 ≥ 5", f(M.P_GE5, 3)], [`最長連續紀錄 ≤ ${M.INV_RUN.len}`, f(M.P_LE_INV, 4)]] },
  // lln
  path: { text: "第 1 次實驗中,每次擲骰後擲出 6 點的比例。一開始一次擲骰就會讓它大幅變動;之後幾乎不受影響。", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [['rolls', `${n}`], ['sixes', `${Math.round(M.PROP[0][n - 1] * n)}`], ['proportion', f(M.PROP[0][n - 1], 3)]]; } },
  others: { text: "另外三次擲骰實驗。開始時各自起伏不同,最後都趨近 1/6。", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [1, 2, 3].map(r => [`run ${r + 1}`, f(M.PROP[r][n - 1], 3)]); } },
  truth: { text: "擲出 6 點的機率 1/6。長期比例會穩定在這個值;短期不一定如此。", facts: () => [['1/6', f(1 / 6, 4)]] },
  faces: { text: "第 1 次實驗中,到目前為止各點數出現的次數佔擲骰次數的比例。六個點數的比例都趨近 1/6。", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return M.facesAt(n).map((c, k) => [`face ${k + 1}`, `${c} (${f(c / n, 3)})`]); } },
  // dice
  sevens: { text: "點數和為 7 的六種結果。36 種結果的可能性相同,所以 P(點數和為 7) = 6/36。", facts: () => [['outcomes', '6'], ['P(A)', f(M.P7, 4)]] },
  notSeven: { text: "餘事件:所有點數和不是 7 的結果。", facts: () => [['outcomes', `${36 - M.SEVENS.length}`], ['P(Aᶜ)', f(M.PNOT7, 4)]] },
  roll: { text: "兩顆骰子擲一次,會隨機落在 36 種結果之一。擲很多次後,其中 1/6 是 7。", facts: s => { const k = M.rollIdx(M.clk(s, 'dice')), [a, b] = M.DROLLS[k]; return [['roll', `${k + 1}`], ['outcome', `(${a}, ${b})`], ["目前出現的七點次數", `${M.sevensUpTo(k)} of ${k + 1}`]]; } },
  // venn
  blood: { text: "一位捐血者的樣本空間。它的面積代表機率 1;飛鏢會隨機落在其中任何位置。", facts: s => { const n = M.dartsN(M.clk(s, 'venn')); return [['darts', `${n}`], ["在 A 中", `${M.hits(n, p => M.inC(p, M.LEFT.A))}`], ["在 B 中", `${M.hits(n, p => M.inC(p, M.LEFT.B))}`]]; } },
  disjoint: { text: "A 型與 B 型。兩個圓盤沒有重疊的面積:一位捐血者不可能同時是兩種血型,所以 P(A ∩ B) = 0,且 P(A ∪ B) = P(A) + P(B)。", facts: () => [['P(A)', f(M.BLOOD.A)], ['P(B)', f(M.BLOOD.B)], ['P(A ∪ B)', f(M.P_A_OR_B)]] },
  courses: { text: "一位學生的樣本空間。飛鏢依落點上色:藍色只修 S,黑色只修 B,紅色兩者都修。", facts: s => { const n = M.dartsN(M.clk(s, 'venn')); return [['darts', `${n}`], ["同時在 A 與 B 中", `${M.hits(n, p => M.inC(p, M.RIGHT.S) && M.inC(p, M.RIGHT.B))}`]]; } },
  events: { text: "AP Statistics(藍色)與 AP Biology(灰色),面積按比例繪製。", facts: () => [['P(S)', f(M.COURSE.S)], ['P(B)', f(M.COURSE.B)], ['P(S ∪ B)', f(M.P_UNION)]] },
  inter: { text: "兩科都修的學生。P(S) + P(B) 把他們算了兩次,所以加法律要減去一次 P(S ∩ B)。", facts: () => [['P(S ∩ B)', f(M.COURSE.SB)], ['P(S) · P(B)', f(M.P_S_TIMES_B, 4)], ['independent?', 'no']] },
  // table
  counts: { text: `雙向表的次數:${M.TOT} 位駕駛,依年齡層(沿軸)以及是否傳訊息(藍色為有,灰色為沒有)分類。`, facts: () => T.rows.flatMap((r, i) => T.cols.map((c, j) => [`${r}, ${c}`, `${T.n[i][j]}`])) },
  given: { text: "單獨看 16–24 歲這一列,以比例表示。已知駕駛是 16–24 歲時,樣本空間就只有這 120 人。", facts: () => [['P(texted | 16–24)', f(M.P_T_GIVEN_Y, 3)], ['P(texted)', f(M.P_T, 3)]] },
  givenOther: { text: "單獨看另一列:已知駕駛是 25 歲或以上。", facts: () => [['P(texted | 25+)', f(M.P_T_GIVEN_O, 3)]] },
  // tree
  branches: { text: "每條分支都有一個機率;第二階段的分支是在前一條分支的條件下。沿著路徑相乘。", facts: () => [['P(condition)', `${TS.prev}`], ['P(+ | condition)', `${TS.sens}`], ['P(+ | no condition)', `${TS.fpr}`]] },
  positive: { text: "以檢驗結果為陽性作結的兩片葉:真陽性(紅色)與偽陽性(藍色)。", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [["真陽性", `${c[0]}`], ["偽陽性", `${c[2]}`], ['P(condition | +)', f(M.P_D_POS, 3)]]; } },
  negative: { text: "以檢驗結果為陰性作結的兩片葉。", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [["有病,陰性", `${c[1]}`], ["無病,陰性", `${c[3]}`]]; } },
  people: { text: "人們一個接一個沿樹狀圖往下走,每條分支依其機率隨機選擇。", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [['arrived', `${c.reduce((a, b) => a + b, 0)} of ${M.TREE.tokens}`]]; } },
  // rv
  bars: { text: "X 的機率分布:每個值一根長條,高度就是機率。高度總和為 1。", facts: () => D.x.map((x, i) => [`P(X = ${x})`, f(D.p[i])]) },
  cdf: { text: "累積機率 P(X ≤ x):像階梯一樣,每次升高一根長條的高度,最後到達 1。", facts: () => D.x.map((x, i) => [`P(X ≤ ${x})`, f(M.CUM[i])]) },
  draws: { text: "隨機抽出的家庭:到目前為止擁有各種車輛數的比例。隨著抽樣增加,圓點會趨近長條。", facts: s => { const n = M.rvN(M.clk(s, 'rv')); return [['draws', `${n}`], ...M.obsFreq(n).map((v, i) => [`有 ${D.x[i]} 的比例`, f(v, 3)])]; } },
  balance: { text: "平均數是平衡點:直方圖會在楔形支點上保持平衡。球代表到目前為止抽樣的平均數。", facts: s => { const n = M.rvN(M.clk(s, 'rv')); return [['μ', f(M.MU_X)], ["抽取結果的平均數", f(M.runMean(n), 3)], ['draws', `${n}`]]; } },
  spread: { text: "平均數兩側各一個標準差。", facts: () => [['σ', f(M.SD_X, 3)], ['σ²', f(M.SD_X ** 2, 4)]] },
  // linear
  xdist: { text: "X 是轉盤轉出的數字,變換之前:值為 1 到 4。", facts: () => [['μ', `${M.MU_W}`], ['σ', `${M.SD_W}`]] },
  ydist: { text: "變換後的同一組長條。乘以 3 使它們分散;減去 7 使它們平移。高度始終不變。", facts: s => { const ph = M.linPhase(M.clk(s, 'linear')); return [["目前平均數", f(M.morph(M.MU_W, ph))], ["目前的標準差", f(M.SD_W * (1 + (W.b - 1) * ph.s))]]; } },
  // sum
  xbars: { text: "X,轉盤。", facts: () => W.x.map((x, i) => [`P(X = ${x})`, f(W.p[i], 1)]) },
  ybars: { text: "Y,公正的骰子:每一面的機率皆為 1/6。", facts: () => [['μ', `${M.MU_D}`], ['σ', f(M.SD_D, 3)]] },
  tbars: { text: "X + Y 的分布,來自全部 24 組(轉盤、擲骰)配對:每種總和對應的配對機率相加。", facts: () => [['μ', f(M.MU_T, 1)], ['σ', f(M.SD_T, 3)], ['P(X + Y = 5)', f(M.TSUM.p[M.TSUM.x.indexOf(5)], 4)]] },
  triangle: { text: "變異數可以相加,所以標準差是直角三角形的兩股與斜邊。", facts: () => [['σ_X', `${M.SD_W}`], ['σ_Y', f(M.SD_D, 3)], ['σ_(X+Y)', f(M.SD_T, 3)]] },
  play: { text: "一次遊戲:轉盤、擲骰與它們的總和,各自標在自己的分布上。", facts: s => { const [x, y] = M.PAIRS[M.pairIdx(M.clk(s, 'sum'))]; return [['spin', `${x}`], ['roll', `${y}`], ['total', `${x + y}`]]; } },
  // galton
  pins: { text: `${G.n} 排釘子。每一排,球向右的機率是 ${G.p},與先前的結果無關:共 ${G.n} 次獨立試驗。`, facts: () => [['n', `${G.n}`], ['p', `${G.p}`]] },
  balls: { text: "每顆球落入的格子是 X,即向右的次數。單顆球無法預測;堆起來的結果卻可以。", facts: s => { const c = gal(s); return [['landed', `${landed(s)} of ${G.balls}`], ...[4, 5, 6].map(k => [`bin ${k}`, `${c[k]}`])]; } },
  expect: { text: `每個格子的期望次數:${G.balls} × P(X = k)。實際堆疊會散布在這些值附近。`, facts: () => [4, 5, 6].map(k => [`bin ${k}`, f(G.balls * M.PMF[k], 1)]) },
  pmf: { text: `n = ${G.n}、p = ${G.p} 的二項分布:P(X = k) = C(${G.n}, k)(0.5)¹⁰。`, facts: () => M.PMF.slice(0, 6).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  pmf6: { text: `P(X = ${M.GK}):穿過釘子的 ${2 ** G.n} 條等可能路徑中,有 ${M.PATHS_K} 條終止於第 ${M.GK} 格。`, facts: () => [['C(10, 6)', `${M.PATHS_K}`], ['P(X = 6)', f(M.PMF[M.GK], 4)]] },
  musd: { text: "平均數 np(紅色)與兩側各一個標準差。", facts: () => [["μ = np", `${M.MU_B}`], ["σ = √(np(1 − p))", f(M.SD_B, 3)]] },
  // geom
  gbars: { text: `P(X = x) = (1 − p)^(x−1) p,p = ${P.p}。每根長條是前一根的 ${1 - P.p} 倍;它們無限延續,越來越小。`, facts: () => M.GPMF.slice(0, 5).map((p, k) => [`P(X = ${k + 1})`, f(p, 4)]) },
  gmean: { text: "平均數 1/p:多次實驗中,打開盒子直到第一個獎品的平均次數。", facts: () => [['μ', f(M.MU_GE, 0)], ['σ', f(M.SD_GE, 3)]] },
  trials: { text: "一次實驗:依序打開盒子,直到出現第一個獎品。(超過 15 個盒子的實驗不顯示在圖中。)", facts: s => { const g = M.geomAt(M.clk(s, 'geom')); return [['run', `${g.i + 1}`], ["已打開的盒子數", `${g.open}`], ['X', g.done ? `${M.GRUNS[g.i]}` : '…']]; } },
};
