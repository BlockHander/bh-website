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
      case 'sc_threads': return "un proceso, dos hilos\nheap compartido, pilas propias";
      case 'sc_race': { const k = M.raceAt(t(s, 'k_race')).k; return `paso ${k} de ${M.ORDER.length}
counter = ${k ? M.STEPS[k - 1].mem : M.START} (debería ser ${M.WANT})`; }
      case 'sc_lock': { const l = M.lockAt(t(s, 'k_lock')); return `candado en poder de: ${M.holder(l) ?? 'nobody'}
${l.bSpin > 0.5 ? "B girando" : ''}`; }
      case 'sc_cv': { const c = M.cvAt(t(s, 'k_cv')); return `cuenta ${Math.round(c.n)} de ${M.SLOTS}
${c.full ? "productor dormido" : c.empty ? "consumidor dormido" : "ambos en ejecución"}`; }
      case 'sc_sem': { const b = M.semAt(t(s, 'k_sem')).beat; return `paso ${b.toFixed(1)}
semáforo = ${M.semValue(b)}`; }
      case 'sc_dead': { const d = M.deadAt(t(s, 'k_dead')); return d.half ? "un solo orden de candados\nsin interbloqueo" : `órdenes opuestos
${d.second > 0.9 ? 'deadlocked' : ''}`; }
    }
    return '';
  },
});
