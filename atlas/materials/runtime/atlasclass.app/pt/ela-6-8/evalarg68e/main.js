// English 6–8, chapter 5: evaluating arguments, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; each scene loops on its own M.RUN and holds M.STILL with reduced motion
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'build': return `motivos ${M.REASONS.length}, com provas ${M.REASONS.filter(r => r.evidence).length}`;
      case 'relevant': { const u = M.U(s, 'relevant'); return `peças relevantes no lugar: ${Math.round(2 * M.filled(u))} de 2
${M.filled(u) >= 1 ? 'sufficient' : "ainda não suficiente"}`; }
      case 'factop': return M.STATEMENTS[M.sortAt(M.U(s, 'factop'))].fact ? "fato: pode ser conferido" : "opinião: as pessoas podem discordar";
      case 'bias': return M.omitU(M.U(s, 'bias')) > 0.5 ? `um lado deixado de fora
a balança pende` : "os dois lados pesados";
      case 'fallacy': { const f = M.FALLACIES[M.fallAt(M.U(s, 'fallacy'))]; return `${f.name}\n${f.flaw}`; }
    }
    return '';
  },
});
