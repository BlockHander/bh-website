// Caches and virtual memory: every number the pages quote and the figure draws. The cache examples are small
// hypothetical caches simulated here access by access; the hierarchy's latencies and sizes are typical round numbers
// for a current desktop processor (order of magnitude only, labelled so in the text). Virtual memory follows RISC-V
// Sv32: 32-bit virtual addresses, 4 KiB pages, a two-level page table.
// Each scene reads one clock through T(s, key).

export const frac = x => x - Math.floor(x);
export const RUN = { hier: 14, locality: 14, split: 10, dm: 18, assoc: 18, amat: 10, writes: 14, vm: 10, tlb: 14 };
export const STILL = { hier: 2, locality: 13, split: 6, dm: 17.5, assoc: 17.5, amat: 6, writes: 13, vm: 6, tlb: 13.5 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
export const hex = (x, n = 8) => '0x' + (x >>> 0).toString(16).toUpperCase().padStart(n, '0');
export const bitsOf = (x, n) => Array.from({ length: n }, (_, i) => (x >>> (n - 1 - i)) & 1);
const stepAt = (t, key, n, f = 0.9) => Math.min(n - 1, Math.floor(t / (RUN[key] * f) * n));

// ---------- the hierarchy (typical, order of magnitude) ----------
export const LEVELS = [
  ['registers', "menos de 1 ns", "cerca de 1 KB", 3],
  ["caché L1", "cerca de 1 ns", "32–64 KB", 5],
  ["caché L2", "cerca de 4 ns", "cerca de 1 MB", 7],
  ["caché L3", "10–20 ns", "decenas de MB", 9],
  ["memoria principal (DRAM)", "cerca de 80 ns", "decenas de GB", 11.5],
  ['SSD', "cerca de 100 µs", "cerca de 1 TB", 14],
];
export const hierAt = t => ({ k: stepAt(t, 'hier', LEVELS.length, 1) });
// DRAM against L1, in the same units
export const DRAM_X = 80 / 1;

// ---------- 7.1 spatial locality: summing an array of 16 words through 16-byte (4-word) blocks ----------
export const ARR_N = 16, WORDS_PER_BLOCK = 4;
export const LOC = [...Array(ARR_N)].map((_, i) => ({ i, hit: i % WORDS_PER_BLOCK !== 0 }));
export const LOC_MISSES = LOC.filter(x => !x.hit).length;             // 4
export const LOC_HIT = 1 - LOC_MISSES / ARR_N;                        // 0.75
export const localityAt = t => ({ k: stepAt(t, 'locality', ARR_N) });

// ---------- 7.2 splitting an address: 8 sets, 16-byte blocks, 32-bit addresses ----------
export const SETS = 8, BLOCK = 16, ABITS = 32;
export const OFF_BITS = Math.log2(BLOCK), IDX_BITS = Math.log2(SETS), TAG_BITS = ABITS - IDX_BITS - OFF_BITS;   // 4, 3, 25
export const CAP = SETS * BLOCK;                                      // 128 bytes
export const ADDR = 0x1A64;
export const split = (a, sets = SETS, block = BLOCK) => ({ off: a % block, idx: Math.floor(a / block) % sets, tag: Math.floor(a / block / sets) });
export const SPLIT = split(ADDR);                                     // off 4, idx 6, tag 52
export const field = i => (i < TAG_BITS ? 'tag' : i < TAG_BITS + IDX_BITS ? 'index' : 'offset');   // bit cell i, msb first

// ---------- 7.3–7.4 a tiny cache: 4 one-word blocks, direct-mapped or 2-way with LRU ----------
// word addresses in bytes; each block is one 4-byte word, so offset = 2 bits
export const TRACE = [0x00, 0x04, 0x00, 0x10, 0x00, 0x04, 0x10, 0x08];
export function simulate(ways, nBlocks = 4, block = 4) {
  const sets = nBlocks / ways, S = [...Array(sets)].map(() => []);   // each set: blocks, most recently used last
  const seen = new Set(), steps = [];
  for (const a of TRACE) {
    const b = Math.floor(a / block), set = b % sets, lines = S[set], j = lines.indexOf(b);
    let kind;
    if (j >= 0) { kind = 'hit'; lines.splice(j, 1); lines.push(b); }
    else { kind = seen.has(b) ? 'conflict' : 'compulsory'; if (lines.length === ways) lines.shift(); lines.push(b); }
    seen.add(b);
    steps.push({ a, set, kind, sets: S.map(l => l.map(x => x * block)) });
  }
  const hits = steps.filter(x => x.kind === 'hit').length;
  return { steps, hits, misses: steps.length - hits, conflicts: steps.filter(x => x.kind === 'conflict').length };
}
export const DM = simulate(1), SA = simulate(2);   // DM: 2 hits; SA: 4 hits
export const traceAt = (t, key) => ({ k: stepAt(t, key, TRACE.length) });

// ---------- 7.5 average memory access time (hypothetical cycles) ----------
export const A1 = { hit: 1, miss: 0.05, penalty: 100 };
export const AMAT1 = +(A1.hit + A1.miss * A1.penalty).toFixed(4);                    // 6
export const A2 = { l2hit: 10, l2miss: 0.2 };
export const L2_TIME = +(A2.l2hit + A2.l2miss * A1.penalty).toFixed(4);              // 30
export const AMAT2 = +(A1.hit + A1.miss * L2_TIME).toFixed(4);                       // 2.5
export const amatAt = t => ({ k: stepAt(t, 'amat', 2, 1) });

// ---------- 7.6 writes: ten stores to one block, then the block is evicted ----------
export const STORES = 10;
export const WT_WRITES = STORES, WB_WRITES = 1;
export const writesAt = t => { const k = stepAt(t, 'writes', STORES + 2); return { k, stores: Math.min(k, STORES), evicted: k > STORES }; };

// ---------- 7.7 virtual memory (Sv32): 4 KiB pages ----------
export const PAGE = 4096, PO_BITS = Math.log2(PAGE), VPN_BITS = 32 - PO_BITS;       // 12, 20
export const VA = 0x00403A2C;
export const VPN = Math.floor(VA / PAGE), PO = VA % PAGE;                            // 0x00403, 0xA2C
export const PPN = 0x1F2;                                                            // hypothetical mapping
export const PA = PPN * PAGE + PO;                                                   // 0x001F2A2C
export const PT_LEVELS = 2, VPN1 = VPN >>> 10, VPN0 = VPN & 0x3FF;                   // 10 + 10 bits: 1, 3
export const PTE_BYTES = 4, PT_ENTRIES = 2 ** 10;                                    // a 4 KiB table per level
export const FLAT_BYTES = 2 ** VPN_BITS * PTE_BYTES;                                 // 4 MiB for a flat table
export const vmAt = t => ({ k: stepAt(t, 'vm', 3, 1) });

// ---------- 7.8 the TLB: 4 entries, LRU, a stream of page numbers ----------
export const TLB_N = 4;
export const PAGES_TRACE = [0x403, 0x403, 0x404, 0x403, 0x7FF, 0x404, 0x403, 0x10, 0x403, 0x404, 0x7FF, 0x403];
export function tlbSim() {
  const E = [], steps = [];
  for (const v of PAGES_TRACE) {
    const j = E.indexOf(v), hit = j >= 0;
    if (hit) E.splice(j, 1); else if (E.length === TLB_N) E.shift();
    E.push(v); steps.push({ v, hit, E: [...E] });
  }
  return { steps, hits: steps.filter(x => x.hit).length };
}
export const TLB = tlbSim();                                                         // 8 hits of 12
export const tlbAt = t => ({ k: stepAt(t, 'tlb', PAGES_TRACE.length) });
