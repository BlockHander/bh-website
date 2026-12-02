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
      case 'sc_space': { const p = M.spaceAt(t(s, 'k_space')); return `हीप का शीर्ष ${p.heap.toFixed(1)} KB
स्टैक का शीर्ष ${p.stack.toFixed(1)} KB`; }
      case 'sc_states': { const p = M.statesAt(t(s, 'k_states')); return `state: ${p.at}\n${M.TOUR[p.k][2]}`; }
      case 'sc_ctx': { const c = M.ctxAt(t(s, 'k_ctx')); const r = (c.half === 0) === (c.load < 0.5) ? 'A' : 'B'; return `running: ${r}\n${c.save > 0.05 && c.load < 0.95 ? "कॉन्टेक्स्ट स्विच" : ''}`; }
      case 'sc_fork': { const f = M.forkAt(t(s, 'k_fork')); return f.copy > 0.5 ? `प्रोसेस: 2
चाइल्ड x = ${f.child > 0.5 ? M.X0 + 1 : M.X0}, पैरेंट x = ${M.X0}` : "प्रोसेस: 1"; }
      case 'sc_exec': return M.EXEC_STEPS[M.execAt(t(s, 'k_exec')).k];
      case 'sc_pipe': { const p = M.pipeAt(t(s, 'k_pipe')); return `पाइप ${M.SLOTS} में से ${Math.round(p.fill)} स्लॉट
${p.full ? "ls ब्लॉक्ड" : p.empty ? "wc ब्लॉक्ड" : "दोनों चल रहे हैं"}`; }
    }
    return '';
  },
});
