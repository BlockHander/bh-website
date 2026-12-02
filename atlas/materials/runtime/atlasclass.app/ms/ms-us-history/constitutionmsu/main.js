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
      case 'articles': { const v = M.vote(c); return `${v.half ? "satu pindaan" : "satu undang-undang utama"}: ${v.yes} ya daripada ${v.need} yang diperlukan${v.done ? (v.passed ? " · lulus" : " · gagal") : ''}`; }
      case 'congress': return `${M.stepOfPlan(c)}
Kongres pertama: House ${M.HOUSE} · Senate ${M.SENATE}`;
      case 'federal': return "negara · bersama · negeri";
      case 'ratify': { const y = M.ratYear(c), n = M.ratifiedBy(y); return `${M.monthOf(y)} · ${n} daripada 13 mengesahkan (${M.NEEDED} diperlukan)${n >= M.NEEDED ? "\nPerlembagaan berkuat kuasa" : ''}`; }
      default: return '';
    }
  },
});
