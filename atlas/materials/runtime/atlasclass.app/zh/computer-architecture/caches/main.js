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
标记 ${M.SPLIT.tag}  索引 ${M.SPLIT.idx}  偏移 ${M.SPLIT.off}`;
      case 'dm': case 'assoc': { const sim = page.scene === 'dm' ? M.DM : M.SA, st = sim.steps[M.traceAt(t(s, page.scene), page.scene).k]; return `load ${sh(st.a)}:第 ${st.set} 组
${st.kind}`; }
      case 'amat': return `仅 L1 ${M.AMAT1} 个周期
加 L2 ${M.AMAT2} 个周期`;
      case 'writes': { const w = M.writesAt(t(s, 'writes')); return `${w.stores} 次 store
主存写入:写直达 ${w.stores} 次,写回 ${w.evicted ? 1 : 0} 次`; }
      case 'vm': return `${M.hex(M.VA)}\n→ ${M.hex(M.PA)}`;
      case 'tlb': { const st = M.TLB.steps[M.tlbAt(t(s, 'tlb')).k]; return `页 ${M.hex(st.v, 3)}
TLB ${st.hit ? 'hit' : 'miss'}`; }
    }
    return '';
  },
});
