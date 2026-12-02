// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const f2 = x => x.toFixed(2);
const chains = M.CH_TABLE.map((c, b) => c.length ? `${b}: ${c.join(' → ')}` : '').filter(Boolean).join('; ');
const costTable = `<table class="data"><tr><th>α</th>${M.COST.map(c => `<th>${c.name}</th>`).join('')}</tr>${M.COST_A.map(a => `<tr><td>${a}</td>${M.COST.map(c => `<td>${f2(c.f(a))}</td>`).join('')}</tr>`).join('')}</table>`;
const sumMod = M.ANAGRAMS[0].sum % M.STR_M;

export const PAGES = [
  {
    kicker: "第 3 章", title: "雜湊表", sub: "不必搜尋就能找到一個鍵",
    body: `
      <p class="lede"><b>雜湊表</b>把鍵(以及在映射中,每個鍵所附的值)存放在一個有 <b>m 個桶</b>的陣列中。<b>雜湊函數</b> h 把鍵轉成桶的索引,所以找一個鍵就是計算 h(key) 並查看一個地方:插入、搜尋與刪除的時間都是<b>期望 O(1)</b>。</p>
      <p>這張圖用 h(k) = k mod ${M.CH_M},把 ${list(M.CH_KEYS)} 插入 ${M.CH_M} 個桶。不同的鍵可能落進同一個桶,這就是<b>碰撞</b>:${M.CH_KEYS[0]}、${M.CH_TABLE[1][1]} 與 ${M.CH_TABLE[1][2]} 的餘數都是 1。這裡每個桶保存一條<b>鏈</b>,也就是由它的鍵組成的鏈結串列:${chains}。</p>
      <p>Python 的 dict 與 set,以及 Java 的 HashMap 與 HashSet,都是雜湊表。本章介紹雜湊函數(3.1)、處理碰撞的兩種方式,即鏈結法(3.2)與開放定址法(3.3–3.4)、調整大小(3.5)、負載決定了什麼(3.6),以及為什麼碰撞比你猜想的來得更早(3.7)。</p>
`,
    cam: cam([ST.cover + 0.2, 0.2, 0], 24), lit: 'hvTable', look: { p: 0 }, scene: 'cover',
    fig: "鍵被雜湊進鏈結的桶",
  },
  {
    kicker: '3.1', title: "雜湊函數", sub: "任何鍵都對應到一個桶的索引",
    body: `
      <p class="lede"><b>雜湊函數</b>把每個鍵對應到 0 … m − 1 中的一個索引。它必須是<b>確定性的</b>(同一個鍵永遠得到同一個索引),而且應該要快,並讓鍵<b>均勻分散</b>到各個桶中。</p>
      <p>對整數而言,<b>除法</b>(division method)h(k) = k mod m,在 m 是不接近 2 的次方的質數時效果良好。如果 m 是 2 的次方,k mod m 只保留 k 最低的幾個位元,只在高位元上不同的鍵就全都會碰撞。</p>
      <p>字串要先轉成數字。<b>多項式雜湊</b>把字元當作 31 進位的各個位數,用 Horner 法則來計算:</p>
      ${pre(M.HASH)}
      <p>對 ${C(`"${M.STR}"`)}:h = ${M.SH.steps.map(s => s.h).join(', then ')},而 ${M.SH.h} mod ${M.STR_M} = ${M.SH.bucket}。Java 的 String.hashCode 使用同樣的底 31(以會溢位繞回的 32 位元運算)。</p>
      <p>如果改成把字元碼直接相加,每個字母異位詞都會得到相同的雜湊:${M.ANAGRAMS.map(a => C(`"${a.s}"`)).join(', ')} 的總和都是 ${M.ANAGRAMS[0].sum},桶 ${sumMod}。多項式則給每個位置不同的權重;它把 ${C('"cab"')} 送到桶 ${M.ANAGRAMS[0].bucket},把 ${C('"abc"')} 與 ${C('"bca"')} 送到 ${M.ANAGRAMS[1].bucket}。這兩個仍然碰撞:可能的鍵比桶多,有些碰撞是無可避免的。</p>
      <p><b>密碼學</b>雜湊函數(SHA-256)還多了一項要求:要刻意找出碰撞必須是不可行的。雜湊表不需要這點,所以使用更快的函數。</p>
`,
    cam: cam([ST.string + 0.4, -1.4, 0], 31), lit: 'shH', look: { p: 1 }, scene: 'string',
    fig: "逐字元雜湊一個字串",
  },
  {
    kicker: '3.2', title: "獨立鏈結法", sub: "每個桶是一個串列",
    body: `
      <p class="lede">在<b>獨立鏈結法</b>下,桶 i 存放每個 h(key) = i 的鍵所組成的串列。插入就是加到該串列;搜尋與刪除則是走訪它。</p>
      ${pre(M.SEARCH)}
      <p>搜尋 ${M.CH_PROBES[0].k} 時,雜湊到桶 ${M.CH_PROBES[0].bucket},並比較 ${M.CH_PROBES[0].probes} 個鍵。搜尋不存在的 ${M.CH_PROBES[1].k} 時,同樣落入桶 ${M.CH_PROBES[1].bucket},而且必須走完整條鏈,共 ${M.CH_PROBES[1].probes} 個鍵,才能確定。</p>
      <p><b>負載因子</b>是 <b>α = n/m</b>,也就是每個桶的鍵數:這裡是 ${M.CH_KEYS.length}/${M.CH_M} = ${f2(M.CH_KEYS.length / M.CH_M)}。如果雜湊函數把鍵均勻且獨立地分散,平均鏈長就是 α,所以搜尋失敗的成本是 Θ(1 + α),搜尋成功則約為 1 + α/2 次比較。只要把 α 限制在一個常數以內,每個操作都是<b>期望 O(1)</b>。</p>
      <p>最差情況仍是 Θ(n):如果每個鍵都雜湊到同一個桶,這張表就成了一條鏈結串列。鏈結法能容忍 α 大於 1;只是會依比例變慢。</p>
`,
    cam: cam([ST.chain - 0.2, -0.8, 0], 31), lit: 'chTable', look: { p: 2 }, scene: 'chain',
    fig: "搜尋一條鏈:先命中,再未命中",
  },
  {
    kicker: '3.3', title: "開放定址法", sub: "線性探測與群聚",
    body: `
      <p class="lede">在<b>開放定址法</b>下,每個鍵都存在陣列本身,一格放一個。發生碰撞時,鍵會依固定的順序<b>探測</b>其他格,直到找到空格。搜尋遵循同樣的順序,在找到該鍵或遇到空格時停止。</p>
      ${pre(M.PROBE)}
      <p><b>線性探測</b>依序嘗試 h(k)、h(k) + 1、h(k) + 2、…(mod m)。用 h(k) = k mod ${M.LP_M} 插入 ${list(M.LP_KEYS)}:${M.LP.probes.map(p => `${p.k} → 第 ${p.at} 格${p.probes > 1 ? ` (${p.probes} 次探測)` : ''}`).join(', ')}。</p>
      <p>這些鍵形成了一段不間斷的連續區段:42、12 與 32 都雜湊到第 2 格,並散開到第 3 與第 4 格,接著 15 與 25 雜湊到第 5 格,這段連續區段又長到第 ${M.LP_CLUSTER[1]} 格。現在任何雜湊到 ${M.LP_CLUSTER[0]} 到 ${M.LP_CLUSTER[1]} 之間的新鍵,都會探測到第 ${M.LP_CLUSTER[1] + 1} 格:最多 ${M.LP_CLUSTER[1] - M.LP_CLUSTER[0] + 2} 次探測。像這樣被占用的連續區段稱為<b>主群聚</b>,它們越長就越容易被撞上,所以會增長並合併,而長的區段就意味著長的探測序列。</p>
      <p><b>二次探測</b>(h + 1²、h + 2²、…)與<b>雙重雜湊</b>(h₁(k) + i·h₂(k))改用跳躍的方式,可以打散群聚。儘管如此,線性探測仍然很受歡迎:連續的格子對快取友善,而且在 α 維持較低時速度非常快。開放定址法需要 α &lt; 1:表格裝不下比格子數更多的鍵。</p>
`,
    cam: cam([ST.probe, -0.6, 0], 27), lit: 'lpTable', look: { p: 3 }, scene: 'probe',
    fig: "線性探測形成群聚",
  },
  {
    kicker: '3.4', title: "用墓碑標記來刪除", sub: "空格會讓搜尋停止",
    body: `
      <p class="lede">從開放定址的表中刪除,不能單純把該格清空,因為空格正是告訴搜尋該停下來的訊號。</p>
      <p>在 3.3 的表中,${M.DEL_FIND} 是在探測 ${M.WITH_TOMB.seen.slice(0, -1).join(' and ')} 之後放到第 ${M.WITH_TOMB.at} 格的。如果刪除 ${M.DEL_KEY}(第 ${M.LP.T.indexOf(M.DEL_KEY)} 格)的方式是清空它的格子,搜尋 ${M.DEL_FIND} 時會檢查第 ${M.WITHOUT.seen[0]} 格,發現第 ${M.LP.T.indexOf(M.DEL_KEY)} 格是空的,就錯誤地回報 ${M.DEL_FIND} 不存在。</p>
      <p>正確的做法是在該格放一個<b>墓碑標記</b>(tombstone),表示「已刪除」。搜尋時把它當作已占用而繼續探測(在探測 ${M.WITH_TOMB.probes} 次後找到 ${M.DEL_FIND});插入時則可以重複使用它。</p>
      <p>墓碑標記會累積並使搜尋變長,所以表格會把它們算進負載,並在重建時全部清除(3.5)。線性探測也允許不用墓碑標記來刪除,做法是把群聚中後面的鍵往回搬進空隙;而鏈結法則避開了這個問題,因為從鏈中刪除只是一般的串列刪除。</p>
`,
    cam: cam([ST.tomb - 0.3, -0.2, 0], 31), lit: 'tbTable', look: { p: 4 }, scene: 'tomb',
    fig: "墓碑標記讓探測路徑保持完整",
  },
  {
    kicker: '3.5', title: "調整大小", sub: "藉由增大 m,讓 α 保持有界",
    body: `
      <p class="lede">期望 O(1) 的成本只在 α 維持在某個常數以下時才成立。隨著鍵的加入,表格會<b>調整大小</b>:它配置大約兩倍多的桶,並對每個鍵<b>重新雜湊</b>,因為 h(k) 取決於 m。</p>
      <p>這張圖把 ${list(M.RS_KEYS)} 插入 ${M.RS_M} 個桶,並在 α 將超過 ${M.RS_MAX} 之前調整大小。第四個鍵會使 α = 4/${M.RS_M} = 1,所以表格先加倍到 ${M.RS.m},而舊的鍵會移動:${M.RS_KEYS.slice(0, 3).map(k => `${k} 從桶 ${k % M.RS_M} 移到 ${k % M.RS.m}`).join(', ')}。</p>
      <p>一次調整大小的成本是 Θ(n),但加倍使它很少發生,而與動態陣列(1.7)相同的論證可得出每次插入 <b>O(1) 攤銷</b>。Java 的 HashMap 在 α 超過 0.75 時加倍;CPython 的 dict 在三分之二滿時調整大小。當許多鍵被刪除時,表格也可以縮小。</p>
      <p>因為鍵會移動,雜湊表沒有有意義的順序:走訪它時,鍵是依它們的桶碰巧排列的順序被造訪。(Python 的 dict 用另一個陣列來保持插入順序。)</p>
`,
    cam: cam([ST.resize - 0.1, 0, 0], 28), lit: 'rsNew', look: { p: 5 }, scene: 'resize',
    fig: "加倍與重新雜湊",
  },
  {
    kicker: '3.6', title: "多滿才算太滿", sub: "預期探測次數對 α",
    body: `
      <p class="lede">一次操作的期望成本取決於負載因子 α,而不是 n。假設雜湊函數是均勻的,期望探測次數如下:</p>
      <table class="data"><tr><th></th><th>成功的搜尋</th><th>失敗的搜尋、插入</th></tr>
        <tr><td>鏈結法</td><td>1 + α/2</td><td>1 + α</td></tr>
        <tr><td>線性探測</td><td>½(1 + 1/(1 − α))</td><td>½(1 + 1/(1 − α)²)</td></tr></table>
      <p>(線性探測的公式出自 Knuth,1963 年。)在幾種負載下:</p>
      ${costTable}
      <p>鏈結法緩慢而線性地退化。線性探測在低負載時表現極佳,但在 α 接近 1 時就崩壞:在 α = ${M.COST_A[2]} 時,一次未命中平均要探測 ${f2(M.COST[2].f(M.COST_A[2]))} 次。這就是開放定址的表比鏈結的表在較低的 α 時就調整大小的原因。</p>
`,
    cam: cam([ST.cost + 0.4, 0.2, 0], 27), lit: 'cbBoard', look: { p: 6 }, scene: 'cost',
    fig: "探測次數對負載因子",
  },
  {
    kicker: '3.7', title: "碰撞來得很早", sub: "生日問題",
    body: `
      <p class="lede">要多少個鍵才會有兩個碰撞?把 n 個鍵均勻地雜湊進 m 個桶,全部落在不同桶的機率是</p>
      <p class="eq">P(no collision) = (m/m) · ((m − 1)/m) · … · ((m − n + 1)/m)</p>
      <p>當 m = ${M.BDAY_M}(一年中的生日)時,碰撞發生的機率在 n = ${M.BDAY_HALF} 時就超過一半:${(100 * (1 - M.pNoCollision(M.BDAY_HALF))).toFixed(1)}%。在 n = 50 時是 ${(100 * (1 - M.pNoCollision(50))).toFixed(1)}%。第一次碰撞平均大約在 √(πm/2) 個鍵之後出現:m = ${M.BDAY_M} 時是 ${M.meanFirst(M.BDAY_M).toFixed(1)}。</p>
      <p>所以碰撞並不代表雜湊函數不好;有 √m 個鍵時,碰撞本來就是預期中的事。表格必須從一開始就用鏈結或探測來處理它們。</p>
      <p>雜湊表是<b>集合</b>(x 在裡面嗎?)與<b>映射</b>(存在鍵 x 之下的值)的預設選擇:統計單字出現頻率、快取結果、去除重複項目、依 ID 查詢紀錄。它們無法便宜地做到的,是任何與<b>順序</b>有關的事:最小的鍵、x 之後的下一個鍵、某個範圍內的所有鍵。那是第 4 章搜尋樹的工作。</p>
`,
    cam: cam([ST.bday + 0.4, 0.2, 0], 22), lit: 'bdBoard', look: { p: 7 }, scene: 'bday',
    fig: "生日問題",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  hvTable: { text: `${M.CH_M} 個桶。一個鍵進入桶 k mod ${M.CH_M};碰撞的鍵共用該桶的鏈。`, facts: nowFacts('cover') },
  shChars: { text: "字串中的字元,每一個都換成它的字元碼。", facts: nowFacts('string') },
  shH: { text: "執行中的雜湊值:乘以 31,再加上下一個字元碼。最後以 mod m 選出桶。", facts: () => [['h', M.SH.h], ['bucket', M.SH.bucket]] },
  shTable: { text: `${M.STR_M} 個桶,桶數是質數。`, facts: () => [['m', M.STR_M]] },
  chTable: { text: "鏈結的桶。搜尋時先算出桶,再只走訪那一條鏈。", facts: nowFacts('chain') },
  chQ: { text: "被搜尋的鍵。", facts: () => M.CH_PROBES.map(q => [`${q.k}`, q.found ? `探測 ${q.probes} 次後找到` : `探測 ${q.probes} 次後確定不存在`]) },
  lpTable: { text: `${M.LP_M} 格中的線性探測:鍵發現它的格子已被占用,就試下一格。`, facts: nowFacts('probe') },
  tbTable: { text: "被刪除的鍵所在的格子留下墓碑標記,所以路徑經過它的搜尋會繼續往下。", facts: nowFacts('tomb') },
  tbQ: { text: `${M.DEL_FIND}:起始格 ${M.DEL_FIND % M.LP_M},存放在 ${M.WITH_TOMB.at}。`, facts: () => [["使用墓碑標記", `找到,探測 ${M.WITH_TOMB.probes} 次`], ["格子被清空", `探測 ${M.WITHOUT.seen.length} 次後錯誤地判定不存在`]] },
  rsOld: { text: `m = ${M.RS_M} 時的表格。再多一個鍵就會使 α 超過 ${M.RS_MAX}。`, facts: () => [['m', M.RS_M], ["最大 α", M.RS_MAX]] },
  rsNew: { text: `m = ${M.RS.m} 時的表格:每個鍵都用新的 m 重新雜湊。`, facts: nowFacts('resize') },
  cbBoard: { text: "每次搜尋的預期探測次數,作為 α 的函數。藍色:鏈結法。紅色:線性探測。粗線:失敗的搜尋;細線:成功的搜尋。", facts: s => { const a = M.costAlpha(s); return [['α', f2(a)], ...M.COST.map(C => [C.name, f2(C.f(a))])]; } },
  cbA: { text: "負載因子:每格的鍵數。", facts: s => [['α', f2(M.costAlpha(s))]] },
  bdBoard: { text: `n 個鍵放進 ${M.BDAY_M} 個桶,至少出現一次碰撞的機率。在 n = ${M.BDAY_HALF} 時超過一半。`, facts: () => [[`n = ${M.BDAY_HALF}`, (1 - M.pNoCollision(M.BDAY_HALF)).toFixed(3)], ["n = 50", (1 - M.pNoCollision(50)).toFixed(3)]] },
  bdN: { text: "到目前為止已雜湊的鍵數。", facts: s => { const n = Math.round(M.bdayN(s)); return [['n', n], ['P(collision)', (1 - M.pNoCollision(n)).toFixed(3)]]; } },
};
