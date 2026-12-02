// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const G1 = M.G1, D = M.DJ.dist, path = M.pathTo(M.DJ.prev, 'F');
const deg = v => M.ADJ1[v].length, degSum = G1.names.reduce((s, v) => s + deg(v), 0);
const w = (G, u, v) => G.E.find(([a, b]) => (a === u && b === v) || (!G.directed && a === v && b === u))[2];
const sptW = G1.names.filter(v => M.DJ.prev[v]).reduce((s, v) => s + w(G1, M.DJ.prev[v], v), 0);
const times = v => `${M.DF.start[v]}/${M.DF.finish[v]}`;
const skipped = M.MST.log.filter(l => !l.take);
const firstSkip = skipped[0];

export const PAGES = [
  {
    kicker: "第 6 章", title: "圖演算法", sub: "頂點、邊,以及它們之間的路徑",
    body: `
      <p class="lede"><b>圖</b>是由<b>邊</b>連接的一組<b>頂點</b>。城市與道路、網頁與連結、人與友誼、任務與它們必須執行的順序:任何由事物及其之間的連結所組成的東西,都是圖,而同樣的少數幾個演算法就能回答關於這些圖的問題。</p>
      <p>這張圖是<b>加權</b>圖:每條邊都有長度。<b>Dijkstra 演算法</b>找出從 ${M.SRC} 到每個頂點的最短路線。直接走邊 ${M.SRC}–B 要 ${w(G1, 'A', 'B')},但 ${M.SRC}–C–B 要 ${w(G1, 'A', 'C')} + ${w(G1, 'B', 'C')} = ${D.B};到 F 的最短路線是 ${path.join(' → ')},長度 ${D.F}。</p>
      <p>我們用 <b>V</b> 表示頂點數,<b>E</b> 表示邊數(這裡 V = ${G1.names.length},E = ${G1.E.length})。圖演算法用這兩者來衡量:最好的演算法以 Θ(V + E) 執行,也就是光是讀入這張圖所需的時間。</p>
      <p>本章先介紹如何儲存圖(6.1),再以廣度優先與深度優先方式探索它們(6.2–6.3),為任務排序(6.4),在有負權重與無負權重的情況下找出最短路徑(6.5–6.6),最後以盡可能低的成本把所有頂點連通(6.7)。</p>
`,
    cam: cam([ST.cover - 0.4, -0.2, 0], 25), lit: 'cvGraph', look: { p: 0 }, scene: 'cover',
    fig: "加權圖中的最短路徑",
  },
  {
    kicker: '6.1', title: "儲存一張圖", sub: "鄰接串列與鄰接矩陣",
    body: `
      <p class="lede"><b>鄰接串列</b>為每個頂點儲存它的鄰居串列。<b>鄰接矩陣</b>是一張 V × V 的表格,其中格子 (u, v) 存放該邊的權重,若沒有邊則為空。</p>
      ${pre(["adj = {", ...G1.names.map(u => `    "${u}": [${M.ADJ1[u].map(([v, x]) => `("${v}", ${x})`).join(', ')}],`), '}'])}
      <p>這張圖一次點亮一個頂點:它的串列、它在矩陣中的那一列,以及它的邊。鄰居的數目稱為該頂點的<b>度數</b>。每條無向邊會出現在兩個串列中,所以度數的總和是 2E:這裡 ${G1.names.map(deg).join(' + ')} = ${degSum} = 2 × ${G1.E.length}。同樣的道理,無向圖的矩陣是對稱的。</p>
      <table class="data"><tr><th></th><th>鄰接串列</th><th>鄰接矩陣</th></tr>
        <tr><td>記憶體</td><td>Θ(V + E)</td><td>Θ(V²)</td></tr>
        <tr><td>u–v 之間有邊嗎?</td><td>O(u 的度數)</td><td>O(1)</td></tr>
        <tr><td>走訪 u 的鄰居</td><td>O(u 的度數)</td><td>Θ(V)</td></tr></table>
      <p>大多數真實的圖是<b>稀疏</b>的:E 遠小於 V²。一張道路地圖,每個路口只有幾條路;一個有十億人的社群網路,每人只有幾百個朋友。預設使用串列;只有<b>稠密</b>圖,或需要常數時間檢查邊時,矩陣才划算。</p>
`,
    cam: cam([ST.repr + 0.2, 0.0, 0], 44), lit: 'rpMat', look: { p: 1 }, scene: 'repr',
    fig: "一張圖,兩種儲存方式",
  },
  {
    kicker: '6.2', title: "廣度優先搜尋", sub: "一圈一圈地探索,使用佇列",
    body: `
      <p class="lede"><b>廣度優先搜尋</b>(BFS)先造訪起點,再造訪它所有的鄰居,然後是鄰居的所有鄰居,一圈一圈向外。<b>佇列</b>(2.6)維持順序:頂點依被發現的順序造訪。</p>
      ${pre(M.BFS)}
      <p>這張圖從 0 開始執行。每個頂點在第一次被某條邊到達時被<b>發現</b>(藍色,加入佇列)一次,它的距離是它來源頂點的距離加一。藍色的邊構成 <b>BFS 樹</b>。</p>
      <p>因為佇列依距離的順序交出頂點,BFS 能找出<b>無權重圖中的最短路徑</b>:也就是離起點邊數最少的路徑。頂點 7 在 ${M.BF.dist[7]} 條邊之外,從 7 沿著樹往回走就得到一條這樣的路徑。</p>
      <p>每個頂點最多進入佇列一次,每個鄰接串列只掃描一次,所以 BFS 以 <b>Θ(V + E)</b> 執行。它能找出網路中最少的跳數、兩個人之間的分隔度數,以及解一個以位置為頂點的謎題所需的最少步數。</p>
`,
    cam: cam([ST.bfs, -4.4, 0], 34), lit: 'bfGraph', look: { p: 2 }, scene: 'bfs',
    fig: "從 0 出發的廣度優先搜尋",
  },
  {
    kicker: '6.3', title: "深度優先搜尋", sub: "先往深處走,再退回來",
    body: `
      <p class="lede"><b>深度優先搜尋</b>(DFS)沿著邊盡可能走得遠,再退回到最後一個還有未探索邊的頂點。遞迴保存走過的軌跡,就像 1.5 的呼叫堆疊。</p>
      ${pre(M.DFS)}
      <p>這張圖是<b>有向</b>圖:每條邊都有箭頭。DFS <b>發現</b>一個頂點時(紅色)時鐘跳一次,<b>完成</b>它時(藍色,它所有的邊都已探索)再跳一次。每個標籤是 發現/完成:u ${times('u')},v ${times('v')},y ${times('y')},x ${times('x')}。從 u 再也到不了其他地方,所以 DFS 從 w 重新開始(${times('w')})。</p>
      <p>這些區間像括號一樣巢狀:在另一個頂點仍開啟時被發現的頂點,會比它先完成。指向仍開啟(已發現、未完成)頂點的邊是<b>回邊</b>:它通向目前軌跡上的祖先,所以會形成<b>環</b>。這裡 x → v 形成了 v → y → x → v。有向圖有環,若且唯若 DFS 找到回邊。</p>
      <p>DFS 也以 <b>Θ(V + E)</b> 執行。它能找出環、圖分成的各個部分(它的<b>連通分量</b>)、解迷宮,並且是拓撲排序的基礎。</p>
`,
    cam: cam([ST.dfs, -2.9, 0], 31), lit: 'dfGraph', look: { p: 3 }, scene: 'dfs',
    fig: "帶有發現與完成時間的深度優先搜尋",
  },
  {
    kicker: '6.4', title: "拓撲排序", sub: "一個尊重每個箭頭的順序",
    body: `
      <p class="lede"><b>有向無環圖</b>(DAG)有箭頭但沒有環。<b>拓撲順序</b>把它的頂點排成一列,使每個箭頭都指向前方:每門課都在它的先修課之後,每個建置步驟都在它需要的檔案之後。</p>
      ${pre(M.KAHN)}
      <p><b>Kahn 演算法</b>計算每個頂點的<b>入度</b>,也就是指向它的箭頭數(尚未修完的先修課)。任何入度為 0 的頂點都可以排在下一個;取走它會移除它的箭頭,可能使其他頂點的入度變成 0。這張圖依字母順序取走已就緒的課程:${M.TOPO.order.join(', ')}。</p>
      <p>其他順序也同樣有效(DM 可以排第一個);一個 DAG 通常有很多種順序。如果存在環,環上的頂點入度永遠到不了 0,結果的順序會比圖的頂點數短:建置工具與試算表就是這樣回報循環相依的。</p>
      <p>每個頂點與每條邊都只處理一次:<b>Θ(V + E)</b>。DFS 提供另一種方法:依完成時間由大到小列出頂點(6.3),因為在 DAG 中,每條邊 u → v 都是 v 比 u 先完成。</p>
`,
    cam: cam([ST.topo + 0.4, -1.6, 0], 33), lit: 'tpOut', look: { p: 4 }, scene: 'topo',
    fig: "Kahn 演算法套用在一份課程規劃上",
  },
  {
    kicker: '6.5', title: "Dijkstra 演算法", sub: "帶權重的最短路徑",
    body: `
      <p class="lede">有權重時,邊數最少並不代表路徑最短。<b>Dijkstra 演算法</b>為每個頂點維護目前已知的最佳距離(一開始是 ∞),並反覆<b>確定</b>尚未確定者中最近的頂點,然後<b>鬆弛</b>它的邊:如果經過它更短,鄰居的距離就會降低。</p>
      ${pre(M.DIJKSTRA)}
      <p>這張圖依序確定 ${M.DJ.order.map(v => `${v} (${D[v]})`).join(', ')}。D 先經由 C 得到 10,再經由 B 得到 8;F 先經由 D 得到 14,再經由 E 得到 12:到 F 的最短路線是 ${path.join(' → ')},${D.F},使用了長邊 C–E(${w(G1, 'C', 'E')})。</p>
      <p>為什麼尚未確定者中最近的頂點就是最終答案?到它的任何其他路線,都必須經由一個至少一樣遠的頂點離開已確定的集合,而在<b>沒有負權重</b>的情況下,那條路線的其餘部分不可能讓它變得更短。</p>
      <p>以二元堆積(4.6)作為優先佇列,每個頂點被取出一次,每條邊最多推入一次:<b>O((V + E) log V)</b>。地圖導航、網路路由(OSPF)與遊戲尋路(A*,它加入了距離估計)都是以它為基礎建立的。</p>
`,
    cam: cam([ST.dijkstra, -5.4, 0], 40), lit: 'djTab', look: { p: 5 }, scene: 'dijkstra',
    fig: "Dijkstra 演算法與它的距離表",
  },
  {
    kicker: '6.6', title: "負權重", sub: "Dijkstra 失效之處,與 Bellman–Ford",
    body: `
      <p class="lede">負權重是收益,不是成本:旅途中某一段的退款,或下坡時回收的能量。它會破壞 Dijkstra 的證明。</p>
      <p>在這張圖中,從 S 出發的 Dijkstra 先在 ${M.DJ5.A}(邊 S → A)確定 A,然後才在 ${M.DJ5.B} 確定 B。邊 B → A 的成本是 −3,所以 S → B → A 是 ${M.BF5.dist.A},但 A 已經是最終的了:Dijkstra 回報 T = ${M.DJ5.T},而最短路徑 S → B → A → T 是 ${M.BF5.dist.T}。</p>
      ${pre(M.BELLMAN)}
      <p><b>Bellman–Ford</b> 不會太早確定任何頂點。它對<b>每一條</b>邊做鬆弛,共 V − 1 輪。最短路徑最多使用 V − 1 條邊,而且第 k 輪之後,所有 k 條邊的路徑都已被考慮到,所以此時的距離就是精確的。在這裡第二輪就已得到 T = ${M.BF5.dist.T}。成本:<b>O(VE)</b>,比 Dijkstra 慢。</p>
      <p>如果某個環的總權重為負,再繞一圈永遠更有利,也就不存在最短路徑。最後一趟檢查能抓到這種情況:如果仍有任何邊可以鬆弛,就存在<b>負環</b>。在貨幣交易中,把每個匯率 r 存成權重 −log r,負環就是一連串交易,結束時的錢比開始時還多。</p>
`,
    cam: cam([ST.bellman, -3.0, 0], 31), lit: 'bmGraph', look: { p: 6 }, scene: 'bellman',
    fig: "Bellman–Ford,一條邊一條邊地看",
  },
  {
    kicker: '6.7', title: "最小生成樹", sub: "以盡可能低的成本連通所有頂點",
    body: `
      <p class="lede"><b>生成樹</b>用 V − 1 條邊、沒有環,連通全部 V 個頂點。<b>最小生成樹</b>(MST)的總權重最小:也就是連到每個人的最便宜的電纜、管線或道路網路。</p>
      ${pre(M.KRUSKAL)}
      <p><b>Kruskal 演算法</b>從最輕的邊取到最重的邊,除非會形成環,否則就保留。這張圖選取 ${M.MST.tree.map(([u, v, x]) => `${u}–${v} (${x})`).join(', ')},並跳過 ${firstSkip.u}–${firstSkip.v}(${firstSkip.w}),因為 A 和 B 已經經由 C 連通。總計:<b>${M.MST.total}</b>。</p>
      <p>為什麼在這裡貪婪是安全的?把頂點分成任意兩組:橫跨兩組之間最輕的邊,屬於某一棵最小生成樹(<b>切割性質</b>),而 Kruskal 選取的每條邊,都是連接它兩個部分中最輕的。</p>
      <p><b>併查集</b>(union–find)結構記錄每個頂點屬於哪一部分;使用依秩合併與路徑壓縮時,它的操作幾乎是 O(1),所以排序邊占主導:<b>O(E log E)</b>。Prim 演算法則是改為從一個頂點長出一棵樹,方式類似 Dijkstra。</p>
      <p>最小生成樹不是最短路徑樹。從 ${M.SRC} 出發的 Dijkstra 樹(6.5)使用 C–E(${w(G1, 'C', 'E')}),權重為 ${sptW};最小生成樹的權重是 ${M.MST.total},但它從 ${M.SRC} 到 F 的路徑比較長。一個讓整個網路最小,另一個讓從某處出發的每趟旅程最短。</p>
`,
    cam: cam([ST.mst, -3.0, 0], 32), lit: 'msGraph', look: { p: 7 }, scene: 'mst',
    fig: "Kruskal 的最小生成樹",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvGraph: { text: `六個頂點,九條加權邊。已確定的頂點為藍色;紅色的邊正在被鬆弛。`, facts: nowFacts('cover') },
  rpGraph: { text: "這張圖。被點亮頂點的邊就是它的鄰接串列。", facts: nowFacts('repr') },
  rpMat: { text: "鄰接矩陣:第 u 列第 v 行存放 u–v 的權重;空格表示沒有邊。它是對稱的。", facts: () => [['cells', G1.names.length ** 2], ['filled', 2 * G1.E.length], ["度數總和", degSum]] },
  bfGraph: { text: "從 0 出發的 BFS:每個數字是頂點的邊數距離;藍色的邊構成 BFS 樹。", facts: nowFacts('bfs') },
  bfQueue: { text: "佇列:被發現的頂點在這裡等待,並從前端離開。", facts: () => [["造訪順序", M.BF.order.join(', ')]] },
  dfGraph: { text: "DFS 的時間,發現/完成。紅色:開啟中;藍色:已完成;深色:回邊(環)。", facts: () => M.G3.names.map(v => [v, times(v)]) },
  tpGraph: { text: "課程與先修課。灰色數字是每門課的入度:尚未修完的先修課。", facts: nowFacts('topo') },
  tpOut: { text: "Kahn 演算法產生的順序。", facts: () => M.TOPO.order.map((v, k) => [k + 1, M.COURSE[v]]) },
  djGraph: { text: "已確定的頂點與最短路徑樹為藍色;正在鬆弛的邊為紅色。", facts: nowFacts('dijkstra') },
  djTab: { text: "距離表:目前找到從 A 出發的最佳距離,變成藍色後即為最終值。", facts: () => G1.names.map(v => [v, D[v]]) },
  bmGraph: { text: "Bellman–Ford 每一輪都鬆弛每條邊。紅色:剛剛改善了距離的邊。", facts: nowFacts('bellman') },
  msGraph: { text: "Kruskal 的樹為藍色;深色的邊會形成環。", facts: nowFacts('mst') },
};
