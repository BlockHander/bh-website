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
      case 'sc_bounds': return M.boundsAt(t(s, 'k_bounds')).half ? `va ${M.BAD_VA}: di luar had` : `va ${M.GOOD_VA} → pa ${M.GOOD.pa}`;
      case 'sc_paging': return `va ${M.VA} → pa ${M.pa(M.VA)}
VPN ${M.split(M.VA).vpn}, ofset ${M.split(M.VA).off}`;
      case 'sc_size': return `linear ${M.LINEAR / M.KB / M.KB} MB
dua aras ${M.TWO_LEVEL / M.KB} KB`;
      case 'sc_tlb': { const d = M.WALK.slice(0, M.tlbAt(t(s, 'k_tlb')).done), h = d.filter(w => w.hit).length; return `capaian ${d.length}
kena ${h} · luput ${d.length - h}`; }
      case 'sc_fault': return `langkah ${M.faultAt(t(s, 'k_fault')).k + 1} daripada ${M.FAULT_STEPS.length}`;
      case 'sc_replace': { const d = M.replaceAt(t(s, 'k_replace')).done, m = p => M.RES[p].steps.slice(0, d).filter(x => !x.hit).length; return `rujukan ${d}
luput FIFO ${m('fifo')} · LRU ${m('lru')}`; }
    }
    return '';
  },
});
