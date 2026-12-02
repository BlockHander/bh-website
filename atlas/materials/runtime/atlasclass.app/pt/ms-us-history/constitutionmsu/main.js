// US History and Civics, chapter 4: the Constitution, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // reduced motion: a check drawn, the law vote done, the Great Compromise, most states ratified
  state: (clock, reduced) => ({ c: reduced ? 19 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'branches': return M.CHECKS[M.checkAt(c)][2];
      case 'articles': { const v = M.vote(c); return `${v.half ? "uma emenda" : "uma lei importante"}: ${v.yes} sim de ${v.need} necessários${v.done ? (v.passed ? " · aprovada" : " · rejeitada") : ''}`; }
      case 'congress': return `${M.stepOfPlan(c)}
primeiro Congresso: Câmara ${M.HOUSE} · Senado ${M.SENATE}`;
      case 'federal': return "nacionais · compartilhados · estaduais";
      case 'ratify': { const y = M.ratYear(c), n = M.ratifiedBy(y); return `${M.monthOf(y)} · ${n} de 13 ratificaram (${M.NEEDED} necessários)${n >= M.NEEDED ? "\na Constituição está em vigor" : ''}`; }
      default: return '';
    }
  },
});
