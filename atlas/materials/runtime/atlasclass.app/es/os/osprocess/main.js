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
      case 'sc_space': { const p = M.spaceAt(t(s, 'k_space')); return `tope del heap ${p.heap.toFixed(1)} KB
tope de la pila ${p.stack.toFixed(1)} KB`; }
      case 'sc_states': { const p = M.statesAt(t(s, 'k_states')); return `state: ${p.at}\n${M.TOUR[p.k][2]}`; }
      case 'sc_ctx': { const c = M.ctxAt(t(s, 'k_ctx')); const r = (c.half === 0) === (c.load < 0.5) ? 'A' : 'B'; return `running: ${r}\n${c.save > 0.05 && c.load < 0.95 ? "cambio de contexto" : ''}`; }
      case 'sc_fork': { const f = M.forkAt(t(s, 'k_fork')); return f.copy > 0.5 ? `procesos: 2
hijo x = ${f.child > 0.5 ? M.X0 + 1 : M.X0}, padre x = ${M.X0}` : "procesos: 1"; }
      case 'sc_exec': return M.EXEC_STEPS[M.execAt(t(s, 'k_exec')).k];
      case 'sc_pipe': { const p = M.pipeAt(t(s, 'k_pipe')); return `tubería ${Math.round(p.fill)} de ${M.SLOTS} ranuras
${p.full ? "ls bloqueado" : p.empty ? "wc bloqueado" : "ambos en ejecución"}`; }
    }
    return '';
  },
});
