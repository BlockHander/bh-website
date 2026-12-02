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
      case 'articles': { const v = M.vote(c); return `${v.half ? "sebuah amandemen" : "sebuah undang-undang penting"}: ${v.yes} setuju dari ${v.need} yang dibutuhkan${v.done ? (v.passed ? " · lolos" : " · gagal") : ''}`; }
      case 'congress': return `${M.stepOfPlan(c)}
Kongres pertama: House ${M.HOUSE} · Senat ${M.SENATE}`;
      case 'federal': return "nasional · bersama · negara bagian";
      case 'ratify': { const y = M.ratYear(c), n = M.ratifiedBy(y); return `${M.monthOf(y)} · ${n} dari 13 meratifikasi (${M.NEEDED} dibutuhkan)${n >= M.NEEDED ? "\nKonstitusi mulai berlaku" : ''}`; }
      default: return '';
    }
  },
});
