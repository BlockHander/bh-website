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
      case 'build': return `理由 ${M.REASONS.length}、しょうこ ${M.REASONS.filter(r => r.evidence).length}`;
      case 'relevant': { const u = M.U(s, 'relevant'); return `関係のあるものが2個のうち${Math.round(2 * M.filled(u))}個そろった
${M.filled(u) >= 1 ? 'sufficient' : "まだじゅうぶんではない"}`; }
      case 'factop': return M.STATEMENTS[M.sortAt(M.U(s, 'factop'))].fact ? "事実: たしかめられる" : "意見: 人によって考えがちがう";
      case 'bias': return M.omitU(M.U(s, 'bias')) > 0.5 ? `片方の側がぬけている
はりがかたむく` : "両方の側をくらべた";
      case 'fallacy': { const f = M.FALLACIES[M.fallAt(M.U(s, 'fallacy'))]; return `${f.name}\n${f.flaw}`; }
    }
    return '';
  },
});
