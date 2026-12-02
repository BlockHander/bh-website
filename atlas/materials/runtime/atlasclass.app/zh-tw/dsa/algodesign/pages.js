// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const n0 = x => x.toLocaleString('en-US');
const BIG = 1000000, PB = M.power(1, BIG);
const iv = ([s, e]) => `${s}–${e}`;
const lead = (x, d = 1) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(d)} × 10<sup>${e}</sup>`; };

export const PAGES = [
  {
    kicker: "第 7 章", title: "演算法設計", sub: "分治法、貪婪演算法、動態規劃",
    body: `
      <p class="lede">前面幾章是一次處理一個問題。其中大多數演算法都源自少數幾種<b>設計策略</b>,懂得這些策略,才能為還沒有人替你解決的問題發明出演算法。</p>
      <p><b>分治法</b>把問題切成自身較小的副本(合併排序、二分搜尋)。<b>貪婪</b>演算法選擇當下看起來最好的做法,而且絕不反悔(Dijkstra、Kruskal)。<b>動態規劃</b>把每個較小的子問題只解一次,把答案存進表格,再用它們建構出大問題的答案。</p>
      <p>這張圖逐列填入一張動態規劃表格:在 ${M.LX} 和 ${M.LY} 中都依序出現的最長字母序列的長度。答案 ${M.LC.str} 是從表格中讀回來的。</p>
      <p>本章依序介紹分治法(7.1)、貪婪演算法及其失效之處(7.2–7.3)、動態規劃(7.4–7.6),最後是目前沒有任何已知策略能快速解決的問題(7.7)。</p>
`,
    cam: cam([ST.cover, -0.1, 0], 30), lit: 'cvTab', look: { p: 0 }, scene: 'cover',
    fig: "動態規劃表格",
  },
  {
    kicker: '7.1', title: "分治法", sub: "拆分、解決各部分、合併",
    body: `
      <p class="lede"><b>分治法</b>有三個步驟:<b>分割</b>(divide)問題成較小的實例,以遞迴方式<b>解決</b>(conquer)它們,再<b>合併</b>(combine)它們的答案。合併排序(5.2)與二分搜尋(1.1)是經典的例子。</p>
      <p>用連乘 n 個 x 來計算 x<sup>n</sup>,需要 n − 1 次乘法。但當 n 為偶數時 x<sup>n</sup> = (x<sup>n/2</sup>)²,當 n 為奇數時則是 x · (x<sup>(n−1)/2</sup>)²,所以只要一個一半大小的答案,再平方就夠了:</p>
      ${pre(M.POWER)}
      <p>這張圖計算 ${M.PX}<sup>${M.PN}</sup>:呼叫一路往下 ${M.PW.calls.map(c => c.n).join(', ')},然後答案逐層回傳,每次都平方。只要 ${M.PW.mults} 次乘法,而不是 ${M.PN - 1} 次;當 n = ${n0(BIG)} 時,是 ${PB.mults} 次而不是 ${n0(BIG - 1)} 次。</p>
      <p>其成本為 T(n) = T(n/2) + O(1),由主定理(1.6)解得 <b>Θ(log n)</b>。加密演算法(RSA)就是用這個方法,把數百位數的數字提升到極大的次方。同樣的想法還能讓乘法比學校教的算法更快:<b>Karatsuba</b> 用三個一半大小的乘積(而不是四個)來乘兩個 n 位數,為 Θ(n<sup>log₂ 3</sup>) ≈ Θ(n<sup>1.585</sup>),而 <b>Strassen</b> 以 Θ(n<sup>2.807</sup>) 做矩陣乘法。</p>
`,
    cam: cam([ST.power, -2.4, 0], 33), lit: 'pwVals', look: { p: 1 }, scene: 'power',
    fig: "快速冪(平方取冪)",
  },
  {
    kicker: '7.2', title: "貪婪演算法", sub: "當下的最佳選擇,絕不反悔",
    body: `
      <p class="lede"><b>貪婪</b>演算法一次做一個選擇來建構答案,永遠選當下看起來最好的。它快速又簡單,而且對某些問題可以證明是最佳的。</p>
      <p><b>區間排程:</b>一間教室與 ${M.IVS.length} 個會議申請,每個都有開始與結束時間。要排進盡可能多的會議。有效的規則是:<b>選結束得最早的會議</b>,丟掉所有與它重疊的,再重複。</p>
      ${pre(M.GREEDY)}
      <p>這張圖排了 ${M.SCH.chosen.map(iv).join(', ')}:${M.SCH.chosen.length} 場會議,是最多的。為什麼?取任一個最佳排程,它的第一場會議結束時間不會比貪婪選擇更早,所以換成貪婪的選擇仍然有效、長度也一樣;對每一場會議重複這個過程(<b>交換論證</b>)。</p>
      <p>其他看起來同樣合理的規則是錯的。<b>最短優先</b>在 0–5、4–6、5–10 上會失敗:它選了 4–6,擋住了另外兩個,但 0–5 與 5–10 本來可以並存。<b>最早開始</b>在一場很長的會議最先開始時會失敗。排序主導了成本:<b>O(n log n)</b>。Dijkstra(6.5)、Kruskal(6.7)與霍夫曼編碼也都是貪婪演算法。</p>
`,
    cam: cam([ST.greedy, -2.6, 0], 46), lit: 'grIv', look: { p: 2 }, scene: 'greedy',
    fig: "區間排程,結束最早者優先",
  },
  {
    kicker: '7.3', title: "貪婪失效的時候", sub: "找零錢,以及一張不會失敗的表格",
    body: `
      <p class="lede">用面額為 ${M.COINS.join(', ')} 的硬幣,以盡可能少的硬幣湊出 ${M.AMT} 分。貪婪法選最大的可用硬幣:${M.GC.join(' + ')},共 ${M.GC.length} 枚。但 ${M.MC.used.join(' + ')} 只要 ${M.MC.used.length} 枚。第一個選擇是錯的,而貪婪法絕不反悔。</p>
      <p>(用美國硬幣 1、5、10 和 25 時,貪婪法恰好是最佳的;用這組面額就不是了。)</p>
      <p>解法是考慮每一種第一枚硬幣。如果面額 c 的硬幣在 a 的最佳答案中,其餘部分就是 a − c 的最佳答案,所以</p>
      <p class="eq">best[a] = 1 + min over coins c ≤ a of best[a − c]</p>
      ${pre(M.COIN_DP)}
      <p>這張圖填入 best[0] … best[${M.AMT}] = ${M.MC.best.join(', ')},每格都由已填好的格子(藍色)得出,然後從 ${M.AMT} 往回走,讀出所用的硬幣。成本:<b>O(amount × number of coins)</b>。</p>
      <p>這就是<b>動態規劃</b>。當問題具有<b>最佳子結構</b>(最佳答案由子問題的最佳答案構成)與<b>重疊子問題</b>(同樣的子問題一再出現,所以把它們存起來很划算)時,就適用它。</p>
`,
    cam: cam([ST.coins, -1.0, 0], 32), lit: 'coBest', look: { p: 3 }, scene: 'coins',
    fig: "找零錢:先貪婪,再用表格",
  },
  {
    kicker: '7.4', title: "重疊子問題", sub: "記住答案,而不是重新計算",
    body: `
      <p class="lede">費氏數列 0, 1, 1, 2, 3, 5, 8, … 每一項都是前兩項的和。這個定義可以直接寫成遞迴函式:</p>
      ${pre(M.FIB)}
      <p>它是正確的,卻慘不忍睹。這張圖畫出 fib(${M.FN}) 做的每一次呼叫:共 ${M.FT.nodes.length} 次呼叫,其中顏色深的是重做已經做過的工作。呼叫次數是 2F(n + 1) − 1,成長速度約為 1.618<sup>n</sup>:fib(40) = ${n0(M.fibVal(40))} 需要 ${n0(M.naiveCalls(40))} 次呼叫。</p>
      ${pre(M.FIB_MEMO)}
      <p><b>備忘錄法</b>(memoization)在每個答案第一次算出時就把它存起來。現在 fib(${M.FN}) 只要 ${M.FT.memo.size} 次呼叫(其中 ${M.FT.hits.size} 次直接從快取回答),fib(40) 只要 ${M.memoCalls(40)} 次:從指數時間變成 <b>Θ(n)</b>。</p>
      <p>備忘錄法是<b>由上而下</b>:像之前一樣遞迴,但先查表。<b>表格法</b>(tabulation)是<b>由下而上</b>:從最小的情況開始填表(7.3、7.5),不用遞迴。兩者都讓每個子問題只算一次;這就是動態規劃。</p>
`,
    cam: cam([ST.fib, 0, 0], 26), lit: 'fbTree', look: { p: 4 }, scene: 'fib',
    fig: "fib(5) 的每一次呼叫,以及使用快取之後",
  },
  {
    kicker: '7.5', title: "子問題的表格", sub: "最長共同子序列",
    body: `
      <p class="lede"><b>子序列</b>是保留字串中的某些字母並維持順序,不必彼此相鄰。兩個字串的<b>最長共同子序列</b>(LCS)衡量它們有多相似:它是 diff 工具與 DNA 序列比對的核心。</p>
      <p>令 L[i][j] 為 x 的前 i 個字母與 y 的前 j 個字母的 LCS 長度。如果最後一個字母相同,它們就延伸前面部分的 LCS;如果不同,則其中一個沒有被用到:</p>
      ${pre(M.LCS)}
      <p>這張圖為 ${M.LX} 與 ${M.LY} 一格一格地填入 ${M.LX.length} × ${M.LY.length} 的表格。每個格子都讀取它所依賴的格子(藍色),這些格子一定在它的上方或左方,所以逐列填入是可行的。L[${M.LX.length}][${M.LY.length}] = ${M.LC.len}。</p>
      <p>從右下角往回走(相符時走對角,否則朝較大的鄰格),就拼出一個 LCS:<b>${M.LC.str}</b>。如果逐一嘗試每個子序列,光是 x 就有 2<sup>${M.LX.length}</sup> 個;而表格法的時間與空間都是 <b>Θ(mn)</b>。</p>
`,
    cam: cam([ST.lcs, -3.3, 0], 44), lit: 'lcTab', look: { p: 5 }, scene: 'lcs',
    fig: "填入 LCS 表格",
  },
  {
    kicker: '7.6', title: "背包問題", sub: "拿或不拿",
    body: `
      <p class="lede">一個背包能裝 ${M.CAP} 公斤。每件物品都有重量和價值,而且每件只能整件拿或完全不拿(<b>0/1 背包問題</b>)。哪些物品能得到最高的總價值?</p>
      <p>以每公斤價值為準的貪婪法會拿 ${M.KG.out.join(' and ')}(${M.KG.w} 公斤,$${M.KG.v})。最佳解是 ${M.KS.take.join(' and ')}:${M.ITEMS.filter(i => M.KS.take.includes(i[0])).reduce((s, i) => s + i[1], 0)} 公斤,<b>$${M.KS.best}</b>。</p>
      <p>動態規劃一件一件物品地決定。K[i][c] 是前 i 件物品在容量 c 下能得到的最佳價值:要嘛不拿第 i 件,即 K[i − 1][c];要嘛拿它,即 K[i − 1][c − w] + v。</p>
      ${pre(M.KNAP)}
      <p>這張圖填入 ${M.ITEMS.length + 1} × ${M.CAP + 1} 的表格,然後往回走:如果某個格子與它上方的格子不同,表示該物品被拿了。對 n 件物品與容量 W,成本是 <b>Θ(n · W)</b>,相較之下暴力法要試 2<sup>n</sup> 個子集合。</p>
      <p>Θ(nW) 看起來是多項式,但 W 是一個數,只需大約 log₂ W 位數就能寫出:容量為十億時,表格就有十億欄寬。這樣的演算法稱為<b>偽多項式</b>(pseudo-polynomial)演算法,而背包問題目前還沒有已知的真正多項式演算法。</p>
`,
    cam: cam([ST.knap - 0.8, -2.0, 0], 34), lit: 'ksTab', look: { p: 6 }, scene: 'knap',
    fig: "0/1 背包表格",
  },
  {
    kicker: '7.7', title: "P 與 NP", sub: "容易檢查,卻難以求解?",
    body: `
      <p class="lede">本書中的每個演算法都在<b>多項式時間</b>內執行,也就是對某個固定的 k 為 O(n<sup>k</sup>)。有這種演算法的問題構成類別 <b>P</b>。有些問題則抗拒了所有嘗試。</p>
      <p><b>3-著色:</b>用三種顏色為圖的頂點著色,使得沒有任何一條邊連接兩個同色的頂點。沒有人知道快速找到著色方式的辦法。嘗試所有著色方式需要 3<sup>n</sup> 種:這 ${M.NV} 個頂點有 ${n0(M.tries(M.NV))} 種,100 個頂點則約有 ${lead(M.tries(100))} 種。</p>
      <p>但是要<b>檢查</b>一個提出的著色卻很容易:把每條邊看一次就行。這張圖檢查了全部 ${M.CE.length} 條邊。</p>
      ${pre(M.VERIFY)}
      <p>答案可以在多項式時間內檢查的問題,構成類別 <b>NP</b>。P 中的每個問題都屬於 NP。<b>NP 完全</b>問題是 NP 中最困難的:只要其中任何一個有快速演算法,就能得到所有問題的快速演算法。Stephen Cook 在 1971 年證明了第一個(布林可滿足性問題),Richard Karp 在 1972 年又證明了另外 21 個,包括圖著色;背包問題與旅行推銷員問題的判定版本也是 NP 完全問題。</p>
      <p><b>P = NP</b> 是否成立,也就是每個容易檢查的問題是否也容易求解,是電腦科學中最大的未解問題,克雷數學研究所千禧年大獎的獎金為 $1,000,000。多數人相信 P ≠ NP。實務上,NP 完全問題是用在一般輸入上很快的指數時間演算法、近似演算法或啟發式方法來處理。</p>
`,
    cam: cam([ST.pnp, -2.4, 0], 28), lit: 'npGraph', look: { p: 7 }, scene: 'pnp',
    fig: "檢查一個 3-著色",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvTab: { text: `${M.LX} 與 ${M.LY} 的 LCS 表格。藍色格子是相符的;答案是右下角的格子。`, facts: () => [['length', M.LC.len], ["一個 LCS", M.LC.str]] },
  pwCalls: { text: "每次呼叫都要求 n 減半(無條件捨去)後的次方。", facts: () => M.PW.calls.map(c => [`power(${M.PX}, ${c.n})`, n0(c.val)]) },
  pwVals: { text: "回傳途中的答案:平方,當 n 為奇數時再多乘一次 x。", facts: nowFacts('power') },
  grIv: { text: "時間軸上的會議申請,依結束時間排序。藍色為已排定;深色與已排定的會議重疊。紅線是教室下次空出的時間。", facts: nowFacts('greedy') },
  coBest: { text: "best[a]:湊出 a 所需的最少硬幣數。每個格子讀取往回一枚硬幣的格子(藍色)。", facts: () => M.MC.best.map((b, a) => [`best[${a}]`, b]) },
  coGreedy: { text: "貪婪找零:永遠選最大的可用硬幣。", facts: () => [['greedy', `${M.GC.join(' + ')}:${M.GC.length} 枚硬幣`], ['best', `${M.MC.used.join(' + ')}:${M.MC.used.length} 枚硬幣`]] },
  fbTree: { text: "fib(5) 做的每一次呼叫,每個圓盤標示 k 代表 fib(k)。深色:樹中其他地方已經做過的工作。", facts: () => [['calls', M.FT.nodes.length], ["使用快取", M.FT.memo.size], ['fib(5)', M.fibVal(M.FN)]] },
  lcTab: { text: "L[i][j]:前 i 個字母(往下)與前 j 個字母(往右)的 LCS 長度。", facts: nowFacts('lcs') },
  ksTab: { text: "K[i][c]:使用前 i 件物品、容量為 c 時的最佳價值。", facts: nowFacts('knap') },
  npGraph: { text: "一個提出的 3-著色(紅、藍、深色)。檢查它,每條邊只需看一眼。", facts: () => [['vertices', M.NV], ["已檢查的邊", M.CE.length], ["要嘗試的著色方式", n0(M.tries(M.NV))], ["有效的著色", M.colorings(M.CV, M.CE)]] },
};
