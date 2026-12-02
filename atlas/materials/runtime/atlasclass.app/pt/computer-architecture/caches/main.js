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
taxa de acertos ${M.LOC_HIT * 100}%`; }
      case 'split': return `${M.hex(M.ADDR)}
tag ${M.SPLIT.tag}  índice ${M.SPLIT.idx}  deslocamento ${M.SPLIT.off}`;
      case 'dm': case 'assoc': { const sim = page.scene === 'dm' ? M.DM : M.SA, st = sim.steps[M.traceAt(t(s, page.scene), page.scene).k]; return `load ${sh(st.a)}: conjunto ${st.set}
${st.kind}`; }
      case 'amat': return `só L1 ${M.AMAT1} ciclos
com L2 ${M.AMAT2} ciclos`;
      case 'writes': { const w = M.writesAt(t(s, 'writes')); return `${w.stores} stores
escritas na memória: ${w.stores} no write-through, ${w.evicted ? 1 : 0} no write-back`; }
      case 'vm': return `${M.hex(M.VA)}\n→ ${M.hex(M.PA)}`;
      case 'tlb': { const st = M.TLB.steps[M.tlbAt(t(s, 'tlb')).k]; return `página ${M.hex(st.v, 3)}
TLB ${st.hit ? 'hit' : 'miss'}`; }
    }
    return '';
  },
});
