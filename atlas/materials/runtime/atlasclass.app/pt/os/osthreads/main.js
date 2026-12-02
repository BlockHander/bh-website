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
      case 'sc_threads': return "um processo, duas threads\nheap compartilhado, pilhas próprias";
      case 'sc_race': { const k = M.raceAt(t(s, 'k_race')).k; return `passo ${k} de ${M.ORDER.length}
counter = ${k ? M.STEPS[k - 1].mem : M.START} (esperado ${M.WANT})`; }
      case 'sc_lock': { const l = M.lockAt(t(s, 'k_lock')); return `trava segura por: ${M.holder(l) ?? 'nobody'}
${l.bSpin > 0.5 ? "B girando" : ''}`; }
      case 'sc_cv': { const c = M.cvAt(t(s, 'k_cv')); return `contagem ${Math.round(c.n)} de ${M.SLOTS}
${c.full ? "produtor dormindo" : c.empty ? "consumidor dormindo" : "os dois em execução"}`; }
      case 'sc_sem': { const b = M.semAt(t(s, 'k_sem')).beat; return `passo ${b.toFixed(1)}
semáforo = ${M.semValue(b)}`; }
      case 'sc_dead': { const d = M.deadAt(t(s, 'k_dead')); return d.half ? "uma só ordem de travas\nsem impasse" : `ordens opostas
${d.second > 0.9 ? 'deadlocked' : ''}`; }
    }
    return '';
  },
});
