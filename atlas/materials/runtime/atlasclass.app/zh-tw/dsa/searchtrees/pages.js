// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const tw = n => (n - 1) * M.DX;

export const PAGES = [
  {
    kicker: "第 4 章", title: "樹與堆積", sub: "讓資料保持有序的階層結構",
    body: `
      <p class="lede"><b>二元搜尋樹</b>讓鍵保持有序,所以搜尋就像二分搜尋:在每個節點,要找的鍵若不是就在這裡,就是比較小(往左走),或比較大(往右走)。</p>
      ${pre(M.SEARCH)}
      <p>這張圖存放 ${list(M.KEYS)}。搜尋 ${M.FIND_K} 時與 ${M.FIND.path.join(', ')} 比較:在一棵有 ${M.KEYS.length} 個鍵的樹中做 ${M.FIND.path.length} 次比較。搜尋的成本是從根到葉的一條路徑的長度,也就是樹的<b>高度</b>,而不是它的大小。</p>
      <p>與雜湊表不同,搜尋樹還能回答關於順序的問題:最小的鍵、x 之後的下一個鍵、介於 a 與 b 之間的所有鍵。</p>
      <p>本章涵蓋樹的詞彙(4.1)與它們的走訪(4.2)、二元搜尋樹(4.3–4.4)、讓它們保持平衡(4.5),以及為了不同工作而設計的另一種樹,即優先佇列背後的<b>堆積</b>(4.6–4.7)。</p>
`,
    cam: cam([ST.cover, -1.9, 0], 29), lit: 'tvTree', look: { p: 0 }, scene: 'cover',
    fig: "搜尋一棵二元搜尋樹",
  },
  {
    kicker: '4.1', title: "樹木", sub: "根、子節點、葉節點、深度與高度",
    body: `
      <p class="lede"><b>樹</b>是由邊連接的一組<b>節點</b>,其中一個節點(<b>根</b>)在最上方,而且從根到每個節點恰好只有一條路徑。在<b>二元樹</b>中,每個節點最多有兩個<b>子節點</b>,一個左的和一個右的。</p>
      <p>沒有子節點的節點是<b>葉節點</b>:圖中是 ${M.LEAVES.join(', ')}。節點的<b>深度</b>是從根到它的邊數(根的深度為 0);樹的<b>高度</b>是最大的深度,這裡是 ${M.H}。一個節點與它的後代構成一棵<b>子樹</b>。</p>
      <p>深度 d 最多有 2<sup>d</sup> 個節點,所以高度為 h 的二元樹最多有 2<sup>h+1</sup> − 1 個節點,而有 n 個節點的二元樹高度至少是 ⌊log₂ n⌋。對這 ${M.N_NODES} 個鍵而言,最小值是 ${M.minHeight(M.N_NODES)};這棵樹達到 ${M.H}。在另一個極端,樹可以只是一條路徑,高度為 n − 1。</p>
      <p>樹能為每一種階層建模:磁碟上的資料夾、網頁的 HTML、像 (2 + 3) × 4 這樣的運算式、公司的組織圖。在程式碼中,節點是一個帶有鍵與兩個子指標的物件,就像鏈結串列的節點只有一個指標一樣。</p>
`,
    cam: cam([ST.terms + 0.3, 0.4, 0], 34), lit: 'tmTree', look: { p: 1 }, scene: 'terms',
    fig: "逐層看深度,再看葉節點",
  },
  {
    kicker: '4.2', title: "走訪", sub: "把每個節點各造訪一次",
    body: `
      <p class="lede"><b>走訪</b>會把樹的每個節點各造訪一次。三種深度優先的順序,差別只在節點相對於它的子樹是何時被造訪:</p>
      <table class="data"><tr><th>順序</th><th>規則</th><th>在圖中的樹上</th></tr>
        <tr><td>前序</td><td>節點、左、右</td><td>${M.ORDERS.pre.join(' ')}</td></tr>
        <tr><td>中序</td><td>左、節點、右</td><td>${M.ORDERS.in.join(' ')}</td></tr>
        <tr><td>後序</td><td>左、右、節點</td><td>${M.ORDERS.post.join(' ')}</td></tr>
        <tr><td>層序</td><td>深度 0,然後 1,然後 2 …</td><td>${M.ORDERS.level.join(' ')}</td></tr></table>
      ${pre(M.INORDER)}
      <p>這張圖執行的是中序走訪。在二元搜尋樹上,它以<b>排序後的順序</b>列出鍵:節點左邊的一切都比較小,而且先被造訪。每個節點只造訪一次,而且每次呼叫除了兩個遞迴呼叫之外只做固定的工作,所以每一種走訪都是 <b>Θ(n)</b>。</p>
      <p>前序用來複製一棵樹(父節點在子節點之前);後序用來刪除一棵樹,或計算一棵運算式樹(子節點在父節點之前)。層序用佇列而不是遞迴:它就是在樹上做的廣度優先搜尋(第 6 章)。</p>
`,
    cam: cam([ST.trav + 2.2, 0.6, 0], 36), lit: 'trOut', look: { p: 2 }, scene: 'trav',
    fig: "中序走訪,一個節點一個節點地看",
  },
  {
    kicker: '4.3', title: "二元搜尋樹", sub: "以 O(h) 搜尋與插入",
    body: `
      <p class="lede"><b>二元搜尋樹</b>(BST)是這樣的二元樹:對每個節點,它左子樹中的每個鍵都比較小,右子樹中的每個鍵都比較大。(相等的鍵放在固定的一側,或是不允許。)</p>
      ${pre(M.INSERT)}
      <p>插入就是先執行搜尋,再把新的鍵放在搜尋掉出樹外的地方,成為葉節點。這張圖依序插入 ${M.INS_KEYS.join(', ')}。最後一個 ${M.INS_KEYS.at(-1)} 與 ${M.INS_PATHS.at(-1).slice(0, -1).join(', ')} 比較,並成為 ${M.INS_PATHS.at(-1).at(-2)} 的左子節點。</p>
      <p>搜尋、插入、最小值(一直往左走)、最大值(一直往右走)與後繼,全都沿著一條路徑往下走,所以對高度為 h 的樹,每個的成本都是 <b>O(h)</b>。這棵樹的高度是 ${M.height(M.INS_TREE)}。</p>
      <p>形狀取決於插入的順序。同樣的鍵以不同順序插入,會得到不同的樹,而依排序順序插入則會得到一條單一的路徑(4.5)。</p>
`,
    cam: cam([ST.insert, -1.9, 0], 29), lit: 'inTree', look: { p: 3 }, scene: 'insert',
    fig: "建立 BST,一次插入一個",
  },
  {
    kicker: '4.4', title: "從 BST 刪除", sub: "三種情況",
    body: `
      <p class="lede">刪除一個鍵之後,必須仍是有效的 BST。依節點有幾個子節點,分成三種情況:</p>
      <p><b>沒有子節點</b>(葉節點):直接移除。<b>一個子節點</b>:該子節點在它父節點之下取代這個節點的位置。</p>
      <p><b>兩個子節點</b>:把節點的鍵換成它的<b>後繼</b>,也就是它右子樹中最小的鍵,做法是往右走一次,然後盡可能往左走。後繼沒有左子節點,所以把它從原本的位置移除,屬於容易的情況之一。</p>
      <p>這張圖從 ${list(M.DEL_KEYS)} 刪除根 ${M.DEL_K}。它的後繼是 ${M.DEL.succ}。${M.DEL.succ} 上移到根,而 ${M.DEL.succ} 的右子節點取代 ${M.DEL.succ} 原來的位置,成為 ${M.DEL.succParent} 的左子節點。中序走訪仍然給出排序後的順序:${M.inorder(M.DEL.T).join(', ')}。</p>
      <p>前驅(左子樹中最大的鍵)同樣可行。每種情況都做 O(h) 的工作:一條往下找到節點的路徑,以及一條找到它的後繼的路徑。</p>
`,
    cam: cam([ST.del, -0.8, 0], 27), lit: 'dlTree', look: { p: 4 }, scene: 'del',
    fig: "刪除有兩個子節點的節點",
  },
  {
    kicker: '4.5', title: "平衡樹", sub: "讓高度維持對數大小",
    body: `
      <p class="lede">BST 的速度取決於它有多矮。依排序順序插入 ${M.SORTED.join(', ')},每個鍵都往右放:這棵樹就是一條高度為 ${M.height(M.CHAIN)} 的路徑,搜尋是 Θ(n),成了鏈結串列。如果依 4, 2, 6, 1, 3, 5, 7 的順序插入,同樣的鍵高度只有 ${M.height(M.BALANCED)}。</p>
      <p><b>自平衡</b>的 BST 在每次插入與刪除之後修復它的形狀,保證高度是 <b>O(log n)</b>,所以每個操作在最差情況下都是 O(log n)。它的工具是<b>旋轉</b>,在保持中序順序的同時改變一對父子關係:</p>
      ${pre(M.ROTATE)}
      <p>這張圖插入 ${M.ROT_KEYS.join(', ')},形成一條路徑;在 10 做一次左旋,把 20 提到根,10 與 30 成為它的子節點。高度從 2 降到 1,而中序仍然是 10, 20, 30。</p>
      <p><b>AVL 樹</b>讓每個節點的兩棵子樹高度相差不超過 1;它的高度最多約為 1.44 log₂(n + 2)。<b>紅黑樹</b>為節點著色,並讓每條從根到葉的路徑長度,與其他路徑相差不超過 2 倍:高度最多為 2 log₂(n + 1)。對一百萬個鍵而言,這兩個界限分別是 ${Math.floor(M.avlBound(1e6))} 與 ${Math.floor(M.rbBound(1e6))} 層。Java 的 TreeMap 與 C++ 的 std::map 都是紅黑樹。<b>B 樹</b>每個節點有許多鍵,讓資料庫與檔案系統在磁碟上保持淺層。</p>
`,
    cam: cam([ST.balance + 0.6, 0.4, 0], 22), lit: 'blTree', look: { p: 5 }, scene: 'balance',
    fig: "一次左旋恢復平衡",
  },
  {
    kicker: '4.6', title: "二元堆積", sub: "存放在陣列中的完全樹",
    body: `
      <p class="lede"><b>最小堆積</b>是具有兩個性質的二元樹。<b>形狀:</b>它是完全的,除了最後一層以外每層都填滿,最後一層則從左邊開始填。<b>順序:</b>每個父節點都小於或等於它的子節點,所以最小值在根。(最大堆積則反過來。)</p>
      <p>完全性讓堆積能存放在一個不帶指標的普通陣列中:根在索引 0,索引 i 的子節點在 <b>2i + 1</b> 與 <b>2i + 2</b>,它的父節點在 <b>(i − 1) // 2</b>。這張圖用兩種方式顯示堆積 ${list(M.HEAP)}。</p>
      ${pre(M.PUSH_CODE)}
      <p>要 <b>push</b>,就把新值附加在最後(最底層下一個空位),然後<b>上浮</b>:只要父節點比較大,就與它交換。推入 ${M.HEAP_PUSH} 需要 ${M.PUSHED.swaps.length} 次交換,一路到根,得到 ${list(M.PUSHED.a)}。</p>
      <p>有 n 個節點的完全樹高度是 ⌊log₂ n⌋,所以 push 是 <b>O(log n)</b>。堆積並未排序,只是沿著每條路徑有序:9 在 12 與 10 之上,卻比另一個分支的 3 和 4 大。</p>
`,
    cam: cam([ST.heap, -0.2, 0], 26), lit: 'hpArr', look: { p: 6 }, scene: 'heap',
    fig: "推入堆積:上浮",
  },
  {
    kicker: '4.7', title: "優先佇列", sub: "彈出最小值,下沉",
    body: `
      <p class="lede"><b>優先佇列</b>存放帶有優先順序的項目,並且總是先交出最緊急的那一個:push,以及彈出最小值。二元堆積兩者都能在 O(log n) 完成,而查看最小值只要 O(1)。</p>
      ${pre(M.POP_CODE)}
      <p>要 <b>pop</b>,就取出根,把最後一個元素移到它的位置,然後<b>下沉</b>:只要較小的子節點比它小,就與該子節點交換。從 ${list(M.PUSHED.a)} 開始,pop 回傳 ${M.POPPED.top};${M.PUSHED.a.at(-1)} 移到根並下沉 ${M.POPPED.swaps.length} 層,剩下 ${list(M.POPPED.a)}。</p>
      <p><b>堆積化。</b>用 n 次 push 從 n 個值建立堆積,成本是 O(n log n),但從最後一個非葉節點起往回到根,把每個非葉節點下沉,成本只有 <b>O(n)</b>:大多數節點靠近底部,只會下沉一兩層。${list(M.HEAPIFY_IN)} 經過 ${M.HEAPIFIED.swaps} 次交換變成 ${list(M.HEAPIFIED.a)}。</p>
      <p>優先佇列用來排程行程、合併已排序的檔案,並執行 Dijkstra 與 Prim 演算法(第 6 章)。Python 的 heapq 模組正是這種以陣列實作的最小堆積。依序彈出每個元素就會把它們排序:<b>堆積排序</b>(第 5 章)。</p>
`,
    cam: cam([ST.pq, -0.2, 0], 26), lit: 'pqTree', look: { p: 7 }, scene: 'pq',
    fig: "彈出最小值:下沉",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  tvTree: { text: `一棵有 ${M.KEYS.length} 個鍵的 BST。搜尋從根沿著一條路徑(紅色)前進。`, facts: () => [["搜尋", M.FIND_K], ['path', M.FIND.path.join(' → ')], ['height', M.H]] },
  tmTree: { text: "每個深度的節點(紅色),然後是葉節點(藍色),它們沒有子節點。", facts: () => [['nodes', M.N_NODES], ['height', M.H], ['leaves', M.LEAVES.length], ["最小可能的高度", M.minHeight(M.N_NODES)]] },
  trTree: { text: "中序:節點左邊的一切,然後是節點,然後是它右邊的一切。", facts: nowFacts('trav') },
  trOut: { text: "鍵被造訪的順序:已排序,因為這棵樹是 BST。", facts: () => [['in-order', M.ORDERS.in.join(' ')], ['preorder', M.ORDERS.pre.join(' ')], ['postorder', M.ORDERS.post.join(' ')]] },
  inTree: { text: "每個新的鍵(藍色)沿著搜尋路徑(紅色)前進,並在掉出樹外之處成為葉節點。", facts: nowFacts('insert') },
  dlTree: { text: `${M.DEL_K} 有兩個子節點,所以它的後繼 ${M.DEL.succ} 取代它的位置。`, facts: nowFacts('del') },
  blTree: { text: "一次左旋:右子節點上升,舊的根成為它的左子節點,而中序順序保持不變。", facts: nowFacts('balance') },
  hpTree: { text: "堆積畫成樹:每個父節點 ≤ 它的子節點。新的鍵上浮,直到它的父節點比它小。", facts: nowFacts('heap') },
  hpArr: { text: "同一個堆積畫成陣列,逐層排列。i 的父節點:(i − 1) // 2。", facts: () => [['before', list(M.HEAP)], ["push 之後", list(M.PUSHED.a)]] },
  pqTree: { text: "Pop:根離開,最後一個元素取代它,並下沉越過比它小的子節點。", facts: nowFacts('pq') },
  pqArr: { text: "pop 之後的陣列。", facts: () => [['popped', M.POPPED.top], ['after', list(M.POPPED.a)]] },
};
