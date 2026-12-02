// Chapter 1 of Operating Systems: what an operating system does, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 1, PAGES, PLATES, equations: false, clock0: 4.2,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sc_share': return `en ejecución: ${M.PROGS[M.shareAt(t(s, 'k_share')).run]}
rebanada de ${M.SLICE} s (tiempo de la figura)`;
      case 'sc_modes': { const m = M.modesAt(t(s, 'k_modes')); return m.half ? "llamada al sistema: permitida\nel kernel hace el trabajo" : `instrucción privilegiada
${m.hit > 0.5 ? "atrapado: programa detenido" : "en modo usuario…"}`; }
      case 'sc_syscall': { const c = M.syscallAt(t(s, 'k_syscall')); return `${c.where}
rax = ${M.READ_NO} (read)`; }
      case 'sc_timer': { const m = M.timerAt(t(s, 'k_timer')); return `t = ${m.ms.toFixed(1)} ms
en ejecución: ${m.run ? 'B' : 'A'} · tick cada ${M.TICK_MS} ms`; }
      case 'sc_boot': return `stage: ${M.BOOT[M.bootAt(t(s, 'k_boot')).k][0]}`;
      case 'sc_designs': return `una lectura de archivo
cruces ${M.CROSS_MONO} vs ${M.CROSS_MICRO}`;
    }
    return '';
  },
});
