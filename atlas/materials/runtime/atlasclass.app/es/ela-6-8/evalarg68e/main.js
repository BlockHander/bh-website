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
      case 'build': return `razones ${M.REASONS.length}, con evidencia ${M.REASONS.filter(r => r.evidence).length}`;
      case 'relevant': { const u = M.U(s, 'relevant'); return `piezas relevantes en su lugar ${Math.round(2 * M.filled(u))} de 2
${M.filled(u) >= 1 ? 'sufficient' : "todavía no es suficiente"}`; }
      case 'factop': return M.STATEMENTS[M.sortAt(M.U(s, 'factop'))].fact ? "hecho: se puede comprobar" : "opinión: la gente puede estar en desacuerdo";
      case 'bias': return M.omitU(M.U(s, 'bias')) > 0.5 ? `un lado quedó fuera
la viga se inclina` : "se pesaron los dos lados";
      case 'fallacy': { const f = M.FALLACIES[M.fallAt(M.U(s, 'fallacy'))]; return `${f.name}\n${f.flaw}`; }
    }
    return '';
  },
});
