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
      case 'sc_bounds': return M.boundsAt(t(s, 'k_bounds')).half ? `va ${M.BAD_VA}: 범위 밖` : `va ${M.GOOD_VA} → pa ${M.GOOD.pa}`;
      case 'sc_paging': return `va ${M.VA} → pa ${M.pa(M.VA)}
VPN ${M.split(M.VA).vpn}, 오프셋 ${M.split(M.VA).off}`;
      case 'sc_size': return `선형 ${M.LINEAR / M.KB / M.KB} MB
2단계 ${M.TWO_LEVEL / M.KB} KB`;
      case 'sc_tlb': { const d = M.WALK.slice(0, M.tlbAt(t(s, 'k_tlb')).done), h = d.filter(w => w.hit).length; return `접근 ${d.length}회
히트 ${h} · 미스 ${d.length - h}`; }
      case 'sc_fault': return `${M.FAULT_STEPS.length}단계 중 ${M.faultAt(t(s, 'k_fault')).k + 1}단계`;
      case 'sc_replace': { const d = M.replaceAt(t(s, 'k_replace')).done, m = p => M.RES[p].steps.slice(0, d).filter(x => !x.hit).length; return `참조 ${d}회
FIFO 미스 ${m('fifo')} · LRU 미스 ${m('lru')}`; }
    }
    return '';
  },
});
