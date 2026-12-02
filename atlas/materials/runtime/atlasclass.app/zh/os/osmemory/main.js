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
      case 'sc_bounds': return M.boundsAt(t(s, 'k_bounds')).half ? `va ${M.BAD_VA}:越界` : `va ${M.GOOD_VA} → pa ${M.GOOD.pa}`;
      case 'sc_paging': return `va ${M.VA} → pa ${M.pa(M.VA)}
VPN ${M.split(M.VA).vpn},偏移 ${M.split(M.VA).off}`;
      case 'sc_size': return `线性 ${M.LINEAR / M.KB / M.KB} MB
二级 ${M.TWO_LEVEL / M.KB} KB`;
      case 'sc_tlb': { const d = M.WALK.slice(0, M.tlbAt(t(s, 'k_tlb')).done), h = d.filter(w => w.hit).length; return `访问 ${d.length} 次
命中 ${h} · 未命中 ${d.length - h}`; }
      case 'sc_fault': return `第 ${M.faultAt(t(s, 'k_fault')).k + 1} 步，共 ${M.FAULT_STEPS.length} 步`;
      case 'sc_replace': { const d = M.replaceAt(t(s, 'k_replace')).done, m = p => M.RES[p].steps.slice(0, d).filter(x => !x.hit).length; return `引用 ${d} 次
未命中 FIFO ${m('fifo')} · LRU ${m('lru')}`; }
    }
    return '';
  },
});
