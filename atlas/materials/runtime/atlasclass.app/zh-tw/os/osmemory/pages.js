// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n = x => x.toLocaleString('en-US');
const MB = x => x / M.KB / M.KB;
const { vpn, off } = M.split(M.VA), pfn = M.PTABLE[M.split(M.VA).vpn];
const levelsBits = Array(M.X64.levels).fill(M.X64.bits).join(' + ');

export const PAGES = [
  {
    kicker: "第 4 章", title: "虛擬記憶體", sub: "每個行程都有自己的位址",
    body: `
      <p class="lede">兩個程式都在位址 1000 存了東西。它們不會衝突，因為兩個位址都不是真的：每次存取，各自都會被轉換到實體記憶體中不同的地方。</p>
      <p>程式使用的位址是<b>虛擬位址</b>。硬體的<b>記憶體管理單元</b>（MMU）在每條指令執行時，把它轉成<b>實體位址</b>。轉換是核心設定的，由硬體執行，因為每次存取都用軟體來做，會慢得太多。</p>
      <p>最簡單的轉換是<b>基底與界限</b>：每個行程兩個暫存器。圖中（假設的情況）一個 ${M.BOUNDS / M.KB} KB 的行程位於 ${M.PHYS_KB} KB 記憶體中的 ${M.BASE / M.KB} KB 處：</p>
      ${tbl(["虛擬位址", 'check', "實體位址"], [[n(M.GOOD_VA), `${n(M.GOOD_VA)} &lt; ${n(M.BOUNDS)}`, `${n(M.GOOD_VA)} + ${n(M.BASE)} = ${n(M.GOOD.pa)}`], [n(M.BAD_VA), `${n(M.BAD_VA)} ≥ ${n(M.BOUNDS)}`, "無：發生錯誤，呼叫核心"]])}
      <p>這帶來虛擬記憶體的三個目的：<b>隔離</b>（行程無法指名別人的記憶體）、<b>透明</b>（程式不必知道自己實際在哪裡）與<b>效率</b>（由硬體做事）。</p>
      <p>但基底與界限把整個位址空間放在一塊連續的區域，包括堆積與堆疊之間沒用到的空間。本章其餘部分用分頁來取代它。</p>`,
    cam: { target: [ST.bounds - 0.4, 3.0, 0], az: -6, el: 12, dist: 36 }, lit: 'p_mmu', look: {}, scene: 'sc_bounds',
    fig: "基底與界限",
  },
  {
    kicker: "4.1 · 分頁", title: "分頁", sub: "固定大小的分頁，用一張表來找它們",
    body: `
      <p class="lede">把虛擬位址空間切成固定大小的<b>分頁</b>，把實體記憶體切成同樣大小的<b>頁框</b>。任何分頁都可以放進任何頁框。</p>
      <p>於是虛擬位址有兩個部分。高位元是<b>虛擬分頁編號</b>（VPN）；低位元是分頁內的<b>位移</b>。只有 VPN 會被轉換，經由行程的<b>分頁表</b>變成<b>實體頁框編號</b>（PFN）；位移則保持不變。</p>
      <p>圖中的玩具機器：位址空間 ${2 ** M.VA_BITS} 位元組（${M.VA_BITS} 位元的位址），分頁 ${M.PAGE_B} 位元組，所以有 ${M.OFF_BITS} 個位移位元與 ${M.VPN_BITS} 個 VPN 位元。</p>
      ${tbl(['step', 'value'], [["虛擬位址", `${M.VA} = <code>${M.bits(M.VA, M.VA_BITS)}</code>`], ["VPN（最高 " + M.VPN_BITS + ' bits)', `<code>${M.bits(vpn, M.VPN_BITS)}</code> = ${vpn}`], ["位移（最低 " + M.OFF_BITS + ' bits)', `<code>${M.bits(off, M.OFF_BITS)}</code> = ${off}`], ["分頁表：VPN " + vpn, `PFN ${pfn}`], ["實體位址", `${pfn} × ${M.PAGE_B} + ${off} = ${M.pa(M.VA)}`]])}
      <p>每個分頁表項目還帶有硬體會檢查的位元：<b>有效</b>（這個分頁是位址空間的一部分嗎？）、<b>存在</b>（它現在在記憶體中嗎？）、<b>保護</b>（可以寫入嗎？可以執行嗎？），以及分頁被使用或寫入時由硬體設定的<b>參照</b>位元與<b>髒</b>位元。</p>
      <p>分頁消除了外部碎裂：空閒記憶體是一串相同大小的頁框，任何一個空閒頁框都可以用。</p>`,
    cam: { target: [ST.paging - 1.4, 2.8, 0], az: -4, el: 10, dist: 40 }, lit: 'p_ptable', look: {}, scene: 'sc_paging',
    fig: "用分頁表轉換",
  },
  {
    kicker: "4.2 · 分頁表", title: "分頁表有多大？", sub: "太大了，直到它變成一棵樹",
    body: `
      <p class="lede">真實的位址空間不是 64 位元組。在 32 位元的機器上，分頁為 ${M.PAGE4K / M.KB} KB，位移占 ${M.OFF32} 位元，剩下 ${M.VPN32} 位元是 VPN。</p>
      <p><b>線性</b>分頁表替每個可能的虛擬分頁各留一個項目：2<sup>${M.VPN32}</sup> = ${n(M.ENTRIES)} 個項目。每個 ${M.PTE} 位元組，就是每個行程 ${MB(M.LINEAR)} MB。有 ${M.PROCS} 個行程時，${MB(M.LINEAR) * M.PROCS} MB 的記憶體會只拿來放分頁表，而且它們幾乎所有項目都寫著「無效」：一般行程只用一點程式碼、一個堆積與一個堆疊，中間隔著一大片沒用到的空洞。</p>
      <p><b>多層分頁表</b>會跳過空的部分。把 ${M.VPN32} 位元的 VPN 切成 ${M.DIR_BITS} 位元用來索引<b>分頁目錄</b>，與 ${M.VPN32 - M.DIR_BITS} 位元用來索引分頁表。每張分頁表於是涵蓋 ${MB(M.REGION)} MB 的位址空間，而且只有該區域有東西被用到時才會建立。</p>
      <p>圖中一個小行程用到 ${M.USED_REGIONS} 個區域（程式碼、堆積、堆疊）：一頁目錄加上 ${M.USED_REGIONS} 頁分頁表，共 ${M.TWO_LEVEL / M.KB} KB，而不是 ${MB(M.LINEAR)} MB。</p>
      <p>代價是時間：一次轉換現在要先讀目錄，再讀分頁表。64 位元 x86 走得更遠，虛擬位址有 ${M.X64.va} 位元，切成 ${levelsBits} + ${M.X64.off}：${M.X64.levels} 層表，每層有 2<sup>${M.X64.bits}</sup> = ${2 ** M.X64.bits} 個項目，所以一次完整轉換可能要 ${M.X64.levels} 次記憶體讀取。下一頁說明如何在幾乎每次都避開它。</p>`,
    cam: { target: [ST.size, 3.0, 0], az: -8, el: 12, dist: 34 }, lit: 'p_linear', look: {}, scene: 'sc_size',
    fig: "線性表與樹",
  },
  {
    kicker: "4.3 · TLB", title: "TLB", sub: "記住最近的轉換",
    body: `
      <p class="lede">如果每次存取都得先讀記憶體中的分頁表，每個載入與儲存至少要花兩次記憶體存取。<b>轉譯後備緩衝區</b>（TLB）可以避免這件事。</p>
      <p>TLB 是 MMU 裡一塊小而快的快取，存放最近的 VPN → PFN 轉換。每次存取時，硬體先查這裡。<b>命中</b>就不必讀分頁表。<b>未命中</b>則走訪分頁表（x86 與 Arm 由硬體負責），再把轉換加進 TLB。</p>
      <p>圖中走訪一個有 ${M.ARR.n} 個四位元組整數的陣列，從位址 ${M.ARR.at} 開始，機器的分頁為 ${M.PAGE_B} 位元組。陣列橫跨分頁 ${M.PAGES_TOUCHED.join(', ')}：</p>
      ${tbl(['element', ...M.WALK.map(w => w.i)], [['address', ...M.WALK.map(w => w.va)], ['VPN', ...M.WALK.map(w => w.vpn)], ['TLB', ...M.WALK.map(w => (w.hit ? 'hit' : "<b>未命中</b>"))]])}
      <p>${M.ARR.n} 次中命中 ${M.HITS} 次，命中率 ${M.HIT_RATE * 100}%：只有每個分頁的第一次存取未命中。這是<b>空間區域性</b>。很快再走一次這個陣列，每次存取都會命中：這是<b>時間區域性</b>。真實的分頁有 4,096 位元組，所以像這樣的迴圈，命中率高得多。</p>
      <p>單層分頁表的平均成本，若記憶體要 ${M.MEM_NS} ns 且 ${M.TLB_HIT * 100}% 的存取命中：${M.TLB_HIT} × ${M.MEM_NS} + ${(1 - M.TLB_HIT).toFixed(2)} × ${2 * M.MEM_NS} = ${M.EAT} ns，接近完全不轉換的 ${M.MEM_NS} ns。</p>
      <p>發生環境切換時，TLB 裡的轉換屬於舊的行程。要嘛把它們清掉，要嘛每個項目都標上位址空間識別碼，讓兩者都能留著。</p>`,
    cam: { target: [ST.tlb - 1.2, 2.2, 0], az: -4, el: 14, dist: 40 }, lit: 'p_tlb', look: {}, scene: 'sc_tlb',
    fig: "走訪陣列時的 TLB",
  },
  {
    kicker: "4.4 · 分頁錯誤", title: "分頁錯誤", sub: "由磁碟支援的記憶體",
    body: `
      <p class="lede">分頁不必在記憶體中，也可以屬於位址空間。它的分頁表項目可以寫著「不存在」，分頁就在磁碟上等著。</p>
      <p>當程式碰到這樣的分頁時：</p>
      <ol>${M.FAULT_STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>程式完全不會察覺，除了時間。如果記憶體已滿，第 3 步必須先<b>逐出</b>某個分頁來騰出空間（若它是髒的，要先寫到磁碟）；逐出哪一個，是下一頁的問題。</p>
      <p>程式就是這樣在尚未全部載入時開始執行（<b>需求分頁</b>：分頁在第一次碰到時才進來），機器也是這樣執行總大小超過記憶體的程式。</p>
      <p>代價非常大。設記憶體存取要 ${M.MEM_NS} ns，磁碟讀取要 ${M.DISK_NS / 1e6} ms（硬碟；假設的整數）。如果有比例 <i>p</i> 的存取發生錯誤，平均存取成本是 (1 − <i>p</i>) × ${M.MEM_NS} + <i>p</i> × ${n(M.DISK_NS)} ns。要維持在 ${M.MEM_NS} ns 的 10% 以內，<i>p</i> 必須低於約 ${M.P10.toExponential(1).replace('e-', ' × 10^−').replace(/\^−(\d+)/, (_, d) => `<sup>−${d}</sup>`)}：每一百萬次存取只能有一次錯誤。錯誤多得多的機器就是在<b>輾轉現象</b>（thrashing）：忙著搬動分頁，卻做不了多少事。</p>`,
    cam: { target: [ST.fault + 0.2, 2.0, 0], az: -4, el: 16, dist: 42 }, lit: 'p_present', look: {}, scene: 'sc_fault',
    fig: "一次分頁錯誤",
  },
  {
    kicker: "4.5 · 置換", title: "該逐出哪個分頁", sub: "FIFO、LRU 與最佳解",
    body: `
      <p class="lede">記憶體滿了，又有分頁要進來。若逐出的分頁很快又被用到，就要多花一次錯誤。</p>
      <p>對同樣 ${M.REFS.length} 個參照、${M.NF} 個頁框的三種策略（圖中顯示前兩種；紅色格子表示未命中）：</p>
      <p><code>${M.REFS.join(' ')}</code></p>
      ${tbl(['policy', 'evicts', 'misses', 'hits'], [['FIFO', "載入最久的分頁", M.RES.fifo.misses, M.REFS.length - M.RES.fifo.misses], ['LRU', "最久沒用的分頁", M.RES.lru.misses, M.REFS.length - M.RES.lru.misses], ["最佳（OPT）", "未來最晚才需要的分頁", M.RES.opt.misses, M.REFS.length - M.RES.opt.misses]])}
      <p>前 ${M.NF} 次未命中不論哪種策略都會發生：記憶體一開始是空的（<b>冷啟動</b>未命中）。</p>
      <p><b>OPT</b>（Bélády，1966）是可能的最佳解，但它需要知道未來，所以它是一把尺，不是一種策略。<b>LRU</b> 用過去來猜未來，對有區域性的程式，這個猜測很準：這裡它與 OPT 相同。<b>FIFO</b> 不看使用情形；它在第 6 次參照時逐出分頁 0，而分頁 0 恰好在不久後又被需要。</p>
      <p>FIFO 還有一個更怪的缺陷，<b>Bélády 異常</b>：記憶體變多，錯誤反而可能變多。在 <code>${M.BELADY.join(' ')}</code> 上，FIFO 用 3 個頁框未命中 ${M.B3} 次，用 4 個頁框則未命中 ${M.B4} 次。LRU 絕不會這樣：頁框變多時，它的記憶體裡永遠包含頁框較少時所持有的全部內容。</p>
      <p>精確的 LRU 需要在每次存取時更新時間戳記，所以真實的核心用硬體的參照位元來近似，例如<b>時鐘演算法</b>：繞圈掃過各頁框，清掉已設定的位元，並逐出第一個位元本來就是清除狀態的分頁。</p>`,
    cam: { target: [ST.replace - 1.4, 3.0, 0], az: -3, el: 8, dist: 44 }, lit: 'p_fifo', look: {}, scene: 'sc_replace',
    fig: "FIFO 對 LRU",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_vspace: { text: "行程眼中的樣子：位址從 0 到它的大小。它永遠看不到自己實際在哪裡。", facts: () => [['size', `${M.BOUNDS / M.KB} KB`]] },
  p_phys: { text: "實體記憶體，行程被放在基底位址。", facts: () => [['size', `${M.PHYS_KB} KB`], ["行程位於", `${M.BASE / M.KB} KB`]] },
  p_mmu: { text: "基底與界限暫存器：硬體檢查 va < 界限，再加上基底。只有核心能改它們。", facts: () => [['base', n(M.BASE)], ['bounds', n(M.BOUNDS)]] },
  p_vabits: { text: "虛擬位址：高位元指名分頁，低位元指名分頁內的位元組。", facts: () => [['address', `${M.VA} = ${M.bits(M.VA, M.VA_BITS)}`], ['VPN', vpn], ['offset', off]] },
  p_ptable: { text: "分頁表：項目 VPN 存放該分頁的實體頁框，以及有效、存在與保護位元。", facts: () => M.PTABLE.map((p, i) => [`VPN ${i}`, `PFN ${p}`]) },
  p_frames: { text: "實體頁框，大小與分頁相同。任何分頁都可以放進任何空閒頁框。", facts: () => [['frames', M.FRAMES], ["頁框大小", `${M.PAGE_B} B`]] },
  p_linear: { text: "線性表：每個可能的分頁都有一個項目，不論有沒有用到。", facts: () => [['entries', n(M.ENTRIES)], ['size', `每個行程 ${MB(M.LINEAR)} MB`]] },
  p_twolevel: { text: "兩層：一個目錄，加上只為使用中區域建立的分頁表。", facts: () => [['directory', `${M.PAGE4K / M.KB} KB`], ['tables', `${M.USED_REGIONS} × ${M.PAGE4K / M.KB} KB`], ['total', `${M.TWO_LEVEL / M.KB} KB`]] },
  p_array: { text: "依序走過的陣列：相鄰的元素共用一個分頁，所以只有每個分頁的第一次存取未命中。", facts: s => { const t = M.tlbAt(at(s, 'k_tlb')); const d = M.WALK.slice(0, t.done); return [['accesses', d.length], ['hits', d.filter(w => w.hit).length]]; } },
  p_pages: { text: "陣列橫跨的分頁。", facts: () => [['VPNs', M.PAGES_TOUCHED.join(', ')]] },
  p_tlb: { text: "TLB 快取最近的轉換。命中時完全跳過分頁表。", facts: () => [["這裡的命中率", `${M.HIT_RATE * 100}%`], ["平均存取", `${M.EAT} ns，命中率 ${M.TLB_HIT * 100}%`]] },
  p_fmem: { text: "實體記憶體。空閒頁框接收發生錯誤的分頁。", facts: s => [['step', M.faultAt(at(s, 'k_fault')).k + 1]] },
  p_swap: { text: "磁碟存放不在記憶體中的分頁。", facts: () => [["讀取時間", `${M.DISK_NS / 1e6} ms（假設）`]] },
  p_present: { text: "存在位元：0 會把存取當作分頁錯誤交給核心；讀取之後它變成 1。", facts: s => [['present', M.faultAt(at(s, 'k_fault')).k >= 3 ? 1 : 0]] },
  p_fifo: { text: "FIFO 逐出最老的分頁，不管它最近有沒有被用過。", facts: () => [['misses', M.RES.fifo.misses]] },
  p_lru: { text: "LRU 逐出最久沒用的分頁。這裡它與最佳解相同。", facts: () => [['misses', M.RES.lru.misses], ['optimum', M.RES.opt.misses]] },
  p_refs: { text: "參照串列：程式依序碰到的分頁。", facts: () => [['references', M.REFS.length], ['frames', M.NF]] },
};
