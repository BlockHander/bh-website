// Chapter 4 of Operating Systems: virtual memory, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 5.4,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sc_bounds': return M.boundsAt(t(s, 'k_bounds')).half ? `va ${M.BAD_VA}: fuera de los límites` : `va ${M.GOOD_VA} → pa ${M.GOOD.pa}`;
      case 'sc_paging': return `va ${M.VA} → pa ${M.pa(M.VA)}
VPN ${M.split(M.VA).vpn}, desplazamiento ${M.split(M.VA).off}`;
      case 'sc_size': return `lineal ${M.LINEAR / M.KB / M.KB} MB
dos niveles ${M.TWO_LEVEL / M.KB} KB`;
      case 'sc_tlb': { const d = M.WALK.slice(0, M.tlbAt(t(s, 'k_tlb')).done), h = d.filter(w => w.hit).length; return `accesos ${d.length}
aciertos ${h} · fallos ${d.length - h}`; }
      case 'sc_fault': return `paso ${M.faultAt(t(s, 'k_fault')).k + 1} de ${M.FAULT_STEPS.length}`;
      case 'sc_replace': { const d = M.replaceAt(t(s, 'k_replace')).done, m = p => M.RES[p].steps.slice(0, d).filter(x => !x.hit).length; return `referencias ${d}
fallos FIFO ${m('fifo')} · LRU ${m('lru')}`; }
    }
    return '';
  },
});
