// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const big = n => n >= 1e6 ? `10<sup>${Math.round(Math.log10(n))}</sup>` : n.toLocaleString('en-US');
const growthTable = `<table class="data"><tr><th>成長率</th>${M.TABLE_N.map(n => `<th>n = ${big(n)}</th>`).join('')}</tr>${M.GROWTH.map(G => `<tr><td>${G.big}</td>${M.TABLE_N.map(n => `<td>${M.dur(M.secs(G.f, n))}</td>`).join('')}</tr>`).join('')}</table>`;
const R = M.MASTER;

export const PAGES = [
  {
    kicker: "第 1 章", title: "演算法分析", sub: "計算步數,以及它們如何成長",
    body: `
      <p class="lede"><b>演算法</b>是解決某個問題的一串有限而精確的步驟。兩個演算法可以解決同一個問題,成本卻差很多,而<b>分析</b>能在執行任何程式碼之前預測這個成本。</p>
      <p>這張圖在同一份已排序的 ${M.COVER_A.length} 個數字中搜尋 ${M.COVER_T} 兩次。<b>線性搜尋</b>(上方)從前面開始一次檢查一個元素,需要 ${M.COVER_LIN.cmp} 次比較。<b>二分搜尋</b>(下方)檢查剩下範圍的中間,並丟掉不可能包含目標的那一半:${M.COVER_BIN.cmp} 次比較。</p>
      <p>列表越長,差距越大。在最差情況下,線性搜尋需要 n 次比較,二分搜尋需要 ⌊log₂ n⌋ + 1 次:</p>
      <table class="data"><tr><th>n</th><th>線性</th><th>二分</th></tr>${M.SIZES.map(n => `<tr><td>${big(n)}</td><td>${M.worstLinear(n).toLocaleString('en-US')}</td><td>${M.worstBinary(n)}</td></tr>`).join('')}</table>
      <p>本章就是用來做這種比較的語言:計算步數(1.1)、成長率(1.2)、Big-O、Ω 與 Θ(1.3)、最佳、最差與平均情況(1.4)、遞迴演算法的遞迴關係式(1.5–1.6),以及攤銷成本(1.7)。全章的程式碼都是 Python。</p>
`,
    cam: cam([ST.cover, -0.4, 0], 42), lit: 'cBin', look: { p: 0 }, scene: 'cover',
    fig: "線性搜尋對上二分搜尋",
  },
  {
    kicker: '1.1', title: "計算步數", sub: "成本模型,以及 T(n)",
    body: `
      <p class="lede">要分析一個演算法,就把它的<b>基本步驟</b>(一個算術運算、一次比較、一次指定、一次對串列的索引)數出來,寫成<b>輸入大小 n</b> 的函數。每個基本步驟都假設花費相同的固定時間。這個函數就是執行時間 <b>T(n)</b>。</p>
      ${pre(M.PAIRS, i => i === 5 ? "被計數的步驟" : '')}
      <p>當 i = 0 時,內層迴圈執行 n − 1 次,當 i = 1 時執行 n − 2 次,依此類推直到 0 次,所以被計數的那一步會執行</p>
      <p class="eq">(n − 1) + (n − 2) + … + 1 + 0 = n(n − 1)/2</p>
      <p>次。圖中的 ${M.PAIRS_N} 個元素,就是 ${M.PAIRS_COUNT} 次:每一對滿足 i &lt; j 的 (i, j) 各對應一片紙片,排成的三角形剛好是 n × n 方陣的一半。</p>
      <p>精確的次數取決於什麼算一個步驟,但每種合理的選擇都得到 n²/2 加上成長較慢的項。成長的<b>形狀</b>(這裡是二次)不論怎麼選步驟、換什麼機器都不會變。一個迴圈執行 n 次、內部只做固定工作,是<b>線性</b>的;兩層對 n 的巢狀迴圈是<b>二次</b>的;每次把範圍減半的迴圈,大約執行 log₂ n 次。</p>
`,
    cam: cam([ST.count + 2.1, 0.1, 0], 38), lit: 'ctPairs', look: { p: 1 }, scene: 'count',
    fig: "每一對只算一次:n(n − 1)/2",
  },
  {
    kicker: '1.2', title: "成長率", sub: "log n、n、n log n、n²、2ⁿ",
    body: `
      <p class="lede">對於很大的輸入,成長最快的那一項決定了執行時間。常見的成長率,由慢到快:<b>常數</b> 1、<b>對數</b> log n、<b>線性</b> n、<b>線性對數</b> n log n、<b>二次</b> n²、<b>三次</b> n³、<b>指數</b> 2ⁿ 與<b>階乘</b> n!。</p>
      <p>圖中 n 從 1 掃到 20。在 n = 20 時,log₂ n 是 ${M.GROWTH[0].f(20).toFixed(1)},n log₂ n 是 ${Math.round(M.GROWTH[2].f(20))},n² 是 ${M.GROWTH[3].f(20)},而 2ⁿ 早已衝出紙面:它是 ${M.GROWTH[4].f(20).toLocaleString('en-US')}。</p>
      <p>以每秒十億個步驟計算,各自所需的時間:</p>
      ${growthTable}
      <p>更快的電腦只是把每一列乘上同一個常數,無法讓演算法移到更好的一列;只有更好的演算法才能。這就是分析會捨去常數因子、只保留成長率的原因。</p>
`,
    cam: cam([ST.growth + 0.3, 0.2, 0], 28), lit: 'gBoard', look: { p: 2 }, scene: 'growth',
    fig: "同一張紙上的五種成長率",
  },
  {
    kicker: '1.3', title: "Big-O、Ω 與 Θ", sub: "從某個 n₀ 起成立的界限",
    body: `
      <p class="lede"><b>漸近符號</b>表示成長率,同時忽略常數因子與小的輸入。</p>
      <p>若存在正常數 c 與 n₀,使得對每個 n ≥ n₀ 都有 f(n) ≤ c·g(n),則 <b>f(n) 為 O(g(n))</b>(上界)。</p>
      <p>若存在正常數 c 與 n₀,使得對每個 n ≥ n₀ 都有 f(n) ≥ c·g(n),則 <b>f(n) 為 Ω(g(n))</b>(下界)。</p>
      <p>若 f(n) 同時是 O(g(n)) 與 Ω(g(n)),則 <b>f(n) 為 Θ(g(n))</b>(緊密界限)。</p>
      <p>這張圖證明 f(n) = ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} 是 Θ(n²)。<b>上界:</b>取 c = ${M.BIG.hi}。${M.BIG.hi}n² ≥ ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} 等價於 n² − ${M.BIG.b}n − ${M.BIG.c} ≥ 0,從 n = ${M.BIG_N0} 起成立(在 n = ${M.BIG_N0 - 1} 時,f 是 ${M.bigF(M.BIG_N0 - 1)},而 ${M.BIG.hi}n² 只有 ${M.BIG.hi * (M.BIG_N0 - 1) ** 2};在 n = ${M.BIG_N0} 時,f 是 ${M.bigF(M.BIG_N0)},${M.BIG.hi}n² 是 ${M.BIG.hi * M.BIG_N0 ** 2})。<b>下界:</b>取 c = ${M.BIG.lo}:對每個 n ≥ 1,${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} ≥ ${M.BIG.lo}n²。</p>
      <p>同樣的步驟可以證明任何 d 次多項式都是 Θ(n<sup>d</sup>)。從這些定義可推得的規則:常數因子可以捨去(5n² 是 Θ(n²));在一個和中,成長最快的項勝出(n² + n log n 是 Θ(n²));對數的底不重要(log₂ n 與 log₁₀ n 只差常數因子 log₂ 10)。</p>
      <p>Big-O 只是上界:n 也是 O(n²),這是對的,但很寬鬆。當界限很緊密時,用 Θ 就能表達。</p>
`,
    cam: cam([ST.bigo + 0.3, 0.2, 0], 27), lit: 'bHi', look: { p: 3 }, scene: 'bigo',
    fig: "f(n) 被夾在 3n² 與 4n² 之間",
  },
  {
    kicker: '1.4', title: "最佳、最差與平均情況", sub: "相同的輸入大小,不同的輸入",
    body: `
      <p class="lede">大小相同的輸入,成本可能不同。<b>最差情況</b>是在所有大小為 n 的輸入中步數最多的,<b>最佳情況</b>是最少的,而<b>平均情況</b>是在假設的輸入分布下的期望步數。</p>
      ${pre(M.LINEAR)}
      <p>在圖中的 ${M.CASE_A.length} 個值上做線性搜尋:搜尋第一個元素 ${M.CASES[0].t},需要 ${M.CASES[0].cmp} 次比較(最佳情況,Θ(1))。搜尋最後一個元素 ${M.CASES[1].t},需要 ${M.CASES[1].cmp} 次;搜尋不存在的 ${M.CASES[2].t},也需要 ${M.CASES[2].cmp} 次(最差情況,Θ(n))。</p>
      <p>如果目標存在,且在 n 個位置上出現的機率相同,則期望比較次數是 (1 + 2 + … + n)/n = (n + 1)/2:這裡是 ${M.AVG_HIT}。平均情況是 Θ(n),只有最差情況的一半。</p>
      <p>最差情況是通常採用的保證:它涵蓋每一種輸入,不需要假設會出現哪些輸入,而且對許多演算法來說,它也是常見的情況。</p>
`,
    cam: cam([ST.cases - 0.4, -0.4, 0], 29), lit: 'csList', look: { p: 4 }, scene: 'cases',
    fig: "線性搜尋:最佳、最差、不存在",
  },
  {
    kicker: '1.5', title: "遞迴關係式", sub: "遞迴演算法的成本",
    body: `
      <p class="lede">遞迴演算法的執行時間是一個<b>遞迴關係式</b>:T(n) 以較小輸入上的 T 來定義。</p>
      ${pre(M.MERGE)}
      <p>合併排序對兩半各做一次遞迴呼叫,再用約 n 個步驟合併,所以</p>
      <p class="eq">T(n) = 2T(n/2) + n,   T(1) = 1</p>
      <p><b>遞迴樹</b>把每一次呼叫畫成一個節點,節點裡是它的輸入大小。第 0 層是一次大小為 ${M.REC_N} 的呼叫;第 1 層是兩次大小為 ${M.REC_N / 2} 的呼叫;第 ℓ 層有 2<sup>ℓ</sup> 次大小為 n/2<sup>ℓ</sup> 的呼叫。因此每一層做的工作都是 2<sup>ℓ</sup> · n/2<sup>ℓ</sup> = n,而對半切到大小為 1 需要 log₂ n 層,所以共有 log₂ n + 1 層。</p>
      <p>當 n = ${M.REC_N}:${M.REC_LEVELS} 層 × ${M.REC_N} = ${M.REC_TOTAL},與由遞迴關係式算出的 T(${M.REC_N}) 相符。一般而言 T(n) = n(log₂ n + 1),也就是 <b>Θ(n log n)</b>。</p>
      <p>從樹上看出的猜測,可以用<b>歸納法</b>(代入法)來證明:假設較小輸入滿足該界限,再證明遞迴關係式仍維持它。</p>
`,
    cam: cam([ST.recur + 0.6, 0, 0], 33), lit: 'rcTree', look: { p: 5 }, scene: 'recur',
    fig: "合併排序的遞迴樹,一層一層看",
  },
  {
    kicker: '1.6', title: "主定理", sub: 'T(n) = aT(n/b) + f(n)',
    body: `
      <p class="lede">許多分治演算法把問題切成 <b>a</b> 個大小為 <b>n/b</b> 的子問題,並用 <b>Θ(n<sup>d</sup>)</b> 的工作來切分與合併。<b>主定理</b>藉由問遞迴樹中的工作量落在哪裡,來解出這種遞迴關係式。</p>
      <p>第 ℓ 層有 a<sup>ℓ</sup> 個大小為 n/b<sup>ℓ</sup> 的子問題,所以它做 a<sup>ℓ</sup>(n/b<sup>ℓ</sup>)<sup>d</sup> = n<sup>d</sup>(a/b<sup>d</sup>)<sup>ℓ</sup> 的工作:一個公比為 a/b<sup>d</sup> 的等比級數。</p>
      <table class="data"><tr><th>情形</th><th>每層的工作量</th><th>T(n)</th></tr>
        <tr><td>a &lt; b<sup>d</sup></td><td>遞減:根主導</td><td>Θ(n<sup>d</sup>)</td></tr>
        <tr><td>a = b<sup>d</sup></td><td>每一層相等</td><td>Θ(n<sup>d</sup> log n)</td></tr>
        <tr><td>a &gt; b<sup>d</sup></td><td>遞增:葉節點主導</td><td>Θ(n<sup>log_b a</sup>)</td></tr></table>
      <p>這張圖畫出 n = ${M.MASTER_N} 時每一層的工作量,每個遞迴關係式各用自己的比例尺:${R.map(r => `${r.src} does ${r.levels.join(', ')}`).join('; ')}。</p>
      <p>二分搜尋 T(n) = T(n/2) + 1,有 a = 1 = 2⁰:Θ(log n)。Karatsuba 乘法 T(n) = 3T(n/2) + n,有 3 &gt; 2:Θ(n<sup>log₂ 3</sup>) ≈ Θ(n<sup>1.585</sup>)。</p>
      <p>這個定理需要子問題大小相等。T(n) = T(n − 1) + n(插入排序的最差情況)是用減法而非除法縮小:展開後得到 n + (n − 1) + … + 1 = Θ(n²)。</p>
`,
    cam: cam([ST.master, 0.3, 0], 40), lit: 'msEven', look: { p: 6 }, scene: 'master',
    fig: "每層的工作量,三個遞迴關係式",
  },
  {
    kicker: '1.7', title: "攤銷分析", sub: "一連串操作的平均成本",
    body: `
      <p class="lede">有些操作通常很便宜,偶爾很昂貴。<b>攤銷分析</b>是為任意 n 個操作所組成的序列求總成本的界限,再除以 n。與平均情況不同,它不對輸入做任何假設:它是對整個序列的最差情況保證。</p>
      ${pre(M.APPEND)}
      <p><b>動態陣列</b>(Python 的 list、Java 的 ArrayList)把元素放在固定大小的區塊裡。區塊滿了之後,append 會配置一個<b>兩倍</b>大的新區塊,並把所有元素複製過去。那一次 append 的成本是 Θ(n)。</p>
      <p>這張圖從容量 1 開始,附加 1 到 ${M.AM_N}。調整大小時複製了 ${M.AM.steps.filter(s => s.copy).map(s => s.copy).join(' + ')} = ${M.AM.copies} 個元素;加上 ${M.AM_N} 次寫入,總成本是 ${M.AM.cost},平均每次附加約 ${(M.AM.cost / M.AM_N).toFixed(1)}。</p>
      <p><b>聚合法:</b>在 n 次附加中,複製的總數是 1 + 2 + 4 + … + 2ᵏ,其中 2ᵏ &lt; n,總和小於 2n。再加上 n 次寫入,總成本低於 3n,所以每次附加是 <b>O(1) 攤銷</b>。</p>
      <p>如果改成每次增加固定的量(比方一次 10 格),在 n 次附加中大約複製 n²/20 個元素:攤銷後為 Θ(n)。是加倍才讓它成為常數。</p>
`,
    cam: cam([ST.amort + 0.9, -2.4, 0], 44), lit: 'amArr', look: { p: 7 }, scene: 'amort',
    fig: "動態陣列隨填滿而加倍",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cLin: { text: "線性搜尋從前面開始逐一檢查每個元素,直到找到目標:最多 n 次比較。", facts: () => [["比較次數,對於 " + M.COVER_T, M.COVER_LIN.cmp], ["最壞情況", `${M.COVER_A.length}`]] },
  cBin: { text: "二分搜尋需要已排序的列表。每次與中間元素比較,就排除剩下的一半(變暗)。", facts: () => [["比較次數,對於 " + M.COVER_T, M.COVER_BIN.cmp], ["探測過的中間值", M.COVER_BIN.mids.join(', ')], ["最壞情況", M.worstBinary(M.COVER_A.length)]] },
  ctList: { text: "列表:i(紅色)選出一對中的第一個元素,j(藍色)選出之後的每一個元素。", facts: nowFacts('count') },
  ctPairs: { text: "每計入一對就有一片紙片。第 i 列放的是 j > i 的各對 (i, j):形成一個三角形,是 n × n 的一半。", facts: () => [['n', M.PAIRS_N], ['pairs', M.PAIRS_COUNT], ['n²/2', M.PAIRS_N ** 2 / 2]] },
  gBoard: { text: "五種成長率的步數與輸入大小的關係。常數因子會讓曲線上移或下移,但永遠不會改變在 n 很大時誰勝出。", facts: s => { const n = M.growthN(s); return M.GROWTH.map(G => [G.name, (+G.f(n).toFixed(1)).toLocaleString('en-US')]); } },
  gN: { text: "目前的輸入大小,以及每個函數在該處的值。", facts: s => [['n', M.growthN(s).toFixed(1)]] },
  bF: { text: `f(n) = ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c}:Θ(n²)。`, facts: s => { const n = M.bigN(s); return [['n', n.toFixed(1)], ['f(n)', M.bigF(n).toFixed(0)]]; } },
  bHi: { text: `c·g(n),其中 c = ${M.BIG.hi}、g(n) = n²。從 n₀ = ${M.BIG_N0} 起它一直在 f 之上,這正是 O(n²) 所要求的。`, facts: () => [[`f(${M.BIG_N0 - 1})`, M.bigF(M.BIG_N0 - 1)], [`${M.BIG.hi}·${M.BIG_N0 - 1}²`, M.BIG.hi * (M.BIG_N0 - 1) ** 2], [`f(${M.BIG_N0})`, M.bigF(M.BIG_N0)], [`${M.BIG.hi}·${M.BIG_N0}²`, M.BIG.hi * M.BIG_N0 ** 2]] },
  bLo: { text: `c·g(n),其中 c = ${M.BIG.lo}:對每個 n ≥ 1 都在 f 之下,所以 f 是 Ω(n²)。兩者合起來:Θ(n²)。`, facts: () => [['c', M.BIG.lo], ['n₀', 1]] },
  bN0: { text: "n₀:界限只需要從這裡開始成立。小的輸入不算。", facts: () => [['n₀', M.BIG_N0]] },
  csList: { text: "對六個值做線性搜尋。比較次數取決於目標在哪裡,而不只是 n。", facts: nowFacts('cases') },
  csT: { text: "三個目標:第一個元素(最佳情況)、最後一個,以及不存在的一個(兩者都是最差情況)。", facts: () => M.CASES.map(c => [`${c.t}`, c.cmp > 1 ? `${c.cmp} comparisons` : "1 次比較"]) },
  rcTree: { text: "在 n = 8 上,合併排序的每一次呼叫與它的輸入大小。每一層總共做 n 的工作;共有 log₂ n + 1 層。", facts: () => [['levels', M.REC_LEVELS], ["每層的工作量", M.REC_N], ['total', M.REC_TOTAL]] },
  msLeaf: { text: `${R[0].src}:每一層做的工作是上一層的兩倍,所以葉節點的 ${MAX(R[0])} 超過其餘所有層。`, facts: () => [["每層", R[0].levels.join(', ')], ['total', R[0].total], ['solution', R[0].ans]] },
  msEven: { text: `${R[1].src}:每一層做相同的工作 n,共有 log n + 1 層。`, facts: () => [["每層", R[1].levels.join(', ')], ['total', R[1].total], ['solution', R[1].ans]] },
  msRoot: { text: `${R[2].src}:每一層做的工作是上一層的一半,所以根的 n² 主導。`, facts: () => [["每層", R[2].levels.join(', ')], ['total', R[2].total], ['solution', R[2].ans]] },
  amArr: { text: "動態陣列:滿了之後就加倍並複製。偶爾發生的昂貴附加,由許多便宜的附加來分擔。", facts: nowFacts('amort') },
};
function MAX(r) { return Math.max(...r.levels); }
