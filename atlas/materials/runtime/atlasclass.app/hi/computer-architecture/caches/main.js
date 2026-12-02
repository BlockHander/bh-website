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
हिट दर ${M.LOC_HIT * 100}%`; }
      case 'split': return `${M.hex(M.ADDR)}
टैग ${M.SPLIT.tag}  इंडेक्स ${M.SPLIT.idx}  ऑफ़सेट ${M.SPLIT.off}`;
      case 'dm': case 'assoc': { const sim = page.scene === 'dm' ? M.DM : M.SA, st = sim.steps[M.traceAt(t(s, page.scene), page.scene).k]; return `लोड ${sh(st.a)}: सेट ${st.set}
${st.kind}`; }
      case 'amat': return `केवल L1 ${M.AMAT1} साइकिल
L2 के साथ ${M.AMAT2} साइकिल`;
      case 'writes': { const w = M.writesAt(t(s, 'writes')); return `${w.stores} स्टोर
मेमोरी लेखन: ${w.stores} थ्रू, ${w.evicted ? 1 : 0} बैक`; }
      case 'vm': return `${M.hex(M.VA)}\n→ ${M.hex(M.PA)}`;
      case 'tlb': { const st = M.TLB.steps[M.tlbAt(t(s, 'tlb')).k]; return `पेज ${M.hex(st.v, 3)}
TLB ${st.hit ? 'hit' : 'miss'}`; }
    }
    return '';
  },
});
