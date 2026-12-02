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
      case 'build': return `理由 ${M.REASONS.length} 個,有證據的 ${M.REASONS.filter(r => r.evidence).length} 個`;
      case 'relevant': { const u = M.U(s, 'relevant'); return `已放好的相關片段:2 個中的 ${Math.round(2 * M.filled(u))} 個
${M.filled(u) >= 1 ? 'sufficient' : "還不夠充分"}`; }
      case 'factop': return M.STATEMENTS[M.sortAt(M.U(s, 'factop'))].fact ? "事實:可以查證" : "意見:人們可以不同意";
      case 'bias': return M.omitU(M.U(s, 'bias')) > 0.5 ? `漏掉了一邊
天平傾斜了` : "兩邊都衡量過了";
      case 'fallacy': { const f = M.FALLACIES[M.fallAt(M.U(s, 'fallacy'))]; return `${f.name}\n${f.flaw}`; }
    }
    return '';
  },
});
