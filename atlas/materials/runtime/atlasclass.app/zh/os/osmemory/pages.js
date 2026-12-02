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
    kicker: "第 4 章", title: "虚拟存储器", sub: "每个进程都有自己的地址",
    body: `
      <p class="lede">2 个程序都在地址 1000 处存了东西。它们不会冲突,因为这 2 个地址都不是真实的:每次访问时,它们都会被翻译到物理内存中不同的位置。</p>
      <p>程序使用的地址是<b>虚拟地址</b>。每执行一条指令,硬件的<b>内存管理单元</b>(MMU)就把它变成<b>物理地址</b>。翻译规则由内核设定,翻译本身由硬件完成,因为每次访问都用软件来做,速度会慢得多。</p>
      <p>最简单的翻译方式是<b>基址和界限</b>:每个进程 2 个寄存器。图中(假设的情形)一个 ${M.BOUNDS / M.KB} KB 的进程位于 ${M.PHYS_KB} KB 内存中的 ${M.BASE / M.KB} KB 处:</p>
      ${tbl(["虚拟地址", 'check', "物理地址"], [[n(M.GOOD_VA), `${n(M.GOOD_VA)} &lt; ${n(M.BOUNDS)}`, `${n(M.GOOD_VA)} + ${n(M.BASE)} = ${n(M.GOOD.pa)}`], [n(M.BAD_VA), `${n(M.BAD_VA)} ≥ ${n(M.BOUNDS)}`, "无:缺页,调用内核"]])}
      <p>由此得到虚拟内存的 3 个用处:<b>隔离</b>(一个进程叫不出另一个进程的内存)、<b>透明</b>(程序不需要知道自己实际在哪里)和<b>高效</b>(由硬件来干活)。</p>
      <p>但是基址和界限把整个地址空间放在一整块连续的区域里,包括堆和栈之间没有用到的空间。本章接下来用页来取代它。</p>`,
    cam: { target: [ST.bounds - 0.4, 3.0, 0], az: -6, el: 12, dist: 36 }, lit: 'p_mmu', look: {}, scene: 'sc_bounds',
    fig: "基址和界限",
  },
  {
    kicker: "4.1 · 分页", title: "分页", sub: "固定大小的页,加一张表来找到它们",
    body: `
      <p class="lede">把虚拟地址空间切成固定大小的<b>页</b>,把物理内存切成同样大小的<b>页框</b>。任何一个页都可以放进任何一个页框。</p>
      <p>这样,一个虚拟地址就有 2 部分。高位是<b>虚拟页号</b>(VPN);低位是页内的<b>偏移</b>。只有 VPN 需要翻译:通过进程的<b>页表</b>翻译成<b>物理页框号</b>(PFN);偏移保持不变。</p>
      <p>图中这台玩具机器:地址空间 ${2 ** M.VA_BITS} 字节(${M.VA_BITS} 位地址),页大小 ${M.PAGE_B} 字节,所以有 ${M.OFF_BITS} 位偏移和 ${M.VPN_BITS} 位 VPN。</p>
      ${tbl(['step', 'value'], [["虚拟地址", `${M.VA} = <code>${M.bits(M.VA, M.VA_BITS)}</code>`], ["VPN(高 " + M.VPN_BITS + ' bits)', `<code>${M.bits(vpn, M.VPN_BITS)}</code> = ${vpn}`], ["偏移(低 " + M.OFF_BITS + ' bits)', `<code>${M.bits(off, M.OFF_BITS)}</code> = ${off}`], ["页表:VPN " + vpn, `PFN ${pfn}`], ["物理地址", `${pfn} × ${M.PAGE_B} + ${off} = ${M.pa(M.VA)}`]])}
      <p>每个页表项还带有硬件会检查的位:<b>有效</b>(这个页到底属不属于地址空间?)、<b>存在</b>(它现在在内存里吗?)、<b>保护</b>(可以写吗?可以执行吗?),另外还有硬件在页被使用或被写入时置位的<b>引用</b>位和<b>脏</b>位。</p>
      <p>分页消除了外部碎片:空闲内存就是一串大小相同的页框,任何一个空闲页框都可以用。</p>`,
    cam: { target: [ST.paging - 1.4, 2.8, 0], az: -4, el: 10, dist: 40 }, lit: 'p_ptable', look: {}, scene: 'sc_paging',
    fig: "用页表来翻译",
  },
  {
    kicker: "4.2 · 页表", title: "页表有多大?", sub: "太大了,直到把它变成一棵树",
    body: `
      <p class="lede">真实的地址空间可不是 64 字节。在页大小为 ${M.PAGE4K / M.KB} KB 的 32 位机器上,偏移占 ${M.OFF32} 位,剩下 ${M.VPN32} 位是 VPN。</p>
      <p><b>线性</b>页表要为每一个可能的虚拟页准备一个表项:2<sup>${M.VPN32}</sup> = ${n(M.ENTRIES)} 项。每项 ${M.PTE} 字节,每个进程就是 ${MB(M.LINEAR)} MB。有 ${M.PROCS} 个进程时,会有 ${MB(M.LINEAR) * M.PROCS} MB 的内存里装的全是页表,而这些页表项几乎全都写着“无效”:一个典型的进程只用到一点代码、一个堆和一个栈,中间隔着一大片没用到的空隙。</p>
      <p><b>多级页表</b>会跳过空的部分。把 ${M.VPN32} 位的 VPN 拆开,其中 ${M.DIR_BITS} 位用来索引<b>页目录</b>,${M.VPN32 - M.DIR_BITS} 位用来索引页表。每张页表因此覆盖 ${MB(M.REGION)} MB 的地址空间,而且只有该区域里有东西被用到时才会创建。</p>
      <p>图中一个小进程用到了 ${M.USED_REGIONS} 个区域(代码、堆、栈):1 个目录页加 ${M.USED_REGIONS} 个页表页,共 ${M.TWO_LEVEL / M.KB} KB,而不是 ${MB(M.LINEAR)} MB。</p>
      <p>代价是时间:现在一次翻译要先读目录,再读页表。64 位 x86 走得更远,它的 ${M.X64.va} 位虚拟地址拆成 ${levelsBits} + ${M.X64.off}:${M.X64.levels} 级页表,每张表有 2<sup>${M.X64.bits}</sup> = ${2 ** M.X64.bits} 项,所以一次完整的翻译可能要读 ${M.X64.levels} 次内存。下一页就讲几乎每次都能避免这些的办法。</p>`,
    cam: { target: [ST.size, 3.0, 0], az: -8, el: 12, dist: 34 }, lit: 'p_linear', look: {}, scene: 'sc_size',
    fig: "一张线性页表和一棵树",
  },
  {
    kicker: "4.3 · TLB", title: "TLB", sub: "记住最近的翻译",
    body: `
      <p class="lede">如果每次访问都要先去内存里读页表,那么每次载入和存储至少要访问 2 次内存。<b>转换后备缓冲器</b>(TLB)就是用来避免这一点的。</p>
      <p>TLB 是 MMU 中一块又小又快的缓存,保存最近的 VPN → PFN 翻译。每次访问时,硬件先到这里查找。<b>命中</b>就不需要读页表。<b>未命中</b>则要遍历页表(在 x86 和 Arm 上由硬件完成),然后把这个翻译加入 TLB。</p>
      <p>图中顺序访问一个有 ${M.ARR.n} 个 4 字节 int 的数组,起始地址是 ${M.ARR.at},玩具机器的页大小是 ${M.PAGE_B} 字节。这个数组跨越页 ${M.PAGES_TOUCHED.join(', ')}:</p>
      ${tbl(['element', ...M.WALK.map(w => w.i)], [['address', ...M.WALK.map(w => w.va)], ['VPN', ...M.WALK.map(w => w.vpn)], ['TLB', ...M.WALK.map(w => (w.hit ? 'hit' : "<b>未命中</b>"))]])}
      <p>${M.ARR.n} 次中命中 ${M.HITS} 次,命中率 ${M.HIT_RATE * 100}%:只有对每个页的第一次访问才会未命中。这就是<b>空间局部性</b>。不久之后再遍历这个数组,每次访问都会命中:这是<b>时间局部性</b>。真实的页有 4,096 字节,所以这样的循环命中率要高得多。</p>
      <p>用一级页表时的平均代价,如果内存访问要 ${M.MEM_NS} ns,${M.TLB_HIT * 100}% 的访问命中:${M.TLB_HIT} × ${M.MEM_NS} + ${(1 - M.TLB_HIT).toFixed(2)} × ${2 * M.MEM_NS} = ${M.EAT} ns,接近完全不做翻译时的 ${M.MEM_NS} ns。</p>
      <p>发生上下文切换时,TLB 里的翻译属于旧进程。要么把它们清空,要么给每个表项打上地址空间标识符,这样 2 个进程的翻译可以同时保留。</p>`,
    cam: { target: [ST.tlb - 1.2, 2.2, 0], az: -4, el: 14, dist: 40 }, lit: 'p_tlb', look: {}, scene: 'sc_tlb',
    fig: "用 TLB 顺序访问一个数组",
  },
  {
    kicker: "4.4 · 缺页中断", title: "缺页中断", sub: "由磁盘支撑的内存",
    body: `
      <p class="lede">一个页不一定要在内存里,才算地址空间的一部分。它的页表项可以写成“不存在”,这个页就可以在磁盘上等着。</p>
      <p>当程序访问这样的页时:</p>
      <ol>${M.FAULT_STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>程序对此毫无察觉,除了时间。如果内存已满,第 3 步之前必须先<b>换出</b>某个页来腾出空间(如果它是脏的,要先写回磁盘);该换出哪一个,是下一页要回答的问题。</p>
      <p>程序因此可以在尚未全部载入时就开始运行(<b>请求调页</b>:页在第一次被访问时才调入),机器也因此可以运行总大小超过内存的程序。</p>
      <p>代价是巨大的。假设一次内存访问要 ${M.MEM_NS} ns,一次磁盘读取要 ${M.DISK_NS / 1e6} ms(硬盘;假设的整数)。如果有比例 <i>p</i> 的访问发生缺页,平均每次访问的代价是 (1 − <i>p</i>) × ${M.MEM_NS} + <i>p</i> × ${n(M.DISK_NS)} ns。要把代价控制在 ${M.MEM_NS} ns 的 10% 以内,<i>p</i> 必须小于大约 ${M.P10.toExponential(1).replace('e-', ' × 10^−').replace(/\^−(\d+)/, (_, d) => `<sup>−${d}</sup>`)}:也就是百万分之一的访问发生缺页。缺页比这多得多的机器处于<b>抖动</b>状态:忙着搬运页,却几乎做不成什么事。</p>`,
    cam: { target: [ST.fault + 0.2, 2.0, 0], az: -4, el: 16, dist: 42 }, lit: 'p_present', look: {}, scene: 'sc_fault',
    fig: "一次缺页中断",
  },
  {
    kicker: "4.5 · 页面置换", title: "换出哪个页", sub: "FIFO、LRU 和最优算法",
    body: `
      <p class="lede">内存已满,又有一个页要调入。如果换出的页马上又要用到,就要多付出一次缺页的代价。</p>
      <p>3 种策略处理同样的 ${M.REFS.length} 次引用,有 ${M.NF} 个页框(图中展示前 2 种;红色格子表示未命中):</p>
      <p><code>${M.REFS.join(' ')}</code></p>
      ${tbl(['policy', 'evicts', 'misses', 'hits'], [['FIFO', "装入时间最久的页", M.RES.fifo.misses, M.REFS.length - M.RES.fifo.misses], ['LRU', "最久没有使用的页", M.RES.lru.misses, M.REFS.length - M.RES.lru.misses], ["最优(OPT)", "未来最晚才会用到的页", M.RES.opt.misses, M.REFS.length - M.RES.opt.misses]])}
      <p>前 ${M.NF} 次未命中在任何策略下都会发生:内存一开始是空的(<b>冷启动</b>未命中)。</p>
      <p><b>OPT</b>(Bélády,1966)是可能做到的最好结果,但它需要知道未来,所以它是一把尺子,而不是一种可用的策略。<b>LRU</b> 用过去来猜测未来,在有局部性的程序上,这个猜测不错:这里它和 OPT 一样好。<b>FIFO</b> 不考虑使用情况;它在第 6 次引用时换出了页 0,而页 0 紧接着就又要被用到。</p>
      <p>FIFO 还有一个更奇怪的缺陷,即 <b>Bélády 异常</b>:内存变多,缺页反而可能变多。在 <code>${M.BELADY.join(' ')}</code> 上,FIFO 用 3 个页框时未命中 ${M.B3} 次,用 4 个页框时未命中 ${M.B4} 次。LRU 从不这样:页框更多时,它的内存里总是包含页框较少时它所保留的全部内容。</p>
      <p>精确的 LRU 意味着每次访问都要更新时间戳,所以真实的内核用硬件的引用位来近似它,例如<b>时钟算法</b>:让页框排成一圈依次扫描,清除已置位的引用位,并换出第一个引用位已经为 0 的页。</p>`,
    cam: { target: [ST.replace - 1.4, 3.0, 0], az: -3, el: 8, dist: 44 }, lit: 'p_fifo', look: {}, scene: 'sc_replace',
    fig: "FIFO 对比 LRU",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_vspace: { text: "进程眼中的视图:地址从 0 到它的大小。它永远看不到自己实际在哪里。", facts: () => [['size', `${M.BOUNDS / M.KB} KB`]] },
  p_phys: { text: "物理内存,进程被放在基址处。", facts: () => [['size', `${M.PHYS_KB} KB`], ["进程位于", `${M.BASE / M.KB} KB`]] },
  p_mmu: { text: "基址和界限寄存器:硬件检查 va < 界限,然后加上基址。只有内核能修改它们。", facts: () => [['base', n(M.BASE)], ['bounds', n(M.BOUNDS)]] },
  p_vabits: { text: "一个虚拟地址:高位指明是哪个页,低位指明页内的哪个字节。", facts: () => [['address', `${M.VA} = ${M.bits(M.VA, M.VA_BITS)}`], ['VPN', vpn], ['offset', off]] },
  p_ptable: { text: "页表:第 VPN 项保存该页对应的物理页框,带有有效、存在和保护位。", facts: () => M.PTABLE.map((p, i) => [`VPN ${i}`, `PFN ${p}`]) },
  p_frames: { text: "物理页框,大小和页相同。任何一个页都可以放进任何一个空闲页框。", facts: () => [['frames', M.FRAMES], ["页框大小", `${M.PAGE_B} B`]] },
  p_linear: { text: "一张线性表:为每个可能的页都准备一个表项,不管用没用到。", facts: () => [['entries', n(M.ENTRIES)], ['size', `每个进程 ${MB(M.LINEAR)} MB`]] },
  p_twolevel: { text: "二级:一个目录,加上只为正在使用的区域创建的页表。", facts: () => [['directory', `${M.PAGE4K / M.KB} KB`], ['tables', `${M.USED_REGIONS} × ${M.PAGE4K / M.KB} KB`], ['total', `${M.TWO_LEVEL / M.KB} KB`]] },
  p_array: { text: "按顺序访问的数组:相邻的元素共用一个页,所以只有对每个页的第一次访问才会未命中。", facts: s => { const t = M.tlbAt(at(s, 'k_tlb')); const d = M.WALK.slice(0, t.done); return [['accesses', d.length], ['hits', d.filter(w => w.hit).length]]; } },
  p_pages: { text: "数组跨越的那些页。", facts: () => [['VPNs', M.PAGES_TOUCHED.join(', ')]] },
  p_tlb: { text: "TLB 缓存最近的翻译。命中就完全跳过页表。", facts: () => [["这里的命中率", `${M.HIT_RATE * 100}%`], ["平均访问时间", `${M.EAT} ns,命中率 ${M.TLB_HIT * 100}%`]] },
  p_fmem: { text: "物理内存。空闲页框接收发生缺页的那个页。", facts: s => [['step', M.faultAt(at(s, 'k_fault')).k + 1]] },
  p_swap: { text: "磁盘保存着不在内存中的页。", facts: () => [["读取时间", `${M.DISK_NS / 1e6} ms(假设值)`]] },
  p_present: { text: "存在位:为 0 时,这次访问会作为缺页中断交给内核;读入之后它变成 1。", facts: s => [['present', M.faultAt(at(s, 'k_fault')).k >= 3 ? 1 : 0]] },
  p_fifo: { text: "FIFO 换出最老的页,不管它最近有没有被使用。", facts: () => [['misses', M.RES.fifo.misses]] },
  p_lru: { text: "LRU 换出最久没有使用的页。这里它和最优算法一样好。", facts: () => [['misses', M.RES.lru.misses], ['optimum', M.RES.opt.misses]] },
  p_refs: { text: "引用串:程序按顺序访问的页。", facts: () => [['references', M.REFS.length], ['frames', M.NF]] },
};
