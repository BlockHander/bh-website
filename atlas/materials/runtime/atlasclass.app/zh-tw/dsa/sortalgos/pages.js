// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const R = Object.fromEntries(M.RACE.map(r => [r.k, r]));

export const PAGES = [
  {
    kicker: "第 5 章", title: "排序", sub: "把 n 個項目排成順序",
    body: `
      <p class="lede"><b>排序</b>把一個序列排成順序。它是計算機科學中研究最多的問題,因為一旦資料排好序,許多其他事情都變得容易:二分搜尋、找出重複項、中位數、合併兩個串列。</p>
      <p>這張圖是<b>快速排序</b>的核心:一次<b>分割</b>。最後一個元素 ${M.PART.at(-1)} 是<b>樞紐</b>。用兩個索引掃描一趟,把每個比它小的元素移到左部分(藍色),再把樞紐放進兩個部分之間:</p>
      ${pre(M.PARTITION)}
      <p>${list(M.PART)} 在 ${M.PART_RUN.cmp} 次比較後變成 ${list(M.PART_RUN.a)}。樞紐現在位於索引 ${M.PART_RUN.at},也就是它的最終位置,而且兩側再也不需要看對方一眼。</p>
      <p>本章用比較來排序,包括插入排序(5.1)、合併排序(5.2)、快速排序(5.3–5.4)與堆積排序(5.5);證明沒有任何比較式排序能優於 n log n(5.6);然後用不比較的方式打敗它(5.7),最後把它們全部比較一番(5.8)。</p>
`,
    cam: cam([ST.cover, -1.7, 0], 28), lit: 'cvArr', look: { p: 0 }, scene: 'cover',
    fig: "圍繞樞紐的一次分割",
  },
  {
    kicker: '5.1', title: "插入排序", sub: "簡單、穩定,而且是二次的",
    body: `
      <p class="lede"><b>插入排序</b>在左邊逐步增長一個已排序的部分。每一步取下一個元素,也就是<b>鍵</b>,把較大的已排序元素向右平移一格,直到鍵的位置空出來。</p>
      ${pre(M.INSERTION)}
      <p>排序 ${list(M.INS)} 需要 ${M.INS_RUN.cmp} 次比較與 ${M.INS_RUN.shifts} 次平移。每一次平移會修正一個<b>逆序對</b>(順序顛倒的一對),而這個串列恰好有 ${M.INS_INV} 個。</p>
      <p>反向排列的串列有 n(n − 1)/2 個逆序對,所以最差情況是 <b>Θ(n²)</b>;隨機串列平均約有 n²/4 個,仍然是 Θ(n²)。已經排好序的串列一個也沒有:Θ(n)。插入排序在小型或接近排好序的輸入上很快,這就是函式庫的排序對短的片段使用它的原因。</p>
      <p>它是<b>原地</b>排序(O(1) 額外記憶體),而且是<b>穩定</b>的:相等的鍵維持原本的順序,因為鍵只會越過嚴格較大的元素。當先後依不同欄位排序紀錄時(比方先依姓名,再依成績),穩定性很重要。</p>
`,
    cam: cam([ST.insertion + 0.6, -0.6, 0], 22), lit: 'isArr', look: { p: 1 }, scene: 'insertion',
    fig: "插入排序,一個鍵一個鍵地做",
  },
  {
    kicker: '5.2', title: "合併排序", sub: "分割、排序、合併",
    body: `
      <p class="lede"><b>合併排序</b>把串列切成兩半,以遞迴方式排序每一半,再把兩個已排序的半部<b>合併</b>。只有一個元素的串列本來就是已排序的。</p>
      ${pre(M.MERGE)}
      <p>合併只需要看兩個最前面的元素:取較小的,把那一側往前推進,重複。把 ${list(M.ML)} 與 ${list(M.MR)} 合併得到 ${list(M.MERGED.out)},用了 ${M.MERGED.cmp} 次比較;絕不會超過 n − 1 次,因為每次比較都會輸出一個元素。使用 ≤(平手時從左邊取)讓合併排序是<b>穩定</b>的。</p>
      <p>遞迴樹(1.5)有 log₂ n 層,每層做 n 的工作:<b>每種情況都是 Θ(n log n)</b>,不論最佳、最差或平均。代價是記憶體:合併到新串列需要 <b>Θ(n)</b> 的額外空間。</p>
      <p>合併排序也是鏈結串列,以及大到記憶體放不下的資料(<b>外部排序</b>)的自然選擇:它只需要把每一段從頭到尾讀一遍。Python 的排序(Timsort)與 Java 對物件的排序,是利用已經有序的片段的合併排序。</p>
`,
    cam: cam([ST.merge - 0.6, -1.6, 0], 28), lit: 'mgOut', look: { p: 2 }, scene: 'merge',
    fig: "合併兩個已排序的半部",
  },
  {
    kicker: '5.3', title: "快速排序", sub: "分割,然後遞迴",
    body: `
      <p class="lede"><b>快速排序</b>圍繞樞紐做分割,讓樞紐落在它的最終位置,然後以遞迴方式排序兩側。不需要合併:當兩側都排好序,整體也就排好了。</p>
      ${pre(M.QUICK)}
      <p>這張圖排序 ${list(M.QS)}:每次分割(一次一個,並標出它的範圍)讓一個樞紐定位成藍色,而只有一個元素的範圍已經完成。整個排序共需 ${M.QS_RUN.cmp} 次比較。</p>
      <p>當樞紐大致把串列切成兩半時,遞迴深度是 log₂ n 層,每層約 n 次比較:<b>Θ(n log n)</b>。在隨機輸入上,這是期望情況:約 2n ln n ≈ 1.39 n log₂ n 次比較。</p>
      <p>快速排序是原地排序(只用到遞迴堆疊,切分平衡時為 O(log n)),而且它的內層迴圈是緊湊的掃描,所以實務上通常是最快的比較式排序。它<b>不穩定</b>:交換會把元素帶過相等的元素。Java 對基本型別的排序是快速排序(使用兩個樞紐)。</p>
`,
    cam: cam([ST.quick + 0.1, -0.6, 0], 26), lit: 'qsArr', look: { p: 3 }, scene: 'quick',
    fig: "快速排序,一個分割一個分割地進行",
  },
  {
    kicker: '5.4', title: "快速排序的最差情況", sub: "壞的樞紐,以及隨機的樞紐",
    body: `
      <p class="lede">快速排序的好壞,完全取決於它的樞紐。如果樞紐總是最大(或最小)的元素,一側會得到 n − 1 個元素,另一側則一個也沒有。</p>
      <p>以最後一個元素當樞紐,在<b>已排序的輸入</b>上恰好就是這種情況。在 ${list(M.SORTED)} 上,每次分割只移除它的樞紐:${M.WORST_N - 1} + ${M.WORST_N - 2} + … + 1 = ${M.WORST.cmp} 次比較,即 n(n − 1)/2,相較之下,打亂的 ${list(M.QS)} 只要 ${M.TYPICAL.cmp} 次。遞迴深度達 n − 1 層。</p>
      <p>在 n = ${M.BIG_N.toLocaleString('en-US')} 時:已排序的輸入需要 ${M.BIG_SORTED.cmp.toLocaleString('en-US')} 次比較,遞迴深達 ${M.BIG_SORTED.depth} 層(足以撞到 Python 預設的遞迴上限 1,000),而打亂的輸入只要 ${M.BIG_SHUF.cmp.toLocaleString('en-US')} 次。</p>
      <p>解決辦法是選擇樞紐,讓沒有任何固定的輸入是壞的:<b>隨機樞紐</b>(對<b>每個</b>輸入期望都是 Θ(n log n);最差情況需要的是運氣不好,而不是資料不好),或<b>三數取中</b>(第一個、中間、最後一個)。先對較小的一側遞迴,可以讓堆疊保持 O(log n)。<b>Introsort</b>(C++ 的 std::sort 常見的實作方式)在遞迴太深時會切換成堆積排序,保證 O(n log n)。</p>
`,
    cam: cam([ST.worst - 1.0, 0, 0], 28), lit: 'wsArr', look: { p: 4 }, scene: 'worst',
    fig: "在已排序輸入上的快速排序",
  },
  {
    kicker: '5.5', title: "堆積排序", sub: "一個堆積,從頂端逐一清空",
    body: `
      <p class="lede"><b>堆積排序</b>先把陣列原地變成<b>最大堆積</b>(4.6),然後重複把根上的最大值交換到陣列尾端,把堆積縮小一格,並讓新的根下沉。</p>
      ${pre(M.HEAPSORT)}
      <p>這張圖排序 ${list(M.HS)}。建立堆積是 O(n)(4.7)。n − 1 次取出的每一次最多下沉 log₂ n 層,所以堆積排序<b>在最差情況下是 Θ(n log n)</b>,以 O(1) 額外記憶體<b>原地</b>排序,而且不需要遞迴。這裡它做了 ${M.HS_RUN.cmp} 次比較。</p>
      <p>它擁有合併排序的保證,卻不需要額外記憶體,並用在這些保證很重要的地方(introsort 的備用方案、嵌入式系統)。實務上它比快速排序慢,因為下沉會在陣列相距很遠的部分之間跳躍,而快取處理這種情況的效果很差。它不是穩定的。</p>
`,
    cam: cam([ST.heapsort, -0.8, 0], 27), lit: 'hsArr', look: { p: 5 }, scene: 'heapsort',
    fig: "堆積排序:先建立,再取出",
  },
  {
    kicker: '5.6', title: "下界", sub: "為什麼比較式排序需要 n log n",
    body: `
      <p class="lede">只靠比較元素的排序,能不能比 n log n 更好?不能。對大小為 n 的輸入,每個比較式排序都可以畫成一棵<b>決策樹</b>:每個內部節點是一次比較,每個分支是一個答案,每個葉節點是一種排列順序。</p>
      <p>這張圖是三個元素 a、b、c 的決策樹。對 a = ${M.DT_IN.a}、b = ${M.DT_IN.b}、c = ${M.DT_IN.c},這些答案在 ${M.DT.out.length} 次比較後通往葉節點 c &lt; a &lt; b。對一個輸入執行排序,就是沿著一條從根到葉的路徑走,所以最差情況的比較次數就是樹的高度。</p>
      <p>正確的排序必須能輸出 n! 種排列中的每一種,所以它的樹至少有 n! 個葉節點。高度為 h 的二元樹最多有 2<sup>h</sup> 個葉節點,所以</p>
      <p class="eq">2<sup>h</sup> ≥ n!   所以   h ≥ log₂(n!) = Ω(n log n)</p>
      <p>因為 n! 中較大的那一半因數,每一個至少是 n/2,所以 n! ≥ (n/2)<sup>n/2</sup>。</p>
      <table class="data"><tr><th>n</th><th>⌈log₂ n!⌉:所需的比較次數</th><th>n log₂ n</th></tr>${M.LB_N.map(n => `<tr><td>${n.toLocaleString('en-US')}</td><td>${Math.ceil(M.log2fact(n)).toLocaleString('en-US')}</td><td>${Math.round(n * Math.log2(n)).toLocaleString('en-US')}</td></tr>`).join('')}</table>
      <p>所以合併排序與堆積排序在比較式排序中是<b>漸近最佳</b>的。這個界限對於會檢視鍵內部的排序完全沒有任何限制。</p>
`,
    cam: cam([ST.bound + 0.4, -0.2, 0], 22), lit: 'dtTree', look: { p: 6 }, scene: 'bound',
    fig: "三個元素的決策樹",
  },
  {
    kicker: '5.7', title: "不用比較的排序", sub: "計數排序與基數排序",
    body: `
      <p class="lede">如果鍵是小的整數,排序可以把它們當成索引,而不是互相比較,並且打敗 n log n。</p>
      ${pre(M.COUNTING)}
      <p><b>計數排序</b>數出 0 … k − 1 中每個值出現幾次,再依序把它們寫出來:<b>Θ(n + k)</b>。當 k 是 O(n) 時它是線性的,而當 k 很大時就沒用了(32 位元整數會需要 2³² 個計數器)。用累計總數來放置整筆紀錄的版本是穩定的。</p>
      ${pre(M.RADIX_CODE)}
      <p><b>基數排序</b>一次依一個位數排序,<b>從最低位開始</b>,每個位數用穩定的排序。這張圖排序 ${list(M.RADIX)}:依個位變成 ${list(M.RADIX_RUN[0].a)},依十位變成 ${list(M.RADIX_RUN[1].a)},依百位變成 ${list(M.RADIX_RUN[2].a)}。每一趟在相同位數之間都保留上一趟的順序,這就是這些趟合起來就是完整排序的原因。</p>
      <p>以 b 進位、d 位數來看,基數排序的成本是 <b>Θ(d(n + b))</b>:對固定長度的鍵,它對 n 是線性的。它能排序整數、固定長度的字串與日期;但無法依任意的比較來排序。</p>
`,
    cam: cam([ST.radix, -0.3, 0], 27), lit: 'rxBk', look: { p: 7 }, scene: 'radix',
    fig: "基數排序,一位數一位數地做",
  },
  {
    kicker: '5.8', title: "選擇一種排序", sub: "同一份輸入上的每個演算法",
    body: `
      <p class="lede">這張圖用本章的每個演算法排序同樣 ${M.RACE_N} 個打亂的值,並計算比較次數:插入排序 ${R.ins.cmp},合併排序 ${R.mrg.cmp},快速排序 ${R.qck.cmp},堆積排序 ${R.hp.cmp}。快速排序在同樣的值已排序時:${R.qsw.cmp}。作為參考,n log₂ n = ${M.RACE_NLOGN},下界 ⌈log₂ ${M.RACE_N}!⌉ = ${M.RACE_LB}。</p>
      <table class="data"><tr><th>排序</th><th>最佳</th><th>平均</th><th>最差</th><th>額外記憶體</th><th>穩定</th></tr>
        <tr><td>插入</td><td>Θ(n)</td><td>Θ(n²)</td><td>Θ(n²)</td><td>O(1)</td><td>是</td></tr>
        <tr><td>合併</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n)</td><td>是</td></tr>
        <tr><td>快速</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n²)</td><td>O(log n) 堆疊</td><td>否</td></tr>
        <tr><td>堆積</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>O(1)</td><td>否</td></tr>
        <tr><td>計數 / 基數</td><td colspan="3">Θ(n + k) / Θ(d(n + b))</td><td>Θ(n + k)</td><td>是</td></tr></table>
      <p>比較次數並不是全部的成本(快速排序的移動既便宜又對快取友善),但大致的趨勢是對的:當 n 增大時,二次的排序會輸得很慘。實務上,使用程式語言內建的排序;要知道它提供哪些保證(Python 的 sorted 是穩定的,且為 O(n log n)),只有在鍵是小的整數時,才去用線性時間的排序。</p>
`,
    cam: cam([ST.race - 1.6, -0.8, 0], 29), lit: 'rcBars', look: { p: 8 }, scene: 'race',
    fig: "比較次數,每種排序,同一份輸入",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvArr: { text: "Lomuto 分割:i(藍色)標出較小部分的末端,j(紅色)負責掃描。較小的元素被交換到 i。", facts: nowFacts('cover') },
  isArr: { text: "插入排序:鍵(紅色)被取出,較大的已排序元素向右平移,而它落進空位。", facts: () => [['comparisons', M.INS_RUN.cmp], ['shifts', M.INS_RUN.shifts], ['inversions', M.INS_INV]] },
  mgIn: { text: "兩個已排序的半部。i 與 j 指向它們最前面的元素;只有這兩個會被比較。", facts: nowFacts('merge') },
  mgOut: { text: "合併後的輸出,由左向右建立。", facts: () => [['result', list(M.MERGED.out)], ['comparisons', M.MERGED.cmp]] },
  qsArr: { text: "快速排序:每次分割讓樞紐(藍色)定位,並把範圍分成兩部分。", facts: nowFacts('quick') },
  wsArr: { text: "已排序的輸入並以最後一個元素當樞紐:每次分割只剝掉一個元素。", facts: () => [["比較次數,已排序", M.WORST.cmp], ["比較次數,打亂", M.TYPICAL.cmp], ["n(n − 1)/2", M.worstCmp(M.WORST_N)]] },
  hsTree: { text: "陣列中屬於堆積的部分,畫成樹。它的根永遠是剩下最大的元素。", facts: nowFacts('heapsort') },
  hsArr: { text: "陣列本身。已排序的部分(藍色)從右端開始增長。", facts: () => [['input', list(M.HS)], ['comparisons', M.HS_RUN.cmp]] },
  dtTree: { text: "每個橢圓是一次比較;每個葉節點是一種排列順序。一次排序的執行是一條路徑;3! = 6 個葉節點迫使高度 ≥ 3。", facts: () => [['leaves', 6], ['height', 3], ["⌈log₂ 3!⌉", Math.ceil(M.log2fact(3))]] },
  rxArr: { text: "每一趟之後,依序從桶中收集起來的串列。", facts: nowFacts('radix') },
  rxBk: { text: "十個桶,每個位數值一個。元素依序放入,所以每一趟都是穩定的。", facts: () => M.RADIX_RUN.map((p, d) => [['ones', 'tens', 'hundreds'][d], p.a.join(' ')]) },
  rcBars: { text: `每個演算法在排序同樣 ${M.RACE_N} 個打亂的值時所做的比較次數。`, facts: () => M.RACE.map(r => [r.name, r.cmp]) },
};
