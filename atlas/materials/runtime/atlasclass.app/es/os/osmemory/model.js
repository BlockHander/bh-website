// Virtual memory: every number the pages quote and the figure draws. The toy machines (a base-and-bounds process, a
// 64-byte address space with 16-byte pages, the array walk, the access times) are hypothetical, chosen to be easy to
// check by hand; the 32-bit and x86-64 page-table layouts are real. Every translation, size, hit rate and fault count
// is computed here, never typed. Each scene reads one clock (seconds) through T(s, key); with reduced motion each
// holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { k_bounds: 16, k_paging: 16, k_size: 16, k_tlb: 20, k_fault: 18, k_replace: 24 };
export const STILL = { k_bounds: 5.4, k_paging: 9.6, k_size: 12, k_tlb: 17, k_fault: 10.6, k_replace: 20 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

export const KB = 1024;
// ---------- opener: base and bounds (a 16 KB process placed at 32 KB) ----------
export const BASE = 32 * KB, BOUNDS = 16 * KB, PHYS_KB = 64;
export const translate = va => (va < BOUNDS ? { ok: true, pa: va + BASE } : { ok: false });
export const GOOD_VA = 1000, BAD_VA = 20000;
export const GOOD = translate(GOOD_VA), BAD = translate(BAD_VA);
export const boundsAt = t => { const u = t / RUN.k_bounds, half = u < 0.5 ? 0 : 1, w = frac(u * 2); return { half, go: ss(0.1, 0.45, w), add: ss(0.45, 0.75, w), fade: gb(w, 0, 0.05, 0.92, 1) }; };

// ---------- 4.1 paging: a 64-byte address space, 16-byte pages, 8 physical frames ----------
export const VA_BITS = 6, PAGE_B = 16, OFF_BITS = Math.log2(PAGE_B), VPN_BITS = VA_BITS - OFF_BITS, FRAMES = 8;
export const PTABLE = [3, 7, 5, 2];                   // VPN → PFN
export const VA = 21;
export const split = va => ({ vpn: va >> OFF_BITS, off: va & (PAGE_B - 1) });
export const pa = va => PTABLE[split(va).vpn] * PAGE_B + split(va).off;
export const bits = (x, n) => x.toString(2).padStart(n, '0');
export const pagingAt = t => { const u = t / RUN.k_paging; return { split: ss(0.06, 0.2, u), look: ss(0.25, 0.45, u), out: ss(0.5, 0.72, u), fade: gb(u, 0, 0.03, 0.95, 1) }; };

// ---------- 4.2 the size of a page table ----------
// 32-bit addresses, 4 KB pages, 4-byte entries: a linear table has 2^20 entries
export const VA32 = 32, PAGE4K = 4096, PTE = 4;
export const OFF32 = Math.log2(PAGE4K), VPN32 = VA32 - OFF32, ENTRIES = 2 ** VPN32, LINEAR = ENTRIES * PTE;   // bytes
export const PROCS = 100;
// two levels, 10 + 10 + 12 bits: a page directory of 1024 entries, then one 4 KB table per 4 MB region in use
export const DIR_BITS = 10, PER_TABLE = 2 ** (VPN32 - DIR_BITS), REGION = PER_TABLE * PAGE4K;   // bytes mapped by one table
export const USED_REGIONS = 3;                    // a small process: code, heap and stack, each within one 4 MB region
export const TWO_LEVEL = PAGE4K + USED_REGIONS * PAGE4K;
// x86-64: 48-bit addresses, 4 levels of 512 entries (9 bits each), 12-bit offset
export const X64 = { va: 48, levels: 4, bits: 9, off: 12 };
export const sizeAt = t => { const u = t / RUN.k_size; return { grow: ss(0.05, 0.45, u), tree: ss(0.5, 0.8, u), fade: gb(u, 0, 0.03, 0.95, 1) }; };

// ---------- 4.3 the TLB: walking an array of 10 ints across 16-byte pages ----------
export const ARR = { n: 10, size: 4, at: 100 };
export const addrOf = i => ARR.at + i * ARR.size;
export const pageOf = a => Math.floor(a / PAGE_B);
// a fresh TLB: the first access to each page misses, the rest hit
export const WALK = Array.from({ length: ARR.n }, (_, i) => ({ i, va: addrOf(i), vpn: pageOf(addrOf(i)), hit: i > 0 && pageOf(addrOf(i)) === pageOf(addrOf(i - 1)) }));
export const HITS = WALK.filter(w => w.hit).length, HIT_RATE = HITS / ARR.n;
export const PAGES_TOUCHED = [...new Set(WALK.map(w => w.vpn))];
// effective access time with a one-level table: a hit costs one memory access, a miss two (table, then data)
export const MEM_NS = 100, TLB_HIT = 0.98;
export const EAT = TLB_HIT * MEM_NS + (1 - TLB_HIT) * 2 * MEM_NS;
export const tlbAt = t => { const u = t / RUN.k_tlb, x = Math.min(ARR.n, ss(0.03, 0.85, u) * ARR.n); return { k: Math.min(ARR.n - 1, Math.floor(x)), done: Math.floor(x), fade: gb(u, 0, 0.03, 0.95, 1) }; };

// ---------- 4.4 page faults ----------
export const DISK_NS = 10e6;                      // a disk read: about 10 ms (hypothetical, a hard disk)
export const eatFault = p => (1 - p) * MEM_NS + p * DISK_NS;
// the fault rate that keeps the average access within 10% of a memory access
export const P10 = (0.1 * MEM_NS) / (DISK_NS - MEM_NS);
export const FAULT_STEPS = ["el programa toca una página que no está en memoria", "la CPU cae en una trampa: un fallo de página", "el kernel encuentra un marco libre y lee la página del disco", "actualiza la tabla de páginas: presente", "la instrucción se ejecuta de nuevo y tiene éxito"];
export const faultAt = t => { const u = t / RUN.k_fault, x = Math.min(FAULT_STEPS.length - 0.001, Math.max(0, (u - 0.04) / 0.17)); return { x, k: Math.floor(x), w: frac(x), fade: gb(u, 0, 0.03, 0.95, 1) }; };

// ---------- 4.5 replacement ----------
// policy 'fifo' | 'lru' | 'opt' over a reference string with n frames: each step's frames and whether it hit
export function replace(refs, n, policy) {
  const frames = [], steps = []; const lastUse = {}, loaded = {};
  refs.forEach((p, t) => {
    const hit = frames.includes(p);
    if (!hit) {
      if (frames.length < n) frames.push(p);
      else {
        let victim;
        if (policy === 'fifo') victim = frames.reduce((a, b) => (loaded[a] <= loaded[b] ? a : b));
        else if (policy === 'lru') victim = frames.reduce((a, b) => (lastUse[a] <= lastUse[b] ? a : b));
        else { const next = q => { const k = refs.indexOf(q, t + 1); return k < 0 ? Infinity : k; }; victim = frames.reduce((a, b) => (next(a) >= next(b) ? a : b)); }
        frames[frames.indexOf(victim)] = p;
      }
      loaded[p] = t;
    }
    lastUse[p] = t;
    steps.push({ p, hit, frames: [...frames] });
  });
  return { steps, misses: steps.filter(s => !s.hit).length };
}
export const REFS = [0, 1, 2, 0, 1, 3, 0, 3, 1, 2, 1];
export const NF = 3;
export const RES = Object.fromEntries(['fifo', 'lru', 'opt'].map(p => [p, replace(REFS, NF, p)]));
// Belady's anomaly: with FIFO, more frames can mean more faults on this string
export const BELADY = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5];
export const B3 = replace(BELADY, 3, 'fifo').misses, B4 = replace(BELADY, 4, 'fifo').misses;
export const replaceAt = t => { const x = Math.min(REFS.length, ss(0.03, 0.85, t / RUN.k_replace) * REFS.length); return { done: Math.floor(x), fade: gb(t / RUN.k_replace, 0, 0.03, 0.95, 1) }; };
