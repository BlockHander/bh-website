// Chapter 5 of Operating Systems: concurrency, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sc_threads': return 'one process, two threads\nshared heap, own stacks';
      case 'sc_race': { const k = M.raceAt(t(s, 'k_race')).k; return `step ${k} of ${M.ORDER.length}\ncounter = ${k ? M.STEPS[k - 1].mem : M.START} (want ${M.WANT})`; }
      case 'sc_lock': { const l = M.lockAt(t(s, 'k_lock')); return `lock held by: ${M.holder(l) ?? 'nobody'}\n${l.bSpin > 0.5 ? 'B spinning' : ''}`; }
      case 'sc_cv': { const c = M.cvAt(t(s, 'k_cv')); return `count ${Math.round(c.n)} of ${M.SLOTS}\n${c.full ? 'producer asleep' : c.empty ? 'consumer asleep' : 'both running'}`; }
      case 'sc_sem': { const b = M.semAt(t(s, 'k_sem')).beat; return `step ${b.toFixed(1)}\nsemaphore = ${M.semValue(b)}`; }
      case 'sc_dead': { const d = M.deadAt(t(s, 'k_dead')); return d.half ? 'one lock order\nno deadlock' : `opposite orders\n${d.second > 0.9 ? 'deadlocked' : ''}`; }
    }
    return '';
  },
});
