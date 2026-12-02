// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const arrow = a => a.join(' → ') + " → None";
const RING_DESC = M.RING_OPS.map(o => o === 'd' ? 'dequeue' : `enqueue ${o}`).join(', ');

export const PAGES = [
  {
    kicker: "第2章", title: "串列、堆疊與佇列", sub: "陣列、鏈結串列,以及兩種受限的規則",
    body: `
      <p class="lede"><b>資料結構</b>是把資料安排在記憶體中的一種方式,讓某些操作的成本很低。序列的兩種基本安排是<b>陣列</b>(一塊連續的記憶體),以及<b>鏈結串列</b>(分開的節點,每個節點指向下一個)。</p>
      <p>這張圖是一條鏈結串列,${arrow(M.COVER_VALS)}。要在 ${M.COVER_VALS[M.COVER_AFTER]} 之後插入 ${M.COVER_NEW},先建立一個節點,讓它指向 ${M.COVER_VALS[M.COVER_AFTER]} 的後繼,再讓 ${M.COVER_VALS[M.COVER_AFTER]} 指向它:</p>
      ${pre(M.SPLICE)}
      <p>不論串列多長,都只改變兩個指標:<b>O(1)</b>。這兩個指定的順序很重要:如果順序相反,prev.next 就已經指向新節點,串列的其餘部分就會遺失。</p>
      <p>本章先比較這兩種安排(2.1–2.3),接著在它們之上建立兩種受限的序列:<b>堆疊</b>(2.4)與<b>佇列</b>(2.5),最後談如何選擇(2.6)。</p>
`,
    cam: cam([ST.cover - 0.5, -0.9, 0], 30), lit: 'cvNew', look: { p: 0 }, scene: 'cover',
    fig: "把一個節點接進鏈結串列",
  },
  {
    kicker: '2.1', title: "陣列", sub: "一整塊:索引很快,插入很慢",
    body: `
      <p class="lede"><b>陣列</b>把元素並排存放在一塊記憶體中。第 i 個元素位於位址 <b>base + i × size</b>,所以要到達任何索引,只需要一次乘法與一次加法:<b>O(1) 隨機存取</b>。</p>
      <p>圖中每個值占 ${M.ADDR.size} 個位元組,這塊記憶體從假設的位址 ${M.ADDR.base} 開始,所以 a[${M.ARR_AT}] 在 ${M.addr(M.ARR_AT)},a[${M.ARR.length - 1}] 在 ${M.addr(M.ARR.length - 1)}。連續存放也讓陣列在實務上很快:相鄰的元素共用快取行。</p>
      ${pre(M.INSERT)}
      <p>代價是插入。要把 ${M.ARR_V} 放到索引 ${M.ARR_AT},從那裡到結尾的每個元素都要向右移一格,從最後一個開始,這樣才不會覆蓋任何東西:這裡搬移了 ${M.ARR_RUN.moves} 次,得到 ${list(M.ARR_RUN.a)}。在 n 個元素的索引 i 處插入,要搬移其中 n − i 個,所以在前端附近插入或刪除是 <b>Θ(n)</b>。在尾端附加則不需要搬移任何東西。</p>
      <p>當區塊滿了,<b>動態陣列</b>會配置兩倍大的區塊並複製過去(1.7),這讓附加維持 O(1) 攤銷。</p>
`,
    cam: cam([ST.array, 0, 0], 26), lit: 'arBlock', look: { p: 1 }, scene: 'array',
    fig: "插入陣列會讓其餘元素平移",
  },
  {
    kicker: '2.2', title: "單向鏈結串列", sub: "節點與 next 指標",
    body: `
      <p class="lede"><b>單向鏈結串列</b>是由<b>節點</b>串成的鏈。每個節點存放一個值,以及指向下一個節點的 <b>next</b> 指標;最後一個節點指向 None。串列本身只是指向第一個節點的指標,也就是<b>頭</b>(head)。</p>
      ${pre(M.FIND)}
      <p>這裡沒有位址運算:要到第 k 個節點,唯一的方法是從頭開始沿著 k 個指標走。在 ${arrow(M.LL)} 中找 ${M.LL_FIND},會走訪 ${M.FIND_STEPS} 個節點。依位置存取與搜尋,在最差情況下都是 <b>Θ(n)</b>。</p>
      ${pre(M.PUSH_FRONT)}
      <p>鏈結串列擅長的是改變形狀。把 ${M.LL_PUSH} 推到最前面,只建立一個節點並移動 head:<b>O(1)</b>,沒有任何東西需要平移。在你已經握有的節點之後插入也是 O(1),就像本章第一頁那樣。每個節點要花記憶體存放它的指標,而且散布在記憶體各處的節點,走起來比陣列的區塊慢。</p>
`,
    cam: cam([ST.walk + 1.0, -1.2, 0], 38), lit: 'wkList', look: { p: 2 }, scene: 'walk',
    fig: "走訪一條鏈結串列,然後在前端推入",
  },
  {
    kicker: '2.3', title: "刪除,以及雙向鏈結串列", sub: "改變的是前一個節點",
    body: `
      <p class="lede">要從單向鏈結串列刪除一個節點,就把它<b>前面</b>那個節點的 <b>next</b> 指標改成跳過它。</p>
      ${pre(M.REMOVE)}
      <p>從 ${arrow(M.DEL)} 移除 ${M.DEL_V}:prev 往前走,直到 prev.next 存放 ${M.DEL_V},然後執行 prev.next = prev.next.next。不再有任何東西指向被移除的節點,Python 的垃圾回收器會回收它。刪除頭節點是特例:新的 head 是 head.next。</p>
      <p>兩項改良可以去掉大部分特例:</p>
      <p><b>雙向鏈結串列。</b>每個節點還有一個 <b>prev</b> 指標。只要拿到某個節點,它就能在 O(1) 內把自己取消連結:node.prev.next = node.next 以及 node.next.prev = node.prev,不必走訪去找前一個節點。再加上尾端指標,附加也是 O(1)。Python 的 collections.deque 與 Java 的 LinkedList 都是雙向鏈結的。</p>
      <p><b>哨兵節點。</b>在第一個真正節點之前(在雙向鏈結串列中,也包括最後一個之後)放一個虛設節點,表示每個真正的節點兩側都有鄰居,所以在兩端插入或刪除就不需要特別的程式碼。</p>
`,
    cam: cam([ST.del + 0.2, -2.6, 0], 31), lit: 'dlList', look: { p: 3 }, scene: 'del',
    fig: "取消一個節點的連結",
  },
  {
    kicker: '2.4', title: "堆疊", sub: "後進先出",
    body: `
      <p class="lede"><b>堆疊</b>只允許在一端改動,也就是<b>頂端</b>:<b>push</b> 在那裡加入一個元素,<b>pop</b> 移除最近推入的那一個。後進先出(<b>LIFO</b>)。在動態陣列(在尾端 push 與 pop)或鏈結串列(在頭部)上,兩者都是 O(1)。</p>
      ${pre(M.MATCH)}
      <p>檢查括號是堆疊的經典工作:左括號必須由配對的右括號關閉,最近的先關。對 ${C(`"${M.BRACKETS}"`)},每個左括號被推入,每個右括號彈出與它配對的那個;堆疊從不超過 ${M.BAL.maxDepth} 層,而且最後是空的,所以括號是平衡的。${C(`"${M.BRACKETS_BAD}"`)} 則失敗:${C(')')} 出現時,頂端是 ${C('[')}。</p>
      <p>堆疊驅動每一個程式:每次函式呼叫都會推入一個存放區域變數與返回位置的<b>框</b>(frame),而返回就是把它彈出。這個<b>呼叫堆疊</b>就是遞迴會以相反順序展開的原因。復原歷史與深度優先搜尋(第 6 章)也是堆疊。</p>
`,
    cam: cam([ST.stack - 0.8, -1.8, 0], 32), lit: 'skStack', look: { p: 4 }, scene: 'stack',
    fig: "用堆疊配對括號",
  },
  {
    kicker: '2.5', title: "佇列", sub: "先進先出,使用環狀緩衝區",
    body: `
      <p class="lede"><b>佇列</b>在後端加入(<b>enqueue</b>),從前端移除(<b>dequeue</b>):先進先出(<b>FIFO</b>),就像櫃檯前的排隊。</p>
      <p>在一般的陣列上,從索引 0 出佇列會讓所有元素向左移:Θ(n)。<b>環狀緩衝區</b>(循環陣列)改為保存一個 <b>head</b> 索引與一個大小,並用 % 讓索引繞回來:</p>
      ${pre(M.RING)}
      <p>這張圖在容量 ${M.RING_CAP} 上執行 ${RING_DESC}。值離開的順序與進來的順序相同,${M.RING_RUN.out.join(', ')},而且在第 4 與第 5 格仍被使用時,6 的入佇列會繞回第 0 格。兩個操作都是 <b>O(1)</b>;緩衝區滿了時,可以像動態陣列一樣加倍。</p>
      <p>帶有頭尾指標的鏈結串列也是 O(1) 的佇列。<b>雙端佇列</b>(deque)允許在兩端做這兩種操作。佇列用來排程列印工作與網路封包,也驅動廣度優先搜尋(第 6 章)。</p>
`,
    cam: cam([ST.ring + 0.2, -2.3, 0], 30), lit: 'rgBuf', look: { p: 5 }, scene: 'ring',
    fig: "環狀緩衝區中的佇列",
  },
  {
    kicker: '2.6', title: "選擇一種結構", sub: "由操作決定",
    body: `
      <p class="lede"><b>抽象資料型別</b>說明一個結構提供哪些操作(串列、堆疊、佇列);<b>資料結構</b>說明這些操作如何實現。同一個 ADT 可以建立在任何一種安排上,而成本不同:</p>
      <table class="data"><tr><th>操作</th><th>動態陣列</th><th>鏈結串列</th></tr>
        <tr><td>取得第 i 個元素</td><td>O(1)</td><td>O(i)</td></tr>
        <tr><td>搜尋一個值</td><td>O(n)</td><td>O(n)</td></tr>
        <tr><td>在前端插入或刪除</td><td>O(n)</td><td>O(1)</td></tr>
        <tr><td>在後端插入或刪除</td><td>O(1) 攤銷</td><td>有尾端指標時 O(1)(刪除需要雙向鏈結)</td></tr>
        <tr><td>在你握有的節點旁插入或刪除</td><td>O(n)</td><td>O(1)</td></tr>
        <tr><td>每個元素的記憶體</td><td>值本身(加上多餘的容量)</td><td>值,以及一或兩個指標</td></tr></table>
      <p>這張圖對兩者各在前端插入 1 到 ${M.PRE.length}。陣列每次搬移 0、1、2、… 個元素,總共 ${M.preMoves(M.PRE.length)} 次(n 次前端插入為 n(n − 1)/2:二次)。鏈結串列完全不用搬移。</p>
      <p>實務上,動態陣列勝出的情況比表格顯示的更多:它的元素在記憶體中相鄰,而快取會獎勵這一點。當工作主要是在已知位置做接合時,才選擇鏈結串列。</p>
`,
    cam: cam([ST.choose - 0.6, -0.4, 0], 28), lit: 'chList', look: { p: 6 }, scene: 'choose',
    fig: "在前端插入:陣列對上鏈結串列",
  },
];
const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvList: { text: "一條單向鏈結串列:每個紙製節點存放一個值;每個箭頭是它的 next 指標。head(藍色)指向第一個節點。", facts: nowFacts('cover') },
  cvNew: { text: `新節點。先讓它指向它的後繼,再讓它的前驅指向它。`, facts: () => [['before', M.COVER_VALS.join(', ')], ['after', M.COVER_AFTER_LIST.join(', ')], ["被改變的指標", 2]] },
  arBlock: { text: `一個陣列:一整塊,元素 i 位於 ${M.ADDR.base} + ${M.ADDR.size}·i。插入會讓之後的每個元素向右移。`, facts: nowFacts('array') },
  arNew: { text: `${M.ARR_V},在平移騰出空位之後寫入該空位。`, facts: () => [['moves', M.ARR_RUN.moves], ['result', list(M.ARR_RUN.a)]] },
  wkList: { text: "cur(紅色)從 head 開始沿著 next 指標前進;走過的節點變暗。沒有通往中間的捷徑。", facts: nowFacts('walk') },
  wkNew: { text: "push_front:新節點指向舊的 head,然後 head 移到新節點。", facts: () => [['cost', 'O(1)']] },
  dlList: { text: `prev 停在 ${M.DEL_V} 之前的那個節點;它的 next 指標被移到跳過該節點。`, facts: nowFacts('del') },
  skStr: { text: "字串一次讀一個字元(紅色);讀過的字元變暗。", facts: nowFacts('stack') },
  skStack: { text: "尚未配對的左括號所組成的堆疊。右括號必須與頂端配對,否則字串就不平衡。", facts: () => [["最大深度", M.BAL.maxDepth], [`"${M.BRACKETS}"`, M.BAL.ok ? 'balanced' : "不平衡"], [`"${M.BRACKETS_BAD}"`, M.BAD.ok ? 'balanced' : "不平衡"]] },
  rgBuf: { text: "一個環狀緩衝區:head 是佇列的前端,tail 是下一個空格;兩者都從最後一格繞回 0。", facts: nowFacts('ring') },
  chArr: { text: "在陣列前端插入,每次都讓每個元素向右移。", facts: () => [["5 次前端插入的搬移次數", M.preMoves(M.PRE.length)]] },
  chList: { text: "在鏈結串列前端插入只增加一個節點與一個指標;沒有東西移動。", facts: () => [['moves', 0]] },
};
