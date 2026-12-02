// Chapter 7 of Computer Architecture: caches and virtual memory, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const sh = a => '0x' + a.toString(16).toUpperCase().padStart(2, '0');

startBook({
  no: 7, PAGES, PLATES, equations: false, clock0: 2,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'hier': { const l = M.LEVELS[M.hierAt(t(s, 'hier')).k]; return `${l[0]}\n${l[1]}, ${l[2]}`; }
      case 'locality': { const k = M.localityAt(t(s, 'locality')).k; return `a[${k}]:${M.LOC[k].hit ? 'hit' : 'miss'}
命中率 ${M.LOC_HIT * 100}%`; }
      case 'split': return `${M.hex(M.ADDR)}
標籤 ${M.SPLIT.tag}  索引 ${M.SPLIT.idx}  位移 ${M.SPLIT.off}`;
      case 'dm': case 'assoc': { const sim = page.scene === 'dm' ? M.DM : M.SA, st = sim.steps[M.traceAt(t(s, page.scene), page.scene).k]; return `載入 ${sh(st.a)}:第 ${st.set} 組
${st.kind}`; }
      case 'amat': return `僅 L1:${M.AMAT1} 個週期
加上 L2:${M.AMAT2} 個週期`;
      case 'writes': { const w = M.writesAt(t(s, 'writes')); return `${w.stores} 次儲存
記憶體寫入:寫透 ${w.stores} 次,寫回 ${w.evicted ? 1 : 0} 次`; }
      case 'vm': return `${M.hex(M.VA)}\n→ ${M.hex(M.PA)}`;
      case 'tlb': { const st = M.TLB.steps[M.tlbAt(t(s, 'tlb')).k]; return `頁 ${M.hex(st.v, 3)}
TLB ${st.hit ? 'hit' : 'miss'}`; }
    }
    return '';
  },
});
