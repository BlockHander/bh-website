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
      case 'locality': { const k = M.localityAt(t(s, 'locality')).k; return `a[${k}]: ${M.LOC[k].hit ? 'hit' : 'miss'}
kadar hit ${M.LOC_HIT * 100}%`; }
      case 'split': return `${M.hex(M.ADDR)}
tag ${M.SPLIT.tag}  indeks ${M.SPLIT.idx}  ofset ${M.SPLIT.off}`;
      case 'dm': case 'assoc': { const sim = page.scene === 'dm' ? M.DM : M.SA, st = sim.steps[M.traceAt(t(s, page.scene), page.scene).k]; return `muatan ${sh(st.a)}: set ${st.set}
${st.kind}`; }
      case 'amat': return `L1 sahaja ${M.AMAT1} kitaran
dengan L2 ${M.AMAT2} kitaran`;
      case 'writes': { const w = M.writesAt(t(s, 'writes')); return `${w.stores} simpanan
penulisan memori: ${w.stores} tulis-tembus, ${w.evicted ? 1 : 0} tulis-balik`; }
      case 'vm': return `${M.hex(M.VA)}\n→ ${M.hex(M.PA)}`;
      case 'tlb': { const st = M.TLB.steps[M.tlbAt(t(s, 'tlb')).k]; return `halaman ${M.hex(st.v, 3)}
TLB ${st.hit ? 'hit' : 'miss'}`; }
    }
    return '';
  },
});
