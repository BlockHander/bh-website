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
      case 'build': return `lí lẽ ${M.REASONS.length}, có bằng chứng ${M.REASONS.filter(r => r.evidence).length}`;
      case 'relevant': { const u = M.U(s, 'relevant'); return `các phần liên quan đã vào đúng chỗ ${Math.round(2 * M.filled(u))} trên 2
${M.filled(u) >= 1 ? 'sufficient' : "chưa đủ"}`; }
      case 'factop': return M.STATEMENTS[M.sortAt(M.U(s, 'factop'))].fact ? "sự kiện: có thể kiểm chứng" : "ý kiến: mọi người có thể không đồng ý";
      case 'bias': return M.omitU(M.U(s, 'bias')) > 0.5 ? `một bên bị bỏ sót
cái cân nghiêng` : "cả hai bên đã được cân nhắc";
      case 'fallacy': { const f = M.FALLACIES[M.fallAt(M.U(s, 'fallacy'))]; return `${f.name}\n${f.flaw}`; }
    }
    return '';
  },
});
