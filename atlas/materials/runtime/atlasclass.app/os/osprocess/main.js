// Chapter 2 of Operating Systems: processes, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 2, PAGES, PLATES, equations: false, clock0: 7.6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sc_space': { const p = M.spaceAt(t(s, 'k_space')); return `heap top ${p.heap.toFixed(1)} KB\nstack top ${p.stack.toFixed(1)} KB`; }
      case 'sc_states': { const p = M.statesAt(t(s, 'k_states')); return `state: ${p.at}\n${M.TOUR[p.k][2]}`; }
      case 'sc_ctx': { const c = M.ctxAt(t(s, 'k_ctx')); const r = (c.half === 0) === (c.load < 0.5) ? 'A' : 'B'; return `running: ${r}\n${c.save > 0.05 && c.load < 0.95 ? 'context switch' : ''}`; }
      case 'sc_fork': { const f = M.forkAt(t(s, 'k_fork')); return f.copy > 0.5 ? `processes: 2\nchild x = ${f.child > 0.5 ? M.X0 + 1 : M.X0}, parent x = ${M.X0}` : 'processes: 1'; }
      case 'sc_exec': return M.EXEC_STEPS[M.execAt(t(s, 'k_exec')).k];
      case 'sc_pipe': { const p = M.pipeAt(t(s, 'k_pipe')); return `pipe ${Math.round(p.fill)} of ${M.SLOTS} slots\n${p.full ? 'ls blocked' : p.empty ? 'wc blocked' : 'both running'}`; }
    }
    return '';
  },
});
