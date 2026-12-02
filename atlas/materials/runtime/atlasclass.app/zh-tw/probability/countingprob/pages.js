// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const n0 = x => x.toLocaleString('en-US');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const H = M.HALF, P = M.PERM, S = M.STARS;

export const PAGES = [
  {
    kicker: "第 1 章", title: "樣本空間與計數", sub: "機率就是計數",
    body: `
      <p class="lede">房間裡要有多少人，才會使其中兩人同一天生日的可能性大於不會？一年有 365 天可分配，答案只要 ${H} 人。</p>
      <p>圖中的曲線就是這個機率，對 1 到 ${M.BDAY.max} 的每種房間人數都精確算出。它在 <i>n</i> = ${H}（${f(M.pMatch(H), 4)}）時超過 1/2，在 <i>n</i> = ${M.N99} 時超過 0.99。環代表一年，球則是房間裡 ${H} 個人的生日。</p>
      <p>直覺會失靈，是因為問題問的不是某一個人。${H} 個人可組成 ${M.PAIRS(H)} 對，每一對都有可能配成功。</p>
      <p>這一章從頭建立機率。先從 <b>樣本空間</b> 與三條公理開始。當各種結果的可能性相同時，機率就變成計數，所以這一章其餘的部分都在學怎麼好好地數：乘法法則、排列與組合、排容原理，以及星與槓。</p>
      <p>這個科目是大學第一門機率課的核心內容，通常由修過一年微積分的數學、統計、工程、資訊與經濟系學生來修。</p>
`,
    cam: { target: [ST.birthday - 1.6, 3.3, 0], az: -6, el: 5, dist: 46 }, lit: 'room', look: {}, scene: 'birthday',
    fig: "兩個人，同一天生日",
  },
  {
    kicker: '1.1', title: "樣本空間與公理", sub: "機率是什麼：三條規則",
    body: `
      <p class="lede">一個實驗的 <b>樣本空間</b> S 是它所有可能結果的集合。<b>事件</b> 是 S 的子集合。機率函數 P 為每個事件指定一個數。</p>
      <p>擲一枚硬幣三次。S 有 2 × 2 × 2 = 8 種結果，從 HHH 到 TTT。事件 A「至少兩個正面」是子集合 {HHH, HHT, HTH, THH}。事件 B「第一次是正面」是 {HHH, HHT, HTH, HTT}。</p>
      <p>事件就是集合，所以集合的語言就是事件的語言。A ∪ B（「A 或 B」）在至少一個發生時發生；A ∩ B（「A 且 B」）在兩個都發生時發生；A<sup>c</sup> 在 A 不發生時發生。</p>
      <p><b>公理。</b>1933 年，安德雷·柯爾莫哥洛夫證明，全部的機率論都可以從三條規則推出：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&1.\ \ P(A) \ge 0 \text{ for every event } A \\ &2.\ \ P(S) = 1 \\ &3.\ \ P(A_1 \cup A_2 \cup \cdots) = P(A_1) + P(A_2) + \cdots \\ &\qquad \text{if } A_1, A_2, \ldots \text{ are disjoint}\end{aligned}`)}</div>
      <p>其餘一切都是推論。A 與 A<sup>c</sup> 互斥且合起來是整個 S，所以 P(A<sup>c</sup>) = 1 − P(A)。若 A ⊆ B，則 P(A) ≤ P(B)。把 A ∪ B 拆成互斥的幾塊，就得到 <b>加法法則</b>：</p>
      <div class="eq">${tex(String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B) = \tfrac{${M.NA}}{8} + \tfrac{${M.NB}}{8} - \tfrac{${M.NAB}}{8} = \tfrac{${M.NAorB}}{8}`)}</div>
      <p>重疊的 HHH、HHT、HTH 在 P(A) 中算了一次，在 P(B) 中又算了一次，所以要減去一次。圖中八種結果各落在自己的區域：其中 ${M.NAorB} 個在 A 或 B 裡。</p>
`,
    cam: { target: [ST.coins + 0.2, 3.3, 0], az: 0, el: 3, dist: 37 }, lit: 'eventA', look: {}, scene: 'coins',
    fig: "八種結果",
  },
  {
    kicker: '1.2', title: "樸素定義與乘法法則", sub: "當每種結果的可能性相同時",
    body: `
      <p class="lede">若 S 是有限的，且每種結果的可能性相同，則事件的機率就是其中所含結果所佔的比例：</p>
      <div class="eq">${tex(String.raw`P(A) = \frac{|A|}{|S|} = \frac{\text{outcomes in } A}{\text{outcomes in } S}`)}</div>
      <p>這是 <b>樸素定義</b>。機率就是這樣開始的：1654 年，布萊茲·巴斯卡與皮耶·德·費馬靠數可能性相同的結果，解決了賭徒的問題。它需要對稱性，所以對不均勻的硬幣，或「明天會不會下雨」這類結果可能性不同的問題就不適用。</p>
      <p><b>乘法法則。</b>若一個實驗分成幾個階段，第 1 階段有 <i>n</i><sub>1</sub> 種結果，對其中每一種，第 2 階段有 <i>n</i><sub>2</sub> 種，依此類推，則整個實驗有 <i>n</i><sub>1</sub><i>n</i><sub>2</sub>⋯ 種結果。</p>
      <p>從 ${M.OUTFIT.stages[0]} 件襯衫、${M.OUTFIT.stages[1]} 條褲子與 ${M.OUTFIT.stages[2]} 雙鞋中挑一套穿搭，是一棵有 ${M.OUTFIT.stages.join(' × ')} = ${M.LEAVES} 片葉子的樹，每片葉子對應一套穿搭。從根出發的每條路徑是一套穿搭；紅色的那條會走遍所有路徑。</p>
      <p>各階段不必互相獨立；只要求每個階段的選擇 <i>數目</i> 不取決於先前的選擇。1.1 中的三次擲幣就是一棵有 2 × 2 × 2 = 8 片葉子的樹。</p>
      <p><b>有放回抽樣。</b>從 <i>n</i> 個物件中抽 <i>k</i> 次，有放回且考慮順序，會有 <i>n</i><sup><i>k</i></sup> 種結果。4 位數的密碼有 10<sup>4</sup> = ${n0(1e4)} 種可能，所以猜一次猜中的機率是 1/${n0(1e4)}。</p>
`,
    cam: { target: [ST.tree - 0.4, 3.4, 0], az: 0, el: 3, dist: 37 }, lit: 'path', look: {}, scene: 'tree',
    fig: "二十四套穿搭",
  },
  {
    kicker: '1.3', title: "排列與組合", sub: "有順序，或沒有順序",
    body: `
      <p class="lede">從 <i>n</i> 個相異物件中 <b>不放回</b> 地選 <i>k</i> 個，有序的排法有 <i>n</i>(<i>n</i> − 1)⋯(<i>n</i> − <i>k</i> + 1) 種，無序的集合有 C(<i>n</i>, <i>k</i>) 種：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\binom{n}{k} &= \frac{n(n-1)\cdots(n-k+1)}{k!} \\ &= \frac{n!}{k!\,(n-k)!}\end{aligned}`)}</div>
      <p>每一組 <i>k</i> 個都可以用 <i>k</i>! 種方式排序，所以把有序的個數除以 <i>k</i>!，每組就只算一次。從 ${P.n} 人中選出總統、副總統與財務長，有 ${P.n} × ${P.n - 1} × ${P.n - 2} = ${M.P_NK} 種方法；選一個 ${P.k} 人的委員會，因為不考慮順序，有 ${M.P_NK}/${P.k}! = ${M.C_NK} 種方法。</p>
      ${tbl(['', "有順序", "無順序"], [["有放回", "<i>n</i><sup><i>k</i></sup>", 'C(<i>n</i> + <i>k</i> − 1, <i>k</i>) (1.6)'], ["不放回", "<i>n</i>!/(<i>n</i> − <i>k</i>)!", 'C(<i>n</i>, <i>k</i>)']])}
      <p><b>巴斯卡三角形。</b>第 <i>n</i> 列列出 C(<i>n</i>, 0) 到 C(<i>n</i>, <i>n</i>)，每個數是它上方兩數之和。<b>故事證明</b> 說明了原因：要從 8 個人中選 <i>k</i> 人，不是選了第 8 個人（再從其他 7 人中選 <i>k</i> − 1 人），就是沒選他（從那 7 人中選全部 <i>k</i> 人）。所以 C(8, <i>k</i>) = C(7, <i>k</i> − 1) + C(7, <i>k</i>)。第 8 列的和是 2<sup>8</sup> = ${2 ** 8}，也就是 8 個人的子集合個數。</p>
      <p><b>例子：葫蘆。</b>撲克牌的一手牌是從 52 張中取 5 張，全部 C(52, 5) = ${n0(M.HANDS)} 種手牌的可能性相同。葫蘆是三張同點數加兩張另一種點數：選三張的點數（13 種），選它 4 種花色中的哪三種（C(4, 3) = 4），選一對的點數（剩 12 種），以及它的兩種花色（C(4, 2) = 6）：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{full house}) &= \frac{13 \cdot 4 \cdot 12 \cdot 6}{${n0(M.HANDS).replace(/,/g, '{,}')}} \\ &= \frac{${n0(M.FULL).replace(/,/g, '{,}')}}{${n0(M.HANDS).replace(/,/g, '{,}')}} \approx ${f(M.P_FULL, 5)}\end{aligned}`)}</div>
`,
    cam: { target: [ST.pascal + 0.4, 3.9, 0], az: 0, el: 3, dist: 33 }, lit: 'pascalRule', look: {}, scene: 'pascal',
    fig: "巴斯卡三角形",
  },
  {
    kicker: '1.4', title: "生日問題", sub: "用餘事件，得到一個乘積",
    body: `
      <p class="lede">在一個有 <i>n</i> 人的房間裡，至少有兩人同一天生日的機率是多少？假設有 365 種可能性相同的生日，並忽略 2 月 29 日。</p>
      <p>「至少有一組配對」的情形很多。它的餘事件「全部不同」只有一種，所以去數它。第一個人可以是 365 天中的任何一天，第二個人是其餘 364 天中的任何一天，依此類推（乘法法則）：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&P(\text{no match}) \\ &\quad = \frac{365 \cdot 364 \cdots (365 - n + 1)}{365^n}\end{aligned}`)}</div>
      <p>所以 P(至少一組配對) = 1 − P(沒有配對)。當 <i>n</i> = ${H} 時是 ${f(M.pMatch(H), 4)}，剛好超過 1/2。當 <i>n</i> = 30 時是 ${f(M.pMatch(30), 3)}，而 <i>n</i> = 50 時是 ${f(M.pMatch(50), 3)}。有 366 個人時，由鴿籠原理，一定會有配對。</p>
      ${tbl(["<i>n</i>", 10, 20, H, 30, 40, 50, M.N99], [['P(match)', ...[10, 20, H, 30, 40, 50, M.N99].map(n => f(M.pMatch(n), 3))]])}
      <p><b>為什麼這麼少？</b>真正重要的是人與人的配對數，而 C(<i>n</i>, 2) 的增長速度像 <i>n</i><sup>2</sup>。${H} 個人形成 C(${H}, 2) = ${M.PAIRS(H)} 對，每一對配成功的機率是 1/365。</p>
      <p><b>用模擬檢查。</b>在 ${n0(M.SIMB.rooms)} 個隨機產生、每間 ${H} 人的房間中，有 ${M.SIM_HITS} 間出現同一天生日：${f(M.SIM_HITS / M.SIMB.rooms, 3)}，很接近精確值 ${f(M.pMatch(H), 3)}。</p>
      <p>真實的生日並不完全均勻（一年中某些時候出生的人比較多）。這只會讓配對更容易發生：均勻分布給出的是配對機率的最小值。</p>
`,
    cam: { target: [ST.birthday - 1.6, 3.3, 0], az: 0, el: 3, dist: 45 }, lit: 'half', look: {}, scene: 'birthday',
    fig: "23 人時就超過一半",
  },
  {
    kicker: '1.5', title: "排容原理與配對問題", sub: "加起來，減去重疊，再加回來",
    body: `
      <p class="lede">對兩個事件，P(A ∪ B) = P(A) + P(B) − P(A ∩ B)。對 <i>n</i> 個事件，<b>排容原理</b> 是正負交替的：加上單個事件，減去兩兩交集，加上三三交集，依此類推。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P\Big(\bigcup_{i=1}^n A_i\Big) &= \sum_i P(A_i) - \sum_{i<j} P(A_i \cap A_j) \\ &\quad + \sum_{i<j<k} P(A_i \cap A_j \cap A_k) - \cdots\end{aligned}`)}</div>
      <p><b>配對問題</b>（皮耶·德·蒙莫爾，1708 年）。把 <i>n</i> 封信隨機放進 <i>n</i> 個寫好地址的信封。至少有一封信放進自己信封的機率是多少？</p>
      <p>令 A<sub><i>i</i></sub> 為「第 <i>i</i> 封信在第 <i>i</i> 個信封裡」。P(A<sub><i>i</i></sub>) = 1/<i>n</i>。任意指定的 <i>k</i> 封信全部配對成功的機率是 (<i>n</i> − <i>k</i>)!/<i>n</i>!，挑出它們的方法有 C(<i>n</i>, <i>k</i>) 種，所以第 <i>k</i> 項的和是 C(<i>n</i>, <i>k</i>)(<i>n</i> − <i>k</i>)!/<i>n</i>! = 1/<i>k</i>!：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&P(\text{at least one match}) \\ &\quad = 1 - \frac{1}{2!} + \frac{1}{3!} - \cdots + \frac{(-1)^{n+1}}{n!} \\ &\quad \longrightarrow 1 - \frac{1}{e} \approx ${f(M.LIMIT, 4)}\end{aligned}`)}</div>
      <p>這個級數是 1 − <i>e</i><sup>−1</sup> 的泰勒級數。它收斂得很快：到 <i>n</i> = 7 時，與極限已經吻合到小數點後 4 位，所以不論是 7 封信或 7 百萬封信，機率都大約是 ${f(100 * M.LIMIT, 0)}%。</p>
      <p>對 ${M.MATCH.n} 封信，機率是 ${f(M.pAnyMatch(M.MATCH.n), 4)}：${M.MATCH.n}! = 720 種排列中有 ${n0(M.DERANGE(M.MATCH.n))} 種沒有任何配對。圖中 ${M.MATCH.perms} 次洗牌裡有 ${M.anySoFar(M.MATCH.perms - 1)} 次至少有一封配對。</p>
`,
    cam: { target: [ST.match - 0.5, 3.0, 0], az: 0, el: 3, dist: 42 }, lit: 'limit', look: {}, scene: 'match',
    fig: "信放進信封",
  },
  {
    kicker: '1.6', title: "星與槓", sub: "有放回抽樣，不考慮順序",
    body: `
      <p class="lede">把 <i>k</i> 個相同的球放進 <i>n</i> 個可區分的盒子，有多少種放法？答案是抽樣表的第四項：C(<i>n</i> + <i>k</i> − 1, <i>k</i>)。</p>
      <p><b>編碼。</b>把每種放法寫成一列 ${S.k} 顆星（球）與 ${S.n - 1} 根槓（${S.n} 個盒子之間的隔板）。★★|★★★||★★ 表示 2、3、0、2。每一列 ${S.k} 顆星與 ${S.n - 1} 根槓，恰好對應一種放法，所以只要數有幾列：選出 ${S.n + S.k - 1} 個位置中的哪 ${S.n - 1} 個放槓。</p>
      <div class="eq">${tex(String.raw`\binom{n + k - 1}{n - 1} = \binom{${S.n + S.k - 1}}{${S.n - 1}} = ${M.WAYS}`)}</div>
      <p>若每個盒子至少要有一顆球，就先在每個盒子各放一顆，再把其餘 ${S.k - S.n} 顆任意放：C(${S.k - S.n} + ${S.n - 1}, ${S.n - 1}) = C(${S.k - 1}, ${S.n - 1}) = ${M.WAYS_POS} 種方法。</p>
      <p><b>對機率的警告。</b>如果球是隨機丟進去的，這 ${M.WAYS} 種放法的可能性 <i>並不</i> 相同。${S.k} 顆全部在 1 號盒只有一種方式，但一旦把球區分開，2、2、2、1 就有 7!/(2! 2! 2! 1!) = ${M.fact(7) / 8} 種方式。樸素定義需要可能性相同的結果，所以要把球標上記號再來數。物理學家把真正遵循這種計數方式的全同粒子稱為玻色子（玻色–愛因斯坦統計）。</p>
      <p>星與槓也能數整數解：<i>x</i><sub>1</sub> + ⋯ + <i>x</i><sub>${S.n}</sub> = ${S.k}，且每個 <i>x</i><sub><i>i</i></sub> ≥ 0，有 ${M.WAYS} 組解。</p>
`,
    cam: { target: [ST.stars, 0.9, 0], az: 0, el: 3, dist: 35 }, lit: 'code', look: {}, scene: 'stars',
    fig: "七顆球，四個盒子",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  // coins
  outcomes: { text: "公正硬幣擲三次：8 種結果，每種機率 1/8。黑色是正面，白色是反面。", facts: () => [['outcomes', '8'], ['each', f(1 / 8, 3)]] },
  eventA: { text: "A，至少兩個正面：陰影的列，以及紅色圓盤。P(A) = 4/8。", facts: () => [['|A|', `${M.NA}`], ['P(A)', f(M.NA / 8, 3)], ['P(A ∪ B)', f(M.NAorB / 8, 3)]] },
  eventB: { text: "B，第一次是正面：藍色圓盤。它與 A 重疊於 HHH、HHT 與 HTH。", facts: () => [['|B|', `${M.NB}`], ["|A ∩ B|", `${M.NAB}`], ['P(A ∩ B)', f(M.NAB / 8, 3)]] },
  toss: { text: "一次擲三枚硬幣，會隨機落在 8 種結果之一。擲很多次後，有一半落在 A 裡。", facts: s => { const k = M.tossIdx(M.clk(s, 'coins')); return [['toss', `${k + 1}`], ['outcome', M.word(M.OUT[M.TOSSES[k]])], ["目前為止落在 A", `${M.hitsA(k)} of ${k + 1}`]]; } },
  // tree
  branches: { text: "每個階段都讓路徑數相乘：3，然後 12，然後 24。", facts: () => [['shirts', '3'], ["× 褲子", '4'], ["× 鞋子", '2'], ['outfits', `${M.LEAVES}`]] },
  path: { text: "一套穿搭是從根到葉的一條路徑。", facts: s => { const j = M.leafIdx(M.clk(s, 'tree')), [a, b, c] = M.pathOf(j); return [['outfit', `${j + 1} of ${M.LEAVES}`], ['shirt', `${a + 1}`], ['pants', `${b + 1}`], ['shoes', `${c + 1}`]]; } },
  // pascal
  triangle: { text: "巴斯卡三角形的第 n 列列出 C(n, k)，也就是從 n 件中選 k 件的方法數。", facts: () => [["顯示的列", "0 到 8"], ['C(7, 3)', `${M.choose(7, 3)}`]] },
  row8: { text: "第 8 列：從 8 個人中選 0、1、…、8 人的方法數。合起來數遍了所有子集合。", facts: () => [...[0, 1, 2, 3, 4].map(k => [`C(8, ${k})`, `${M.choose(8, k)}`]), ['sum', `${2 ** 8}`]] },
  pascalRule: { text: "每一項是它上方兩項之和：第 8 個人要嘛在選出的組裡，要嘛不在。", facts: s => { const k = M.pascalK(M.clk(s, 'pascal')); return [[`C(8, ${k})`, `${M.choose(8, k)}`], [`C(7, ${k - 1})`, `${M.choose(7, k - 1)}`], [`C(7, ${k})`, `${M.choose(7, k)}`]]; } },
  // birthday
  curve: { text: "n 個人中至少有兩人同一天生日的機率，n 從 1 到 60。", facts: s => { const n = M.bdayN(M.clk(s, 'birthday')); return [['n', `${n}`], ['P(match)', f(M.pMatch(n), 4)], ['pairs', `${M.PAIRS(n)}`]]; } },
  half: { text: `在 n = ${H} 時，機率第一次超過 1/2。`, facts: () => [[`P(match)，n = ${H - 1}`, f(M.pMatch(H - 1), 4)], [`P(match)，n = ${H}`, f(M.pMatch(H), 4)]] },
  year: { text: "一年畫成 365 天的環，每個月初有一個刻度。", facts: () => [['days', '365'], ['P(a given day)', f(1 / 365, 5)]] },
  room: { text: `隨機抽出 ${H} 個人的房間，每個人落在自己的生日上。`, facts: s => { const k = M.roomN(M.clk(s, 'birthday')); return [["目前的人數", `${k}`], ['pairs', `${M.PAIRS(k)}`]]; } },
  shared: { text: "兩個人生在同一天。這個房間裡，在兩個不同的日子發生了這種情形。", facts: () => [["共同的生日", `${new Set(M.SHARED).size}`]] },
  // match
  pn: { text: "用排容原理算出的 n 封信至少一封配對的機率。", facts: () => [1, 2, 3, 4, 5, 6].map(n => [`n = ${n}`, f(M.pAnyMatch(n), 4)]) },
  limit: { text: "隨著 n 增大，機率穩定在 1 − 1/e。", facts: () => [["1 − 1/e", f(M.LIMIT, 6)], ["n = 7", f(M.pAnyMatch(7), 6)]] },
  envelopes: { text: "六個信封，地址是 1 到 6。", facts: () => [['orders', '720'], ["沒有配對", `${M.DERANGE(6)}`]] },
  letters: { text: "六封信被洗進信封；放進自己信封的信會變成紅色。", facts: s => { const k = M.permIdx(M.clk(s, 'match')); return [['shuffle', `${k + 1}`], ['matches', `${M.matchesOf(M.PERMS[k])}`], ["目前為止至少一封", `${M.anySoFar(k)} of ${k + 1}`]]; } },
  // stars
  boxes: { text: "四個可以區分的盒子。", facts: () => [['boxes', `${S.n}`]] },
  balls: { text: "七顆不能區分的球：只有每個盒子裡的個數有意義。", facts: s => { const w = M.PLAYED[M.starIdx(M.clk(s, 'stars'))]; return w.map((c, i) => [`box ${i + 1}`, `${c}`]); } },
  code: { text: "每種放法是一列 7 顆星與 3 根槓。從 10 個位置中選出槓的 3 個位置，就決定了一種放法。", facts: () => [['places', `${S.n + S.k - 1}`], ['C(10, 3)', `${M.WAYS}`], ["沒有空盒", `${M.WAYS_POS}`]] },
};
