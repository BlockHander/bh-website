// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const pct = x => `${+(x * 100).toFixed(1)}%`;
const sh = a => '0x' + a.toString(16).toUpperCase().padStart(2, '0');
const kinds = sim => sim.steps.map(s => (s.kind === 'hit' ? 'hit' : s.kind === 'compulsory' ? 'compulsory miss' : 'conflict miss'));

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Caches and memory', sub: 'the memory hierarchy',
    body: `
      <p class="lede">The pipeline of Chapter 6 wants a new instruction and possibly a data word every cycle, well under a nanosecond. Main memory takes about a hundred times longer to answer.</p>
      <p>No single technology is both big and fast. Small memories built on the processor chip (SRAM) are fast; large ones (DRAM, flash) are slow and cheap per byte. So computers use a <b>hierarchy</b>: a few registers, then several levels of <b>cache</b>, then main memory, then storage.</p>
      ${tbl(['level', 'latency', 'size'], M.LEVELS.map(([n, l, s]) => [n, l, s]))}
      <p>These are typical round numbers for a current desktop processor; real parts vary. The goal is to make memory look as big as the bottom level and almost as fast as the top. It works because programs don’t touch memory at random.</p>`,
    cam: { target: [ST.hier, 0.8, 0], az: 0, el: 4, dist: 54 }, lit: 'levels', look: {}, scene: 'hier',
    fig: 'Small and fast to big and slow',
  },
  {
    kicker: '7.1', title: 'Locality', sub: 'why caches work',
    body: `
      <p class="lede">Programs show two kinds of <b>locality</b>:</p>
      <ul><li><b>Temporal</b>: something used now is likely to be used again soon (a loop’s instructions, a running total).</li>
      <li><b>Spatial</b>: something near it is likely to be used soon (the next instruction, the next element of an array).</li></ul>
      <p>A cache exploits both. It keeps recently used data (temporal), and on a miss it fetches a whole <b>block</b> (or line) of neighboring bytes, not just the one word (spatial).</p>
      <p>The figure sums an array of ${M.ARR_N} words through a cache with ${M.WORDS_PER_BLOCK}-word blocks. Reading ${c('a[0]')} misses and brings in ${c('a[0..3]')}; the next three reads hit. In all, ${M.LOC_MISSES} misses in ${M.ARR_N} reads, a hit rate of ${pct(M.LOC_HIT)}, though the program never read any word twice. Real caches use 64-byte blocks, 16 words.</p>`,
    cam: { target: [ST.locality, 0.0, 0], az: 0, el: 4, dist: 56 }, lit: 'array', look: {}, scene: 'locality',
    fig: 'One miss per block',
  },
  {
    kicker: '7.2', title: 'Finding data in a cache', sub: 'tag, index, offset',
    body: `
      <p class="lede">A cache holds copies of a few memory blocks. Given an address, how does it know where to look and whether it has the data?</p>
      <p>A <b>direct-mapped</b> cache gives each block exactly one place, its <b>set</b>. The address is cut into three fields:</p>
      <ul><li><b>offset</b>: which byte within the block. ${M.BLOCK}-byte blocks need log<sub>2</sub> ${M.BLOCK} = ${M.OFF_BITS} bits.</li>
      <li><b>index</b>: which set. ${M.SETS} sets need ${M.IDX_BITS} bits.</li>
      <li><b>tag</b>: the remaining ${M.TAG_BITS} bits, stored with the block, to tell apart all the addresses that share a set.</li></ul>
      <p>For ${c(M.hex(M.ADDR))}: offset ${M.SPLIT.off}, index ${M.SPLIT.idx}, tag ${M.SPLIT.tag}. The cache reads set ${M.SPLIT.idx}; if its <b>valid bit</b> is 1 and its stored tag equals ${M.SPLIT.tag}, it is a <b>hit</b> and byte ${M.SPLIT.off} of the block is the data. Otherwise it is a <b>miss</b>: fetch the block from the next level, store it with the new tag, and carry on.</p>
      <p>This cache holds ${M.SETS} × ${M.BLOCK} = ${M.CAP} bytes. Real L1 caches are hundreds of times bigger, but find data the same way.</p>`,
    cam: { target: [ST.split, 1.6, 0], az: 0, el: 4, dist: 48 }, lit: 'addr', look: {}, scene: 'split',
    fig: 'Where the address points',
  },
  {
    kicker: '7.3', title: 'Hits and misses', sub: 'a direct-mapped cache at work',
    body: `
      <p class="lede">Follow a tiny direct-mapped cache with four one-word blocks through eight loads. With 4-byte blocks and 4 sets, the set is (address ÷ 4) mod 4.</p>
      ${tbl(['load', 'set', 'result'], M.DM.steps.map((s, i) => [sh(s.a), s.set, kinds(M.DM)[i]]))}
      <p>Misses come in kinds. A <b>compulsory</b> miss is the first touch of a block: unavoidable. A <b>conflict</b> miss happens because two blocks compete for one set: ${c('0x00')} and ${c('0x10')} both map to set 0 and keep evicting each other, though sets 2 and 3 sit almost empty. (A third kind, the <b>capacity</b> miss, comes from a working set bigger than the whole cache.)</p>
      <p>Result: ${M.DM.hits} hits in ${M.TRACE.length}, with ${M.DM.conflicts} conflict misses.</p>`,
    cam: { target: [ST.dm - 2.2, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'c_dm', look: {}, scene: 'dm',
    fig: 'Eight loads, four sets',
  },
  {
    kicker: '7.4', title: 'Associativity', sub: 'more than one place for a block',
    body: `
      <p class="lede">A <b>set-associative</b> cache lets a block go in any of several <b>ways</b> of its set. The same four blocks as two sets of two ways: the set is now (address ÷ 4) mod 2.</p>
      <p>When a set is full, the cache must choose a victim. <b>LRU</b> (least recently used) evicts the block untouched for longest, betting on temporal locality.</p>
      ${tbl(['load', 'set', 'result'], M.SA.steps.map((s, i) => [sh(s.a), s.set, kinds(M.SA)[i]]))}
      <p>Now ${c('0x00')} and ${c('0x10')} share set 0 peacefully: ${M.SA.hits} hits instead of ${M.DM.hits}, and no conflict misses. Only the last load, to a fourth block in set 0, evicts something.</p>
      <p>The cost: each lookup compares the tag against every way in parallel, which takes more hardware and a little time. A <b>fully associative</b> cache, one set holding everything, has no conflict misses at all but is practical only when small. L1 caches are typically 4- to 12-way.</p>`,
    cam: { target: [ST.assoc - 1.6, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'c_assoc', look: {}, scene: 'assoc',
    fig: 'Same loads, two ways',
  },
  {
    kicker: '7.5', title: 'Average memory access time', sub: 'the cost of misses',
    body: `
      <p class="lede">How fast does memory look through a cache? Every access pays the hit time, and the misses also pay the <b>miss penalty</b>:</p>
      <p><b>AMAT = hit time + miss rate × miss penalty</b></p>
      <p>With hypothetical numbers, a 1-cycle L1, a ${pct(M.A1.miss)} miss rate and a ${M.A1.penalty}-cycle trip to main memory: AMAT = ${M.A1.hit} + ${M.A1.miss} × ${M.A1.penalty} = <b>${M.AMAT1} cycles</b>. A 95% hit rate still leaves memory six times slower than the cache.</p>
      <p>The fix is another level. Add an L2 with a ${M.A2.l2hit}-cycle hit time that misses ${pct(M.A2.l2miss)} of the accesses that reach it. L1’s miss penalty becomes L2’s own AMAT: ${M.A2.l2hit} + ${M.A2.l2miss} × ${M.A1.penalty} = ${M.L2_TIME} cycles. So</p>
      <p>AMAT = ${M.A1.hit} + ${M.A1.miss} × ${M.L2_TIME} = <b>${M.AMAT2} cycles</b>.</p>
      <p>Each level catches most of what the level above misses, which is why processors have three.</p>`,
    cam: { target: [ST.amat + 1.2, 0.2, 0], az: 0, el: 4, dist: 46 }, lit: 'amat1', look: {}, scene: 'amat',
    fig: 'One level against two',
  },
  {
    kicker: '7.6', title: 'Writing', sub: 'write-through and write-back',
    body: `
      <p class="lede">A store changes the cache’s copy of a block. When does main memory find out?</p>
      <p><b>Write-through</b>: every store also writes memory. Simple, and memory is always up to date, but ${M.STORES} stores to one block mean ${M.WT_WRITES} slow memory writes. A small <b>write buffer</b> lets the processor carry on while they drain.</p>
      <p><b>Write-back</b>: stores change only the cache and set the block’s <b>dirty bit</b>. Memory is written once, when the dirty block is evicted: ${M.WB_WRITES} write for all ${M.STORES} stores. Almost all modern caches are write-back.</p>
      <p>With several cores, each with its own cache, a write-back cache raises a new problem: another core may hold a stale copy. <b>Cache coherence</b> protocols (such as MESI) track which caches hold each block and invalidate the others’ copies before a write.</p>`,
    cam: { target: [ST.writes, 0.8, 0], az: 0, el: 4, dist: 44 }, lit: 'wb', look: {}, scene: 'writes',
    fig: 'Ten stores',
  },
  {
    kicker: '7.7', title: 'Virtual memory', sub: 'every program its own address space',
    body: `
      <p class="lede">Every program is compiled as if it had the whole memory to itself. <b>Virtual memory</b> makes that true: each program’s <b>virtual</b> addresses are translated to <b>physical</b> addresses in main memory.</p>
      <p>Memory is divided into <b>pages</b>, ${M.PAGE / 1024} KiB each in RISC-V’s Sv32 scheme. The low ${M.PO_BITS} bits of an address (2<sup>${M.PO_BITS}</sup> = ${M.PAGE}) are the offset within the page and pass through unchanged; the upper ${M.VPN_BITS} bits are the <b>virtual page number</b>, which the <b>page table</b> maps to a physical page number.</p>
      <p>${c(M.hex(M.VA))}: page ${c(M.hex(M.VPN, 5))}, offset ${c(M.hex(M.PO, 3))}. The table maps that page to ${c(M.hex(M.PPN, 5))} (hypothetical), giving ${c(M.hex(M.PA))}.</p>
      <p>The operating system fills the tables, so programs are isolated: one can’t even name another’s memory. A page that isn’t in memory raises a <b>page fault</b>, and the OS loads it from storage. A flat table would need 2<sup>${M.VPN_BITS}</sup> entries × ${M.PTE_BYTES} bytes = ${M.FLAT_BYTES / 2 ** 20} MiB per program, so Sv32 uses ${M.PT_LEVELS} levels of ${M.PT_ENTRIES}-entry tables, built only where needed.</p>`,
    cam: { target: [ST.vm, 1.0, 0], az: 0, el: 4, dist: 46 }, lit: 'ptable', look: {}, scene: 'vm',
    fig: 'Virtual to physical',
  },
  {
    kicker: '7.8', title: 'The TLB', sub: 'a cache for translations',
    body: `
      <p class="lede">The page table lives in main memory, so translating every address would add ${M.PT_LEVELS} memory reads to every load, store and fetch. That would make a cache pointless.</p>
      <p>The fix is another cache. The <b>translation lookaside buffer</b> (TLB) holds recent translations, page number to page number. It is small (tens to a few thousand entries) and checked on every access, alongside the L1 cache.</p>
      <p>Because a page is ${M.PAGE} bytes, locality is even stronger for pages than for cache blocks: a loop over an array touches the same page a thousand times. In the figure, a ${M.TLB_N}-entry TLB serves a stream of ${M.PAGES_TRACE.length} accesses to four pages: ${M.TLB.hits} hits, and the ${M.PAGES_TRACE.length - M.TLB.hits} misses are each page’s first use. Real programs see TLB hit rates above 99%.</p>
      <p>On a TLB miss the hardware (or the OS) walks the page table and refills the TLB. This chapter’s ideas, caching and translating, are what let a pipelined processor run at full speed against a memory a hundred times slower.</p>`,
    cam: { target: [ST.tlb, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'tlbt', look: {}, scene: 'tlb',
    fig: 'Four entries, twelve accesses',
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  levels: { text: 'The memory hierarchy (typical numbers).', facts: s => { const l = M.LEVELS[M.hierAt(at(s, 'hier')).k]; return [['level', l[0]], ['latency', l[1]], ['size', l[2]]]; } },
  array: { text: 'An array summed word by word.', facts: () => [['reads', M.ARR_N], ['misses', M.LOC_MISSES], ['hit rate', pct(M.LOC_HIT)]] },
  blocks: { text: 'Each miss brings a whole block into the cache.', facts: () => [['block', `${M.WORDS_PER_BLOCK} words`]] },
  addr: { text: 'An address split for the cache.', facts: () => [['tag', `${M.TAG_BITS} bits = ${M.SPLIT.tag}`], ['index', `${M.IDX_BITS} bits = ${M.SPLIT.idx}`], ['offset', `${M.OFF_BITS} bits = ${M.SPLIT.off}`]] },
  dmcache: { text: 'A direct-mapped cache: valid bit, tag and data in each set.', facts: () => [['sets', M.SETS], ['block', `${M.BLOCK} bytes`], ['capacity', `${M.CAP} bytes`]] },
  c_dm: { text: 'Direct-mapped: one place per block.', facts: s => { const st = M.DM.steps[M.traceAt(at(s, 'dm'), 'dm').k]; return [['load', sh(st.a)], ['set', st.set], ['result', st.kind]]; } },
  c_assoc: { text: 'Two-way set-associative with LRU.', facts: s => { const st = M.SA.steps[M.traceAt(at(s, 'assoc'), 'assoc').k]; return [['load', sh(st.a)], ['set', st.set], ['result', st.kind]]; } },
  amat1: { text: 'One level of cache.', facts: () => [['hit time', M.A1.hit], ['miss rate', M.A1.miss], ['penalty', M.A1.penalty], ['AMAT', M.AMAT1]] },
  amat2: { text: 'Two levels: L1’s penalty is L2’s access time.', facts: () => [['L2 time', M.L2_TIME], ['AMAT', M.AMAT2]] },
  wt: { text: 'Write-through: memory written on every store.', facts: () => [['stores', M.STORES], ['memory writes', M.WT_WRITES]] },
  wb: { text: 'Write-back: memory written when a dirty block leaves.', facts: () => [['stores', M.STORES], ['memory writes', M.WB_WRITES]] },
  va: { text: 'A virtual address: page number and offset.', facts: () => [['page', M.hex(M.VPN, 5)], ['offset', M.hex(M.PO, 3)]] },
  ptable: { text: 'The page table maps virtual pages to physical pages.', facts: () => [['virtual page', M.hex(M.VPN, 5)], ['physical page', M.hex(M.PPN, 5)]] },
  pa: { text: 'The physical address: new page number, same offset.', facts: () => [['address', M.hex(M.PA)]] },
  vpns: { text: 'The page numbers a program uses, in order.', facts: () => [['accesses', M.PAGES_TRACE.length]] },
  tlbt: { text: 'The TLB: recent translations.', facts: s => { const st = M.TLB.steps[M.tlbAt(at(s, 'tlb')).k]; return [['page', M.hex(st.v, 3)], ['result', st.hit ? 'hit' : 'miss']]; } },
};
