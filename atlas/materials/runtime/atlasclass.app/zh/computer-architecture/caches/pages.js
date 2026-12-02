// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const pct = x => `${+(x * 100).toFixed(1)}%`;
const sh = a => '0x' + a.toString(16).toUpperCase().padStart(2, '0');
const kinds = sim => sim.steps.map(s => (s.kind === 'hit' ? 'hit' : s.kind === 'compulsory' ? "强制性未命中" : "冲突未命中"));

export const PAGES = [
  {
    kicker: "第 7 章", title: "高速缓存与存储器", sub: "存储层次",
    body: `
      <p class="lede">第 6 章的流水线每个周期都需要一条新指令,可能还需要一个数据字,而一个周期远不到一纳秒。主存回答要慢大约一百倍。</p>
      <p>没有哪一种技术既大又快。做在处理器芯片上的小存储器(SRAM)很快;大的存储器(DRAM、闪存)很慢,但每字节更便宜。所以计算机使用<b>层次结构</b>:先是少量寄存器,然后是几级<b>高速缓存</b>,再是主存,最后是外存。</p>
      ${tbl(['level', 'latency', 'size'], M.LEVELS.map(([n, l, s]) => [n, l, s]))}
      <p>这些是当前桌面处理器的典型整数值;实际器件各不相同。目标是让存储器看起来像最底层那样大,又几乎像最顶层那样快。这之所以可行,是因为程序并不会随机地访问存储器。</p>`,
    cam: { target: [ST.hier, 0.8, 0], az: 0, el: 4, dist: 54 }, lit: 'levels', look: {}, scene: 'hier',
    fig: "从小而快到大而慢",
  },
  {
    kicker: '7.1', title: "局部性", sub: "高速缓存为什么有效",
    body: `
      <p class="lede">程序表现出两种<b>局部性</b>:</p>
      <ul><li><b>时间局部性</b>:现在用到的东西很可能不久后再次用到(循环中的指令、一个累加和)。</li>
      <li><b>空间局部性</b>:它附近的东西很可能很快被用到(下一条指令、数组的下一个元素)。</li></ul>
      <p>高速缓存同时利用这两点。它保留最近用过的数据(时间),发生未命中时则取回邻近字节组成的整个<b>块</b>(或称行),而不只是那一个字(空间)。</p>
      <p>图中通过一个块大小为 ${M.WORDS_PER_BLOCK} 个字的高速缓存,对一个 ${M.ARR_N} 个字的数组求和。读取 ${c('a[0]')} 未命中,并带入 ${c('a[0..3]')};接下来的三次读取命中。总共 ${M.ARR_N} 次读取中有 ${M.LOC_MISSES} 次未命中,命中率为 ${pct(M.LOC_HIT)},尽管程序从未读过任何一个字两次。真实的高速缓存使用 64 字节的块,即 16 个字。</p>`,
    cam: { target: [ST.locality, 0.0, 0], az: 0, el: 4, dist: 56 }, lit: 'array', look: {}, scene: 'locality',
    fig: "每个块一次未命中",
  },
  {
    kicker: '7.2', title: "在高速缓存中找数据", sub: "标记、索引、偏移",
    body: `
      <p class="lede">高速缓存保存少量存储块的副本。给定一个地址,它怎么知道去哪里找,以及有没有这个数据?</p>
      <p><b>直接映射</b>高速缓存给每个块恰好一个位置,即它的<b>组</b>。地址被分成三个字段:</p>
      <ul><li><b>偏移</b>:块内的哪个字节。${M.BLOCK} 字节的块需要 log<sub>2</sub> ${M.BLOCK} = ${M.OFF_BITS} 位。</li>
      <li><b>索引</b>:哪一组。${M.SETS} 组需要 ${M.IDX_BITS} 位。</li>
      <li><b>标记</b>:其余的 ${M.TAG_BITS} 位,与块一起存储,用来区分共用同一组的所有地址。</li></ul>
      <p>对 ${c(M.hex(M.ADDR))}:偏移 ${M.SPLIT.off},索引 ${M.SPLIT.idx},标记 ${M.SPLIT.tag}。高速缓存读取第 ${M.SPLIT.idx} 组;如果它的<b>有效位</b>是 1,且存储的标记等于 ${M.SPLIT.tag},就是<b>命中</b>,块中的第 ${M.SPLIT.off} 个字节就是所需数据。否则就是<b>未命中</b>:从下一级取回这个块,连同新标记一起存入,然后继续。</p>
      <p>这个高速缓存共存 ${M.SETS} × ${M.BLOCK} = ${M.CAP} 字节。真实的 L1 高速缓存要大几百倍,但查找数据的方式相同。</p>`,
    cam: { target: [ST.split, 1.6, 0], az: 0, el: 4, dist: 48 }, lit: 'addr', look: {}, scene: 'split',
    fig: "地址指向哪里",
  },
  {
    kicker: '7.3', title: "命中与未命中", sub: "直接映射高速缓存的工作过程",
    body: `
      <p class="lede">跟随一个很小的直接映射高速缓存(四个单字块)完成八次 load。块为 4 字节、共 4 组时,组号是 (地址 ÷ 4) 对 4 取模。</p>
      ${tbl(['load', 'set', 'result'], M.DM.steps.map((s, i) => [sh(s.a), s.set, kinds(M.DM)[i]]))}
      <p>未命中分好几种。<b>强制性</b>未命中是第一次接触某个块:无法避免。<b>冲突</b>未命中的原因是两个块争用同一个组:${c('0x00')} 和 ${c('0x10')} 都映射到第 0 组,不断把对方挤出去,而第 2、3 组几乎是空的。(第三种是<b>容量</b>未命中,来自比整个高速缓存还大的工作集。)</p>
      <p>结果:${M.TRACE.length} 次中命中 ${M.DM.hits} 次,有 ${M.DM.conflicts} 次冲突未命中。</p>`,
    cam: { target: [ST.dm - 2.2, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'c_dm', look: {}, scene: 'dm',
    fig: "八次 load,四个组",
  },
  {
    kicker: '7.4', title: "相联度", sub: "一个块可以放在不止一个位置",
    body: `
      <p class="lede"><b>组相联</b>高速缓存允许一个块放进它所在组的若干<b>路</b>中的任何一路。同样的四个块,分成两组、每组两路:组号现在是 (地址 ÷ 4) 对 2 取模。</p>
      <p>当一组已满时,高速缓存必须选一个被替换的块。<b>LRU</b>(最近最少使用)替换最久没被访问的块,这是押注于时间局部性。</p>
      ${tbl(['load', 'set', 'result'], M.SA.steps.map((s, i) => [sh(s.a), s.set, kinds(M.SA)[i]]))}
      <p>现在 ${c('0x00')} 和 ${c('0x10')} 和平地共用第 0 组:命中 ${M.SA.hits} 次而不是 ${M.DM.hits} 次,也没有冲突未命中。只有最后一次 load,即访问第 0 组中的第四个块,才会替换掉某个块。</p>
      <p>代价是:每次查找都要把标记与每一路并行比较,这需要更多硬件和一点时间。<b>全相联</b>高速缓存只有一组,容纳所有内容,完全没有冲突未命中,但只有规模很小时才实用。L1 高速缓存通常是 4 到 12 路。</p>`,
    cam: { target: [ST.assoc - 1.6, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'c_assoc', look: {}, scene: 'assoc',
    fig: "同样的 load,两路",
  },
  {
    kicker: '7.5', title: "平均存储器访问时间", sub: "未命中的代价",
    body: `
      <p class="lede">通过高速缓存看,存储器有多快?每次访问都要付出命中时间,未命中还要付出<b>未命中代价</b>:</p>
      <p><b>AMAT = 命中时间 + 未命中率 × 未命中代价</b></p>
      <p>设一组假想的数字:L1 为 1 个周期,未命中率 ${pct(M.A1.miss)},到主存要 ${M.A1.penalty} 个周期:AMAT = ${M.A1.hit} + ${M.A1.miss} × ${M.A1.penalty} = <b>${M.AMAT1} 个周期</b>。即使命中率有 95%,存储器仍然比高速缓存慢六倍。</p>
      <p>解决办法是再加一级。加一个 L2,命中时间为 ${M.A2.l2hit} 个周期,到达它的访问有 ${pct(M.A2.l2miss)} 未命中。L1 的未命中代价就变成 L2 自己的 AMAT:${M.A2.l2hit} + ${M.A2.l2miss} × ${M.A1.penalty} = ${M.L2_TIME} 个周期。于是</p>
      <p>AMAT = ${M.A1.hit} + ${M.A1.miss} × ${M.L2_TIME} = <b>${M.AMAT2} 个周期</b>。</p>
      <p>每一级都截住了上一级未命中的大部分访问,这就是处理器有三级的原因。</p>`,
    cam: { target: [ST.amat + 1.2, 0.2, 0], az: 0, el: 4, dist: 46 }, lit: 'amat1', look: {}, scene: 'amat',
    fig: "一级对比两级",
  },
  {
    kicker: '7.6', title: "写入", sub: "写直达与写回",
    body: `
      <p class="lede">store 修改了高速缓存中块的副本。主存什么时候才知道?</p>
      <p><b>写直达</b>:每次 store 也写主存。简单,主存总是最新的,但对同一个块的 ${M.STORES} 次 store 就意味着 ${M.WT_WRITES} 次缓慢的主存写入。一个小的<b>写缓冲</b>可以让处理器在这些写入排空的同时继续运行。</p>
      <p><b>写回</b>:store 只修改高速缓存,并设置块的<b>脏位</b>。只在脏块被替换时写一次主存:${M.STORES} 次 store 只需 ${M.WB_WRITES} 次写入。几乎所有现代高速缓存都是写回的。</p>
      <p>有多个核、每个核有自己的高速缓存时,写回高速缓存带来一个新问题:另一个核可能持有过期的副本。<b>高速缓存一致性</b>协议(如 MESI)跟踪哪些高速缓存持有每个块,并在写入之前使其他缓存中的副本失效。</p>`,
    cam: { target: [ST.writes, 0.8, 0], az: 0, el: 4, dist: 44 }, lit: 'wb', look: {}, scene: 'writes',
    fig: "十次 store",
  },
  {
    kicker: '7.7', title: "虚拟存储器", sub: "每个程序都有自己的地址空间",
    body: `
      <p class="lede">每个程序编译时都好像整个存储器只属于它自己。<b>虚拟存储器</b>让这成为现实:每个程序的<b>虚拟</b>地址被转换为主存中的<b>物理</b>地址。</p>
      <p>存储器被划分为<b>页</b>,在 RISC-V 的 Sv32 方案中每页 ${M.PAGE / 1024} KiB。地址的低 ${M.PO_BITS} 位(2<sup>${M.PO_BITS}</sup> = ${M.PAGE})是页内偏移,原样通过;高 ${M.VPN_BITS} 位是<b>虚拟页号</b>,由<b>页表</b>把它映射到物理页号。</p>
      <p>${c(M.hex(M.VA))}:页 ${c(M.hex(M.VPN, 5))},偏移 ${c(M.hex(M.PO, 3))}。页表把这一页映射到 ${c(M.hex(M.PPN, 5))}(假设),得到 ${c(M.hex(M.PA))}。</p>
      <p>页表由操作系统填写,所以程序之间相互隔离:一个程序甚至无法指称另一个程序的存储器。不在内存中的页会引发<b>缺页异常</b>,由操作系统从外存把它载入。一张平铺的页表每个程序需要 2<sup>${M.VPN_BITS}</sup> 个表项 × ${M.PTE_BYTES} 字节 = ${M.FLAT_BYTES / 2 ** 20} MiB,所以 Sv32 使用 ${M.PT_LEVELS} 级、每级 ${M.PT_ENTRIES} 项的表,只在需要的地方建立。</p>`,
    cam: { target: [ST.vm, 1.0, 0], az: 0, el: 4, dist: 46 }, lit: 'ptable', look: {}, scene: 'vm',
    fig: "从虚拟到物理",
  },
  {
    kicker: '7.8', title: "TLB", sub: "转换的高速缓存",
    body: `
      <p class="lede">页表存放在主存中,所以转换每一个地址都会使每次 load、store 和取指多出 ${M.PT_LEVELS} 次存储器读取。那样高速缓存就没有意义了。</p>
      <p>解决办法是再用一个高速缓存。<b>转换后备缓冲器</b>(TLB)保存最近的转换,即页号到页号。它很小(几十到几千项),每次访问都会检查它,与 L1 高速缓存并行。</p>
      <p>因为一页是 ${M.PAGE} 字节,页的局部性比高速缓存块还强:对数组的循环会访问同一页一千次。图中,一个 ${M.TLB_N} 项的 TLB 为对四个页的 ${M.PAGES_TRACE.length} 次访问服务:${M.TLB.hits} 次命中,${M.PAGES_TRACE.length - M.TLB.hits} 次未命中是每个页的首次使用。真实程序的 TLB 命中率在 99% 以上。</p>
      <p>发生 TLB 未命中时,硬件(或操作系统)遍历页表并重新填充 TLB。本章的思想,即缓存和转换,让流水线处理器能够对着一个慢上一百倍的存储器全速运行。</p>`,
    cam: { target: [ST.tlb, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'tlbt', look: {}, scene: 'tlb',
    fig: "四个表项,十二次访问",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  levels: { text: "存储层次(典型数值)。", facts: s => { const l = M.LEVELS[M.hierAt(at(s, 'hier')).k]; return [['level', l[0]], ['latency', l[1]], ['size', l[2]]]; } },
  array: { text: "逐个字求和的数组。", facts: () => [['reads', M.ARR_N], ['misses', M.LOC_MISSES], ["命中率", pct(M.LOC_HIT)]] },
  blocks: { text: "每次未命中都会把一整块带入高速缓存。", facts: () => [['block', `${M.WORDS_PER_BLOCK} words`]] },
  addr: { text: "为高速缓存拆分的地址。", facts: () => [['tag', `${M.TAG_BITS} 位 = ${M.SPLIT.tag}`], ['index', `${M.IDX_BITS} 位 = ${M.SPLIT.idx}`], ['offset', `${M.OFF_BITS} 位 = ${M.SPLIT.off}`]] },
  dmcache: { text: "直接映射高速缓存:每组含有效位、标记和数据。", facts: () => [['sets', M.SETS], ['block', `${M.BLOCK} bytes`], ['capacity', `${M.CAP} bytes`]] },
  c_dm: { text: "直接映射:每个块一个位置。", facts: s => { const st = M.DM.steps[M.traceAt(at(s, 'dm'), 'dm').k]; return [['load', sh(st.a)], ['set', st.set], ['result', st.kind]]; } },
  c_assoc: { text: "二路组相联,采用 LRU。", facts: s => { const st = M.SA.steps[M.traceAt(at(s, 'assoc'), 'assoc').k]; return [['load', sh(st.a)], ['set', st.set], ['result', st.kind]]; } },
  amat1: { text: "一级高速缓存。", facts: () => [["命中时间", M.A1.hit], ["未命中率", M.A1.miss], ['penalty', M.A1.penalty], ['AMAT', M.AMAT1]] },
  amat2: { text: "两级:L1 的代价就是 L2 的访问时间。", facts: () => [["L2 时间", M.L2_TIME], ['AMAT', M.AMAT2]] },
  wt: { text: "写直达:每次 store 都写主存。", facts: () => [['stores', M.STORES], ["主存写入", M.WT_WRITES]] },
  wb: { text: "写回:脏块离开时才写主存。", facts: () => [['stores', M.STORES], ["主存写入", M.WB_WRITES]] },
  va: { text: "虚拟地址:页号和偏移。", facts: () => [['page', M.hex(M.VPN, 5)], ['offset', M.hex(M.PO, 3)]] },
  ptable: { text: "页表把虚拟页映射到物理页。", facts: () => [["虚拟页", M.hex(M.VPN, 5)], ["物理页", M.hex(M.PPN, 5)]] },
  pa: { text: "物理地址:新的页号,相同的偏移。", facts: () => [['address', M.hex(M.PA)]] },
  vpns: { text: "程序依次使用的页号。", facts: () => [['accesses', M.PAGES_TRACE.length]] },
  tlbt: { text: "TLB:最近的转换。", facts: s => { const st = M.TLB.steps[M.tlbAt(at(s, 'tlb')).k]; return [['page', M.hex(st.v, 3)], ['result', st.hit ? 'hit' : 'miss']]; } },
};
