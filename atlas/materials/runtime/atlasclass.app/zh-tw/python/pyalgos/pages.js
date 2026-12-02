// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 30, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const [linHit, linMiss] = outLines(T.linear)[0].split(' ');
const fmt = n => n.toLocaleString('en-US');
const G = M.GROW, big = G.at(-1);
const [pc, pf] = outLines(T.pairs)[0].split(' ');
const sel = M.SORTS.selection, ins = M.SORTS.insertion, mer = M.SORTS.merge;
const list = xs => `[${xs.join(', ')}]`;
const bs = outLines(T.bisect)[0].split(' ');

export const PAGES = [
  {
    kicker: "第 7 章", title: "查找、排序與效率", sub: "程式要做多少工作",
    body: `
      <p class="lede"><b>演算法</b>是解決問題的逐步方法。許多演算法能解決同一個問題，有些做的工作比其他的少得多。最簡單的搜尋是逐一檢查每個項目：<b>線性搜尋</b>。</p>
      ${pre(T.linear.code)}
      ${outPre(T.linear)}
      <p>第一次呼叫檢查了三個項目後，在索引 ${linHit} 找到 9；第二次檢查了每個項目，沒找到 5，回傳 ${linMiss}。對於有 <i>n</i> 個項目的串列，線性搜尋最多要檢查 <i>n</i> 次：串列加倍，最壞情況也加倍。</p>
      ${pre(T.unsorted.code)}
      ${outPre(T.unsorted)}
      <p><code>in</code> 和 <code>index</code> 會替你做線性搜尋。本章要問的是，工作量如何隨 <i>n</i> 增長，以及如何做得更少。</p>`,
    cam: cam('linear', -0.4), lit: 'linearF', look: {}, scene: 'linear',
    fig: "逐一檢查每個項目",
  },
  {
    kicker: '7.1', title: "二分搜尋", sub: "對半切開已排序的串列",
    body: `
      <p class="lede">如果串列已<b>排序</b>，搜尋就可以看中間的項目，一次排除一半的串列。重複這個動作就是<b>二分搜尋</b>。</p>
      ${pre(T.binary.code)}
      ${outPre(T.binary)}
      <p><code>lo</code> 和 <code>hi</code> 標出仍在考慮範圍內的部分。中間的項目 ${code(`nums[${M.PROBES[0].mid}]`)} 是 ${M.PROBES[0].v}，小於 ${M.TARGET}，所以 ${M.TARGET} 只可能在它的右邊：<code>lo</code> 移到它的後面。下一次探查 ${M.PROBES[1].v} 還是太小。第三次在索引 ${M.FOUND} 找到 ${M.TARGET}：在 ${M.NUMS.length} 個項目中只探查了 ${M.PROBES.length} 次。</p>
      <p>每次探查都讓範圍減半，所以 <i>n</i> 個項目最多只需要大約 log₂ <i>n</i> 次探查：${fmt(G[1].n)} 個項目需要 ${G[1].bin} 次，一百萬個項目需要 ${big.bin} 次，而線性搜尋可能得檢查一百萬次。代價是必須讓串列保持排序。</p>
      ${pre(T.bisect.code)}
      ${outPre(T.bisect)}
      <p>Python 的 <code>bisect</code> 模組會替你做這件事：<code>bisect_left</code> 會給出某個值的位置，或它應該插入的位置（13 的位置是 ${bs[1]}）。</p>`,
    cam: cam('binary', -0.3, 0.4, 31), lit: 'sorted', look: {}, scene: 'binary',
    fig: "每次探查排除一半",
  },
  {
    kicker: '7.2', title: "選擇排序", sub: "找出最小的，放到下一個位置",
    body: `
      <p class="lede"><b>選擇排序</b>找出最小的項目，把它交換到最前面，再把剩下的最小者放到第二個位置，依此類推。</p>
      ${pre(T.selection.code)}
      ${outPre(T.selection)}
      <p>圖形把每個值畫成一根長條。第 1 趟之後，最小的 ${sel[1].xs[0]} 在最前面；之後每一趟，就有多一根長條（藍色）到達最終位置，剛移動過的長條是紅色。第 2 趟沒有移動任何東西，因為 ${sel[2].xs[1]} 本來就排第二。</p>
      <p>第 1 趟比較 ${sel[0].xs.length - 1} 對，第 2 趟少一對，依此類推：不論順序如何，總共是 <i>n</i>(<i>n</i> − 1)/2 次比較。${sel[0].xs.length} 個項目是 ${sel[0].xs.length * (sel[0].xs.length - 1) / 2} 次；1,000 個項目是 ${fmt(G[2].pairs)} 次。工作量隨 <i>n</i>² 增長。</p>`,
    cam: cam('selection', -0.3, 0.4, 31), lit: 'selectionBars', look: {}, scene: 'selection',
    fig: "每一趟，從剩下的找出最小者",
  },
  {
    kicker: '7.3', title: "插入排序", sub: "把每個項目滑到定位",
    body: `
      <p class="lede"><b>插入排序</b>讓串列的前段保持已排序。每一趟取下一個項目，把它向左滑過比它大的項目，放進它們之間的位置。</p>
      ${pre(T.insertion.code)}
      ${outPre(T.insertion)}
      <p>第 <i>k</i> 趟之後，前 <i>k</i> + 1 個項目（藍色）彼此之間已有順序，不過後面的項目仍可能插進它們之間：第 3 趟把 1 一路滑到最前面。第 2 趟沒有移動任何東西，因為 8 已經比前面所有項目都大。</p>
      <p>在幾乎已排序的串列上，每個項目只滑一點點，所以插入排序很快，接近 <i>n</i> 步。在反向排列的串列上，每個項目都要滑到底：約 <i>n</i>²/2 步，和選擇排序差不多。</p>`,
    cam: cam('insertion', -0.3, 0.4, 31), lit: 'insertionBars', look: {}, scene: 'insertion',
    fig: "每個項目滑進定位",
  },
  {
    kicker: '7.4', title: "合併排序", sub: "分割、排序、合併",
    body: `
      <p class="lede"><b>合併排序</b>是遞迴的（第 3.6 頁）：把串列對半分開，各自排序，再不斷取出前端較小的項目，把兩個已排序的一半<b>合併</b>起來。</p>
      ${pre(T.merge.code)}
      ${outPre(T.merge)}
      <p>少於 2 個項目的部分本來就已排序：這是基本情況。圖形在各次呼叫回傳時顯示每次合併：先是成對的（<code>xs[0:2]</code>、<code>xs[2:4]</code>），然後是左半 <code>xs[0:4]</code>，接著是右半，最後是整個串列。剛合併好的部分是藍色。</p>
      <p>把 ${mer[0].xs.length} 個項目一再對半，經過 log₂ ${mer[0].xs.length} = 3 層就會降到單一項目，而每一層的合併加起來會碰到全部 <i>n</i> 個項目。所以合併排序大約需要 <i>n</i> log₂ <i>n</i> 步：一百萬個項目約 20 million（兩千萬）步，選擇排序則約要五千億步。</p>`,
    cam: cam('merge', -0.3, 0.3, 31), lit: 'mergeBars', look: {}, scene: 'merge',
    fig: "已排序的兩半，合併",
  },
  {
    kicker: '7.5', title: "Big-O", sub: "工作量如何隨 n 增長",
    body: `
      <p class="lede"><b>Big-O 記號</b>描述演算法的步數如何隨輸入增大而增長，忽略常數倍：線性搜尋是 O(<i>n</i>)，二分搜尋是 O(log <i>n</i>)，選擇排序是 O(<i>n</i>²)，合併排序是 O(<i>n</i> log <i>n</i>)。</p>
      ${pre(T.steps.code)}
      ${outPre(T.steps)}
      ${tbl(['n', "線性搜尋", "二分搜尋", "n(n − 1)/2"], G.map(g => [fmt(g.n), fmt(g.lin), g.bin, fmt(g.pairs)]))}
      <p>圖形畫出小 <i>n</i> 時的曲線：<i>n</i>²（紅色）很快就把其他曲線甩在後面。表格顯示這為什麼重要：在一百萬個項目時，二分搜尋需要 ${big.bin} 次探查，<i>n</i>² 的排序約需要 ${fmt(big.pairs)} 次比較。以每秒十億個簡單步驟計算，那大約是 8 分鐘，而 <i>n</i> log <i>n</i> 只要不到一秒。</p>
      <p>Big-O 通常指<b>最壞情況</b>。更快的電腦只是把速度乘上一個常數；更好的演算法則會改變曲線。</p>`,
    cam: cam('grow', 0, 0.2, 30), lit: 'curves', look: {}, scene: 'grow',
    fig: "log n, n, n log n, n²",
  },
  {
    kicker: '7.6', title: "計算步數", sub: "從程式碼讀出 Big-O",
    body: `
      <p class="lede">簡單程式碼的 Big-O 可以從它的迴圈看出來。一個走過 <i>n</i> 個項目的迴圈是 O(<i>n</i>)。迴圈裡再放一個迴圈，各自走過這些項目，就是 O(<i>n</i>²)。</p>
      ${pre(T.pairs.code)}
      ${outPre(T.pairs)}
      <p>這是在數 <i>n</i> 個項目的配對數：對每個 <code>i</code>，內層迴圈走過它後面的項目。<i>n</i> = 4 時是 3 + 2 + 1 = ${pc}，與 <i>n</i>(<i>n</i> − 1)/2 = ${pf} 相符。像簡單的重複檢查那樣比較每一對，就是 O(<i>n</i>²)。</p>
      <p>注意隱藏的迴圈：<code>x in a_list</code>、<code>a_list.index(x)</code> 和 <code>a_list.remove(x)</code> 各自都會走過整個串列，所以把其中一個放進迴圈裡就會變成 O(<i>n</i>²)。<code>x in a_set</code> 和字典查找在任何大小下花的時間都差不多（第 5 章），所以先把串列轉成集合，常常就能解決。</p>`,
    cam: cam('pairs', -0.4), lit: 'pairsF', look: {}, scene: 'pairs',
    fig: "迴圈裡的迴圈",
  },
  {
    kicker: '7.7', title: "實際中的排序", sub: "sorted、sort 與 key",
    body: `
      <p class="lede">在真正的程式中，請用 Python 內建的排序：<code>sorted(xs)</code> 回傳一個新的已排序串列，<code>xs.sort()</code> 則就地排序。它是 <b>Timsort</b>，合併排序與插入排序的混合：最壞情況為 O(<i>n</i> log <i>n</i>)，對已經部分有序的串列則很快。</p>
      ${pre(T.practice.code)}
      ${outPre(T.practice)}
      <p><code>key=len</code> 依每個單字的長度排序，而不是依單字本身。<code>min</code> 和 <code>max</code> 也可以接受 key。</p>
      ${pre(T.stable.code)}
      ${outPre(T.stable)}
      <p>Python 的排序是<b>穩定的</b>：key 相同的項目保持原有順序。“pear” 仍排在 “kiwi” 前面（兩者都是 4 個字母），(“b”, 2) 仍排在 (“a”, 2) 前面。<code>lambda p: p[1]</code> 是一行的函式，回傳每一對的第二個項目。<code>reverse=True</code> 則從最大的開始排。</p>
      <p>自己寫排序是理解它們的方法；實際使用時，內建的排序更快，而且已經測試過。</p>`,
    cam: cam('practice', -0.4), lit: 'practiceH', look: {}, scene: 'practice',
    fig: "依長度穩定排序",
  },
];

const ba = s => M.binAt(M.U(s, 'binary'));
const sa = (s, k) => { const st = M.SORTS[k], a = M.seqAt(M.U(s, k), st.length); return { a, S: st[a.k] }; };
const sortPlate = (k, text) => ({ text, facts: s => { const { a, S } = sa(s, k); return [['step', a.k === 0 ? 'before' : a.k], ['list', list(S.xs)], ...(S.done ? [['blue', `索引 ${S.done[0]} 到 ${S.done[1] - 1}`]] : [])]; } });
const ga = s => M.growAt(M.U(s, 'grow'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  sorted: { text: `正在搜尋 ${M.TARGET} 的已排序串列。lo 到 hi 之外的項目已被排除（降低）；mid 是被探查的項目，以紅色顯示。`, facts: s => [['lo', ba(s).P.lo], ['mid', `${ba(s).P.mid}（內容為 ${ba(s).P.v}）`], ['hi', ba(s).P.hi], ['probe', `${ba(s).i + 1} of ${M.PROBES.length}`]] },
  selectionBars: sortPlate('selection', "以長條表示的串列。每一趟把剩下最小的項目交換到下一個位置（藍色：已定位）。"),
  insertionBars: sortPlate('insertion', "以長條表示的串列。每一趟把下一個項目向左滑進已排序前段中的位置（藍色）。"),
  mergeBars: sortPlate('merge', "以長條表示的串列。每次合併把兩個相鄰的已排序部分合成一個已排序部分（藍色）。"),
  curves: { text: "log₂ n、n、n log₂ n 和 n² 的步數對 n 的關係。n 小時它們很接近；隨著 n 增大，n² 逐漸拉開差距。", facts: s => M.CURVES.map(C => [C.name, `n = ${ga(s).n.toFixed(1)} 時的 ${C.f(ga(s).n).toFixed(1)}`]) },
  n: { text: "一個輸入大小 n，以及各演算法在該大小下需要的步數。", facts: s => M.CURVES.map(C => [C.what, C.f(ga(s).n).toFixed(1)]) },
};
