// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const pct = x => `${+(x * 100).toFixed(1)}%`;
const sh = a => '0x' + a.toString(16).toUpperCase().padStart(2, '0');
const kinds = sim => sim.steps.map(s => (s.kind === 'hit' ? 'hit' : s.kind === 'compulsory' ? "強制性未命中" : "衝突性未命中"));

export const PAGES = [
  {
    kicker: "第 7 章", title: "快取與記憶體", sub: "記憶體階層",
    body: `
      <p class="lede">第 6 章的管線每個週期都需要一條新指令,也可能需要一個資料字,而一個週期遠不到一奈秒。主記憶體回應所需的時間大約是它的一百倍。</p>
      <p>沒有任何一種技術能既大又快。做在處理器晶片上的小記憶體(SRAM)很快;大的記憶體(DRAM、快閃記憶體)很慢,但每位元組便宜。所以電腦採用<b>階層</b>:少數暫存器,然後是幾層<b>快取</b>,接著是主記憶體,最後是儲存裝置。</p>
      ${tbl(['level', 'latency', 'size'], M.LEVELS.map(([n, l, s]) => [n, l, s]))}
      <p>這些是目前桌上型處理器的典型整數值;實際的零件會有差異。目標是讓記憶體看起來像最底層那麼大,速度又幾乎和最上層一樣快。這能奏效,是因為程式不會隨機存取記憶體。</p>`,
    cam: { target: [ST.hier, 0.8, 0], az: 0, el: 4, dist: 54 }, lit: 'levels', look: {}, scene: 'hier',
    fig: "從小而快到大而慢",
  },
  {
    kicker: '7.1', title: "區域性", sub: "快取為什麼有效",
    body: `
      <p class="lede">程式表現出兩種<b>區域性</b>:</p>
      <ul><li><b>時間區域性</b>:現在用到的東西,很可能很快再被用到(迴圈的指令、累計的總和)。</li>
      <li><b>空間區域性</b>:它附近的東西,很可能很快被用到(下一條指令、陣列的下一個元素)。</li></ul>
      <p>快取兩者都利用。它保留最近用過的資料(時間),而且在未命中時,會抓進相鄰位元組的一整個<b>區塊</b>(或稱快取列),而不只是那一個字(空間)。</p>
      <p>圖中透過區塊為 ${M.WORDS_PER_BLOCK} 個字的快取,把一個 ${M.ARR_N} 個字的陣列加總。讀取 ${c('a[0]')} 未命中,並帶進 ${c('a[0..3]')};接下來三次讀取都命中。總共 ${M.ARR_N} 次讀取有 ${M.LOC_MISSES} 次未命中,命中率 ${pct(M.LOC_HIT)},雖然程式從未重複讀過任何一個字。真實的快取使用 64 位元組的區塊,也就是 16 個字。</p>`,
    cam: { target: [ST.locality, 0.0, 0], az: 0, el: 4, dist: 56 }, lit: 'array', look: {}, scene: 'locality',
    fig: "每個區塊一次未命中",
  },
  {
    kicker: '7.2', title: "在快取中找資料", sub: "標籤、索引、位移",
    body: `
      <p class="lede">快取存放少數幾個記憶體區塊的副本。給定一個位址,它怎麼知道要去哪裡找,以及有沒有這筆資料?</p>
      <p><b>直接映射</b>快取讓每個區塊剛好只有一個位置,也就是它的<b>組</b>。位址被切成三個欄位:</p>
      <ul><li><b>位移</b>:區塊內的哪個位元組。${M.BLOCK} 位元組的區塊需要 log<sub>2</sub> ${M.BLOCK} = ${M.OFF_BITS} 個位元。</li>
      <li><b>索引</b>:哪一組。${M.SETS} 組需要 ${M.IDX_BITS} 個位元。</li>
      <li><b>標籤</b>:其餘的 ${M.TAG_BITS} 個位元,與區塊一起儲存,用來區分共用同一組的所有位址。</li></ul>
      <p>對於 ${c(M.hex(M.ADDR))}:位移 ${M.SPLIT.off},索引 ${M.SPLIT.idx},標籤 ${M.SPLIT.tag}。快取讀取第 ${M.SPLIT.idx} 組;如果它的<b>有效位元</b>是 1,而且儲存的標籤等於 ${M.SPLIT.tag},就是<b>命中</b>,區塊的第 ${M.SPLIT.off} 個位元組就是要的資料。否則就是<b>未命中</b>:從下一層抓取區塊,連同新標籤一起存入,然後繼續。</p>
      <p>這個快取存放 ${M.SETS} × ${M.BLOCK} = ${M.CAP} 位元組。真實的 L1 快取大了數百倍,但找資料的方式相同。</p>`,
    cam: { target: [ST.split, 1.6, 0], az: 0, el: 4, dist: 48 }, lit: 'addr', look: {}, scene: 'split',
    fig: "位址指向哪裡",
  },
  {
    kicker: '7.3', title: "命中與未命中", sub: "運作中的直接映射快取",
    body: `
      <p class="lede">跟著一個很小的直接映射快取(四個單字區塊)走完八次載入。區塊為 4 位元組、共 4 組時,組號是 (位址 ÷ 4) 對 4 取餘數。</p>
      ${tbl(['load', 'set', 'result'], M.DM.steps.map((s, i) => [sh(s.a), s.set, kinds(M.DM)[i]]))}
      <p>未命中有不同的種類。<b>強制性</b>未命中是第一次碰到某個區塊:無法避免。<b>衝突性</b>未命中是因為兩個區塊爭用同一組:${c('0x00')} 和 ${c('0x10')} 都映射到第 0 組,不斷把對方逐出,但第 2 組和第 3 組卻幾乎是空的。(第三種是<b>容量性</b>未命中,來自比整個快取還大的工作集。)</p>
      <p>結果:${M.TRACE.length} 次中 ${M.DM.hits} 次命中,有 ${M.DM.conflicts} 次衝突性未命中。</p>`,
    cam: { target: [ST.dm - 2.2, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'c_dm', look: {}, scene: 'dm',
    fig: "八次載入,四組",
  },
  {
    kicker: '7.4', title: "結合度", sub: "一個區塊可以放在不只一個位置",
    body: `
      <p class="lede"><b>組結合</b>快取讓一個區塊可以放進它所屬組的好幾個<b>路</b>中的任何一個。同樣四個區塊,改成兩組、每組兩路:組號現在是 (位址 ÷ 4) 對 2 取餘數。</p>
      <p>當一組滿了,快取必須選一個犧牲者。<b>LRU</b>(最近最少使用)逐出最久沒被碰過的區塊,賭的是時間區域性。</p>
      ${tbl(['load', 'set', 'result'], M.SA.steps.map((s, i) => [sh(s.a), s.set, kinds(M.SA)[i]]))}
      <p>現在 ${c('0x00')} 和 ${c('0x10')} 和平地共用第 0 組:命中 ${M.SA.hits} 次而不是 ${M.DM.hits} 次,而且沒有衝突性未命中。只有最後一次載入,對第 0 組中的第四個區塊,才會逐出東西。</p>
      <p>代價:每次查找都要把標籤和每一路平行比較,需要更多硬體,也多花一點時間。<b>全結合</b>快取,只有一組、什麼都放在裡面,完全沒有衝突性未命中,但只有在很小時才實用。L1 快取通常是 4 到 12 路。</p>`,
    cam: { target: [ST.assoc - 1.6, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'c_assoc', look: {}, scene: 'assoc',
    fig: "同樣的載入,兩路",
  },
  {
    kicker: '7.5', title: "平均記憶體存取時間", sub: "未命中的代價",
    body: `
      <p class="lede">透過快取來看,記憶體有多快?每次存取都要付出命中時間,而未命中還要再付<b>未命中代價</b>:</p>
      <p><b>AMAT = 命中時間 + 未命中率 × 未命中代價</b></p>
      <p>用假設的數字:L1 為 1 個週期,未命中率 ${pct(M.A1.miss)},到主記憶體要 ${M.A1.penalty} 個週期:AMAT = ${M.A1.hit} + ${M.A1.miss} × ${M.A1.penalty} = <b>${M.AMAT1} 個週期</b>。即使有 95% 的命中率,記憶體仍然比快取慢了六倍。</p>
      <p>解法是再加一層。加入一個命中時間為 ${M.A2.l2hit} 個週期的 L2,它對到達它的存取有 ${pct(M.A2.l2miss)} 未命中。L1 的未命中代價就變成 L2 自己的 AMAT:${M.A2.l2hit} + ${M.A2.l2miss} × ${M.A1.penalty} = ${M.L2_TIME} 個週期。所以</p>
      <p>AMAT = ${M.A1.hit} + ${M.A1.miss} × ${M.L2_TIME} = <b>${M.AMAT2} 個週期</b>。</p>
      <p>每一層都攔下上一層未命中的大部分,這就是處理器有三層快取的原因。</p>`,
    cam: { target: [ST.amat + 1.2, 0.2, 0], az: 0, el: 4, dist: 46 }, lit: 'amat1', look: {}, scene: 'amat',
    fig: "一層與兩層的比較",
  },
  {
    kicker: '7.6', title: "寫入", sub: "寫透與寫回",
    body: `
      <p class="lede">儲存指令會改變快取中區塊的副本。主記憶體什麼時候才會知道?</p>
      <p><b>寫透</b>:每次儲存也寫入記憶體。簡單,而且記憶體永遠是最新的,但對同一個區塊的 ${M.STORES} 次儲存就表示 ${M.WT_WRITES} 次緩慢的記憶體寫入。一個小的<b>寫入緩衝區</b>讓處理器在它們排空的同時繼續工作。</p>
      <p><b>寫回</b>:儲存只改變快取,並設定區塊的<b>髒位元</b>。記憶體只在髒區塊被逐出時寫入一次:${M.STORES} 次儲存只寫 ${M.WB_WRITES} 次。幾乎所有現代快取都是寫回。</p>
      <p>有多個核心、各自有自己的快取時,寫回快取會帶來新的問題:另一個核心可能持有過時的副本。<b>快取一致性</b>協定(例如 MESI)追蹤哪些快取持有每個區塊,並在寫入前讓其他快取的副本失效。</p>`,
    cam: { target: [ST.writes, 0.8, 0], az: 0, el: 4, dist: 44 }, lit: 'wb', look: {}, scene: 'writes',
    fig: "十次儲存",
  },
  {
    kicker: '7.7', title: "虛擬記憶體", sub: "每個程式都有自己的位址空間",
    body: `
      <p class="lede">每個程式編譯時,都當作整個記憶體只屬於自己。<b>虛擬記憶體</b>讓這件事成真:每個程式的<b>虛擬</b>位址會被轉譯成主記憶體中的<b>實體</b>位址。</p>
      <p>記憶體被分成<b>頁</b>,在 RISC-V 的 Sv32 方案中每頁 ${M.PAGE / 1024} KiB。位址的低 ${M.PO_BITS} 位元(2<sup>${M.PO_BITS}</sup> = ${M.PAGE})是頁內的位移,原封不動地通過;高 ${M.VPN_BITS} 位元是<b>虛擬頁號</b>,由<b>頁表</b>對應到實體頁號。</p>
      <p>${c(M.hex(M.VA))}:頁 ${c(M.hex(M.VPN, 5))},位移 ${c(M.hex(M.PO, 3))}。頁表把那一頁對應到 ${c(M.hex(M.PPN, 5))}(假設),得到 ${c(M.hex(M.PA))}。</p>
      <p>作業系統填寫頁表,所以程式彼此隔離:一個程式連別人的記憶體都指不到。不在記憶體中的頁會引發<b>分頁錯誤</b>,作業系統再從儲存裝置載入它。平坦的頁表每個程式需要 2<sup>${M.VPN_BITS}</sup> 個項目 × ${M.PTE_BYTES} 位元組 = ${M.FLAT_BYTES / 2 ** 20} MiB,所以 Sv32 使用 ${M.PT_LEVELS} 層、每層 ${M.PT_ENTRIES} 個項目的表,只在需要的地方才建立。</p>`,
    cam: { target: [ST.vm, 1.0, 0], az: 0, el: 4, dist: 46 }, lit: 'ptable', look: {}, scene: 'vm',
    fig: "從虛擬到實體",
  },
  {
    kicker: '7.8', title: "TLB", sub: "轉譯用的快取",
    body: `
      <p class="lede">頁表放在主記憶體中,所以轉譯每個位址,就會讓每次載入、儲存和取指多出 ${M.PT_LEVELS} 次記憶體讀取。這會讓快取變得沒有意義。</p>
      <p>解法是再用一個快取。<b>轉譯後備緩衝區</b>(TLB)存放最近的轉譯,從頁號對應到頁號。它很小(幾十到幾千個項目),每次存取都會檢查,和 L1 快取同時進行。</p>
      <p>因為一頁是 ${M.PAGE} 位元組,頁的區域性比快取區塊更強:對陣列的迴圈會碰同一頁上千次。圖中,一個 ${M.TLB_N} 項目的 TLB 服務對四個頁的 ${M.PAGES_TRACE.length} 次存取:${M.TLB.hits} 次命中,${M.PAGES_TRACE.length - M.TLB.hits} 次未命中是每一頁的第一次使用。真實的程式 TLB 命中率超過 99%。</p>
      <p>發生 TLB 未命中時,硬體(或作業系統)會走訪頁表並重新填入 TLB。本章的概念,快取與轉譯,讓管線化處理器能對著慢了一百倍的記憶體全速執行。</p>`,
    cam: { target: [ST.tlb, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'tlbt', look: {}, scene: 'tlb',
    fig: "四個項目,十二次存取",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  levels: { text: "記憶體階層(典型數字)。", facts: s => { const l = M.LEVELS[M.hierAt(at(s, 'hier')).k]; return [['level', l[0]], ['latency', l[1]], ['size', l[2]]]; } },
  array: { text: "逐字加總的陣列。", facts: () => [['reads', M.ARR_N], ['misses', M.LOC_MISSES], ["命中率", pct(M.LOC_HIT)]] },
  blocks: { text: "每次未命中都會把一整個區塊帶進快取。", facts: () => [['block', `${M.WORDS_PER_BLOCK} words`]] },
  addr: { text: "為快取而切開的位址。", facts: () => [['tag', `${M.TAG_BITS} 個位元 = ${M.SPLIT.tag}`], ['index', `${M.IDX_BITS} 個位元 = ${M.SPLIT.idx}`], ['offset', `${M.OFF_BITS} 個位元 = ${M.SPLIT.off}`]] },
  dmcache: { text: "直接映射快取:每組都有有效位元、標籤和資料。", facts: () => [['sets', M.SETS], ['block', `${M.BLOCK} bytes`], ['capacity', `${M.CAP} bytes`]] },
  c_dm: { text: "直接映射:每個區塊只有一個位置。", facts: s => { const st = M.DM.steps[M.traceAt(at(s, 'dm'), 'dm').k]; return [['load', sh(st.a)], ['set', st.set], ['result', st.kind]]; } },
  c_assoc: { text: "兩路組結合,使用 LRU。", facts: s => { const st = M.SA.steps[M.traceAt(at(s, 'assoc'), 'assoc').k]; return [['load', sh(st.a)], ['set', st.set], ['result', st.kind]]; } },
  amat1: { text: "一層快取。", facts: () => [["命中時間", M.A1.hit], ["未命中率", M.A1.miss], ['penalty', M.A1.penalty], ['AMAT', M.AMAT1]] },
  amat2: { text: "兩層:L1 的未命中代價就是 L2 的存取時間。", facts: () => [["L2 時間", M.L2_TIME], ['AMAT', M.AMAT2]] },
  wt: { text: "寫透:每次儲存都寫入記憶體。", facts: () => [['stores', M.STORES], ["記憶體寫入", M.WT_WRITES]] },
  wb: { text: "寫回:髒區塊離開時才寫入記憶體。", facts: () => [['stores', M.STORES], ["記憶體寫入", M.WB_WRITES]] },
  va: { text: "虛擬位址:頁號與位移。", facts: () => [['page', M.hex(M.VPN, 5)], ['offset', M.hex(M.PO, 3)]] },
  ptable: { text: "頁表把虛擬頁對應到實體頁。", facts: () => [["虛擬頁", M.hex(M.VPN, 5)], ["實體頁", M.hex(M.PPN, 5)]] },
  pa: { text: "實體位址:新的頁號,相同的位移。", facts: () => [['address', M.hex(M.PA)]] },
  vpns: { text: "程式依序使用的頁號。", facts: () => [['accesses', M.PAGES_TRACE.length]] },
  tlbt: { text: "TLB:最近的轉譯。", facts: s => { const st = M.TLB.steps[M.tlbAt(at(s, 'tlb')).k]; return [['page', M.hex(st.v, 3)], ['result', st.hit ? 'hit' : 'miss']]; } },
};
