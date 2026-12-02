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
      case 'build': return `sebab ${M.REASONS.length}, dengan bukti ${M.REASONS.filter(r => r.evidence).length}`;
      case 'relevant': { const u = M.U(s, 'relevant'); return `bahagian relevan yang di tempatnya ${Math.round(2 * M.filled(u))} daripada 2
${M.filled(u) >= 1 ? 'sufficient' : "belum mencukupi"}`; }
      case 'factop': return M.STATEMENTS[M.sortAt(M.U(s, 'factop'))].fact ? "fakta: boleh disemak" : "pendapat: orang boleh tidak bersetuju";
      case 'bias': return M.omitU(M.U(s, 'bias')) > 0.5 ? `satu pihak ditinggalkan
batang neraca condong` : "kedua-dua pihak ditimbang";
      case 'fallacy': { const f = M.FALLACIES[M.fallAt(M.U(s, 'fallacy'))]; return `${f.name}\n${f.flaw}`; }
    }
    return '';
  },
});
