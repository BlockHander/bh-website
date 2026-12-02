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
      case 'build': return `alasan ${M.REASONS.length}, dengan bukti ${M.REASONS.filter(r => r.evidence).length}`;
      case 'relevant': { const u = M.U(s, 'relevant'); return `bagian relevan yang terpasang ${Math.round(2 * M.filled(u))} dari 2
${M.filled(u) >= 1 ? 'sufficient' : "belum cukup"}`; }
      case 'factop': return M.STATEMENTS[M.sortAt(M.U(s, 'factop'))].fact ? "fakta: bisa dicek" : "opini: orang bisa tidak setuju";
      case 'bias': return M.omitU(M.U(s, 'bias')) > 0.5 ? `satu sisi dilewatkan
balok timbangan miring` : "kedua sisi ditimbang";
      case 'fallacy': { const f = M.FALLACIES[M.fallAt(M.U(s, 'fallacy'))]; return `${f.name}\n${f.flaw}`; }
    }
    return '';
  },
});
