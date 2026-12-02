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
    kicker: 'Chapter 4', title: 'Virtual memory', sub: 'every process gets its own addresses',
    body: `
      <p class="lede">Two programs both store something at address 1000. They do not collide, because neither address is real: each is translated to a different place in physical memory, on every single access.</p>
      <p>An address a program uses is a <b>virtual address</b>. The hardware’s <b>memory management unit</b> (MMU) turns it into a <b>physical address</b> as each instruction runs. The kernel sets up the translation; the hardware does it, because doing it in software on every access would be far too slow.</p>
      <p>The simplest translation is <b>base and bounds</b>: two registers per process. In the figure (hypothetical) a ${M.BOUNDS / M.KB} KB process sits at ${M.BASE / M.KB} KB in a ${M.PHYS_KB} KB memory:</p>
      ${tbl(['virtual address', 'check', 'physical address'], [[n(M.GOOD_VA), `${n(M.GOOD_VA)} &lt; ${n(M.BOUNDS)}`, `${n(M.GOOD_VA)} + ${n(M.BASE)} = ${n(M.GOOD.pa)}`], [n(M.BAD_VA), `${n(M.BAD_VA)} ≥ ${n(M.BOUNDS)}`, 'none: a fault, the kernel is called']])}
      <p>That gives the three things virtual memory is for: <b>isolation</b> (a process cannot name another’s memory), <b>transparency</b> (the program needn’t know where it really is) and <b>efficiency</b> (hardware does the work).</p>
      <p>But base and bounds puts the whole address space in one contiguous piece, including the unused space between the heap and the stack. The rest of the chapter replaces it with pages.</p>`,
    cam: { target: [ST.bounds - 0.4, 3.0, 0], az: -6, el: 12, dist: 36 }, lit: 'p_mmu', look: {}, scene: 'sc_bounds',
    fig: 'Base and bounds',
  },
  {
    kicker: '4.1 · Paging', title: 'Paging', sub: 'fixed-size pages, a table to find them',
    body: `
      <p class="lede">Cut the virtual address space into fixed-size <b>pages</b>, and physical memory into <b>frames</b> of the same size. Any page can go in any frame.</p>
      <p>Then a virtual address has two parts. The high bits are the <b>virtual page number</b> (VPN); the low bits are the <b>offset</b> within the page. Only the VPN is translated, through the process’s <b>page table</b>, into a <b>physical frame number</b> (PFN); the offset is kept.</p>
      <p>The figure’s toy machine: a ${2 ** M.VA_BITS}-byte address space (${M.VA_BITS}-bit addresses) and ${M.PAGE_B}-byte pages, so ${M.OFF_BITS} offset bits and ${M.VPN_BITS} VPN bits.</p>
      ${tbl(['step', 'value'], [['virtual address', `${M.VA} = <code>${M.bits(M.VA, M.VA_BITS)}</code>`], ['VPN (top ' + M.VPN_BITS + ' bits)', `<code>${M.bits(vpn, M.VPN_BITS)}</code> = ${vpn}`], ['offset (low ' + M.OFF_BITS + ' bits)', `<code>${M.bits(off, M.OFF_BITS)}</code> = ${off}`], ['page table: VPN ' + vpn, `PFN ${pfn}`], ['physical address', `${pfn} × ${M.PAGE_B} + ${off} = ${M.pa(M.VA)}`]])}
      <p>Each page-table entry also carries bits the hardware checks: <b>valid</b> (is this page part of the address space at all?), <b>present</b> (is it in memory now?), <b>protection</b> (may it be written? executed?), plus <b>referenced</b> and <b>dirty</b> bits the hardware sets when the page is used or written.</p>
      <p>Pages end external fragmentation: free memory is a list of equal frames, and any free frame will do.</p>`,
    cam: { target: [ST.paging - 1.4, 2.8, 0], az: -4, el: 10, dist: 40 }, lit: 'p_ptable', look: {}, scene: 'sc_paging',
    fig: 'Translating with a page table',
  },
  {
    kicker: '4.2 · Page tables', title: 'How big is a page table?', sub: 'too big, until it is a tree',
    body: `
      <p class="lede">Real address spaces are not 64 bytes. On a 32-bit machine with ${M.PAGE4K / M.KB} KB pages, the offset takes ${M.OFF32} bits, leaving ${M.VPN32} bits of VPN.</p>
      <p>A <b>linear</b> page table needs one entry for every possible virtual page: 2<sup>${M.VPN32}</sup> = ${n(M.ENTRIES)} entries. At ${M.PTE} bytes each that is ${MB(M.LINEAR)} MB, for every process. With ${M.PROCS} processes, ${MB(M.LINEAR) * M.PROCS} MB of memory would hold nothing but page tables, and almost all of their entries would say “invalid”: a typical process uses a little code, a heap and a stack, with a vast unused gap between.</p>
      <p>A <b>multi-level page table</b> skips the empty parts. Split the ${M.VPN32}-bit VPN into ${M.DIR_BITS} bits that index a <b>page directory</b> and ${M.VPN32 - M.DIR_BITS} bits that index a page table. Each page table then covers ${MB(M.REGION)} MB of address space, and is only created if something in that region is used.</p>
      <p>In the figure a small process uses ${M.USED_REGIONS} regions (code, heap, stack): one directory page plus ${M.USED_REGIONS} table pages, ${M.TWO_LEVEL / M.KB} KB instead of ${MB(M.LINEAR)} MB.</p>
      <p>The price is time: a translation now reads the directory, then the table. 64-bit x86 goes further, with ${M.X64.va}-bit virtual addresses split ${levelsBits} + ${M.X64.off}: ${M.X64.levels} levels of tables of 2<sup>${M.X64.bits}</sup> = ${2 ** M.X64.bits} entries, so a full translation can take ${M.X64.levels} memory reads. The next page is how that is avoided almost every time.</p>`,
    cam: { target: [ST.size, 3.0, 0], az: -8, el: 12, dist: 34 }, lit: 'p_linear', look: {}, scene: 'sc_size',
    fig: 'A linear table and a tree',
  },
  {
    kicker: '4.3 · The TLB', title: 'The TLB', sub: 'remembering recent translations',
    body: `
      <p class="lede">If every access first had to read the page table in memory, every load and store would cost at least two memory accesses. The <b>translation lookaside buffer</b> (TLB) avoids that.</p>
      <p>The TLB is a small, fast cache in the MMU that holds recent VPN → PFN translations. On each access the hardware looks there first. A <b>hit</b> needs no page-table read. A <b>miss</b> walks the page table (in hardware on x86 and Arm), then adds the translation to the TLB.</p>
      <p>The figure walks an array of ${M.ARR.n} four-byte ints starting at address ${M.ARR.at}, on the toy machine’s ${M.PAGE_B}-byte pages. The array spans pages ${M.PAGES_TOUCHED.join(', ')}:</p>
      ${tbl(['element', ...M.WALK.map(w => w.i)], [['address', ...M.WALK.map(w => w.va)], ['VPN', ...M.WALK.map(w => w.vpn)], ['TLB', ...M.WALK.map(w => (w.hit ? 'hit' : '<b>miss</b>'))]])}
      <p>${M.HITS} hits of ${M.ARR.n}, a hit rate of ${M.HIT_RATE * 100}%: only the first touch of each page misses. That is <b>spatial locality</b>. Walk the array again soon and every access hits: <b>temporal locality</b>. Real pages hold 4,096 bytes, so the hit rate for a loop like this is far higher.</p>
      <p>Average cost with a single-level page table, if memory takes ${M.MEM_NS} ns and ${M.TLB_HIT * 100}% of accesses hit: ${M.TLB_HIT} × ${M.MEM_NS} + ${(1 - M.TLB_HIT).toFixed(2)} × ${2 * M.MEM_NS} = ${M.EAT} ns, close to the ${M.MEM_NS} ns of no translation at all.</p>
      <p>On a context switch, the TLB’s translations belong to the old process. Either they are flushed, or each entry is tagged with an address-space identifier so both can stay.</p>`,
    cam: { target: [ST.tlb - 1.2, 2.2, 0], az: -4, el: 14, dist: 40 }, lit: 'p_tlb', look: {}, scene: 'sc_tlb',
    fig: 'An array walk through the TLB',
  },
  {
    kicker: '4.4 · Page faults', title: 'Page faults', sub: 'memory backed by the disk',
    body: `
      <p class="lede">A page does not have to be in memory to be part of the address space. Its page-table entry can say “not present”, and the page can wait on the disk.</p>
      <p>When the program touches such a page:</p>
      <ol>${M.FAULT_STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>The program never notices, except in time. If memory is full, step 3 must first <b>evict</b> some page to make room (writing it to disk first if it is dirty); which one is the next page’s question.</p>
      <p>This is how a program starts before all of it is loaded (<b>demand paging</b>: pages come in on first touch) and how the machine runs programs whose total size exceeds memory.</p>
      <p>The cost is enormous. Take a memory access of ${M.MEM_NS} ns and a disk read of ${M.DISK_NS / 1e6} ms (a hard disk; hypothetical round numbers). If a fraction <i>p</i> of accesses fault, the average access costs (1 − <i>p</i>) × ${M.MEM_NS} + <i>p</i> × ${n(M.DISK_NS)} ns. To stay within 10% of ${M.MEM_NS} ns, <i>p</i> must be below about ${M.P10.toExponential(1).replace('e-', ' × 10^−').replace(/\^−(\d+)/, (_, d) => `<sup>−${d}</sup>`)}: one fault in a million accesses. A machine that faults much more than that is <b>thrashing</b>: busy moving pages, getting little work done.</p>`,
    cam: { target: [ST.fault + 0.2, 2.0, 0], az: -4, el: 16, dist: 42 }, lit: 'p_present', look: {}, scene: 'sc_fault',
    fig: 'A page fault',
  },
  {
    kicker: '4.5 · Replacement', title: 'Which page to evict', sub: 'FIFO, LRU and the optimum',
    body: `
      <p class="lede">Memory is full and a page must come in. Evict a page that will be needed again soon, and it costs another fault.</p>
      <p>Three policies on the same ${M.REFS.length} references with ${M.NF} frames (the figure shows the first two; a red cell is a miss):</p>
      <p><code>${M.REFS.join(' ')}</code></p>
      ${tbl(['policy', 'evicts', 'misses', 'hits'], [['FIFO', 'the page loaded longest ago', M.RES.fifo.misses, M.REFS.length - M.RES.fifo.misses], ['LRU', 'the page used longest ago', M.RES.lru.misses, M.REFS.length - M.RES.lru.misses], ['optimal (OPT)', 'the page needed furthest in the future', M.RES.opt.misses, M.REFS.length - M.RES.opt.misses]])}
      <p>The first ${M.NF} misses happen under any policy: the memory starts empty (<b>cold-start</b> misses).</p>
      <p><b>OPT</b> (Bélády, 1966) is the best possible, but it needs the future, so it is a yardstick, not a policy. <b>LRU</b> uses the past as a guess at the future, and on programs with locality that guess is good: here it matches OPT. <b>FIFO</b> ignores use; it evicted page 0 at the sixth reference, just before page 0 was needed again.</p>
      <p>FIFO has a stranger flaw, <b>Bélády’s anomaly</b>: more memory can mean more faults. On <code>${M.BELADY.join(' ')}</code>, FIFO misses ${M.B3} times with 3 frames and ${M.B4} times with 4. LRU never does this: with more frames its memory always holds everything it held with fewer.</p>
      <p>Exact LRU would mean updating a timestamp on every access, so real kernels approximate it with the hardware’s referenced bit, for example the <b>clock algorithm</b>: sweep the frames in a circle, clear set bits, and evict the first page whose bit is already clear.</p>`,
    cam: { target: [ST.replace - 1.4, 3.0, 0], az: -3, el: 8, dist: 44 }, lit: 'p_fifo', look: {}, scene: 'sc_replace',
    fig: 'FIFO against LRU',
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_vspace: { text: 'The process’s view: addresses from 0 to its size. It never sees where it really is.', facts: () => [['size', `${M.BOUNDS / M.KB} KB`]] },
  p_phys: { text: 'Physical memory, with the process placed at the base address.', facts: () => [['size', `${M.PHYS_KB} KB`], ['process at', `${M.BASE / M.KB} KB`]] },
  p_mmu: { text: 'The base and bounds registers: the hardware checks va < bounds, then adds base. Only the kernel can change them.', facts: () => [['base', n(M.BASE)], ['bounds', n(M.BOUNDS)]] },
  p_vabits: { text: 'A virtual address: the high bits name the page, the low bits the byte within it.', facts: () => [['address', `${M.VA} = ${M.bits(M.VA, M.VA_BITS)}`], ['VPN', vpn], ['offset', off]] },
  p_ptable: { text: 'The page table: entry VPN holds that page’s physical frame, with valid, present and protection bits.', facts: () => M.PTABLE.map((p, i) => [`VPN ${i}`, `PFN ${p}`]) },
  p_frames: { text: 'Physical frames, the same size as pages. Any page can go in any free frame.', facts: () => [['frames', M.FRAMES], ['frame size', `${M.PAGE_B} B`]] },
  p_linear: { text: 'A linear table: an entry for every possible page, used or not.', facts: () => [['entries', n(M.ENTRIES)], ['size', `${MB(M.LINEAR)} MB per process`]] },
  p_twolevel: { text: 'Two levels: a directory, and a page table only for the regions in use.', facts: () => [['directory', `${M.PAGE4K / M.KB} KB`], ['tables', `${M.USED_REGIONS} × ${M.PAGE4K / M.KB} KB`], ['total', `${M.TWO_LEVEL / M.KB} KB`]] },
  p_array: { text: 'An array walked in order: neighbors share a page, so only the first touch of each page misses.', facts: s => { const t = M.tlbAt(at(s, 'k_tlb')); const d = M.WALK.slice(0, t.done); return [['accesses', d.length], ['hits', d.filter(w => w.hit).length]]; } },
  p_pages: { text: 'The pages the array spans.', facts: () => [['VPNs', M.PAGES_TOUCHED.join(', ')]] },
  p_tlb: { text: 'The TLB caches recent translations. A hit skips the page table entirely.', facts: () => [['hit rate here', `${M.HIT_RATE * 100}%`], ['average access', `${M.EAT} ns at ${M.TLB_HIT * 100}% hits`]] },
  p_fmem: { text: 'Physical memory. A free frame receives the faulted page.', facts: s => [['step', M.faultAt(at(s, 'k_fault')).k + 1]] },
  p_swap: { text: 'The disk holds pages that are not in memory.', facts: () => [['read time', `${M.DISK_NS / 1e6} ms (hypothetical)`]] },
  p_present: { text: 'The present bit: 0 sends the access to the kernel as a page fault; after the read it is 1.', facts: s => [['present', M.faultAt(at(s, 'k_fault')).k >= 3 ? 1 : 0]] },
  p_fifo: { text: 'FIFO evicts the oldest page, however recently it was used.', facts: () => [['misses', M.RES.fifo.misses]] },
  p_lru: { text: 'LRU evicts the page unused for longest. Here it matches the optimum.', facts: () => [['misses', M.RES.lru.misses], ['optimum', M.RES.opt.misses]] },
  p_refs: { text: 'The reference string: the pages the program touches, in order.', facts: () => [['references', M.REFS.length], ['frames', M.NF]] },
};
